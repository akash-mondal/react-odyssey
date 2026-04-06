import { describe, it, expect } from 'vitest'
import { chapters } from '../data/chapters'
import { getQuestionsByChapter } from '../data/questions'
import { QUIZ_SIZE, TOTAL_CHAPTERS } from '../utils/constants'

describe('Chapter Data', () => {
  it('has exactly 8 chapters', () => {
    expect(chapters).toHaveLength(TOTAL_CHAPTERS)
  })

  it('each chapter has a unique id matching ch1-ch8', () => {
    const ids = chapters.map(c => c.id)
    expect(ids).toEqual(['ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ch7', 'ch8'])
  })

  it('each chapter has at least 3 sections', () => {
    for (const chapter of chapters) {
      expect(chapter.sections.length).toBeGreaterThanOrEqual(3)
    }
  })

  it('each section has a unique id', () => {
    for (const chapter of chapters) {
      const sectionIds = chapter.sections.map(s => s.id)
      expect(new Set(sectionIds).size).toBe(sectionIds.length)
    }
  })

  it('each section has at least 1 content block', () => {
    for (const chapter of chapters) {
      for (const section of chapter.sections) {
        expect(section.content.length).toBeGreaterThanOrEqual(1)
      }
    }
  })

  it('chapter numbers are sequential 1-8', () => {
    chapters.forEach((chapter, i) => {
      expect(chapter.number).toBe(i + 1)
    })
  })

  it('each chapter has title, subtitle, and estimatedMinutes', () => {
    for (const chapter of chapters) {
      expect(chapter.title).toBeTruthy()
      expect(chapter.subtitle).toBeTruthy()
      expect(chapter.estimatedMinutes).toBeGreaterThan(0)
    }
  })
})

describe('Question Data', () => {
  it('each chapter has at least QUIZ_SIZE questions', () => {
    for (let i = 1; i <= TOTAL_CHAPTERS; i++) {
      const questions = getQuestionsByChapter(`ch${i}`)
      expect(questions.length).toBeGreaterThanOrEqual(QUIZ_SIZE)
    }
  })

  it('each question has exactly 4 options', () => {
    for (let i = 1; i <= TOTAL_CHAPTERS; i++) {
      const questions = getQuestionsByChapter(`ch${i}`)
      for (const q of questions) {
        expect(q.options).toHaveLength(4)
      }
    }
  })

  it('each question has correctIndex 0', () => {
    for (let i = 1; i <= TOTAL_CHAPTERS; i++) {
      const questions = getQuestionsByChapter(`ch${i}`)
      for (const q of questions) {
        expect(q.correctIndex).toBe(0)
      }
    }
  })

  it('each question has a unique id within its chapter', () => {
    for (let i = 1; i <= TOTAL_CHAPTERS; i++) {
      const questions = getQuestionsByChapter(`ch${i}`)
      const ids = questions.map(q => q.id)
      expect(new Set(ids).size).toBe(ids.length)
    }
  })

  it('each question has a valid difficulty', () => {
    for (let i = 1; i <= TOTAL_CHAPTERS; i++) {
      const questions = getQuestionsByChapter(`ch${i}`)
      for (const q of questions) {
        expect(['easy', 'medium', 'hard']).toContain(q.difficulty)
      }
    }
  })

  it('each question belongs to its chapter', () => {
    for (let i = 1; i <= TOTAL_CHAPTERS; i++) {
      const chapterId = `ch${i}`
      const questions = getQuestionsByChapter(chapterId)
      for (const q of questions) {
        expect(q.chapterId).toBe(chapterId)
      }
    }
  })
})
