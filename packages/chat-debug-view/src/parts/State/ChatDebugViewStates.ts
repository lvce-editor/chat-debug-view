import * as ViewletRegistry from '@lvce-editor/viewlet-registry'
import type { ChatDebugViewState } from './ChatDebugViewState.ts'

export const { clear, diff, get, getCommandIds, registerCommands, set, wrapCommand, wrapGetter } = ViewletRegistry.create<ChatDebugViewState>()
