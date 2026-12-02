import { describe, it, expect } from 'vitest'
import { avgMarks, isAtRisk, studentLabel } from './utils'

describe('avgMarks', () => {
  it('calculates the average of two subjects', () => {
    expect(avgMarks({ marks: { a: 40, b: 60 } })).toBe(50)
  })

  it('calculates the average of three subjects', () => {
    expect(avgMarks({ marks: { a: 70, b: 80, c: 90 } })).toBe(80)
  })

  it('returns the mark itself for a single subject', () => {
    expect(avgMarks({ marks: { a: 65 } })).toBe(65)
  })

  it('handles decimal averages', () => {
    expect(avgMarks({ marks: { a: 75, b: 76 } })).toBe(75.5)
  })
})

describe('isAtRisk', () => {
  it('flags low attendance', () => {
    expect(isAtRisk({ attendance: 60, marks: { a: 80, b: 90 } })).toBe(true)
  })

  it('flags low average marks', () => {
    expect(isAtRisk({ attendance: 90, marks: { a: 30, b: 40 } })).toBe(true)
  })

  it('does not flag a student with good attendance and marks', () => {
    expect(isAtRisk({ attendance: 90, marks: { a: 70, b: 80 } })).toBe(false)
  })

  it('treats attendance of exactly 75 as safe', () => {
    expect(isAtRisk({ attendance: 75, marks: { a: 70, b: 80 } })).toBe(false)
  })

  it('treats attendance of 74 as at risk', () => {
    expect(isAtRisk({ attendance: 74, marks: { a: 70, b: 80 } })).toBe(true)
  })

  it('treats an average of exactly 40 as safe', () => {
    expect(isAtRisk({ attendance: 80, marks: { a: 40, b: 40 } })).toBe(false)
  })

  it('flags an average just below 40', () => {
    expect(isAtRisk({ attendance: 80, marks: { a: 39, b: 40 } })).toBe(true)
  })

  it('flags a student who fails on both attendance and marks', () => {
    expect(isAtRisk({ attendance: 50, marks: { a: 20, b: 30 } })).toBe(true)
  })
})

describe('studentLabel', () => {
  it('joins the id and name with a dash', () => {
    expect(studentLabel({ id: 'S101', name: 'Asha' })).toBe('S101 - Asha')
  })

  it('works with a numeric id', () => {
    expect(studentLabel({ id: 7, name: 'Ravi' })).toBe('7 - Ravi')
  })
})