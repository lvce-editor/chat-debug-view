import { expect, test } from '@jest/globals'
import { VirtualDomElements, text } from '@lvce-editor/virtual-dom-worker'
import * as DomEventListenerFunctions from '../src/parts/DomEventListenerFunctions/DomEventListenerFunctions.ts'
import * as GetTableDom from '../src/parts/GetTableDom/GetTableDom.ts'
import * as GetTableHeaderDom from '../src/parts/GetTableHeaderDom/GetTableHeaderDom.ts'
import * as GetTableWrapperDom from '../src/parts/GetTableWrapperDom/GetTableWrapperDom.ts'
import * as TableColumn from '../src/parts/TableColumn/TableColumn.ts'
import * as WhenExpression from '../src/parts/WhenExpression/WhenExpression.ts'

const handleTableHeaderClick = (DomEventListenerFunctions as Record<string, number>).HandleTableHeaderClick

test('getTableHeaderDom should render the table header nodes', () => {
  const dom = GetTableHeaderDom.getTableHeaderDom() as readonly {
    readonly childCount?: number
    readonly className?: string
    readonly scope?: string
  }[]

  expect(dom).toStrictEqual([
    {
      childCount: 1,
      className: 'TableHead',
      onContextMenu: DomEventListenerFunctions.HandleHeaderContextMenu,
      type: VirtualDomElements.THead,
    },
    {
      childCount: 5,
      className: 'TableRow',
      type: VirtualDomElements.Tr,
    },
    {
      childCount: 1,
      className: 'TableCell',
      name: TableColumn.Type,
      onClick: handleTableHeaderClick,
      type: VirtualDomElements.Th,
    },
    text('Type'),
    {
      childCount: 1,
      className: 'TableCell',
      name: TableColumn.Method,
      onClick: handleTableHeaderClick,
      type: VirtualDomElements.Th,
    },
    text('Method'),
    {
      childCount: 1,
      className: 'TableCell',
      name: TableColumn.Status,
      onClick: handleTableHeaderClick,
      type: VirtualDomElements.Th,
    },
    text('Status'),
    {
      childCount: 1,
      className: 'TableCell',
      name: TableColumn.Size,
      onClick: handleTableHeaderClick,
      type: VirtualDomElements.Th,
    },
    text('Size'),
    {
      childCount: 1,
      className: 'TableCell',
      name: TableColumn.Duration,
      onClick: handleTableHeaderClick,
      type: VirtualDomElements.Th,
    },
    text('Time'),
  ])
})

test('getTableHeaderDom should omit hidden columns', () => {
  const dom = GetTableHeaderDom.getTableHeaderDom([TableColumn.Type, TableColumn.Status]) as readonly {
    readonly childCount?: number
    readonly className?: string
    readonly scope?: string
  }[]

  expect(dom).toStrictEqual([
    {
      childCount: 1,
      className: 'TableHead',
      onContextMenu: DomEventListenerFunctions.HandleHeaderContextMenu,
      type: VirtualDomElements.THead,
    },
    {
      childCount: 2,
      className: 'TableRow',
      type: VirtualDomElements.Tr,
    },
    {
      childCount: 1,
      className: 'TableCell',
      name: TableColumn.Type,
      onClick: handleTableHeaderClick,
      type: VirtualDomElements.Th,
    },
    text('Type'),
    {
      childCount: 1,
      className: 'TableCell',
      name: TableColumn.Status,
      onClick: handleTableHeaderClick,
      type: VirtualDomElements.Th,
    },
    text('Status'),
  ])
})

test('getTableDom should render header and body nodes for the table', () => {
  const rowNodes = [
    {
      childCount: 0,
      className: 'TableRow',
      type: VirtualDomElements.Tr,
    },
  ]
  const dom = GetTableDom.getTableDom(rowNodes, 1) as readonly {
    readonly childCount?: number
    readonly className?: string
    readonly onContextMenu?: number
    readonly onFocus?: number
    readonly onPointerDown?: number
    readonly role?: string
    readonly scope?: string
    readonly text?: string
    readonly tabIndex?: number
    readonly type?: number
  }[]

  expect(dom).toStrictEqual([
    {
      childCount: 3,
      className: 'Table',
      onFocus: DomEventListenerFunctions.HandleTableFocus,
      tabIndex: 0,
      type: VirtualDomElements.Table,
    },
    {
      childCount: 5,
      className: 'ColGroup',
      type: VirtualDomElements.ColGroup,
    },
    {
      childCount: 0,
      className: 'TableCol TableColZero',
      type: VirtualDomElements.Col,
    },
    {
      childCount: 0,
      className: 'TableCol TableColOne',
      type: VirtualDomElements.Col,
    },
    {
      childCount: 0,
      className: 'TableCol TableColTwo',
      type: VirtualDomElements.Col,
    },
    {
      childCount: 0,
      className: 'TableCol TableColThree',
      type: VirtualDomElements.Col,
    },
    {
      childCount: 0,
      className: 'TableCol TableColFour',
      type: VirtualDomElements.Col,
    },
    {
      childCount: 1,
      className: 'TableHead',
      onContextMenu: DomEventListenerFunctions.HandleHeaderContextMenu,
      type: VirtualDomElements.THead,
    },
    {
      childCount: 5,
      className: 'TableRow',
      type: VirtualDomElements.Tr,
    },
    {
      childCount: 1,
      className: 'TableCell',
      name: TableColumn.Type,
      onClick: handleTableHeaderClick,
      type: VirtualDomElements.Th,
    },
    text('Type'),
    {
      childCount: 1,
      className: 'TableCell',
      name: TableColumn.Method,
      onClick: handleTableHeaderClick,
      type: VirtualDomElements.Th,
    },
    text('Method'),
    {
      childCount: 1,
      className: 'TableCell',
      name: TableColumn.Status,
      onClick: handleTableHeaderClick,
      type: VirtualDomElements.Th,
    },
    text('Status'),
    {
      childCount: 1,
      className: 'TableCell',
      name: TableColumn.Size,
      onClick: handleTableHeaderClick,
      type: VirtualDomElements.Th,
    },
    text('Size'),
    {
      childCount: 1,
      className: 'TableCell',
      name: TableColumn.Duration,
      onClick: handleTableHeaderClick,
      type: VirtualDomElements.Th,
    },
    text('Time'),
    {
      childCount: 1,
      className: 'TableBody',
      onContextMenu: DomEventListenerFunctions.HandleTableBodyContextMenu,
      onDblClick: DomEventListenerFunctions.HandleTableRowDoubleClick,
      onPointerDown: DomEventListenerFunctions.HandleEventRowClickAt,
      type: VirtualDomElements.TBody,
    },
    {
      childCount: 0,
      className: 'TableRow',
      type: VirtualDomElements.Tr,
    },
  ])
})

test('getTableWrapperDom should render the wrapper node', () => {
  const rowNodes = [
    {
      childCount: 0,
      className: 'TableRow',
      type: VirtualDomElements.Tr,
    },
  ]
  const dom = GetTableWrapperDom.getTableWrapperDom(rowNodes, 1) as readonly {
    readonly childCount?: number
    readonly className?: string
    readonly onFocus?: number
    readonly onWheel?: number
    readonly type?: number
  }[]

  expect(dom).toStrictEqual([
    {
      childCount: 2,
      className: 'TableWrapper',
      onWheel: DomEventListenerFunctions.HandleTableWheel,
      role: 'none',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 3,
      className: 'Table',
      onFocus: DomEventListenerFunctions.HandleTableFocus,
      tabIndex: 0,
      type: VirtualDomElements.Table,
    },
    {
      childCount: 5,
      className: 'ColGroup',
      type: VirtualDomElements.ColGroup,
    },
    {
      childCount: 0,
      className: 'TableCol TableColZero',
      type: VirtualDomElements.Col,
    },
    {
      childCount: 0,
      className: 'TableCol TableColOne',
      type: VirtualDomElements.Col,
    },
    {
      childCount: 0,
      className: 'TableCol TableColTwo',
      type: VirtualDomElements.Col,
    },
    {
      childCount: 0,
      className: 'TableCol TableColThree',
      type: VirtualDomElements.Col,
    },
    {
      childCount: 0,
      className: 'TableCol TableColFour',
      type: VirtualDomElements.Col,
    },
    {
      childCount: 1,
      className: 'TableHead',
      onContextMenu: DomEventListenerFunctions.HandleHeaderContextMenu,
      type: VirtualDomElements.THead,
    },
    {
      childCount: 5,
      className: 'TableRow',
      type: VirtualDomElements.Tr,
    },
    {
      childCount: 1,
      className: 'TableCell',
      name: TableColumn.Type,
      onClick: handleTableHeaderClick,
      type: VirtualDomElements.Th,
    },
    text('Type'),
    {
      childCount: 1,
      className: 'TableCell',
      name: TableColumn.Method,
      onClick: handleTableHeaderClick,
      type: VirtualDomElements.Th,
    },
    text('Method'),
    {
      childCount: 1,
      className: 'TableCell',
      name: TableColumn.Status,
      onClick: handleTableHeaderClick,
      type: VirtualDomElements.Th,
    },
    text('Status'),
    {
      childCount: 1,
      className: 'TableCell',
      name: TableColumn.Size,
      onClick: handleTableHeaderClick,
      type: VirtualDomElements.Th,
    },
    text('Size'),
    {
      childCount: 1,
      className: 'TableCell',
      name: TableColumn.Duration,
      onClick: handleTableHeaderClick,
      type: VirtualDomElements.Th,
    },
    text('Time'),
    {
      childCount: 1,
      className: 'TableBody',
      onContextMenu: DomEventListenerFunctions.HandleTableBodyContextMenu,
      onDblClick: DomEventListenerFunctions.HandleTableRowDoubleClick,
      onPointerDown: DomEventListenerFunctions.HandleEventRowClickAt,
      type: VirtualDomElements.TBody,
    },
    {
      childCount: 0,
      className: 'TableRow',
      type: VirtualDomElements.Tr,
    },
    {
      childCount: 4,
      className: 'Resizers',
      role: 'none',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: 'Resizer ResizerOne',
      name: 'ResizerOne',
      onPointerDown: DomEventListenerFunctions.HandleTableResizerPointerDown,
      role: 'none',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    {
      childCount: 0,
      className: 'ResizerInner',
      role: 'none',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: 'Resizer ResizerTwo',
      name: 'ResizerTwo',
      onPointerDown: DomEventListenerFunctions.HandleTableResizerPointerDown,
      role: 'none',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    {
      childCount: 0,
      className: 'ResizerInner',
      role: 'none',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: 'Resizer ResizerThree',
      name: 'ResizerThree',
      onPointerDown: DomEventListenerFunctions.HandleTableResizerPointerDown,
      role: 'none',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    {
      childCount: 0,
      className: 'ResizerInner',
      role: 'none',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: 'Resizer ResizerFour',
      name: 'ResizerFour',
      onPointerDown: DomEventListenerFunctions.HandleTableResizerPointerDown,
      role: 'none',
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    {
      childCount: 0,
      className: 'ResizerInner',
      role: 'none',
      type: VirtualDomElements.Div,
    },
  ])
})

test('getTableDom should count only direct children for the resizer wrapper', () => {
  const rowNodes = [
    {
      childCount: 0,
      className: 'TableRow',
      type: VirtualDomElements.Tr,
    },
  ]
  const dom = GetTableDom.getTableDom(rowNodes, 1) as readonly {
    readonly childCount?: number
    readonly className?: string
  }[]
  const resizers = dom.find((node) => node.className === 'Resizers')

  expect(resizers).toBeUndefined()
})

test('getTableDom should omit hidden columns from the colgroup', () => {
  const rowNodes = [
    {
      childCount: 0,
      className: 'TableRow',
      type: VirtualDomElements.Tr,
    },
  ]
  const dom = GetTableDom.getTableDom(rowNodes, 1, [TableColumn.Type, TableColumn.Status]) as readonly {
    readonly childCount?: number
    readonly className?: string
    readonly type?: number
  }[]

  expect(dom).toStrictEqual(
    expect.arrayContaining([
      {
        childCount: 2,
        className: 'ColGroup',
        type: VirtualDomElements.ColGroup,
      },
      {
        childCount: 0,
        className: 'TableCol TableColZero',
        type: VirtualDomElements.Col,
      },
      {
        childCount: 0,
        className: 'TableCol TableColOne',
        type: VirtualDomElements.Col,
      },
    ]),
  )
  expect(dom).not.toStrictEqual(
    expect.arrayContaining([
      {
        className: 'TableCol TableColTwo',
        type: VirtualDomElements.Col,
      },
    ]),
  )
})

test('getTableWrapperDom should add a focus outline when focused', () => {
  const rowNodes = [
    {
      childCount: 0,
      className: 'TableRow',
      type: VirtualDomElements.Tr,
    },
  ]
  const dom = GetTableWrapperDom.getTableWrapperDom(rowNodes, 1, undefined, undefined, [], WhenExpression.FocusChatDebugTable) as readonly {
    readonly childCount?: number
    readonly className?: string
    readonly type?: number
  }[]
  const wrapper = dom.find((node) => node.className === 'TableWrapper FocusOutline')
  const table = dom.find((node) => node.className === 'Table')

  expect(wrapper).toStrictEqual(
    expect.objectContaining({
      childCount: 2,
      className: 'TableWrapper FocusOutline',
      role: 'none',
      type: VirtualDomElements.Div,
    }),
  )
  expect(table).toStrictEqual(
    expect.objectContaining({
      childCount: 3,
      className: 'Table',
      onFocus: DomEventListenerFunctions.HandleTableFocus,
      tabIndex: 0,
      type: VirtualDomElements.Table,
    }),
  )
})
