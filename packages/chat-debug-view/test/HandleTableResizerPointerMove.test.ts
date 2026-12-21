import { expect, test } from '@jest/globals'
import * as HandleTableResizerPointerDown from '../src/parts/HandleTableResizerPointerDown/HandleTableResizerPointerDown.ts'
import * as HandleTableResizerPointerMove from '../src/parts/HandleTableResizerPointerMove/HandleTableResizerPointerMove.ts'
import * as HandleTableResizerPointerUp from '../src/parts/HandleTableResizerPointerUp/HandleTableResizerPointerUp.ts'
import { createDefaultState } from '../src/parts/State/CreateDefaultState.ts'
import * as TableColumn from '../src/parts/TableColumn/TableColumn.ts'

test('handleTableResizerPointerMove should update the first visible column width', () => {
  const pointerDownState = HandleTableResizerPointerDown.handleTableResizerPointerDown(
    {
      ...createDefaultState(),
      tableColumns: TableColumn.getTableColumnsWithVisibility(createDefaultState().tableColumns, ['type', 'duration', 'status']),
      tableWidth: 480,
      width: 900,
      x: 100,
    },
    'ResizerOne',
    0,
  )

  const result = HandleTableResizerPointerMove.handleTableResizerPointerMove(pointerDownState, 340)

  expect(TableColumn.getTableColumnWidths(result.tableColumns)).toStrictEqual({
    duration: 110,
    method: 90,
    size: 100,
    status: 110,
    type: 232,
  })
})

test('handleTableResizerPointerMove should clamp the active visible column width', () => {
  const pointerDownState = HandleTableResizerPointerDown.handleTableResizerPointerDown(
    {
      ...createDefaultState(),
      tableColumns: TableColumn.getTableColumnsWithVisibility(createDefaultState().tableColumns, ['duration', 'status']),
      tableWidth: 480,
      width: 900,
      x: 100,
    },
    'ResizerOne',
    0,
  )

  const result = HandleTableResizerPointerMove.handleTableResizerPointerMove(pointerDownState, 800)

  expect(TableColumn.getTableColumnByName(result.tableColumns, TableColumn.Status)?.width).toBe(400)
})

test('handleTableResizerPointerUp should clear the active resizer id', () => {
  const pointerDownState = HandleTableResizerPointerDown.handleTableResizerPointerDown(createDefaultState(), 'ResizerTwo', 0)

  const result = HandleTableResizerPointerUp.handleTableResizerPointerUp(pointerDownState)

  expect(result.tableResizerDownId).toBe(0)
})
