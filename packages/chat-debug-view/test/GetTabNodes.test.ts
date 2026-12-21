import { expect, test } from '@jest/globals'
import { VirtualDomElements, text } from '@lvce-editor/virtual-dom-worker'
import * as ChatDebugStrings from '../src/parts/ChatDebugStrings/ChatDebugStrings.ts'
import { ChatDebugViewDetailsTabs } from '../src/parts/ClassNames/ClassNames.ts'
import { createDetailTabs } from '../src/parts/CreateDetailTabs/CreateDetailTabs.ts'
import * as DomEventListenerFunctions from '../src/parts/DomEventListenerFunctions/DomEventListenerFunctions.ts'
import { getTabNodes } from '../src/parts/GetTabNodes/GetTabNodes.ts'

const detailTabs = createDetailTabs('timing')
const tokenUsageEvent = {
  eventId: 1,
  subType: 'ai-response',
  type: 'ai-response',
  value: {
    usage: {
      input_tokens: 224,
      output_tokens: 5,
    },
  },
} as const
const tokenDetailTabs = createDetailTabs('tokens', tokenUsageEvent)

test('getTabNodes should render detail tabs and mark the selected tab', () => {
  const result = getTabNodes(detailTabs) as readonly {
    readonly ['aria-controls']?: string
    readonly ariaSelected?: boolean
    readonly childCount?: number
    readonly className?: string
    readonly name?: string
    readonly onChange?: number
    readonly onClick?: number
    readonly onFocus?: number
    readonly role?: string
    readonly tabIndex?: number
    readonly type?: number
  }[]

  expect(result).toStrictEqual([
    {
      'aria-label': ChatDebugStrings.detailSections(),
      childCount: 4,
      className: ChatDebugViewDetailsTabs,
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
  ])
})

test('getTabNodes should render the tokens tab when usage data is available', () => {
  const result = getTabNodes(tokenDetailTabs) as readonly {
    readonly ['aria-controls']?: string
    readonly ariaSelected?: boolean
    readonly childCount?: number
    readonly className?: string
    readonly name?: string
    readonly onChange?: number
    readonly onClick?: number
    readonly onFocus?: number
    readonly role?: string
    readonly tabIndex?: number
    readonly text?: string
    readonly type?: number
  }[]

  expect(result).toStrictEqual([
    {
      'aria-label': ChatDebugStrings.detailSections(),
      childCount: 4,
      className: ChatDebugViewDetailsTabs,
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
      'aria-controls': 'ChatDebugViewDetailsPanel-tokens',
      ariaSelected: true,
      childCount: 1,
      className: 'PanelTab PanelTabSelected',
      name: 'tokens',
      onChange: DomEventListenerFunctions.SelectDetailTab,
      onClick: DomEventListenerFunctions.SelectDetailTab,
      onFocus: DomEventListenerFunctions.HandleDetailTabsFocus,
      role: 'tab',
      tabIndex: 0,
      type: VirtualDomElements.Button,
    },
    text('Tokens'),
  ])
})
