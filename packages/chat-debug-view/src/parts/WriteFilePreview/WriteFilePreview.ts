export interface WriteFilePreview {
  readonly content: string
  readonly previewType: 'write-file'
  readonly uri: string
}

export const isWriteFilePreview = (value: unknown): value is WriteFilePreview => {
  return (
    typeof value === 'object' &&
    value !== null &&
    'previewType' in value &&
    value.previewType === 'write-file' &&
    'content' in value &&
    typeof value.content === 'string' &&
    'uri' in value &&
    typeof value.uri === 'string'
  )
}
