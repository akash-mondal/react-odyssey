export interface AchievementDef {
  id: string
  title: string
  description: string
  icon: string
}

export const ACHIEVEMENT_DEFS: AchievementDef[] = [
  { id: 'first-steps', title: 'First Steps', description: 'Complete Chapter 1', icon: '👶' },
  { id: 'hook-master', title: 'Hook Master', description: 'Complete Chapter 3 (Advanced Hooks)', icon: '🪝' },
  { id: 'state-wizard', title: 'State Wizard', description: 'Complete Chapter 5 (State Management)', icon: '🧙' },
  { id: 'under-the-hood', title: 'Under the Hood', description: 'Complete Chapter 7 (React Internals)', icon: '🔬' },
  { id: 'react-master', title: 'React Master', description: 'Complete all 8 chapters', icon: '⚛️' },
  { id: 'perfect-score', title: 'Perfect Score', description: 'Get 20/20 on any quiz', icon: '💯' },
  { id: 'speed-demon', title: 'Speed Demon', description: 'Complete a quiz in under 2 minutes', icon: '⚡' },
  { id: 'comeback-kid', title: 'Comeback Kid', description: 'Pass a quiz after failing it', icon: '🔄' },
  { id: 'on-fire', title: 'On Fire', description: '7-day streak', icon: '🔥' },
  { id: 'dedicated', title: 'Dedicated Learner', description: '14-day streak', icon: '📚' },
  { id: 'half-way', title: 'Halfway There', description: 'Complete 4 chapters', icon: '🏔️' },
]
