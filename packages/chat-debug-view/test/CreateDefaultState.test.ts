import { expect, test } from '@jest/globals'
import { createDetailTabs } from '../src/parts/CreateDetailTabs/CreateDetailTabs.ts'
import * as EventCategoryFilter from '../src/parts/EventCategoryFilter/EventCategoryFilter.ts'
import { getSelectedDetailTab } from '../src/parts/GetSelectedDetailTab/GetSelectedDetailTab.ts'
import { createDefaultState } from '../src/parts/State/CreateDefaultState.ts'
import * as TableColumn from '../src/parts/TableColumn/TableColumn.ts'

test('createDefaultState should return expected defaults', () => {
  const state = createDefaultState()
  const defaultTableColumns = TableColumn.createTableColumns()
  const sortableState = state as typeof state & {
    readonly largeBreakpoint: number
    readonly mediumBreakpoint: number
    readonly sortColumn: string
    readonly sortDescending: boolean
  }
  expect(state).toBeDefined()
  expect(state.categoryFilters).toStrictEqual(EventCategoryFilter.createCategoryFilters())
  expect(state.detailTabs).toStrictEqual(createDetailTabs())
  expect(getSelectedDetailTab(state.detailTabs)).toBe('response')
  expect(state.tableColumns).toStrictEqual(defaultTableColumns)
  expect(TableColumn.getTableColumnWidths(state.tableColumns)).toStrictEqual({
    duration: 110,
    method: 90,
    size: 100,
    status: 110,
    type: 260,
  })
  expect(TableColumn.getTableColumnByName(state.tableColumns, TableColumn.Type)).toStrictEqual({
    defaultWidth: 260,
    isVisible: true,
    label: TableColumn.getTableColumnLabel(defaultTableColumns, TableColumn.Type),
    minimumWidth: 80,
    name: TableColumn.Type,
    width: 260,
  })
  expect(TableColumn.getTableColumnByName(state.tableColumns, TableColumn.Method)?.minimumWidth).toBe(56)
  expect(state.timelineFilterDescription).toBe('')
  expect(state.timelineHeight).toBe(81)
  expect(state.defaultTableWidth).toBe(480)
  expect(state.devtoolsRootGap).toBe(4)
  expect(state.devtoolsTopHeight).toBe(28)
  expect(state.devtoolsTimelineHeight).toBe(88)
  expect(state.horizontalPadding).toBe(16)
  expect(state.leftPadding).toBe(8)
  expect(state.minDetailsWidth).toBe(280)
  expect(state.minTableWidth).toBe(240)
  expect(state.sashWidth).toBe(4)
  expect(state.summaries).toStrictEqual([])
  expect(state.totalResources).toBe(0)
  expect(state.totalTransferred).toBe(0)
  expect(state.tableWidthManuallyResized).toBe(false)
  expect(sortableState.mediumBreakpoint).toBe(600)
  expect(sortableState.largeBreakpoint).toBe(900)
  expect(sortableState.sortColumn).toBe('')
  expect(sortableState.sortDescending).toBe(false)
  expect(state.timelineHorizontalPadding).toBe(10)
  expect(state.viewPadding).toBe(8)
})
