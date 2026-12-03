import type { ChatViewEvent } from '../ChatViewEvent/ChatViewEvent.ts'
import { hasOwn } from '../HasOwn/HasOwn.ts'

export const shouldIncludeArguments = (event: ChatViewEvent, name: string | undefined): boolean => {
  return hasOwn(event, 'arguments') && name !== 'getWorkspaceUri'
}
