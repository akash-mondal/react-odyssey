import type { Chapter } from '../types'

export const chapter3: Chapter = {
  id: 'ch3',
  number: 3,
  title: 'Advanced Hooks',
  subtitle: 'useRef, useMemo, useCallback & More',
  estimatedMinutes: 10,
  icon: '🪝',
  sections: [
    {
      id: 'ch3-s1',
      title: 'useRef',
      content: [
        {
          type: 'text',
          markdown: `\`useRef\` creates a **mutable container** that persists across renders  - like a "box" you can put any value into. Crucially, **changing a ref does NOT trigger a re-render**.\n\nTwo primary use cases:\n1. Holding a reference to a DOM element\n2. Storing a mutable value that shouldn't cause re-renders (timers, previous values, flags)`,
          hinglish: 'useRef ko aise samajh  - ye ek secret drawer hai tera component ke andar. React har render pe sab kuch naya banata hai  - naye variables, naye functions. Lekin ref ka drawer wahi rehta hai, same object, same reference. Jaise teri desk pe ek drawer hai jisme tu cheezein rakhta hai  - chahe tu desk kitni baar bhi saaf kare, drawer ke andar ki cheezein safe hain.\n\nIska matlab ye hai ki agar tu timer ID store karega ref mein, toh clearInterval karte waqt wohi sahi ID milegi. useState mein rakhta toh closure trap mein fas jaata  - purani value milti kyunki React ne naya render create kar diya hota.\n\nDo main use cases hain: (1) DOM element ko directly access karna jaise input.focus() ya scrollIntoView(), aur (2) koi value track karna jo UI pe nahi dikhni  - jaise previous state, interval IDs, ya boolean flags jo re-render trigger nahi karni chahiye.\n\nUnder the hood, useRef sirf ek plain JavaScript object return karta hai  - { current: initialValue }. React ise component ke fiber node pe store karta hai, isliye ye renders ke beech persist karta hai. Lekin key difference ye hai ki jab tu ref.current change karta hai, React ko pata hi nahi chalta  - koi reconciliation nahi hoti, koi diffing nahi hoti.\n\nInterview mein interviewer aksar puchta hai "ref aur state mein kya fark hai?"  - jawab simple hai: state change = re-render, ref change = koi re-render nahi. Ref ek mutable container hai jo renders ke beech survive karta hai bina UI ko notify kiye.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Use case 1: DOM access\nfunction TextInput() {\n  const inputRef = useRef<HTMLInputElement>(null);\n\n  function handleClick() {\n    inputRef.current?.focus(); // directly access the DOM node\n    inputRef.current?.select();\n  }\n\n  return (\n    <>\n      <input ref={inputRef} type="text" />\n      <button onClick={handleClick}>Focus Input</button>\n    </>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [3], annotation: 'Create a ref  - .current starts as null' },
            { lines: [12], annotation: 'Attach to a DOM element via the ref attribute' },
            { lines: [6, 7], annotation: 'Access the raw DOM node via .current  - imperative escape hatch' },
          ],
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Use case 2: Storing mutable values without re-renders\nfunction Stopwatch() {\n  const [elapsed, setElapsed] = useState(0);\n  const intervalRef = useRef<number | null>(null);\n\n  function start() {\n    intervalRef.current = setInterval(() => {\n      setElapsed(prev => prev + 1);\n    }, 1000);\n  }\n\n  function stop() {\n    if (intervalRef.current !== null) {\n      clearInterval(intervalRef.current);\n    }\n  }\n\n  useEffect(() => {\n    return () => stop(); // cleanup on unmount\n  }, []);\n\n  return /* ... */;\n}\n\n// Use case 3: Tracking previous value\nfunction usePrevious<T>(value: T): T | undefined {\n  const ref = useRef<T | undefined>(undefined);\n  useEffect(() => {\n    ref.current = value;\n  });\n  return ref.current; // returns the value from the PREVIOUS render\n}`,
          animated: true,
          steps: [
            { lines: [4], annotation: 'Ref stores the interval ID  - changing it doesn\'t trigger a render' },
            { lines: [7], annotation: 'Store the interval ID so we can clear it later' },
            { lines: [14], annotation: 'Read the ref to clear the interval' },
            { lines: [26, 27, 28, 29, 30, 31], annotation: 'Classic custom hook: useEffect updates ref AFTER render, so .current is always one render behind' },
          ],
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'useRef is for values that need to persist across renders but should NOT trigger re-renders when changed. Use state when the UI depends on the value, use ref when it doesn\'t.',
          hinglish: 'Simple formula yaad rakh  - agar value screen pe dikhni hai toh useState use kar, agar sirf internally track karni hai toh useRef use kar. Jaise ek restaurant mein menu board (useState) pe jo likha hai wo customer ko dikhta hai, par kitchen ke andar ka clipboard (useRef) sirf chef ke kaam ka hai  - customer ko pata bhi nahi chalta jab clipboard update hota hai.\n\nPractical example: timer ID, previous props track karna, DOM node reference, ya koi flag jaise "has user scrolled"  - ye sab ref mein daalo. Counter, form input, toggle state  - ye sab useState mein daalo kyunki inhe screen pe reflect hona chahiye.\n\nInterview mein ye distinction clearly explain karna bohot important hai  - interviewer dekhta hai ki tujhe pata hai ki kab re-render chahiye aur kab nahi. Galat choice se ya toh unnecessary re-renders honge (ref ki jagah state use kiya) ya UI stale ho jayega (state ki jagah ref use kiya).',
        },
      ],
    },
    {
      id: 'ch3-s2',
      title: 'useMemo',
      content: [
        {
          type: 'text',
          markdown: `\`useMemo\` **caches the result** of an expensive computation so it doesn't re-run on every render. It recalculates only when one of its dependencies changes.\n\n\`\`\`\nconst memoizedValue = useMemo(() => computeExpensiveThing(a, b), [a, b]);\n\`\`\`\n\nTwo reasons to use it:\n1. **Skip expensive recalculations**  - filtering/sorting large lists\n2. **Stable references**  - prevent unnecessary re-renders of child components`,
          hinglish: 'useMemo ko aise samajh  - soch tu ek chef hai aur tera ek signature dish hai jo banane mein 30 minute lagti hai. Ab agar customer ne same dish dobara order ki, toh tu kya karega  - pehle se bani hui dish serve karega ya phir se 30 minute lagayega? useMemo wahi karta hai  - result cache kar ke rakhta hai, jab tak ingredients (dependencies) same hain tab tak dubara cook nahi karta.\n\nTechnically kya hota hai  - React har render pe teri component function dubara call karta hai. Bina useMemo ke, har expensive calculation  - jaise 10,000 items ko filter aur sort karna  - har render pe dubara run hogi, chahe usse related kuch badla hi na ho. useMemo dependencies compare karta hai (Object.is se shallow comparison), agar same hain toh cached result return karta hai, nahi toh recalculate karta hai.\n\nEk aur important use case hai reference stability. JavaScript mein har render pe naya object ya array banta hai  - { name: "React" } === { name: "React" } ye false hota hai! Agar tu ye object child component ko pass kar raha hai jo React.memo se wrapped hai, toh bina useMemo ke child har baar re-render hoga kyunki usse naya reference dikha.\n\nInterview mein ye puchha jaata hai  - "kab useMemo use karoge?" Jawab: jab genuinely expensive computation ho (sorting/filtering large lists), jab reference stability chahiye React.memo ya dependency arrays ke liye, ya jab profiling se pata chale ki bottleneck hai. Har jagah mat lagao  - memoization free nahi hai, memory aur comparison ka overhead hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `function ProductList({ products, filter, sortBy }) {\n  // Without useMemo: filters + sorts on EVERY render,\n  // even if only an unrelated state changed\n  \n  const filtered = useMemo(() => {\n    console.log('Filtering...'); // only logs when products or filter change\n    return products\n      .filter(p => p.category === filter)\n      .sort((a, b) => a[sortBy] - b[sortBy]);\n  }, [products, filter, sortBy]);\n\n  return (\n    <ul>\n      {filtered.map(p => (\n        <li key={p.id}>{p.name}  - \${p.price}</li>\n      ))}\n    </ul>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [5, 6, 7, 8, 9, 10], annotation: 'useMemo wraps the expensive filter + sort operation' },
            { lines: [10], annotation: 'Only recomputes when products, filter, or sortBy changes' },
            { lines: [14, 15], annotation: 'The cached result is used directly  - no unnecessary recalculation' },
          ],
        },
        {
          type: 'text',
          markdown: `### Reference Stability\n\nuseMemo also ensures an object/array keeps the same reference between renders, which is important when passing values to memoized children or dependency arrays:`,
          hinglish: 'Yeh concept thoda tricky hai par bohot important hai. JavaScript mein equality do tarah ki hoti hai  - value equality aur reference equality. "hello" === "hello" true hai kyunki strings value se compare hoti hain. Lekin {} === {} false hai kyunki dono alag objects hain memory mein, chahe dikhne mein same hon.\n\nAb React mein har render pe agar tu likhe const style = { color: "red" }, toh ye har baar naya object banega  - naya memory address. React.memo shallow comparison karta hai, usse lagega ki prop badal gaya, aur child re-render hoga. useMemo ensure karta hai ki jab tak dependencies same hain, same reference return ho  - toh React.memo ko pata chalega ki kuch nahi badla.\n\nYe concept interviews mein "referential equality" ke naam se aata hai  - samajh le toh bohot saare optimization patterns clear ho jaayenge.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `function Parent({ items }) {\n  // ❌ New object every render → child always re-renders\n  const style = { color: 'red', fontSize: 14 };\n\n  // ✅ Same reference unless items change\n  const sortedItems = useMemo(() => [...items].sort(), [items]);\n\n  return <MemoizedChild items={sortedItems} />;\n}\n\nconst MemoizedChild = React.memo(({ items }) => {\n  // Only re-renders when items reference actually changes\n  return <ul>{items.map(i => <li key={i}>{i}</li>)}</ul>;\n});`,
          highlights: [3, 6],
          caption: 'Without useMemo, a new array is created every render, defeating React.memo',
        },
        {
          type: 'callout',
          variant: 'warning',
          text: 'Don\'t useMemo everything! Memoization has a cost (memory + comparison overhead). Only use it for genuinely expensive computations or when reference stability is needed for React.memo / dependency arrays. Profile first.',
          hinglish: 'Bohot log ye galti karte hain ki har jagah useMemo chipka dete hain "just in case". Lekin samajh ye  - memoization free nahi hai. React ko har render pe dependencies array compare karni padti hai (Object.is calls), aur cached value memory mein store rehti hai. Agar teri calculation already fast hai (simple math, string concatenation), toh useMemo ka overhead us calculation se zyada ho sakta hai!\n\nSahi approach hai: pehle bina useMemo ke code likh, phir React DevTools Profiler se measure kar. Agar koi component slow render ho raha hai AUR usmein expensive computation hai, tab useMemo lagao. Donald Knuth ne kaha tha "premature optimization is the root of all evil"  - React mein bhi yahi apply hota hai.\n\nInterview mein agar tu bole "main har jagah useMemo lagata hoon" toh red flag hai. Agar bole "main profile karke decide karta hoon"  - ye shows maturity.',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '**DO use** when filtering/sorting large arrays (1000+ items)',
            '**DO use** when the result is passed to a memoized child component',
            '**DO use** when the value is a dependency of another hook',
            '**DON\'T use** for simple calculations like `a + b` or string concatenation',
            '**DON\'T use** "just in case"  - premature optimization adds complexity',
          ],
        },
      ],
    },
    {
      id: 'ch3-s3',
      title: 'useCallback',
      content: [
        {
          type: 'text',
          markdown: `\`useCallback\` returns a **memoized version of a function** that only changes when its dependencies change. It's essentially \`useMemo\` for functions.\n\n\`\`\`tsx\n// These are equivalent:\nconst memoizedFn = useCallback((a) => doSomething(a, b), [b]);\nconst memoizedFn = useMemo(() => (a) => doSomething(a, b), [b]);\n\`\`\`\n\nThe main use case: preventing unnecessary re-renders when passing callbacks to memoized children.`,
          hinglish: 'useCallback ko samajhne ke liye pehle problem samajh. React mein jab component re-render hota hai, sab kuch dubara banta hai  - variables, objects, aur functions bhi. Matlab const handleClick = () => {} har render pe ek NAYA function create karta hai. Ab agar tu ye function ek React.memo child ko prop ke roop mein pass kar raha hai, toh child ko lagega "are, naya prop aaya!" aur wo re-render hoga  - chahe function ka logic same ho.\n\nuseCallback basically useMemo(() => fn, deps) ka shortcut hai. Ye same function reference return karta hai jab tak dependencies nahi badle. Soch jaise tune ek recipe card banaya  - jab tak ingredients same hain, same card hai, naya nahi banana.\n\nLekin yahan ek bohot important nuance hai  - useCallback TABHI useful hai jab receiving component React.memo se wrapped ho, ya function kisi useEffect/useMemo ki dependency array mein ho, ya context value mein jaata ho. Agar in teeno mein se kuch nahi hai toh useCallback lagana bilkul bekar hai  - tu sirf extra complexity add kar raha hai bina kisi benefit ke.\n\nInterview tip: agar interviewer puche "useCallback kab use karoge?", toh ye teen conditions bata aur bata ki bina React.memo ke useCallback pointless hai. Ye shows ki tu samajh ke use karta hai, blindly nahi.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `function TodoApp() {\n  const [todos, setTodos] = useState<Todo[]>([]);\n  const [filter, setFilter] = useState('all');\n\n  // ❌ New function every render → MemoizedList always re-renders\n  const handleDelete = (id: string) => {\n    setTodos(prev => prev.filter(t => t.id !== id));\n  };\n\n  // ✅ Stable reference → MemoizedList only re-renders when it should\n  const handleDelete = useCallback((id: string) => {\n    setTodos(prev => prev.filter(t => t.id !== id));\n  }, []); // no deps! functional update reads latest state\n\n  return (\n    <>\n      <FilterBar value={filter} onChange={setFilter} />\n      <MemoizedList todos={todos} onDelete={handleDelete} />\n    </>\n  );\n}\n\nconst MemoizedList = React.memo(({ todos, onDelete }: Props) => {\n  console.log('List rendered');\n  return (\n    <ul>\n      {todos.map(t => (\n        <li key={t.id}>\n          {t.text}\n          <button onClick={() => onDelete(t.id)}>Delete</button>\n        </li>\n      ))}\n    </ul>\n  );\n});`,
          animated: true,
          steps: [
            { lines: [5, 6, 7, 8], annotation: 'Without useCallback: a brand new function is created every render' },
            { lines: [10, 11, 12, 13], annotation: 'With useCallback: same function reference between renders. Empty deps because functional update doesn\'t need todos.' },
            { lines: [18], annotation: 'MemoizedList compares props  - stable onDelete means it won\'t re-render when filter changes' },
            { lines: [23], annotation: 'React.memo does a shallow prop comparison  - only works if props are referentially stable' },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'useCallback is only useful when the function is passed to a React.memo child, used in a dependency array, or used in a context value. If none of these apply, useCallback adds complexity for zero benefit.',
          hinglish: 'Ek aur baat  - bohot log useCallback aur React.memo dono laga dete hain bina sochne ke. Lekin dono ka combo tab hi kaam karta hai jab child component ka re-render genuinely expensive ho. Agar child sirf ek button render karta hai, toh uska re-render itna fast hai ki memoization ka overhead zyada padega.\n\nReal-world mein useCallback sabse zyada kaam aata hai jab tu ek list render kar raha hai jismein har item ko ek onDelete ya onEdit callback chahiye, aur us list ka re-render slow hai. Ya jab tu context value mein function pass kar raha hai  - bina useCallback ke har consumer re-render hoga kyunki context value ka reference badal gaya.\n\nEk pro tip: functional updates (setCount(prev => prev + 1)) use karo toh dependency array choti rehti hai  - is example mein empty [] dependency works kyunki setTodos functional update use karta hai, isliye todos ki zaroorat nahi deps mein.',
        },
        {
          type: 'code-comparison',
          language: 'tsx',
          before: {
            code: `// ❌ useCallback without React.memo = useless\nfunction Parent() {\n  const handleClick = useCallback(() => {\n    console.log('clicked');\n  }, []);\n\n  // Child is NOT memoized, so it re-renders\n  // every time Parent renders regardless\n  return <Child onClick={handleClick} />;\n}`,
            label: 'Pointless useCallback',
          },
          after: {
            code: `// ✅ useCallback + React.memo = effective\nfunction Parent() {\n  const handleClick = useCallback(() => {\n    console.log('clicked');\n  }, []);\n\n  // Child IS memoized, so stable ref\n  // prevents unnecessary re-renders\n  return <MemoChild onClick={handleClick} />;\n}\nconst MemoChild = React.memo(Child);`,
            label: 'Effective useCallback',
          },
        },
      ],
    },
    {
      id: 'ch3-s4',
      title: 'useReducer',
      content: [
        {
          type: 'text',
          markdown: `\`useReducer\` is an alternative to \`useState\` for **complex state logic**  - especially when the next state depends on the previous state, or when you have multiple related state values.\n\nIt follows the same pattern as Redux: dispatch an action, a reducer function computes the new state.`,
          hinglish: 'useReducer ko samajhne ke liye soch ki tere paas ek vending machine hai. Tu button dabata hai (action dispatch karta hai), machine internally decide karti hai ki kaunsa item dena hai (reducer function), aur result aata hai (new state). Tu directly state nahi badalta  - tu sirf bolta hai "ye karo" aur reducer decide karta hai "kaise karu".\n\nProblem ye hai ki jab state complex ho jaata hai  - jaise ek API call mein loading, error, aur data teeno simultaneously manage karne hain  - toh multiple useState calls messy ho jaate hain. Ek mein true karna bhool gaya, doosre mein null karna bhool gaya, aur bug aa gaya. useReducer mein saari state transitions ek reducer function mein centralized hain  - FETCH_START pe loading true aur error null, FETCH_SUCCESS pe loading false aur data set, sab ek jagah defined hai.\n\nReducer ek PURE function hai  - same input pe hamesha same output. Iska matlab ye hai ki tu isko component ke bahar unit test kar sakta hai  - bas state aur action do, output check karo. Ye testing ke liye gold hai.\n\nEk bonus: dispatch function ka reference KABHI nahi badalta (referentially stable hai), exactly jaise setState. Iska matlab ye hai ki agar tu dispatch ko context mein pass karta hai, toh consumers unnecessary re-render nahi honge.\n\nInterview mein ye pattern Redux jaisa dikhta hai  - actually Redux isi pattern pe based hai. Agar tujhe useReducer samajh aa gaya toh Redux bhi samajh aa jayega.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `interface State {\n  items: Item[];\n  loading: boolean;\n  error: string | null;\n}\n\ntype Action =\n  | { type: 'FETCH_START' }\n  | { type: 'FETCH_SUCCESS'; payload: Item[] }\n  | { type: 'FETCH_ERROR'; payload: string }\n  | { type: 'ADD_ITEM'; payload: Item }\n  | { type: 'DELETE_ITEM'; payload: string };\n\nfunction reducer(state: State, action: Action): State {\n  switch (action.type) {\n    case 'FETCH_START':\n      return { ...state, loading: true, error: null };\n    case 'FETCH_SUCCESS':\n      return { ...state, loading: false, items: action.payload };\n    case 'FETCH_ERROR':\n      return { ...state, loading: false, error: action.payload };\n    case 'ADD_ITEM':\n      return { ...state, items: [...state.items, action.payload] };\n    case 'DELETE_ITEM':\n      return { ...state, items: state.items.filter(i => i.id !== action.payload) };\n    default:\n      return state;\n  }\n}\n\nfunction ItemManager() {\n  const [state, dispatch] = useReducer(reducer, {\n    items: [],\n    loading: false,\n    error: null,\n  });\n\n  useEffect(() => {\n    dispatch({ type: 'FETCH_START' });\n    fetchItems()\n      .then(data => dispatch({ type: 'FETCH_SUCCESS', payload: data }))\n      .catch(err => dispatch({ type: 'FETCH_ERROR', payload: err.message }));\n  }, []);\n\n  return /* ... */;\n}`,
          animated: true,
          steps: [
            { lines: [1, 2, 3, 4, 5], annotation: 'State shape: multiple related values that change together' },
            { lines: [7, 8, 9, 10, 11, 12], annotation: 'Actions: tagged union describing every possible state transition' },
            { lines: [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29], annotation: 'Reducer: pure function  - (state, action) → newState. Easy to test!' },
            { lines: [31, 32, 33, 34, 35, 36], annotation: 'useReducer returns [state, dispatch]  - dispatch is stable (never changes reference)' },
          ],
        },
        {
          type: 'text',
          markdown: `### When to Choose useReducer vs useState`,
          hinglish: 'Decision tree yaad rakh: Kya tera state ek single value hai (boolean, number, string)? useState use kar. Kya multiple related values hain jo ek saath update honi chahiye? useReducer use kar. Kya next state previous state pe depend karta hai complex way mein? useReducer use kar.\n\nEk analogy  - useState ek light switch hai (on/off), useReducer ek remote control hai jismein multiple buttons hain (volume up, channel change, mute). Simple kaam ke liye switch theek hai, complex kaam ke liye remote chahiye.\n\nBonus tip: useReducer + useContext mila do toh tere paas ek mini Redux ban jaata hai bina kisi library ke. Ye pattern interviews mein bohot impress karta hai  - "state management without external libraries" ke question pe ye approach batao.',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '**useState**  - simple, independent values: a boolean toggle, a text input, a counter',
            '**useReducer**  - multiple values that change together (loading/error/data), complex update logic, when next state depends on previous state in complex ways',
            '**Bonus**: `dispatch` has a stable identity (like `setState`)  - great for passing down through context without causing re-renders',
            '**Testability**: reducer is a pure function you can unit-test outside of React',
          ],
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'useReducer shines when state transitions are complex. The reducer is a pure function (easy to test), dispatch is referentially stable (great for context), and all state logic is centralized in one place.',
          hinglish: 'useReducer ke teen superpowers yaad rakh: (1) Centralization  - saari state transitions ek file mein, ek function mein. Bug aaya? Reducer khol aur dekh, koi aur jagah dekhne ki zaroorat nahi. (2) Testability  - reducer pure function hai, unit test likhna trivial hai: expect(reducer(state, action)).toEqual(newState). (3) Stable dispatch  - dispatch ka reference kabhi nahi badalta, toh context mein pass karo bina useMemo/useCallback ki tension ke.\n\nInterview mein agar interviewer puche "useState vs useReducer kab use karoge?", toh ye teen points bata aur ek concrete example de  - jaise form with validation states, API call with loading/error/data, ya shopping cart with add/remove/update quantity. Ye shows practical experience.',
        },
      ],
    },
    {
      id: 'ch3-s5',
      title: 'useContext',
      content: [
        {
          type: 'text',
          markdown: `Context provides a way to pass data through the component tree **without prop drilling**  - passing props through every intermediate component.\n\nThree steps: Create → Provide → Consume.`,
          hinglish: 'Context ko samajhne ke liye soch ki tu ek office mein kaam karta hai. Bina Context ke, agar CEO ko intern ko message bhejni hai toh chain ye hogi: CEO → VP → Manager → Team Lead → Senior Dev → Intern. Har beech ka banda message forward karega bina use kiye  - yahi hai prop drilling. Boring, error-prone, aur har beech wale component ko ek extra prop handle karna padta hai jo uske kaam ki nahi hai.\n\nContext ek company-wide announcement system hai  - CEO message dalta hai (Provider), aur koi bhi employee directly sun sakta hai (useContext) chahe wo kisi bhi level pe ho. Beech ke log ko kuch forward nahi karna.\n\nTechnically, Context teen steps mein kaam karta hai: (1) createContext se ek channel bana, (2) Provider se value set kar tree ke upar, (3) useContext se value consume kar kahin bhi tree ke andar. React internally ek subscriber pattern use karta hai  - jab Provider ki value badle, sab consumers ko notify hota hai.\n\nLekin ek important caveat hai  - Context mein koi selector mechanism nahi hai. Matlab agar tera context mein user AUR theme dono hain, aur sirf user badla, toh theme use karne wale components BHI re-render honge. Isliye best practice hai ki alag concerns ke liye alag contexts banao.\n\nInterview mein ye topic almost guaranteed puchha jaata hai. "Prop drilling kya hai aur kaise solve karoge?"  - Context bata. "Context ke drawbacks kya hain?"  - performance issue bata (no selectors, all consumers re-render). "Alternative kya hai?"  - state management libraries jaise Zustand, Jotai bata.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Step 1: Create the context\ninterface ThemeContextType {\n  theme: 'light' | 'dark';\n  toggleTheme: () => void;\n}\n\nconst ThemeContext = createContext<ThemeContextType | null>(null);\n\n// Step 2: Create a Provider component\nfunction ThemeProvider({ children }: { children: React.ReactNode }) {\n  const [theme, setTheme] = useState<'light' | 'dark'>('light');\n  \n  const toggleTheme = useCallback(() => {\n    setTheme(prev => prev === 'light' ? 'dark' : 'light');\n  }, []);\n\n  // Memoize the value to prevent unnecessary re-renders\n  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);\n\n  return (\n    <ThemeContext.Provider value={value}>\n      {children}\n    </ThemeContext.Provider>\n  );\n}\n\n// Step 3: Create a custom hook for consuming\nfunction useTheme() {\n  const context = useContext(ThemeContext);\n  if (context === null) {\n    throw new Error('useTheme must be used within a ThemeProvider');\n  }\n  return context;\n}\n\n// Usage  - any deeply nested component can access the theme\nfunction DeepNestedButton() {\n  const { theme, toggleTheme } = useTheme();\n  return (\n    <button\n      onClick={toggleTheme}\n      style={{ background: theme === 'dark' ? '#333' : '#fff' }}\n    >\n      Current: {theme}\n    </button>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [1, 2, 3, 4, 5, 6, 7], annotation: 'Step 1: Define the shape and create the context with a default' },
            { lines: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], annotation: 'Step 2: Provider manages state and wraps children. Memoize the value object!' },
            { lines: [28, 29, 30, 31, 32, 33, 34], annotation: 'Step 3: Custom hook with null check  - best practice for type safety and error messages' },
            { lines: [37, 38], annotation: 'Any component under ThemeProvider can consume context  - no prop drilling' },
          ],
        },
        {
          type: 'text',
          markdown: `### Performance Implications\n\nContext has a critical performance gotcha: **every consumer re-renders when the context value changes**. There is no "selector" mechanism.`,
          hinglish: 'Ye performance gotcha bohot important hai aur interviews mein aksar miss hota hai. Jab context value badle, React har us component ko re-render karta hai jo useContext use kar raha hai  - chahe wo component sirf context ka ek chota sa part use karta ho. Redux mein useSelector hai jo sirf specific value subscribe karta hai, par Context mein aisa kuch nahi hai.\n\nSoch aise  - agar tere paas ek AppContext hai jismein user, theme, notifications, settings sab hai, aur sirf notification count badla, toh SAARE consumers re-render honge  - theme wale bhi, user profile wale bhi. Ye unnecessary renders performance kill kar sakte hain.\n\nSolution: contexts split karo  - UserContext alag, ThemeContext alag, NotificationContext alag. Ab jab notification aaye, sirf notification consumers re-render honge. Aur hamesha context value ko useMemo se memoize karo taaki Provider ke parent ka re-render bhi unnecessary consumer re-renders trigger na kare.',
        },
        {
          type: 'code-comparison',
          language: 'tsx',
          before: {
            code: `// ❌ Problematic: new object every render\nfunction AppProvider({ children }) {\n  const [user, setUser] = useState(null);\n  const [theme, setTheme] = useState('light');\n\n  return (\n    <AppContext.Provider\n      value={{ user, setUser, theme, setTheme }}\n    >\n      {children}\n    </AppContext.Provider>\n  );\n}\n// When user changes, EVERY consumer\n// re-renders  - even those that only use theme!`,
            label: 'One Big Context (Bad)',
          },
          after: {
            code: `// ✅ Split into separate contexts\nfunction AppProvider({ children }) {\n  return (\n    <UserProvider>\n      <ThemeProvider>\n        {children}\n      </ThemeProvider>\n    </UserProvider>\n  );\n}\n// Now theme consumers don't re-render\n// when user changes, and vice versa.\n// Each context has its own subscribers.`,
            label: 'Split Contexts (Better)',
          },
        },
        {
          type: 'callout',
          variant: 'warning',
          text: 'Always memoize the context value object with useMemo. Without it, every re-render of the provider creates a new object reference, causing ALL consumers to re-render. Split large contexts into smaller, focused ones.',
          hinglish: 'Do golden rules yaad rakh Context ke liye: (1) Hamesha context value ko useMemo se wrap kar. Bina useMemo ke, jab Provider component re-render hoga toh naya object banega ({ theme, toggle })  - naya reference  - aur sab consumers re-render honge bina kisi actual change ke. Ye ek bohot common bug hai production apps mein.\n\n(2) Ek monolithic context mat bana  - split kar focused contexts mein. UserContext sirf user data ke liye, ThemeContext sirf theme ke liye, AuthContext sirf auth ke liye. Is tarah ek concern change hone pe doosre concern ke consumers safe hain.\n\nBonus best practice: hamesha ek custom hook bana (jaise useTheme) jo useContext wrap kare aur null check kare. Agar koi component Provider ke bahar use kare toh clear error message aaye, na ki undefined pe crash ho. Ye production-quality code ki nishani hai aur interviews mein professionalism dikhata hai.',
        },
      ],
    },
    {
      id: 'ch3-s6',
      title: 'Rules of Hooks',
      content: [
        {
          type: 'text',
          markdown: `React enforces two rules for hooks. Breaking them causes subtle, hard-to-debug issues.\n\n1. **Only call hooks at the top level**  - never inside loops, conditions, or nested functions\n2. **Only call hooks from React functions**  - function components or custom hooks\n\nBut *why* do these rules exist?`,
          hinglish: 'React ke hooks ke do non-negotiable rules hain, aur inhe todne pe bohot subtle aur mushkil bugs aate hain jo debug karna nightmare hai.\n\nRule 1: Hooks hamesha top level pe call kar  - kabhi if/else, loop, ya nested function ke andar nahi. Kyun? Kyunki React hooks ko unke CALL ORDER se track karta hai, naam se nahi. Soch jaise ek school mein attendance roll number se hoti hai  - agar beech ka student absent ho jaye toh uske baad ke sabke roll numbers shift ho jaayenge aur galat naam se pukaara jaayega.\n\nRule 2: Hooks sirf React function components ya custom hooks mein call kar  - normal JavaScript functions mein nahi. Kyunki React ka internal hooks system sirf component render cycle ke context mein kaam karta hai. Normal function mein hooks call karoge toh React ko pata hi nahi chalega ki ye kaunse component ka hai.\n\nYe rules ESLint plugin (eslint-plugin-react-hooks) se enforce hote hain  - production projects mein ye plugin hamesha install hona chahiye. Interview mein agar ye rules bata sake aur KYUN exist karte hain ye explain kar sake, toh strong impression padega.',
        },
        {
          type: 'text',
          markdown: `### The Linked List Mental Model\n\nReact doesn't use hook names to track them  - it uses **call order**. Internally, hooks are stored in a linked list attached to the component. On every render, React walks this list and matches each hook call to its stored state by position.`,
          hinglish: 'Ye internally samajhna bohot important hai. React ke andar har component ke saath ek linked list attached hoti hai  - har node mein ek hook ka state stored hai. Pehle render pe React ye list banata hai: node1(useState) → node2(useState) → node3(useEffect). Har agle render pe React SAME order mein is list ko traverse karta hai aur har hook call ko uske corresponding node se match karta hai.\n\nIsliye order critical hai. Agar pehle render pe 3 hooks the aur doosre render pe sirf 2 (kyunki ek if ke andar tha jo false ho gaya), toh React confused ho jaayega  - teesre hook ka state doosre ko mil jaayega, ya crash ho jaayega.\n\nEk easy mental model: hooks ko numbered boxes samajh. Box 1 hamesha name ka state hona chahiye, Box 2 hamesha email ka. Agar boxes ka order badla toh sab mix up. Isliye React force karta hai ki har render pe same number of hooks, same order mein call hon.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `function Form() {\n  const [name, setName] = useState('');     // Hook 1\n  const [email, setEmail] = useState('');    // Hook 2\n  const [agreed, setAgreed] = useState(false); // Hook 3\n\n  // React's internal list (simplified):\n  // Render 1: [useState(''), useState(''), useState(false)]\n  // Render 2: [useState(''), useState(''), useState(false)]\n  //           Hook 1 ↔ name, Hook 2 ↔ email, Hook 3 ↔ agreed\n  // Position-based matching works because call order is stable!\n}`,
          highlights: [2, 3, 4],
          caption: 'React matches hooks by position in the call order, not by name',
        },
        {
          type: 'text',
          markdown: `### What Breaks When You Violate the Rules`,
          hinglish: 'Ab samajh ki rules todne pe kya hota hai  - aur ye scary hai kyunki errors SILENT hote hain. App crash nahi karti, balki galat data dikhati hai. Soch tere form mein name field mein email ki value aa rahi hai aur email field mein agreed checkbox ka state  - kyunki hooks ki linked list ka order shift ho gaya.\n\nYe bugs reproduce karna bhi mushkil hai kyunki ye sirf tab hote hain jab condition change hoti hai (true se false ya vice versa). Normal testing mein catch nahi hote, production mein users ko affect karte hain.\n\nIsliye eslint-plugin-react-hooks bohot important hai  - ye compile time pe hi bol deta hai ki "bhai, ye hook conditional hai, galat hai". Production code mein ye plugin must-have hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `function BrokenForm({ showEmail }) {\n  const [name, setName] = useState('');     // Hook 1: name\n\n  // ❌ CONDITIONAL HOOK  - breaks everything!\n  if (showEmail) {\n    const [email, setEmail] = useState(''); // sometimes Hook 2\n  }\n\n  const [agreed, setAgreed] = useState(false); // Hook 2 or 3?!\n\n  // When showEmail is true:  [name, email, agreed] → 3 hooks\n  // When showEmail is false: [name, agreed, ???]   → 2 hooks\n  // React expected 3 hooks but got 2!\n  // 'agreed' state now reads from 'email' slot!\n  // CRASH or silent data corruption.\n}`,
          animated: true,
          steps: [
            { lines: [2], annotation: 'Hook 1: always name  - fine so far' },
            { lines: [5, 6, 7], annotation: 'Conditional hook: sometimes present, sometimes not!' },
            { lines: [9], annotation: 'When email hook is skipped, this becomes Hook 2  - but React thinks Hook 2 is email!' },
            { lines: [11, 12, 13, 14, 15], annotation: 'The linked list positions are misaligned  - state values get mixed up' },
          ],
        },
        {
          type: 'code-comparison',
          language: 'tsx',
          before: {
            code: `// ❌ Hook inside condition\nif (isLoggedIn) {\n  useEffect(() => {\n    fetchProfile();\n  }, []);\n}\n\n// ❌ Hook inside loop\nfor (const id of ids) {\n  const [val] = useState(0);\n}\n\n// ❌ Hook after early return\nif (loading) return <Spinner />;\nconst [data, setData] = useState(null);`,
            label: 'Violations',
          },
          after: {
            code: `// ✅ Hook always called, condition inside\nuseEffect(() => {\n  if (isLoggedIn) {\n    fetchProfile();\n  }\n}, [isLoggedIn]);\n\n// ✅ Use a single state for collections\nconst [values, setValues] = useState(\n  Object.fromEntries(ids.map(id => [id, 0]))\n);\n\n// ✅ All hooks before any early returns\nconst [data, setData] = useState(null);\nif (loading) return <Spinner />;`,
            label: 'Correct Patterns',
          },
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Hooks rely on stable call order (linked list). Always call hooks at the top level of your component, before any early returns. Move conditional logic INSIDE the hook, not the hook inside a condition.',
          hinglish: 'Ye golden rule apne haath pe likh le: SAARE hooks component ke top pe, kisi bhi early return se PEHLE, kisi bhi condition ke BAHAR. Agar tujhe conditionally kuch karna hai  - jaise sirf logged in user ke liye data fetch karna  - toh hook ko top pe rakh aur condition hook ke ANDAR daal: useEffect(() => { if (isLoggedIn) fetchProfile(); }, [isLoggedIn]).\n\nEk common mistake hai early return ke baad hooks likhna  - if (loading) return <Spinner />; ke baad useState likhna. React ko pehle render pe 5 hooks mile aur doosre render pe 4  - crash ya silent corruption. Solution: saare hooks pehle, phir early returns.\n\nInterview mein ye question almost guaranteed hai  - "hooks ke rules kya hain aur kyun?" Jawab: (1) Top level only  - kyunki React linked list se order-based tracking karta hai, (2) Only in React functions  - kyunki hooks ka system component render cycle pe depend karta hai. Bonus mein bol ki eslint-plugin-react-hooks se enforce hota hai. Ye complete answer hai.',
        },
      ],
    },
  ],
}
