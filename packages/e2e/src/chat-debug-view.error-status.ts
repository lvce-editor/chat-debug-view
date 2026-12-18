import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-debug-view.error-status'

// Requires the integrated Chat Debug view and the session events used in this case.
export const skip = 1

export const test: Test = async ({ ChatDebug, expect, Locator }) => {
  // arrange
  await ChatDebug.open('e2e-session-error-status')
  const locator1 = Locator('.ChatDebugView')
  await expect(locator1).toBeVisible()

  const events = [
    {
      arguments: {
        uri: '/test/some-folder',
      },
      name: 'list_files',
      result: {
        error: {
          message: 'Invalid argument: uri must be an absolute URI.',
        },
      },
      sessionId: 'e2e-session-error-status',
      timestamp: '2026-03-08T00:00:02.000Z',
      type: 'tool-execution',
    },
  ]

  // act
  await ChatDebug.setEvents(events)
  await ChatDebug.useDevtoolsLayout()

  const row = Locator('.TableRow').nth(0)
  const statusCell = Locator('.ChatDebugViewCellStatusError').nth(0)

  // assert
  await expect(row).toContainText('400')
  await expect(row).not.toContainText('200')
  await expect(statusCell).toContainText('400')
  await expect(statusCell).toHaveCSS('color', 'rgb(241, 76, 76)')
}
