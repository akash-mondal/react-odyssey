import type { MiniGame } from '../types'
import { gamesChapter1 } from './games-chapter1'
import { gamesChapter2 } from './games-chapter2'
import { gamesChapter3 } from './games-chapter3'
import { gamesChapter4 } from './games-chapter4'
import { gamesChapter5 } from './games-chapter5'
import { gamesChapter6 } from './games-chapter6'
import { gamesChapter7 } from './games-chapter7'
import { gamesChapter8 } from './games-chapter8'

const gamesByChapter: Record<string, MiniGame[]> = {
  'ch1': gamesChapter1,
  'ch2': gamesChapter2,
  'ch3': gamesChapter3,
  'ch4': gamesChapter4,
  'ch5': gamesChapter5,
  'ch6': gamesChapter6,
  'ch7': gamesChapter7,
  'ch8': gamesChapter8,
}

export function getGamesByChapter(chapterId: string): MiniGame[] {
  return gamesByChapter[chapterId] ?? []
}
