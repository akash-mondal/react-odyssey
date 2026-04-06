import type { Chapter } from '../types'

export const chapter5: Chapter = {
  id: 'ch5',
  number: 5,
  title: 'State Management',
  subtitle: 'Context, Redux & Modern Patterns',
  estimatedMinutes: 8,
  icon: '🏪',
  sections: [
    {
      id: 'ch5-s1',
      title: 'The State Management Problem',
      content: [
        {
          type: 'text',
          markdown: `As your React app grows, you'll hit a point where **local component state isn't enough**. Data needs to be shared across distant parts of the component tree, and passing it through every intermediate component becomes painful.\n\nThis is the **prop drilling** problem  - and it's the #1 reason state management libraries exist.`,
          hinglish: 'Prop drilling ko aise samajh  - socho tumhare joint family mein dadi ke paas TV remote hai, aur chhote bhai ko chahiye. Ab remote dadi se papa ko gaya, papa se bade bhai ko, bade bhai se chhote bhai ko  - beech ke log bus haath se pass kar rahe hain, unhe remote se koi matlab nahi. Yahi prop drilling hai React mein  - data top component se bottom tak har intermediate component se guzarta hai jo use karta bhi nahi.\n\nTechnically jab tum props pass karte ho through 4-5 levels, toh problem ye hai ki (1) har intermediate component ko wo prop define karna padta hai apne interface mein, (2) agar prop ka type change ho toh SAARE beech ke components update karne padte hain, aur (3) code padhne mein bahut confusing ho jaata hai ki ye prop actually kaun use kar raha hai.\n\nReal projects mein ye tab hota hai jab user authentication data, theme, ya language preference jaise cross-cutting concerns ko props se pass karte ho. Ek 50-component app mein user object ko 10 jagah chahiye aur wo 10 alag branches mein hai  - prop drilling se pagal ho jaoge.\n\nInterview mein ye samajhna important hai kyunki interviewer dekhna chahta hai ki tum premature optimization nahi karte. 2-3 levels tak props bilkul theek hain  - explicit hain, trace karne mein easy hain. Lekin jab ye 4+ levels cross kare aur intermediate components sirf forward kar rahe hon, tabhi state management ka sochna chahiye.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Prop drilling  - the problem\nfunction App() {\n  const [user, setUser] = useState<User | null>(null);\n  return <Layout user={user} setUser={setUser} />;\n}\n\nfunction Layout({ user, setUser }) {\n  return (\n    <div>\n      <Sidebar user={user} />\n      <Main user={user} setUser={setUser} />\n    </div>\n  );\n}\n\nfunction Main({ user, setUser }) {\n  return <Settings user={user} setUser={setUser} />;\n}\n\nfunction Settings({ user, setUser }) {\n  // Finally! The component that actually USES the data.\n  // But it traveled through Layout → Main just to get here.\n  return <UserForm user={user} onSave={setUser} />;\n}`,
          animated: true,
          steps: [
            { lines: [3, 4], annotation: 'State lives at the top because multiple children need it' },
            { lines: [7, 10, 11], annotation: 'Layout doesn\'t use user/setUser  - it just passes them through' },
            { lines: [16, 17], annotation: 'Main also just forwards props  - pure boilerplate' },
            { lines: [20, 23], annotation: 'Settings finally uses the data, but it took 3 hops to get here' },
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          text: 'Prop drilling isn\'t always bad! For 2-3 levels deep, explicit props are actually clearer than global state. Reach for state management when props pass through 4+ intermediate components that don\'t use the data.',
          hinglish: 'Ye bahut important nuance hai jo junior devs miss karte hain  - prop drilling ek PROBLEM nahi hai, ye ek TRADE-OFF hai. 2-3 levels tak explicit props actually BETTER hain kyunki tum code padhte waqt clearly dekh sakte ho data kahan se aa raha hai aur kahan ja raha hai. Ye "explicit data flow" React ki strength hai.\n\nProblem tab shuru hoti hai jab beech ke 4-5 components sirf postman ban jaate hain  - unhe data se koi matlab nahi, bas aage pass kar rahe hain. Tab code brittle ho jaata hai  - ek prop ka naam change karo toh 5 files update karni padti hain. Tab Context ya state management library ka time hai.\n\nInterview tip: agar interviewer puche "kab Context use karoge?", toh mat bolo "jab bhi share karna ho". Bolo "jab intermediate components sirf data forward kar rahe hon bina use kiye  - tab explicit props se zyada maintenance cost aa raha hai."',
        },
        {
          type: 'text',
          markdown: `### When Local State Isn't Enough\n\nYou need external state management when you encounter:`,
          hinglish: 'Socho ek kamre mein AC ka remote hai  - sirf us kamre ke liye kaam karta hai, ye local state hai (useState). Ab socho poore building ka central AC system chahiye jahan lobby, office, conference room sab ka temperature ek jagah se control ho  - ye external state management hai.\n\nReact mein ye tab hota hai jab (1) authentication data  - NavBar mein user name dikhana hai, Settings mein profile edit, Dashboard mein permissions check, ye sab alag-alag branches mein hain, (2) complex form state jahan ek field ki value doosre field ke options decide karti hai, ya (3) real-time notifications jo kisi bhi page pe aa sakti hain.\n\nKey insight: har problem ka solution alag hai. Server data ke liye React Query best hai, theme/auth ke liye Context enough hai, complex UI state ke liye Zustand ya Redux. Ek hi tool se sab solve karna anti-pattern hai.',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '**Shared state**  - multiple unrelated components need the same data (e.g., auth user, theme, locale)',
            '**Deeply nested state**  - data has to travel through 4+ component layers',
            '**Complex update logic**  - state transitions involve multiple dependent values or business rules',
            '**Cross-cutting concerns**  - notifications, toasts, modal state that lives "outside" the component tree',
            '**Cache coordination**  - multiple components fetch and display the same server data',
          ],
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Interview answer: "I start with local state (useState/useReducer) and only reach for external state management when I see prop drilling through 4+ levels, or when multiple unrelated components need the same data."',
          hinglish: 'Interview mein ye answer gold hai kyunki ye dikhata hai ki tum thoughtful ho  - har cheez ke liye Redux nahi uthate. Bolo: "Mera approach bottom-up hai. Pehle useState se shuru karta hoon, agar logic complex ho toh useReducer, agar prop drilling 4+ levels ho jaye toh Context evaluate karta hoon, aur agar bahut complex shared state ho with async flows toh Zustand ya Redux Toolkit consider karta hoon."\n\nYe answer interviewer ko dikhata hai ki tumhe state management ka spectrum pata hai  - local se global tak  - aur tum pragmatic decision lete ho, dogmatic nahi. Bahut se candidates seedha "Redux use karta hoon" bolte hain jo red flag hai kyunki iska matlab hai unhone alternatives evaluate nahi kiye.',
        },
      ],
    },
    {
      id: 'ch5-s2',
      title: 'Context API Deep Dive',
      content: [
        {
          type: 'text',
          markdown: `React Context is built-in **dependency injection** for your component tree. It lets you "teleport" data to any descendant component without passing props through every level.\n\nContext is NOT a state management solution by itself  - it's a **transport mechanism**. You still need \`useState\` or \`useReducer\` to actually manage the state.`,
          hinglish: 'Context API ko aise samajh  - tere ghar mein WiFi router hai na? Koi bhi device connect ho sakta hai bina taar ke. Context bhi waisa hi hai  - Provider WiFi router hai, aur koi bhi nested component useContext se seedha data le sakta hai bina prop drilling ke.\n\nLekin ek CRITICAL cheez samajhna zaroori hai: Context khud state MANAGE nahi karta. Ye sirf ek TRANSPORT mechanism hai  - jaise pipe paani store nahi karta, sirf ek jagah se doosri jagah le jaata hai. State toh useState ya useReducer mein hoti hai, Context usse broadcast karta hai tree mein.\n\nTechnically React internally ek Provider tree maintain karta hai. Jab tum useContext(MyContext) likhte ho, React upar tree mein jaata hai aur nearest MyContext.Provider dhundhta hai  - agar nahi mila toh createContext mein jo default diya tha wo use hota hai. Ye lookup har render pe hoti hai, isliye ye lightweight hai.\n\nInterview mein bahut se log Context ko Redux ka replacement bolte hain  - ye GALAT hai. Context data DELIVER karta hai, Redux data MANAGE karta hai (actions, reducers, middleware). Dono alag problems solve karte hain.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Step 1: Create context with a default value\nconst ThemeContext = createContext<Theme>('light');\n\n// Step 2: Wrap your tree with a Provider\nfunction App() {\n  const [theme, setTheme] = useState<Theme>('light');\n  return (\n    <ThemeContext.Provider value={{ theme, setTheme }}>\n      <Layout />\n    </ThemeContext.Provider>\n  );\n}\n\n// Step 3: Consume anywhere in the tree\nfunction DeepNestedButton() {\n  const { theme, setTheme } = useContext(ThemeContext);\n  return (\n    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>\n      Current: {theme}\n    </button>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [2], annotation: 'createContext defines the "channel"  - the default is used when no Provider exists above' },
            { lines: [8, 9, 10], annotation: 'Provider wraps the tree and sets the actual value' },
            { lines: [16], annotation: 'useContext reads the nearest Provider\'s value  - no prop drilling!' },
            { lines: [18], annotation: 'Can both read and update  - the setter was included in the context value' },
          ],
        },
        {
          type: 'text',
          markdown: `### The Re-render Problem with Context\n\nHere's the critical interview point: **every consumer re-renders when the context value changes**. If you put too much in one context, you'll trigger unnecessary re-renders everywhere.`,
          hinglish: 'Ye Context ka sabse CRITICAL interview topic hai  - re-render behavior. Jab Provider ki value change hoti hai, React SAARE consumers ko re-render karta hai, chahe unhe us specific piece of data ki zaroorat ho ya na ho. Koi selector support nahi hai natively.\n\nExample se samajho: agar tumne ek AppContext mein user, theme, aur locale teeno rakhe, aur sirf locale change hua "en" se "hi", toh wo component bhi re-render hoga jo SIRF user.name dikha raha hai. Kyunki Context granular subscription support nahi karta  - it is all-or-nothing.\n\nYe wahi cheez hai jaise ek WhatsApp group mein 100 log hain aur koi ek message bheje toh sabko notification jaati hai  - chahe unhe us topic se koi matlab na ho. Isliye alag-alag groups (contexts) banana better hai.\n\nInterview mein agar interviewer puche "Context ke performance implications kya hain?", toh ye exactly wo answer hai  - no selector support, all consumers re-render on any value change. Agar fine-grained updates chahiye toh Zustand ya Jotai better options hain kyunki wo selector-based subscription support karte hain.',
        },
        {
          type: 'code-comparison',
          language: 'tsx',
          before: {
            code: `// ❌ One big context  - everything re-renders\nconst AppContext = createContext(null);\n\nfunction AppProvider({ children }) {\n  const [user, setUser] = useState(null);\n  const [theme, setTheme] = useState('light');\n  const [locale, setLocale] = useState('en');\n\n  return (\n    <AppContext.Provider value={{\n      user, setUser,\n      theme, setTheme,\n      locale, setLocale,\n    }}>\n      {children}\n    </AppContext.Provider>\n  );\n}`,
            label: 'Single context (bad)',
          },
          after: {
            code: `// ✅ Split contexts  - surgical re-renders\nconst UserContext = createContext(null);\nconst ThemeContext = createContext('light');\nconst LocaleContext = createContext('en');\n\nfunction AppProvider({ children }) {\n  return (\n    <UserProvider>\n      <ThemeProvider>\n        <LocaleProvider>\n          {children}\n        </LocaleProvider>\n      </ThemeProvider>\n    </UserProvider>\n  );\n}`,
            label: 'Split contexts (good)',
          },
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'Split your context by **update frequency**. User data changes rarely, theme changes occasionally, and something like a cursor position changes constantly. Different contexts = different re-render boundaries.',
          hinglish: 'Context splitting ka principle simple hai  - jo cheezein alag-alag frequency pe change hoti hain, unhe alag context mein rakho. Socho aise: user data login ke baad rarely change hota hai, theme toggle occasionally hota hai, aur cursor position har mousemove pe change hoti hai. Agar ye teeno ek context mein hain toh cursor move karne pe user-dependent components bhi re-render honge  - disaster!\n\nPractical rule: ek context mein wo values rakho jo SAATH mein change hoti hain aur SAATH mein use hoti hain. AuthContext mein user + login + logout rakho. ThemeContext mein theme + toggleTheme rakho. Locale alag. Cart alag.\n\nEk giant "AppContext" banana sabse common anti-pattern hai React apps mein. Interview mein ye point uthao toh interviewer samjhega ki tumne real apps mein ye problem face kiya hai.',
        },
        {
          type: 'text',
          markdown: `### The Custom Provider Pattern\n\nAlways wrap context in a custom hook and provider  - this gives you a clean API and catches misuse:`,
          hinglish: 'Ye pattern PRODUCTION code mein must-have hai aur interview mein dikhane se bahut accha impression padta hai. Idea simple hai: context ko directly expose mat karo, uske upar ek custom hook banao (jaise useAuth) aur ek Provider component (jaise AuthProvider).\n\nIska do fayda hai: (1) agar koi developer galti se Provider ke baahr useAuth call kare toh clear error milega "useAuth must be used within AuthProvider" instead of mysterious undefined errors, aur (2) consumers ko context ka internal structure jaanne ki zaroorat nahi  - wo bas useAuth() call karke user, login, logout le lete hain.\n\nYe Dependency Inversion principle hai  - consumers abstract interface pe depend karte hain, implementation details hidden rehti hain. Kal ko tum Context hataake Zustand lagao, consumer code change nahi hoga agar hook ka API same rahe.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// auth-context.tsx\ninterface AuthState {\n  user: User | null;\n  login: (credentials: Credentials) => Promise<void>;\n  logout: () => void;\n  isLoading: boolean;\n}\n\nconst AuthContext = createContext<AuthState | null>(null);\n\nexport function AuthProvider({ children }: { children: ReactNode }) {\n  const [user, setUser] = useState<User | null>(null);\n  const [isLoading, setIsLoading] = useState(true);\n\n  const login = async (creds: Credentials) => {\n    setIsLoading(true);\n    const user = await authApi.login(creds);\n    setUser(user);\n    setIsLoading(false);\n  };\n\n  const logout = () => {\n    authApi.logout();\n    setUser(null);\n  };\n\n  return (\n    <AuthContext.Provider value={{ user, login, logout, isLoading }}>\n      {children}\n    </AuthContext.Provider>\n  );\n}\n\nexport function useAuth() {\n  const context = useContext(AuthContext);\n  if (!context) {\n    throw new Error('useAuth must be used within an AuthProvider');\n  }\n  return context;\n}`,
          animated: true,
          steps: [
            { lines: [2, 3, 4, 5, 6, 7], annotation: 'Type-safe interface defines exactly what the context provides' },
            { lines: [9], annotation: 'Default is null  - we\'ll enforce the Provider with the custom hook' },
            { lines: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20], annotation: 'Provider encapsulates all auth logic  - consumers just call login/logout' },
            { lines: [34, 35, 36, 37, 38, 39], annotation: 'Custom hook throws a clear error if used outside the Provider' },
          ],
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Context = transport mechanism, not state manager. Split by update frequency. Always use custom hooks with null-check guards. This pattern is gold for interviews.',
          hinglish: 'Context ke baare mein 4 golden rules yaad rakho jo interview mein kaam aayenge: (1) Context = transport mechanism, state manager nahi  - useState/useReducer ke saath use karo, (2) Update frequency ke hisaab se split karo  - theme alag, auth alag, locale alag, (3) Hamesha custom hook mein wrap karo with null-check guard  - clean API + developer-friendly errors, (4) Agar bahut frequently changing data hai (jaise cursor position, animation frames) toh Context avoid karo  - Zustand ya useRef better hai.\n\nInterview mein agar coding round mein Context implement karna pade, toh ye pattern dikhao  - createContext + Provider component + custom hook with null check. Ye production-grade pattern hai aur interviewer turant samjhega ki tumne real apps banaye hain.',
        },
      ],
    },
    {
      id: 'ch5-s3',
      title: 'Redux Concepts',
      content: [
        {
          type: 'text',
          markdown: `Redux is a **predictable state container** based on three principles:\n\n1. **Single source of truth**  - one store holds the entire app state\n2. **State is read-only**  - the only way to change state is dispatching an action\n3. **Pure reducers**  - state changes are made by pure functions\n\nThink of it like a strict event log: every change is an action, and the reducer is a pure function that computes the next state.`,
          hinglish: 'Redux ko aise samajh  - socho ek bank hai. Tumhara paisa (state) vault (store) mein hai. Tum directly vault mein jaake paisa nahi le sakte. Tumhe ek form bharna padta hai (action dispatch karna)  - "mujhe 5000 withdraw karne hain". Phir bank ka clerk (reducer) tumhara form dekhta hai, current balance check karta hai, aur naya balance calculate karta hai. Sab kuch documented hai, koi shortcut nahi.\n\nTechnically Redux teen principles pe chalta hai: (1) Single Source of Truth  - poore app ka state ek hi store object mein hai, (2) State is Read-Only  - directly state mutate nahi kar sakte, action dispatch karke hi change hoga, (3) Pure Reducers  - reducer function mein koi side effect nahi hoga, sirf (oldState, action) => newState.\n\nYe predictability Redux ki superpower hai. Kyunki sab changes actions ke through hote hain, tum time-travel debugging kar sakte ho (Redux DevTools mein), har state change ka log dekh sakte ho, aur bugs reproduce karna easy ho jaata hai. Large teams mein ye bahut valuable hai kyunki koi bhi developer dekh sakta hai ki state kaise change hua.\n\nInterview mein ye samajhna zaroori hai  - Redux ka "boilerplate" actually intentional hai. Wo forced structure hai jo large apps mein discipline laata hai. Lekin chote apps mein overkill hai, isliye alternatives exist karte hain.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Core Redux flow: Action → Dispatch → Reducer → New State → UI Update\n\n// 1. Define action types\ntype TodoAction =\n  | { type: 'todo/added'; payload: string }\n  | { type: 'todo/toggled'; payload: number }\n  | { type: 'todo/removed'; payload: number };\n\n// 2. Reducer  - pure function, no side effects\nfunction todosReducer(state: Todo[] = [], action: TodoAction): Todo[] {\n  switch (action.type) {\n    case 'todo/added':\n      return [...state, { id: Date.now(), text: action.payload, done: false }];\n    case 'todo/toggled':\n      return state.map(t =>\n        t.id === action.payload ? { ...t, done: !t.done } : t\n      );\n    case 'todo/removed':\n      return state.filter(t => t.id !== action.payload);\n    default:\n      return state;\n  }\n}\n\n// 3. Dispatch actions to trigger state changes\ndispatch({ type: 'todo/added', payload: 'Learn Redux' });\ndispatch({ type: 'todo/toggled', payload: 1 });`,
          animated: true,
          steps: [
            { lines: [4, 5, 6, 7], annotation: 'Actions are plain objects describing WHAT happened' },
            { lines: [10, 11, 12, 13], annotation: 'Reducer is a pure function: (state, action) => newState' },
            { lines: [13], annotation: 'Always return new references  - never mutate state directly' },
            { lines: [26, 27], annotation: 'dispatch() is the only way to trigger state changes' },
          ],
        },
        {
          type: 'text',
          markdown: `### Redux Toolkit (RTK)  - The Modern Way\n\nNobody writes vanilla Redux anymore. **Redux Toolkit** is the official, recommended way to write Redux. It eliminates the boilerplate:`,
          hinglish: 'Vanilla Redux mein itna boilerplate tha ki log Redux se hi nafrat karne lage the  - action types ke constants, action creators, switch-case reducers, immutable updates manually likhna. Redux team ne khud realize kiya ki ye bahut zyada hai, toh unhone Redux Toolkit (RTK) banaya jo ab OFFICIAL recommended way hai.\n\nRTK ka magic createSlice hai  - ek function mein tum name do, initial state do, aur reducers likho. Wo automatically action types generate karta hai (like "todos/added"), action creator functions banata hai, aur Immer library use karke tumhe "mutating" syntax likhne deta hai jo internally immutable update produce karta hai.\n\nExample: vanilla Redux mein `return [...state, newItem]` likhna padta tha, RTK mein sirf `state.push(newItem)` likho  - Immer internally ye `[...state, newItem]` mein convert kar deta hai. Ye SIRF createSlice ke andar safe hai, bahar normal JavaScript mein mutation galat hai.\n\nInterview mein agar Redux puche toh HAMESHA RTK ke baare mein baat karo. Agar vanilla Redux likho toh interviewer sochega tum outdated practices follow karte ho.',
        },
        {
          type: 'code-comparison',
          language: 'tsx',
          before: {
            code: `// Vanilla Redux  - tons of boilerplate\nconst ADD_TODO = 'ADD_TODO';\nconst TOGGLE_TODO = 'TOGGLE_TODO';\n\nfunction addTodo(text) {\n  return { type: ADD_TODO, payload: text };\n}\n\nfunction todosReducer(state = [], action) {\n  switch (action.type) {\n    case ADD_TODO:\n      return [...state, {\n        id: Date.now(),\n        text: action.payload,\n        done: false\n      }];\n    default:\n      return state;\n  }\n}`,
            label: 'Vanilla Redux (old)',
          },
          after: {
            code: `// Redux Toolkit  - clean and concise\nimport { createSlice } from '@reduxjs/toolkit';\n\nconst todosSlice = createSlice({\n  name: 'todos',\n  initialState: [] as Todo[],\n  reducers: {\n    added(state, action: PayloadAction<string>) {\n      // RTK uses Immer  - "mutations" are safe!\n      state.push({\n        id: Date.now(),\n        text: action.payload,\n        done: false,\n      });\n    },\n    toggled(state, action: PayloadAction<number>) {\n      const todo = state.find(t => t.id === action.payload);\n      if (todo) todo.done = !todo.done;\n    },\n  },\n});\n\nexport const { added, toggled } = todosSlice.actions;`,
            label: 'Redux Toolkit (modern)',
          },
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'RTK uses Immer under the hood, so you can write "mutating" code in reducers  - it produces immutable updates behind the scenes. This is safe ONLY inside createSlice reducers.',
          hinglish: 'Immer ko aise samajh  - tum ek notebook ki photocopy lete ho (draft state), photocopy pe changes karte ho (mutations likhte ho), aur phir Immer original notebook se compare karke ek nayi clean notebook banata hai sirf changes ke saath (immutable update). Tum directly original pe likh nahi rahe, lekin FEEL aisa hota hai.\n\nYe isliye important hai kyunki React re-rendering ke liye reference equality check karta hai  - agar same object reference hai toh React sochta hai kuch change nahi hua. Immer guarantee karta hai ki hamesha naya reference milega jab kuch change ho.\n\nCRITICAL WARNING: ye Immer magic SIRF createSlice ke reducers ke andar kaam karta hai. Agar tum bahar normal code mein state.push() karoge toh actual mutation hogi aur bugs aayenge. Interview mein ye point mention karo toh bonus marks milenge.',
        },
        {
          type: 'text',
          markdown: `### Middleware & Async Logic\n\nRedux reducers must be pure  - no API calls, no side effects. **Middleware** intercepts dispatched actions to handle async work:`,
          hinglish: 'Ye concept bahut important hai  - reducers PURE functions hain, matlab same input pe hamesha same output, koi API call nahi, koi random nahi, koi Date.now() nahi (ideally). Toh API calls kahan karein? Middleware mein!\n\nMiddleware ko aise samajho  - jaise airport mein security check hai. Tumhara action (passenger) dispatch hota hai, lekin reducer (flight) tak pahunchne se pehle middleware (security) intercept karta hai. Wo async kaam kar sakta hai  - API call karo, response aaye, phir actual action dispatch karo reducer ko.\n\ncreateAsyncThunk RTK ka built-in tool hai jo ye pattern automate karta hai. Tum ek async function do, aur wo automatically 3 actions generate karta hai: pending (loading shuru), fulfilled (data aa gaya), rejected (error aa gayi). Tumhare reducer mein bas extraReducers mein ye teen cases handle karo.\n\nInterview mein ye flow clearly explain karo: Component dispatch karta hai thunk → thunk API call karta hai → pending action fire hota hai → API response aata hai → fulfilled/rejected action fire hota hai → reducer state update karta hai → component re-render hota hai. Ye poora cycle samajhna Redux mastery dikhata hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// RTK's createAsyncThunk handles loading/success/error states\nimport { createAsyncThunk, createSlice } from '@reduxjs/toolkit';\n\nconst fetchTodos = createAsyncThunk(\n  'todos/fetch',\n  async () => {\n    const response = await fetch('/api/todos');\n    return response.json();\n  }\n);\n\nconst todosSlice = createSlice({\n  name: 'todos',\n  initialState: { items: [], status: 'idle', error: null },\n  reducers: {},\n  extraReducers: (builder) => {\n    builder\n      .addCase(fetchTodos.pending, (state) => {\n        state.status = 'loading';\n      })\n      .addCase(fetchTodos.fulfilled, (state, action) => {\n        state.status = 'succeeded';\n        state.items = action.payload;\n      })\n      .addCase(fetchTodos.rejected, (state, action) => {\n        state.status = 'failed';\n        state.error = action.error.message ?? null;\n      });\n  },\n});`,
          animated: true,
          steps: [
            { lines: [4, 5, 6, 7, 8, 9, 10], annotation: 'createAsyncThunk wraps an async function and dispatches lifecycle actions' },
            { lines: [18, 19], annotation: 'pending  - fires immediately when the thunk is dispatched' },
            { lines: [21, 22, 23], annotation: 'fulfilled  - fires when the promise resolves' },
            { lines: [25, 26, 27], annotation: 'rejected  - fires if the promise rejects' },
          ],
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Interview tip: "Redux gives you predictable state changes through a strict action → reducer → state flow. Redux Toolkit eliminates the boilerplate while keeping the same mental model."',
          hinglish: 'Interview mein Redux ke baare mein baat karte waqt ye framework use karo: "Redux ka core value proposition predictability hai  - har state change ek action ke through hota hai, reducer pure function hai, toh debugging aur testing easy ho jaata hai. Redux Toolkit same mental model rakhta hai lekin boilerplate eliminate karta hai  - createSlice se actions auto-generate hote hain, Immer se immutable updates easy hoti hain, aur createAsyncThunk se async flows clean hote hain."\n\nBonus points ke liye ye add karo: "Lekin main Redux tab hi recommend karta hoon jab app mein complex client-side state ho with multiple interrelated reducers, ya team already Redux use kar rahi ho. Choti apps ke liye Zustand ya sirf Context enough hai  - over-engineering se bachna chahiye."',
        },
      ],
    },
    {
      id: 'ch5-s4',
      title: 'Modern Alternatives',
      content: [
        {
          type: 'text',
          markdown: `Redux is powerful but heavy. The React ecosystem has evolved toward **lighter, more ergonomic** state management libraries. Understanding the landscape shows interviewers you think critically about tool choices.`,
          hinglish: 'React ecosystem mein state management ka landscape bahut evolve hua hai. Redux 2015 mein aaya tha jab React mein Context API bhi nahi tha  - tab wo only option tha. Ab 2024-25 mein bahut sare lighter alternatives hain jo specific problems ko better solve karte hain.\n\nSocho aise  - Redux ek Swiss Army knife hai, bahut powerful lekin heavy. Zustand ek sharp chhuri hai  - lightweight, fast, kaam ho jaata hai. Jotai ek set of precision tools hai  - har atom ek tool hai, compose karke kuch bhi bana sakte ho.\n\nInterview mein ye landscape knowledge dikhana BAHUT important hai. Agar sirf Redux jaante ho toh lagta hai 2018 mein atke ho. Agar Zustand, Jotai, React Query sab ke trade-offs samjha sako toh interviewer samjhega ki tum modern React ecosystem mein updated ho aur informed decisions le sakte ho.\n\nKey insight: koi library "best" nahi hai  - sab ke use cases alag hain. Ye understanding hi senior engineer aur junior mein fark hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Zustand  - minimal store-based state management\nimport { create } from 'zustand';\n\ninterface BearStore {\n  bears: number;\n  increase: () => void;\n  reset: () => void;\n}\n\nconst useBearStore = create<BearStore>((set) => ({\n  bears: 0,\n  increase: () => set((state) => ({ bears: state.bears + 1 })),\n  reset: () => set({ bears: 0 }),\n}));\n\n// Usage  - just call the hook!\nfunction BearCounter() {\n  const bears = useBearStore((state) => state.bears);\n  const increase = useBearStore((state) => state.increase);\n  return <button onClick={increase}>Bears: {bears}</button>;\n}`,
          animated: true,
          steps: [
            { lines: [10, 11, 12, 13, 14], annotation: 'create() defines the store  - state and actions in one place' },
            { lines: [18], annotation: 'Selector function  - component only re-renders when bears changes' },
            { lines: [19, 20], annotation: 'No Provider needed! Works outside React too' },
          ],
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Jotai  - atomic state (bottom-up approach)\nimport { atom, useAtom } from 'jotai';\n\n// Define atoms  - smallest units of state\nconst countAtom = atom(0);\nconst doubledAtom = atom((get) => get(countAtom) * 2); // derived atom\n\nfunction Counter() {\n  const [count, setCount] = useAtom(countAtom);\n  const [doubled] = useAtom(doubledAtom); // auto-updates!\n  return (\n    <div>\n      <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>\n      <p>Doubled: {doubled}</p>\n    </div>\n  );\n}`,
          caption: 'Jotai atoms are like useState that can be shared and composed',
        },
        {
          type: 'text',
          markdown: `### Store-Based vs Atomic: Two Mental Models`,
          hinglish: 'Do fundamental mental models hain state management ke  - ye samajhna interview mein game-changer hai.\n\nStore-based (Redux, Zustand): Socho ek bada warehouse hai jismein sab saamaan rakha hai. Tum selector lagaake sirf wo item lete ho jo chahiye. Top-down approach hai  - pehle poora store design karo, phir components connect karo. Complex interrelated state ke liye best hai jahan ek action se multiple state pieces change hote hain.\n\nAtomic (Jotai, Recoil): Socho har cheez independently apni jagah rakhi hai  - ek atom ek independent piece of state hai. Components sirf un atoms ko subscribe karte hain jo chahiye. Bottom-up approach hai  - chhote atoms banao, derived atoms se compose karo. Independent pieces of state ke liye best hai jahan granular re-renders chahiye.\n\nPractical example: E-commerce app mein cart state (items, quantities, totals sab connected) ke liye store-based better hai. Lekin agar tumhare page pe 20 independent filters hain jo alag-alag components control karte hain, toh atomic approach better hai kyunki ek filter change se sirf uska component re-render hoga.',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '**Store-based** (Redux, Zustand): One centralized object holds state. Components select slices. Top-down. Good for complex, interrelated state.',
            '**Atomic** (Jotai, Recoil): State is split into independent atoms. Components subscribe to specific atoms. Bottom-up. Good for independent pieces of state that compose together.',
            '**Zustand**  - Tiny API, no Provider, works outside React. Perfect for medium apps that outgrow Context.',
            '**Jotai**  - Primitive atoms like useState, but global. Derived atoms auto-compute. Great for fine-grained reactivity.',
            '**Recoil**  - Facebook\'s atomic library. Powerful async selectors but heavier than Jotai. Less actively maintained.',
          ],
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Interview answer: "I choose based on complexity. Local state for component concerns, Context for low-frequency shared state (theme/auth), Zustand for medium complexity, Redux Toolkit for large apps with complex async flows and team conventions."',
          hinglish: 'Ye interview ka sabse powerful answer hai state management ke baare mein  - ek clear decision framework dikhao: "Component-specific UI state ke liye useState/useReducer, low-frequency shared state jaise theme aur auth ke liye Context, medium complexity apps jahan selectors chahiye ke liye Zustand (kyunki no Provider needed aur API tiny hai), aur large team apps with complex async flows ke liye Redux Toolkit."\n\nAur ye add karo: "Main hamesha simplest solution se shuru karta hoon aur complexity tab hi add karta hoon jab zaroorat ho. Premature abstraction se bachta hoon." Ye line interviewer ko dikhati hai ki tum practical ho, hype-driven nahi.\n\nBonus: agar interviewer Recoil ke baare mein puche toh bolo ki Recoil Facebook ne banaya tha lekin maintenance slow ho gayi hai aur community largely Jotai ki taraf shift ho gayi hai kyunki wo lighter hai aur actively maintained hai.',
        },
      ],
    },
    {
      id: 'ch5-s5',
      title: 'Server State vs Client State',
      content: [
        {
          type: 'text',
          markdown: `One of the biggest mindset shifts in modern React: **server state and client state are fundamentally different things** and should be managed differently.\n\n**Client state**  - owned by the app: UI state, form inputs, toggles, selections\n**Server state**  - owned by the server: user data, posts, products, API responses\n\nServer state has unique challenges: caching, background refetching, stale data, optimistic updates, pagination. Libraries like **TanStack Query (React Query)** handle all of this.`,
          hinglish: 'Ye MINDSET SHIFT modern React ka sabse important concept hai. Pehle sab log user data, posts, products  - sab Redux mein store karte the. Lekin sochke dekho  - ye data tumhara nahi hai, ye SERVER ka hai. Tum sirf ek cached copy dekh rahe ho. Aur cached data ke saath bahut problems aate hain  - kab stale hua? Background mein refetch karna hai? Agar do components same data fetch karein toh duplicate request jaayegi?\n\nClient state (modal open/close, form input, selected tab) tumhare app ki APNI hai  - ye kahi aur exist nahi karti. Server state (user profile, product list, notifications) server pe hai  - tumhare paas sirf ek snapshot hai jo kisi bhi waqt outdated ho sakta hai.\n\nReact Query (ab TanStack Query) ye SAARI server state problems solve karta hai out of the box  - automatic caching with configurable stale time, background refetching jab window focus ho, request deduplication (2 components same data maangein toh ek hi request jaayegi), retry on failure, aur pagination/infinite scroll support.\n\nInterview mein ye distinction explain karna bahut impressive hai kyunki 80% candidates server state aur client state ko alag treat hi nahi karte. Bolo: "Main server state ke liye React Query use karta hoon aur client state ke liye useState/Zustand  - dono ke concerns fundamentally alag hain."',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Without React Query  - manual loading/error/data state\nfunction UserProfile({ userId }) {\n  const [user, setUser] = useState(null);\n  const [isLoading, setIsLoading] = useState(true);\n  const [error, setError] = useState(null);\n\n  useEffect(() => {\n    setIsLoading(true);\n    fetch(\`/api/users/\${userId}\`)\n      .then(res => res.json())\n      .then(data => { setUser(data); setIsLoading(false); })\n      .catch(err => { setError(err); setIsLoading(false); });\n  }, [userId]);\n\n  if (isLoading) return <Spinner />;\n  if (error) return <Error message={error.message} />;\n  return <div>{user.name}</div>;\n}`,
          caption: 'Manual approach: 3 state variables for every API call',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// With TanStack Query  - declarative server state\nimport { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';\n\nfunction UserProfile({ userId }) {\n  const { data: user, isLoading, error } = useQuery({\n    queryKey: ['user', userId],\n    queryFn: () => fetch(\`/api/users/\${userId}\`).then(r => r.json()),\n    staleTime: 5 * 60 * 1000, // data is fresh for 5 minutes\n  });\n\n  if (isLoading) return <Spinner />;\n  if (error) return <Error message={error.message} />;\n  return <div>{user.name}</div>;\n}\n\n// Mutations with optimistic updates\nfunction UpdateUser({ userId }) {\n  const queryClient = useQueryClient();\n  const mutation = useMutation({\n    mutationFn: (newData) => fetch(\`/api/users/\${userId}\`, {\n      method: 'PATCH',\n      body: JSON.stringify(newData),\n    }),\n    onSuccess: () => {\n      queryClient.invalidateQueries({ queryKey: ['user', userId] });\n    },\n  });\n\n  return <button onClick={() => mutation.mutate({ name: 'New Name' })}>Update</button>;\n}`,
          animated: true,
          steps: [
            { lines: [5, 6, 7, 8, 9], annotation: 'useQuery handles loading, caching, refetching, and error states automatically' },
            { lines: [6], annotation: 'queryKey uniquely identifies this data  - used for caching and invalidation' },
            { lines: [8], annotation: 'staleTime controls when cached data is considered outdated' },
            { lines: [24, 25], annotation: 'After mutation succeeds, invalidate the cache to trigger a refetch' },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'React Query gives you: automatic caching, background refetching, request deduplication, optimistic updates, pagination, infinite scroll, and offline support  - all out of the box.',
          hinglish: 'React Query ko aise samajho  - tum Zomato se khana order karte ho. Zomato cache karta hai tumhare favourite restaurants, background mein menu update karta rehta hai, agar tum aur tumhara roommate same restaurant kholen toh ek hi request jaati hai (deduplication), aur agar order fail ho toh automatically retry karta hai. Ye sab manually implement karna months ka kaam hai  - React Query ye sab ek useQuery hook mein de deta hai.\n\nSpecifically: staleTime batata hai kitni der tak cached data fresh maana jaaye (default 0  - hamesha stale), gcTime (garbage collection time, pehle cacheTime tha) batata hai inactive cache kab delete ho, aur refetchOnWindowFocus default on hai toh jab user tab pe wapas aaye toh latest data milta hai.\n\nPro tip: React Query ke DevTools install karo (ReactQueryDevtools component)  - ye visually dikhata hai kaun si queries active hain, kaunsi stale hain, cache mein kya hai. Debugging mein lifesaver hai.',
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Interview insight: "Once I adopted React Query for server state, I removed 80% of my Redux code. Most of what I was storing in Redux was actually cached server data."',
          hinglish: 'Ye interview mein KILLER answer hai jo experienced developer ki pehchaan hai. Bolo: "Jab humne React Query adopt kiya, humne realize kiya ki humara 80% Redux code actually server state cache tha  - loading states, error states, normalized data. React Query ne ye sab replace kar diya aur Redux mein sirf genuine client state reh gayi  - jaise selected filters, UI toggles, form drafts."\n\nYe answer do cheezein dikhata hai: (1) tum server state vs client state ka fark samajhte ho, aur (2) tumhe pata hai ki sahi tool sahi kaam ke liye use karna chahiye. Bahut se teams Redux mein sab kuch daalti hain kyunki unhone ye distinction kabhi socha hi nahi  - tum ye sochte ho, ye senior thinking hai.\n\nBonus: mention karo ki React Query ka queryKey system bahut powerful hai  - related queries ko invalidate karna easy hai. Jaise user update ke baad `invalidateQueries(["user"])` call karo toh user se related saari queries refetch ho jaayengi.',
        },
      ],
    },
    {
      id: 'ch5-s6',
      title: 'Decision Framework',
      content: [
        {
          type: 'text',
          markdown: `Choosing the right state management is one of the most impactful architecture decisions in a React app. Here's a practical framework:`,
          hinglish: 'Ye section interview prep ka CROWN JEWEL hai  - ek clear decision framework jo dikhata hai ki tum state management ke baare mein deeply sochte ho, sirf blindly ek library nahi uthate.\n\nSocho aise  - doctor ke paas jaate ho toh wo har bimari ke liye same dawai nahi deta. Pehle diagnose karta hai, phir sahi treatment choose karta hai. State management bhi waisa hi hai  - pehle samjho ki ye kis TYPE ka state hai (server? client? URL? form?), phir sahi tool choose karo.\n\nYe framework interview mein whiteboard pe draw karo ya verbally explain karo  - interviewer LOVE karte hain structured thinking. Ye dikhata hai ki tum architecture decisions informed basis pe lete ho, FOMO ya hype se nahi.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Is it server data?** → Use TanStack Query (React Query) or SWR. Full stop.',
            '**Is it used by only one component?** → useState or useReducer. Keep it local.',
            '**Is it shared by a parent and a few children?** → Lift state up + props. Simple and explicit.',
            '**Is it shared across many components but changes rarely?** → React Context (theme, auth, locale).',
            '**Is it complex client state shared across many components?** → Zustand (simple) or Redux Toolkit (complex, team convention).',
            '**Is it form state?** → React Hook Form or Formik. Don\'t put form state in global stores.',
            '**Is it URL state?** → Use the router (search params, path params). The URL is state too!',
          ],
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Real-world app: multiple state strategies coexisting\nfunction App() {\n  return (\n    // Server state  - TanStack Query\n    <QueryClientProvider client={queryClient}>\n      {/* Auth state  - Context (changes rarely) */}\n      <AuthProvider>\n        {/* Theme state  - Context (changes rarely) */}\n        <ThemeProvider>\n          {/* Complex UI state  - Zustand (no provider needed) */}\n          <Router>\n            <Routes>\n              <Route path="/dashboard" element={<Dashboard />} />\n              {/* URL state  - router params */}\n              <Route path="/users/:id" element={<UserProfile />} />\n            </Routes>\n          </Router>\n        </ThemeProvider>\n      </AuthProvider>\n    </QueryClientProvider>\n  );\n}\n\n// Inside Dashboard:\n// - useQuery() for server data\n// - useAuth() for user context\n// - useDashboardStore() for complex filter/sort UI state\n// - useState() for local modal open/close\n// - useSearchParams() for URL-driven filters`,
          animated: true,
          steps: [
            { lines: [5], annotation: 'TanStack Query wraps everything  - handles all server data' },
            { lines: [7, 9], annotation: 'Context for low-frequency global state' },
            { lines: [11, 15], annotation: 'Router handles URL-based state' },
            { lines: [24, 25, 26, 27, 28], annotation: 'A single component might use 4+ different state strategies  - that\'s normal!' },
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          text: 'Red flag in interviews: "We put everything in Redux." Good engineers use the right tool for each type of state. Over-centralizing state is as bad as having no strategy.',
          hinglish: 'Ye interviewer ke liye BIGGEST RED FLAG hai  - "we put everything in Redux" ya "we use Context for everything". Ye dikhata hai ki developer ne state ke types ke baare mein nahi socha.\n\nSocho aise: kya tum apna khana, kapde, aur gaadi sab ek almari mein rakhoge? Nahi na  - har cheez ki apni jagah hoti hai. Same state ke saath  - server data ka concern caching aur freshness hai (React Query), auth/theme ka concern global availability hai (Context), complex UI state ka concern predictable updates hai (Redux/Zustand), form state ka concern validation aur touched/dirty tracking hai (React Hook Form), aur URL state ka concern shareability aur browser history hai (Router).\n\nInterview mein ye nuanced answer do: "Humari app mein 5 alag state strategies coexist karti hain  - TanStack Query for server data, Context for auth/theme, Zustand for complex dashboard filters, React Hook Form for forms, aur URL search params for shareable filters. Har ek apne type ke state ke liye optimized hai."',
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'There is no single "best" state management solution. The best architecture uses multiple strategies, each suited to the type of state it manages. Show interviewers you can articulate WHY you choose each tool.',
          hinglish: 'Final takeaway yaad rakho: state management mein "best" library nahi hoti, "best fit" hota hai. Ek experienced developer ki pehchaan ye hai ki wo situation dekh ke tool choose karta hai, marketing ya Twitter hype se nahi.\n\nInterview mein 3 levels pe answer de sakte ho: Level 1 (junior): "Main Redux use karta hoon". Level 2 (mid): "Main Context ya Redux situation ke hisaab se use karta hoon". Level 3 (senior): "Main state ko categorize karta hoon  - server state, client state, URL state, form state  - aur har category ke liye best-suited tool use karta hoon. React Query for server data, Context for low-frequency globals, Zustand for complex client state, router for URL state."\n\nLevel 3 answer do. Ye dikhata hai architectural thinking, trade-off analysis, aur real-world experience. Interviewer EXACTLY yahi sunna chahta hai.',
        },
      ],
    },
  ],
}
