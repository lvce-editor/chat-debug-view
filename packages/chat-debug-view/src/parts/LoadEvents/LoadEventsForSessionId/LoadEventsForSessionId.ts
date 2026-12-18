import type { ChatDebugViewState } from '../../State/ChatDebugViewState.ts'
import { getFailedToLoadMessage } from '../../GetFailedToLoadMessage/GetFailedToLoadMessage.ts'
import { getSessionNotFoundMessage } from '../../GetSessionNotFoundMessage/GetSessionNotFoundMessage.ts'
import { getStateWithTimelineInfo } from '../../GetStateWithTimelineInfo/GetStateWithTimelineInfo.ts'
import { listChatViewEvents } from '../../ListChatViewEvents/ListChatViewEvents.ts'
import { applyVirtualTableState, withSelectedEventVisible } from '../../VirtualTable/VirtualTable.ts'
import { restoreSelectedEvent } from '../RestoreSelectedEvent/RestoreSelectedEvent.ts'

export const loadEventsForSessionId = async (state: ChatDebugViewState, sessionId: string): Promise<ChatDebugViewState> => {
  const result = await listChatViewEvents(sessionId)

  if (result.type === 'error') {
    return applyVirtualTableState(
      getStateWithTimelineInfo({
        // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- the viewlet-registry wrapper (wrapCommand/wrapLoadContent) merges the returned state over the latest stored state, same as every other command here
        ...state,
        errorMessage: getFailedToLoadMessage(sessionId, result.error),
        events: [],
        initial: false,
        selectedEvent: null,
        selectedEventId: null,
        selectedEventIndex: null,
        sessionId,
      }),
    )
  }

  const { events } = result
  if (events.length === 0) {
    return applyVirtualTableState(
      getStateWithTimelineInfo({
        // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- the viewlet-registry wrapper (wrapCommand/wrapLoadContent) merges the returned state over the latest stored state, same as every other command here
        ...state,
        errorMessage: getSessionNotFoundMessage(sessionId),
        events: [],
        initial: false,
        selectedEvent: null,
        selectedEventId: null,
        selectedEventIndex: null,
        sessionId,
      }),
    )
  }

  const nextState = getStateWithTimelineInfo({
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- the viewlet-registry wrapper (wrapCommand/wrapLoadContent) merges the returned state over the latest stored state, same as every other command here
    ...state,
    errorMessage: '',
    events,
    initial: false,
    sessionId,
  })
  const restoredState = await restoreSelectedEvent(nextState)
  return withSelectedEventVisible(restoredState)
}
