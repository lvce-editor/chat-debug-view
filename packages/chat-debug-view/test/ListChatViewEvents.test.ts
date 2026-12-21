import { expect, test } from '@jest/globals'
import { ChatStorageWorker } from '@lvce-editor/rpc-registry'
import { listChatViewEvents } from '../src/parts/ListChatViewEvents/ListChatViewEvents.ts'

test('listChatViewEvents should use chat storage worker', async () => {
  const rawEvents = [
    {
      duration: 0,
      endTime: '2026-03-08T00:00:00.000Z',
      eventId: 1,
      startTime: '2026-03-08T00:00:00.000Z',
      subType: 'request',
      type: 'request',
    },
  ]
  const expected = {
    events: [
      {
        duration: 0,
        endTime: '2026-03-08T00:00:00.000Z',
        eventId: 1,
        startTime: '2026-03-08T00:00:00.000Z',
        subType: 'request',
        type: 'request',
      },
    ],
    type: 'success' as const,
  }
  using mockRpc = ChatStorageWorker.registerMockRpc({
    'ChatStorage.listChatViewEvents': () => ({
      events: rawEvents,
      type: 'success' as const,
    }),
  })

  const result = await listChatViewEvents('session-1')

  expect(result).toStrictEqual(expected)
  expect(mockRpc.invocations).toStrictEqual([['ChatStorage.listChatViewEvents', 'session-1']])
})

test('listChatViewEvents should return error when chat storage worker loading fails', async () => {
  const error = new Error('worker failed')
  using mockRpc = ChatStorageWorker.registerMockRpc({
    'ChatStorage.listChatViewEvents': () => {
      throw error
    },
  })

  const result = await listChatViewEvents('session-1')

  expect(result).toStrictEqual({
    error,
    type: 'error',
  })
  expect(mockRpc.invocations).toStrictEqual([['ChatStorage.listChatViewEvents', 'session-1']])
})
