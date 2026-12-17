import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-debug-view.table-focus-outline'

// Requires the integrated Chat Debug view and the session events used in this case.
export const skip = 1

export const test: Test = async ({ ChatDebug, Command, expect, Locator }) => {
  const sessionId = 'e2e-session-table-focus-outline'

  await ChatDebug.open(sessionId)
  const locator1 = Locator('.ChatDebugView')
  await expect(locator1).toBeVisible()

  const events = [
    {
      ended: '2026-03-08T00:00:01.250Z',
      sessionId,
      started: '2026-03-08T00:00:01.000Z',
      timestamp: '2026-03-08T00:00:01.000Z',
      type: 'request',
    },
  ]

  await ChatDebug.setEvents(events)
  await ChatDebug.useDevtoolsLayout()

  const table = Locator('.Table')
  const tableWrapper = Locator('.TableWrapper')

  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('ChatDebug.handleTableFocus')

  await expect(table).toBeFocused()
  await expect(tableWrapper).toHaveAttribute('class', 'TableWrapper FocusOutline')
}
