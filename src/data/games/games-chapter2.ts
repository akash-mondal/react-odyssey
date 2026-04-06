import type { MiniGame } from '../types'

export const gamesChapter2: MiniGame[] = [
  {
    type: 'bug-hunter',
    id: 'ch2-bug-1',
    chapterId: 'ch2',
    title: 'State Mutation Bug',
    description: 'This counter component has a state update bug. Find it!',
    code: `function Counter() {
  const [count, setCount] = useState(0)
  const increment = () => {
    count = count + 1
    setCount(count)
  }
  return <button onClick={increment}>{count}</button>
}`,
    bugLine: 4,
    explanation: 'You cannot directly mutate state variables. Remove "count = count + 1" and just use setCount(count + 1) or setCount(prev => prev + 1).',
  },
  {
    type: 'output-predictor',
    id: 'ch2-output-1',
    chapterId: 'ch2',
    title: 'useEffect Timing',
    code: `function App() {
  const [x, setX] = useState(0)
  useEffect(() => {
    console.log('effect:', x)
  }, [])
  console.log('render:', x)
  return <button onClick={() => setX(1)}>Click</button>
}`,
    options: [
      '"render: 0" then "effect: 0" (effect never re-runs)',
      '"effect: 0" then "render: 0"',
      '"render: 0" then "effect: 0" then "render: 1" then "effect: 1"',
      '"render: 0" only',
    ],
    correctIndex: 0,
    explanation: 'useEffect with an empty dependency array runs once after the first render. On click, only "render: 1" logs because the effect does not re-run.',
  },
  {
    type: 'code-sorter',
    id: 'ch2-sorter-1',
    chapterId: 'ch2',
    title: 'Data Fetching Pattern',
    description: 'Arrange lines to create a useEffect that fetches data on mount and updates state.',
    lines: [
      'setData(json)',
      'useEffect(() => {',
      'fetch("/api/data").then(r => r.json()).then(json => {',
      '})',
      '})',
      '}, [])',
    ],
    correctOrder: [1, 2, 0, 4, 5, 3],
  },
  {
    type: 'concept-match',
    id: 'ch2-match-1',
    chapterId: 'ch2',
    title: 'State & Lifecycle Concepts',
    pairs: [
      { term: 'useState', definition: 'Hook that adds local state to a functional component' },
      { term: 'useEffect', definition: 'Hook for running side effects after render' },
      { term: 'Dependency array', definition: 'Controls when an effect re-runs based on value changes' },
      { term: 'Cleanup function', definition: 'Returned from useEffect to run before unmount or re-run' },
      { term: 'Batching', definition: 'React groups multiple state updates into a single re-render' },
    ],
  },
]
