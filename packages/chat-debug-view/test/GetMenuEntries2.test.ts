import { expect, test } from '@jest/globals'
import { MenuItemFlags } from '@lvce-editor/constants'
import { getMenuEntries2 } from '../src/parts/GetMenuEntries2/GetMenuEntries2.ts'
import { MenuChatDebugTableHeader } from '../src/parts/HandleHeaderContextMenu/HandleHeaderContextMenu.ts'
import { MenuChatDebugTableBody } from '../src/parts/HandleTableBodyContextMenu/HandleTableBodyContextMenu.ts'
import { createDefaultState } from '../src/parts/State/CreateDefaultState.ts'
import * as TableColumn from '../src/parts/TableColumn/TableColumn.ts'

test('getMenuEntries2 should return checked table header entries and reset action', () => {
  const state = createDefaultState()

  const result = getMenuEntries2(state, {
    menuId: MenuChatDebugTableHeader,
  })

  expect(result).toStrictEqual([
    {
      args: ['type'],
      command: 'ChatDebug.toggleTableColumnVisibility',
      flags: MenuItemFlags.Checked,
      id: 'type',
      label: 'Type',
    },
    {
      args: ['method'],
      command: 'ChatDebug.toggleTableColumnVisibility',
      flags: MenuItemFlags.Checked,
      id: 'method',
      label: 'Method',
    },
    {
      args: ['status'],
      command: 'ChatDebug.toggleTableColumnVisibility',
      flags: MenuItemFlags.Checked,
      id: 'status',
      label: 'Status',
    },
    {
      args: ['size'],
      command: 'ChatDebug.toggleTableColumnVisibility',
      flags: MenuItemFlags.Checked,
      id: 'size',
      label: 'Size',
    },
    {
      args: ['duration'],
      command: 'ChatDebug.toggleTableColumnVisibility',
      flags: MenuItemFlags.Checked,
      id: 'duration',
      label: 'Time',
    },
    {
      args: [],
      command: 'ChatDebug.resetTableColumns',
      flags: MenuItemFlags.None,
      id: 'reset-columns',
      label: 'Reset columns',
    },
  ])
})

test('getMenuEntries2 should mark hidden table columns as unchecked', () => {
  const state = {
    ...createDefaultState(),
    tableColumns: TableColumn.getTableColumnsWithVisibility(createDefaultState().tableColumns, ['type', 'status']),
  }

  const result = getMenuEntries2(state, {
    menuId: MenuChatDebugTableHeader,
  })

  expect(result[1]?.flags).toBe(MenuItemFlags.Unchecked)
  expect(result[2]?.flags).toBe(MenuItemFlags.Checked)
  expect(result[3]?.flags).toBe(MenuItemFlags.Unchecked)
  expect(result[4]?.flags).toBe(MenuItemFlags.Unchecked)
})

test('getMenuEntries2 should include one toggle entry per table column in state order', () => {
  const state = createDefaultState()

  const result = getMenuEntries2(state, {
    menuId: MenuChatDebugTableHeader,
  })

  const toggleEntryIds: string[] = []
  for (const entry of result) {
    if (entry.command === 'ChatDebug.toggleTableColumnVisibility') {
      toggleEntryIds.push(entry.id)
    }
  }

  expect(toggleEntryIds).toStrictEqual(state.tableColumns.map((column) => column.name))
  expect(toggleEntryIds.filter((id) => id === 'duration')).toHaveLength(1)
  expect(toggleEntryIds.filter((id) => id === 'method')).toHaveLength(1)
})

test('getMenuEntries2 should pass the clicked row index to the copy command', () => {
  const state = createDefaultState()

  const result = getMenuEntries2(state, {
    eventIndex: 3,
    menuId: MenuChatDebugTableBody,
  })

  expect(result).toStrictEqual([
    {
      args: [3],
      command: 'ChatDebug.handleTableRowCopy',
      flags: MenuItemFlags.None,
      id: 'copy',
      label: 'Copy',
    },
    {
      args: [3],
      command: 'ChatDebug.handleTableRowCopyAsFetch',
      flags: MenuItemFlags.None,
      id: 'copy-as-fetch',
      label: 'Copy As Fetch',
    },
    {
      args: [3],
      command: 'ChatDebug.handleTableRowOpenInNewTab',
      flags: MenuItemFlags.None,
      id: 'open-in-new-tab',
      label: 'Open in New Tab',
    },
  ])
})
