import { expect, test } from '@jest/globals'
import { getResponseMap } from '../src/parts/GetResponseMap/GetResponseMap.ts'

const createMap = <T>(entries: Readonly<Record<string, T>>): Record<string, T> => Object.assign(Object.create(null), entries)

test('getResponseMap should return ai responses by request id', () => {
  const events = [
    {
      eventId: 1,
      requestId: 'request-1',
      subType: 'ai-response',
      type: 'ai-response',
    },
    {
      eventId: 2,
      requestId: 'request-2',
      subType: 'ai-response',
      type: 'ai-response',
    },
  ]

  const result = getResponseMap(events)

  expect(result).toStrictEqual(
    createMap({
      'request-1': events[0],
      'request-2': events[1],
    }),
  )
})

test('getResponseMap should ignore events that are not ai responses with string request ids', () => {
  const responseEvent = {
    eventId: 4,
    requestId: 'request-2',
    subType: 'ai-response',
    type: 'ai-response',
  }
  const events = [
    {
      eventId: 1,
      requestId: 'request-1',
      subType: 'ai-request',
      type: 'ai-request',
    },
    {
      eventId: 2,
      requestId: 2,
      subType: 'ai-response',
      type: 'ai-response',
    },
    {
      eventId: 3,
      subType: 'ai-response',
      type: 'ai-response',
    },
    responseEvent,
  ]

  const result = getResponseMap(events)

  expect(result).toStrictEqual(
    createMap({
      'request-2': responseEvent,
    }),
  )
})
