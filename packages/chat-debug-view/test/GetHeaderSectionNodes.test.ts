import { expect, test } from '@jest/globals'
import { VirtualDomElements, text } from '@lvce-editor/virtual-dom-worker'
import * as DomEventListenerFunctions from '../src/parts/DomEventListenerFunctions/DomEventListenerFunctions.ts'
import { getHeaderSectionNodes } from '../src/parts/GetHeaderSectionNodes/GetHeaderSectionNodes.ts'
import * as HeaderSectionKey from '../src/parts/HeaderSectionKey/HeaderSectionKey.ts'
import * as InputName from '../src/parts/InputName/InputName.ts'

test('getHeaderSectionNodes should render expanded section with info message', () => {
  const result = getHeaderSectionNodes({
    heading: 'Response Headers',
    info: 'Some headers may not be displayed due to Access-Control-Expose-Headers header.',
    isExpanded: true,
    items: [
      {
        key: 'Server',
        value: 'test',
      },
    ],
    key: HeaderSectionKey.ResponseHeaders,
  })
  expect(result[0]).toStrictEqual({
    childCount: 3,
    className: 'ChatDebugViewHeadersSection',
    type: VirtualDomElements.Section,
  })
  expect(result[1]).toStrictEqual({
    ariaExpanded: true,
    childCount: 1,
    className: 'ChatDebugViewHeadersSectionHeading',
    name: InputName.ToggleHeadersSection,
    onChange: DomEventListenerFunctions.HandleFilterInput,
    onClick: DomEventListenerFunctions.HandleFilterInput,
    type: VirtualDomElements.Button,
    value: HeaderSectionKey.ResponseHeaders,
  })
  expect(result).toContainEqual(text('Response Headers'))
  expect(result).toContainEqual(text('Some headers may not be displayed due to '))
  expect(result).toContainEqual({
    childCount: 3,
    className: 'ChatDebugViewHeadersSectionInfo',
    type: VirtualDomElements.Div,
  })
  expect(result).toContainEqual({
    childCount: 1,
    className: 'ExternalLink',
    href: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Expose-Headers',
    rel: 'noopener noreferrer',
    target: '_blank',
    type: VirtualDomElements.A,
  })
  expect(result).toStrictEqual([
    {
      childCount: 3,
      className: 'ChatDebugViewHeadersSection',
      type: VirtualDomElements.Section,
    },
    {
      ariaExpanded: true,
      childCount: 1,
      className: 'ChatDebugViewHeadersSectionHeading',
      name: InputName.ToggleHeadersSection,
      onChange: DomEventListenerFunctions.HandleFilterInput,
      onClick: DomEventListenerFunctions.HandleFilterInput,
      type: VirtualDomElements.Button,
      value: HeaderSectionKey.ResponseHeaders,
    },
    text('Response Headers'),
    {
      childCount: 1,
      className: 'ChatDebugViewHeadersTable',
      type: VirtualDomElements.Ul,
    },
    {
      childCount: 2,
      className: 'ChatDebugViewHeadersRow ChatDebugViewHeadersRowOdd',
      type: VirtualDomElements.Li,
    },
    {
      childCount: 1,
      className: 'ChatDebugViewHeadersCell ChatDebugViewHeadersCellName',
      type: VirtualDomElements.Div,
    },
    text('Server'),
    {
      childCount: 1,
      className: 'ChatDebugViewHeadersCell ChatDebugViewHeadersCellValue',
      type: VirtualDomElements.Div,
    },
    text('test'),
    {
      childCount: 3,
      className: 'ChatDebugViewHeadersSectionInfo',
      type: VirtualDomElements.Div,
    },
    text('Some headers may not be displayed due to '),
    {
      childCount: 1,
      className: 'ExternalLink',
      href: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Expose-Headers',
      rel: 'noopener noreferrer',
      target: '_blank',
      type: VirtualDomElements.A,
    },
    text('Access-Control-Expose-Headers'),
    text(' header.'),
  ])
  expect(result).toContainEqual(text(' header.'))
})

test('getHeaderSectionNodes should omit table and info when collapsed', () => {
  const result = getHeaderSectionNodes({
    heading: 'General',
    info: 'Info',
    isExpanded: false,
    items: [
      {
        key: 'Status Code',
        value: '200 OK',
      },
    ],
    key: HeaderSectionKey.General,
  })
  expect(result[0]).toStrictEqual({
    childCount: 1,
    className: 'ChatDebugViewHeadersSection',
    type: VirtualDomElements.Section,
  })
  expect(result[1]).toStrictEqual({
    ariaExpanded: false,
    childCount: 1,
    className: 'ChatDebugViewHeadersSectionHeading',
    name: InputName.ToggleHeadersSection,
    onChange: DomEventListenerFunctions.HandleFilterInput,
    onClick: DomEventListenerFunctions.HandleFilterInput,
    type: VirtualDomElements.Button,
    value: HeaderSectionKey.General,
  })
  expect(result).toContainEqual(text('General'))
  expect(result).not.toContainEqual(text('Status Code'))
  expect(result).not.toContainEqual(text('Info'))
})
