import { expect, test } from '@jest/globals'
import type { ChatViewEvent } from '../src/parts/ChatViewEvent/ChatViewEvent.ts'
import { collapseToolExecutionEvents } from '../src/parts/CollapseToolExecutionEvents/CollapseToolExecutionEvents.ts'

test('collapseToolExecutionEvents should merge matching started and finished events while preserving the started subtype', () => {
  const startedEvent: ChatViewEvent = {
    arguments: {
      path: '/tmp/file.txt',
    },
    eventId: 7,
    sessionId: 'session-1',
    subType: 'tool-execution-started',
    timestamp: '2026-01-01T10:01:30.000Z',
    toolName: 'read_file',
    type: 'tool-execution-started',
  }
  const finishedEvent: ChatViewEvent = {
    eventId: 7,
    output: {
      contents: 'hello',
    },
    sessionId: 'session-1',
    subType: 'tool-execution-finished',
    timestamp: '2026-01-01T10:01:45.000Z',
    toolName: 'read_file',
    type: 'tool-execution-finished',
  }

  const result = collapseToolExecutionEvents([startedEvent, finishedEvent])

  expect(result).toStrictEqual([
    {
      arguments: {
        path: '/tmp/file.txt',
      },
      ended: '2026-01-01T10:01:45.000Z',
      eventId: 7,
      output: {
        contents: 'hello',
      },
      sessionId: 'session-1',
      started: '2026-01-01T10:01:30.000Z',
      subType: 'tool-execution-started',
      timestamp: '2026-01-01T10:01:45.000Z',
      toolName: 'read_file',
      type: 'tool-execution',
    },
  ])
})

test('collapseToolExecutionEvents should keep non-matching events separate', () => {
  const startedEvent: ChatViewEvent = {
    eventId: 0,
    sessionId: 'session-1',
    subType: 'tool-execution-started',
    timestamp: '2026-01-01T10:01:30.000Z',
    toolName: 'read_file',
    type: 'tool-execution-started',
  }
  const finishedEvent: ChatViewEvent = {
    eventId: 1,
    sessionId: 'session-1',
    subType: 'tool-execution-finished',
    timestamp: '2026-01-01T10:01:45.000Z',
    toolName: 'write_file',
    type: 'tool-execution-finished',
  }

  const result = collapseToolExecutionEvents([startedEvent, finishedEvent])

  expect(result).toStrictEqual([startedEvent, finishedEvent])
})

test('collapseToolExecutionEvents should merge handle-submit and sse-response-completed events', () => {
  const startedEvent: ChatViewEvent = {
    eventId: 41,
    sessionId: 'session-1',
    subType: 'handle-submit',
    timestamp: '2026-01-01T10:01:30.000Z',
    type: 'handle-submit',
    value: 'hello',
  }
  const finishedEvent: ChatViewEvent = {
    eventId: 42,
    sessionId: 'session-1',
    subType: 'sse-response-completed',
    timestamp: '2026-01-01T10:01:45.000Z',
    type: 'sse-response-completed',
    value: {
      type: 'response.completed',
    },
  }

  const result = collapseToolExecutionEvents([startedEvent, finishedEvent])

  expect(result).toStrictEqual([
    {
      ended: '2026-01-01T10:01:45.000Z',
      eventId: 41,
      sessionId: 'session-1',
      started: '2026-01-01T10:01:30.000Z',
      subType: 'handle-submit',
      timestamp: '2026-01-01T10:01:45.000Z',
      type: 'handle-submit',
      value: {
        type: 'response.completed',
      },
    },
  ])
})

test('collapseToolExecutionEvents should keep non-adjacent handle-submit and sse-response-completed events separate', () => {
  const startedEvent: ChatViewEvent = {
    eventId: 41,
    sessionId: 'session-1',
    subType: 'handle-submit',
    timestamp: '2026-01-01T10:01:30.000Z',
    type: 'handle-submit',
  }
  const middleEvent: ChatViewEvent = {
    eventId: 99,
    sessionId: 'session-1',
    subType: 'chat-message-added',
    timestamp: '2026-01-01T10:01:31.000Z',
    type: 'chat-message-added',
  }
  const finishedEvent: ChatViewEvent = {
    eventId: 42,
    sessionId: 'session-1',
    subType: 'sse-response-completed',
    timestamp: '2026-01-01T10:01:45.000Z',
    type: 'sse-response-completed',
  }

  const result = collapseToolExecutionEvents([startedEvent, middleEvent, finishedEvent])

  expect(result).toStrictEqual([startedEvent, middleEvent, finishedEvent])
})

test('collapseToolExecutionEvents should merge matching request and response events', () => {
  const startedEvent: ChatViewEvent = {
    eventId: 9,
    requestId: 'request-1',
    sessionId: 'session-1',
    subType: 'request',
    timestamp: '2026-01-01T10:01:30.000Z',
    type: 'request',
  }
  const finishedEvent: ChatViewEvent = {
    eventId: 10,
    requestId: 'request-1',
    response: 'abcdefghij',
    sessionId: 'session-1',
    subType: 'response',
    timestamp: '2026-01-01T10:01:45.000Z',
    type: 'response',
  }

  const result = collapseToolExecutionEvents([startedEvent, finishedEvent])

  expect(result).toStrictEqual([
    {
      ended: '2026-01-01T10:01:45.000Z',
      eventId: 9,
      requestEvent: startedEvent,
      requestId: 'request-1',
      response: 'abcdefghij',
      responseEvent: finishedEvent,
      sessionId: 'session-1',
      size: 10,
      started: '2026-01-01T10:01:30.000Z',
      subType: 'request',
      timestamp: '2026-01-01T10:01:45.000Z',
      type: 'request',
    },
  ])
})

test('collapseToolExecutionEvents should merge matching ai-request and ai-response-success events', () => {
  const startedEvent: ChatViewEvent = {
    eventId: 11,
    requestId: 'request-11',
    sessionId: 'session-1',
    subType: 'ai-request',
    timestamp: '2026-04-19T12:00:00.000Z',
    type: 'ai-request',
  }
  const finishedEvent: ChatViewEvent = {
    eventId: 12,
    requestId: 'request-11',
    sessionId: 'session-1',
    subType: 'ai-response-success',
    timestamp: '2026-04-19T12:00:00.004Z',
    type: 'ai-response-success',
    value: 'abcdefghij',
  }

  const result = collapseToolExecutionEvents([startedEvent, finishedEvent])

  expect(result).toStrictEqual([
    {
      ended: '2026-04-19T12:00:00.004Z',
      eventId: 11,
      requestEvent: startedEvent,
      requestId: 'request-11',
      responseEvent: finishedEvent,
      sessionId: 'session-1',
      size: 10,
      started: '2026-04-19T12:00:00.000Z',
      subType: 'ai-request',
      timestamp: '2026-04-19T12:00:00.004Z',
      type: 'ai-request',
      value: 'abcdefghij',
    },
  ])
})
