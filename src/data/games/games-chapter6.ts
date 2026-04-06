import type { MiniGame } from '../types'

export const gamesChapter6: MiniGame[] = [
  {
    type: 'bug-hunter',
    id: 'ch6-bug-1',
    chapterId: 'ch6',
    title: 'React.memo Mistake',
    description: 'This memoized component still re-renders unnecessarily. Why?',
    code: `const ListItem = React.memo(function ListItem({ item, onClick }) {
  return (
    <li onClick={() => onClick(item.id)}>
      {item.name}
    </li>
  )
})
// Parent: <ListItem item={item} onClick={() => handleClick()} />`,
    bugLine: 8,
    explanation: 'The parent passes an inline arrow function as onClick, creating a new reference every render. React.memo compares props by reference, so it always re-renders. Use useCallback in the parent.',
  },
  {
    type: 'concept-match',
    id: 'ch6-match-1',
    chapterId: 'ch6',
    title: 'Performance Optimization',
    pairs: [
      { term: 'React.memo', definition: 'HOC that skips re-rendering when props have not changed' },
      { term: 'Code splitting', definition: 'Breaking the bundle into smaller chunks loaded on demand' },
      { term: 'React.lazy', definition: 'Lets you dynamically import a component for code splitting' },
      { term: 'Suspense', definition: 'Shows a fallback UI while waiting for lazy-loaded content' },
      { term: 'Virtualization', definition: 'Only renders visible items in a long list for better performance' },
    ],
  },
  {
    type: 'output-predictor',
    id: 'ch6-output-1',
    chapterId: 'ch6',
    title: 'Memo Behavior',
    code: `const Child = React.memo(({ count }) => {
  console.log('Child rendered')
  return <span>{count}</span>
})
// Parent re-renders with same count={5} both times`,
    options: [
      'Child renders once (memo prevents the second render)',
      'Child renders twice (memo has no effect)',
      'Child never renders',
      'An error occurs',
    ],
    correctIndex: 0,
    explanation: 'React.memo does a shallow comparison of props. Since count is the same primitive value (5) both times, the second render is skipped.',
  },
  {
    type: 'code-sorter',
    id: 'ch6-sorter-1',
    chapterId: 'ch6',
    title: 'Lazy Loading Setup',
    description: 'Arrange lines to set up a lazy-loaded component with Suspense.',
    lines: [
      '<Suspense fallback={<Spinner />}>',
      'const Dashboard = React.lazy(() => import("./Dashboard"))',
      '</Suspense>',
      '<Dashboard />',
    ],
    correctOrder: [1, 0, 3, 2],
  },
]
