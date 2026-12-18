import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-debug-view.ignores-other-session-events'

// Requires the integrated Chat Debug view and the session events used in this case.
export const skip = 1

export const test: Test = async ({ ChatDebug, expect, Locator }) => {
  // arrange
  await ChatDebug.open('e2e-session-only-this')
  const locator1 = Locator('.ChatDebugView')
  await expect(locator1).toBeVisible()

  const events = [
    {
      sessionId: 'e2e-session-only-this',
      timestamp: '2026-03-08T00:00:00.000Z',
      type: 'request',
      url: 'https://example.com/match',
    },
    {
      sessionId: 'e2e-session-other',
      target: 'Should not appear',
      timestamp: '2026-03-08T00:00:01.000Z',
      type: 'handle-click',
    },
  ]

  // act
  await ChatDebug.setEvents(events)
  await ChatDebug.useDevtoolsLayout()

  // assert
  const rows = Locator('.TableRow')
  await expect(rows).toHaveCount(1)
  const firstRow = rows.nth(0)
  await expect(firstRow).toContainText('request')
  await expect(firstRow).toContainText('match')
}
