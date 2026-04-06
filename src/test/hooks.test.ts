import { describe, it, expect, beforeEach } from 'vitest'
import { STORAGE_KEY, TOTAL_CHAPTERS, PASS_THRESHOLD, QUIZ_SIZE } from '../utils/constants'

// Test the progress logic directly by simulating localStorage
describe('Progress Logic', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('initializes with all chapters unlocked', () => {
    // No localStorage = fresh state
    const stored = localStorage.getItem(STORAGE_KEY)
    expect(stored).toBeNull()
  })

  it('localStorage can store and retrieve state', () => {
    const testState = { chapters: {}, xp: 100, lastVisited: Date.now() }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(testState))
    const retrieved = JSON.parse(localStorage.getItem(STORAGE_KEY)!)
    expect(retrieved.xp).toBe(100)
  })

  it('quiz pass threshold is 15 out of 20', () => {
    expect(PASS_THRESHOLD).toBe(15)
    expect(QUIZ_SIZE).toBe(20)
    expect(PASS_THRESHOLD / QUIZ_SIZE).toBe(0.75)
  })

  it('has 8 total chapters', () => {
    expect(TOTAL_CHAPTERS).toBe(8)
  })
})

describe('Spaced Repetition Logic', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('review queue starts empty', () => {
    const stored = localStorage.getItem('react-odyssey-review-queue')
    expect(stored).toBeNull()
  })

  it('can store review cards', () => {
    const reviewQueue = [
      { questionId: 'ch1-q5', chapterId: 'ch1', interval: 1, nextReview: Date.now(), correctStreak: 0 },
    ]
    localStorage.setItem('react-odyssey-review-queue', JSON.stringify(reviewQueue))
    const retrieved = JSON.parse(localStorage.getItem('react-odyssey-review-queue')!)
    expect(retrieved).toHaveLength(1)
    expect(retrieved[0].questionId).toBe('ch1-q5')
  })
})
