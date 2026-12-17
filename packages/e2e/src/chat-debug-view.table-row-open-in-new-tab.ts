import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-debug-view.table-row-open-in-new-tab'

// Requires the integrated Chat Debug view and the session events used in this case.
export const skip = 1

export const test: Test = async ({ ChatDebug, Command, ContextMenu, expect, Locator, Main }) => {
  const sessionId = `e2e-session-table-row-open-in-new-tab-${Date.now()}`
  await ChatDebug.open(sessionId)
  const chatDebugView = Locator('.ChatDebugView')
  await expect(chatDebugView).toBeVisible()

  const event = {
    ended: '2026-03-08T00:00:01.250Z',
    eventId: 1,
    sessionId,
    started: '2026-03-08T00:00:01.000Z',
    timestamp: '2026-03-08T00:00:01.000Z',
    type: 'request',
  }

  await ChatDebug.setEvents([event])
  await ChatDebug.useDevtoolsLayout()

  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('ChatDebug.handleTableBodyContextMenu', 100, 164)

  const menuItems = Locator('.MenuItem')
  await expect(menuItems).toHaveCount(2)
  const menuItem0 = menuItems.nth(0)
  await expect(menuItem0).toHaveText('Copy')
  const menuItem1 = menuItems.nth(1)
  await expect(menuItem1).toHaveText('Open in New Tab')

  await ContextMenu.selectItem('Open in New Tab')

  await Main.selectTab(0, 1)
  await expect(chatDebugView).toBeHidden()
}
