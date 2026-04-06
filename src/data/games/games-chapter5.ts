import type { MiniGame } from '../types'

export const gamesChapter5: MiniGame[] = [
  {
    type: 'bug-hunter',
    id: 'ch5-bug-1',
    chapterId: 'ch5',
    title: 'Context Provider Bug',
    description: 'This context setup has a common mistake. Find the buggy line.',
    code: `const ThemeContext = createContext('light')

function App() {
  const [theme, setTheme] = useState('light')
  return (
    <ThemeContext.Provider>
      <Toolbar />
    </ThemeContext.Provider>
  )
}`,
    bugLine: 6,
    explanation: 'The Provider is missing the value prop. It should be <ThemeContext.Provider value={theme}>. Without it, consumers always receive the default value.',
  },
  {
    type: 'concept-match',
    id: 'ch5-match-1',
    chapterId: 'ch5',
    title: 'State Management',
    pairs: [
      { term: 'Context API', definition: 'Built-in way to pass data through the component tree without prop drilling' },
      { term: 'Redux Store', definition: 'Single source of truth that holds the entire application state' },
      { term: 'Action', definition: 'Plain object describing what happened, with a type field' },
      { term: 'Reducer', definition: 'Pure function that takes current state and action, returns new state' },
      { term: 'Selector', definition: 'Function that extracts specific data from the store state' },
      { term: 'Dispatch', definition: 'Method to send actions to the store to trigger state changes' },
    ],
  },
  {
    type: 'code-sorter',
    id: 'ch5-sorter-1',
    chapterId: 'ch5',
    title: 'Context Provider Setup',
    description: 'Arrange lines to create and provide a context value.',
    lines: [
      'return <UserContext.Provider value={user}>',
      'const UserContext = createContext(null)',
      'function UserProvider({ children }) {',
      '{children}</UserContext.Provider>',
      'const [user, setUser] = useState(null)',
      '}',
    ],
    correctOrder: [1, 2, 4, 0, 3, 5],
  },
  {
    type: 'output-predictor',
    id: 'ch5-output-1',
    chapterId: 'ch5',
    title: 'Context Default Value',
    code: `const CountCtx = createContext(42)

function Display() {
  const count = useContext(CountCtx)
  return <span>{count}</span>
}
// Rendered as <Display /> with NO Provider above it`,
    options: [
      '42 (the default value from createContext)',
      'undefined',
      'An error is thrown',
      '0',
    ],
    correctIndex: 0,
    explanation: 'When no Provider is found above the consumer, useContext returns the default value passed to createContext, which is 42.',
  },
]
