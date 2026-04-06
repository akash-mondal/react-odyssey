import type { MiniGame } from '../types'

export const gamesChapter4: MiniGame[] = [
  {
    type: 'code-sorter',
    id: 'ch4-sorter-1',
    chapterId: 'ch4',
    title: 'Build a Custom Hook',
    description: 'Arrange lines to create a useToggle custom hook.',
    lines: [
      'return [value, toggle]',
      'const toggle = () => setValue(v => !v)',
      'function useToggle(initial = false) {',
      'const [value, setValue] = useState(initial)',
      '}',
    ],
    correctOrder: [2, 3, 1, 0, 4],
  },
  {
    type: 'bug-hunter',
    id: 'ch4-bug-1',
    chapterId: 'ch4',
    title: 'Custom Hook Rule Violation',
    description: 'This custom hook breaks a fundamental rule. Find the line.',
    code: `function useConditionalEffect(shouldRun, callback) {
  if (shouldRun) {
    useEffect(() => {
      callback()
    }, [callback])
  }
}`,
    bugLine: 3,
    explanation: 'Hooks cannot be called conditionally. useEffect must be called at the top level of the hook, not inside an if block. Move the condition inside the effect callback instead.',
  },
  {
    type: 'concept-match',
    id: 'ch4-match-1',
    chapterId: 'ch4',
    title: 'Component Patterns',
    pairs: [
      { term: 'Custom Hook', definition: 'Reusable function starting with "use" that encapsulates stateful logic' },
      { term: 'Higher-Order Component', definition: 'Function that takes a component and returns an enhanced component' },
      { term: 'Render Props', definition: 'Pattern where a component receives a function as a prop to control rendering' },
      { term: 'Compound Components', definition: 'Pattern where related components share implicit state via context' },
      { term: 'Controlled Component', definition: 'Form element whose value is driven by React state' },
    ],
  },
  {
    type: 'output-predictor',
    id: 'ch4-output-1',
    chapterId: 'ch4',
    title: 'HOC Wrapping',
    code: `function withLogger(Component) {
  return function Wrapped(props) {
    console.log('Rendering:', Component.name)
    return <Component {...props} />
  }
}
const Enhanced = withLogger(function Hello() {
  return <h1>Hi</h1>
})
// What logs when <Enhanced /> renders?`,
    options: [
      '"Rendering: Hello"',
      '"Rendering: Wrapped"',
      '"Rendering: Enhanced"',
      '"Rendering: Component"',
    ],
    correctIndex: 0,
    explanation: 'Component.name refers to the original function name "Hello" that was passed to withLogger.',
  },
]
