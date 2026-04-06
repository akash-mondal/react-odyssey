import type { MiniGame } from '../types'

export const gamesChapter3: MiniGame[] = [
  {
    type: 'bug-hunter',
    id: 'ch3-bug-1',
    chapterId: 'ch3',
    title: 'useRef Pitfall',
    description: 'This component tries to focus an input on mount. Find the bug.',
    code: `function AutoFocus() {
  const inputRef = useRef(null)
  useEffect(() => {
    inputRef.current.focus()
  })
  return <input ref={inputRef} />
}`,
    bugLine: 4,
    explanation: 'The useEffect has no dependency array, so it runs after every render. Add [] as the second argument to run only on mount. Also, inputRef.current could be null  - add a null check.',
  },
  {
    type: 'concept-match',
    id: 'ch3-match-1',
    chapterId: 'ch3',
    title: 'Advanced Hooks',
    pairs: [
      { term: 'useRef', definition: 'Holds a mutable value that persists across renders without causing re-renders' },
      { term: 'useMemo', definition: 'Caches the result of an expensive computation between renders' },
      { term: 'useCallback', definition: 'Caches a function definition to prevent unnecessary re-creation' },
      { term: 'useReducer', definition: 'Manages complex state logic with a reducer function and dispatch' },
    ],
  },
  {
    type: 'output-predictor',
    id: 'ch3-output-1',
    chapterId: 'ch3',
    title: 'useReducer Output',
    code: `const reducer = (state, action) => {
  if (action === 'inc') return state + 1
  if (action === 'double') return state * 2
  return state
}
// initial state is 3, dispatch('inc') then dispatch('double')`,
    options: [
      '8 (3 + 1 = 4, then 4 * 2 = 8)',
      '7 (3 * 2 = 6, then 6 + 1 = 7)',
      '4 (only inc runs)',
      '6 (only double runs)',
    ],
    correctIndex: 0,
    explanation: 'The reducer processes actions in order: inc changes 3 to 4, then double changes 4 to 8.',
  },
  {
    type: 'code-sorter',
    id: 'ch3-sorter-1',
    chapterId: 'ch3',
    title: 'useMemo Pattern',
    description: 'Arrange lines to correctly memoize a filtered list.',
    lines: [
      'return items.filter(i => i.active)',
      '}, [items])',
      'const activeItems = useMemo(() => {',
    ],
    correctOrder: [2, 0, 1],
  },
]
