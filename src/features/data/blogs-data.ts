import { Blog } from "../types/blog";

export const blogs: Blog[] = [
  {
    slug: "how-ai-actually-works-a-short-story",
    title: "How AI Actually Works: From Raw Text to Thinking Machines",
    subtitle:
      "From a simple text prompt to intelligent responses — understanding the technology behind modern AI.",
    description:
      "Ever wondered what happens when you send a message to ChatGPT? Explore how tokenization, embeddings, transformers, neural networks, training, and reasoning come together to power modern AI.",
    image: "/blog/how-ai-llm-pipeline.png",
    date: "Dec 21, 2026",
    readTime: "8 min read",
    tags: ["AI", "LLM", "Machine Learning", "Tech"],
    author: "Mayur Shelke",
    content: [
      "Every time you ask ChatGPT a question, generate code with Claude, or use an AI-powered tool, something interesting happens behind the scenes. You type a sentence, and within seconds, a machine responds with something that feels surprisingly human. It understands your question, connects different ideas, and sometimes even solves problems that require multiple steps of reasoning. But how does it actually work? Is there a brain inside the computer? Does AI understand language the same way humans do? Or is it simply predicting what comes next? The reality is more interesting than you might think. Modern AI is built on several technologies working together, each solving a different part of the problem. Let's follow the journey of a simple text message and understand how it becomes an intelligent-looking response.",

      "## 1. From Rules to Learning: Where AI Began",

      "The idea of intelligent machines isn't new. Back in 1950, British mathematician Alan Turing introduced a question that would shape the future of computing: Can machines think? He proposed what became known as the Turing Test, where a machine would be considered intelligent if a human couldn't reliably distinguish its responses from those of another human.",

      "Early AI systems attempted to achieve this using predefined rules. Developers manually programmed instructions such as: If the user says hello, respond with a greeting. If the user asks about the weather, return weather information. If a particular condition is true, execute a specific action. This worked for simple problems, but human language is unpredictable. There are too many ways to express the same idea, and writing a rule for every possible situation quickly becomes impossible.",

      "That's where Machine Learning changed everything. Instead of telling computers exactly what to do, we started giving them data and allowing them to discover patterns themselves. Deep Learning took this further by introducing multi-layer neural networks inspired by the way biological brains process information. This shift — from manually written rules to learning patterns from data — became the foundation of modern AI.",

      "## 2. Guessing, Not Searching: How LLMs Generate Answers",

      "Today, one of the most popular forms of AI is the Large Language Model (LLM). Models such as ChatGPT, Claude, and Gemini are trained on enormous amounts of text, allowing them to learn relationships between words, sentences, concepts, and different forms of information.",

      "But here's something important: an LLM doesn't normally search the internet every time you ask a question. Its fundamental job is to predict the next token based on the tokens it has already received. Imagine typing: The capital of India is... Based on patterns learned during training, the model assigns probabilities to possible next tokens. New Delhi would receive a much higher probability than an unrelated answer.",

      "It then generates the response one token at a time, using the newly generated tokens as additional context. This process is called autoregressive generation. However, predicting based on learned patterns comes with a limitation. An LLM can produce an answer that sounds completely convincing but contains incorrect information. This is commonly called an AI hallucination.",

      "To reduce this problem, developers combine LLMs with technologies such as RAG (Retrieval-Augmented Generation), which retrieves relevant information from external sources before generating an answer; Web Search, which allows models to access more recent information; and Tool Calling, which enables AI to interact with APIs, databases, and external applications. Understanding this distinction is important: an LLM generates language, while additional tools can help it access and verify real-world information.",

      "## 3. Tokenization: How AI Reads Your Message",

      "Before an AI model can process your message, it needs to convert your text into something a computer can work with. Computers don't directly understand sentences. They operate on numerical representations. This is where tokenization comes in.",

      "A tokenizer breaks your text into smaller pieces called tokens. A token might represent an entire word, part of a word, punctuation, or even a character. For example, the sentence 'Artificial Intelligence is interesting!' might be split into pieces similar to: ['Artificial', ' Intelligence', ' is', ' interesting', '!']. Each token is then mapped to a numerical identifier called a Token ID.",

      "The model doesn't receive your original sentence in the same way you see it. It receives a sequence of token IDs that can be processed mathematically. There's another important concept here: the context window. A context window represents the amount of information a model can process within a single interaction. It includes the conversation history and other information supplied to the model, as well as space for its response. Think of it as the model's working space. A larger context window allows it to handle longer conversations, documents, and more complex instructions.",

      "## 4. Embeddings: Giving Numbers Meaning",

      "Now we have token IDs, but there's still a problem. A token ID is just an identifier. It doesn't tell the model that 'King' and 'Queen' are related or that 'Developer' and 'Programmer' have similar meanings. This is where embeddings enter the picture.",

      "An embedding converts a token ID into a vector — essentially a list of numerical values that represents learned information about that token. These vectors exist in a high-dimensional mathematical space. During training, the model learns representations that capture useful relationships between words and concepts. For example, words with related meanings may develop similar representations. This allows the model to work with more than just individual words. It can learn relationships, similarities, and contextual patterns.",

      "But meaning isn't the only thing that matters. Word order is equally important. Consider these two sentences: 'The dog chased the cat' and 'The cat chased the dog'. They contain almost the same words, but their meanings are completely different. That's why transformer models also use positional information to represent where tokens appear in a sequence. Depending on the architecture, this can involve positional embeddings or other positional encoding techniques. Now the model has numerical representations containing both token information and information about sequence position.",

      "## 5. Transformers: The Architecture Behind Modern LLMs",

      "The Transformer architecture is arguably one of the biggest breakthroughs in modern AI. Introduced in the 2017 research paper 'Attention Is All You Need', transformers changed how machines process language. Before transformers, many language models relied heavily on processing sequences one step at a time. Transformers introduced a powerful mechanism called self-attention, allowing tokens to consider information from other tokens when building contextual representations.",

      "Let's understand this with a simple example: 'Rahul dropped his phone because it was broken.' When processing this sentence, the model needs to understand what 'it' refers to. Self-attention helps the model learn relationships between tokens, allowing the representation of 'it' to incorporate relevant information from 'phone' and the surrounding context.",

      "At a high level, a Transformer block contains two important components:",

      "**1. Self-Attention:** This mechanism determines how much information one token should gather from other tokens. It uses three mathematical representations: Query (Q), which represents what information a token is looking for; Key (K), which represents what information another token contains; and Value (V), which represents the information that should be passed along. The model compares queries and keys to calculate attention scores, then uses those scores to combine information from the value vectors.",

      "**2. Feed-Forward Network:** After attention combines contextual information, a feed-forward neural network processes each token's representation further. Modern transformers stack multiple such layers, gradually building richer representations of the input.",

      "Finally, the model produces scores for possible next tokens. These scores are converted into probabilities, and a decoding strategy selects the next token. The process repeats until the response is complete. This is the fundamental mechanism behind how modern LLMs generate text.",

      "## 6. Training: How Does an AI Model Actually Learn?",

      "So far, we've discussed how a model processes and generates text. But how does it learn all these patterns in the first place? This happens during training. Imagine starting with a neural network whose parameters — the numerical values controlling its behaviour — are initially untrained. The model receives training text and attempts to predict the next token. Initially, its predictions are often incorrect.",

      "A training process helps it gradually improve through four major steps:",

      "**1. Forward Pass:** The input passes through the neural network, and the model generates a prediction.",

      "**2. Loss Calculation:** The predicted output is compared with the expected output using a loss function. This measures how far the prediction is from the target.",

      "**3. Backpropagation:** The model calculates how different parameters contributed to the error by computing gradients.",

      "**4. Gradient Descent:** An optimization algorithm uses these gradients to adjust the parameters and reduce the loss.",

      "This process repeats across enormous training datasets and many iterations. Over time, the model becomes better at predicting tokens and learning patterns in language. One important distinction: training isn't simply memorizing billions of sentences. The goal is to learn statistical patterns that allow the model to generate useful responses to inputs it hasn't encountered before. The resulting collection of learned parameters is what gives a trained model its capabilities.",

      "## 7. From Base Model to AI Assistant: SFT and RLHF",

      "A model trained to predict text isn't automatically a helpful assistant. It might complete a paragraph, continue a conversation, or generate text, but that doesn't necessarily mean it knows how to follow instructions or respond appropriately to users. This is where post-training becomes important.",

      "Two major techniques are used to shape the behaviour of language models.",

      "**Supervised Fine-Tuning (SFT):** During SFT, the model is trained using examples of desirable inputs and outputs. For example, a user might ask, 'Explain APIs in simple language.' The expected response could be, 'An API is a way for two software applications to communicate with each other.' By learning from many such examples, the model becomes better at following instructions and producing useful responses.",

      "**Reinforcement Learning from Human Feedback (RLHF):** SFT helps the model follow instructions, but how do we teach it which responses people actually prefer? RLHF addresses this by collecting human preferences. For example, humans may compare two answers to the same question and indicate which one is more helpful, accurate, or clear. These preferences can be used to train a reward model, which helps guide further optimization of the language model.",

      "The result is a model that is not only capable of generating text but is also better aligned with the expectations of users. In simple terms: Training develops the model's capabilities. Post-training shapes how those capabilities are used.",

      "## 8. Reasoning Models: Teaching AI to Think Before Answering",

      "Traditional language models are optimized to generate the next token based on context. They can solve many problems, but complex mathematical questions, coding challenges, and multi-step reasoning tasks can still be difficult. This has led to the development of reasoning-focused models.",

      "Models such as DeepSeek-R1 introduced a different emphasis: spending additional computation during the response-generation process to work through complex problems before producing a final answer. Instead of immediately responding, reasoning models can generate intermediate reasoning steps, reconsider approaches, and explore possible solutions. This is often associated with Chain of Thought (CoT) reasoning.",

      "Another interesting development is Reinforcement Learning with Verifiable Rewards (RLVR). Unlike traditional human preference feedback, RLVR uses tasks where results can be objectively checked. For example, a mathematical answer can be checked against the correct result, generated code can be evaluated using test cases, and a logical problem can be checked against a known solution. The model receives a reward based on whether its output satisfies the verification criteria. This helps improve performance in domains where correctness can be measured.",

      "An important distinction: reasoning models aren't necessarily thinking like humans. They are using learned computational processes and additional inference-time computation to solve problems more effectively.",

      "## The Bigger Picture: How Everything Connects",

      "Let's return to the original question: what happens when you send a message to ChatGPT? Your message is first converted into tokens. Those tokens are mapped to numerical embeddings and combined with positional information. The Transformer processes these representations through attention and neural network layers, building contextual information and predicting the next token.",

      "The model generates tokens repeatedly until it produces a complete response. Behind the scenes, training has taught it language patterns, post-training has shaped its assistant behaviour, and reasoning techniques can help it handle more complicated problems.",

      "**Here's the entire journey in one line:** Text → Tokens → Token IDs → Embeddings → Transformers → Predictions → Response.",

      "And behind that pipeline sits an enormous amount of training, optimization, and engineering.",

      "## Final Thoughts",

      "What makes modern AI fascinating isn't just that it can generate human-like text. It's how several mathematical concepts, neural network architectures, and training techniques come together to make that possible. From Turing's early questions about machine intelligence to today's reasoning models, AI has evolved from manually programmed rules into systems that learn complex patterns from data.",

      "And we're still at an early stage of understanding what these systems can do. If you're a developer, understanding these fundamentals gives you a much better starting point for working with LLM APIs, building AI-powered applications, implementing RAG systems, and exploring AI agents. Because building with AI becomes much more interesting when you understand what's actually happening behind the prompt.",
    ],
    references: [
      {
        title: "OpenAI Tokenizer",
        url: "https://platform.openai.com/tokenizer",
        description:
          "Type any text and see how GPT models split it into tokens.",
      },
      {
        title: "Tiktokenizer",
        url: "https://tiktokenizer.vercel.app/",
        description: "Compare tokens and token IDs across different models.",
      },
      {
        title: "LLM Visualization",
        url: "https://bbycroft.net/llm",
        description:
          "An interactive 3D walkthrough of how a GPT-style Transformer works.",
      },
    ],
  },
  {
    slug: "building-authentication-system-from-scratch",
    title: "Building an Authentication System from Scratch",
    subtitle: "JWT, Sessions, OAuth — understanding auth the right way",
    description:
      "A deep dive into building a secure authentication system using Node.js. Covers password hashing, JWT tokens, refresh tokens, session management, and OAuth 2.0 integration.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    date: "Mar 15, 2026",
    readTime: "8 min read",
    tags: ["Node.js", "Security", "Backend"],
    author: "Mayur Shelke",
    content: [
      "Authentication is the backbone of any modern web application. Whether you're building a simple blog or a complex SaaS platform, understanding how auth works under the hood is essential for every developer.",
      "## Why Build Auth from Scratch?",
      "While libraries like Passport.js and NextAuth make it easy to add authentication, understanding the fundamentals helps you make better architectural decisions and debug issues faster. Let's break down the core concepts.",
      "## Password Hashing with bcrypt",
      "Never store passwords in plain text. Use bcrypt to hash passwords before storing them in your database. bcrypt automatically handles salting, which protects against rainbow table attacks. The cost factor (salt rounds) determines how computationally expensive the hash is — a higher value means more security but slower hashing.",
      "## JSON Web Tokens (JWT)",
      "JWTs are a compact, URL-safe way to represent claims between two parties. A JWT consists of three parts: Header (algorithm and token type), Payload (claims like user ID and expiration), and Signature (ensures the token hasn't been tampered with). The server signs the token with a secret key, and the client sends it with each request.",
      "## Access Tokens vs Refresh Tokens",
      "Access tokens should be short-lived (15 minutes to 1 hour) to minimize damage if compromised. Refresh tokens are long-lived and stored securely (HTTP-only cookies) to obtain new access tokens without requiring the user to log in again. This pattern balances security with user experience.",
      "## Session-Based Authentication",
      "An alternative to JWTs is session-based auth, where the server stores session data and sends the client a session ID cookie. This approach gives you more control — you can invalidate sessions instantly, track active sessions, and store server-side state. The trade-off is that it requires server-side storage (Redis is a popular choice).",
      "## OAuth 2.0 Integration",
      "OAuth 2.0 allows users to log in with their existing accounts (Google, GitHub, etc.). The flow involves redirecting users to the provider, receiving an authorization code, exchanging it for tokens, and fetching user profile data. Libraries like Passport.js simplify this process significantly.",
      "## Security Best Practices",
      "Always use HTTPS in production. Set secure, HTTP-only, and SameSite flags on cookies. Implement rate limiting on login endpoints. Use CSRF tokens for session-based auth. Validate and sanitize all inputs. Never expose sensitive information in error messages.",
      "## Conclusion",
      "Building authentication from scratch teaches you the fundamentals that every web developer should understand. Start with password hashing and JWTs, then layer on refresh tokens and OAuth as needed. The key is to understand what each piece does and why it exists.",
    ],
  },
  {
    slug: "nodejs-internal-working-event-loop",
    title: "How Node.js Works Internally — The Event Loop Explained",
    subtitle: "Understanding V8, libuv, and the event loop architecture",
    description:
      "Explore the internal architecture of Node.js — how the V8 engine executes JavaScript, how libuv handles async I/O, and how the event loop orchestrates everything behind the scenes.",
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&q=80",
    date: "Feb 28, 2026",
    readTime: "10 min read",
    tags: ["Node.js", "JavaScript", "Backend"],
    author: "Mayur Shelke",
    content: [
      "Node.js revolutionized server-side development by bringing JavaScript to the backend. But how does it actually work under the hood? Understanding Node.js internals will make you a significantly better backend developer.",
      "## The Big Picture",
      "Node.js is built on top of two main components: V8 (Google's JavaScript engine that compiles JS to machine code) and libuv (a C library that provides async I/O, the event loop, and the thread pool). Together, they enable Node.js to handle thousands of concurrent connections with a single thread.",
      "## V8 Engine — JavaScript Execution",
      "V8 compiles JavaScript directly to native machine code using Just-In-Time (JIT) compilation. It uses two compilers: Ignition (a bytecode interpreter for quick startup) and TurboFan (an optimizing compiler for hot functions). V8 also handles memory management through garbage collection using a generational approach.",
      "## libuv — The Async I/O Engine",
      "libuv is the secret sauce behind Node.js's non-blocking I/O. It provides an event loop, a thread pool (default 4 threads), async TCP/UDP sockets, file system operations, child processes, and more. When Node.js needs to perform I/O, libuv delegates it to the OS kernel or its thread pool.",
      "## The Event Loop — Phase by Phase",
      "The event loop is the core of Node.js. It runs in phases, each with its own queue of callbacks. The phases execute in this order: Timers (setTimeout, setInterval), Pending Callbacks (I/O callbacks deferred to the next iteration), Idle/Prepare (internal use only), Poll (retrieve new I/O events and execute callbacks), Check (setImmediate callbacks), and Close Callbacks (cleanup like socket.on('close')).",
      "## Microtasks vs Macrotasks",
      "Between each phase of the event loop, Node.js processes the microtask queues. process.nextTick() callbacks run first, followed by resolved Promise callbacks. This is why a Promise.resolve().then() always runs before a setTimeout(..., 0). Understanding this priority is crucial for writing predictable async code.",
      "## The Thread Pool",
      "Despite being single-threaded for JavaScript execution, Node.js uses a thread pool (managed by libuv) for operations that can't be handled asynchronously by the OS. This includes file system operations (fs.readFile, fs.writeFile), DNS lookups (dns.lookup), some crypto operations, and zlib compression. The default pool size is 4 threads, configurable via UV_THREADPOOL_SIZE.",
      "## Common Misconceptions",
      "Node.js is NOT single-threaded — JavaScript execution is single-threaded, but Node.js uses multiple threads for I/O. The event loop does NOT run in a separate thread — it runs in the main thread. async/await does NOT make code run in parallel — it's syntactic sugar over Promises, which are still single-threaded.",
      "## Performance Tips",
      "Avoid blocking the event loop with CPU-intensive tasks. Use Worker Threads for CPU-bound operations. Keep callbacks and Promise handlers lightweight. Use streaming for large data processing. Monitor the event loop lag to detect performance issues.",
      "## Conclusion",
      "The event loop is what makes Node.js incredibly efficient for I/O-heavy applications. By understanding how V8, libuv, and the event loop work together, you can write more performant code and debug issues that would otherwise be mysterious.",
    ],
  },
  {
    slug: "react-performance-optimization-guide",
    title: "React Performance Optimization — A Practical Guide",
    subtitle: "Memoization, code splitting, and rendering strategies",
    description:
      "Learn practical techniques to optimize React applications — from avoiding unnecessary re-renders with useMemo and React.memo to code splitting with lazy loading and virtualization.",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    date: "Jan 10, 2026",
    readTime: "7 min read",
    tags: ["React", "Performance", "Frontend"],
    author: "Mayur Shelke",
    content: [
      "React is fast by default, but as your application grows, you'll start noticing performance bottlenecks. This guide covers practical techniques to keep your React app snappy and responsive.",
      "## Understanding Re-renders",
      "A React component re-renders when its state changes, its parent re-renders, or the context it consumes changes. The key to performance is minimizing unnecessary re-renders — renders that produce the same output as before.",
      "## React.memo — Preventing Unnecessary Re-renders",
      "React.memo is a higher-order component that memoizes the rendered output. If the props haven't changed, React skips rendering the component and reuses the last result. Use it for components that render often with the same props, especially in lists or frequently updating parents.",
      "## useMemo and useCallback",
      "useMemo memoizes expensive computed values, while useCallback memoizes function references. Use useMemo for expensive calculations that depend on specific values. Use useCallback for functions passed as props to memoized child components. Don't overuse them — they have their own memory cost.",
      "## Code Splitting with React.lazy",
      "Code splitting breaks your app into smaller chunks loaded on demand. Use React.lazy() with Suspense to lazy-load components that aren't needed immediately — like modals, tabs, or routes. This reduces the initial bundle size and improves Time to Interactive.",
      "## Virtualization for Long Lists",
      "Rendering thousands of items in a list kills performance. Libraries like react-window and react-virtuoso render only the visible items, dramatically improving scroll performance. If you have a list with more than 100 items, virtualization is worth considering.",
      "## State Management Optimization",
      "Keep state as local as possible. Lifting state up too high causes entire subtrees to re-render. Consider using state management libraries like Zustand or Jotai that allow fine-grained subscriptions, so only the components that use specific state slices re-render.",
      "## Image Optimization",
      "Use next/image or similar components for automatic image optimization. Implement lazy loading for images below the fold. Use modern formats like WebP and AVIF. Serve responsive images with srcSet for different screen sizes.",
      "## Conclusion",
      "Performance optimization is about measuring first and optimizing where it matters. Use React DevTools Profiler to identify bottlenecks, then apply the right technique. Don't prematurely optimize — focus on user-perceived performance.",
    ],
  },
];

const toTime = (date: string) => {
  const time = new Date(date).getTime();
  return isNaN(time) ? 0 : time;
};

/** All blogs, newest first. */
export const blogsByDate: Blog[] = [...blogs].sort(
  (a, b) => toTime(b.date) - toTime(a.date),
);
