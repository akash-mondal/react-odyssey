import type { Chapter } from '../types'

export const chapter4: Chapter = {
  id: 'ch4',
  number: 4,
  title: 'Component Patterns',
  subtitle: 'Custom Hooks, HOCs & Composition',
  estimatedMinutes: 8,
  icon: '🧩',
  sections: [
    {
      id: 'ch4-s1',
      title: 'Custom Hooks',
      content: [
        {
          type: 'text',
          markdown: `Custom hooks let you **extract reusable stateful logic** out of components. They're just functions that start with \`use\` and can call other hooks inside them.\n\nThink of them as the React equivalent of utility functions  - but for logic that involves state, effects, or other hooks.`,
          hinglish: 'Custom hooks React ka sabse powerful pattern hai reusability ke liye. Soch aise  - tere paas 5 alag components hain jinmein sabmein API call ka same pattern hai: loading state set karo, fetch karo, success pe data set karo, error pe error set karo, cleanup pe cancel karo. Ab kya tu ye 20 lines har component mein copy paste karega? Nahi  - tu ek useFetch hook bana lega aur bas ek line mein use karega.\n\nCustom hook sirf ek normal JavaScript function hai jo "use" se start hota hai aur andar doosre hooks use karta hai. "use" prefix isliye zaroori hai kyunki React ka linter isi se pehchanta hai ki "ye function hooks ke rules follow karega"  - bina "use" ke React tujhe hooks rules violations ke liye warn nahi karega.\n\nAnder ki baat samajh  - jab do components same custom hook call karte hain, dono ko APNA ALAG state milta hai. useFetch component A mein call kiya toh uska apna loading/data/error hai, component B mein call kiya toh uska apna. Ye sirf LOGIC share ho raha hai, STATE nahi. Jaise ek recipe se do log alag alag kitchens mein khana banayein  - recipe same hai par khana independent hai.\n\nInterview mein custom hooks bohot important hain. Interviewer aksar bolta hai "ye logic reusable karo"  - aur expected answer custom hook hai. Common examples: useFetch, useLocalStorage, useDebounce, useMediaQuery, usePrevious. Ek do bana ke practice kar le.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Custom hook: reusable fetch logic\nfunction useFetch<T>(url: string) {\n  const [data, setData] = useState<T | null>(null);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState<string | null>(null);\n\n  useEffect(() => {\n    let cancelled = false;\n    setLoading(true);\n    setError(null);\n\n    fetch(url)\n      .then(res => {\n        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n        return res.json();\n      })\n      .then(json => {\n        if (!cancelled) {\n          setData(json);\n          setLoading(false);\n        }\n      })\n      .catch(err => {\n        if (!cancelled) {\n          setError(err.message);\n          setLoading(false);\n        }\n      });\n\n    return () => { cancelled = true; };\n  }, [url]);\n\n  return { data, loading, error };\n}\n\n// Usage  - clean and declarative\nfunction UserProfile({ id }: { id: string }) {\n  const { data: user, loading, error } = useFetch<User>(\`/api/users/\${id}\`);\n\n  if (loading) return <Spinner />;\n  if (error) return <ErrorMessage message={error} />;\n  return <ProfileCard user={user!} />;\n}`,
          animated: true,
          steps: [
            { lines: [1, 2], annotation: 'Naming convention: must start with "use" so React can enforce hook rules' },
            { lines: [3, 4, 5], annotation: 'Custom hooks can use useState, useEffect, and any other hooks' },
            { lines: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31], annotation: 'Complex logic encapsulated  - components don\'t need to know about cancellation, error handling, etc.' },
            { lines: [33], annotation: 'Return whatever the consumer needs  - objects, arrays, single values' },
            { lines: [37, 38, 39, 40, 41, 42], annotation: 'The component is now just 5 lines  - all logic lives in the hook' },
          ],
        },
        {
          type: 'text',
          markdown: `### Composing Custom Hooks\n\nCustom hooks can call other custom hooks, letting you build up complex behavior from simple pieces:`,
          hinglish: 'Ye composition power hai custom hooks ki  - chhote hooks mila ke bade hooks bana sakte ho, jaise LEGO blocks. useWindowSize ek simple hook hai jo window ka width/height track karta hai. useDebounce ek aur simple hook hai jo kisi bhi value ko debounce karta hai. Ab dono ko combine kar ke useBreakpoint bana liya jo debounced responsive breakpoint deta hai  - "mobile", "tablet", ya "desktop".\n\nYe pattern isliye powerful hai kyunki har hook independently testable hai, independently reusable hai, aur ek dusre se loosely coupled hai. useDebounce ko kaheen bhi use kar sakte ho  - search input debounce karna ho ya resize debounce karna ho.\n\nSenior developer banne ka ek sign ye hai ki tu naturally sochta hai "ye logic toh hook mein nikal sakta hai"  - jab bhi ek component 100+ lines ka ho jaye, dekhne ka mauka hai ki kaunsa logic hook mein extract ho sakta hai. Component sirf rendering logic rakhega, stateful logic hooks mein jaayega. Ye separation of concerns React style mein hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Hook: tracks window size\nfunction useWindowSize() {\n  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });\n\n  useEffect(() => {\n    const handleResize = () => setSize({ width: window.innerWidth, height: window.innerHeight });\n    window.addEventListener('resize', handleResize);\n    return () => window.removeEventListener('resize', handleResize);\n  }, []);\n\n  return size;\n}\n\n// Hook: debounces any value\nfunction useDebounce<T>(value: T, delay: number): T {\n  const [debounced, setDebounced] = useState(value);\n\n  useEffect(() => {\n    const timer = setTimeout(() => setDebounced(value), delay);\n    return () => clearTimeout(timer);\n  }, [value, delay]);\n\n  return debounced;\n}\n\n// Hook: combines both  - debounced responsive breakpoint\nfunction useBreakpoint() {\n  const { width } = useWindowSize();\n  const debouncedWidth = useDebounce(width, 150);\n\n  if (debouncedWidth < 640) return 'mobile';\n  if (debouncedWidth < 1024) return 'tablet';\n  return 'desktop';\n}`,
          animated: true,
          steps: [
            { lines: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], annotation: 'Primitive hook: wraps a resize event listener' },
            { lines: [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24], annotation: 'Primitive hook: debounces any changing value' },
            { lines: [26, 27, 28, 29, 30, 31, 32, 33, 34], annotation: 'Composed hook: combines useWindowSize + useDebounce into a higher-level abstraction' },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'Interview tip: Custom hooks share stateful LOGIC, not state itself. Two components calling useFetch get independent state. They share the behavior, not the data.',
          hinglish: 'Ye concept interviews mein bohot test hota hai aur bohot log galat answer dete hain. Interviewer puchega "agar do components same custom hook use karein toh kya state shared hogi?" Jawab: NAHI. Har component ko apna independent state milta hai.\n\nSoch aise  - useFetch ek recipe hai. Do chefs same recipe follow karein toh do alag dishes banegi, ek chef ka namak zyada daale toh doosre ki dish pe koi effect nahi. Similarly, Component A ka loading true hai toh Component B ka loading false ho sakta hai  - dono independent hain.\n\nAgar tujhe sach mein state SHARE karni hai across components, toh Context use kar ya state management library (Zustand, Redux). Custom hooks sirf logic ka template hain, shared state ka mechanism nahi. Ye distinction clearly explain karna interview mein bohot strong impression deta hai.',
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Extract custom hooks when: (1) logic is reused across components, (2) a component is getting too complex, or (3) you want to test stateful logic independently. Always prefix with "use".',
          hinglish: 'Custom hook kab banaye  - teen clear signals hain: (1) Copy-paste alert  - jab tu same useState + useEffect pattern do ya zyada components mein likh raha hai, toh hook bana. DRY principle. (2) Component obesity  - jab component 150+ lines ka ho jaye aur padhna mushkil ho, toh stateful logic hook mein extract kar. Component slim ho jaayega. (3) Testing need  - component ke andar logic test karna mushkil hai kyunki rendering involved hai. Hook mein nikal do toh renderHook se easily test kar sakte ho.\n\nNaming convention: hamesha "use" se start kar  - useAuth, useLocalStorage, useOnClickOutside. Ye sirf convention nahi hai, React ka linter "use" prefix se pehchanta hai ki is function mein hooks hain aur rules of hooks apply honge. Bina "use" ke linter silent rahega aur bugs miss ho jaayenge.\n\nPro tip: apni projects mein ek hooks/ folder bana aur har custom hook ki apni file rakh. Ye organization pattern professional codebases mein standard hai.',
        },
      ],
    },
    {
      id: 'ch4-s2',
      title: 'Higher-Order Components',
      content: [
        {
          type: 'text',
          markdown: `A Higher-Order Component (HOC) is a **function that takes a component and returns a new, enhanced component**. It's the classic pre-hooks pattern for reusing logic.\n\n\`\`\`\nconst EnhancedComponent = withSomething(OriginalComponent);\n\`\`\`\n\nHOCs are less common now that hooks exist, but they still appear in codebases (especially around authentication, analytics, error boundaries) and are a **frequent interview topic**.`,
          hinglish: 'HOC (Higher-Order Component) ko samajhne ke liye pehle Higher-Order Function samajh  - ye ek function hai jo function ko input le ke naya function return karta hai, jaise Array.map ya lodash.debounce. HOC exactly same concept hai bas components ke liye  - ek function jo component le ke enhanced component return karta hai.\n\nSoch aise  - tu ek plain dosa order karta hai (original component). Ab restaurant usmein masala filling aur chutney add karta hai (HOC apply karta hai) aur tujhe masala dosa milta hai (enhanced component). Original dosa wahi hai, bas upar se features add ho gayi.\n\nReal-world mein withAuth sabse common HOC hai  - koi bhi page component le lo, withAuth se wrap karo, aur ab wo page sirf logged-in users ko dikhega. withAuth internally check karta hai ki user logged in hai ya nahi, nahi hai toh login page pe redirect karta hai. Tu ye logic har page mein nahi likhega  - ek baar withAuth mein likh do.\n\nLekin HOCs ke problems bhi hain: (1) Wrapper Hell  - withAuth(withTheme(withAnalytics(MyComponent)))  - DevTools mein 3 extra wrapper layers dikhte hain, debugging mushkil. (2) Prop collision  - do HOCs same naam ka prop inject karein toh conflict. (3) Static composition  - HOC render time pe nahi, module level pe apply hota hai, toh dynamic nahi hai.\n\nInterview mein ye topic isliye puchha jaata hai kyunki legacy codebases mein HOCs abhi bhi hain. Tujhe samajhna chahiye ki ye kya hai, kyun exist karta hai, aur hooks ne isse kyun replace kiya.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// HOC: adds authentication check to any component\nfunction withAuth<P extends object>(\n  WrappedComponent: React.ComponentType<P>\n) {\n  function AuthenticatedComponent(props: P) {\n    const { user, loading } = useAuth();\n\n    if (loading) return <Spinner />;\n    if (!user) return <Navigate to="/login" />;\n\n    return <WrappedComponent {...props} />;\n  }\n\n  // Preserve the display name for DevTools\n  AuthenticatedComponent.displayName =\n    \`withAuth(\${WrappedComponent.displayName || WrappedComponent.name || 'Component'})\`;\n\n  return AuthenticatedComponent;\n}\n\n// Usage\nconst ProtectedDashboard = withAuth(Dashboard);\nconst ProtectedSettings = withAuth(Settings);\n\n// In routes\n<Route path="/dashboard" element={<ProtectedDashboard />} />\n<Route path="/settings" element={<ProtectedSettings />} />`,
          animated: true,
          steps: [
            { lines: [1, 2, 3, 4], annotation: 'HOC is a function that takes a component type and returns a new one' },
            { lines: [5, 6, 7, 8, 9, 10, 11, 12], annotation: 'The inner component adds auth logic, then renders the wrapped component with all original props' },
            { lines: [14, 15, 16], annotation: 'Always set displayName  - otherwise DevTools shows "AuthenticatedComponent" for every wrapped component' },
            { lines: [22, 23], annotation: 'Apply the HOC  - creates new components with auth baked in' },
          ],
        },
        {
          type: 'text',
          markdown: `### Why Hooks Replaced Most HOC Use Cases`,
          hinglish: 'Hooks ne HOCs ko kyun replace kiya  - ye samajhna important hai. HOC mein ek invisible wrapper layer banti hai React tree mein. Ek HOC = ek extra component. Teen HOCs = teen extra wrappers. DevTools mein dikhta hai: <withAuth><withTheme><withAnalytics><MyComponent>>>. Debug karna nightmare hai  - kaunsa wrapper kaunsa prop inject kar raha hai?\n\nHooks mein sab flat hai  - component ke andar seedha useAuth(), useTheme(), useAnalytics() likh do. Koi wrapper nahi, koi extra component nahi, koi prop collision nahi. Har hook ka return value clearly destructured hai toh pata hai ki kya kahan se aa raha hai.\n\nLekin ye mat soch ki HOCs completely dead hain. Error boundaries abhi bhi class component chahte hain, aur unhe wrap karne ke liye HOC pattern use hota hai. Kuch analytics libraries bhi HOC pattern use karti hain. Interview mein dono approaches jaanna chahiye  - modern (hooks) aur legacy (HOC)  - aur explain karna chahiye ki kyun hooks better hain.',
        },
        {
          type: 'code-comparison',
          language: 'tsx',
          before: {
            code: `// HOC approach  - wrapper nesting, prop conflicts\nconst EnhancedComponent = \n  withAuth(\n    withTheme(\n      withAnalytics(\n        MyComponent\n      )\n    )\n  );\n// Creates 3 wrapper layers in the tree\n// Props from different HOCs can collide\n// Hard to tell where a prop comes from`,
            label: 'HOC Wrapper Hell',
          },
          after: {
            code: `// Hooks approach  - flat and explicit\nfunction MyComponent() {\n  const { user } = useAuth();\n  const { theme } = useTheme();\n  const { track } = useAnalytics();\n\n  // No wrappers, no prop conflicts\n  // Clear where every value comes from\n  // Easy to read and debug\n}`,
            label: 'Hooks (Modern)',
          },
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'HOCs are a function that takes a component and returns an enhanced component. They still appear in legacy code and for cross-cutting concerns like error boundaries. Modern code prefers custom hooks for most use cases.',
          hinglish: 'HOC ka quick summary for interviews: (1) Ye kya hai  - function jo component input le ke enhanced component return kare. (2) Real examples  - withAuth (authentication guard), withTheme (theme injection), connect() from Redux (state injection). (3) Problems  - wrapper hell, prop collisions, static composition. (4) Modern alternative  - custom hooks jo same logic flat aur explicit tarike se dete hain.\n\nEk important detail: HOC naming convention "with" se start hoti hai  - withAuth, withRouter, withStyles. Jab tu kisi codebase mein "with" se start hone wale functions dekhe toh samajh ja ki ye HOCs hain.\n\nInterview mein agar puche "HOC aur custom hook mein kya fark hai?" toh bol: HOC component ko wrap karta hai (composition at component level), hook component ke ANDAR logic inject karta hai (composition at logic level). Hooks more granular aur flexible hain, isliye preferred hain.',
        },
      ],
    },
    {
      id: 'ch4-s3',
      title: 'Render Props',
      content: [
        {
          type: 'text',
          markdown: `The render props pattern gives a component the ability to **delegate rendering to its consumer** via a function prop. The component handles the logic; the consumer decides what to render with the results.\n\nThis is sometimes called **inversion of control**  - the reusable component controls *when* and *with what data*, the consumer controls *what to render*.`,
          hinglish: 'Render props pattern ko samajhne ke liye ek analogy soch  - tu Uber mein baitha hai. Driver (component) ko pata hai gaadi kaise chalani hai, route kya hai, traffic kaise handle karni hai (logic). Lekin kahan jaana hai ye TU decide karta hai (rendering). Driver tujhe current location deta hai (data), tu destination decide karta hai (JSX return karta hai).\n\nTechnically, render prop ek function hai jo prop ke roop mein pass hoti hai. Component apna kaam karta hai (mouse position track karna, data fetch karna, form state manage karna) aur phir us function ko call karta hai data ke saath  - "ye le mouse position, ab tu bata kya render karna hai". Consumer function mein decide karta hai ki us data se kya UI banana hai.\n\nYe pattern "inversion of control" ka perfect example hai  - reusable component LOGIC control karta hai (kab, kaunsa data), consumer RENDERING control karta hai (kya dikhana hai). Isse same logic ke saath different UIs ban sakte hain  - ek consumer coordinates text dikhaye, doosra custom cursor dikhaye, teesra heatmap dikhaye  - sab same MouseTracker component se.\n\nInterview mein ye pattern samajhna zaroori hai kyunki bohot si popular libraries (React Router purana version, Formik, Downshift) ise use karti hain. Modern code mein hooks preferred hai lekin render props ka concept samajhna React ka deep understanding dikhata hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Render prop pattern: MouseTracker handles tracking,\n// consumer decides what to render with the coordinates\ninterface MousePosition {\n  x: number;\n  y: number;\n}\n\nfunction MouseTracker({ render }: {\n  render: (pos: MousePosition) => React.ReactNode;\n}) {\n  const [pos, setPos] = useState<MousePosition>({ x: 0, y: 0 });\n\n  useEffect(() => {\n    const handleMove = (e: MouseEvent) => {\n      setPos({ x: e.clientX, y: e.clientY });\n    };\n    window.addEventListener('mousemove', handleMove);\n    return () => window.removeEventListener('mousemove', handleMove);\n  }, []);\n\n  return <>{render(pos)}</>;\n}\n\n// Usage  - different consumers render different UIs\n<MouseTracker render={({ x, y }) => (\n  <div>Mouse is at ({x}, {y})</div>\n)} />\n\n<MouseTracker render={({ x, y }) => (\n  <Cursor style={{ left: x, top: y }} />\n)} />`,
          animated: true,
          steps: [
            { lines: [8, 9, 10], annotation: 'The "render" prop is a function that receives data and returns JSX' },
            { lines: [11, 12, 13, 14, 15, 16, 17, 18, 19], annotation: 'MouseTracker handles all the logic (state, effect, cleanup)' },
            { lines: [21], annotation: 'Calls the render function, passing the tracked data as an argument' },
            { lines: [25, 26, 27, 28, 29, 30, 31], annotation: 'Different consumers render completely different UIs with the same data' },
          ],
        },
        {
          type: 'text',
          markdown: `### Children as a Function\n\nA popular variant uses \`children\` as the render function:`,
          hinglish: 'Children-as-function variant render props ka sabse popular form hai. Normal JSX mein children string ya components hote hain  - <div>Hello</div>. Par JavaScript mein children kuch bhi ho sakta hai, function bhi! Toh <Toggle>{(data) => <p>{data}</p>}</Toggle> mein children ek function hai.\n\nYe approach syntactically cleaner lagta hai kyunki tu directly component ke andar function likhta hai, alag se render={...} prop nahi dena padta. Bohot si libraries ye pattern use karti hain  - Formik ka <Formik>{(formikProps) => <form>...</form>}</Formik>, React Spring ka <Spring>{(styles) => <div style={styles}>...</div>}</Spring>.\n\nEk important technical detail: TypeScript mein children ka type define karna thoda different hai  - children: (data: DataType) => React.ReactNode. Ye interviews mein TypeScript knowledge bhi dikhata hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Children-as-function pattern\nfunction Toggle({ children }: {\n  children: (state: { on: boolean; toggle: () => void }) => React.ReactNode;\n}) {\n  const [on, setOn] = useState(false);\n  const toggle = useCallback(() => setOn(prev => !prev), []);\n\n  return <>{children({ on, toggle })}</>;\n}\n\n// Usage  - reads more naturally\n<Toggle>\n  {({ on, toggle }) => (\n    <div>\n      <p>The switch is {on ? 'ON' : 'OFF'}</p>\n      <button onClick={toggle}>Toggle</button>\n    </div>\n  )}\n</Toggle>`,
          highlights: [2, 3, 8, 12, 13],
          caption: 'children as a function is the most common render prop variant',
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'Like HOCs, render props are largely replaced by custom hooks for most cases. But they still shine when you need to share logic AND control rendering  - e.g., headless UI libraries like Downshift and React Aria use this pattern extensively.',
          hinglish: 'Modern React mein render props ka main use case "headless UI" libraries mein hai. Headless matlab component mein logic hai par koi UI nahi  - tu decide karta hai kya render karna hai. Downshift (autocomplete/dropdown logic), React Aria (accessibility logic), TanStack Table (table logic)  - ye sab headless libraries hain jo render props ya hooks dono provide karti hain.\n\nHooks vs render props ka fark: hooks se tu logic milata hai par rendering poori tarah tere haath mein hoti hai (kyunki hook sirf data return karta hai). Render props mein component rendering ke context mein function call karta hai  - iska fayda ye hai ki component conditionally render kar sakta hai, loading states handle kar sakta hai, error boundaries wrap kar sakta hai.\n\nInterview mein teen patterns ka comparison aaye toh ye bata: HOC = component level wrapping (static), Render Props = function-based delegation (dynamic), Custom Hooks = logic extraction (flattest, most flexible). Modern preference: Hooks > Render Props > HOCs.',
        },
      ],
    },
    {
      id: 'ch4-s4',
      title: 'Compound Components',
      content: [
        {
          type: 'text',
          markdown: `Compound components are a set of components that **work together and share implicit state**. Think of HTML's \`<select>\` and \`<option>\`  - they communicate behind the scenes without you wiring them up manually.\n\nThis pattern provides a clean, declarative API where the parent manages state and children consume it via context.`,
          hinglish: 'Compound components pattern samajhne ke liye HTML ka <select> aur <option> soch. Jab tu likhta hai <select><option>A</option><option>B</option></select>, toh tujhe manually wire nahi karna padta ki "option A click hone pe select ki value A ho jaye". Ye sab internally handle hota hai  - select aur option ek doosre se "baat" karte hain behind the scenes.\n\nCompound components mein exactly yahi hota hai React mein. Parent component (jaise Accordion) state manage karta hai  - kaunsa item open hai, toggle kaise hoga. Children components (jaise Accordion.Item) us state ko Context ke through access karte hain bina explicitly props pass kiye.\n\nIska sabse bada fayda consumer ke liye hai  - API bohot clean aur declarative hoti hai. Consumer ko sirf <Accordion> ke andar <Accordion.Item> daalne hain, state management ki koi tension nahi. Ye pattern libraries jaise Radix UI, Headless UI, Reach UI, aur Chakra UI mein extensively use hota hai.\n\nUnder the hood, implementation Context + composition ka combo hai: parent ek Provider wrap karta hai, children useContext se state access karte hain. Static property pattern (Accordion.Item = AccordionItem) se ek clean dot-notation API milti hai.\n\nInterview mein ye advanced pattern hai  - agar tu ye explain kar sake aur implement kar sake toh ye strong React knowledge dikhata hai. Common follow-up: "compound components ke alternatives kya hain?"  - jawab: render props ya configuration objects (lekin compound components sabse readable API dete hain).',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// --- Compound Component: Accordion ---\n\ninterface AccordionContextType {\n  openId: string | null;\n  toggle: (id: string) => void;\n}\n\nconst AccordionContext = createContext<AccordionContextType | null>(null);\n\nfunction useAccordion() {\n  const ctx = useContext(AccordionContext);\n  if (!ctx) throw new Error('Accordion compound components must be used within <Accordion>');\n  return ctx;\n}\n\n// Parent: manages which item is open\nfunction Accordion({ children }: { children: React.ReactNode }) {\n  const [openId, setOpenId] = useState<string | null>(null);\n  const toggle = useCallback((id: string) => {\n    setOpenId(prev => prev === id ? null : id);\n  }, []);\n  const value = useMemo(() => ({ openId, toggle }), [openId, toggle]);\n\n  return (\n    <AccordionContext.Provider value={value}>\n      <div className="accordion">{children}</div>\n    </AccordionContext.Provider>\n  );\n}\n\n// Child: reads shared state via context\nfunction AccordionItem({ id, title, children }: {\n  id: string; title: string; children: React.ReactNode;\n}) {\n  const { openId, toggle } = useAccordion();\n  const isOpen = openId === id;\n\n  return (\n    <div className="accordion-item">\n      <button onClick={() => toggle(id)}>\n        {title} {isOpen ? '▲' : '▼'}\n      </button>\n      {isOpen && <div className="accordion-content">{children}</div>}\n    </div>\n  );\n}\n\n// Attach children to parent for clean API\nAccordion.Item = AccordionItem;`,
          animated: true,
          steps: [
            { lines: [3, 4, 5, 6, 7, 8], annotation: 'Shared context: defines the implicit communication channel between parent and children' },
            { lines: [17, 18, 19, 20, 21, 22], annotation: 'Parent manages the state  - which item is open, how to toggle' },
            { lines: [24, 25, 26, 27, 28, 29], annotation: 'Provider wraps all children, making state available implicitly' },
            { lines: [35, 36], annotation: 'Children read from context  - no prop drilling needed' },
            { lines: [47, 48], annotation: 'Attach as static property for a clean compound API' },
          ],
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Consumer usage  - clean, declarative API\nfunction FAQ() {\n  return (\n    <Accordion>\n      <Accordion.Item id="q1" title="What is React?">\n        <p>A JavaScript library for building UIs.</p>\n      </Accordion.Item>\n      <Accordion.Item id="q2" title="What are hooks?">\n        <p>Functions that let you use state and effects in function components.</p>\n      </Accordion.Item>\n      <Accordion.Item id="q3" title="What is JSX?">\n        <p>A syntax extension that compiles to React.createElement calls.</p>\n      </Accordion.Item>\n    </Accordion>\n  );\n}\n// The consumer doesn't need to manage any state!\n// Accordion and Accordion.Item communicate implicitly via context.`,
          caption: 'The consumer sees a simple, declarative API  - complexity is hidden inside',
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Compound components combine Context + composition to create APIs like <Select>/<Option>. The parent manages shared state, children consume it implicitly. This yields highly flexible, readable consumer code.',
          hinglish: 'Compound components ka core formula yaad rakh: Context (implicit communication) + Composition (flexible children placement) = Clean declarative API. Parent ek Provider hai jo state manage karta hai, children consumers hain jo context se state padhte hain.\n\nYe pattern tab use kar jab: (1) Multiple related components hain jo shared state chahte hain  - Accordion + AccordionItem, Tabs + Tab + TabPanel, Menu + MenuItem. (2) Consumer ko flexibility chahiye ki children kaise arrange kare  - beech mein dividers daale, conditionally items dikhaye, wrapper daale. (3) Props drilling se bachna hai kyunki parent aur children ke beech mein arbitrary nesting ho sakti hai.\n\nPro implementation tips: (1) Custom hook bana (useAccordion) jo null check kare  - agar koi AccordionItem ko Accordion ke bahar use kare toh clear error aaye. (2) Context value ko useMemo se memoize kar. (3) Static properties use kar (Accordion.Item) taaki imports clean hon  - consumer ko sirf Accordion import karna pade, Item automatically aaye.\n\nInterview mein ye pattern puchha jaye toh pehle HTML analogy de (select/option), phir implementation explain kar (Context + composition), phir real-world example de (Accordion, Tabs, Dropdown). Ye structured answer interviewer ko impress karega.',
        },
      ],
    },
    {
      id: 'ch4-s5',
      title: 'Controlled vs Uncontrolled',
      content: [
        {
          type: 'text',
          markdown: `This distinction comes up constantly in interviews and in real library design. It's about **who owns the state**.\n\n- **Controlled**: React state is the source of truth. The component receives its value via props and notifies changes via callbacks.\n- **Uncontrolled**: The DOM (or internal state) is the source of truth. You read values imperatively when you need them (via refs).`,
          hinglish: 'Controlled vs Uncontrolled interviews mein TOP 5 mein aata hai  - ye samajhna bohot zaroori hai. Core question ye hai: STATE ka maalik kaun hai?\n\nControlled component mein React state boss hai. Input ki value React state se aati hai (value={email}), aur har change pe React state update hoti hai (onChange). React hamesha jaanta hai current value kya hai. Soch jaise ek puppet show  - puppet (input) ke saare moves puppeteer (React) control karta hai.\n\nUncontrolled component mein DOM boss hai. Input apni value khud manage karta hai internally, React ko tab pata chalta hai jab tu explicitly ref se padhe (inputRef.current.value). Soch jaise ek independent artist  - wo apna kaam karta hai, tu sirf result dekhta hai jab chahiye.\n\nKab kaunsa use kare? Controlled jab: real-time validation chahiye (email valid hai ya nahi har keystroke pe), input formatting chahiye (phone number auto-format), submit button disable/enable karna hai based on input. Uncontrolled jab: simple form hai jismein sirf submit pe values chahiye, file input (ye hamesha uncontrolled hota hai), ya performance critical hai aur har keystroke pe re-render nahi chahiye.\n\nInterview mein ye bhi jaan le ki React docs bhi kehte hain ki zyada tar forms ke liye controlled components recommended hain kyunki ye more predictable hain aur React ka "single source of truth" philosophy follow karte hain.',
        },
        {
          type: 'code-comparison',
          language: 'tsx',
          before: {
            code: `// Controlled Input\n// React state is the source of truth\nfunction ControlledForm() {\n  const [email, setEmail] = useState('');\n\n  function handleSubmit(e: React.FormEvent) {\n    e.preventDefault();\n    console.log('Submitted:', email);\n  }\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input\n        value={email}\n        onChange={e => setEmail(e.target.value)}\n      />\n      <button type="submit">Submit</button>\n    </form>\n  );\n}\n// ✅ Instant validation, formatting,\n//    disable submit, etc.`,
            label: 'Controlled',
          },
          after: {
            code: `// Uncontrolled Input\n// DOM is the source of truth\nfunction UncontrolledForm() {\n  const inputRef = useRef<HTMLInputElement>(null);\n\n  function handleSubmit(e: React.FormEvent) {\n    e.preventDefault();\n    console.log('Submitted:', inputRef.current?.value);\n  }\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input\n        ref={inputRef}\n        defaultValue=""\n      />\n      <button type="submit">Submit</button>\n    </form>\n  );\n}\n// ✅ Less code, good for simple forms\n// ❌ No real-time validation or formatting`,
            label: 'Uncontrolled',
          },
        },
        {
          type: 'text',
          markdown: `### Building a Controlled/Uncontrolled Component\n\nWell-designed components support **both** modes  - like a native \`<input>\`. The component uses internal state unless the consumer provides a value prop:`,
          hinglish: 'Ye pattern component library design mein gold standard hai  - consumer ko choice do ki wo controlled mode chahta hai ya uncontrolled. Implementation ka trick simple hai: check karo ki value prop undefined hai ya nahi. Agar value !== undefined toh controlled mode (consumer ki value use karo), otherwise uncontrolled mode (apna internal state use karo).\n\nNative HTML <input> bhi exactly aise kaam karta hai  - value prop do toh controlled, defaultValue do toh uncontrolled. Tere custom components ko bhi same API follow karni chahiye taaki developers ko familiar lage.\n\nYe pattern real-world mein bohot use hota hai: Date pickers, dropdowns, accordions, modals (isOpen controlled, default open uncontrolled), color pickers  - sab well-designed components dono modes support karti hain. Agar tu ye pattern interview mein implement kar ke dikha sake  - component jo controlled bhi ho sake aur uncontrolled bhi  - toh ye bohot strong impression deta hai ki tu production-quality component design jaanta hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `interface ToggleProps {\n  // Controlled mode\n  value?: boolean;\n  onChange?: (next: boolean) => void;\n  // Uncontrolled mode\n  defaultValue?: boolean;\n}\n\nfunction Toggle({ value, onChange, defaultValue = false }: ToggleProps) {\n  // Internal state for uncontrolled mode\n  const [internalValue, setInternalValue] = useState(defaultValue);\n\n  // Determine which mode we're in\n  const isControlled = value !== undefined;\n  const currentValue = isControlled ? value : internalValue;\n\n  function handleToggle() {\n    const next = !currentValue;\n    if (!isControlled) {\n      setInternalValue(next); // uncontrolled: update internal state\n    }\n    onChange?.(next); // always notify parent\n  }\n\n  return (\n    <button\n      role="switch"\n      aria-checked={currentValue}\n      onClick={handleToggle}\n    >\n      {currentValue ? 'ON' : 'OFF'}\n    </button>\n  );\n}\n\n// Controlled usage\nconst [on, setOn] = useState(false);\n<Toggle value={on} onChange={setOn} />\n\n// Uncontrolled usage\n<Toggle defaultValue={true} onChange={(v) => console.log(v)} />`,
          animated: true,
          steps: [
            { lines: [1, 2, 3, 4, 5, 6, 7], annotation: 'Props support both modes: value/onChange for controlled, defaultValue for uncontrolled' },
            { lines: [14, 15], annotation: 'Key pattern: check if value prop exists to determine the mode' },
            { lines: [17, 18, 19, 20, 21, 22, 23], annotation: 'Only update internal state in uncontrolled mode. Always call onChange.' },
            { lines: [37, 38, 39, 40, 41], annotation: 'Consumer can choose either mode depending on their needs' },
          ],
        },
        {
          type: 'text',
          markdown: `### useImperativeHandle  - Bridging the Gap\n\nWhen a parent needs to **imperatively control** an uncontrolled child (e.g., calling \`.focus()\` or \`.reset()\`), use \`useImperativeHandle\` with \`forwardRef\`:`,
          hinglish: 'useImperativeHandle ek advanced hook hai jo tab kaam aata hai jab declarative React patterns kaam na karein aur tujhe imperative control chahiye  - jaise parent bole "child, abhi focus ho ja" ya "form reset kar de".\n\nNormally jab tu ref forward karta hai forwardRef se, toh parent ko poora DOM node mil jaata hai  - wo kuch bhi kar sakta hai us node ke saath. useImperativeHandle se tu ek curated API expose karta hai  - sirf wo methods jo tu chahta hai ki parent access kare. Soch jaise ek hotel mein room service menu  - guest ko sirf allowed items dikhte hain, poora kitchen access nahi milta.\n\nTechnically ye kaise kaam karta hai: useImperativeHandle ref ka .current override kar deta hai. Bina iske ref.current = DOM node hota, iske saath ref.current = { reset(), focus(), validate() } hota  - tera custom object.\n\nYe pattern component libraries mein common hai jahan tu internal implementation hide karna chahta hai par specific imperative actions expose karna chahta hai. Interview mein ye advanced topic hai  - agar ye aaye toh forwardRef + useImperativeHandle dono explain kar.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `interface FormHandle {\n  reset: () => void;\n  focus: () => void;\n  validate: () => boolean;\n}\n\nconst FancyForm = forwardRef<FormHandle, FormProps>(function FancyForm(props, ref) {\n  const inputRef = useRef<HTMLInputElement>(null);\n  const [value, setValue] = useState('');\n\n  // Expose only specific methods to the parent\n  useImperativeHandle(ref, () => ({\n    reset() {\n      setValue('');\n      inputRef.current?.focus();\n    },\n    focus() {\n      inputRef.current?.focus();\n    },\n    validate() {\n      return value.length > 0;\n    },\n  }), [value]);\n\n  return (\n    <form>\n      <input ref={inputRef} value={value} onChange={e => setValue(e.target.value)} />\n    </form>\n  );\n});\n\n// Parent can call imperative methods\nfunction App() {\n  const formRef = useRef<FormHandle>(null);\n\n  return (\n    <>\n      <FancyForm ref={formRef} />\n      <button onClick={() => formRef.current?.reset()}>Reset</button>\n      <button onClick={() => {\n        if (formRef.current?.validate()) {\n          submitForm();\n        }\n      }}>Submit</button>\n    </>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [1, 2, 3, 4, 5], annotation: 'Define the imperative API as an interface  - what methods does the parent need?' },
            { lines: [7], annotation: 'forwardRef lets the parent pass a ref to this component' },
            { lines: [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23], annotation: 'useImperativeHandle exposes ONLY the methods you choose  - not the entire DOM node' },
            { lines: [34, 38, 39], annotation: 'Parent uses the ref to call the exposed methods imperatively' },
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          text: 'Use useImperativeHandle sparingly  - it breaks the declarative model. It\'s best for library components that need imperative escape hatches (focus, scroll, animation triggers). Don\'t use it as a way to avoid lifting state up.',
          hinglish: 'Ye hook sparingly use karna chahiye  - React ka philosophy declarative hai, matlab tu DESCRIBE karta hai ki kya dikhna chahiye, React figure out karta hai kaise. useImperativeHandle ye model todta hai kyunki tu COMMAND de raha hai  - "ye kar". Jaise normally tu GPS mein destination daalta hai (declarative), par useImperativeHandle mein tu driver ko direct instructions de raha hai "left le, right le" (imperative).\n\nSahi use cases: focus management (accessibility ke liye important), scroll to element, animation triggers, form reset, video play/pause. Galat use case: child ke state ko parent se control karna  - iske liye state lift up karo ya controlled component pattern use karo.\n\nEk common mistake jo log karte hain: pehle useImperativeHandle se child ka state expose karte hain, phir parent se manipulate karte hain. Ye anti-pattern hai  - agar parent ko child ka state control karna hai toh wo state parent mein honi chahiye (lift state up). useImperativeHandle sirf un actions ke liye hai jo inherently imperative hain jaise DOM manipulation.',
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Controlled = React owns the state (value + onChange). Uncontrolled = DOM owns the state (defaultValue + ref). Good component APIs support both. useImperativeHandle provides imperative methods when declarative patterns aren\'t enough.',
          hinglish: 'Interview mein ye poora section ek question mein aa sakta hai: "Controlled vs Uncontrolled components explain karo." Perfect answer ka structure: (1) Controlled = React state is source of truth, value + onChange props, full control, real-time validation possible. (2) Uncontrolled = DOM is source of truth, defaultValue + ref, simpler code, read value only when needed.\n\nPhir advanced follow-up aaye toh bata: (3) Best components support BOTH modes  - value prop diya toh controlled, nahi diya toh uncontrolled with internal state. (4) useImperativeHandle se imperative methods expose kar sakte ho (focus, reset, validate) jab declarative patterns sufficient na hon.\n\nEk killer example de: "Jaise React Hook Form library uncontrolled approach use karti hai performance ke liye (har keystroke pe re-render nahi), jabki Formik controlled approach use karti hai (har field change pe re-render). Dono valid approaches hain, trade-off performance vs real-time control ka hai." Ye level ka answer interviewer ko dikhata hai ki tu sirf theory nahi, practical trade-offs bhi samajhta hai.',
        },
      ],
    },
  ],
}
