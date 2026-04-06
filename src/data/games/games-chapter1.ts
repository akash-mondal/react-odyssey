import type { MiniGame } from '../types'

export const gamesChapter1: MiniGame[] = [
  {
    type: 'code-sorter',
    id: 'ch1-sorter-1',
    chapterId: 'ch1',
    title: 'Build a Component',
    description: 'Arrange the lines to create a valid React functional component that renders a greeting.',
    lines: [
      'return <h1>Hello, {props.name}</h1>',
      'export default Greeting',
      'function Greeting(props) {',
      '}',
    ],
    correctOrder: [2, 0, 3, 1],
  },
  {
    type: 'bug-hunter',
    id: 'ch1-bug-1',
    chapterId: 'ch1',
    title: 'Spot the JSX Bug',
    description: 'This component has a subtle JSX error. Find the line with the bug.',
    code: `function Card({ title, body }) {
  return (
    <div class="card">
      <h2>{title}</h2>
      <p>{body}</p>
    </div>
  )
}`,
    bugLine: 3,
    explanation: 'In JSX, use "className" instead of "class". The HTML attribute "class" is a reserved word in JavaScript.',
  },
  {
    type: 'concept-match',
    id: 'ch1-match-1',
    chapterId: 'ch1',
    title: 'React Fundamentals',
    pairs: [
      { term: 'JSX', definition: 'Syntax extension that lets you write HTML-like code in JavaScript' },
      { term: 'Props', definition: 'Read-only data passed from parent to child component' },
      { term: 'Key', definition: 'Special attribute that helps React identify which list items changed' },
      { term: 'Component', definition: 'Reusable, independent piece of UI that returns React elements' },
      { term: 'Fragment', definition: 'Lets you group elements without adding extra DOM nodes' },
    ],
  },
  {
    type: 'output-predictor',
    id: 'ch1-output-1',
    chapterId: 'ch1',
    title: 'What Does This Render?',
    code: `function App() {
  const items = ['A', 'B', 'C']
  return <ul>{items.map(i => <li>{i}</li>)}</ul>
}`,
    options: [
      'A list with items A, B, C (with a key warning)',
      'A list with items A, B, C (no warnings)',
      'An error: map is not a function',
      'Nothing renders',
    ],
    correctIndex: 0,
    explanation: 'The code renders correctly but React will log a warning because each <li> is missing a unique "key" prop.',
  },
]
