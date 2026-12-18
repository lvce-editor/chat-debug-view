import type { AttachmentImagePreview } from '../AttachmentImagePreview/AttachmentImagePreview.ts'
import type { ChatViewEvent } from '../ChatViewEvent/ChatViewEvent.ts'

const selectedEventPreviewSymbol = Symbol('selectedEventPreview')

type SelectedEventPreviewValue = AttachmentImagePreview | string | undefined

export const getSelectedEventPreview = (event: ChatViewEvent): SelectedEventPreviewValue => {
  type ChatViewEventWithPreview = ChatViewEvent & {
    readonly [selectedEventPreviewSymbol]?: SelectedEventPreviewValue
  }
  return (event as ChatViewEventWithPreview)[selectedEventPreviewSymbol]
}

export const setSelectedEventPreview = (event: ChatViewEvent, preview: SelectedEventPreviewValue): ChatViewEvent => {
  if (preview === undefined) {
    return event
  }
  Object.defineProperty(event, selectedEventPreviewSymbol, {
    configurable: true,
    enumerable: false,
    value: preview,
    writable: true,
  })
  return event
}
