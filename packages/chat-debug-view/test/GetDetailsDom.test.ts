import { expect, test } from '@jest/globals'
import { VirtualDomElements, text } from '@lvce-editor/virtual-dom-worker'
import { createDetailTabs } from '../src/parts/CreateDetailTabs/CreateDetailTabs.ts'
import * as DomEventListenerFunctions from '../src/parts/DomEventListenerFunctions/DomEventListenerFunctions.ts'
import * as GetDetailsDom from '../src/parts/GetDetailsDom/GetDetailsDom.ts'
import { getEndText } from '../src/parts/GetEndText/GetEndText.ts'
import { getStartText } from '../src/parts/GetStartText/GetStartText.ts'

const detailTabs = createDetailTabs()
const previewDetailTabs = createDetailTabs('preview')
const payloadDetailTabs = createDetailTabs('payload')
const timingDetailTabs = createDetailTabs('timing')

test('getDetailsDom should render details panel nodes, close control, and tabs', () => {
  const selectedEventNodes = [
    {
      childCount: 1,
      className: 'SelectedEventNode',
      type: VirtualDomElements.Div,
    },
  ]

  const dom = GetDetailsDom.getDetailsDom(selectedEventNodes, undefined, undefined, null, detailTabs) as readonly {
    readonly ['aria-label']?: string
    readonly ['aria-controls']?: string
    readonly ariaSelected?: boolean
    readonly childCount?: number
    readonly className?: string
    readonly name?: string
    readonly onChange?: number
    readonly onClick?: number
    readonly onFocus?: number
    readonly onContextMenu?: number
    readonly role?: string
    readonly tabIndex?: number
  }[]

  expect(dom).toStrictEqual([
    {
      childCount: 2,
      className: 'ChatDebugViewDetails',
      type: VirtualDomElements.Section,
    },
    {
      childCount: 2,
      className: 'ChatDebugViewDetailsTop',
      onContextMenu: DomEventListenerFunctions.HandleDetailsTopContextMenu,
      type: VirtualDomElements.Div,
    },
    {
      'aria-label': 'Close details',
      childCount: 1,
      className: 'ChatDebugViewDetailsClose',
      name: 'closeDetails',
      onChange: DomEventListenerFunctions.HandleCloseDetails,
      onClick: DomEventListenerFunctions.HandleCloseDetails,
      type: VirtualDomElements.Button,
      value: 'close',
    },
    {
      childCount: 0,
      className: 'MaskIcon MaskIconClose',
      type: VirtualDomElements.Div,
    },
    {
      'aria-label': 'Detail sections',
      childCount: 4,
      className: 'ChatDebugViewDetailsTabs',
      role: 'tablist',
      type: VirtualDomElements.Div,
    },
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-preview',
      ariaSelected: false,
      childCount: 1,
      className: 'PanelTab',
      name: 'preview',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    text('Preview'),
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-payload',
      ariaSelected: false,
      childCount: 1,
      className: 'PanelTab',
      name: 'payload',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    text('Payload'),
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-response',
      ariaSelected: true,
      childCount: 1,
      className: 'PanelTab PanelTabSelected',
      name: 'response',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: 0,
      type: VirtualDomElements.Button,
    },
    text('Response'),
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-timing',
      ariaSelected: false,
      childCount: 1,
      className: 'PanelTab',
      name: 'timing',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    text('Timing'),
    {
      'aria-label': 'Response',
      childCount: 1,
      className: 'ChatDebugViewDetailsBottom',
      id: 'ChatDebugViewDetailsPanel-response',
      onContextMenu: DomEventListenerFunctions.HandleDetailsContextMenu,
      role: 'tabpanel',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: 'SelectedEventNode',
      type: VirtualDomElements.Div,
    },
  ])
})

test('getDetailsDom should return an empty array when there is no selected event content', () => {
  const dom = GetDetailsDom.getDetailsDom([], [], [], null, detailTabs)

  expect(dom).toStrictEqual([])
})

test('getDetailsDom should render timing panel content when timing tab is selected', () => {
  const event = {
    ended: '2026-03-08T00:00:01.250Z',
    eventId: 1,
    started: '2026-03-08T00:00:01.000Z',
    subType: 'request',
    type: 'request',
  } as const

  const dom = GetDetailsDom.getDetailsDom(
    [
      {
        childCount: 1,
        className: 'SelectedEventNode',
        type: VirtualDomElements.Div,
      },
    ],
    undefined,
    undefined,
    event,
    timingDetailTabs,
  ) as readonly {
    readonly ['aria-label']?: string
    readonly ariaSelected?: boolean
    readonly className?: string
    readonly role?: string
    readonly text?: string
  }[]

  expect(dom).toStrictEqual([
    {
      childCount: 2,
      className: 'ChatDebugViewDetails',
      type: VirtualDomElements.Section,
    },
    {
      childCount: 2,
      className: 'ChatDebugViewDetailsTop',
      onContextMenu: DomEventListenerFunctions.HandleDetailsTopContextMenu,
      type: VirtualDomElements.Div,
    },
    {
      'aria-label': 'Close details',
      childCount: 1,
      className: 'ChatDebugViewDetailsClose',
      name: 'closeDetails',
      onChange: DomEventListenerFunctions.HandleCloseDetails,
      onClick: DomEventListenerFunctions.HandleCloseDetails,
      type: VirtualDomElements.Button,
      value: 'close',
    },
    {
      childCount: 0,
      className: 'MaskIcon MaskIconClose',
      type: VirtualDomElements.Div,
    },
    {
      'aria-label': 'Detail sections',
      childCount: 4,
      className: 'ChatDebugViewDetailsTabs',
      role: 'tablist',
      type: VirtualDomElements.Div,
    },
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-preview',
      ariaSelected: false,
      childCount: 1,
      className: 'PanelTab',
      name: 'preview',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    text('Preview'),
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-payload',
      ariaSelected: false,
      childCount: 1,
      className: 'PanelTab',
      name: 'payload',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    text('Payload'),
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-response',
      ariaSelected: false,
      childCount: 1,
      className: 'PanelTab',
      name: 'response',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    text('Response'),
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-timing',
      ariaSelected: true,
      childCount: 1,
      className: 'PanelTab PanelTabSelected',
      name: 'timing',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: 0,
      type: VirtualDomElements.Button,
    },
    text('Timing'),
    {
      'aria-label': 'Timing',
      childCount: 1,
      className: 'ChatDebugViewDetailsBottom',
      id: 'ChatDebugViewDetailsPanel-timing',
      onContextMenu: DomEventListenerFunctions.HandleDetailsContextMenu,
      role: 'tabpanel',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 4,
      className: 'ChatDebugViewTiming',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: 'ChatDebugViewTimingPreview',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 4,
      className: 'ChatDebugViewTimingPreviewTrack',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      className: 'ChatDebugViewTimingPreviewRail',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: 'ChatDebugViewTimingPreviewTrackOverlay',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: 'ChatDebugViewTimingPreviewSegment',
      style: 'left:0%;width:100%;min-width:2px;',
      type: VirtualDomElements.Div,
    },
    text('250ms'),
    {
      childCount: 0,
      className: 'ChatDebugViewTimingPreviewMarker ChatDebugViewTimingPreviewMarkerStart',
      style: 'left:12px;',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      className: 'ChatDebugViewTimingPreviewMarker ChatDebugViewTimingPreviewMarkerEnd',
      style: 'right:12px;',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 2,
      className: 'ChatDebugViewTimingRow',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: 'ChatDebugViewTimingLabel',
      type: VirtualDomElements.Span,
    },
    text('Started'),
    {
      childCount: 1,
      className: 'ChatDebugViewTimingValue',
      type: VirtualDomElements.Span,
    },
    text(getStartText(event)),
    {
      childCount: 2,
      className: 'ChatDebugViewTimingRow',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: 'ChatDebugViewTimingLabel',
      type: VirtualDomElements.Span,
    },
    text('Ended'),
    {
      childCount: 1,
      className: 'ChatDebugViewTimingValue',
      type: VirtualDomElements.Span,
    },
    text(getEndText(event)),
    {
      childCount: 2,
      className: 'ChatDebugViewTimingRow',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: 'ChatDebugViewTimingLabel',
      type: VirtualDomElements.Span,
    },
    text('Time'),
    {
      childCount: 1,
      className: 'ChatDebugViewTimingValue',
      type: VirtualDomElements.Span,
    },
    text('250ms'),
  ])
})

test('getDetailsDom should render selected event content when preview tab is selected', () => {
  const selectedEventNodes = [
    {
      childCount: 1,
      className: 'SelectedEventNode',
      type: VirtualDomElements.Div,
    },
  ]

  const dom = GetDetailsDom.getDetailsDom(selectedEventNodes, undefined, undefined, null, previewDetailTabs) as readonly {
    readonly ['aria-label']?: string
    readonly ariaSelected?: boolean
    readonly className?: string
    readonly role?: string
    readonly text?: string
    readonly value?: string
  }[]

  expect(dom).toStrictEqual([
    {
      childCount: 2,
      className: 'ChatDebugViewDetails',
      type: VirtualDomElements.Section,
    },
    {
      childCount: 2,
      className: 'ChatDebugViewDetailsTop',
      onContextMenu: DomEventListenerFunctions.HandleDetailsTopContextMenu,
      type: VirtualDomElements.Div,
    },
    {
      'aria-label': 'Close details',
      childCount: 1,
      className: 'ChatDebugViewDetailsClose',
      name: 'closeDetails',
      onChange: DomEventListenerFunctions.HandleCloseDetails,
      onClick: DomEventListenerFunctions.HandleCloseDetails,
      type: VirtualDomElements.Button,
      value: 'close',
    },
    {
      childCount: 0,
      className: 'MaskIcon MaskIconClose',
      type: VirtualDomElements.Div,
    },
    {
      'aria-label': 'Detail sections',
      childCount: 4,
      className: 'ChatDebugViewDetailsTabs',
      role: 'tablist',
      type: VirtualDomElements.Div,
    },
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-preview',
      ariaSelected: true,
      childCount: 1,
      className: 'PanelTab PanelTabSelected',
      name: 'preview',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: 0,
      type: VirtualDomElements.Button,
    },
    text('Preview'),
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-payload',
      ariaSelected: false,
      childCount: 1,
      className: 'PanelTab',
      name: 'payload',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    text('Payload'),
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-response',
      ariaSelected: false,
      childCount: 1,
      className: 'PanelTab',
      name: 'response',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    text('Response'),
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-timing',
      ariaSelected: false,
      childCount: 1,
      className: 'PanelTab',
      name: 'timing',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    text('Timing'),
    {
      'aria-label': 'Preview',
      childCount: 1,
      className: 'ChatDebugViewDetailsBottom',
      id: 'ChatDebugViewDetailsPanel-preview',
      onContextMenu: DomEventListenerFunctions.HandleDetailsContextMenu,
      role: 'tabpanel',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: 'SelectedEventNode',
      type: VirtualDomElements.Div,
    },
  ])
})

test('getDetailsDom should hide the timing tab when the selected event has no timing details', () => {
  const selectedEventNodes = [
    {
      childCount: 1,
      className: 'SelectedEventNode',
      type: VirtualDomElements.Div,
    },
  ]
  const event = {
    eventId: 1,
    subType: 'chat-message-added',
    text: 'hello',
    timestamp: '2026-03-08T00:00:01.000Z',
    type: 'chat-message-added',
  } as const

  const dom = GetDetailsDom.getDetailsDom(selectedEventNodes, undefined, undefined, event, timingDetailTabs) as readonly {
    readonly ['aria-label']?: string
    readonly ariaSelected?: boolean
    readonly childCount?: number
    readonly className?: string
    readonly name?: string
    readonly role?: string
    readonly text?: string
  }[]

  expect(dom).toStrictEqual([
    {
      childCount: 2,
      className: 'ChatDebugViewDetails',
      type: VirtualDomElements.Section,
    },
    {
      childCount: 2,
      className: 'ChatDebugViewDetailsTop',
      onContextMenu: DomEventListenerFunctions.HandleDetailsTopContextMenu,
      type: VirtualDomElements.Div,
    },
    {
      'aria-label': 'Close details',
      childCount: 1,
      className: 'ChatDebugViewDetailsClose',
      name: 'closeDetails',
      onChange: DomEventListenerFunctions.HandleCloseDetails,
      onClick: DomEventListenerFunctions.HandleCloseDetails,
      type: VirtualDomElements.Button,
      value: 'close',
    },
    {
      childCount: 0,
      className: 'MaskIcon MaskIconClose',
      type: VirtualDomElements.Div,
    },
    {
      'aria-label': 'Detail sections',
      childCount: 3,
      className: 'ChatDebugViewDetailsTabs',
      role: 'tablist',
      type: VirtualDomElements.Div,
    },
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-preview',
      ariaSelected: false,
      childCount: 1,
      className: 'PanelTab',
      name: 'preview',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    text('Preview'),
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-payload',
      ariaSelected: false,
      childCount: 1,
      className: 'PanelTab',
      name: 'payload',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    text('Payload'),
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-response',
      ariaSelected: true,
      childCount: 1,
      className: 'PanelTab PanelTabSelected',
      name: 'response',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: 0,
      type: VirtualDomElements.Button,
    },
    text('Response'),
    {
      'aria-label': 'Response',
      childCount: 1,
      className: 'ChatDebugViewDetailsBottom',
      id: 'ChatDebugViewDetailsPanel-response',
      onContextMenu: DomEventListenerFunctions.HandleDetailsContextMenu,
      role: 'tabpanel',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: 'SelectedEventNode',
      type: VirtualDomElements.Div,
    },
  ])
})

test('getDetailsDom should render payload content when payload tab is selected', () => {
  const previewNodes = [
    {
      childCount: 1,
      className: 'PreviewNode',
      type: VirtualDomElements.Div,
    },
  ]
  const payloadNodes = [
    {
      childCount: 1,
      className: 'PayloadNode',
      type: VirtualDomElements.Div,
    },
  ]

  const dom = GetDetailsDom.getDetailsDom(previewNodes, payloadNodes, previewNodes, null, payloadDetailTabs) as readonly {
    readonly ['aria-label']?: string
    readonly ariaSelected?: boolean
    readonly className?: string
    readonly name?: string
    readonly role?: string
    readonly text?: string
  }[]

  expect(dom).toStrictEqual([
    {
      childCount: 2,
      className: 'ChatDebugViewDetails',
      type: VirtualDomElements.Section,
    },
    {
      childCount: 2,
      className: 'ChatDebugViewDetailsTop',
      onContextMenu: DomEventListenerFunctions.HandleDetailsTopContextMenu,
      type: VirtualDomElements.Div,
    },
    {
      'aria-label': 'Close details',
      childCount: 1,
      className: 'ChatDebugViewDetailsClose',
      name: 'closeDetails',
      onChange: DomEventListenerFunctions.HandleCloseDetails,
      onClick: DomEventListenerFunctions.HandleCloseDetails,
      type: VirtualDomElements.Button,
      value: 'close',
    },
    {
      childCount: 0,
      className: 'MaskIcon MaskIconClose',
      type: VirtualDomElements.Div,
    },
    {
      'aria-label': 'Detail sections',
      childCount: 4,
      className: 'ChatDebugViewDetailsTabs',
      role: 'tablist',
      type: VirtualDomElements.Div,
    },
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-preview',
      ariaSelected: false,
      childCount: 1,
      className: 'PanelTab',
      name: 'preview',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    text('Preview'),
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-payload',
      ariaSelected: true,
      childCount: 1,
      className: 'PanelTab PanelTabSelected',
      name: 'payload',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: 0,
      type: VirtualDomElements.Button,
    },
    text('Payload'),
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-response',
      ariaSelected: false,
      childCount: 1,
      className: 'PanelTab',
      name: 'response',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    text('Response'),
    {
      'aria-controls': 'ChatDebugViewDetailsPanel-timing',
      ariaSelected: false,
      childCount: 1,
      className: 'PanelTab',
      name: 'timing',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    text('Timing'),
    {
      'aria-label': 'Payload',
      childCount: 1,
      className: 'ChatDebugViewDetailsBottom',
      id: 'ChatDebugViewDetailsPanel-payload',
      onContextMenu: DomEventListenerFunctions.HandleDetailsContextMenu,
      role: 'tabpanel',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: 'PayloadNode',
      type: VirtualDomElements.Div,
    },
  ])
})
