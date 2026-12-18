import type { ChatViewEvent } from '../ChatViewEvent/ChatViewEvent.ts'
import type { ChatDebugViewState } from '../State/ChatDebugViewState.ts'
import { createDetailTabs } from '../CreateDetailTabs/CreateDetailTabs.ts'
import { getSelectedDetailTab } from '../GetSelectedDetailTab/GetSelectedDetailTab.ts'
import { getCurrentEvents } from '../LoadEvents/GetCurrentEvents/GetCurrentEvents.ts'
import * as LoadSelectedEvent from '../LoadSelectedEvent/LoadSelectedEvent.ts'
import { mergeSelectedEventDetails } from '../MergeSelectedEventDetails/MergeSelectedEventDetails.ts'
import { getBalancedSplitTableWidth, shouldUseBalancedSplitTableWidth } from '../SplitLayout/SplitLayout.ts'
import { withSelectedEventVisible } from '../VirtualTable/VirtualTable.ts'
import { withPreparedSelectedEventPreview } from '../WithPreparedSelectedEventPreview/WithPreparedSelectedEventPreview.ts'

export const selectEventAtIndex = async (state: ChatDebugViewState, selectedEventIndex: number): Promise<ChatDebugViewState> => {
  const { detailTabs, sessionId } = state
  const selectedDetailTab = getSelectedDetailTab(detailTabs)
  const currentEvents = getCurrentEvents(state)
  const selectedEvent = currentEvents[selectedEventIndex] as ChatViewEvent | undefined
  if (!selectedEvent) {
    return {
      ...state,
      selectedEvent: null,
      selectedEventId: null,
      selectedEventIndex,
    }
  }
  if (typeof selectedEvent.eventId !== 'number') {
    return {
      ...state,
      selectedEvent,
      selectedEventId: null,
      selectedEventIndex,
    }
  }
  const selectedEventDetails = await LoadSelectedEvent.loadSelectedEvent({
    endEventId: typeof selectedEvent.eventEndId === 'number' ? selectedEvent.eventEndId : 0,
    eventId: selectedEvent.eventId,
    sessionId,
    type: selectedEvent.type,
  })
  const resolvedSelectedEvent = await withPreparedSelectedEventPreview(mergeSelectedEventDetails(selectedEvent, selectedEventDetails))
  const nextState = {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- the viewlet-registry wrapper (wrapCommand/wrapLoadContent) merges the returned state over the latest stored state, same as every other command here
    ...state,
    detailTabs: createDetailTabs(selectedDetailTab, resolvedSelectedEvent),
    previewTextCursorColumnIndex: null,
    previewTextCursorRowIndex: null,
    previewTextDeltaY: 0,
    previewTextScrollBarHandleOffset: 0,
    previewTextScrollBarPointerActive: false,
    selectedEvent: resolvedSelectedEvent,
    selectedEventId: selectedEvent.eventId,
    selectedEventIndex,
  }
  return withSelectedEventVisible({
    ...nextState,
    tableWidth: shouldUseBalancedSplitTableWidth(nextState) ? getBalancedSplitTableWidth(nextState) : state.tableWidth,
  })
}
