import { qChapter1 } from './q-chapter1'
import { qChapter2 } from './q-chapter2'
import { qChapter3 } from './q-chapter3'
import { qChapter4 } from './q-chapter4'
import { qChapter5 } from './q-chapter5'
import { qChapter6 } from './q-chapter6'
import { qChapter7 } from './q-chapter7'
import { qChapter8 } from './q-chapter8'
import type { FlashcardQuestion } from '../types'

const allQuestions: Record<string, FlashcardQuestion[]> = {
  ch1: qChapter1,
  ch2: qChapter2,
  ch3: qChapter3,
  ch4: qChapter4,
  ch5: qChapter5,
  ch6: qChapter6,
  ch7: qChapter7,
  ch8: qChapter8,
}

export function getQuestionsByChapter(chapterId: string): FlashcardQuestion[] {
  return allQuestions[chapterId] ?? []
}
