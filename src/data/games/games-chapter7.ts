import type { MiniGame } from '../types'

export const gamesChapter7: MiniGame[] = [
  {
    type: 'concept-match',
    id: 'ch7-match-1',
    chapterId: 'ch7',
    title: 'React Internals',
    pairs: [
      { term: 'Virtual DOM', definition: 'Lightweight JavaScript representation of the actual DOM tree' },
      { term: 'Reconciliation', definition: 'Algorithm that diffs old and new virtual trees to find minimal updates' },
      { term: 'Fiber', definition: 'Internal unit of work that enables incremental rendering' },
      { term: 'Commit phase', definition: 'When React applies DOM mutations after diffing is complete' },
      { term: 'Render phase', definition: 'When React calls components and computes what changed (can be paused)' },
    ],
  },
  {
    type: 'output-predictor',
    id: 'ch7-output-1',
    chapterId: 'ch7',
    title: 'Key Prop & Reconciliation',
    code: `// Before: <input key="a" /> <input key="b" />
// After:  <input key="b" /> <input key="a" />
// What happens to the DOM input elements?`,
    options: [
      'React reorders the existing DOM nodes (no destroy/recreate)',
      'React destroys both inputs and creates new ones',
      'React only updates the first input',
      'React throws an error for duplicate keys',
    ],
    correctIndex: 0,
    explanation: 'React uses keys to match elements across renders. Since both keys still exist, React reorders the existing DOM nodes rather than destroying and recreating them.',
  },
  {
    type: 'bug-hunter',
    id: 'ch7-bug-1',
    chapterId: 'ch7',
    title: 'Reconciliation Trap',
    description: 'This list uses index as key, causing a subtle bug when items are reordered.',
    code: `function TodoList({ todos }) {
  return (
    <ul>
      {todos.map((todo, index) => (
        <TodoItem key={index} todo={todo} />
      ))}
    </ul>
  )
}`,
    bugLine: 5,
    explanation: 'Using array index as key causes bugs when items are reordered, added, or removed. React reuses components by key, so shuffled items get wrong state. Use a stable unique id instead.',
  },
  {
    type: 'code-sorter',
    id: 'ch7-sorter-1',
    chapterId: 'ch7',
    title: 'React Rendering Pipeline',
    description: 'Arrange these phases in the order React processes them.',
    lines: [
      'Browser paints the screen',
      'React calls component functions (render phase)',
      'React computes the diff against previous virtual DOM',
      'React applies DOM mutations (commit phase)',
    ],
    correctOrder: [1, 2, 3, 0],
  },
]
