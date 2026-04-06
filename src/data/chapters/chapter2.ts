import type { Chapter } from '../types'

export const chapter2: Chapter = {
  id: 'ch2',
  number: 2,
  title: 'State & Lifecycle',
  subtitle: 'useState, useEffect & the Render Cycle',
  estimatedMinutes: 10,
  icon: '🔄',
  sections: [
    {
      id: 'ch2-s1',
      title: 'Why State Exists',
      content: [
        {
          type: 'text',
          markdown: `A regular JavaScript variable **does not survive a re-render**. Every time React calls your component function, local variables are created from scratch. That means any value you stored in a plain \`let\` is gone.\n\nState solves this: it tells React "remember this value between renders **and** re-render the component when it changes."`,
          hinglish: 'Ye samjhna bohot important hai ki React component sirf ek function hai  - aur function har baar call hone pe apne local variables fresh banata hai. Matlab agar tumne let count = 0 likha, toh har re-render pe count wapas 0 ho jaayega. Jaise har subah uthke amnesia ho jaaye  - kal kya hua yaad hi nahi.\n\nState React ka "memory" hai jo function ke BAHAR store hoti hai. Internally React ek array maintain karta hai har component instance ke liye  - useState call hone pe wo array mein se value uthata hai (pehli baar initial value, baad mein last stored value). Jab tum setter (setCount) call karte ho, React us array mein nayi value store karta hai AUR component ko re-render schedule karta hai.\n\nIsliye plain variable kaam nahi karta  - variable change hone pe React ko pata hi nahi chalta ki kuch badla. setState explicitly React ko bolta hai "bhai, value badli hai, screen update kar." Bina setter ke koi re-render nahi, bina re-render ke koi UI update nahi.\n\nInterview mein ye foundational question hai  - "plain variable vs state mein kya fark hai?" Answer: state persists across renders aur setter re-render trigger karta hai.',
        },
        {
          type: 'code-comparison',
          language: 'tsx',
          before: {
            code: `// ❌ Plain variable  - does NOT work\nfunction Counter() {\n  let count = 0;\n\n  function handleClick() {\n    count += 1; // mutates, but...\n    console.log(count); // logs 1, 2, 3...\n    // UI never updates!\n  }\n\n  return (\n    <button onClick={handleClick}>\n      Count: {count} {/* always 0 */}\n    </button>\n  );\n}`,
            label: 'Plain Variable (Broken)',
          },
          after: {
            code: `// ✅ useState  - triggers re-render\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  function handleClick() {\n    setCount(count + 1);\n    // React schedules a re-render\n    // next render sees count = 1, 2, 3...\n  }\n\n  return (\n    <button onClick={handleClick}>\n      Count: {count}\n    </button>\n  );\n}`,
            label: 'useState (Works)',
          },
        },
        {
          type: 'text',
          markdown: `### The Re-Rendering Mental Model\n\nThink of each render as a **snapshot**  - a photograph of the UI at that moment in time. When state changes, React takes a new photo:\n\n1. **Something triggers a render** (state change, parent re-render)\n2. React **calls your component function** again with the new state\n3. React **compares** the new JSX tree with the previous one (diffing)\n4. React **updates only the DOM nodes** that actually changed\n\nYour component function is called on *every* render. It returns JSX that describes what the screen should look like *right now*.`,
          hinglish: 'Ye mental model pakad lo toh React ka 80% behavior samajh aa jaayega. Har render ek SNAPSHOT hai  - jaise camera se photo kheenchi. Us photo mein us moment ki state, props, event handlers  - sab freeze hain.\n\nProcess ye hai: (1) kuch trigger hota hai (setState call, parent re-render), (2) React tumhara function dobara call karta hai with updated state, (3) function nayi JSX return karta hai (nayi photo), (4) React purani photo aur nayi photo mein diff nikalta hai (reconciliation), (5) sirf jo DOM nodes actually change hue wahi Real DOM mein update hote hain.\n\nStep 4 aur 5 mein React ki asli performance trick hai. Virtual DOM (jo sirf JavaScript objects hain) pe diffing karna fast hai, aur Real DOM updates (jo expensive hain) minimize hote hain. Socho jaise tum poora kamra saaf karne ki jagah sirf gandi jagah saaf karte ho  - efficient!\n\nInterview mein jab "React ka rendering process explain karo" puche toh ye 5 steps batao  - trigger, render (function call), reconciliation (diff), commit (DOM update), aur browser paint. Ye complete picture deta hai.',
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'State is preserved between renders by React (stored outside your function). Calling the setter triggers a re-render with the new value. Plain variables reset on every render.',
          hinglish: 'React internally ek "fiber" data structure maintain karta hai har component ke liye. Isme ek memoizedState field hota hai jo tumhare hooks ki values store karta hai  - ye function ke bahar hai, isliye re-renders ke beech survive karta hai.\n\nJab setter call hota hai, React us fiber pe ek update queue mein nayi value daalta hai aur component ko "dirty" mark karta hai. Next render cycle mein React dirty components ko re-render karta hai  - function dobara call hota hai, useState hook fiber se latest value uthata hai, aur tum nayi state ke saath nayi JSX return karte ho.\n\nYe jaanke interview mein batao toh interviewer ko lagega ki tum sirf API nahi jaante, internal working bhi samajhte ho. Lekin normally itna detail nahi puchte  - bas ye samjho ki state function ke baahr React ke paas safe hai, aur setter hi ek tarika hai React ko batane ka ki "update karo."',
        },
      ],
    },
    {
      id: 'ch2-s2',
      title: 'useState In Depth',
      content: [
        {
          type: 'text',
          markdown: `\`useState\` looks simple, but there are several nuances interviewers love to probe. Let's cover each one.`,
          hinglish: 'useState surface pe simple hai  - const [value, setValue] = useState(initialValue)  - lekin iske andar kaafi depth hai jo interviews mein explore hoti hai. Lazy initialization (function pass karna initial value ki jagah), state snapshots (closure trap), functional updates (prev => prev + 1), batching (multiple setState ek render mein), aur immutable updates (spread operator)  - ye sab topics hain jo interviewers love karte hain kyunki ye test karte hain ki tum sirf syntax jaante ho ya actual behavior samajhte ho.\n\nAage har ek topic detail mein dekhenge with examples aur common pitfalls.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Lazy initialization  - the function runs ONLY on the first render\nconst [rows, setRows] = useState(() => {\n  // Expensive: parsing 10,000 rows from localStorage\n  return JSON.parse(localStorage.getItem('tableData') || '[]');\n});\n\n// ❌ Without lazy init  - this runs on EVERY render\nconst [rows, setRows] = useState(\n  JSON.parse(localStorage.getItem('tableData') || '[]') // wasted work!\n);`,
          highlights: [2, 3, 4, 9],
          caption: 'Pass a function (not a value) to defer expensive initialization',
          animated: true,
          steps: [
            { lines: [1, 2, 3, 4], annotation: 'Lazy init: React calls the function once, then caches the result' },
            { lines: [8, 9], annotation: 'Without lazy init, JSON.parse runs every render even though the result is ignored after the first' },
          ],
        },
        {
          type: 'text',
          markdown: `### State as a Snapshot (The Closure Trap)\n\nThis is a **classic** interview question. State inside a render is a frozen snapshot  - it does not change mid-function:`,
          hinglish: 'Ye React ka sabse famous gotcha hai aur interviews mein DEFINITELY puchte hain. Samjho kya ho raha hai under the hood:\n\nJab React tumhara component function call karta hai, useState(0) se count = 0 milta hai. Ab ye 0 ek JavaScript closure mein capture ho gaya hai  - matlab handleClick function ke andar count hamesha 0 hi rahega IS RENDER MEIN. Chahe tum setCount 100 baar karo, count variable ki value us render mein change NAHI hogi  - wo next render mein nayi value ke saath aayega.\n\nSocho aise  - tum ek letter likh rahe ho aur usme likha hai "aaj date 5 January hai." Ab tum calendar badal do 6 January pe  - lekin letter mein toh 5 hi likha rahega! Letter ek snapshot hai. Waise hi, ek render ke andar ki state ek snapshot hai.\n\nToh setCount(count + 1) teen baar karne pe teen baar setCount(0 + 1) hoga  - result 1, not 3. Ye closure behavior hai, React ka bug nahi. Iska fix hai functional updates  - agle section mein dekhte hain.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `function Counter() {\n  const [count, setCount] = useState(0);\n\n  function handleClick() {\n    setCount(count + 1); // count is 0 → sets to 1\n    setCount(count + 1); // count is STILL 0 → sets to 1 again!\n    setCount(count + 1); // count is STILL 0 → sets to 1 again!\n    // Result: count becomes 1, NOT 3\n  }\n\n  return <button onClick={handleClick}>Count: {count}</button>;\n}`,
          animated: true,
          steps: [
            { lines: [2], annotation: 'count is 0 at the start of this render' },
            { lines: [5], annotation: 'Reads count (0), schedules update to 1' },
            { lines: [6], annotation: 'Still reads count (0)  - same snapshot! Schedules update to 1 again' },
            { lines: [7], annotation: 'Same thing. All three calls set state to 0 + 1 = 1' },
          ],
        },
        {
          type: 'text',
          markdown: `### Functional Updates  - The Fix\n\nTo read the *latest pending* state, pass a **function** to the setter:`,
          hinglish: 'Functional updates ka concept ye hai  - setter ko value dene ki jagah ek function do. React internally ek queue maintain karta hai pending updates ki. Jab tum setCount(prev => prev + 1) likhte ho, React ye function queue mein daal deta hai. Jab render hone ka time aata hai, React queue ke saare functions ko ek ke baad ek execute karta hai  - pehle function ko current state (0) milti hai, wo 1 return karta hai. Doosre function ko 1 milti hai, wo 2 return karta hai. Teesre ko 2 milti hai, wo 3 return karta hai.\n\nSocho jaise assembly line hai  - ek worker ka output next worker ka input banta hai. setCount(count + 1) mein tum hardcoded 0 + 1 = 1 bhej rahe ho teen baar. setCount(prev => prev + 1) mein tum ek recipe bhej rahe ho  - "jo bhi current value ho, usmein 1 add karo"  - aur React recipes ko chain karta hai.\n\nPractical rule: agar nayi state purani state pe depend karti hai, HAMESHA functional update use karo. Ye sirf closure trap fix nahi karta, ye code ko safer bhi banata hai concurrent rendering mein (React 18+).',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `function Counter() {\n  const [count, setCount] = useState(0);\n\n  function handleClick() {\n    setCount(prev => prev + 1); // 0 → 1\n    setCount(prev => prev + 1); // 1 → 2\n    setCount(prev => prev + 1); // 2 → 3\n    // Result: count becomes 3 ✅\n  }\n\n  return <button onClick={handleClick}>Count: {count}</button>;\n}`,
          highlights: [5, 6, 7],
          caption: 'Functional updates read the latest pending state, not the snapshot',
        },
        {
          type: 'text',
          markdown: `### React Batches State Updates\n\nSince React 18, **all** state updates are batched  - even inside promises, timeouts, and native event handlers. React groups multiple \`setState\` calls into a single re-render for performance.`,
          hinglish: 'Batching ka matlab hai ki React multiple setState calls ko group karke ek hi re-render mein process karta hai. Socho tum Swiggy pe order kar rahe ho  - tum dal, chawal, salad alag alag add karte ho lekin order ek hi baar jaata hai kitchen mein, har item ke liye alag order nahi jaata.\n\nReact 17 tak batching sirf React event handlers (onClick, onChange etc.) mein hoti thi. setTimeout, fetch().then(), native event listeners mein batching nahi thi  - har setState pe alag render hota tha. React 18 ne "Automatic Batching" introduce kiya  - ab EVERYWHERE batching hoti hai, chahe async function ho, setTimeout ho, ya native event listener ho.\n\nYe performance ke liye bohot important hai. Agar form submit pe tum setName(""), setEmail(""), setSubmitted(true) karte ho  - React 18 mein ek render hoga, React 17 mein TEEN render hote. Isse unnecessary intermediate states se bhi bachte ho  - jaise name clear ho gaya lekin email abhi baki hai waala inconsistent state user ko nahi dikhta.\n\nInterview mein puchte hain "React 18 mein kya naya aaya?"  - Automatic Batching ek TOP answer hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `function Form() {\n  const [name, setName] = useState('');\n  const [email, setEmail] = useState('');\n  const [submitted, setSubmitted] = useState(false);\n\n  async function handleSubmit() {\n    await api.submit({ name, email });\n    // In React 18+, all three updates cause ONE re-render\n    setName('');\n    setEmail('');\n    setSubmitted(true);\n    // Only one render happens here, not three!\n  }\n\n  console.log('Rendered!'); // logs once per batch, not per setState\n  return /* ... */;\n}`,
          caption: 'React 18 batches updates everywhere  - even in async handlers',
        },
        {
          type: 'text',
          markdown: `### Updating Objects & Arrays Immutably\n\nReact uses **Object.is()** to detect state changes. Mutating an object in place means the reference stays the same, so React sees no change and **skips the re-render**.`,
          hinglish: 'Ye React ka sabse common bug source hai beginners ke liye. Samjho kya hota hai technically:\n\nJab tum setUser(user) karte ho jahan user SAME object hai (mutated lekin same reference), React Object.is(oldState, newState) check karta hai. Object.is() sirf reference compare karta hai  - "kya ye exact same object hai memory mein?" Agar haan, toh React bolta hai "kuch nahi badla, re-render skip karo." Tumne user.name badla tha lekin React ko pata hi nahi chala!\n\nSocho aise  - tumhare paas ek diary hai. Tum diary ke andar ek page pe kuch likho, lekin diary wahi hai. Agar koi puche "nayi diary hai?" toh jawab hai "nahi, wahi purani hai." React bhi wahi samajhta hai. Lekin agar tum nayi diary banao aur usme sab copy karo plus changes, toh wo NAYI diary hai  - React ko pata chalega.\n\nCode mein ye matlab hai: setUser({...user, name: "new name"})  - spread operator se nayi copy banao with changes. Arrays ke liye [...items, newItem] for adding, items.filter() for removing, items.map() for updating. KABHI .push(), .splice(), direct assignment mat use karo state objects/arrays pe.\n\nYe immutability concept functional programming se aaya hai aur React ka core principle hai. Interview mein ye concept clear hona MUST hai.',
        },
        {
          type: 'code-comparison',
          language: 'tsx',
          before: {
            code: `// ❌ Mutation  - React won't re-render\nfunction handleChange(e) {\n  user.name = e.target.value;\n  setUser(user); // same reference!\n}\n\n// ❌ Array mutation\nfunction addItem(item) {\n  items.push(item);\n  setItems(items); // same reference!\n}`,
            label: 'Mutation (Broken)',
          },
          after: {
            code: `// ✅ New object with spread\nfunction handleChange(e) {\n  setUser({ ...user, name: e.target.value });\n}\n\n// ✅ New array with spread / concat\nfunction addItem(item) {\n  setItems([...items, item]);\n}\n\n// ✅ Remove with filter\nfunction removeItem(id) {\n  setItems(items.filter(i => i.id !== id));\n}`,
            label: 'Immutable Update (Correct)',
          },
        },
        {
          type: 'callout',
          variant: 'warning',
          text: 'Never mutate state directly. Always create a new object/array. React compares references (Object.is), not deep equality. If the reference is the same, the component will NOT re-render.',
          hinglish: 'Ye golden rule yaad rakhna: React mein state update = NAYI COPY banana with changes. Kabhi bhi existing object/array ko directly modify mat karo.\n\nObjects ke liye: setUser({...user, name: "new"})  - spread old values, override what changed.\nArrays add: setItems([...items, newItem])  - spread old items, add new at end.\nArrays remove: setItems(items.filter(i => i.id !== targetId))  - filter creates new array.\nArrays update: setItems(items.map(i => i.id === targetId ? {...i, done: true} : i))  - map creates new array with updated item.\nNested objects: setUser({...user, address: {...user.address, city: "Mumbai"}})  - har level pe spread karo.\n\nNested updates verbose lagti hain  - isliye libraries jaise Immer popular hain jo tum "mutating" style mein likh sakte ho aur wo internally immutable copy banata hai. Interview mein Immer ka mention karo toh bonus points.',
        },
      ],
    },
    {
      id: 'ch2-s3',
      title: 'useEffect Deep Dive',
      content: [
        {
          type: 'text',
          markdown: `\`useEffect\` is NOT a lifecycle hook. It's a **synchronization** mechanism  - it synchronizes your component with some external system (API, DOM, timer, subscription, etc.).\n\nThink of it this way: "After React updates the DOM, run this side effect to keep the external world in sync."`,
          hinglish: 'Bohot log useEffect ko componentDidMount ka replacement samajhte hain  - ye GALAT mental model hai. useEffect ek synchronization tool hai. Iska kaam hai tumhare React component ko kisi EXTERNAL SYSTEM ke saath sync rakhna.\n\nExternal system kya hai? Kuch bhi jo React ke control mein nahi hai  - browser API (document.title, localStorage), network (API calls), timers (setInterval), third-party libraries (D3, Google Maps), WebSocket connections, etc.\n\nSocho aise  - tumhara React component ek bubble hai. Bubble ke andar sab kuch React control karta hai (state, props, JSX). Lekin jab bubble ke BAHAR kisi cheez se baat karni ho  - toh useEffect use karo. "Jab ye state badle, toh bahar ki duniya ko bhi update karo."\n\nTechnically, useEffect DOM update hone ke BAAD chalta hai (paint ke baad, asynchronously). Ye important hai  - matlab useEffect kabhi rendering block nahi karta. Agar tum DOM measure karna chahte ho render se pehle, toh useLayoutEffect use karo (wo synchronously chalta hai paint se pehle).\n\nInterview mein jab useEffect ke baare mein bolo, "synchronization" word use karo  - ye dikhata hai ki tumhara mental model correct hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `useEffect(() => {\n  // This runs AFTER the DOM has been updated\n  // The dependency array controls WHEN it re-runs\n\n  document.title = \`You have \${count} messages\`;\n}, [count]);\n// ↑ Only re-runs when count changes`,
          animated: true,
          steps: [
            { lines: [1], annotation: 'The setup function  - runs after React commits to the DOM' },
            { lines: [5], annotation: 'Side effect: syncing document title with React state' },
            { lines: [6], annotation: 'Dependency array: this effect only re-runs when count changes' },
          ],
        },
        {
          type: 'text',
          markdown: `### Dependency Array Mechanics\n\nThe dependency array is the most error-prone part of useEffect. Here are the three modes:`,
          hinglish: 'Dependency array React ko batata hai "ye effect KISSE sync ho raha hai"  - jab wo cheez badle, effect dobara chale.\n\nTeen modes samjho:\n\n1. Koi array nahi: useEffect(() => {...})  - har render ke baad chalta hai. Ye rarely correct hai  - mostly ye indicate karta hai ki tum dependencies bhool gaye. Sirf tab use karo jab genuinely har render pe kuch sync karna ho.\n\n2. Empty array []: useEffect(() => {...}, [])  - sirf mount pe chale, cleanup unmount pe. Ye tab use hota hai jab effect kisi prop/state pe depend nahi karta  - jaise ek baar WebSocket connection setup karna.\n\n3. Specific deps [a, b]: useEffect(() => {...}, [userId, teamId])  - jab userId ya teamId badle tab chale. React har render pe Object.is() se compare karta hai  - agar koi bhi dep change hui toh effect re-run hota hai.\n\nSabse common mistake: dependency array mein values bhoolna. ESLint ka exhaustive-deps rule HAMESHA on rakhna  - ye automatically batata hai ki kya missing hai. Agar ESLint bol raha hai dependency add karo aur tum ignore kar rahe ho, toh 99% chance hai tumhare code mein subtle bug hai.\n\nInterview mein dependency array ke baare mein puchna guaranteed hai  - ye React hooks ka cornerstone concept hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// 1. No dependency array → runs after EVERY render\nuseEffect(() => {\n  console.log('Runs after every render');\n});\n\n// 2. Empty array → runs ONCE after mount\nuseEffect(() => {\n  console.log('Runs once on mount');\n  return () => console.log('Cleanup on unmount');\n}, []);\n\n// 3. With dependencies → runs when dependencies change\nuseEffect(() => {\n  console.log(\`User changed to \${userId}\`);\n  fetchUser(userId).then(setUser);\n  return () => cancelFetch(); // cleanup previous\n}, [userId]);`,
          animated: true,
          steps: [
            { lines: [1, 2, 3], annotation: 'No array: fires after every single render. Rarely what you want.' },
            { lines: [6, 7, 8, 9, 10], annotation: 'Empty array: runs once on mount, cleanup on unmount. Good for subscriptions.' },
            { lines: [12, 13, 14, 15, 16], annotation: 'With deps: re-runs when userId changes. Cleanup runs before each re-run AND on unmount.' },
          ],
        },
        {
          type: 'text',
          markdown: `### The Cleanup Function\n\nThe cleanup function is essential for preventing **memory leaks** and **race conditions**. It runs:\n- Before the effect re-runs (with new dependencies)\n- When the component unmounts`,
          hinglish: 'Cleanup function React effects ka sabse under-appreciated part hai  - aur isko skip karna production mein horror stories create karta hai.\n\nSocho tum ek room mein jaake AC on karte ho (effect setup). Ab tum room se nikalte ho (unmount)  - agar AC band nahi kiya (cleanup nahi likha), toh AC chalta rahega, electricity bill badhega (memory leak), aur agar multiple rooms mein aisa karo toh system crash ho jaayega.\n\nCleanup DO situations mein chalta hai:\n1. Component UNMOUNT hone pe  - component screen se hata toh cleanup chale (AC band karo).\n2. Effect RE-RUN hone se PEHLE  - agar dependencies change hui toh React pehle purane effect ka cleanup karta hai, phir naya effect chalaata hai. Ye isliye zaroori hai taaki purana subscription/timer/listener hata diya jaaye naya laane se pehle.\n\nRace condition example: user ne userId=1 click kiya, fetch shuru hua. Jaldi se userId=2 click kiya, nayi fetch shuru hui. Ab agar userId=1 ki response baad mein aaye toh GALAT user ka data dikh jaayega! Cleanup mein cancelled = true karke purani fetch ki response ignore kar sakte ho.\n\nRule of thumb: agar effect mein addEventListener, setInterval, subscribe, ya fetch kar rahe ho  - toh cleanup ZAROOR likho.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Pattern: Event listener\nuseEffect(() => {\n  function handleResize() {\n    setWidth(window.innerWidth);\n  }\n  window.addEventListener('resize', handleResize);\n  return () => window.removeEventListener('resize', handleResize);\n}, []);\n\n// Pattern: Data fetching with race condition prevention\nuseEffect(() => {\n  let cancelled = false;\n\n  async function fetchData() {\n    const res = await fetch(\`/api/user/\${id}\`);\n    const data = await res.json();\n    if (!cancelled) {\n      setUser(data); // only update if this effect is still current\n    }\n  }\n  fetchData();\n\n  return () => { cancelled = true; };\n}, [id]);\n\n// Pattern: Timer\nuseEffect(() => {\n  const intervalId = setInterval(() => {\n    setSeconds(s => s + 1);\n  }, 1000);\n  return () => clearInterval(intervalId);\n}, []);`,
          animated: true,
          steps: [
            { lines: [1, 2, 3, 4, 5, 6, 7, 8], annotation: 'Event listener: add on mount, remove on unmount to prevent leaks' },
            { lines: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24], annotation: 'Fetch: the boolean flag prevents setting state on a stale request' },
            { lines: [26, 27, 28, 29, 30, 31], annotation: 'Timer: always clear intervals/timeouts in cleanup' },
          ],
        },
        {
          type: 'text',
          markdown: `### The Closure Trap in Effects\n\nJust like with setState, effects close over the values from the render in which they were created:`,
          hinglish: 'Ye closure trap useState waale se related hai lekin effects mein zyada dangerous hai kyunki effects long-running hote hain (timers, intervals).\n\nKya hota hai: useEffect(() => { setInterval(() => { setCount(count + 1) }, 1000) }, [])  - empty deps matlab effect sirf ek baar chalta hai, mount pe. Us time count = 0 hai. setInterval ka callback ek closure hai jo count = 0 ko permanently "yaad" kar leta hai. Har second count + 1 = 0 + 1 = 1 set hota hai  - counter 1 pe atka rahega!\n\nWhy? Kyunki JavaScript closures kaam aise karte hain  - function apne surrounding scope ki variables ko capture karta hai AT THE TIME OF CREATION. Interval ka callback mount time pe create hua jab count = 0 tha  - toh count hamesha 0 rahega us callback ke liye.\n\nDo fixes hain:\n1. Functional update: setCount(prev => prev + 1)  - prev hamesha latest value deta hai, closure pe depend nahi karta.\n2. Dependency array mein count daalo  - lekin tab har change pe interval clear aur recreate hoga, jo functional update se zyada messy hai.\n\nInterview mein ye question aata hai  - "ye timer kyun kaam nahi kar raha?" Code dekhke closure trap identify karna aur fix batana  - ye senior level skill hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `function Timer() {\n  const [count, setCount] = useState(0);\n\n  useEffect(() => {\n    const id = setInterval(() => {\n      console.log(count); // ❌ Always logs 0! Stale closure.\n      setCount(count + 1); // ❌ Always sets to 1!\n    }, 1000);\n    return () => clearInterval(id);\n  }, []); // empty deps → captures count = 0 forever\n\n  // FIX: use functional update\n  useEffect(() => {\n    const id = setInterval(() => {\n      setCount(prev => prev + 1); // ✅ Always reads latest\n    }, 1000);\n    return () => clearInterval(id);\n  }, []);\n}`,
          highlights: [6, 7, 10, 15],
          caption: 'Functional updates bypass the closure trap by reading the latest state',
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'useEffect synchronizes your component with an external system. Always include a cleanup function for subscriptions, timers, and event listeners. Use the dependency array to control when the effect re-runs.',
          hinglish: 'useEffect ka summary teen pillars pe tikka hai:\n\n1. PURPOSE: External systems ke saath sync karna (API, DOM, timers, subscriptions). Agar kuch purely React ke andar ho raha hai (state derive karna, props transform karna) toh useEffect ki zaroorat nahi  - directly render mein karo.\n\n2. CLEANUP: Jo bhi setup karo, uska cleanup likho. addEventListener kiya? removeEventListener likho. setInterval kiya? clearInterval likho. subscribe kiya? unsubscribe likho. Ye production app aur toy app mein fark hai.\n\n3. DEPENDENCIES: Honest raho dependency array mein. Jo values effect use karta hai, wo sab dependencies mein daalo. ESLint pe bharosa karo. Agar dependency daalne se infinite loop aa raha hai, toh approach galat hai  - dependency hatana fix nahi hai, approach change karna fix hai.\n\nYe teen cheezein interviews mein repeatedly test hoti hain. Agar ye clear hain toh useEffect ke 90% questions handle kar sakte ho.',
        },
      ],
    },
    {
      id: 'ch2-s4',
      title: 'Component Lifecycle Mapping',
      content: [
        {
          type: 'text',
          markdown: `If you've seen class component lifecycle methods (or get asked about them in interviews), here's how they map to hooks:`,
          hinglish: 'Class components mein lifecycle teen phases mein split tha  - mounting (component pehli baar screen pe aaya), updating (props/state badle), unmounting (component screen se hata). Har phase ka apna method tha: componentDidMount, componentDidUpdate, componentWillUnmount.\n\nProblem ye thi ki RELATED logic teen alag methods mein bikhar jaati thi. Example: agar userId change hone pe data fetch karna hai, toh componentDidMount mein initial fetch, componentDidUpdate mein "agar userId badla toh dobara fetch", componentWillUnmount mein cleanup  - TEEN jagah SAME concern ka code!\n\nHooks ne ye fix kiya  - ek useEffect mein mount + update + unmount TEEN phases handle hote hain. useEffect(() => { fetchUser(id); return () => cancel(); }, [id])  - mount pe fetch, id change pe cleanup + re-fetch, unmount pe final cleanup. Sab EK jagah, EK mental model.\n\nInterview mein ye mapping zaroor puchte hain, especially agar interviewer experienced hai aur class components ke time se kaam kar raha hai. Ye mapping jaanke dikhao toh interviewer ko lagega tum dono paradigms samajhte ho.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// === MOUNT ===\n// Class: componentDidMount()\n// Hook equivalent:\nuseEffect(() => {\n  // runs once after first render\n  console.log('Component mounted');\n}, []); // ← empty deps = mount only\n\n// === UPDATE ===\n// Class: componentDidUpdate(prevProps, prevState)\n// Hook equivalent:\nuseEffect(() => {\n  // runs after every render where userId changed\n  console.log(\`userId changed to \${userId}\`);\n}, [userId]); // ← runs when userId changes\n\n// === UNMOUNT ===\n// Class: componentWillUnmount()\n// Hook equivalent:\nuseEffect(() => {\n  return () => {\n    // cleanup runs on unmount\n    console.log('Component will unmount');\n  };\n}, []); // ← empty deps = cleanup only on unmount\n\n// === COMBINED: mount + update + unmount ===\nuseEffect(() => {\n  const sub = subscribe(userId);\n  return () => unsubscribe(sub); // cleanup previous\n}, [userId]);\n// Mount: subscribes to initial userId\n// Update: unsubscribes old, subscribes new userId\n// Unmount: unsubscribes final userId`,
          animated: true,
          steps: [
            { lines: [1, 2, 3, 4, 5, 6, 7], annotation: 'componentDidMount → useEffect with empty deps []' },
            { lines: [9, 10, 11, 12, 13, 14, 15], annotation: 'componentDidUpdate → useEffect with specific deps' },
            { lines: [17, 18, 19, 20, 21, 22, 23, 24, 25], annotation: 'componentWillUnmount → cleanup function in useEffect with []' },
            { lines: [27, 28, 29, 30, 31], annotation: 'In practice, one useEffect often handles all three phases together' },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'Interview tip: Don\'t think in lifecycle terms. Think in synchronization terms. "This effect keeps X in sync with Y." That mindset leads to correct dependency arrays naturally.',
          hinglish: 'Ye tip gold hai interviews ke liye. Jab interviewer puche "ye useEffect kya kar raha hai?"  - toh mat bolo "ye mount pe chalta hai." Bolo "ye document title ko message count ke saath SYNC rakh raha hai."\n\nKyun? Kyunki "mount pe chalta hai" implementation detail hai  - ye nahi batata ki WHY ye effect exist karta hai. "Sync rakh raha hai" batata hai ki ye effect KIS PURPOSE ke liye hai.\n\nYe mental model dependencies bhi sahi rakhta hai. Agar effect document title ko count ke saath sync kar raha hai, toh naturally dependency array mein [count] hoga. Agar effect user data ko userId ke saath sync kar raha hai, toh [userId] hoga. Purpose clear ho toh dependencies apne aap clear ho jaati hain.\n\nReact team (specifically Dan Abramov) ne ye mental model officially recommend kiya hai. Interview mein ye approach dikhao toh interviewer ko lagega ki tum React ko DEEPLY samajhte ho.',
        },
        {
          type: 'text',
          markdown: `### Class vs Hooks Side-by-Side`,
          hinglish: 'Ab side-by-side comparison dekho aur feel karo ki hooks ne code quality mein kitna fark laaya. Class mein fetchUser logic TEEN jagah bikhri hai  - componentDidMount mein initial call, componentDidUpdate mein "agar id badla toh dobara call", componentWillUnmount mein cancelled flag. Hooks mein ye SAARI logic EK useEffect mein hai.\n\nIsse "colocation" bolte hain  - related code ek jagah rakhna. Jab bug aaye toh ek jagah dekho, ek jagah fix karo. Class mein bug fix karte waqt teen methods synchronize rakhne padte the  - ek mein fix kiya, doosre mein bhool gaye, nayi bug ban gayi.\n\nAur hooks composable hain  - tum is poore useEffect logic ko ek custom hook (useFetchUser) mein wrap kar sakte ho aur kisi bhi component mein reuse kar sakte ho. Class mein ye itna clean nahi tha  - Higher Order Components ya render props use karne padte the jo "wrapper hell" create karte the.',
        },
        {
          type: 'code-comparison',
          language: 'tsx',
          before: {
            code: `class UserProfile extends React.Component {\n  state = { user: null, loading: true };\n\n  componentDidMount() {\n    this.fetchUser(this.props.id);\n  }\n\n  componentDidUpdate(prevProps) {\n    if (prevProps.id !== this.props.id) {\n      this.fetchUser(this.props.id);\n    }\n  }\n\n  componentWillUnmount() {\n    this.cancelled = true;\n  }\n\n  async fetchUser(id) {\n    this.setState({ loading: true });\n    const user = await api.getUser(id);\n    if (!this.cancelled) {\n      this.setState({ user, loading: false });\n    }\n  }\n\n  render() {\n    /* ... */\n  }\n}`,
            label: 'Class Component',
          },
          after: {
            code: `function UserProfile({ id }) {\n  const [user, setUser] = useState(null);\n  const [loading, setLoading] = useState(true);\n\n  useEffect(() => {\n    let cancelled = false;\n    setLoading(true);\n\n    api.getUser(id).then(data => {\n      if (!cancelled) {\n        setUser(data);\n        setLoading(false);\n      }\n    });\n\n    return () => { cancelled = true; };\n  }, [id]);\n\n  return /* ... */;\n}`,
            label: 'Function Component with Hooks',
          },
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'The hook version is shorter and handles mount + update + unmount in a single useEffect. The logic is colocated instead of split across three lifecycle methods.',
          hinglish: 'Hooks ne React development fundamentally change kar diya. Chhote code size ke alawa bhi bohot fayde hain:\n\n1. Logic sharing: Custom hooks bana sakte ho (useFetch, useAuth, useDebounce) jo stateful logic share karte hain across components  - class mein ye HOC/render props se karna padta tha jo complex aur hard to debug tha.\n\n2. No "this" confusion: Class mein this.state, this.props, this.handleClick  - aur bind karna bhoolna sabse common bug tha. Functions mein koi this nahi, closures naturally kaam karti hain.\n\n3. Better tree-shaking: Unused hooks dead code elimination mein easily hat jaate hain, class methods nahi.\n\nInterview mein agar puche "class vs hooks  - kyun hooks better hain?" toh ye teen points do: colocation of related logic, easy logic sharing via custom hooks, aur no this binding issues. Lekin ye bhi add karo ki class components abhi bhi kaam karte hain  - React ne unhe deprecate nahi kiya, ErrorBoundary abhi bhi class mein hi likhni padti hai.',
        },
      ],
    },
    {
      id: 'ch2-s5',
      title: 'Strict Mode Behavior',
      content: [
        {
          type: 'text',
          markdown: `In development, React wraps your app in \`<React.StrictMode>\`, which **intentionally double-invokes** certain functions to help you find bugs:\n\n- Component function bodies (double render)\n- useState initializer functions\n- useEffect setup + cleanup (runs setup, cleanup, setup)\n- useReducer reducers\n\nThis only happens in **development mode**  - production builds run everything once.`,
          hinglish: 'StrictMode React ka built-in bug detector hai  - ye sirf DEVELOPMENT mein active hota hai, production build mein koi effect nahi hota. Ye jaanboojhkar tumhare components aur effects ko DO BAAR chalaata hai taaki impure code aur missing cleanup pakad sake.\n\nSocho jaise airline pilots ko flight se pehle checklist do baar verify karni hoti hai  - ek baar pilot kare, ek baar co-pilot. Agar dono baar same result nahi aaya, toh kuch galat hai. StrictMode bhi wahi karta hai  - component do baar render karke dekhta hai ki result same hai ya nahi.\n\nKyun do baar? Kyunki agar tumhara component pure hai (same input pe same output), toh do baar chalne se koi fark nahi padega. Lekin agar render mein side effect hai (global variable modify kar rahe ho, array mein push kar rahe ho), toh do baar chalne se bug dikhai dega  - array mein double entries, counter double increment, etc.\n\nBohot beginners StrictMode ko hata dete hain kyunki "useEffect do baar chal raha hai"  - ye GALAT hai. StrictMode tumhari problem expose kar raha hai, create nahi kar raha. Problem tumhare code mein hai  - fix karo, StrictMode mat hatao.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `function App() {\n  console.log('Render!'); // Logs TWICE in dev with StrictMode\n\n  const [count, setCount] = useState(() => {\n    console.log('Init!'); // Logs TWICE in dev\n    return 0;\n  });\n\n  useEffect(() => {\n    console.log('Effect setup'); // Runs TWICE in dev\n    const conn = createConnection();\n    conn.connect();\n    return () => {\n      console.log('Effect cleanup'); // Runs between the two setups\n      conn.disconnect();\n    };\n  }, []);\n\n  return <div>{count}</div>;\n}\n\n// Dev console output:\n// Render!\n// Render!\n// Init!\n// Init!\n// Effect setup\n// Effect cleanup  ← StrictMode cleans up...\n// Effect setup    ← ...and re-runs the effect`,
          animated: true,
          steps: [
            { lines: [2], annotation: 'Component function is called twice to detect impure renders' },
            { lines: [4, 5, 6], annotation: 'Initializer called twice to detect side effects in it' },
            { lines: [9, 10, 11, 12, 13, 14, 15, 16, 17], annotation: 'Effect runs → cleanup → runs again to verify cleanup works' },
            { lines: [22, 23, 24, 25, 26, 27, 28, 29], annotation: 'The actual dev console output  - don\'t panic, it\'s intentional!' },
          ],
        },
        {
          type: 'text',
          markdown: `### What Strict Mode Catches\n\nThe double invocation reveals bugs like:`,
          hinglish: 'Har bug category samjho detail mein:\n\n1. Missing cleanup: Tumne useEffect mein WebSocket connect kiya lekin disconnect nahi kiya. StrictMode mein effect do baar chalega  - do connections ban jayengi. Console mein clearly dikhega "connected" do baar  - indicator ki cleanup missing hai.\n\n2. Impure rendering: Tumne component ke bahar ek array banaya aur render mein usme push kar rahe ho. StrictMode mein do baar render hoga  - array mein double items aa jayenge. Ye batata hai ki render function pure nahi hai.\n\n3. Non-idempotent effects: Tumhara effect ek global counter increment karta hai. Ek baar chale toh counter = 1, do baar chale toh counter = 2. Results different hain  - ye indicate karta hai ki effect idempotent nahi hai (multiple baar safely nahi chal sakta).\n\n4. Stale ref mutations: Render ke during ref.current modify kar rahe ho instead of useEffect mein. StrictMode double render se inconsistency expose hoti hai.\n\nYe sab bugs production mein SUBTLE hote hain  - user randomly disconnect ho jaata hai, data duplicate dikh jaata hai, counter galat ho jaata hai. StrictMode inhe development mein hi loud bana deta hai.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Missing cleanup**  - If your effect subscribes to something but doesn\'t unsubscribe, the double-run makes it obvious (you\'ll see duplicate subscriptions)',
            '**Impure rendering**  - If your component has side effects during render (modifying a global, pushing to an array), the double-render makes the bug visible',
            '**Non-idempotent effects**  - If running your effect twice produces different results than running it once, you have a bug that Strict Mode exposes',
            '**Stale ref mutations**  - If you\'re mutating refs during render instead of in effects, double-render catches it',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          text: 'If your app behaves differently in Strict Mode vs without it, you have a bug. Fix the bug, don\'t remove StrictMode. The double invocation simulates a user navigating away and coming back  - your component should handle that gracefully.',
          hinglish: 'StrictMode ka double invocation actually ek REAL scenario simulate karta hai  - React 18 mein Offscreen API (ab Activity API) aa raha hai jismein component background mein ja sakta hai (tab switch karne pe) aur wapas aa sakta hai. Iska matlab hai mount → unmount → remount ACTUALLY production mein hoga.\n\nAgar tumhara component remount gracefully handle nahi karta (kyunki cleanup missing hai ya effect idempotent nahi hai), toh Offscreen API ke saath bugs aayenge. StrictMode aaj hi ye test kar raha hai future-proofing ke liye.\n\nSocho StrictMode ek strict teacher hai  - abhi toh mushkil lagta hai lekin exam mein (production mein) marks aayenge. Jo students (developers) StrictMode ko seriously lete hain, unka code production mein robust hota hai.\n\nPractical tip: agar StrictMode mein kuch toot raha hai, check karo: (1) kya cleanup function likha hai? (2) kya effect do baar chalne pe same result deta hai? (3) kya render pure hai (no side effects)? In teen checks se 95% StrictMode issues solve ho jaate hain.',
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'Interview question: "Why does my useEffect run twice?"  - Because of StrictMode in development. It verifies your cleanup function works correctly. If your effect breaks from running twice, you\'re missing proper cleanup.',
          hinglish: 'Ye interview mein guaranteed question hai, especially jab React 18 discuss ho. Perfect answer structure:\n\n"useEffect development mein do baar isliye chalta hai kyunki React.StrictMode intentionally effect ko run → cleanup → re-run karta hai. Ye verify karta hai ki cleanup function correctly implemented hai. Production mein ye nahi hota  - sirf development mein hota hai as a debugging aid."\n\nPhir add karo: "Agar effect do baar chalne se app break ho rahi hai, toh iska matlab hai ki ya toh cleanup missing hai, ya effect idempotent nahi hai. Fix ye hai ki proper cleanup likho  - removeEventListener, clearInterval, cancel fetch  - taaki effect safely multiple baar chal sake."\n\nBonus mein mention karo: "Ye React ki future Offscreen/Activity API ke liye bhi preparation hai jahan components background mein jaake wapas aa sakte hain  - toh mount-unmount-remount gracefully handle hona zaroori hai."\n\nYe three-part answer (kya ho raha hai, kyun ho raha hai, future relevance) interviewer ko bohot impress karta hai.',
        },
      ],
    },
  ],
}
