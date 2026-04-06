import type { Chapter } from '../types'

export const chapter7: Chapter = {
  id: 'ch7',
  number: 7,
  title: 'React Internals',
  subtitle: 'Virtual DOM, Fiber & Reconciliation',
  estimatedMinutes: 10,
  icon: '🔬',
  sections: [
    {
      id: 'ch7-s1',
      title: 'Virtual DOM',
      content: [
        {
          type: 'text',
          markdown: `The Virtual DOM is one of the most misunderstood concepts in React. Let's cut through the confusion.\n\nThe Virtual DOM is simply a **plain JavaScript object** that describes the UI. It's a lightweight representation of the real DOM. When you write JSX, React creates these objects  - not actual DOM nodes.`,
          hinglish: 'Virtual DOM ko aise samajh  - tu Word document edit kar raha hai, lekin directly printer pe nahi bhej raha har change ke baad. Pehle ek draft copy pe changes karta hai, phir final mein sirf jo badla wo update karta hai.\n\nReact mein bhi yahi hota hai. Jab state change hoti hai, React ek naya Virtual DOM tree banata hai  - ye sirf plain JavaScript objects hain, bahut lightweight. Har JSX element ek object ban jaata hai jisme type, props, aur children hote hain. Ye koi special browser API nahi hai, ye sirf JS ka data structure hai.\n\nPhir React purane tree ko naye tree se compare karta hai  - isko "diffing" kehte hain. Aur sirf jo nodes actually change hue hain, unhe real DOM mein update karta hai  - isko "reconciliation" kehte hain. Ye process bahut efficient hai kyunki JavaScript objects pe operations bahut fast hote hain compared to actual DOM manipulations.\n\nInterview mein aksar puchte hain "Virtual DOM kya hai?"  - galat jawab hai "ye DOM ka copy hai jo fast hai." Sahi jawab hai "ye ek programming concept hai jisme UI ka lightweight JavaScript representation maintain kiya jaata hai, aur changes ko batch karke efficiently real DOM mein apply kiya jaata hai." Ye distinction samajhna zaroori hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// This JSX:\n<div className="card">\n  <h1>Hello</h1>\n  <p>World</p>\n</div>\n\n// Becomes this JavaScript object (Virtual DOM node):\n{\n  type: 'div',\n  props: {\n    className: 'card',\n    children: [\n      {\n        type: 'h1',\n        props: { children: 'Hello' }\n      },\n      {\n        type: 'p',\n        props: { children: 'World' }\n      }\n    ]\n  }\n}`,
          animated: true,
          steps: [
            { lines: [1, 2, 3, 4, 5], annotation: 'JSX is syntactic sugar  - it compiles to createElement calls' },
            { lines: [8, 9, 10, 11], annotation: 'Each element becomes a plain JS object with type and props' },
            { lines: [12, 13, 14, 15, 16, 17, 18, 19, 20, 21], annotation: 'Children are nested objects  - it\'s a tree of JS objects, not DOM nodes' },
          ],
        },
        {
          type: 'text',
          markdown: `### Why Not Just Update the Real DOM Directly?\n\nThe real DOM is **expensive** to manipulate. Every DOM mutation can trigger layout recalculation, style computation, and repaint. Batching and minimizing DOM updates is critical for performance.\n\nReact's strategy:\n1. Build a new virtual DOM tree (cheap  - just JS objects)\n2. **Diff** the new tree against the previous one\n3. Compute the **minimum set of real DOM changes** needed\n4. Apply those changes in one batch`,
          hinglish: 'Socho tumhare ghar mein ek painting hai deewar pe. Agar tumhe sirf ek corner ka color badalna hai, toh kya tum poori deewar tod ke naya plaster karoge? Nahi na  - sirf us corner ko touch-up karoge. Real DOM direct manipulate karna waise hi hai jaise poori deewar todna  - browser ko har baar layout recalculate karna padta hai (reflow), styles dubara compute karni padti hain, aur pixels dubara paint karne padte hain. Ye sab milke "repaint and reflow" kehlaate hain aur ye bahut expensive operations hain.\n\nReact ka approach smart hai  - pehle ek rough draft banao (Virtual DOM), phir purane draft se compare karo, aur sirf jo actually badla hai wo real DOM mein apply karo. Isko "batching" kehte hain  - multiple changes ko ek saath ek batch mein apply karna instead of ek ek karke. Jaise 10 online orders ek delivery mein bhejna instead of 10 alag deliveries.\n\nInterview mein ye poochha jaata hai "Why not update the real DOM directly?"  - answer mein reflow, repaint, aur batching ka mention karo. Ye dikhata hai ki tumhe browser rendering pipeline ki samajh hai.',
        },
        {
          type: 'callout',
          variant: 'warning',
          text: 'Common interview mistake: "React is faster than the real DOM." Wrong! The Virtual DOM adds overhead. React is faster than NAIVE DOM manipulation (updating everything). A hand-optimized vanilla JS app can be faster  - but React gives you a great performance baseline with a much better developer experience.',
          hinglish: 'Ye sabse common interview trap hai  - interviewer test kar raha hai ki tumhari understanding superficial hai ya deep. Agar tum bol do "React fast hai kyunki Virtual DOM use karta hai" toh RED FLAG. Sach ye hai ki Virtual DOM ka apna overhead hai  - ek extra JS object tree banana, diff karna, ye sab free mein nahi hota.\n\nReact sirf us naive approach se fast hai jahan tum innerHTML se poora page replace kar dete ho. Ek experienced developer jo manually sirf zaruri DOM nodes ko update kare, wo React se bhi fast code likh sakta hai. Lekin wo approach scale nahi karta  - 1000 components ka app manually optimize karna nightmare hai.\n\nReact ka asli value ye hai ki wo tumhe declarative code likhne deta hai ("UI aisa dikhna chahiye") aur performance ka dhyan khud rakhta hai. Tum batao WHAT dikhna chahiye, React figure out karta hai HOW efficiently update karna hai. Ye tradeoff samjho  - perfect performance nahi milti, but GOOD ENOUGH performance milti hai with GREAT developer experience.\n\nInterview mein bolo: "Virtual DOM is not about speed, it is about abstraction. It lets us write declarative UIs while React handles the imperative DOM updates efficiently."',
        },
        {
          type: 'code-comparison',
          language: 'tsx',
          before: {
            code: `// Naive DOM update  - replace everything\ncontainer.innerHTML = renderApp();\n// Problem:\n// - Destroys and recreates ALL nodes\n// - Loses focus, scroll position, input state\n// - Triggers full layout recalculation`,
            label: 'Naive approach',
          },
          after: {
            code: `// React's approach  - surgical updates\n// 1. Build new virtual tree (JS objects)\n// 2. Diff against previous virtual tree\n// 3. Patch only what changed:\n//    - Update className on <div>\n//    - Replace text content of <p>\n//    - Add one new <li> to the list\n// Focus, scroll, input state preserved!`,
            label: 'React Virtual DOM',
          },
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'The Virtual DOM is a programming concept, not a magic speed boost. It\'s a lightweight JS object tree that React diffs to compute the minimal set of real DOM mutations. The value is declarative code with good-enough performance.',
          hinglish: 'Agar koi interview mein pooche "Virtual DOM explain karo ek line mein" toh bolo: "Virtual DOM ek lightweight JavaScript object tree hai jo UI ko represent karta hai. Jab state change hoti hai, React naya tree banata hai, purane se diff karta hai, aur minimum DOM mutations compute karke ek batch mein apply karta hai."\n\nLekin deep answer ke liye ye add karo: "Iska fayda ye hai ki developer declarative code likhta hai  - bas batao UI kaisa dikhna chahiye  - aur React efficiently figure out karta hai ki DOM mein kya change karna hai. Ye ek programming concept hai, koi magic speed boost nahi. Trade-off ye hai ki thoda overhead lagta hai Virtual DOM maintain karne mein, lekin developer productivity aur code maintainability ka benefit bahut zyada milta hai."\n\nYe concept React ka foundation hai  - iske bina reconciliation, Fiber, aur concurrent rendering samajh mein nahi aayegi. Isliye pehle ye pakka karo.',
        },
      ],
    },
    {
      id: 'ch7-s2',
      title: 'Reconciliation Algorithm',
      content: [
        {
          type: 'text',
          markdown: `When state or props change, React needs to figure out what changed in the virtual DOM tree. A full tree diff is O(n³)  - far too expensive. React uses **two heuristics** to achieve O(n) diffing:`,
          hinglish: 'Socho tumhare paas do phone contacts lists hain  - ek purani aur ek nayi. Tumhe dhundna hai ki kya badla. Agar tum har contact ko har doosre contact se compare karo toh O(n3) lagega  - 1000 contacts ke liye 1 billion comparisons! Impossible.\n\nReact ne do smart assumptions lagaye jo real-world mein 99% sahi hote hain: (1) Agar element ka type badal gaya (div se span), toh poora subtree alag maano  - rebuild karo. (2) Agar list mein items hain toh "key" prop se identify karo kaun same hai aur kaun naya. In do rules se React O(n) mein diff kar leta hai  - matlab 1000 nodes ke liye sirf 1000 comparisons.\n\nYe interview mein direct poochha jaata hai: "React ka diffing algorithm O(n) kaise hai?" Agar tum ye do heuristics bol do with examples, interviewer impress hoga kyunki zyaadatar candidates sirf "Virtual DOM fast hai" bol ke ruk jaate hain.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Different types produce different trees.** If an element changes from `<div>` to `<span>`, React tears down the entire subtree and rebuilds it from scratch.',
            '**Keys identify elements across renders.** The `key` prop tells React which children in a list are "the same" element, even if their position changed.',
          ],
        },
        {
          type: 'text',
          markdown: `### Same Type Elements\n\nWhen React sees two elements of the **same type**, it keeps the DOM node and only updates the changed attributes:`,
          hinglish: 'Jab React dekhta hai ki purane tree mein bhi div hai aur naye mein bhi div hai  - same type  - toh wo DOM node ko destroy nahi karta. Sirf jo attributes/props badle hain unhe update karta hai. Jaise tumhara ghar wahi rehta hai, bas deewar ka paint change ho gaya ya curtains badle.\n\nUnder the hood React props ka shallow comparison karta hai  - className badla? Update karo. style badla? Style object ke andar diff karo aur sirf changed properties update karo. Children badle? Recursively unpe bhi same algorithm chalao.\n\nYe bahut efficient hai kyunki DOM node create karna expensive hai (browser ko memory allocate karni padti hai, event listeners attach karne padte hain), lekin existing node pe setAttribute ya style change karna relatively cheap hai. Isliye React pehle check karta hai "kya main existing node reuse kar sakta hoon?"  - aur same type hone pe reuse karta hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Same type  - React updates attributes on existing DOM node\n\n// Before:\n<div className="old" style={{ color: 'red' }} />\n\n// After:\n<div className="new" style={{ color: 'blue' }} />\n\n// React does:\n// domNode.className = 'new'\n// domNode.style.color = 'blue'\n// The DOM node itself is KEPT  - only attributes change`,
          highlights: [4, 7, 10, 11],
          caption: 'Same type = keep the DOM node, update changed props',
        },
        {
          type: 'text',
          markdown: `### Different Type Elements\n\nWhen the type changes, React **destroys the old tree** completely  - including all state and DOM nodes  - and builds a new one:`,
          hinglish: 'Ye bahut important concept hai aur interview mein tricky scenarios mein poochha jaata hai. Agar parent element ka type badal gaya  - jaise div se span ho gaya  - toh React assume karta hai ki andar ka sab kuch bhi alag hoga. Toh poora purana subtree unmount ho jaata hai (componentWillUnmount / cleanup functions chalte hain), saari state reset ho jaati hai, aur naya tree scratch se mount hota hai.\n\nSocho aise  - agar building ka foundation hi badal gaya, toh andar ke rooms reuse karna risky hai. Better hai poori building tod ke nayi banao. Isliye agar tumhare component ke andar ek Counter hai jisme count = 5 tha, aur parent div se span ho gaya, toh Counter ki state 0 pe reset ho jaayegi kyunki wo naya instance hai.\n\nYe ek common bug bhi hai  - kabhi kabhi developers accidentally parent ka type badal dete hain (conditional rendering mein) aur child components ki state unexpectedly reset ho jaati hai. Agar interview mein "state reset kyun ho rahi hai?" wala question aaye, toh ye reconciliation rule check karo pehle.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Different type  - React destroys and rebuilds the entire subtree\n\n// Before:\n<div>\n  <Counter />  {/* has state: count = 5 */}\n</div>\n\n// After:\n<span>\n  <Counter />  {/* state is RESET to 0  - new instance! */}\n</span>\n\n// Changing <div> to <span> causes:\n// 1. Unmount old <div> and ALL children (Counter loses state)\n// 2. Mount new <span> and ALL children (Counter starts fresh)`,
          animated: true,
          steps: [
            { lines: [4, 5, 6], annotation: 'Counter has accumulated state (count = 5)' },
            { lines: [9, 10, 11], annotation: 'Parent changed from div to span  - Counter is destroyed and remounted' },
            { lines: [14, 15], annotation: 'All state inside the old subtree is lost  - this is by design' },
          ],
        },
        {
          type: 'text',
          markdown: `### Keys in Lists  - The Critical Interview Topic\n\nWithout keys, React matches list children by **index**. This breaks when items are reordered, inserted, or removed:`,
          hinglish: 'Keys React ka sabse misunderstood aur sabse zyada interview mein poochha jaane wala topic hai. Bina keys ke React list children ko index (position) se match karta hai  - [0] se [0], [1] se [1]. Ab socho agar list ke start mein ek naya item add hua, toh har index pe alag item aa gaya  - React sochega SAB kuch badal gaya aur poore list ko re-render karega!\n\nKeys lagane se React har item ko uski unique identity se pehchanta hai, chahe position kahi bhi chali jaaye. Jaise school mein roll number se nahi, Aadhaar card se identify karna  - chahe baccha kisi bhi bench pe baithe, pehchaan wahi rahegi.\n\nIndex ko key ki tarah use karna ek classic mistake hai: key={index}. Ye tab theek hai jab list static ho aur kabhi reorder na ho. Lekin agar items add, remove, ya reorder hote hain toh index-based keys se bugs aayenge  - wrong items mein wrong state dikhai degi (input fields mein galat text, checkboxes galat checked). Hamesha unique stable ID use karo jaise database ID ya UUID.\n\nInterview mein agar "key prop kyun zaroori hai?" poochhe toh bolo: "Keys help React identify which items in a list have changed, been added, or been removed, enabling efficient reconciliation without unnecessary re-renders."',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// List without proper keys  - React matches by position\n\n// Before:           After (prepend "Zara"):\n// [0] Alice         [0] Zara    ← React thinks "Alice → Zara" (update)\n// [1] Bob           [1] Alice   ← React thinks "Bob → Alice" (update)\n//                   [2] Bob     ← React thinks this is NEW (mount)\n\n// React updated 2 nodes and mounted 1 = 3 operations\n// Optimal would be: mount 1 new node at the start = 1 operation\n\n// With key={name}, React knows:\n// Alice is still Alice (keep)\n// Bob is still Bob (keep)\n// Zara is new (mount only Zara)\n// = 1 operation instead of 3`,
          caption: 'Keys let React track identity across renders  - critical for list performance',
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Reconciliation in one sentence: "Same type elements get updated in place; different types cause full subtree rebuilds; keys track identity in lists to enable optimal reordering." Nail this for interviews.',
          hinglish: 'Reconciliation ka poora mental model teen rules mein fit hota hai: (1) Same type elements = existing DOM node reuse karo, sirf changed props update karo. (2) Different type elements = purana subtree unmount karo, naya mount karo, saari state reset. (3) Keys = list mein identity track karo taaki React ko pata rahe kaun naya hai, kaun purana hai, kaun move hua hai.\n\nInterview mein ye teen rules confidently bol do with examples, aur bonus points ke liye add karo ki "React ye O(n) mein karta hai do heuristics ki wajah se, jabki generic tree diff O(n3) hota." Ye dikhata hai ki tumne sirf docs nahi padhe, tumne actually samjha hai ki React internally kaise decide karta hai ki DOM mein kya change karna hai.\n\nEk pro tip: agar interviewer pooche "component ki state unexpectedly reset kyun ho rahi hai?"  - toh pehla check karo ki kahin parent ka type toh nahi badal raha (rule 2), ya key toh nahi badal rahi. Ye reconciliation rules debugging mein bhi kaam aate hain, sirf theory nahi hain.',
        },
      ],
    },
    {
      id: 'ch7-s3',
      title: 'Fiber Architecture',
      content: [
        {
          type: 'text',
          markdown: `**Fiber** is React's internal reconciliation engine, introduced in React 16. It was a complete rewrite of the core algorithm.\n\n### The Problem Fiber Solved\n\nThe old reconciler (called "Stack") processed the entire component tree in a single, synchronous pass. If your tree had 10,000 components, the browser was blocked until all of them were processed. No animations, no user input, no scrolling  - the UI froze.\n\nFiber makes rendering **interruptible**. React can pause work, handle a user click, and come back to finish rendering later.`,
          hinglish: 'Fiber samajhne ke liye pehle problem samjho. Purana React (React 15 aur pehle) ka reconciler "Stack" tha  - wo recursion use karta tha. Matlab agar tumhara app mein 10,000 components hain, toh React ek function call mein poora tree process karta tha bina ruke. JavaScript single-threaded hai, toh jab tak ye kaam chalu hai, browser kuch aur nahi kar sakta  - na animation chalegi, na user ka click respond hoga, na scroll karega. UI literally freeze ho jaata tha.\n\nFiber ne ye fix kiya by converting recursive tree traversal into an iterative linked-list traversal. Har component ek "Fiber node" ban gaya  - ek JavaScript object jisme child, sibling, aur return (parent) pointers hain. Ab React ek ek node process karta hai, aur har node ke baad check karta hai "browser ko time chahiye kya?" Agar haan, toh kaam pause kar deta hai, browser ko animations aur user input handle karne deta hai, phir wapas aake baaki kaam karta hai.\n\nSocho aise  - pehle React ek non-stop train tha jo 10,000 stations pe bina ruke jaata tha. Fiber ne ise local train bana diya  - har station pe ruk sakti hai, passengers utar-chadh sakte hain (user interactions), phir aage chalti hai.\n\nInterview mein Fiber ka naam aksar aata hai. Key points yaad rakho: interruptible rendering, linked-list based traversal, priority-based scheduling, aur double buffering (current tree + work-in-progress tree).',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Conceptual: What a Fiber node looks like internally\ninterface FiberNode {\n  // Identity\n  type: string | Function;     // 'div', MyComponent, etc.\n  key: string | null;\n\n  // Tree structure (linked list, not array)\n  child: FiberNode | null;     // first child\n  sibling: FiberNode | null;   // next sibling\n  return: FiberNode | null;    // parent\n\n  // Work tracking\n  pendingProps: object;\n  memoizedProps: object;\n  memoizedState: object;\n\n  // Effect tracking\n  flags: number;               // what needs to happen (Placement, Update, Deletion)\n  subtreeFlags: number;        // bubbled-up flags from children\n\n  // Scheduling\n  lanes: number;               // priority "lanes" for this work\n  childLanes: number;          // priorities needed by children\n\n  // Double-buffering\n  alternate: FiberNode | null; // the "other" version (current ↔ work-in-progress)\n}`,
          animated: true,
          steps: [
            { lines: [3, 4, 5], annotation: 'Each component/element gets its own Fiber node' },
            { lines: [8, 9, 10], annotation: 'Linked list structure  - React can traverse one node at a time, then pause' },
            { lines: [17, 18], annotation: 'Flags track what DOM operations are needed' },
            { lines: [21, 22], annotation: 'Lanes = priority system. User input > animation > data fetch' },
            { lines: [25], annotation: 'Alternate points to the "other" version for double-buffering (current vs WIP)' },
          ],
        },
        {
          type: 'text',
          markdown: `### The Work Loop\n\nFiber processes the tree in a **work loop** that can be interrupted. Instead of recursing through the entire tree, it uses a while loop with a linked-list structure:`,
          hinglish: 'Work loop Fiber ka dil hai. Socho tum ek bada Excel spreadsheet fill kar rahe ho  - 10,000 rows. Recursive approach mein tum bina ruke saari rows fill karte, screen freeze. Work loop approach mein tum ek row fill karte ho, phir check karte ho "kya boss (browser) ko kuch kaam hai?" Agar haan, toh spreadsheet chhodo, boss ka kaam karo, phir wapas aao exactly jahan chhoda tha.\n\nYe possible isliye hai kyunki Fiber linked-list use karta hai, recursion nahi. Recursion mein agar tum beech mein ruke toh call stack mein position kho jaati hai  - wapas aana mushkil hai. Linked-list mein har node ke paas pointer hai next node ka, toh tum kahi bhi ruk sakte ho aur wapas exactly wahi se shuru kar sakte ho.\n\nTraversal order hai: pehle child pe jaao, phir sibling pe, phir parent ke sibling pe (uncle pe). Ye depth-first traversal hai lekin iterative form mein. Jab sab nodes process ho jaayein, tab commitRoot() call hota hai  - yaani sab computed changes ek saath real DOM mein apply hote hain. Render phase interruptible hai, lekin commit phase synchronous hai  - ek baar shuru hua toh bina ruke khatam hoga.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Simplified work loop (conceptual)\nfunction workLoop(deadline) {\n  let nextUnitOfWork = getNextFiber();\n\n  // Process fibers one at a time\n  while (nextUnitOfWork && deadline.timeRemaining() > 1) {\n    nextUnitOfWork = performUnitOfWork(nextUnitOfWork);\n  }\n\n  // If there's more work, yield to the browser\n  if (nextUnitOfWork) {\n    requestIdleCallback(workLoop);  // come back later\n  } else {\n    commitRoot(); // all work done  - apply to DOM in one batch\n  }\n}\n\nfunction performUnitOfWork(fiber) {\n  // 1. Do the work for this fiber (render the component)\n  // 2. Return the next fiber to process:\n  //    - child (go deeper)\n  //    - sibling (go sideways)\n  //    - parent's sibling (go up and sideways)\n  if (fiber.child) return fiber.child;\n  let current = fiber;\n  while (current) {\n    if (current.sibling) return current.sibling;\n    current = current.return;  // go up to parent\n  }\n  return null; // tree complete\n}`,
          animated: true,
          steps: [
            { lines: [6], annotation: 'Check if there\'s time remaining before processing the next fiber' },
            { lines: [7], annotation: 'Process one fiber at a time  - render one component' },
            { lines: [12], annotation: 'If out of time, schedule to continue later  - browser can handle events' },
            { lines: [14], annotation: 'Only when ALL fibers are processed, apply changes to the real DOM' },
            { lines: [24, 25, 26, 27, 28], annotation: 'Traversal order: child → sibling → uncle. Linked list enables this without recursion.' },
          ],
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Fiber\'s key innovation: converting the recursive tree traversal into an interruptible linked-list traversal. Each "unit of work" is one component. React can pause between units to keep the browser responsive.',
          hinglish: 'Fiber ka core innovation ek line mein: "Recursive tree traversal ko interruptible linked-list traversal mein convert kiya." Har component ek "unit of work" hai  - React ek unit process karta hai, check karta hai browser ko time chahiye kya, aur accordingly pause ya continue karta hai.\n\nIska practical impact ye hai ki chahe tumhara app mein 50,000 components bhi hon, user ka button click ya typing kabhi block nahi hogi. React background mein rendering karega aur urgent kaam (user input) aaye toh turant pause karke pehle wo handle karega.\n\nInterview mein agar "Fiber kya hai?" poochhe toh ye bolo: "Fiber is React 16+ internal reconciliation engine that uses a linked-list based architecture to make rendering interruptible. Each component becomes a fiber node, and React processes them one at a time in a work loop, yielding to the browser between units of work to keep the UI responsive." Ye answer 90% candidates se better hoga.',
        },
      ],
    },
    {
      id: 'ch7-s4',
      title: 'Rendering Phases',
      content: [
        {
          type: 'text',
          markdown: `React's work happens in two distinct phases. Understanding this split is essential for knowing when your code runs and what's safe to do.\n\n### Phase 1: Render Phase (interruptible)\nReact traverses the component tree, calls your component functions, and builds a list of changes needed. **No DOM mutations happen here.** This phase can be paused, aborted, or restarted.\n\n### Phase 2: Commit Phase (synchronous)\nReact applies all the computed changes to the real DOM in one batch. This phase is **synchronous and cannot be interrupted**  - the browser doesn't update between DOM mutations.`,
          hinglish: 'Ye concept samajhna CRITICAL hai  - interview mein direct poochha jaata hai aur bahut saare subtle bugs isi ki wajah se hote hain. React ka kaam do phases mein hota hai, aur dono ka behavior bilkul alag hai.\n\nRender Phase: React tumhare component functions ko call karta hai, hooks execute hota hai, aur ye figure out karta hai "DOM mein kya change karna hai." Lekin ABHI TAK DOM ko touch nahi kiya! Ye phase interruptible hai  - React ise pause kar sakta hai, restart kar sakta hai, ya bilkul abort kar sakta hai. Isliye tumhara component function PURE hona chahiye  - koi side effects nahi (no API calls, no DOM manipulation, no timers).\n\nCommit Phase: Jab render phase complete ho jaaye, React sab computed changes ek saath real DOM mein apply karta hai. Ye phase SYNCHRONOUS hai  - ek baar shuru hua toh bina ruke khatam hoga. Iske baad useLayoutEffect chalta hai (paint se pehle), phir browser paint karta hai, phir useEffect chalta hai (paint ke baad).\n\nSocho aise  - render phase hai architect ka blueprint banana (ye tod sakta hai, dubara bana sakta hai). Commit phase hai construction crew ka ek raat mein building bana dena  - beech mein nahi ruk sakte.\n\nInterview mein common question: "Kya render phase mein side effects kar sakte hain?" Answer: "NAHI! Render phase restartable hai, toh side effects multiple baar execute ho sakte hain. Side effects useEffect mein rakho ya event handlers mein."',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// What runs in each phase:\n\n// === RENDER PHASE (can run multiple times!) ===\nfunction MyComponent({ data }) {\n  // Component body  - called during render phase\n  const processed = expensiveComputation(data);  // runs here\n  const [state, setState] = useState(0);          // hooks run here\n  const memo = useMemo(() => transform(data), [data]); // runs here\n\n  // Must be PURE  - no side effects!\n  // ❌ Don't: mutate DOM, set timers, make API calls\n  // ✅ Do: compute values, call hooks, return JSX\n\n  return <div>{processed}</div>; // returns virtual DOM\n}\n\n// === COMMIT PHASE (runs once, synchronously) ===\n// 1. React mutates the real DOM\n// 2. useLayoutEffect fires (synchronous, before paint)\n// 3. Browser paints the screen\n// 4. useEffect fires (asynchronous, after paint)`,
          animated: true,
          steps: [
            { lines: [4, 5, 6, 7, 8], annotation: 'Render phase: React calls your function to get the JSX. Must be pure!' },
            { lines: [10, 11], annotation: 'No side effects in the render phase  - it might run multiple times' },
            { lines: [18], annotation: 'Commit phase: React applies DOM changes' },
            { lines: [19, 20, 21], annotation: 'Effects fire in order: useLayoutEffect → paint → useEffect' },
          ],
        },
        {
          type: 'text',
          markdown: `### Double Buffering\n\nReact maintains **two fiber trees** at all times:\n\n- **Current tree**  - represents what's currently on screen\n- **Work-in-progress (WIP) tree**  - being built during the render phase\n\nWhen the WIP tree is complete, React **swaps** them in the commit phase. The old current becomes the base for the next WIP tree. This is the same technique used in video game rendering (double buffering / back buffer).`,
          hinglish: 'Double buffering gaming se aayi concept hai. Video games mein do frame buffers hote hain  - ek screen pe dikh raha hai (front buffer), doosra background mein next frame render kar raha hai (back buffer). Jab back buffer ready ho jaaye, dono swap ho jaate hain. Isliye screen pe kabhi half-rendered frame nahi dikhta.\n\nReact mein bhi exactly yahi hota hai. Do fiber trees hain: Current tree (jo abhi screen pe hai) aur Work-in-Progress tree (jo background mein ban raha hai). Jab WIP tree complete ho jaaye aur commit phase mein sab DOM changes apply ho jaayein, toh React WIP tree ko current bana deta hai aur purana current tree next render ke liye base ban jaata hai. Har fiber node ke paas ek "alternate" pointer hai jo doosre tree ke corresponding node ko point karta hai.\n\nIska fayda ye hai ki agar render phase mein kuch galat ho jaaye (error aaye, ya higher priority kaam aa jaaye), toh React WIP tree chhod sakta hai bina current tree ko affect kiye. User ko screen pe koi flicker ya half-update nahi dikhega. Ye consistency guarantee hai jo double buffering deti hai.\n\nInterview mein ye advanced topic hai  - agar interviewer Fiber ke baare mein deep dive kare toh double buffering mention karo. Ye dikhata hai ki tum internal architecture samajhte ho.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Double buffering concept:\n\n//  CURRENT TREE          WIP TREE (being built)\n//  (on screen)           (in memory)\n//\n//      App                   App*\n//     /   \\                 /   \\\n//   Nav   Main            Nav   Main*    ← Main changed\n//         / \\                   / \\\n//     List  Detail         List* Detail  ← List re-rendered\n//\n// After commit:\n//  - WIP becomes the new CURRENT\n//  - Old CURRENT becomes the base for next WIP\n//  - Each fiber's "alternate" pointer links to its counterpart`,
          caption: 'React builds the new tree while the old one is still on screen  - no flicker',
        },
        {
          type: 'callout',
          variant: 'warning',
          text: 'Because the render phase can run multiple times (it\'s interruptible and restartable), your component function and useMemo callbacks must be pure. Side effects belong in useEffect (after commit) or event handlers.',
          hinglish: 'Ye React ka golden rule hai aur ye samajhna bahut zaroori hai ki KYUN. Render phase interruptible hai  - React tumhare component ko call kar sakta hai, beech mein rok sakta hai, aur DUBARA call kar sakta hai. Agar tumne render mein API call ki ya DOM mutate kiya, toh wo side effect do baar ya teen baar execute ho sakta hai! Isliye React Strict Mode mein components ko intentionally do baar render karta hai taaki ye bugs early catch ho jaayein.\n\nPractical example: agar tumne component body mein localStorage.setItem() kar diya, toh wo har render pe chalega  - aur concurrent mode mein multiple baar bhi chal sakta hai. Ye bug production mein mushkil se milta hai. Solution: ye sab useEffect mein rakho (commit phase ke baad chalta hai, sirf ek baar) ya event handlers mein.\n\nRule of thumb: Component function ke andar sirf compute karo (variables, useMemo, conditional JSX). Kuch bhi jo "bahar ki duniya" ko affect kare  - API calls, DOM changes, timers, logging  - wo useEffect ya event handlers mein jaana chahiye.',
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Render phase = compute what changed (pure, interruptible). Commit phase = apply changes to DOM (synchronous, once). useLayoutEffect fires before paint, useEffect fires after paint.',
          hinglish: 'Poora lifecycle sequence yaad rakho  - interview mein direct poochha jaata hai: (1) State change hoti hai. (2) Render phase: React component function call karta hai, naya Virtual DOM banata hai, purane se diff karta hai. Ye phase interruptible hai. (3) Commit phase: computed DOM changes ek batch mein apply hote hain. (4) useLayoutEffect fire hota hai  - synchronously, paint se PEHLE. Ye tab use karo jab tumhe DOM measure karna ho (element ki height/width) ya immediately DOM change karna ho bina flicker ke. (5) Browser paint karta hai  - user ko updated UI dikhta hai. (6) useEffect fire hota hai  - asynchronously, paint ke BAAD. Data fetching, subscriptions, logging  - sab yahan.\n\nuseLayoutEffect vs useEffect ka difference samjho: useLayoutEffect paint block karta hai (user ko delay dikh sakta hai agar heavy computation ho), useEffect paint ke baad chalta hai (non-blocking). 99% cases mein useEffect kaafi hai. useLayoutEffect sirf tab lagao jab tumhe paint se pehle DOM read/write karna ho, jaise tooltip positioning ya scroll restoration.\n\nInterview tip: Agar pooche "useLayoutEffect aur useEffect mein kya difference hai?" toh bolo "useLayoutEffect runs synchronously after DOM mutations but before the browser paints, while useEffect runs asynchronously after paint. useLayoutEffect is for DOM measurements and synchronous visual updates."',
        },
      ],
    },
    {
      id: 'ch7-s5',
      title: 'Batching & Priorities',
      content: [
        {
          type: 'text',
          markdown: `### Automatic Batching (React 18+)\n\nBefore React 18, state updates were only batched inside React event handlers. In React 18, **all state updates are automatically batched**  - even inside promises, timeouts, and native event handlers.`,
          hinglish: 'Batching samajhne ke liye pehle problem samjho. Agar tum ek function mein setCount() aur setFlag() dono call karo, toh kya React do baar re-render karega? React 17 mein ye inconsistent tha  - event handlers mein toh batch hota tha (ek re-render), lekin setTimeout, Promises, ya native event listeners mein NAHI batch hota tha (do alag re-renders). Ye bahut confusing aur performance-killing tha.\n\nReact 18 mein automatic batching aa gayi  - ab KAHI BHI multiple setState calls ho, React sab ko ek saath batch karke ek hi re-render karega. Chahe promise ke .then() mein ho, setTimeout mein ho, ya fetch ke callback mein. Ye ek simple change hai lekin huge performance improvement deta hai  - especially jab ek action mein multiple state variables update hote hain.\n\nAgar kabhi tum CHAHTE HO ki batching na ho (rare case), toh flushSync use kar sakte ho from react-dom: flushSync(() => setCount(c + 1))  - ye immediately re-render force karega. Lekin 99% cases mein ye zaroori nahi hota.\n\nInterview mein ye poochha jaata hai: "React 17 aur 18 mein batching ka kya difference hai?" Ek line answer: "React 17 only batched inside React event handlers, React 18 batches everywhere automatically including promises, timeouts, and native events."',
        },
        {
          type: 'code-comparison',
          language: 'tsx',
          before: {
            code: `// React 17  - inconsistent batching\nfunction handleClick() {\n  setCount(c => c + 1);\n  setFlag(f => !f);\n  // ✅ Batched: 1 re-render\n}\n\nfetch('/api').then(() => {\n  setCount(c => c + 1);\n  setFlag(f => !f);\n  // ❌ NOT batched: 2 re-renders!\n});`,
            label: 'React 17',
          },
          after: {
            code: `// React 18  - automatic batching everywhere\nfunction handleClick() {\n  setCount(c => c + 1);\n  setFlag(f => !f);\n  // ✅ Batched: 1 re-render\n}\n\nfetch('/api').then(() => {\n  setCount(c => c + 1);\n  setFlag(f => !f);\n  // ✅ Batched: 1 re-render!\n});`,
            label: 'React 18',
          },
        },
        {
          type: 'text',
          markdown: `### Transition API  - Prioritizing Updates\n\nNot all state updates are equally urgent. Typing in a search box should feel instant, but filtering a 10,000-row table can wait. \`useTransition\` marks updates as **low priority**:`,
          hinglish: 'Socho tum hospital mein ho. Emergency patient aaye toh pehle uska treatment hoga, routine checkup wala wait karega. React mein bhi same concept hai  - har state update equally urgent nahi hota. User search box mein type kar raha hai  - wo instant respond hona chahiye (emergency). Lekin 10,000 items ki list filter karna  - wo thoda wait kar sakta hai (routine checkup).\n\nuseTransition se tum React ko batate ho "ye particular state update low priority hai." React pehle urgent updates process karta hai (typing responsive rehti hai), aur phir jab time mile tab low-priority update (filtering) karta hai. Agar beech mein user dubara type kare, toh React purana low-priority kaam CHHOD ke naya shuru kar deta hai  - isliye UI kabhi block nahi hoti.\n\nIska internal mechanism Fiber ka Lanes system hai  - har update ko ek priority lane assign hoti hai, aur React higher priority lanes pehle process karta hai. useTransition wrapped updates ko TransitionLane mein daalta hai jo normal updates se lower priority hai.\n\nPractical use case: search with instant input + deferred results, tab switching jahan naya tab slow render ho, ya koi bhi scenario jahan ek update urgent hai aur doosra wait kar sakta hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `import { useState, useTransition } from 'react';\n\nfunction SearchPage() {\n  const [query, setQuery] = useState('');\n  const [results, setResults] = useState([]);\n  const [isPending, startTransition] = useTransition();\n\n  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {\n    // URGENT: update the input immediately\n    setQuery(e.target.value);\n\n    // NON-URGENT: filter results can be deferred\n    startTransition(() => {\n      const filtered = allItems.filter(item =>\n        item.name.includes(e.target.value)\n      );\n      setResults(filtered);\n    });\n  }\n\n  return (\n    <div>\n      <input value={query} onChange={handleChange} />\n      {isPending && <Spinner />}\n      <ResultsList results={results} />\n    </div>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [6], annotation: 'useTransition returns isPending flag and startTransition function' },
            { lines: [10], annotation: 'This update is URGENT  - input must respond instantly' },
            { lines: [13, 14, 15, 16, 17, 18], annotation: 'This update is wrapped in startTransition  - React can interrupt it for urgent work' },
            { lines: [24], annotation: 'isPending is true while the transition is processing  - show a subtle indicator' },
          ],
        },
        {
          type: 'text',
          markdown: `### Priority Lanes\n\nInternally, React uses a system called **Lanes** to manage priority. Each update is assigned a lane (a bitmask), and React processes higher-priority lanes first:`,
          hinglish: 'Lanes React ka internal priority system hai  - ye Fiber architecture ka ek key part hai. Socho 5-lane highway hai: sabse left lane mein ambulance jaati hai (SyncLane  - clicks, keyboard), uske baad express lane (InputContinuousLane  - mouse move, scroll), phir normal traffic lane (DefaultLane  - data fetch results), phir slow lane (TransitionLane  - startTransition wale updates), aur sabse right mein cycle lane (IdleLane  - background pre-rendering).\n\nTechnically ye bitmasks hain  - har lane ek bit hai. React bitwise operations se check karta hai "is update ki priority kya hai?" aur higher priority lanes pehle process karta hai. Agar React TransitionLane pe kaam kar raha hai aur SyncLane mein naya kaam aaye, toh React transition ka kaam pause karke sync kaam pehle karega.\n\nYe advanced internal detail hai  - interviews mein directly nahi poochha jaata, lekin agar tum useTransition ya concurrent rendering explain karte waqt Lanes mention karo, toh ye dikhata hai ki tumne React ka source code level samjha hai. Bonus points milte hain.',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '**SyncLane**  - highest priority. Discrete events like clicks, keyboard input. Processed synchronously.',
            '**InputContinuousLane**  - continuous events like mouse move, scroll. Slightly lower than sync.',
            '**DefaultLane**  - normal priority. Most state updates like data fetching results.',
            '**TransitionLane**  - low priority. Updates wrapped in startTransition(). Can be interrupted.',
            '**IdleLane**  - lowest priority. Background work like pre-rendering off-screen content.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'useDeferredValue is the "value" version of useTransition. It takes a value and returns a deferred copy that "lags behind" during heavy renders: `const deferredQuery = useDeferredValue(query);`',
          hinglish: 'useDeferredValue aur useTransition cousins hain lekin use case alag hai. useTransition tab use karo jab tumhare paas setState call hai jise tum wrap kar sakte ho. useDeferredValue tab use karo jab tumhare paas sirf value hai  - jaise parent se prop aa raha hai  - aur tumhare paas setState call nahi hai wrap karne ke liye.\n\nKaise kaam karta hai: const deferredQuery = useDeferredValue(query). Ab query instantly update hota hai (input responsive), lekin deferredQuery thoda peeche chal ke update hota hai. Heavy component ko deferredQuery pass karo  - wo low priority pe render hoga. Jab tak naya result ready nahi hota, purana result dikhai deta hai (stale content).\n\nImportant: useDeferredValue ka full benefit tabhi milta hai jab heavy component memo() mein wrapped ho. Warna React ko pata nahi chalega ki wo component skip kar sakta hai jab tak deferred value same hai. Ye ek common mistake hai  - useDeferredValue lagaya lekin memo nahi lagaya, toh koi benefit nahi mila.\n\nInterview mein agar pooche "useTransition aur useDeferredValue mein kya difference hai?"  - bolo: "useTransition wraps the setState call to defer it, useDeferredValue wraps the value. Use useTransition when you control the state update, useDeferredValue when you only have access to the value."',
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'React 18 brought automatic batching (fewer re-renders) and concurrent features (useTransition, useDeferredValue) that let you mark some updates as interruptible. The Lane system ensures user interactions always feel snappy, even during heavy renders.',
          hinglish: 'React 18 ne teen major improvements diye hain jo sab Fiber architecture pe build karte hain:\n\n(1) Automatic Batching  - ab KAHI BHI (promises, timeouts, native events) multiple setState calls ek re-render mein batch hote hain. Pehle sirf React event handlers mein hota tha.\n\n(2) useTransition aur useDeferredValue  - tum React ko bata sakte ho "ye update urgent nahi hai, pehle user input handle karo." useTransition setState wrap karta hai, useDeferredValue value wrap karta hai. Dono ka effect same hai  - low priority rendering jo user input block nahi karti.\n\n(3) Lanes priority system  - internally React har update ko priority assign karta hai (Sync > Input > Default > Transition > Idle) aur higher priority kaam pehle karta hai.\n\nYe teeno milke ensure karte hain ki chahe tumhara app mein 50,000 rows ki table ho ya complex filtering ho, user ka typing aur clicking hamesha instant feel karega. Ye React 18 ka biggest selling point hai aur modern React interviews mein ye concepts must-know hain.',
        },
      ],
    },
  ],
}
