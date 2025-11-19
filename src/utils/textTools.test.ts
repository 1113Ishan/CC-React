// src/utils/textTools.test.ts
import { reverseText, countWords, toTitleCase } from './textTools'
import { expect, test } from 'vitest'

test('reverse handles emoji', () => {
  expect(reverseText('Hi 👋🏽')).toBe('🏽👋 iH')
})

test('countWords trims and splits correctly', () => {
  expect(countWords('  hello   world  ')).toBe(2)
  expect(countWords('')).toBe(0)
})

test('title case basics', () => {
  expect(toTitleCase('hello from kathmandu')).toBe('Hello From Kathmandu')
})
