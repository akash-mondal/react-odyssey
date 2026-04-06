import { describe, it, expect } from 'vitest'
import { shuffle, pickRandom } from '../utils/shuffle'
import { cn } from '../utils/cn'

describe('shuffle', () => {
  it('returns array of same length', () => {
    const input = [1, 2, 3, 4, 5]
    const result = shuffle(input)
    expect(result).toHaveLength(input.length)
  })

  it('does not mutate the original array', () => {
    const input = [1, 2, 3, 4, 5]
    const copy = [...input]
    shuffle(input)
    expect(input).toEqual(copy)
  })

  it('contains all original elements', () => {
    const input = [1, 2, 3, 4, 5]
    const result = shuffle(input)
    expect(result.sort()).toEqual(input.sort())
  })

  it('handles empty array', () => {
    expect(shuffle([])).toEqual([])
  })

  it('handles single element', () => {
    expect(shuffle([42])).toEqual([42])
  })
})

describe('pickRandom', () => {
  it('returns n items from the array', () => {
    const input = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    const result = pickRandom(input, 3)
    expect(result).toHaveLength(3)
  })

  it('returns all items if n >= array length', () => {
    const input = [1, 2, 3]
    const result = pickRandom(input, 5)
    expect(result).toHaveLength(3)
  })

  it('returns unique items (no duplicates)', () => {
    const input = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    const result = pickRandom(input, 5)
    expect(new Set(result).size).toBe(result.length)
  })

  it('all returned items exist in original', () => {
    const input = [1, 2, 3, 4, 5]
    const result = pickRandom(input, 3)
    for (const item of result) {
      expect(input).toContain(item)
    }
  })
})

describe('cn', () => {
  it('merges class names', () => {
    const result = cn('foo', 'bar')
    expect(result).toBe('foo bar')
  })

  it('handles conditional classes', () => {
    const result = cn('base', false && 'hidden', true && 'visible')
    expect(result).toContain('visible')
    expect(result).not.toContain('hidden')
  })

  it('merges tailwind classes correctly', () => {
    const result = cn('px-4', 'px-6')
    expect(result).toBe('px-6')
  })
})
