import { ChatStorageWorker } from '@lvce-editor/rpc-registry'
import type { ChatViewEvent } from '../ChatViewEvent/ChatViewEvent.ts'
import type { ListChatViewEventsResult } from '../ListChatViewEventsResult/ListChatViewEventsResult.ts'

export const appendEvent = async (event: ChatViewEvent): Promise<void> => {
  // The debug view sends diagnostic events outside the registry's event union.
  return ChatStorageWorker.appendEvent(event as unknown as Parameters<typeof ChatStorageWorker.appendEvent>[0])
}

export const listChatViewEvents = async (sessionId: string): Promise<ListChatViewEventsResult> => {
  return ChatStorageWorker.invoke('ChatStorage.listChatViewEvents', sessionId) as Promise<ListChatViewEventsResult>
}

export const loadSelectedEvent = async (sessionId: string, eventId: number, type: string): Promise<ChatViewEvent | null> => {
  return ChatStorageWorker.invoke('ChatStorage.loadSelectedEvent', sessionId, eventId, type) as Promise<ChatViewEvent | null>
}

export const registerUpdateListener = async (sessionId: string, rpcId: string, uid: number): Promise<void> => {
  return ChatStorageWorker.invoke('ChatStorage.registerUpdateListener', sessionId, rpcId, uid) as Promise<void>
}
