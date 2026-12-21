import { expect, test } from '@jest/globals'
import { getHeaders } from '../src/parts/GetHeaders/GetHeaders.ts'

test('getHeaders should return entries for records', () => {
  expect(getHeaders({ a: 1, b: 2 })).toStrictEqual([
    ['a', 1],
    ['b', 2],
  ])
})

test('getHeaders should return empty array for non-record values', () => {
  expect(getHeaders(null)).toStrictEqual([])
  expect(getHeaders(undefined)).toStrictEqual([])
  expect(getHeaders('x')).toStrictEqual([])
  expect(getHeaders([])).toStrictEqual([])
})
