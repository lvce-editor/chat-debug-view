import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-debug-view.refresh-button-visible'

// Requires the integrated Chat Debug view and the session events used in this case.
export const skip = 1

export const test: Test = async ({ ChatDebug, expect, Locator }) => {
  // arrange
  await ChatDebug.open('e2e-session-refresh-button-visible')
  const locator1 = Locator('.ChatDebugView')
  await expect(locator1).toBeVisible()

  // act
  await ChatDebug.setEvents([])
  await ChatDebug.useDevtoolsLayout()

  // assert
  const refreshButton = Locator('.IconButton')
  await expect(refreshButton).toBeVisible()
}
