import type { VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { ChatViewEvent } from '../ChatViewEvent/ChatViewEvent.ts'
import type { PreviewTextCursor } from '../PreviewTextCursor/PreviewTextCursor.ts'
import type { SelectedEventDetailsOpenAiRequestResponse } from '../SelectedEventDetailsOpenAiRequestResponse/SelectedEventDetailsOpenAiRequestResponse.ts'
import { isAttachmentImagePreview } from '../AttachmentImagePreview/AttachmentImagePreview.ts'
import { getEventNode } from '../GetEventNode/GetEventNode.ts'
import { getImagePreviewDom } from '../GetImagePreviewDom/GetImagePreviewDom.ts'
import { getLanguageFromFileExtension } from '../GetLanguageFromFileExtension/GetLanguageFromFileExtension.ts'
import { getSyntaxHighlightTokens } from '../GetSyntaxHighlightTokens/GetSyntaxHighlightTokens.ts'
import { getTextNode, type TextNodeVirtualizationOptions } from '../GetTextNode/GetTextNode.ts'
import { isChatMessageUpdatedEvent } from '../IsChatMessageUpdatedEvent/IsChatMessageUpdatedEvent.ts'
import { isRecord } from '../IsRecord/IsRecord.ts'
import * as UiStrings from '../UiStrings/UiStrings.ts'
import { isWriteFilePreview } from '../WriteFilePreview/WriteFilePreview.ts'

interface PreviewOptions {
  readonly previewTextCursor?: PreviewTextCursor | null | undefined
  readonly selectedEvent?: ChatViewEvent | null | undefined
  readonly virtualization?: TextNodeVirtualizationOptions | undefined
}

const getTextEvent = (
  previewEvent: string,
  { previewTextCursor = null, selectedEvent, virtualization }: PreviewOptions = {},
): readonly VirtualDomNode[] => {
  const isInvalidImageMessage = previewEvent === UiStrings.ImageCouldNotBeLoaded
  const isChatMessageUpdatedPreview = !!selectedEvent && isChatMessageUpdatedEvent(selectedEvent)
  const showLineNumbers = !isInvalidImageMessage && !isChatMessageUpdatedPreview
  return getTextNode(previewEvent, { cursor: showLineNumbers ? previewTextCursor : null, showLineNumbers, virtualization })
}

const isOpenAiRequestPreviewEvent = (previewEvent: unknown): previewEvent is SelectedEventDetailsOpenAiRequestResponse => {
  return (
    isRecord(previewEvent) &&
    previewEvent.type === 'ai-request' &&
    isRecord(previewEvent.endValue) &&
    isRecord(previewEvent.endValue.value) &&
    typeof previewEvent.endValue.value.output_text === 'string'
  )
}

export const getPreviewEventNodes = (
  previewEvent: unknown,
  { previewTextCursor = null, selectedEvent, virtualization }: PreviewOptions = {},
): readonly VirtualDomNode[] => {
  if (isOpenAiRequestPreviewEvent(previewEvent)) {
    return getTextEvent(previewEvent.endValue.value.output_text)
  }
  if (typeof previewEvent === 'string') {
    return getTextEvent(previewEvent, { previewTextCursor, selectedEvent, virtualization })
  }
  if (isWriteFilePreview(previewEvent)) {
    const language = getLanguageFromFileExtension(previewEvent.uri)
    const tokenSegments = language ? getSyntaxHighlightTokens(previewEvent.content, language) : undefined
    return getTextNode(previewEvent.content, { cursor: previewTextCursor, showLineNumbers: true, tokenSegments, virtualization })
  }
  if (previewEvent === undefined) {
    return []
  }
  if (isAttachmentImagePreview(previewEvent)) {
    return getImagePreviewDom(previewEvent)
  }
  return getEventNode(previewEvent)
}
