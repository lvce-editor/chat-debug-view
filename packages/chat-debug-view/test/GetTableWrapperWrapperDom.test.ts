import { expect, test } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import * as DomEventListenerFunctions from '../src/parts/DomEventListenerFunctions/DomEventListenerFunctions.ts'
import { getTableWrapperWrapperDom } from '../src/parts/GetTableWrapperWrapperDom/GetTableWrapperWrapperDom.ts'
import * as TableColumn from '../src/parts/TableColumn/TableColumn.ts'

test('getTableWrapperWrapperDom should wrap the table wrapper and summary nodes', () => {
  const rowNodes = [
    {
      childCount: 0,
      className: 'TableRow',
      type: VirtualDomElements.Tr,
    },
  ]

  const dom = getTableWrapperWrapperDom(
    rowNodes,
    1,
    TableColumn.defaultVisibleTableColumns,
    TableColumn.createTableColumns(),
    ['2 requests', 'Finish 1s'],
    0,
    '',
    'none',
    false,
  ) as readonly {
    readonly childCount?: number
    readonly className?: string
    readonly role?: string
    readonly type?: number
  }[]

  expect(dom[0]).toStrictEqual(
    expect.objectContaining({
      childCount: 2,
      className: 'TableWrapperWrapper',
      type: VirtualDomElements.Div,
    }),
  )
  expect(dom).toContainEqual(
    expect.objectContaining({
      className: 'TableWrapper',
      onWheel: DomEventListenerFunctions.HandleTableWheel,
      role: 'none',
    }),
  )
  expect(dom).toContainEqual(
    expect.objectContaining({
      className: 'TableSummary',
      role: 'status',
    }),
  )
})
