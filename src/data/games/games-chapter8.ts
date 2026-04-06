import type { MiniGame } from '../types'

export const gamesChapter8: MiniGame[] = [
  {
    type: 'bug-hunter',
    id: 'ch8-bug-1',
    chapterId: 'ch8',
    title: 'Error Boundary Bug',
    description: 'This Error Boundary has a mistake. Find the buggy line.',
    code: `class ErrorBoundary extends React.Component {
  state = { hasError: false }
  static getDerivedStateFromError(error) {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) return <h1>Oops!</h1>
    return this.props.children
  }
}
// Used to catch errors in an event handler`,
    bugLine: 11,
    explanation: 'Error Boundaries only catch errors during rendering, lifecycle methods, and constructors. They do NOT catch errors in event handlers. You need try/catch for those.',
  },
  {
    type: 'concept-match',
    id: 'ch8-match-1',
    chapterId: 'ch8',
    title: 'Advanced React',
    pairs: [
      { term: 'Error Boundary', definition: 'Class component that catches JavaScript errors in its child tree' },
      { term: 'Portal', definition: 'Renders children into a DOM node outside the parent hierarchy' },
      { term: 'Server Component', definition: 'Component that runs on the server and sends rendered output to the client' },
      { term: 'Strict Mode', definition: 'Development tool that highlights potential problems by double-rendering' },
      { term: 'forwardRef', definition: 'Lets a component expose a DOM node to its parent via ref' },
    ],
  },
  {
    type: 'output-predictor',
    id: 'ch8-output-1',
    chapterId: 'ch8',
    title: 'Portal Behavior',
    code: `// DOM: <div id="root"> and <div id="modal-root">
function Modal({ children }) {
  return createPortal(children, document.getElementById('modal-root'))
}
// <App> has onClick handler, renders <Modal><button>Click</button></Modal>
// Where does the click event bubble?`,
    options: [
      'Bubbles through React tree (App), not DOM tree',
      'Bubbles through DOM tree (modal-root), not React tree',
      'Does not bubble at all',
      'Bubbles through both React and DOM trees independently',
    ],
    correctIndex: 0,
    explanation: 'Even though the Portal renders into a different DOM node, events bubble up through the React component tree. The parent App will receive the click event.',
  },
  {
    type: 'code-sorter',
    id: 'ch8-sorter-1',
    chapterId: 'ch8',
    title: 'Error Boundary Setup',
    description: 'Arrange lines to create a minimal Error Boundary class component.',
    lines: [
      'return this.props.children',
      'static getDerivedStateFromError() { return { hasError: true } }',
      'if (this.state.hasError) return <h1>Error!</h1>',
      'class ErrorBoundary extends React.Component {',
      'render() {',
      '}',
      'state = { hasError: false }',
      '}',
    ],
    correctOrder: [3, 6, 1, 4, 2, 0, 5, 7],
  },
]
