import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-debug-view.tool-execution-name-from-arguments'

// Requires the integrated Chat Debug view and the session events used in this case.
export const skip = 1

export const test: Test = async ({ ChatDebug, expect, Locator }) => {
  // arrange
  await ChatDebug.open('e2e-session-tool-execution-name-from-arguments')
  const locator1 = Locator('.ChatDebugView')
  await expect(locator1).toBeVisible()

  const events = [
    {
      arguments: {
        id: 'call_1',
        name: 'read_file',
        uri: 'file:///tmp/file.txt',
      },
      sessionId: 'e2e-session-tool-execution-name-from-arguments',
      timestamp: '2026-03-08T00:00:02.000Z',
      type: 'tool-execution',
    },
  ]

  // act
  await ChatDebug.setEvents(events)
  await ChatDebug.useDevtoolsLayout()

  // assert
  const rows = Locator('.TableBody .TableRow')
  await expect(rows).toHaveCount(1)
  const firstRow = rows.nth(0)
  await expect(firstRow).toContainText('tool-execution, read_file')
  await expect(firstRow).toContainText('200')
}
