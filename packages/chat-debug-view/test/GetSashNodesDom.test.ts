import { expect, test } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import * as DomEventListenerFunctions from '../src/parts/DomEventListenerFunctions/DomEventListenerFunctions.ts'
import * as GetSashNodesDom from '../src/parts/GetSashNodesDom/GetSashNodesDom.ts'

test('getSashNodesDom should return empty array when no event is selected', () => {
  const nodes = GetSashNodesDom.getSashNodesDom(false)

  expect(nodes).toStrictEqual([])
})

test('getSashNodesDom should return sash when event is selected', () => {
  const nodes = GetSashNodesDom.getSashNodesDom(true)

  expect(nodes).toStrictEqual([
    {
      childCount: 0,
      className: 'Sash',
      onPointerDown: DomEventListenerFunctions.HandleSashPointerDown,
      type: VirtualDomElements.Button,
    },
  ])
})

test('getSashNodesDom should reuse the selected sash dom', () => {
  const first = GetSashNodesDom.getSashNodesDom(true)
  const second = GetSashNodesDom.getSashNodesDom(true)

  expect(first).toBe(second)
  expect(first[0]).toBe(second[0])
})
