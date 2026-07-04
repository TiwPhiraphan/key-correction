import { describe, expect, test } from 'bun:test'
import { KeyCorrection } from '../src/index'

describe('KeyCorrection', () => {
  test('converts English keyboard input to Thai layout', () => {
    expect(KeyCorrection('ธ็ธ/จตตถุึถ-ถ', 'EN')).toBe('THT2099567535')
  })
  test('converts Thai keyboard input back to English layout', () => {
    expect(KeyCorrection('THT2099567535', 'TH')).toBe('ธ็ธ/จตตถุึถ-ถ')
  })
  test('round-trips every mapped character both ways', () => {
    const enChars = "`1234567890-=[]\\;',./abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ~!@#$%^&*()_+{}|:\"<>?"
    for (const ch of enChars) {
      const th = KeyCorrection(ch, 'TH')
      expect(KeyCorrection(th, 'EN')).toBe(ch)
    }
  })
  test('converts numbers/symbols row', () => {
    expect(KeyCorrection('1234567890-=', 'TH')).toBe('ๅ/-ภถุึคตจขช')
  })
  test('handles empty string', () => {
    expect(KeyCorrection('', 'TH')).toBe('')
    expect(KeyCorrection('', 'EN')).toBe('')
  })
})
