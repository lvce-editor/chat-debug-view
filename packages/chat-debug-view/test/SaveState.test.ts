import { expect, test } from '@jest/globals'
import { createDetailTabs } from '../src/parts/CreateDetailTabs/CreateDetailTabs.ts'
import * as EventCategoryFilter from '../src/parts/EventCategoryFilter/EventCategoryFilter.ts'
import * as SaveState from '../src/parts/SaveState/SaveState.ts'
import { createDefaultState } from '../src/parts/State/CreateDefaultState.ts'
import * as TableColumn from '../src/parts/TableColumn/TableColumn.ts'

test('saveState should persist serializable non-layout state fields', () => {
  const state = {
    ...createDefaultState(),
    categoryFilters: EventCategoryFilter.createCategoryFilters(EventCategoryFilter.Tools),
    detailTabs: createDetailTabs('preview'),
    filterValue: 'error',
    selectedEventId: 3,
    selectedEventIndex: 2,
    sessionId: 'session-1',
    tableColumns: TableColumn.setTableColumnWidths(createDefaultState().tableColumns, {
      duration: 96,
      method: 92,
      size: 100,
      status: 124,
      type: 260,
    }),
    timelineEndSeconds: '7',
    timelineStartSeconds: '5',
  }
  const result = SaveState.saveState(state)

  expect(result).toStrictEqual({
    eventCategoryFilter: 'tools',
    eventCategoryFilters: ['tools'],
    filterValue: 'error',
    selectedDetailTab: 'preview',
    selectedEventId: 3,
    sessionId: 'session-1',
    tableColumnWidths: {
      duration: 96,
      method: 92,
      size: 100,
      status: 124,
      type: 260,
    },
    timelineEndSeconds: '7',
    timelineStartSeconds: '5',
    visibleTableColumns: ['type', 'method', 'status', 'size', 'duration'],
  })
})
