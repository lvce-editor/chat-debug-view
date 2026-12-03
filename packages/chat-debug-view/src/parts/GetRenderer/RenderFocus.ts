import { ViewletCommand } from '@lvce-editor/constants'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import type { ChatDebugViewState } from '../State/ChatDebugViewState.ts'
import { FocusChatDebugTable } from '../WhenExpression/WhenExpression.ts'

const getSelector = (focus: number): string => {
  if (focus === FocusChatDebugTable) {
    return '.Table'
  }
  return ''
}

export const renderFocus = (oldState: ChatDebugViewState, newState: ChatDebugViewState): RenderCommand => {
  const { uid } = newState
  const selector = getSelector(newState.focus)
  return [ViewletCommand.FocusSelector, uid, selector]
}
