import type { Chapter } from '../types'

export const chapter1: Chapter = {
  id: 'ch1',
  number: 1,
  title: 'React Fundamentals',
  subtitle: 'JSX, Components, Props & Rendering',
  estimatedMinutes: 8,
  icon: '⚛️',
  sections: [
    {
      id: 'ch1-s1',
      title: 'What is React?',
      content: [
        {
          type: 'text',
          markdown: `React is a **JavaScript library** for building user interfaces  - not a framework. This distinction matters in interviews!\n\nA framework (like Angular) dictates your entire app architecture. React only handles the **view layer**  - how things look and update on screen. You pick the routing, state management, and everything else.`,
          hinglish: 'Socho aise  - Angular ek poora ghar ka contractor hai, wo foundation se ceiling tak sab decide karta hai. React sirf interior designer hai  - wo sirf rooms ko sundar banata hai, baaki plumbing (routing), electricity (state management) ke liye tum alag vendors laao.\n\nTechnically, React sirf ek function hai jo props leta hai aur UI return karta hai. Wo Virtual DOM use karke efficiently sirf changed parts update karta hai, poora page reload nahi karta. Jab tum setState karte ho, React ek nayi Virtual DOM tree banata hai, purani se compare karta hai (diffing), aur sirf jo nodes badle unhe Real DOM mein update karta hai.\n\nInterview mein ye distinction important hai kyunki interviewer test karta hai ki tum library vs framework ka actual architectural difference samajhte ho ya nahi. Library mein TUM control mein ho  - tum React ko call karte ho. Framework mein FRAMEWORK control mein hota hai  - wo tumhare code ko call karta hai (Inversion of Control). Ye concept "Hollywood Principle" bhi kehlata hai  - "Don\'t call us, we\'ll call you."',
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'React is declarative: you describe WHAT you want the UI to look like, and React figures out HOW to update the DOM efficiently.',
          hinglish: 'Socho tum Zomato pe order kar rahe ho. Tum sirf bolo "mujhe paneer butter masala chahiye"  - tumhe kitchen mein jaake pyaaz kaatne ki zaroorat nahi. Ye hai declarative approach. Tum WHAT bolo, HOW React sambhal lega.\n\nImperative mein tum khud step-by-step DOM elements create karte ho, events attach karte ho, text update karte ho  - jaise khud kitchen mein jaake cooking karna. Declarative mein tum sirf final UI describe karo  - "is state mein screen aisa dikhna chahiye"  - aur React internally Virtual DOM diffing karke minimal DOM operations perform karta hai.\n\nInterview mein ye samajhna zaroori hai kyunki React ka poora design philosophy isi pe tikka hai. Declarative code readable hota hai, debug karna easy hota hai, aur bugs kam hote hain kyunki tum DOM manipulation ke low-level details se deal nahi kar rahe.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Imperative (vanilla JS)  - you tell the browser each step\nconst button = document.createElement('button');\nbutton.textContent = 'Count: 0';\nbutton.addEventListener('click', () => {\n  const count = parseInt(button.textContent.split(': ')[1]) + 1;\n  button.textContent = 'Count: ' + count;\n});\ndocument.body.appendChild(button);`,
          caption: 'Imperative: you manage every DOM operation manually',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Declarative (React)  - you describe the desired state\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      Count: {count}\n    </button>\n  );\n}`,
          caption: 'Declarative: React handles DOM updates for you',
          animated: true,
          steps: [
            { lines: [2], annotation: 'State holds the current count value' },
            { lines: [3, 4, 5, 6], annotation: 'JSX describes what the button should look like at any given state' },
            { lines: [4], annotation: 'onClick updates state → React re-renders automatically' },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'Interview question: "What makes React declarative?"  - You describe the UI for each state, and React handles the DOM diffing and updates.',
          hinglish: 'Agar interviewer puche "React declarative kaise hai?"  - toh ye samjhao: tum har possible state ke liye UI describe karte ho (loading state mein spinner, error state mein error message, success mein data), aur React khud decide karta hai ki current state se next state jaane mein DOM mein kya changes karne hain.\n\nUnder the hood React createElement() calls se ek JavaScript object tree banata hai (Virtual DOM), phir previous tree se diff karke sirf changed nodes ko Real DOM mein patch karta hai. Tumhe kabhi document.createElement() ya element.innerHTML nahi likhna padta.\n\nYe answer do toh interviewer ko lagega ki tum sirf definition nahi jaante, actual implementation bhi samajhte ho.',
        },
      ],
    },
    {
      id: 'ch1-s2',
      title: 'JSX Deep Dive',
      content: [
        {
          type: 'text',
          markdown: `JSX looks like HTML inside JavaScript, but it's actually **syntactic sugar** for \`React.createElement()\` calls. Every JSX element compiles down to a plain JavaScript function call.`,
          hinglish: 'JSX ek syntactic sugar hai  - matlab dikhta HTML jaisa hai lekin Babel ya TypeScript compiler isko React.createElement() calls mein convert kar deta hai build time pe. Jaise coffee mein sugar daalo toh taste badal jaata hai lekin coffee toh coffee hi hai  - JSX likhne ka tarika badal deta hai lekin output plain JavaScript hi hai.\n\nJab tum <div className="card"><h1>Hello</h1></div> likhte ho, compiler isko React.createElement("div", {className: "card"}, React.createElement("h1", null, "Hello")) mein badal deta hai. Ye function ek plain JavaScript object return karta hai jise "React Element" bolte hain  - {type: "div", props: {className: "card", children: ...}}. Ye object hi Virtual DOM ka ek node hai.\n\nInterview mein ye isliye puchte hain kyunki agar tum jaante ho ki JSX sirf function calls hai, toh tum samajh sakte ho ki JSX mein sirf expressions kaam kyun karti hain (statements kyun nahi), kyun ek root element zaroori hai, aur kyun className likhte hain class ki jagah.',
        },
        {
          type: 'code-comparison',
          language: 'tsx',
          before: {
            code: `// What you write (JSX)\nconst element = (\n  <div className="card">\n    <h1>Hello</h1>\n    <p>Welcome to React</p>\n  </div>\n);`,
            label: 'JSX Syntax',
          },
          after: {
            code: `// What it compiles to\nconst element = React.createElement(\n  'div',\n  { className: 'card' },\n  React.createElement('h1', null, 'Hello'),\n  React.createElement('p', null, 'Welcome to React')\n);`,
            label: 'React.createElement()',
          },
        },
        {
          type: 'text',
          markdown: `### JSX Rules & Gotchas\n\nThese trip people up in interviews constantly:`,
          hinglish: 'Ye rules isliye exist karte hain kyunki JSX JavaScript hai, HTML nahi. JavaScript mein "class" ek reserved keyword hai (class MyComponent extends...), isliye React ne "className" rakha. Same reason se "for" (for loop waala) ki jagah "htmlFor" use hota hai.\n\ncamelCase attributes isliye hain kyunki JSX elements JavaScript objects mein compile hote hain, aur JavaScript object properties camelCase mein likhte hain (onclick nahi, onClick). Self-closing tags (<img />) isliye mandatory hain kyunki JSX parser ko explicitly batana padta hai ki tag khatam ho gaya.\n\nSingle root element ki zaroorat isliye hai kyunki ek function sirf ek value return kar sakta hai. Do sibling elements return karna matlab do values return karna  - jo JavaScript mein possible nahi. Fragment (<>...</>) iss problem ka solution hai  - ye ek wrapper deta hai bina extra DOM node banaye.\n\nYe sab chhoti cheezein hain lekin interviews mein trip karti hain kyunki log ratke jaate hain reason samjhe bina.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// 1. className, not class (class is reserved in JS)\n<div className="container">\n\n// 2. htmlFor, not for (for is reserved in JS)\n<label htmlFor="email">Email</label>\n\n// 3. camelCase for attributes\n<div onClick={handleClick} tabIndex={0}>\n\n// 4. Self-closing tags are required\n<img src="photo.jpg" />  // ✅\n<img src="photo.jpg">    // ❌ Error!\n\n// 5. Must return a single root element\nreturn (\n  <>  {/* Fragment  - no extra DOM node */}\n    <h1>Title</h1>\n    <p>Text</p>\n  </>\n);`,
          highlights: [1, 4, 8, 11, 16],
          caption: 'Common JSX gotchas that come up in interviews',
        },
        {
          type: 'text',
          markdown: `### Expressions in JSX\n\nAnything inside \`{curly braces}\` is a JavaScript expression:`,
          hinglish: 'Curly braces {} JSX mein ek portal hain JavaScript ki duniya mein jaane ke liye. Jaise HTML mein tum sirf static text likh sakte ho, JSX mein {} ke andar koi bhi JavaScript EXPRESSION daal sakte ho  - variable, ternary, function call, array.map(), kuch bhi.\n\nLekin yaad rakhna  - sirf EXPRESSIONS kaam karti hain, STATEMENTS nahi. Matlab {2 + 2} chalega, {if (x) {...}} nahi chalega. Kyun? Kyunki JSX compile hoke React.createElement() ke argument ban jaata hai, aur function argument mein tum if-else nahi likh sakte, sirf values de sakte ho. Isliye ternary (condition ? a : b) use karte hain if-else ki jagah.\n\nInline styles mein double curly braces {{}} dikhte hain  - pehla {} JSX expression ka hai, doosra {} JavaScript object literal ka hai. style={{color: "red"}} matlab style prop ko ek object de rahe ho jismein color property hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `function Greeting({ name, isLoggedIn }) {\n  return (\n    <div>\n      {/* String interpolation */}\n      <h1>Hello, {name.toUpperCase()}!</h1>\n      \n      {/* Ternary for conditional rendering */}\n      {isLoggedIn ? <Dashboard /> : <LoginForm />}\n      \n      {/* && for conditional display */}\n      {isLoggedIn && <LogoutButton />}\n      \n      {/* Inline styles (object, not string!) */}\n      <p style={{ color: 'red', fontSize: '14px' }}>\n        Important notice\n      </p>\n    </div>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [5], annotation: 'Any JS expression works inside curly braces' },
            { lines: [8], annotation: 'Ternary operator  - the go-to for conditional rendering' },
            { lines: [11], annotation: '&& short-circuit  - renders nothing if left side is falsy' },
            { lines: [14, 15], annotation: 'Inline styles use a JS object with camelCase properties' },
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          text: 'Watch out! `{isLoggedIn && <Component />}`  - if isLoggedIn is `0` (not `false`), React will render the number 0 on screen! Use `!!isLoggedIn` or a ternary instead.',
          hinglish: 'Ye ek sneaky bug hai jo production mein bhi bohot logon ko pakadta hai. JavaScript mein && operator aise kaam karta hai: agar left side falsy hai toh left side ki VALUE return karta hai, right side evaluate hi nahi karta. Ab 0 JavaScript mein falsy hai, toh {0 && <Component />} mein && operator 0 return karega  - aur React 0 ko screen pe render kar dega kyunki 0 ek valid renderable value hai (string/number React render karta hai).\n\nFix do tarike se kar sakte ho: {!!count && <Component />}  - double negation se 0 ko false mein convert karo (false ko React render nahi karta), ya ternary use karo {count > 0 ? <Component /> : null}.\n\nInterview mein ye ek classic "gotcha" question hai. Interviewer notifications.length && <Badge /> jaisa code dikhake puchega "kya problem hai?"  - tumhe batana hai ki jab length 0 ho toh screen pe 0 dikh jaayega.',
        },
      ],
    },
    {
      id: 'ch1-s3',
      title: 'Components',
      content: [
        {
          type: 'text',
          markdown: `Components are the **building blocks** of React. Think of them as custom, reusable HTML elements that can have their own logic and state.\n\nModern React uses **function components** exclusively. Class components exist but are legacy  - you should know they exist for interviews, but always write function components.`,
          hinglish: 'Component ko aise samjho  - jaise real world mein ek AC remote hota hai. Remote ka apna ek look hai (UI), apne buttons hain (props), aur apni internal logic hai (state  - temperature kitna set hai). Tum remote baar baar use kar sakte ho alag alag rooms mein (reusability), aur har remote independently kaam karta hai.\n\nTechnically, React component sirf ek JavaScript function hai jo props as argument leta hai aur JSX return karta hai. Bas. Koi magic nahi. function Welcome(props) { return <h1>{props.name}</h1> }  - ye ek valid React component hai. React isko call karta hai, JSX milta hai, Virtual DOM mein add karta hai.\n\nClass components mein tum class likhte the with render() method, this.props, this.state  - bohot verbose tha. Function components mein hooks aaye (useState, useEffect) toh class ki zaroorat hi khatam ho gayi. Lekin interview mein class components ke baare mein puch sakte hain  - especially lifecycle methods (componentDidMount etc.)  - toh awareness rakhna zaroori hai, code likhna nahi padega.\n\nEk aur important baat  - component name HAMESHA capital letter se shuru hona chahiye. <welcome /> ko React HTML element samjhega, <Welcome /> ko component samjhega.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Function Component  - the modern way ✅\nfunction Welcome({ name }: { name: string }) {\n  return <h1>Hello, {name}!</h1>;\n}\n\n// Class Component  - legacy, but know it exists for interviews\nclass WelcomeClass extends React.Component<{ name: string }> {\n  render() {\n    return <h1>Hello, {this.props.name}!</h1>;\n  }\n}`,
          highlights: [1, 2, 3],
          caption: 'Always use function components in new code',
        },
        {
          type: 'text',
          markdown: `### Component Composition\n\nThe real power of React is **composing** small components into larger ones:`,
          hinglish: 'Composition React ka superpower hai. Socho jaise Spotify app  - usmein ek Navbar hai, ek Sidebar hai, ek SongCard hai, SongCard ke andar PlayButton hai, PlayButton ke andar Icon hai. Har ek apna chhota component hai, sab milke poora app banate hain.\n\nIska fayda ye hai ki agar PlayButton mein bug hai, toh sirf PlayButton fix karo  - baaki kuch touch nahi karna. Agar design change karna hai SongCard ka, sirf wahi ek file change karo. Ye "separation of concerns" hai  - har component apni responsibility jaanta hai.\n\nTechnically jab React component tree render karta hai, wo top-level component se shuru karta hai, uske children render karta hai, phir unke children  - recursively poora tree traverse karta hai. Har component apna JSX return karta hai jo parent ke JSX mein plug ho jaata hai. Isliye chhote, focused components likhna important hai  - ek component 500 lines ka ho toh debug karna mushkil, 50 lines ka ho toh easy.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `function Avatar({ src, alt }: { src: string; alt: string }) {\n  return <img className="avatar" src={src} alt={alt} />;\n}\n\nfunction UserCard({ user }: { user: User }) {\n  return (\n    <div className="card">\n      <Avatar src={user.photo} alt={user.name} />\n      <h2>{user.name}</h2>\n      <p>{user.bio}</p>\n    </div>\n  );\n}\n\nfunction UserList({ users }: { users: User[] }) {\n  return (\n    <div className="user-list">\n      {users.map(user => (\n        <UserCard key={user.id} user={user} />\n      ))}\n    </div>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [1, 2, 3], annotation: 'Small, focused component  - does one thing' },
            { lines: [5, 6, 7, 8, 9, 10, 11, 12, 13], annotation: 'Composed component  - uses Avatar inside it' },
            { lines: [15, 16, 17, 18, 19, 20, 21, 22], annotation: 'List component  - maps data to UserCard components' },
          ],
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'A component is just a function that takes props (input) and returns JSX (output). That\'s the core contract. Keep components small and focused on one responsibility.',
          hinglish: 'Component ka contract bahut simple hai: Input = Props, Output = JSX. Jaise ek vending machine  - coin daalo (props), snack bahar aata hai (JSX). Machine ko internally kuch bhi karna ho  - state manage karo, API call karo  - lekin bahar se dekhne waale ke liye sirf input-output matter karta hai.\n\nSingle Responsibility Principle follow karo  - ek component ek kaam kare. Agar tumhara component form bhi handle kar raha hai, API call bhi kar raha hai, aur list bhi render kar raha hai  - toh use todo mein ek FormInput component, ek useFetch hook, aur ek TodoList component mein split karo.\n\nInterview mein jab coding round mein component banao, toh pehle socho ki "ye component kya NAHI karega"  - scope define karo. Interviewer impress hota hai jab tum khud se bolo "ye responsibility iss component ki nahi hai, isko alag component mein rakhenge."',
        },
      ],
    },
    {
      id: 'ch1-s4',
      title: 'Props',
      content: [
        {
          type: 'text',
          markdown: `Props (short for "properties") are how data flows **from parent to child** in React. This is called **one-way data flow**  - and it's a fundamental concept.\n\nProps are **read-only**. A child can never modify its own props.`,
          hinglish: 'Props samjhne ke liye ek real-world analogy lo  - tum ek chai ki tapri pe ho. Tapri waale ko bolo "ek cutting chai, kam cheeni." Ye tumhare props hain: {type: "cutting", sugar: "kam"}. Ab tapri waala (child component) in props ke hisaab se chai banayega, lekin wo tumhare order ko change nahi kar sakta  - wo READ-ONLY hai.\n\nTechnically, React internally Object.freeze() jaisa behavior rakhta hai props pe (actually development mein freeze karta bhi hai). Agar child props.name = "something" kare toh error aayega. Ye design decision intentional hai  - ek direction mein data flow rakhne se debugging easy hoti hai. Agar koi bug hai toh tum prop trace karke upar jaao parent tak  - source of truth ek jagah hai.\n\nOne-way data flow ka matlab hai ki data hamesha parent se child jaata hai, kabhi ulta nahi. Ye React ke architecture ka foundation hai. Angular mein two-way binding hoti hai (banana in a box [()]) jo convenient lagti hai lekin complex apps mein debugging nightmare ban jaati hai kyunki data dono directions mein flow karta hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Parent passes data down via props\nfunction App() {\n  return (\n    <UserProfile \n      name="Hitakshi"\n      role="React Developer"\n      isOnline={true}\n      skills={['React', 'Node', 'TypeScript']}\n    />\n  );\n}\n\n// Child receives and uses props\nfunction UserProfile({ name, role, isOnline, skills }: UserProfileProps) {\n  return (\n    <div>\n      <h1>{name}</h1>\n      <p>{role}</p>\n      {isOnline && <span className="badge">Online</span>}\n      <ul>\n        {skills.map(skill => <li key={skill}>{skill}</li>)}\n      </ul>\n    </div>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [4, 5, 6, 7, 8], annotation: 'Props can be strings, booleans, arrays, objects, functions  - anything!' },
            { lines: [14], annotation: 'Destructuring props in the parameter  - clean and readable' },
            { lines: [19], annotation: 'Boolean prop with && for conditional rendering' },
            { lines: [21], annotation: 'Array prop mapped to a list  - always use a key!' },
          ],
        },
        {
          type: 'text',
          markdown: `### The \`children\` Prop\n\nThe special \`children\` prop lets you pass JSX **between** a component's opening and closing tags:`,
          hinglish: 'children prop ko aise samjho  - socho ek photo frame hai. Frame ka design fixed hai (border, color, shadow  - ye component ka apna JSX hai), lekin andar ki photo tum change kar sakte ho. Jo bhi <Frame> aur </Frame> ke beech likho, wo children ban jaata hai aur frame ke andar render hota hai.\n\nYe pattern "composition" kehlata hai aur React mein bohot powerful hai. Isse tum wrapper/layout components bana sakte ho  - Modal, Card, Sidebar, PageLayout  - jo structure provide karte hain lekin content flexible rehta hai. Technically, children bhi ek prop hi hai  - React internally {children: <whatever>} pass karta hai.\n\nInterview mein children prop ka use dikhao toh interviewer ko lagta hai ki tum reusable, composable components banana jaante ho. Ek senior dev hamesha sochtA hai "ye component kya accept kar sakta hai children ke through"  - ye flexibility ka sign hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `function Card({ children, title }: { children: React.ReactNode; title: string }) {\n  return (\n    <div className="card">\n      <h2>{title}</h2>\n      <div className="card-body">{children}</div>\n    </div>\n  );\n}\n\n// Usage  - anything between the tags becomes children\n<Card title="Profile">\n  <Avatar src="photo.jpg" />\n  <p>Welcome back!</p>\n</Card>`,
          highlights: [1, 5, 11, 12, 13],
          caption: 'children is the most powerful composition pattern in React',
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Data flows one way: parent → child via props. If a child needs to communicate back up, the parent passes a callback function as a prop.',
          hinglish: 'One-way data flow React ka golden rule hai. Data hamesha upar se neeche behta hai jaise paani waterfall mein  - parent se child ko props ke through. Lekin agar child ko parent ko kuch batana ho (jaise "user ne button click kiya"), toh parent ek callback function prop mein bhejta hai.\n\nExample: parent <TodoItem onDelete={handleDelete} /> bhejta hai. Child ke andar button click hone pe child props.onDelete(todoId) call karta hai. Control effectively parent ke paas wapas aa gaya  - lekin data flow ek direction mein hi raha. Ye pattern "lifting state up" se directly connected hai.\n\nInterview mein ye pattern bohot puchte hain  - "child se parent ko data kaise bhejoge?" Seedha answer hai: parent callback function bhejta hai as prop, child use call karta hai with data. Koi magic nahi, koi two-way binding nahi  - sirf functions as props. Ye simplicity hi React ki strength hai.',
        },
      ],
    },
    {
      id: 'ch1-s5',
      title: 'Rendering & Lists',
      content: [
        {
          type: 'text',
          markdown: `### How React Decides to Render\n\nReact re-renders a component when:\n1. Its **state** changes\n2. Its **props** change\n3. Its **parent** re-renders\n\nThis is crucial to understand for performance discussions in interviews.`,
          hinglish: 'Ye samjhna bohot zaroori hai ki React KAISE decide karta hai ki kab screen update karni hai. Teen triggers hain:\n\n1. State change  - jab tum setState karte ho, React us component ko dobara call karta hai nayi state ke saath.\n2. Props change  - parent ne nayi props bheji toh child re-render hoga.\n3. Parent re-render  - ye sabse tricky hai. Agar parent re-render hua, toh SAARE children bhi re-render honge BY DEFAULT, chahe unki props change hui ho ya nahi! Ye React ka default behavior hai.\n\nIsliye performance interviews mein log React.memo, useMemo, useCallback ke baare mein puchte hain  - ye sab unnecessary re-renders rokne ke tools hain. Lekin pehle ye samjho ki re-render hona bura nahi hai  - React ka re-render sirf function call hai + Virtual DOM diff. Actual DOM update tabhi hota hai jab kuch ACTUALLY change hua ho. Premature optimization se bachke rehna, pehle measure karo phir optimize karo.',
        },
        {
          type: 'text',
          markdown: `### Rendering Lists with \`.map()\`\n\nThe most common pattern in React  - transforming an array of data into an array of elements:`,
          hinglish: 'List rendering React mein roz ka kaam hai  - products dikhane hain, notifications dikhani hain, messages dikhane hain  - sab lists hain. JavaScript ki .map() method use karke tum data array ko JSX elements ki array mein transform karte ho.\n\nSocho tumhare paas hai [{name: "Chai"}, {name: "Coffee"}]  - tum .map() lagao toh mil jaaye [<li>Chai</li>, <li>Coffee</li>]. React isko dekhe aur dono li elements render kar de. Simple hai, lekin ek catch hai  - har element ko ek unique "key" prop chahiye, warna React efficiently track nahi kar paayega ki kya badla.\n\n.filter() bhi bohot useful hai lists ke saath  - pehle filter karo phir map karo. Jaise todos.filter(t => !t.done).map(t => <Todo />)  - sirf incomplete todos dikhao. Ye functional programming pattern hai jo React ke saath naturally fit hota hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `function TodoList({ todos }: { todos: Todo[] }) {\n  return (\n    <ul>\n      {todos.map(todo => (\n        <li key={todo.id} className={todo.done ? 'completed' : ''}>\n          {todo.text}\n        </li>\n      ))}\n    </ul>\n  );\n}`,
          caption: 'The key prop is required when rendering lists',
        },
        {
          type: 'text',
          markdown: `### The \`key\` Prop  - WHY It Matters\n\nThis is one of the most common interview questions about React. The \`key\` prop helps React's **reconciliation algorithm** identify which items have changed, been added, or been removed.\n\nWithout proper keys, React has to re-render the entire list. With keys, it only updates what changed.`,
          hinglish: 'key prop React ke reconciliation algorithm ka core part hai. Jab list re-render hoti hai, React ko figure out karna hota hai ki purani list mein se kya badla  - kya naya aaya, kya hataya gaya, kya reorder hua. Bina key ke React ko element-by-element position se compare karna padta hai  - jo slow hai aur galat results de sakta hai.\n\nSocho school mein roll call ho rahi hai. Agar sabke roll numbers hain toh teacher ko pata hai "Roll No. 15 naya aaya hai, Roll No. 7 absent hai." Bina roll numbers ke teacher ko poori class dubara count karni padegi aur confuse ho jayega agar koi beech mein aa gaya.\n\nTechnically, React key use karke ek map banata hai  - {key: element}  - toh O(n) mein diff kar leta hai instead of O(n^2). Isliye key UNIQUE aur STABLE honi chahiye  - database ID best hai. Key change hone pe React purana element destroy karke naya banata hai  - ye ek known trick bhi hai force re-mount karne ke liye (key change karo toh component fresh mount hoga).\n\nInterview mein ye TOP 5 React questions mein aata hai. Bas yaad rakhna: key = identity, index = position. Identity stable hoti hai, position nahi.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// ❌ BAD: Using array index as key\n{todos.map((todo, index) => (\n  <TodoItem key={index} todo={todo} />\n))}\n// Problem: if items reorder, React thinks they're the same elements!\n// This causes bugs with state and incorrect updates.\n\n// ✅ GOOD: Using a stable, unique identifier\n{todos.map(todo => (\n  <TodoItem key={todo.id} todo={todo} />\n))}\n// Each key uniquely identifies the element across re-renders.`,
          highlights: [1, 3, 8, 10],
          caption: 'Index keys cause subtle bugs  - always use stable IDs',
        },
        {
          type: 'callout',
          variant: 'warning',
          text: 'Never use array index as key if the list can be reordered, filtered, or items can be added/removed in the middle. It causes state bugs that are very hard to debug.',
          hinglish: 'Ye samjho ek example se. Tumhare paas 3 input fields hain list mein, har ek mein user ne kuch type kiya hai. Agar tum index as key use karte ho aur pehla item delete karte ho, toh kya hoga? Index 0 pe pehle "Apple" tha, ab "Banana" aa gaya (kyunki Banana ab pehle position pe hai). Lekin React ko lagega "index 0 toh wahi hai"  - toh purane element ka state (jo user ne type kiya tha) nayi item ko mil jaayega. User ko lag raha hai Banana ke andar Apple waala text dikh raha hai  - classic bug!\n\nYe isliye hota hai kyunki index POSITION hai, IDENTITY nahi. Agar items reorder, filter, ya beech mein add/remove hote hain toh index based keys sab gadbad kar deti hain.\n\nSafe rule: agar list STATIC hai aur kabhi reorder/filter nahi hogi  - tab index theek hai. Baaki har case mein unique stable ID use karo (database ID, UUID, ya nanoid se generate karo). Interview mein ye batao toh bonus points milenge ki tum edge case samajhte ho.',
        },
        {
          type: 'text',
          markdown: `### Conditional Rendering Patterns\n\nThree patterns to know:`,
          hinglish: 'Conditional rendering matlab "kab kya dikhana hai"  - ye React mein har jagah use hota hai. Teen patterns hain aur har ek ka apna use case hai:\n\n1. Early return  - agar component ko kuch render hi nahi karna (user logged in nahi hai, data load nahi hua), toh function ke shuru mein hi return kar do. Ye code clean rakhta hai kyunki baaki logic mein tum assume kar sakte ho ki data available hai.\n\n2. Ternary (a ? b : c)  - jab do options mein se ek dikhana ho. Admin hai toh AdminPanel, nahi toh UserPanel. Ye JSX ke andar directly use hota hai kyunki ye expression hai, statement nahi.\n\n3. && short-circuit  - jab ya toh dikhao ya kuch mat dikhao. {hasNotifications && <Badge />}. Lekin 0 waala trap yaad rakhna!\n\nInterview mein interviewer code deke puchega "ye kaise refactor karoge"  - tum sahi pattern choose karo based on use case. Early return sabse clean hai jab possible ho.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `function Dashboard({ user, notifications }) {\n  // Pattern 1: Early return\n  if (!user) return <LoginPage />;\n  \n  return (\n    <div>\n      {/* Pattern 2: Ternary */}\n      {user.isAdmin ? <AdminPanel /> : <UserPanel />}\n      \n      {/* Pattern 3: && short-circuit */}\n      {notifications.length > 0 && (\n        <NotificationBadge count={notifications.length} />\n      )}\n    </div>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [3], annotation: 'Early return  - cleanest for "nothing to render" cases' },
            { lines: [8], annotation: 'Ternary  - when you have two possible UIs' },
            { lines: [11, 12, 13], annotation: '&&  - when you want to show something or nothing' },
          ],
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Keys help React track elements across renders for efficient updates. Use stable, unique IDs  - never array indices for dynamic lists.',
          hinglish: 'Keys ko aise samjho  - React ke reconciliation algorithm (jo purani aur nayi Virtual DOM trees compare karta hai) ko ek hint chahiye ki list mein kaun sa element kaun sa hai. Key ye identity deti hai.\n\nBina key ke React positional comparison karta hai  - index 0 se index 0, index 1 se index 1. Agar tum list ke shuru mein ek item add karo, toh React ko lagega SAARE items change ho gaye (kyunki sab ki position shift ho gayi). Key ke saath React identity based comparison karta hai  - wo jaanta hai ki "key=abc waala element pehle bhi tha, bas position badli hai"  - toh sirf move karega, destroy-recreate nahi karega.\n\nPractical tip: database se aaya hua ID best key hai. Agar client-side data hai toh crypto.randomUUID() ya nanoid() se generate karo  - lekin CREATION time pe, render time pe nahi! Agar har render pe nayi key generate karoge toh React har baar poora element destroy karke naya banayega  - worse than no key.',
        },
      ],
    },
  ],
}
