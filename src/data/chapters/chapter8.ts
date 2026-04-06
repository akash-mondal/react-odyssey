import type { Chapter } from '../types'

export const chapter8: Chapter = {
  id: 'ch8',
  number: 8,
  title: 'Advanced & Interview Topics',
  subtitle: 'Error Boundaries, Portals & Concurrent React',
  estimatedMinutes: 8,
  icon: '🎯',
  sections: [
    {
      id: 'ch8-s1',
      title: 'Error Boundaries',
      content: [
        {
          type: 'text',
          markdown: `Error Boundaries catch JavaScript errors in their child component tree, log those errors, and display a fallback UI  - instead of crashing the entire app.\n\nThis is one of the **only remaining use cases for class components** in modern React. There is no hook equivalent for \`componentDidCatch\` or \`getDerivedStateFromError\`.`,
          hinglish: 'Socho tumhare app mein ek chhota sa widget crash ho gaya  - API se unexpected data aaya ya kisi third-party library ne error throw ki. Bina Error Boundary ke poora app white screen of death dikhaata. Error Boundary ye fix karta hai  - ye component tree ke liye try/catch hai.\n\nKaise kaam karta hai: Error Boundary ek class component hai (haan, class component  - kyunki getDerivedStateFromError aur componentDidCatch hooks ka koi functional equivalent ABHI TAK nahi hai, ye React team ka acknowledged gap hai). Jab koi child component render ke time error throw karta hai, Error Boundary use catch karta hai aur ek fallback UI dikhata hai instead of crashing the whole app.\n\nDo lifecycle methods kaam karte hain: getDerivedStateFromError render phase mein chalta hai aur state update karta hai ("hasError = true" set karo taaki fallback dikhe). componentDidCatch commit phase mein chalta hai aur yahan tum error logging karte ho  - Sentry, DataDog, ya custom error tracking service ko error bhejo.\n\nInterview mein ye aksar poochha jaata hai: "Error handling React mein kaise karte ho?"  - agar tum sirf try/catch bolo toh incomplete hai. try/catch sirf imperative code mein kaam karta hai (event handlers). Declarative code (JSX rendering) ke liye Error Boundaries chahiye. Ye distinction bol do, interviewer khush.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Error Boundary  - must be a class component\nclass ErrorBoundary extends React.Component<\n  { children: ReactNode; fallback: ReactNode },\n  { hasError: boolean; error: Error | null }\n> {\n  constructor(props) {\n    super(props);\n    this.state = { hasError: false, error: null };\n  }\n\n  // Called during render phase  - update state to show fallback\n  static getDerivedStateFromError(error: Error) {\n    return { hasError: true, error };\n  }\n\n  // Called during commit phase  - log the error\n  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {\n    console.error('Error caught by boundary:', error);\n    console.error('Component stack:', errorInfo.componentStack);\n    // Send to error tracking service (Sentry, DataDog, etc.)\n    errorReporting.captureException(error, { extra: errorInfo });\n  }\n\n  render() {\n    if (this.state.hasError) {\n      return this.props.fallback;\n    }\n    return this.props.children;\n  }\n}`,
          animated: true,
          steps: [
            { lines: [2, 3, 4, 5], annotation: 'Must be a class component  - no hook equivalent exists' },
            { lines: [12, 13], annotation: 'getDerivedStateFromError: static method, runs during render, returns new state' },
            { lines: [17, 18, 19, 20, 21], annotation: 'componentDidCatch: runs during commit, use for logging/reporting' },
            { lines: [25, 26, 27, 28], annotation: 'If error caught, show fallback; otherwise render children normally' },
          ],
        },
        {
          type: 'text',
          markdown: `### Placement Strategy\n\nWhere you place Error Boundaries determines the **blast radius** of failures:`,
          hinglish: 'Error Boundary placement ek architectural decision hai  - ye decide karta hai ki crash ka "blast radius" kitna hoga. Socho building mein fire compartments hain  - agar har floor pe fire door hai toh aag ek floor pe contained rehti hai. Agar sirf building ke entrance pe hai toh poori building khatre mein hai.\n\nBest practice ye hai ki multiple levels pe Error Boundaries lagao: (1) App level  - ye last resort hai, agar sab kuch fail ho jaaye toh "Something went wrong, please reload" dikhaao. (2) Route level  - ek page crash kare toh doosre pages kaam karte rahen. Dashboard crash hua? Settings page theek hai. (3) Widget level  - third-party code ya unreliable features ko isolate karo. Chat widget crash hua? Baaki page theek chale.\n\nPro tip: Error Boundary ke fallback mein ek "Try Again" button rakh do jo error state reset kare. User ko poora page reload nahi karna padega. react-error-boundary library mein ye built-in aata hai resetKeys aur onReset props ke through.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `function App() {\n  return (\n    // Top-level: catches catastrophic errors\n    <ErrorBoundary fallback={<FullPageError />}>\n      <Header />\n\n      <main>\n        {/* Route-level: one broken page doesn't crash others */}\n        <ErrorBoundary fallback={<PageError />}>\n          <Routes>\n            <Route path="/dashboard" element={<Dashboard />} />\n            <Route path="/settings" element={<Settings />} />\n          </Routes>\n        </ErrorBoundary>\n      </main>\n\n      {/* Widget-level: one broken widget doesn't crash the page */}\n      <ErrorBoundary fallback={<WidgetError />}>\n        <ThirdPartyWidget />\n      </ErrorBoundary>\n    </ErrorBoundary>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [4], annotation: 'Top-level boundary: last resort, shows full-page error' },
            { lines: [9, 10, 11, 12, 13, 14], annotation: 'Route-level: a crash in Dashboard doesn\'t break Settings' },
            { lines: [18, 19, 20], annotation: 'Widget-level: isolate unreliable third-party code' },
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          text: 'Error Boundaries do NOT catch: event handler errors (use try/catch), async code (promises), server-side rendering errors, or errors in the boundary itself. They only catch errors during rendering, lifecycle methods, and constructors of descendants.',
          hinglish: 'Ye interview mein GOTCHA question hai  - "Error Boundary sab errors catch karta hai kya?" NAHI! Ye sirf render phase ke errors catch karta hai. Chaar cheezein Error Boundary NAHI pakadta:\n\n(1) Event handlers  - onClick mein error aaye toh Error Boundary kuch nahi karega. Kyunki event handlers render phase mein nahi chalte, ye user interaction pe chalte hain. Inke liye regular try/catch lagao.\n\n(2) Async code  - promises, setTimeout, requestAnimationFrame ke andar ki errors. Ye errors React ke rendering cycle se bahar hain.\n\n(3) Server-side rendering  - SSR mein Error Boundary kaam nahi karta kyunki componentDidCatch server pe fire nahi hota.\n\n(4) Error Boundary khud mein error  - agar boundary ka apna render method crash kare toh kaun pakadega? Uske upar ka Error Boundary! Isliye nested boundaries important hain.\n\nInterview mein ye list yaad rakhna  - agar interviewer pooche "Error Boundaries ki limitations kya hain?" toh ye chaar points confidently bol do.',
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'In practice, use the react-error-boundary library. It provides a functional wrapper with reset capability: `<ErrorBoundary FallbackComponent={ErrorFallback} onReset={() => queryClient.clear()}>`. Much easier than writing a class component.',
          hinglish: 'Production mein khud class component likhne ki zarurat nahi  - react-error-boundary library use karo. Ye ek clean functional API deta hai: <ErrorBoundary FallbackComponent={ErrorFallback} onReset={() => queryClient.clear()} resetKeys={[userId]}>. Iska fayda ye hai ki tumhe class component ka syntax yaad nahi rakhna padta, reset functionality built-in milti hai, aur resetKeys change hone pe boundary automatically reset ho jaata hai.\n\nFallbackComponent ko error aur resetErrorBoundary function milta hai  - toh tum ek "Try Again" button bana sakte ho jo error clear karke component dubara render kare. Real apps mein ye user experience ke liye bahut important hai  - user ko poora page reload nahi karna chahiye ek widget ke crash ke liye.\n\nInterview mein agar "production mein Error Boundaries kaise implement karte ho?" poochhe, toh react-error-boundary mention karo aur explain karo ki ye class component ka wrapper hai with added features like reset, retry, and error logging callbacks. Ye dikhata hai ki tum production-ready code likhte ho, sirf textbook knowledge nahi hai.',
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Error Boundaries = try/catch for your component tree. Place them at multiple levels (app, route, widget) for graceful degradation. One of the few remaining reasons class components exist.',
          hinglish: 'Error Boundary ka poora picture yaad rakho: Ye component tree ke liye try/catch hai. getDerivedStateFromError render phase mein state update karta hai, componentDidCatch commit phase mein error log karta hai. Multiple levels pe lagao  - app, route, widget  - taaki blast radius minimize ho. Ye class component chahiye (no hook alternative yet). Sirf rendering errors catch karta hai  - event handlers aur async code ke liye regular try/catch lagao.\n\nEk senior dev ki tarah socho  - har third-party integration ko Error Boundary mein wrap karo, har route ko wrap karo, aur app level pe ek final safety net rakho. Production mein react-error-boundary library use karo with error reporting service (Sentry/DataDog) integration.\n\nInterview mein ye topic 3-4 follow-up questions generate karta hai: "Class component kyun chahiye?" "Kya errors catch NAHI karta?" "Production mein kaise implement karoge?" "Multiple boundaries ka placement strategy kya hai?"  - sab ke answers upar cover ho chuke hain. Ye sab yaad rakho!',
        },
      ],
    },
    {
      id: 'ch8-s2',
      title: 'Portals',
      content: [
        {
          type: 'text',
          markdown: `Portals let you render a child into a **different DOM node** outside the parent component's DOM hierarchy  - while keeping it inside the React component tree.\n\nThis is essential for modals, tooltips, dropdown menus, and toast notifications that need to "break out" of their parent's CSS context (overflow: hidden, z-index stacking).`,
          hinglish: 'Portal ko aise samjho  - tumhara component React tree mein ek jagah hai (jaise ek card ke andar), lekin uska DOM output kahi aur render hona chahiye (jaise body ke direct child mein). Kyun? Kyunki CSS ki wajah se! Agar parent pe overflow: hidden hai ya z-index stacking context bana hai, toh modal ya tooltip clip ho jaayega ya peeche chup jaayega.\n\ncreatePortal(what, where)  - do arguments: pehla hai kya render karna hai (JSX), doosra hai kahan render karna hai (DOM node, usually document.body). React component tree mein toh ye apne parent ka child hai  - context milega, events bubble honge  - lekin DOM mein ye bilkul alag jagah render hoga.\n\nReal-world analogy: socho tum office mein baithe ho (parent component) aur tumhe conference room mein presentation deni hai (portal target). Tum office ka employee ho (React tree mein parent ka child), lekin physically conference room mein ho (DOM mein alag jagah). Boss ka email (context/events) tumhe dono jagah milega.\n\nModals, tooltips, dropdown menus, toast notifications, aur floating elements  - ye sab portals ke classic use cases hain. Bina portal ke tumhe CSS hacks lagane padte (z-index wars, overflow visible karna) jo maintainability ka nightmare hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `import { createPortal } from 'react-dom';\n\nfunction Modal({ isOpen, onClose, children }) {\n  if (!isOpen) return null;\n\n  // Renders children into document.body instead of parent's DOM\n  return createPortal(\n    <div className="modal-overlay" onClick={onClose}>\n      <div className="modal-content" onClick={e => e.stopPropagation()}>\n        <button className="close-btn" onClick={onClose}>×</button>\n        {children}\n      </div>\n    </div>,\n    document.body  // target DOM node  - rendered HERE in the DOM\n  );\n}\n\n// Usage\nfunction UserProfile() {\n  const [showModal, setShowModal] = useState(false);\n  return (\n    <div className="card" style={{ overflow: 'hidden' }}>\n      <button onClick={() => setShowModal(true)}>Edit Profile</button>\n      {/* Modal escapes the overflow: hidden container! */}\n      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>\n        <EditProfileForm />\n      </Modal>\n    </div>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [7, 8, 9, 10, 11, 12, 13, 14], annotation: 'createPortal(what, where)  - renders JSX into a different DOM node' },
            { lines: [14], annotation: 'document.body is the common target  - modal renders at the root of the page' },
            { lines: [9], annotation: 'stopPropagation prevents clicks inside the modal from closing it' },
            { lines: [22, 25, 26, 27], annotation: 'Even though the card has overflow:hidden, the modal renders outside it' },
          ],
        },
        {
          type: 'text',
          markdown: `### Event Bubbling Through Portals\n\nThis is a **critical interview detail**: even though the portal renders in a different DOM location, **React events still bubble through the React tree**, not the DOM tree.`,
          hinglish: 'YE INTERVIEW KA FAVORITE QUESTION HAI  - aur zyaadatar candidates galat jawab dete hain. Suno dhyan se: Portal ka DOM node body mein hai, lekin jab tum portal ke andar kuch click karte ho, React ka synthetic event React component tree ke through bubble hota hai, DOM tree ke through NAHI.\n\nIska matlab: agar Parent component pe onClick hai aur PortalChild uske andar hai, toh portal ke button pe click karne se Parent ka onClick FIRE HOGA  - even though DOM mein wo button body ke andar hai aur Parent ke div se bilkul alag jagah hai! Browser ka native event toh DOM tree follow karega, lekin React ka synthetic event system React tree follow karta hai.\n\nYe kyun important hai? Kyunki ye React ka design principle hai  - "component tree hi sach hai, DOM tree sirf implementation detail hai." Portals DOM placement change karte hain, lekin React behavior (events, context, error boundaries) component tree follow karta hai.\n\nInterview mein agar ye poochha jaaye toh pehle ye fact bolo, phir ek example do (parent onClick + portal child), aur phir explain karo ki React synthetic events use karta hai jo component tree follow karte hain. Ye answer top 5% candidates mein daal dega.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Event bubbling  - follows React tree, NOT DOM tree\nfunction Parent() {\n  const handleClick = () => console.log('Parent caught click!');\n\n  return (\n    <div onClick={handleClick}>\n      <p>Parent content</p>\n      <PortalChild />\n    </div>\n  );\n}\n\nfunction PortalChild() {\n  // Renders into document.body in the DOM\n  // But React still treats it as a child of Parent\n  return createPortal(\n    <button>Click me</button>,\n    document.body\n  );\n}\n\n// Clicking the button:\n// DOM: button is inside <body>, NOT inside Parent's <div>\n// React: click bubbles up the REACT tree: button → PortalChild → Parent\n// Result: handleClick fires! "Parent caught click!"`,
          highlights: [6, 16, 17, 18, 24],
          caption: 'React events bubble through the component tree, not the DOM tree',
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Portals: render DOM elsewhere, but React behavior stays the same. Events bubble through the React tree, context is accessible, and the component lifecycle works normally. The portal is just a DOM placement mechanism.',
          hinglish: 'Portal ka one-line summary: "DOM placement badalta hai, React behavior nahi." createPortal se component ka rendered output kisi bhi DOM node mein bhej sakte ho, lekin React ke perspective se sab kuch normal hai  - events component tree mein bubble hote hain, Context providers kaam karte hain, Error Boundaries catch karte hain, aur lifecycle methods normally fire hote hain.\n\nInterview ke liye teen key points yaad rakho: (1) createPortal(jsx, domNode)  - JSX ko domNode mein render karta hai. (2) Use cases: modals, tooltips, dropdowns jo CSS constraints (overflow, z-index) se bahar nikalna chahte hain. (3) Gotcha: React events component tree follow karte hain, DOM tree nahi  - ye trick question mein poochha jaata hai.\n\nPractical tip: jab bhi modal banao, ek div#modal-root banao index.html mein aur portal wahan render karo. document.body pe directly render karna bhi kaam karta hai lekin dedicated container cleaner approach hai  - testing mein bhi easy hota hai.',
        },
      ],
    },
    {
      id: 'ch8-s3',
      title: 'Ref Forwarding',
      content: [
        {
          type: 'text',
          markdown: `By default, you can't pass a \`ref\` to a function component  - refs only work on DOM elements and class components. **forwardRef** lets a component receive a ref and forward it to a child DOM element.\n\nThis is essential for building reusable component libraries where consumers need direct DOM access.`,
          hinglish: 'Pehle problem samjho: tum ek custom FancyInput component banaya hai jo input ke around styling aur label add karta hai. Ab parent component chahta hai ki is input ko programmatically focus kare  - inputRef.current.focus(). Lekin agar tum <FancyInput ref={inputRef} /> karo, toh ref FancyInput component ko milegi, andar ke actual <input> DOM element ko NAHI. Ref wahi ruk jaayegi, andar nahi pahunchegi.\n\nforwardRef ye fix karta hai  - ye component ko ek second argument deta hai (ref) jo tum andar ke DOM element pe laga sakte ho. Socho aise: tumne Amazon pe order kiya aur delivery address apartment ka hai  - forwardRef wo doorman hai jo courier ko sahi flat tak le jaata hai instead of lobby mein chhod dena.\n\nYe component libraries (Material UI, Chakra, Radix) ke liye CRITICAL hai  - consumers ko underlying DOM element access chahiye for focus management, measurements, animations, aur accessibility. Agar tumhari library ke components forwardRef support nahi karte, toh consumers frustrated honge.\n\nReact 19 mein ek exciting change aa raha hai  - ref as a regular prop! Matlab forwardRef wrapper ki zarurat nahi rahegi, ref directly props mein aayega. Lekin abhi ke liye (React 18 tak) forwardRef zaroori hai, aur interviews mein ye poochha jaata hai.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `import { forwardRef, useRef } from 'react';\n\n// Without forwardRef  - ref doesn't work\nfunction BrokenInput(props) {\n  return <input {...props} />;  // no way to access this <input>'s DOM node\n}\n\n// With forwardRef  - ref is forwarded to the DOM element\nconst FancyInput = forwardRef<HTMLInputElement, InputProps>(\n  function FancyInput({ label, ...props }, ref) {\n    return (\n      <div className="input-wrapper">\n        <label>{label}</label>\n        <input ref={ref} {...props} />\n      </div>\n    );\n  }\n);\n\n// Usage  - parent can now access the actual <input> DOM node\nfunction SearchForm() {\n  const inputRef = useRef<HTMLInputElement>(null);\n\n  useEffect(() => {\n    inputRef.current?.focus(); // directly focus the input\n  }, []);\n\n  return <FancyInput ref={inputRef} label="Search" placeholder="Type here..." />;\n}`,
          animated: true,
          steps: [
            { lines: [4, 5], annotation: 'Without forwardRef, passing ref to this component does nothing' },
            { lines: [9, 10], annotation: 'forwardRef passes the ref as a second argument to the component' },
            { lines: [14], annotation: 'The ref is forwarded to the actual DOM input element' },
            { lines: [22, 25, 28], annotation: 'Parent creates a ref and passes it  - gets access to the real <input>' },
          ],
        },
        {
          type: 'text',
          markdown: `### useImperativeHandle  - Customizing the Ref\n\nSometimes you don't want to expose the full DOM node. \`useImperativeHandle\` lets you customize what the ref exposes:`,
          hinglish: 'useImperativeHandle advanced hai lekin bahut powerful concept hai. Problem ye hai: agar tum forwardRef se poora DOM node expose kar do, toh consumer kuch bhi kar sakta hai  - style badal sakta hai, remove kar sakta hai, kuch bhi. Ye encapsulation todta hai. Socho tumne apni car ki chaabi di aur kisi ne engine nikal liya  - tumne itna access dena nahi chaha tha!\n\nuseImperativeHandle se tum decide karte ho ki ref EXACTLY kya expose karega. Video player example mein tum sirf play(), pause(), aur seekTo() expose karte ho  - consumer ke paas poora <video> DOM node nahi hoga, sirf ye teen methods honge. Ye clean API design hai  - jaise vending machine sirf buttons deti hai, andar ka mechanism nahi dikhati.\n\nSyntax: useImperativeHandle(ref, () => ({ method1() {...}, method2() {...} })). Return object mein jo bhi daalo, wahi ref.current pe available hoga. Baaki sab hidden.\n\nYe pattern component libraries mein bahut use hota hai  - form components mein focus() aur reset() expose karo, animation components mein start() aur stop() expose karo. Interview mein useImperativeHandle poochha jaaye toh encapsulation aur clean API ka angle do.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `import { forwardRef, useImperativeHandle, useRef } from 'react';\n\ninterface VideoPlayerRef {\n  play: () => void;\n  pause: () => void;\n  seekTo: (time: number) => void;\n}\n\nconst VideoPlayer = forwardRef<VideoPlayerRef, VideoProps>(\n  function VideoPlayer({ src }, ref) {\n    const videoElement = useRef<HTMLVideoElement>(null);\n\n    // Expose only specific methods  - not the entire DOM node\n    useImperativeHandle(ref, () => ({\n      play() {\n        videoElement.current?.play();\n      },\n      pause() {\n        videoElement.current?.pause();\n      },\n      seekTo(time: number) {\n        if (videoElement.current) {\n          videoElement.current.currentTime = time;\n        }\n      },\n    }));\n\n    return <video ref={videoElement} src={src} />;\n  }\n);\n\n// Usage  - clean, limited API\nfunction VideoPage() {\n  const playerRef = useRef<VideoPlayerRef>(null);\n  return (\n    <div>\n      <VideoPlayer ref={playerRef} src="video.mp4" />\n      <button onClick={() => playerRef.current?.play()}>Play</button>\n      <button onClick={() => playerRef.current?.seekTo(0)}>Restart</button>\n    </div>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [3, 4, 5, 6], annotation: 'Define a typed interface for what the ref exposes' },
            { lines: [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26], annotation: 'useImperativeHandle returns a custom object instead of the DOM node' },
            { lines: [38, 39], annotation: 'Parent gets a clean API  - play(), seekTo()  - not raw DOM access' },
          ],
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'forwardRef passes refs through components to DOM elements. useImperativeHandle customizes what the ref exposes. Together they enable clean imperative APIs for complex components like video players, form fields, and animation controllers.',
          hinglish: 'forwardRef aur useImperativeHandle ek team ki tarah kaam karte hain. forwardRef ref ko component ke andar forward karta hai (doorman ka kaam), aur useImperativeHandle decide karta hai ki ref pe kya available hoga (bouncer ka kaam  - "tum andar aa sakte ho, lekin sirf ye rooms access kar sakte ho").\n\nReal-world use: Design system mein Input component banaya, forwardRef se ref forward ki actual <input> pe  - ab parent focus() kar sakta hai. Video player banaya, useImperativeHandle se sirf play/pause/seek expose kiya  - consumer ke paas clean API hai, internal implementation hidden hai.\n\nInterview mein ye combination poochha jaata hai  - "forwardRef kya hai? useImperativeHandle kab use karoge?" Bolo: "forwardRef enables parent components to access child DOM elements through refs. useImperativeHandle lets you customize and restrict what the ref exposes, which is important for encapsulation in component libraries." Short, technical, aur to-the-point.',
        },
      ],
    },
    {
      id: 'ch8-s4',
      title: 'React Server Components',
      content: [
        {
          type: 'text',
          markdown: `React Server Components (RSC) are a paradigm shift: components that **run only on the server** and send rendered HTML (plus a serialized component tree) to the client. They never ship JavaScript to the browser.\n\nThis is the biggest architectural change to React since hooks. Understanding the mental model is increasingly important for interviews, especially at companies using Next.js.`,
          hinglish: 'React Server Components (RSC) React ka sabse bada architectural shift hai hooks ke baad  - aur ye samajhna zaroori hai kyunki Next.js App Router iska default use karta hai. Concept simple hai: kuch components sirf server pe render hote hain aur browser ko ZERO JavaScript bhejte hain. Sirf rendered HTML (aur ek serialized format jo React samjhta hai) client ko jaata hai.\n\nSocho aise: traditional React mein agar tumhe database se data chahiye, toh tum API banate ho, phir client pe useEffect mein fetch karte ho, loading state handle karte ho, error handle karte ho  - bahut boilerplate. Server Components mein tum DIRECTLY database query likh sakte ho component mein kyunki wo server pe chal raha hai! async/await use karo, koi useEffect nahi chahiye, koi loading state manually handle nahi karni.\n\nBundle size ka fayda huge hai  - agar tumhara component ek heavy markdown parser ya syntax highlighter use karta hai (50KB+ library), toh Server Component mein wo library ka JavaScript client ko bilkul nahi jaayega. Server pe render ho gaya, HTML aa gaya, done. Client ka bundle dramatically chhota ho jaata hai.\n\nInterview mein ye increasingly poochha ja raha hai especially Next.js roles ke liye. Key distinction samjho: Server Components = data fetching, heavy computation, zero client JS. Client Components = interactivity (clicks, inputs, hooks). Dono saath mein kaam karte hain  - Server Component ke andar Client Component rakh sakte ho for interactive parts.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Server Component (default in Next.js App Router)\n// This code runs ONLY on the server  - zero JS sent to client\nasync function ProductPage({ params }: { params: { id: string } }) {\n  // Can directly access databases, file system, APIs\n  const product = await db.products.findUnique({\n    where: { id: params.id },\n  });\n\n  const reviews = await db.reviews.findMany({\n    where: { productId: params.id },\n  });\n\n  return (\n    <div>\n      <h1>{product.name}</h1>\n      <p>{product.description}</p>\n      <ReviewList reviews={reviews} />\n      {/* Client Component  - this one ships JS */}\n      <AddToCartButton productId={product.id} price={product.price} />\n    </div>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [3], annotation: 'async component  - can use await directly! No useEffect needed' },
            { lines: [5, 6, 7, 9, 10, 11], annotation: 'Direct database access on the server  - no API layer needed' },
            { lines: [17], annotation: 'ReviewList is also a Server Component  - rendered to HTML on server' },
            { lines: [19], annotation: 'AddToCartButton needs interactivity  - must be a Client Component' },
          ],
        },
        {
          type: 'text',
          markdown: `### The Server/Client Boundary\n\nThe \`"use client"\` directive marks the boundary. Everything below it (and its imports) ships JavaScript to the browser:`,
          hinglish: '"use client" directive samajhna bahut important hai — ye ek one-way door hai. Next.js App Router mein by default SARE components Server Components hain. Jab tum file ke top pe "use client" likhte ho, toh wo component AUR uske sab imports client-side ban jaate hain — matlab unka JavaScript browser ko bheja jaata hai.\n\nKab "use client" lagana hai? Jab tumhe chahiye: useState, useEffect, ya koi bhi hook; onClick, onChange ya koi event handler; browser APIs jaise localStorage, window, navigator; ya koi third-party library jo browser mein chalni chahiye. Agar in mein se kuch nahi chahiye — toh Server Component rakhne do, extra JS client ko mat bhejo.\n\nEk important rule: Server Components Client Components ko import kar sakte hain (parent server, child client — theek hai). Lekin Client Components Server Components ko import NAHI kar sakte! Haan, lekin ek workaround hai — Client Component ko Server Component children ya props ke through pass kar sakte ho: <ClientWrapper><ServerComponent /></ClientWrapper>. Ye "composition pattern" hai aur interviews mein poochha jaata hai.\n\nMental model: socho "use client" ke baad ek wall hai. Wall ke is taraf server hai (database access, heavy computation, zero JS), wall ke us taraf browser hai (interactivity, hooks, events). Data server se client ko flow kar sakta hai (props ke through), lekin client se server ko directly nahi (uske liye Server Actions chahiye).',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// This is a Client Component  - "use client" at the top\n"use client";\n\nimport { useState } from 'react';\n\nfunction AddToCartButton({ productId, price }: Props) {\n  const [quantity, setQuantity] = useState(1);\n  const [isAdding, setIsAdding] = useState(false);\n\n  async function handleAddToCart() {\n    setIsAdding(true);\n    await fetch('/api/cart', {\n      method: 'POST',\n      body: JSON.stringify({ productId, quantity }),\n    });\n    setIsAdding(false);\n  }\n\n  return (\n    <div>\n      <select value={quantity} onChange={e => setQuantity(Number(e.target.value))}>\n        {[1, 2, 3, 4, 5].map(n => <option key={n}>{n}</option>)}\n      </select>\n      <button onClick={handleAddToCart} disabled={isAdding}>\n        {isAdding ? 'Adding...' : \`Add to Cart  - $\${price * quantity}\`}\n      </button>\n    </div>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [2], annotation: '"use client"  - this component and everything it imports ships to the browser' },
            { lines: [4, 7, 8], annotation: 'Client Components can use hooks (useState, useEffect, etc.)' },
            { lines: [10, 11, 12, 13, 14, 15, 16], annotation: 'Event handlers, interactivity, browser APIs  - all client-side' },
          ],
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '**Server Components**: data fetching, database access, heavy dependencies (markdown parsers, syntax highlighters). Zero client JS.',
            '**Client Components**: interactivity (onClick, onChange), hooks (useState, useEffect), browser APIs (localStorage, window).',
            '**Key rule**: Server Components can import Client Components, but Client Components CANNOT import Server Components. You can pass Server Components as children/props to Client Components.',
            '**Mental model**: the "use client" directive is like a one-way door. Once you cross it, everything below is client-side.',
          ],
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Server Components = zero-JS components that run on the server. Client Components = traditional React with interactivity. The "use client" boundary separates them. Most of your app should be Server Components, with Client Components only where you need interactivity.',
          hinglish: 'RSC ka mental model simple rakhna hai interview ke liye: Server Components server pe run hote hain, zero JavaScript client ko jaata hai — ye data fetching, database access, aur heavy computation ke liye hain. Client Components traditional React hain with hooks aur interactivity — ye browser mein run hote hain.\n\n"use client" directive boundary set karta hai — ye one-way door hai. Server se client ja sakte ho, client se server nahi (import ke through). Composition pattern se Server Components ko Client Components ke children mein pass kar sakte ho.\n\nBest practice: app ka zyaadatar hissa Server Components mein rakho. Sirf wahi components "use client" banao jahan ACTUALLY interactivity chahiye — ek button, ek form, ek dropdown. Bahut common mistake hai poore page ko "use client" bana dena — ye purpose defeat karta hai. Granular boundary rakho: page Server Component ho, uske andar sirf interactive widgets Client Components hon.\n\nInterview mein ye topic rapidly growing hai importance mein. Next.js App Router, Remix, aur future React frameworks sab RSC pe based hain. Agar tum ye concept clearly explain kar sako with the composition pattern, toh modern React ka solid understanding dikhta hai.',
        },
      ],
    },
    {
      id: 'ch8-s5',
      title: 'Concurrent Features',
      content: [
        {
          type: 'text',
          markdown: `React 18 introduced **Concurrent Rendering**  - the ability to prepare multiple versions of the UI simultaneously. This is the payoff of the Fiber architecture we covered in Chapter 7.\n\nThe key concurrent features you should know for interviews:`,
          hinglish: 'Concurrent Rendering React 18 ka crown jewel hai — aur ye Fiber architecture ka asli payoff hai jo humne Chapter 7 mein padha. Pehle React synchronous tha — ek render shuru hua toh khatam hone tak kuch aur nahi ho sakta tha. Ab React "concurrent" hai — ek saath multiple UI versions prepare kar sakta hai aur urgent kaam pehle kar sakta hai.\n\nSocho restaurant mein ek chef hai. Pehle wo ek dish start karta tha toh complete hone tak kuch aur nahi banata tha — chahe customer wait kare. Concurrent mode mein chef ek dish bana raha hai, beech mein urgent order aaya toh pehla dish pause karke urgent order pehle serve karta hai, phir wapas aake pehli dish complete karta hai.\n\nTeenkey concurrent features hain: (1) useTransition — state update ko low priority mark karo. (2) useDeferredValue — value ko lazy copy banao jo heavy render block na kare. (3) Suspense — data loading ke time fallback dikhao. Ye teeno milke ensure karte hain ki user interface hamesha responsive rahe, chahe kitna bhi heavy computation ho background mein.\n\nInterview mein concurrent rendering poochha jaaye toh Fiber se connect karo — "Fiber architecture ne rendering ko interruptible banaya, aur concurrent features us capability ka consumer-facing API hain." Ye dikhata hai ki tum surface level nahi, deep understanding rakhte ho.',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// useTransition  - mark a state update as non-urgent\nimport { useState, useTransition } from 'react';\n\nfunction TabContainer() {\n  const [tab, setTab] = useState('home');\n  const [isPending, startTransition] = useTransition();\n\n  function selectTab(nextTab: string) {\n    startTransition(() => {\n      setTab(nextTab);  // low priority  - won't block user input\n    });\n  }\n\n  return (\n    <div>\n      <TabBar activeTab={tab} onSelect={selectTab} />\n      <div style={{ opacity: isPending ? 0.7 : 1 }}>\n        {tab === 'home' && <Home />}\n        {tab === 'posts' && <Posts />}       {/* slow to render */}\n        {tab === 'contacts' && <Contacts />} {/* slow to render */}\n      </div>\n    </div>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [6], annotation: 'useTransition gives you isPending (loading indicator) and startTransition (wrapper)' },
            { lines: [9, 10, 11], annotation: 'Wrapping setTab in startTransition: React can interrupt this render for urgent work' },
            { lines: [17], annotation: 'isPending lets you show the old content with a visual hint while new content prepares' },
            { lines: [19, 20], annotation: 'Even if Posts/Contacts are slow, the TabBar stays responsive' },
          ],
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// useDeferredValue  - defer an expensive re-render\nimport { useState, useDeferredValue, memo } from 'react';\n\nfunction SearchResults() {\n  const [query, setQuery] = useState('');\n  const deferredQuery = useDeferredValue(query);\n\n  // query updates immediately (input stays responsive)\n  // deferredQuery lags behind during heavy renders\n  const isStale = query !== deferredQuery;\n\n  return (\n    <div>\n      <input value={query} onChange={e => setQuery(e.target.value)} />\n      <div style={{ opacity: isStale ? 0.5 : 1 }}>\n        <HeavyResultsList query={deferredQuery} />\n      </div>\n    </div>\n  );\n}\n\n// The heavy list uses the deferred value  - renders at lower priority\nconst HeavyResultsList = memo(function HeavyResultsList({ query }: { query: string }) {\n  const results = filterLargeDataset(query); // expensive!\n  return (\n    <ul>\n      {results.map(r => <li key={r.id}>{r.name}</li>)}\n    </ul>\n  );\n});`,
          animated: true,
          steps: [
            { lines: [6], annotation: 'deferredQuery = a "lagging" copy of query that updates at lower priority' },
            { lines: [10], annotation: 'Detect staleness by comparing current vs deferred value' },
            { lines: [15, 16], annotation: 'Stale content shown at reduced opacity  - user knows update is coming' },
            { lines: [23], annotation: 'memo + deferredQuery: the list only re-renders when the deferred value changes' },
          ],
        },
        {
          type: 'text',
          markdown: `### Suspense for Data Fetching\n\nSuspense is expanding beyond lazy loading to handle **data fetching** boundaries. Libraries like React Query and Next.js already support this:`,
          hinglish: 'Suspense ab sirf lazy loading ke liye nahi  - data fetching ke liye bhi use hota hai! Jab data load ho raha hai toh Suspense ek fallback (skeleton/spinner) dikhata hai, aur jab data aa jaaye toh actual component render karta hai. Loading states ka jhanjhat khatam!',
        },
        {
          type: 'code',
          language: 'tsx',
          code: `// Suspense for data fetching (with a compatible library)\nimport { Suspense } from 'react';\nimport { useSuspenseQuery } from '@tanstack/react-query';\n\nfunction App() {\n  return (\n    <Suspense fallback={<PageSkeleton />}>\n      <UserDashboard />\n    </Suspense>\n  );\n}\n\nfunction UserDashboard() {\n  // useSuspenseQuery "suspends" while loading\n  // The nearest Suspense boundary catches it and shows fallback\n  const { data: user } = useSuspenseQuery({\n    queryKey: ['user'],\n    queryFn: fetchCurrentUser,\n  });\n\n  // No loading state to handle! If we reach here, data exists.\n  return (\n    <div>\n      <h1>Welcome, {user.name}</h1>\n      <Suspense fallback={<StatsSkeleton />}>\n        <UserStats userId={user.id} />\n      </Suspense>\n    </div>\n  );\n}`,
          animated: true,
          steps: [
            { lines: [7, 8, 9], annotation: 'Suspense boundary catches the "suspension" and shows a skeleton' },
            { lines: [16, 17, 18, 19], annotation: 'useSuspenseQuery throws a promise while loading  - Suspense catches it' },
            { lines: [21, 24], annotation: 'Below the query, data is guaranteed to exist  - no null checks needed' },
            { lines: [25, 26, 27], annotation: 'Nested Suspense: UserStats loads independently after user data resolves' },
          ],
        },
        {
          type: 'text',
          markdown: `### Streaming SSR\n\nConcurrent React also enables **streaming server-side rendering**. Instead of waiting for the entire page to render on the server, React can stream HTML progressively:`,
          hinglish: 'Streaming SSR matlab server poora page render hone ka wait nahi karta  - jitna ready hai utna bhej deta hai. Pehle header aur layout aa jaata hai, fir data wale sections tukdon mein aate hain. User ko turant kuch dikhta hai, poora blank page nahi.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Server sends the HTML shell immediately (header, layout, skeletons)',
            'As each Suspense boundary resolves on the server, React streams the HTML chunk to the client',
            'Client-side React hydrates each chunk independently as it arrives',
            'Result: faster Time to First Byte, progressive loading, no full-page blocking',
          ],
        },
        {
          type: 'callout',
          variant: 'takeaway',
          text: 'Concurrent React summary: useTransition defers state updates, useDeferredValue defers value propagation, Suspense for data creates loading boundaries, and streaming SSR sends HTML progressively. All built on Fiber\'s interruptible rendering.',
          hinglish: 'Concurrent React ka poora summary: useTransition se state updates defer karo, useDeferredValue se value propagation defer karo, Suspense se loading boundaries banao, aur Streaming SSR se HTML tukdon mein bhejo. Ye sab Fiber ki interruptible rendering ki wajah se possible hai.',
        },
      ],
    },
  ],
}
