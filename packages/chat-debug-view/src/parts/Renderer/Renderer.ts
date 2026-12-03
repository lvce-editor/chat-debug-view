import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import type { ChatDebugViewState } from '../State/ChatDebugViewState.ts'

export type Renderer = (oldState: ChatDebugViewState, newState: ChatDebugViewState) => RenderCommand
