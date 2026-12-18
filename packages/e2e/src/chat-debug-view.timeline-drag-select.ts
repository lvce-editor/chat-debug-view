import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-debug-view.timeline-drag-select'

export const test: Test = async ({ ChatDebug, Command, expect, Locator }) => {
  // arrange
  await ChatDebug.open('e2e-session-timeline-drag-select')
  const locator1 = Locator('.ChatDebugView')
  await expect(locator1).toBeVisible()

  const events = [
    {
      sessionId: 'e2e-session-timeline-drag-select',
      timestamp: '2026-03-08T00:00:00.000Z',
      type: 'request',
    },
    {
      sessionId: 'e2e-session-timeline-drag-select',
      timestamp: '2026-03-08T00:00:05.000Z',
      type: 'response',
    },
    {
      sessionId: 'e2e-session-timeline-drag-select',
      timestamp: '2026-03-08T00:00:10.000Z',
      type: 'request',
    },
  ]

  // act
  await ChatDebug.setEvents(events)
  await ChatDebug.useDevtoolsLayout()

  const rows = Locator('.TableBody .TableRow')
  const interactiveTimeline = Locator('.ChatDebugViewTimelineInteractive')

  // assert
  await expect(interactiveTimeline).toBeVisible()
  await expect(rows).toHaveCount(3)
  const locator2 = Locator('.ChatDebugViewTimelineSelectionMarker')
  await expect(locator2).toHaveCount(0)

  // act
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('ChatDebug.handleTimelinePointerDown', '', 0, 30)
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('ChatDebug.handleTimelinePointerMove', 30)
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('ChatDebug.handleTimelinePointerUp', 30)

  // assert
  const locator3 = Locator('.ChatDebugViewTimelineSelectionRange')
  await expect(locator3).toBeVisible()
  const locator4 = Locator('.ChatDebugViewTimelineSelectionMarker')
  await expect(locator4).toHaveCount(2)
  await expect(rows).toHaveCount(1)
  const firstRow = rows.nth(0)
  await expect(firstRow).toContainText('request')
}
