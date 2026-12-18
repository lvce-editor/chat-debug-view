import { ViewletCommand } from '@lvce-editor/constants'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import type { ChatDebugViewState } from '../State/ChatDebugViewState.ts'
import * as WhenExpression from '../WhenExpression/WhenExpression.ts'

export const renderFocusContext = (oldState: ChatDebugViewState, newState: ChatDebugViewState): RenderCommand => {
  const { uid } = newState
  return [ViewletCommand.SetFocusContext, uid, WhenExpression.FocusChatDebugTable]
}
