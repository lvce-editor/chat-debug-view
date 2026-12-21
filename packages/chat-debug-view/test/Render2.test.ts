import { expect, test } from '@jest/globals'
import { ViewletCommand } from '@lvce-editor/constants'
import * as Diff2 from '../src/parts/Diff2/Diff2.ts'
import { render2 } from '../src/parts/Render2/Render2.ts'
import * as ChatDebugViewStates from '../src/parts/State/ChatDebugViewStates.ts'
import { createDefaultState } from '../src/parts/State/CreateDefaultState.ts'
import { FocusChatDebugTable } from '../src/parts/WhenExpression/WhenExpression.ts'

test('render2 renders state changes made between diff2 and render2', () => {
  const uid = 1
  const state = { ...createDefaultState(), uid }
  ChatDebugViewStates.set(uid, state, state)
  const diffResult = Diff2.diff2(uid)
  expect(diffResult).toStrictEqual([])
  ChatDebugViewStates.set(uid, state, { ...state, focus: FocusChatDebugTable })

  const commands = render2(uid, diffResult)

  expect(commands).toContainEqual([ViewletCommand.FocusSelector, uid, '.Table'])
  expect(Diff2.diff2(uid)).toStrictEqual([])
})
