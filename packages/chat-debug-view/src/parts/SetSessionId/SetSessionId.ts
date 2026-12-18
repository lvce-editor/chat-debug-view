import type { ChatDebugViewState } from '../State/ChatDebugViewState.ts'
import { registerUpdateListener } from '../ChatStorageWorkerClient/ChatStorageWorkerClient.ts'
import { getFailedToLoadMessage } from '../GetFailedToLoadMessage/GetFailedToLoadMessage.ts'
import * as HandleStorageWorkerUpdate from '../HandleStorageWorkerUpdate/HandleStorageWorkerUpdate.ts'
import { listChatViewEvents } from '../ListChatViewEvents/ListChatViewEvents.ts'

export const setSessionId = async (state: ChatDebugViewState, sessionId: string): Promise<ChatDebugViewState> => {
  const result = await listChatViewEvents(sessionId)
  await registerUpdateListener(sessionId, HandleStorageWorkerUpdate.rpcId, state.uid)
  if (result.type === 'error') {
    return {
      // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- the viewlet-registry wrapper (wrapCommand/wrapLoadContent) merges the returned state over the latest stored state, same as every other command here
      ...state,
      errorMessage: getFailedToLoadMessage(sessionId, result.error),
      events: [],
      initial: false,
      previewTextCursorColumnIndex: null,
      previewTextCursorRowIndex: null,
      previewTextDeltaY: 0,
      previewTextScrollBarHandleOffset: 0,
      previewTextScrollBarPointerActive: false,
      selectedEvent: null,
      selectedEventId: null,
      selectedEventIndex: null,
      sessionId,
    }
  }
  const { events } = result
  return {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- the viewlet-registry wrapper (wrapCommand/wrapLoadContent) merges the returned state over the latest stored state, same as every other command here
    ...state,
    errorMessage: '',
    events,
    initial: false,
    previewTextCursorColumnIndex: null,
    previewTextCursorRowIndex: null,
    previewTextDeltaY: 0,
    previewTextScrollBarHandleOffset: 0,
    previewTextScrollBarPointerActive: false,
    selectedEvent: null,
    selectedEventId: null,
    selectedEventIndex: null,
    sessionId,
  }
}
