import { expect, test } from '@jest/globals'
import type { ChatDebugViewState } from '../src/parts/State/ChatDebugViewState.ts'
import { getTableBodyEventIndex } from '../src/parts/GetTableBodyEventIndex/GetTableBodyEventIndex.ts'
import { createDefaultState } from '../src/parts/State/CreateDefaultState.ts'

const createState = (): ChatDebugViewState => {
  return {
    ...createDefaultState(),
    events: [
      { eventId: 1, subType: 'request', type: 'request' },
      { eventId: 2, subType: 'response', type: 'response' },
      { eventId: 3, subType: 'request', type: 'request' },
    ],
    height: 600,
    tableMaxLineY: 3,
    tableWidth: 480,
    width: 900,
    x: 10,
    y: 20,
  }
}

test('getTableBodyEventIndex should derive event index from coordinates', () => {
  const state = createState()

  const result = getTableBodyEventIndex(state, 30, 197)

  expect(result).toBe(1)
})

test('getTableBodyEventIndex should return -1 when devtools layout is disabled', () => {
  const state = {
    ...createState(),
    useDevtoolsLayout: false,
  }

  const result = getTableBodyEventIndex(state, 30, 197)

  expect(result).toBe(-1)
})

test.each([
  { name: 'outside table width', x: 500, y: 197 },
  { name: 'above the table body', x: 30, y: 171 },
  { name: 'past the last row', x: 30, y: 246 },
])('getTableBodyEventIndex returns -1 when the pointer is $name', ({ x, y }: Readonly<{ name: string; x: number; y: number }>) => {
  const state = createState()
  expect(getTableBodyEventIndex(state, x, y)).toBe(-1)
})

test('getTableBodyEventIndex should add the virtual list offset to the clicked row', () => {
  const state = {
    ...createState(),
    events: [
      { eventId: 1, subType: 'request', type: 'request' },
      { eventId: 2, subType: 'response', type: 'response' },
      { eventId: 3, subType: 'request', type: 'request' },
      { eventId: 4, subType: 'response', type: 'response' },
      { eventId: 5, subType: 'request', type: 'request' },
      { eventId: 6, subType: 'response', type: 'response' },
      { eventId: 7, subType: 'request', type: 'request' },
      { eventId: 8, subType: 'response', type: 'response' },
    ],
    tableMaxLineY: 8,
    tableMinLineY: 5,
  }

  const result = getTableBodyEventIndex(state, 30, 173)

  expect(result).toBe(5)
})
