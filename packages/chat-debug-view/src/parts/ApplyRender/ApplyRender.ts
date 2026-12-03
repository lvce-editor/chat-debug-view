import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import type { ChatDebugViewState } from '../State/ChatDebugViewState.ts'
import * as GetRenderer from '../GetRenderer/GetRenderer.ts'

export const applyRender = (oldState: ChatDebugViewState, newState: ChatDebugViewState, diffResult: readonly number[]): readonly RenderCommand[] => {
  const commands: RenderCommand[] = []
  for (const item of diffResult) {
    const fn = GetRenderer.getRenderer(item)
    const result = fn(oldState, newState)
    if (result.length > 0) {
      commands.push(result)
    }
  }
  return commands
}
