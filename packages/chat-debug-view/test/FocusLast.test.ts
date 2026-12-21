import { expect, test } from '@jest/globals'
import { ChatStorageWorker } from '@lvce-editor/rpc-registry'
import { createDetailTabs } from '../src/parts/CreateDetailTabs/CreateDetailTabs.ts'
import { focusLast } from '../src/parts/FocusLast/FocusLast.ts'
import { getSelectedDetailTab } from '../src/parts/GetSelectedDetailTab/GetSelectedDetailTab.ts'
import { createDefaultState } from '../src/parts/State/CreateDefaultState.ts'

test('focusLast should keep the same state when there are no visible events', async () => {
  using mockRpc = ChatStorageWorker.registerMockRpc({
    'ChatStorage.loadSelectedEvent': () => ({
      detail: 'unused',
      eventId: 1,
      subType: 'request',
      type: 'request',
    }),
  })
  const state = createDefaultState()

  const result = await focusLast(state)

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([])
})

test('focusLast should select the final event when another row is selected', async () => {
  using mockRpc = ChatStorageWorker.registerMockRpc({
    'ChatStorage.loadSelectedEvent': () => ({
      detail: 'row-2',
      eventId: 2,
      subType: 'response',
      type: 'response',
    }),
  })
  const state = {
    ...createDefaultState(),
    detailTabs: createDetailTabs('preview'),
    events: [
      {
        eventId: 1,
        subType: 'request',
        timestamp: '2026-03-08T00:00:00.000Z',
        type: 'request',
      },
      {
        eventId: 2,
        subType: 'response',
        timestamp: '2026-03-08T00:00:01.000Z',
        type: 'response',
      },
    ],
    selectedEventIndex: 0,
    sessionId: 'session-1',
  }

  const result = await focusLast(state)

  expect(result.selectedEventIndex).toBe(1)
  expect(getSelectedDetailTab(result.detailTabs)).toBe('preview')
  expect(result.selectedEvent).toStrictEqual({
    detail: 'row-2',
    eventId: 2,
    subType: 'response',
    timestamp: '2026-03-08T00:00:01.000Z',
    type: 'response',
  })
  expect(mockRpc.invocations).toStrictEqual([['ChatStorage.loadSelectedEvent', 'session-1', 2, 'response']])
})
