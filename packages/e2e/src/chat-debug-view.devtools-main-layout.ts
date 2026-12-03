import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-debug-view.devtools-main-layout'

// Requires the integrated Chat Debug view and the session events used in this case.
export const skip = 1

export const test: Test = async ({ ChatDebug, expect, Locator }) => {
  // arrange
  await ChatDebug.open('e2e-session-devtools-main-layout')
  const locator1 = Locator('.ChatDebugView')
  await expect(locator1).toBeVisible()

  const events = [
    {
      sessionId: 'e2e-session-devtools-main-layout',
      timestamp: '2026-03-08T00:00:00.000Z',
      type: 'request',
    },
  ]

  // act
  await ChatDebug.setEvents(events)
  await ChatDebug.useDevtoolsLayout()

  // assert
  const split = Locator('.ChatDebugViewDevtoolsSplit')
  await expect(split).toBeVisible()
  await expect(split).toHaveCSS('contain', 'strict')
  await expect(split).toHaveCSS('flex', '1 1 0%')
}
