import type { Chapter } from '../types'

export const chapter6: Chapter = {
  id: 'ch6',
  number: 6,
  title: 'Performance Optimization',
  subtitle: 'Memoization, Splitting & Profiling',
  estimatedMinutes: 8,
  icon: '⚡',
  sections: [
    {
      id: 'ch6-s1',
      title: 'React.memo',
      content: [
        {
          type: 'text',
          markdown: `By default, when a parent re-renders, **all of its children re-render too**  - even if their props haven't changed. \`React.memo\` is a higher-order component that tells React: "Skip re-rendering this component if its props are the same."\n\nIt performs a **shallow comparison** of props. If all prop values are the same by reference (===), the component skips rendering.`,
          hinglish: 'React ka default behavior samajh lo pehle  - jab koi parent component re-render hota hai, React uske SAARE children ko bhi re-render karta hai, chahe unke props mein koi change hua ho ya nahi. Ye "wasteful" lagta hai lekin React ka reasoning ye hai ki re-render karna cheap hai (sirf virtual DOM mein) aur har baar props compare karna bhi ek cost hai.\n\nReact.memo ek higher-order component hai jo ek layer add karta hai  - har render se pehle ye SHALLOW COMPARISON karta hai purane props aur naye props ka. Agar sab same hain (=== check, reference equality), toh component ka render SKIP ho jaata hai.\n\nShallow comparison matlab kya? Primitive values (string, number, boolean) ke liye value compare hoti hai. Lekin objects aur arrays ke liye REFERENCE compare hota hai  - { color: "red" } === { color: "red" } FALSE hoga kyunki dono alag objects hain memory mein. Yahi wajah hai ki React.memo akele kaam nahi karta  - tumhe useMemo aur useCallback bhi chahiye stable references dene ke liye.\n\nInterview mein ye samajhna critical hai  - React.memo sirf tab kaam karta hai jab props ki references stable hon. Agar parent har render pe naya object ya function bana raha hai toh memo ka koi fayda nahi.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `import { memo, useState } from 'react';\n\n// Without memo  - re-renders every time Parent renders\nfunction ExpensiveList({ items }: { items: Item[] }) {\n  console.log('ExpensiveList rendered!'); // fires on EVERY parent render\n  return (\n    <ul>\n      {items.map(item => (\n        <li key={item.id}>{item.name}</li>\n      ))}\n    </ul>\n  );\n}\n\n// With memo  - only re-renders when items actually changes\nconst MemoizedList = memo(function ExpensiveList({ items }: { items: Item[] }) {\n  console.log('MemoizedList rendered!'); // only fires when items changes\n  return (\n    <ul>\n      {items.map(item => (\n        <li key={item.id}>{item.name}</li>\n      ))}\n    </ul>\n  );\n});`,
          animated: true,
          steps: [
            { lines: [4, 5], annotation: 'Without memo: renders every time the parent renders, even if items is unchanged' },
            { lines: [16, 17], annotation: 'With memo: React shallow-compares props and skips render if unchanged' },
          ],
        },
        {
          type: 'text',
          markdown: `### Custom Comparator\n\nFor complex props where shallow comparison isn't sufficient, you can provide a custom comparison function:`,
          hinglish: 'Kabhi kabhi shallow comparison tumhare use case ke liye enough nahi hota. Example: tumhara component ek onSelect callback leta hai jo parent mein har render pe naya banta hai (kyunki useCallback nahi lagaya), lekin tumhe pata hai ki callback ka behavior same hai. Tab custom comparator use karte ho.\n\nCustom comparator ek function hai jo (prevProps, nextProps) leta hai aur boolean return karta hai  - TRUE matlab "skip re-render" (props same hain), FALSE matlab "re-render karo" (props change hue). Dhyan do  - ye React.memo ka ULTA hai shouldComponentUpdate se  - true = SKIP, false = RENDER.\n\nLekin WARNING: custom comparator mein bugs laana bahut easy hai. Agar tum galti se koi prop compare karna bhool gaye, toh component stale data dikhayega aur debug karna mushkil hoga. Isliye pehle try karo ki parent se stable references aayein (useMemo/useCallback), aur custom comparator last resort ho.\n\nInterview mein agar ye question aaye toh bolo: "Main prefer karta hoon ki props ki references stable hon instead of custom comparator, kyunki comparator mein bugs subtle hote hain aur hard to debug."',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Custom comparator  - return true to SKIP re-render\nconst UserCard = memo(\n  function UserCard({ user, onSelect }: Props) {\n    return (\n      <div onClick={() => onSelect(user.id)}>\n        <h2>{user.name}</h2>\n        <p>{user.email}</p>\n      </div>\n    );\n  },\n  (prevProps, nextProps) => {\n    // Only re-render if user data changed\n    // Ignore onSelect reference changes\n    return prevProps.user.id === nextProps.user.id\n        && prevProps.user.name === nextProps.user.name\n        && prevProps.user.email === nextProps.user.email;\n  }\n);`,
          highlights: [11, 14, 15, 16],
          caption: 'Custom comparator: return true = skip render, false = re-render',
        },
        {
          type: 'callout',
          variant: 'warning',
          text: 'Don\'t memo everything! React.memo has a cost  - it must compare props on every render. Only use it when: (1) the component renders often with the same props, (2) the component is expensive to render, or (3) you\'ve measured a performance problem.',
          hinglish: 'Ye bahut common mistake hai  - junior devs sochte hain "memo sab pe lagao, performance automatically better hogi". GALAT! React.memo ka khud ek cost hai  - har render pe purane aur naye props ka comparison hota hai. Agar component already fast hai ya props hamesha change hote hain, toh memo sirf overhead add kar raha hai bina kisi benefit ke.\n\nSocho aise: security check lagana (memo) tab useful hai jab bahut log aate hain (frequent re-renders) aur mostly same log hain (same props). Lekin agar har baar naye log aa rahe hain (props hamesha change hote hain) toh security check sirf line lamba kar raha hai bina kisi ko rokke.\n\nRule of thumb: pehle bina memo ke profile karo React DevTools se. Agar koi component unnecessarily re-render ho raha hai aur wo expensive hai (list items, charts, heavy computations), TABHI memo lagao. Premature optimization is the root of all evil  - ye Donald Knuth ne kaha tha aur React mein bhi apply hota hai.',
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Interview rule of thumb: React.memo is most valuable for list item components rendered many times, expensive computations/visualizations, and components that re-render frequently due to parent state changes they don\'t care about.',
          hinglish: 'Interview mein React.memo ke baare mein ye structured answer do: "Main React.memo teen scenarios mein use karta hoon: (1) List item components  - jaise 100 TodoItems mein se sirf 1 change hua toh baaki 99 ka render skip ho jaaye, (2) Expensive visualization components  - jaise charts ya maps jo render hone mein time lete hain, (3) Components jo parent ke unrelated state changes ki wajah se re-render ho rahe hain  - jaise search input type karte waqt sidebar re-render ho raha hai."\n\nAur ye add karo: "Lekin memo lagane se pehle main ensure karta hoon ki props stable hain  - objects ko useMemo se aur functions ko useCallback se wrap karta hoon. Bina stable references ke memo kaam nahi karega." Ye answer dikhata hai ki tum sirf API nahi jaante, tum underlying mechanism samajhte ho  - reference equality, shallow comparison, aur kab ye tool effective hai.',
        },
      ],
    },
    {
      id: 'ch6-s2',
      title: 'Code Splitting',
      content: [
        {
          type: 'text',
          markdown: `By default, your entire React app is bundled into **one big JavaScript file**. Users download ALL the code upfront  - even for pages they never visit. **Code splitting** breaks your bundle into smaller chunks that load on demand.\n\nThis is one of the highest-impact performance optimizations you can make.`,
          hinglish: 'Code splitting ko aise samajh  - socho tum Amazon se shopping kar rahe ho. Agar Amazon ka rule hota ki pehle POORA catalog download karo (10 lakh products ka data), tab jaake ek cheez dekh sakte ho  - toh koi use nahi karega na? Instead, Amazon sirf wahi page ka data bhejta hai jo tum dekh rahe ho. Code splitting bhi exactly yahi concept hai JavaScript bundles ke liye.\n\nBy default, Webpack/Vite tumhare poore app ko ek single JavaScript file mein bundle karta hai. Agar tumhara app 2MB ka hai toh user pehle 2MB download karega, parse karega, execute karega  - tab jaake kuch dikhega. Code splitting se ye 2MB ka bundle 200KB ke 10 chunks mein toot jaata hai, aur sirf current page ka chunk load hota hai.\n\nTechnically ye dynamic import() syntax use karta hai  - `import("./Dashboard")` ek Promise return karta hai jo module resolve hota hai jab chunk download ho jaaye. React.lazy() ek wrapper hai jo ye Promise ko React component mein convert karta hai.\n\nYe literally SABSE HIGH-IMPACT performance optimization hai jo tum kar sakte ho  - kyunki ye initial load time directly reduce karta hai. Interview mein performance question aaye toh PEHLE code splitting mention karo, React.memo baad mein. Code splitting se seconds bach sakte hain, memo se milliseconds.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Without code splitting  - everything in one bundle\nimport HomePage from './pages/HomePage';\nimport Dashboard from './pages/Dashboard';\nimport Settings from './pages/Settings';\nimport AdminPanel from './pages/AdminPanel'; // 500KB of charts!\n\nfunction App() {\n  return (\n    <Routes>\n      <Route path="/" element={<HomePage />} />\n      <Route path="/dashboard" element={<Dashboard />} />\n      <Route path="/settings" element={<Settings />} />\n      <Route path="/admin" element={<AdminPanel />} />\n    </Routes>\n  );\n}`,
          caption: 'All pages bundled together  - user downloads AdminPanel even if they never visit it',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// With code splitting  - lazy load each route\nimport { lazy, Suspense } from 'react';\n\n// React.lazy takes a function that returns a dynamic import()\nconst HomePage = lazy(() => import('./pages/HomePage'));\nconst Dashboard = lazy(() => import('./pages/Dashboard'));\nconst Settings = lazy(() => import('./pages/Settings'));\nconst AdminPanel = lazy(() => import('./pages/AdminPanel'));\n\nfunction App() {\n  return (\n    <Suspense fallback={<PageSkeleton />}>\n      <Routes>\n        <Route path="/" element={<HomePage />} />\n        <Route path="/dashboard" element={<Dashboard />} />\n        <Route path="/settings" element={<Settings />} />\n        <Route path="/admin" element={<AdminPanel />} />\n      </Routes>\n    </Suspense>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [5, 6, 7, 8], annotation: 'lazy() + dynamic import() = separate bundle chunk per page' },
            { lines: [12], annotation: 'Suspense shows a fallback while the chunk loads' },
            { lines: [14, 15, 16, 17], annotation: 'Usage is identical  - lazy components work like regular components' },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'Route-based splitting is the easiest win. Each page becomes its own chunk. Users only download the code for pages they actually visit. Start here before splitting individual components.',
          hinglish: 'Route-based splitting isliye sabse easy aur effective hai kyunki users naturally ek waqt mein ek hi page dekhte hain. Agar tumhare app mein 10 pages hain toh user ko sirf current page ka JS chahiye  - baaki 9 pages ka code baad mein load hoga jab navigate kare.\n\nPractically ye karna bahut simple hai  - bas static imports ko lazy imports se replace karo. `import Dashboard from "./Dashboard"` ko `const Dashboard = lazy(() => import("./Dashboard"))` bana do. Webpack/Vite automatically us file ko alag chunk mein daal dega.\n\nEk real-world example: Admin panel typically sirf admins access karte hain  - 95% users kabhi us page pe nahi jaayenge. Bina code splitting ke wo admin panel ka 500KB JavaScript SAARE users download kar rahe hain. Code splitting se wo chunk sirf admin ke liye load hoga.\n\nInterview tip: pehle route-level splitting karo (easiest win), phir heavy components split karo (jaise chart libraries, rich text editors), phir conditional features (jaise premium features jo sirf paid users ko dikhte hain). Is order mein impact highest to lowest hai.',
        },
        {
          type: 'text',
          markdown: `### Advanced: Preloading\n\nYou can preload chunks before the user navigates  - like when they hover over a link:`,
          hinglish: 'Preloading ek genius trick hai jo lazy loading ke perceived downside (click ke baad loading delay) ko almost zero kar deti hai. Concept simple hai  - user ka behavior predict karo aur pehle se download shuru kar do.\n\nJab user mouse hover karta hai kisi link pe, toh 99% chance hai wo click karega. Hover aur click ke beech typically 200-400ms ka gap hota hai  - is time mein chunk download ho sakta hai agar chhota hai. Toh tum onMouseEnter pe import() trigger kar do  - jab tak user click kare, chunk already cache mein hoga aur instant load hoga.\n\nYe pattern Next.js automatically karta hai Link component ke saath  - jab link viewport mein aaye toh prefetch shuru ho jaata hai. Tum manually bhi kar sakte ho  - jaise dashboard pe login ke turant baad import("./Dashboard") call karo kyunki user definitely wahan jaayega.\n\nInterview mein ye mention karo toh interviewer samjhega ki tum sirf basic lazy loading nahi jaante, tum user experience ke baare mein deeply sochte ho. Ye senior-level thinking hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Preload on hover  - chunk starts downloading before click\nconst Dashboard = lazy(() => import('./pages/Dashboard'));\n\nfunction NavLink() {\n  const preload = () => import('./pages/Dashboard'); // triggers download\n  return (\n    <Link\n      to="/dashboard"\n      onMouseEnter={preload}  // start loading on hover\n      onFocus={preload}       // also on keyboard focus\n    >\n      Dashboard\n    </Link>\n  );\n}`,
          highlights: [5, 9, 10],
          caption: 'Preloading eliminates perceived loading time for anticipated navigations',
        },
      ],
    },
    {
      id: 'ch6-s3',
      title: 'Suspense',
      content: [
        {
          type: 'text',
          markdown: `\`Suspense\` lets you declaratively specify a **loading state** for a part of the component tree. Instead of every component managing its own loading spinner, you define loading boundaries.\n\nToday, Suspense works with:\n- **React.lazy()** for code-split components\n- **Data fetching libraries** that support it (Relay, React Query v5 experimental, Next.js)\n- **React Server Components** (streaming SSR)`,
          hinglish: 'Suspense ko samajhne ke liye pehle purana tarika samjho  - bina Suspense ke har component apna isLoading state rakhta tha, apna spinner dikhata tha, aur loading logic har jagah duplicate hota tha. Suspense ye model ULTA kar deta hai  - ab component ko loading ke baare mein sochna hi nahi padta, wo bas render kare. Agar data ready nahi hai toh component "suspend" hota hai aur nearest Suspense boundary automatically fallback dikha deta hai.\n\nTechnically jab koi component suspend hota hai, wo ek special Promise throw karta hai (haan, throw  - catch nahi, throw!). React ye Promise catch karta hai, nearest Suspense boundary dhundhta hai, fallback dikhata hai, aur jab Promise resolve ho jaaye toh actual component render karta hai. Ye internally Error Boundary ke similar mechanism use karta hai.\n\nAbhi Suspense mainly React.lazy ke saath code splitting ke liye use hota hai, lekin React ka vision ye hai ki future mein DATA FETCHING bhi aise hi hoga  - component data maange, agar ready nahi toh suspend ho, boundary fallback dikhaye. React Query v5 aur Next.js already is pattern ko support karte hain.\n\nInterview mein Suspense ko "declarative loading states" bolo  - ye ek paradigm shift hai imperative (manually isLoading track karo) se declarative (boundary define karo, React handle karega) ki taraf.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `import { Suspense, lazy } from 'react';\n\nconst Comments = lazy(() => import('./Comments'));\nconst Sidebar = lazy(() => import('./Sidebar'));\n\nfunction BlogPost({ postId }) {\n  return (\n    <div>\n      <PostContent id={postId} />\n\n      {/* Each Suspense boundary can have its own fallback */}\n      <Suspense fallback={<CommentsSkeleton />}>\n        <Comments postId={postId} />\n      </Suspense>\n\n      <Suspense fallback={<SidebarSkeleton />}>\n        <Sidebar />\n      </Suspense>\n    </div>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [3, 4], annotation: 'Lazy components "suspend" while their chunk is loading' },
            { lines: [12, 13, 14], annotation: 'This boundary catches Comments suspending  - shows skeleton' },
            { lines: [16, 17, 18], annotation: 'Independent boundary  - Sidebar loads independently of Comments' },
          ],
        },
        {
          type: 'text',
          markdown: `### Nested Suspense Boundaries\n\nYou can nest Suspense boundaries to create a **progressive loading experience**  - the outermost content appears first, then inner sections fill in:`,
          hinglish: 'Nested Suspense boundaries progressive loading ka secret weapon hai. Socho aise  - YouTube pe jab video page kholo toh pehle page ka skeleton dikhta hai (header, sidebar), phir video player load hota hai, phir comments load hote hain, phir recommendations. Sab ek saath nahi aata  - layers mein aata hai. Yahi progressive loading hai.\n\nReact mein ye kaise kaam karta hai: outer Suspense boundary page shell ke liye hai, uske andar ek Suspense charts ke liye hai, ek aur Suspense data table ke liye. Har boundary independently apna fallback dikhaata hai aur independently resolve hota hai. Charts pehle load ho jaayein toh dikhe, table thoda late aaye toh uski skeleton tab tak dikhe.\n\nKey principle: jo content SABSE ZYADA important hai wo SABSE PEHLE dikhna chahiye. User ko kuch na kuch turant dikhao  - blank white screen sabse bura UX hai. Nested Suspense se tum ye control kar sakte ho ki content kis order mein appear kare.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Progressive loading with nested Suspense\nfunction Dashboard() {\n  return (\n    <Suspense fallback={<FullPageSpinner />}>\n      {/* Shell loads first */}\n      <DashboardShell>\n        <Suspense fallback={<ChartSkeleton />}>\n          {/* Charts load second */}\n          <AnalyticsCharts />\n        </Suspense>\n\n        <Suspense fallback={<TableSkeleton />}>\n          {/* Table loads independently */}\n          <DataTable />\n        </Suspense>\n      </DashboardShell>\n    </Suspense>\n  );\n}`,
          caption: 'Users see the shell immediately, then charts and table fill in as they load',
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'Place Suspense boundaries around independently loadable sections. Don\'t wrap your entire app in one Suspense  - that gives you a single full-page spinner. Think about what can load in parallel.',
          hinglish: 'Ye bahut common mistake hai  - poori app ko ek Suspense mein wrap kar diya aur sochte hain kaam ho gaya. Lekin iska matlab hai ki jab TAK saari cheezein load nahi ho jaatin, user ko ek bada spinner dikhega. Ye actually WORSE experience hai kyunki user ko kuch bhi nahi dikhta.\n\nSahi approach ye hai ki socho kaun se sections INDEPENDENTLY load ho sakte hain. Dashboard pe header turant dikhe, charts alag load hon, table alag load ho. Har independent section ke around apna Suspense boundary lagao.\n\nEk analogy: restaurant mein agar sab dishes ek saath serve hoti hain toh bahut wait karna padta hai. Better hai appetizer pehle aaye, phir main course, phir dessert. Har course ek Suspense boundary hai  - independently serve ho raha hai.\n\nInterview mein ye mention karo: "Main Suspense boundaries strategically place karta hoon based on what can load independently. Goal ye hai ki user ko meaningful content jaldi se jaldi dikhao, ek monolithic spinner se bachke."',
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Suspense inverts the loading state model: instead of each component tracking its own isLoading, the boundary catches "suspending" children and shows a fallback. This is the future of loading UIs in React.',
          hinglish: 'Suspense ka core insight ye hai ki loading states COMPONENT ki responsibility nahi honi chahiye  - ye ek BOUNDARY ka kaam hai. Jaise Error Boundary errors catch karti hai, waise Suspense loading states catch karta hai. Component ko bas apna kaam karna chahiye  - data manga aur render kiya. Loading ka visual feedback boundary handle karegi.\n\nYe paradigm shift bahut powerful hai kyunki: (1) loading logic duplicate nahi hota har component mein, (2) tum loading UX ek jagah se control kar sakte ho (skeleton ya spinner), aur (3) multiple suspended components ke liye ek boundary coordinated loading experience de sakti hai.\n\nInterview mein ye future-looking answer do: "Suspense React ka vision hai loading states ke liye  - abhi mainly code splitting ke saath use hota hai, lekin jaise React Server Components aur Streaming SSR mature hote jaayenge, Suspense data fetching ka default pattern ban jaayega. Main already is mental model mein sochta hoon."',
        },
      ],
    },
    {
      id: 'ch6-s4',
      title: 'Common Performance Anti-patterns',
      content: [
        {
          type: 'text',
          markdown: `These patterns silently kill performance by causing **unnecessary re-renders**. Interviewers love asking about them because they test deep understanding of React's rendering model.`,
          hinglish: 'Ye section INTERVIEW KA GOLDMINE hai  - ye anti-patterns almost har React interview mein puche jaate hain, directly ya indirectly. Kyunki ye test karte hain ki tumhe React ka rendering model SACH MEIN samajh aata hai ya sirf docs padhe hain.\n\nReact ka rendering model reference equality pe based hai  - agar prop ki reference same hai toh React sochta hai change nahi hua. Problem tab hoti hai jab tum ACCIDENTALLY nayi references create karte ho har render pe  - naye objects, naye arrays, naye functions  - aur React sochta hai "props change ho gaye, re-render karo!" jabki actually data same hai.\n\nYe bugs subtle hain kyunki app CORRECTLY kaam karta hai  - sirf SLOWLY kaam karta hai. User ko pata nahi chalta ki 100 components unnecessarily re-render ho rahe hain jab tak app noticeably laggy na ho jaaye. React DevTools Profiler se hi pakad sakte ho.\n\nIn anti-patterns ko samajhna aur fix karna  - ye React.memo se PEHLE aana chahiye. Pehle ye fix karo, phir memo lagao. Bahut se cases mein ye fix karne ke baad memo ki zaroorat hi nahi rehti.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// ❌ Anti-pattern 1: Object literals in JSX\n// Creates a NEW object every render → breaks memo/PureComponent\nfunction Parent() {\n  return (\n    <Child style={{ color: 'red', fontSize: 14 }} />  // new object each render!\n    <Child config={{ theme: 'dark' }} />                // new object each render!\n  );\n}\n\n// ✅ Fix: Hoist to a constant or useMemo\nconst style = { color: 'red', fontSize: 14 };\n\nfunction Parent() {\n  const config = useMemo(() => ({ theme: 'dark' }), []);\n  return (\n    <Child style={style} />\n    <Child config={config} />\n  );\n}`,
          highlights: [5, 6, 11, 14],
          caption: 'Object literals in JSX create new references every render',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// ❌ Anti-pattern 2: Anonymous functions in JSX\nfunction TodoList({ todos }) {\n  return todos.map(todo => (\n    <TodoItem\n      key={todo.id}\n      onDelete={() => deleteTodo(todo.id)}  // new function each render!\n    />\n  ));\n}\n\n// ✅ Fix: useCallback or pass ID and let child call\nfunction TodoList({ todos }) {\n  const handleDelete = useCallback((id: number) => {\n    deleteTodo(id);\n  }, []);\n\n  return todos.map(todo => (\n    <TodoItem\n      key={todo.id}\n      todoId={todo.id}\n      onDelete={handleDelete}  // stable reference\n    />\n  ));\n}`,
          animated: true,
          steps: [
            { lines: [6], annotation: 'Arrow function in JSX = new reference each render = child always re-renders' },
            { lines: [13, 14, 15], annotation: 'useCallback gives a stable function reference' },
            { lines: [20, 21], annotation: 'Pass the ID as a separate prop  - one callback handles all items' },
          ],
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// ❌ Anti-pattern 3: State too high in the tree\nfunction App() {\n  const [searchQuery, setSearchQuery] = useState('');\n  // When searchQuery changes, EVERYTHING re-renders!\n  return (\n    <div>\n      <Header />               {/* re-renders unnecessarily */}\n      <Sidebar />              {/* re-renders unnecessarily */}\n      <SearchBar query={searchQuery} onChange={setSearchQuery} />\n      <SearchResults query={searchQuery} />\n    </div>\n  );\n}\n\n// ✅ Fix: Push state down to where it's needed\nfunction App() {\n  return (\n    <div>\n      <Header />\n      <Sidebar />\n      <SearchSection />  {/* state lives here now */}\n    </div>\n  );\n}\n\nfunction SearchSection() {\n  const [searchQuery, setSearchQuery] = useState('');\n  return (\n    <>\n      <SearchBar query={searchQuery} onChange={setSearchQuery} />\n      <SearchResults query={searchQuery} />\n    </>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [3, 7, 8], annotation: 'State in App means Header and Sidebar re-render on every keystroke' },
            { lines: [21], annotation: 'Extract into a wrapper component that owns the state' },
            { lines: [26, 27, 28, 29, 30, 31], annotation: 'Now only SearchBar and SearchResults re-render  - Header/Sidebar are untouched' },
          ],
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'The three performance killers: (1) new object/array references in JSX, (2) anonymous functions passed as props, (3) state placed too high in the tree. Fix these before reaching for React.memo.',
          hinglish: 'Interview mein ye teen performance killers yaad rakho aur priority order mein fix karo:\n\n(1) State placement  - ye sabse impactful fix hai. Agar state bahut upar hai toh usse neeche push karo jahan actually use ho raha hai. Isse bina kisi extra tool ke unnecessary re-renders khatam ho jaate hain. Zero cost solution hai.\n\n(2) Object/array literals in JSX  - `style={{ color: "red" }}` har render pe naya object banata hai. Solution: constant hoist karo component ke bahar, ya useMemo use karo agar dynamic hai.\n\n(3) Anonymous functions as props  - `onClick={() => doSomething(id)}` har render pe naya function. Solution: useCallback use karo ya component restructure karo.\n\nImportant sequence: PEHLE state neeche push karo (free win), PHIR object/function references stable karo, PHIR React.memo lagao. Bahut se devs ulta karte hain  - pehle memo lagate hain phir sochte hain kyun kaam nahi kar raha. Memo tab hi kaam karega jab props ki references stable hon.\n\nInterview mein ye structured approach dikhao  - interviewer ko lagega ki tum methodically performance debug karte ho, randomly memo nahi lagate.',
        },
      ],
    },
    {
      id: 'ch6-s5',
      title: 'Profiling & DevTools',
      content: [
        {
          type: 'text',
          markdown: `Guessing at performance problems is a waste of time. **Measure first, optimize second.** React DevTools includes a Profiler that shows you exactly which components rendered, why they rendered, and how long each render took.`,
          hinglish: 'Ye section ka ek line mein summary: "MEASURE karo, GUESS mat karo." Bahut se developers gut feeling se optimize karte hain  - "lagta hai ye component slow hai, memo laga dete hain". Ye approach galat hai kyunki tum shayad galat component optimize kar rahe ho.\n\nSocho aise  - doctor bina test kiye dawai nahi deta. Pehle blood test hota hai (profiling), report aati hai (flame chart), problem identify hoti hai (slow component), PHIR treatment hota hai (optimization). React DevTools Profiler tumhara diagnostic tool hai.\n\nProfiler exactly batata hai: (1) kaunsa component render hua har commit mein, (2) kyun render hua  - props change? state change? parent re-render?, (3) kitna time laga rendering mein, (4) kitna time bachta agar memoization hoti. Ye data-driven approach se tum sahi jagah optimize karte ho.\n\nInterview mein ye approach mention karo: "Main kabhi blindly optimize nahi karta. Pehle Profiler se measure karta hoon, bottleneck identify karta hoon, optimization apply karta hoon, phir DOBARA measure karta hoon verify karne ke liye ki sach mein improvement hua." Ye scientific approach interviewer ko bahut impress karta hai.',
        },
        {
          type: 'text',
          markdown: `### Using the React DevTools Profiler\n\n1. Install the **React Developer Tools** browser extension\n2. Open DevTools → **Profiler** tab\n3. Click **Record**, interact with your app, then **Stop**\n4. Analyze the **flame chart** and **ranked chart**`,
          hinglish: 'Practically Profiler use karna bahut simple hai lekin bahut log karte nahi hain  - ye tumhara competitive advantage hai interview mein. Steps ye hain:\n\n1. React Developer Tools browser extension install karo (Chrome/Firefox dono ke liye hai). 2. App kholo, DevTools mein "Profiler" tab pe jaao. 3. Blue "Record" button dabaao. 4. App mein wo interaction karo jo slow lag raha hai (typing, scrolling, clicking). 5. "Stop" dabaao. Ab tumhare paas har render ka detailed breakdown hai.\n\nFlame chart mein har bar ek render commit hai  - uski height batati hai kitna time laga. Click karo toh component tree dikhega  - grey components ne render NAHI kiya (good!), blue/yellow/orange components ne render kiya (hotter color = slower). Ranked chart components ko render time ke order mein sort karta hai  - sabse upar jo hai wo tumhara bottleneck hai.\n\nPro tip: Profiler settings mein "Record why each component rendered" ON karo. Ye game-changer hai  - har component ke paas reason dikhega: "Props changed", "State changed", "Hooks changed", ya "Parent rendered". Isse tum exactly jaanoge ki unnecessary re-render ki wajah kya hai.',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '**Flame chart**  - shows the component tree for each render. Width = render time. Color: gray = didn\'t render, blue/yellow = rendered (hotter = slower).',
            '**Ranked chart**  - components sorted by render time. Quickly find your slowest components.',
            '**"Why did this render?"**  - enable in Profiler settings. Shows if a component rendered because of state change, prop change, or parent re-render.',
            '**Commit timeline**  - the bar chart at top shows each render commit. Taller bars = slower renders. Click each to see what happened.',
          ],
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Built-in Profiler component  - measure in production\nimport { Profiler } from 'react';\n\nfunction onRenderCallback(\n  id: string,         // the "id" prop of the Profiler\n  phase: string,      // "mount" or "update"\n  actualDuration: number,  // time spent rendering\n  baseDuration: number,    // estimated time without memoization\n  startTime: number,\n  commitTime: number\n) {\n  // Send to analytics\n  analytics.track('react-render', {\n    component: id,\n    phase,\n    duration: actualDuration,\n  });\n}\n\nfunction App() {\n  return (\n    <Profiler id="Dashboard" onRender={onRenderCallback}>\n      <Dashboard />\n    </Profiler>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [4, 5, 6, 7, 8, 9, 10], annotation: 'Callback fires after every commit with detailed timing info' },
            { lines: [7], annotation: 'actualDuration: how long this render actually took (with memoization)' },
            { lines: [8], annotation: 'baseDuration: how long it would take WITHOUT memoization  - shows your savings' },
            { lines: [22, 23, 24], annotation: 'Wrap any subtree to measure it  - can nest multiple Profilers' },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'In the Profiler settings, enable "Record why each component rendered." This tells you whether a component re-rendered due to props, state, hooks, or parent re-render  - essential for debugging unnecessary renders.',
          hinglish: 'Ye single setting turn on karna React performance debugging ka SABSE POWERFUL tool hai. Bina iske tum sirf dekhte ho "ye component render hua" lekin KYUN hua ye nahi pata chalta. Is setting ke saath har component ke paas reason dikhta hai.\n\nJab tum dekho ki koi component "Parent rendered" ki wajah se re-render hua lekin uske props same hain  - ye React.memo ka perfect candidate hai. Jab dekho "Props changed" lekin actually data same hai sirf reference badli hai  - ye useMemo/useCallback ka signal hai. Jab dekho "State changed"  - check karo ki wo state us component mein hona chahiye ya neeche push karna chahiye.\n\nInterview mein agar performance debugging ka question aaye toh bolo: "Main Profiler mein \'why did this render\' enable karke dekhta hoon ki unnecessary renders ki root cause kya hai  - parent re-render, unstable prop references, ya misplaced state. Root cause ke basis pe targeted fix lagata hoon." Ye answer dikhata hai systematic debugging approach.',
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Performance optimization workflow: (1) Identify the slow interaction, (2) Profile it with React DevTools, (3) Find the slowest or most frequent renders, (4) Apply the right optimization (memo, useMemo, state restructuring, code splitting), (5) Profile again to verify improvement.',
          hinglish: 'Ye 5-step workflow yaad kar lo  - interview mein performance question aaye toh ye framework dikhao:\n\nStep 1: IDENTIFY  - pehle user-facing problem dhundho. "Typing laggy hai", "scroll mein jank hai", "page load slow hai". Bina clear problem ke optimization mat karo.\n\nStep 2: PROFILE  - React DevTools Profiler se record karo problematic interaction. Flame chart aur ranked chart dekho. "Why did this render" enable karo.\n\nStep 3: DIAGNOSE  - sabse slow ya sabse frequently re-rendering components identify karo. Root cause dhundho  - unnecessary parent re-renders? Unstable prop references? State misplacement? Heavy computation in render?\n\nStep 4: FIX  - targeted optimization lagao. State neeche push karo (free). Object/function references stabilize karo (useMemo/useCallback). Expensive computations memoize karo. Heavy components pe React.memo lagao. Routes code-split karo. Is order mein karo  - cheapest fix pehle.\n\nStep 5: VERIFY  - dobara profile karo SAME interaction. Quantitatively compare karo  - render time kitna kam hua? Re-renders kitne kam hue? Agar improvement significant nahi hai toh optimization revert karo kyunki unnecessary complexity add ho rahi hai.\n\nInterview mein ye systematic approach dikhana bahut impressive hai  - ye dikhata hai ki tum engineer ki tarah sochte ho, guesswork nahi karte.',
        },
      ],
    },
  ],
}
