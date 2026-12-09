import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { setSEO } from '../utils/seo';

interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
  link: string;
}

interface Blog {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  tags: string[];
  image: string;
  content: {
    heading?: string;
    text: string;
  }[];
}

const BLOG_IMAGE_FALLBACK = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200';

const Portfolio: React.FC<{ initialView?: 'Projects' | 'Blogs' }> = ({ initialView }) => {
  const { blogId } = useParams<{ blogId?: string }>();
  const navigate = useNavigate();
  const [view, setView] = useState<'Projects' | 'Blogs'>(initialView ?? 'Projects');

  // Keep the tab in sync when moving between /portfolio and /blog
  useEffect(() => {
    setView(initialView ?? 'Projects');
  }, [initialView]);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const projects: Project[] = [
    {
      title: 'MediCheck',
      category: 'FullStack / Blockchain / Web3',
      description: 'A decentralized medical record system built for transparency and security, allowing users to control their healthcare data.',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800',
      tech: ['Solidity', 'Web3.js', 'Node.js', 'Express', 'MongoDB', 'JWT'],
      link: 'https://medicheck-eight.vercel.app/'
    },
    {
      title: 'Quick QR Generator',
      category: 'Frontend',
      description: 'A free, modern, and easy-to-use QR code generator built with React and Tailwind CSS. Turn any URL or text into scannable QR codes and download as high-quality PNG images. Fully client-side with privacy-first approach.',
      image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&q=80&w=800',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'QRCode Library', 'SVG'],
      link: 'https://qr-code-generator-custodes.vercel.app/'
    },
    {
      title: 'Midway Hospital Website',
      category: 'Frontend',
      description: 'A simple, responsive, and modern hospital website designed to display hospital details, departments, doctors, services, and contact information. Features a clean, user-friendly interface with appointment forms and Google Maps integration.',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800',
      tech: ['React', 'Vite', 'Tailwind CSS', 'Responsive Design'],
      link: 'https://midway-green.vercel.app/'
    },
    {
      title: 'SalesMind AI',
      category: 'Full Stack / AI',
      description: 'An AI-powered sales assistant for SMEs with lead management, AI-generated outreach emails and follow-ups, and lead scoring (0–100 with reasoning). Includes JWT auth, Google OAuth, email MFA and an analytics dashboard with pipeline charts.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'OpenAI API', 'JWT'],
      link: 'https://github.com/Ahmer-kun'
    },
    {
      title: 'VidDown',
      category: 'Full Stack',
      description: 'A multi-platform video downloader supporting YouTube, Instagram, TikTok, Facebook and X with multi-format export. Deployed with Docker Compose, PM2 and Nginx, using yt-dlp and FFmpeg for extraction and conversion.',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
      tech: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'yt-dlp', 'FFmpeg', 'Docker'],
      link: 'https://github.com/Ahmer-kun'
    },
    {
      title: 'NexHub',
      category: 'Frontend',
      description: 'A dark-mode project portfolio aggregator with dynamic project cards, live search, tag filtering and scroll-reveal animations. Built with zero dependencies.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
      tech: ['HTML5', 'CSS3', 'Vanilla JavaScript'],
      link: 'https://nex-hub-portfolio.vercel.app/'
    },
    {
      title: 'Pulse Chat Engine',
      category: 'Full Stack',
      description: 'Real-time communication tool using Socket.io for instant data synchronization and secure messaging.',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800',
      tech: ['Node.js', 'Socket.io', 'React'],
      link: 'https://github.com/Ahmer-kun'
    },
    {
      title: 'Snatchd',
      category: 'Chrome Extension / Developer Tool',
      description: 'A Chrome Extension that reverse-engineers any webpage into clean, developer-friendly code. Extracts rendered DOM, computes used-only CSS, collects assets, detects layout structure, and exports a downloadable ZIP with index.html, styles.css, and design tokens.',
      image: 'https://images.unsplash.com/photo-1607798748738-b15c40d33d57?auto=format&fit=crop&q=80&w=800',
      tech: ['Chrome MV3', 'JavaScript', 'DOM API', 'CSS Extraction', 'JSZip'],
      link: 'https://github.com/Ahmer-kun'
    },
  ];

  const blogs: Blog[] = [
    {
      id: 'tutorial-hell-to-production',
      title: 'From Tutorial Hell to 10 Production Apps: My Self-Taught Path',
      date: 'April 2026',
      excerpt: 'How I stopped watching and started building. The real story of going from zero to 10 deployed applications as a self-taught developer.',
      category: 'Personal Journey',
      tags: ['career', 'learning', 'beginner'],
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200',
      content: [
        {
          heading: "The Beginning: Zero Knowledge, Infinite Confusion",
          text: "I started like everyone else. Opened a code editor for the first time, watched a 'JavaScript in One Hour' video, and thought I was making progress. The first month was pure chaos. I did not understand why my code broke. I did not understand why copying from Stack Overflow sometimes worked and sometimes didn't. I just knew I wanted to build things. The reality was harsh. Tutorials made everything look easy. The instructor typed, and magic happened. When I tried alone, nothing worked. I spent two weeks stuck on a simple to-do app. Two weeks. Looking back, that was my first real test. Most people quit there. I did not."
        },
        {
          heading: "The Tutorial Trap",
          text: "Tutorials are dangerous. Not because they are bad, but because they create the illusion of competence. You watch someone build an e-commerce site in four hours. You follow along. You type the same code. At the end, you have a working project. You feel good. You feel smart. Then you close the video and try to build something on your own. Blank screen. No idea where to start. That is the tutorial trap. I fell into it hard. I completed 15+ online courses. I watched 200+ hours of YouTube. I had certificates from FreeCodeCamp, Coursera, and Udemy. But when someone asked me to build a simple CRUD app from scratch, I froze. The knowledge was there somewhere, but I could not access it. I knew syntax but not structure. I knew functions but not flow. I knew React but not why React worked the way it did."
        },
        {
          heading: "The Breaking Point",
          text: "The breaking point came in month four. I had applied to 30 internships. Zero responses. My portfolio was full of tutorial clones. A Twitter clone. A Netflix clone. A WhatsApp clone. All from tutorials. All identical to thousands of other portfolios. A senior developer messaged me on LinkedIn. He said something I never forgot: 'Your GitHub is a graveyard of other people's code. Build something that fails on your own. Then fix it. Then show me that.' That message hurt. But it was true. I deleted everything. Every tutorial project. Every copied repository. Every certificate that meant nothing. I decided to start from zero and build only original projects. No tutorials. No hand-holding. Just me, documentation, and a lot of debugging."
        },
        {
          heading: "Project One: The Ugly Weather App",
          text: "My first real project was ugly. Really ugly. A weather app that took five days to build. The CSS was broken. The API calls failed half the time. The error handling was non-existent. But I built it alone. No tutorial. No starter code. Just the documentation and my brain. I remember the moment the temperature finally appeared on screen. I almost cried. It was 2 AM. The design was terrible. But that data came from an actual API, through my code, to that screen. No YouTuber typed those lines. I did. That feeling is what started everything. I deployed it on Vercel. The URL was embarrassing. I shared it anyway. Three people visited. Two were my friends. One was my mother. I did not care. It was mine."
        },
        {
          heading: "The Numbers: 10 Projects in 12 Months",
          text: "After that first project, I set a rule. One project per month minimum. No exceptions. Some months I built two. Some months I struggled to finish one. But I never broke the streak. Here is what 12 months produced: Two full-stack MERN applications. One Chrome extension. Three frontend-only projects. One blockchain prototype. One real-time chat engine. One hospital website for a local clinic. One portfolio (the one you are on right now). The quality improved with each project. Project one was ugly. Project five looked professional. Project ten actually got used by real people. The hospital website I built for a local clinic now serves 200+ patients per month. A real client. Real money. Real impact. That does not happen from tutorials."
        },
        {
          heading: "What Actually Worked",
          text: "Three strategies saved me. First, building in public. I shared every project on LinkedIn and Twitter. Not for attention. For accountability. When people expect something, you deliver. Second, fixing my own bugs. I stopped copy-pasting errors into Google. I read the error message. I traced the stack trace. I used debugger statements. The first few times took hours. But after ten bugs, I got faster. After fifty bugs, I became dangerous. Third, contributing to open source. Small fixes at first. A typo in documentation. A missing semicolon. Then bigger fixes. A broken test. A performance improvement. Each pull request taught me how real codebases work. How real teams communicate. How real software is built."
        },
        {
          heading: "What I Learned About Learning",
          text: "Learning to code is not about intelligence. It is about tolerance for frustration. The people who succeed are not the smartest. They are the ones who can sit with a bug for six hours without quitting. They are the ones who break something, fix it, break it again, and laugh. I learned that mistakes are not failures. They are data. Every red screen teaches you something. Every 'undefined is not a function' error is a lesson in JavaScript fundamentals. Every CORS error is a lesson in how the web actually works. I stopped fearing errors. I started celebrating them. An error means you are trying something new. No errors means you are staying safe. Staying safe means you are not growing."
        },
        {
          heading: "Advice for Other Freshers",
          text: "Stop watching. Start building. Delete your tutorial projects. They are not helping you. Build something ugly. Build something broken. Build something that embarrasses you. Then fix it. Then show it to someone. Get feedback. Feel the shame. Improve. Repeat. Do not compare your month three to someone's year five. Compare yourself to yesterday. Did you write one line of code? That is progress. Did you fix one bug? That is progress. Did you deploy something? That is winning. The market does not care about your certificates or your course completion rates. The market cares about what you can build. Show them. Not with words. With deployed, working, accessible applications. That is your real resume."
        },
        {
          heading: "Where I Am Now",
          text: "Today, I have 10 production applications. Some are good. Some are okay. None are perfect. I still get stuck. I still debug for hours. I still question if I belong in this industry. But I also get messages from people who use my software. I get interview calls. I get freelance clients. I get paid for writing code. That was impossible to imagine 12 months ago. The journey from tutorial hell to production apps is not a straight line. It is a series of failures, recoveries, and small wins. If you are stuck in tutorial hell right now, close the video. Open a blank project. Type something. Break something. Fix something. Deploy something. That is the only path."
        }
      ]
    },
    {
      id: 'journey-mern-web3',
      title: 'Mastering the Convergence: My Journey into MERN & Web3',
      date: 'September 2025',
      excerpt: 'How I bridged the gap between traditional full-stack development and the decentralized web through intensive project building.',
      category: 'Personal Journey',
      tags: ['web3', 'fullstack', 'learning'],
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1200',
      content: [
        {
          heading: "The Foundation of Full Stack",
          text: "The transition from standard web development to the world of decentralized applications (dApps) was one of the most challenging and rewarding phases of my career. It started with a curiosity about how data can be truly owned by the user, rather than stored on a centralized server. Learning the MERN stack provided the foundation. Understanding how Node.js communicates with MongoDB and how React can handle complex state was essential."
        },
        {
          heading: "The Web3 Paradigm Shift",
          text: "Adding Web3 into the mix required a massive shift in mindset. Suddenly, I wasn't just making API calls; I was interacting with immutable smart contracts on the blockchain. Every action had a cost (gas), and every state change was permanent. This realization forced me to write cleaner, more optimized code. You can't just 'hotfix' a deployed smart contract—perfection is required from day one."
        },
        {
          heading: "Real-World Application: MediCheck",
          text: "Building MediCheck was the culmination of this learning. I realized that blockchain isn't just a trend—it's a tool for transparency. Integrating Ethers.js with a React frontend to allow users to securely access their medical history without a middleman was the goal. My advice to anyone starting out: build projects that solve real trust issues. The combination of MongoDB for off-chain metadata and Ethereum for on-chain proof is a powerful architectural pattern."
        },
        {
          heading: "The Future of My Development",
          text: "Moving forward, I'm focusing on Layer 2 scaling solutions and high-performance React patterns. The goal is to make the Web3 experience as seamless as Web2. As a fresher, I'm hungry to keep pushing these boundaries and building tools that make the internet a more decentralised, secure place."
        }
      ]
    },
    {
      id: 'tailwind-game-changer',
      title: 'The Utility-First Revolution: Why Tailwind CSS is a Game Changer',
      date: 'October 2025',
      excerpt: 'An in-depth look at how utility-first CSS transformed my workflow from slow design-iterations to rapid, high-fidelity UI engineering.',
      category: 'Technical Analysis',
      tags: ['technical', 'css', 'frontend'],
      image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=1200',
      content: [
        {
          heading: "Solving the Naming Nightmare",
          text: "Style management in large-scale React applications has always been a point of friction. Traditional CSS or even SASS often leads to bloated files and naming collisions. That's where Tailwind CSS changed everything for me. With a utility-first approach, I stopped worrying about naming my classes 'container-main-v2-final-fixed' and started focusing on building the UI. It feels like writing CSS at the speed of thought."
        },
        {
          heading: "Consistency by Constraint",
          text: "The constraints provided by the default Tailwind theme ensure that the spacing, typography, and colors remain consistent throughout the app. Instead of picking arbitrary hex codes or pixel values, I work within a proven system. This leads to a much more professional finish with significantly less effort. In my A² Dev portfolio, every single pixel is positioned using Tailwind's robust grid and flexbox utilities."
        },
        {
          heading: "Performance and Purging",
          text: "One of the biggest misconceptions about Tailwind is that it makes your CSS files huge. In reality, because of the JIT (Just-In-Time) compiler, the final CSS bundle only includes the utilities you actually use. This results in incredibly small and fast-loading websites, which is critical for both user experience and SEO rankings."
        }
      ]
    },
    {
      id: 'building-projects-fresher',
      title: 'The "Build or Die" Mentality: Projects vs Tutorials',
      date: 'December 2025',
      excerpt: 'Why watching tutorials can lead to the "illusion of competence" and how building real-world software is the only way to grow.',
      category: 'Career Insights',
      tags: ['career', 'mindset'],
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200',
      content: [
        {
          heading: "Escaping Tutorial Hell",
          text: "As a fresher in the tech industry, the most common hurdle is the 'experience trap.' How do you get experience without a job, and how do you get a job without experience? The answer is simple: build. Build things that actually work. Watching tutorials is a great way to start, but you don't truly learn until you break something. Tutorial hell is a real place where you feel competent but can't build a project from a blank screen."
        },
        {
          heading: "The Power of Debugging",
          text: "When I built the Pulse Chat Engine, I spent hours debugging socket connections. Those hours—frustrating as they were—taught me more about networking, latency, and concurrency than any 10-minute video ever could. Real learning happens in the terminal, reading documentation, and understanding why a specific line of code failed."
        },
        {
          heading: "Curating a Meaningful Portfolio",
          text: "Don't just follow a tutorial to make a clone. Take an idea, even a small one, and try to implement it from scratch. Your GitHub profile should be a graveyard of experiments and a museum of your best work. That's what employers are actually looking for—proof of curiosity, the ability to solve problems, and a 'Build or Die' mentality that ensures you never stop learning."
        }
      ]
    },
    {
      id: 'chrome-extensions-mv3-architecture',
      title: 'Under the Hood: How Chrome Extensions Actually Work in MV3',
      date: 'February 2026',
      excerpt: 'A technical breakdown of Manifest V3 architecture — service workers, content scripts, and the messaging system that ties it all together.',
      category: 'Technical Deep-Dive',
      tags: ['technical', 'chrome', 'extension'],
      image: 'https://images.unsplash.com/photo-1607798748738-b15c40d33d57?auto=format&fit=crop&q=80&w=1200',
      content: [
        {
          heading: "MV3: Why Google Rewrote the Rules",
          text: "Manifest V3 wasn't just a version bump — it was a fundamental rethinking of how extensions interact with the browser. The old Manifest V2 model allowed persistent background pages: long-lived JavaScript environments that could hold state, run timers, and intercept network requests with near-unlimited power. Google pulled the plug on this model citing security and performance concerns. MV3 replaced persistent background pages with service workers, swapped blocking webRequest for declarativeNetRequest, and tightened Content Security Policy across the board. For developers, this meant relearning assumptions that had held true for a decade. Understanding why these changes happened is the key to writing extensions that don't fight the platform."
        },
        {
          heading: "The Three Worlds of an Extension",
          text: "Every Chrome Extension operates across three distinct execution contexts that cannot directly access each other's memory. First is the Service Worker — the brain of your extension. It runs in the background, listens for browser events like tab updates or icon clicks, and coordinates everything. It has no access to the DOM whatsoever. Second are Content Scripts — JavaScript files injected into web pages that can read and manipulate the DOM of any site you have permission for. They run in an isolated world, meaning they share the page's DOM but not its JavaScript variables. Third is the Extension Page context — your popup, options page, or side panel. This is where your UI lives. These three worlds communicate exclusively through Chrome's message passing API, and understanding this boundary is the single most important concept in extension development."
        },
        {
          heading: "Service Workers: Ephemeral by Design",
          text: "The biggest adjustment coming from MV2 is accepting that service workers are intentionally short-lived. Chrome will terminate your service worker after roughly 30 seconds of inactivity and spin it back up only when an event fires. This means you cannot store state in global variables — the next time your service worker wakes up, that data is gone. The correct solution is chrome.storage.local or chrome.storage.session for persisting state between activations. This ephemeral design is actually what makes MV3 more performant — extensions no longer silently consume memory and CPU in the background 24/7. Design your service worker as a pure event handler: wake up, process the event, persist anything important, go back to sleep."
        },
        {
          heading: "The Messaging System",
          text: "Since your three execution contexts can't share memory, Chrome provides a structured messaging API to wire them together. For one-off messages, chrome.runtime.sendMessage() from a content script or popup triggers a chrome.runtime.onMessage listener in the service worker. For long-lived connections — say, streaming data from a content script — chrome.runtime.connect() opens a persistent port between two contexts. The pattern that trips up most developers is trying to send a message before the receiver is ready. Always set up your onMessage listeners before sending, and handle the case where sendMessage returns undefined because no listener responded. When building something like Snatchd, the content script does the heavy DOM work and sends the extracted data as a message payload to the service worker, which then packages and triggers the download. Clean separation of concerns, enforced by architecture."
        },
        {
          heading: "Permissions, manifest.json & Shipping",
          text: "Your manifest.json is the contract between your extension and the browser. Every API you want to use — tabs, storage, scripting, activeTab — must be declared upfront in the permissions array. MV3 introduced host_permissions as a separate key, which means users see a clearer breakdown of what sites your extension can touch versus what browser APIs it can call. Request the minimum permissions necessary — the Chrome Web Store review team flags over-permissioned extensions, and users are increasingly permission-aware. For content script injection, prefer the scripting.executeScript() API over static content_scripts declarations when you only need to inject on demand. When you're ready to ship, run chrome://extensions in developer mode, load your unpacked folder, and test every message passing path manually. The gap between 'works locally' and 'passes Chrome Web Store review' is almost always a permissions issue or a CSP violation hiding in your code."
        }
      ]
    },
    {
      id: 'building-ai-chatbot-nodejs',
      title: 'From Zero to AI: Building a Chatbot with Node.js & the OpenAI API',
      date: 'March 2026',
      excerpt: 'A practical, no-fluff guide to integrating a real LLM into your Node.js backend — from API setup to streaming responses in a React frontend.',
      category: 'Tutorial / How-To',
      tags: ['technical', 'ai', 'tutorial'],
      image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&q=80&w=1200',
      content: [
        {
          heading: "Why Node.js is Perfect for AI Integration",
          text: "Most LLM tutorials throw you into Python territory. But if you're already living in the JavaScript ecosystem, there's no reason to switch. Node.js with the official OpenAI SDK gives you everything you need — non-blocking I/O for streaming tokens, Express for routing, and a clean async/await pattern that keeps your code readable. The setup is minimal, the feedback loop is fast, and you can wire it directly to your existing React frontend without context-switching languages."
        },
        {
          heading: "Setting Up the Backend",
          text: "Start by initializing a Node.js project and installing two packages: express and openai. Create a POST route at /api/chat that accepts a messages array from the client — this is the conversation history. Inside the handler, instantiate the OpenAI client using your API key stored in a .env file (never hardcode it). Call openai.chat.completions.create() with your chosen model, the messages array, and a system prompt that defines your chatbot's personality. For an intermediate setup, gpt-4o-mini hits the sweet spot between capability and cost. Return the assistant's reply as JSON and you have a functioning AI endpoint in under 30 lines."
        },
        {
          heading: "Streaming: The Feature That Changes Everything",
          text: "A chatbot that waits 5 seconds before dumping a wall of text feels broken. Streaming fixes this. Set stream: true in your OpenAI call, then pipe the response chunks directly to the client using res.write(). On the React side, use the Fetch API with a ReadableStream reader to process each chunk as it arrives and append it to your state in real-time. The result is that typewriter effect users expect from modern AI tools. It's a small architectural change that makes your app feel production-grade. One gotcha: make sure to set the Content-Type header to text/event-stream and handle the stream's done signal to close the connection cleanly."
        },
        {
          heading: "Managing Conversation History",
          text: "LLMs are stateless — they have no memory between calls. Every request must include the full conversation history for the model to maintain context. In React, keep a messages state array and push each new user message and assistant reply into it before every API call. This is the messages array you send to the backend. Be mindful of token limits: very long conversations will eventually exceed the model's context window. A practical solution is to slice the last N messages (say, the most recent 20) before sending, or summarize older turns using a separate API call. This keeps costs predictable and latency low as conversations grow."
        },
        {
          heading: "Deploying & What Comes Next",
          text: "Once your chatbot works locally, deploying is straightforward. Host your Node.js backend on Railway or Render with your OPENAI_API_KEY set as an environment variable, and your React frontend on Vercel. For a more serious project, consider adding rate limiting with express-rate-limit to protect your API key from abuse, and a simple auth layer so only your users can trigger completions. From here, the rabbit hole goes deep — function calling lets your LLM trigger real actions in your app, RAG (Retrieval-Augmented Generation) lets it answer questions about your own data, and fine-tuning lets you shape its personality. But this foundation is all you need to start shipping AI-powered features today."
        }
      ]
    }
    ,
    {
      id: "ctf-lessons-security-beginners",
      title: "What Capture the Flag Challenges Taught Me About Security",
      date: "November 2025",
      excerpt: "A beginner-friendly look at CTF challenges: what they are, where to start, how to get unstuck, and why they make you a safer developer.",
      category: "Security / Learning",
      tags: ["security", "learning", "ctf"],
      image: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&q=80&w=1200",
      content: [
        {
          heading: "What a CTF Actually Is",
          text: "Capture the Flag, or CTF, challenges are security puzzles where the goal is to find a hidden string called a flag. They come in categories such as web, cryptography, forensics, reverse engineering and binary exploitation. The best part is that they are a legal, safe way to practice. Platforms like picoCTF, TryHackMe and Hack The Box give you targets that are built to be attacked, so you can learn without touching anything you do not own."
        },
        {
          heading: "Start With Web and Forensics",
          text: "If you come from web development, begin with web challenges. Your browser developer tools already let you read page source, inspect cookies and watch network requests, and many early challenges are solved with exactly that. Forensics is another gentle start: checking file metadata, identifying file types and looking at readable strings inside a file. These categories reward curiosity more than deep theory, which makes them perfect for building confidence."
        },
        {
          heading: "Enumeration Beats Guessing",
          text: "Beginners tend to guess. Experienced players enumerate. Before trying clever tricks, list everything you can see: pages, parameters, headers, files, hints in the challenge text. Check the obvious first, and write notes as you go so you do not repeat yourself. Most challenges are solved by noticing one detail you ignored earlier, and a clear list of what you have already tried makes that detail much easier to spot."
        },
        {
          heading: "How to Get Unstuck",
          text: "Everyone gets stuck. Step away for ten minutes, then reread the challenge description slowly. Search for the concept you do not understand, not for the answer itself. If you have genuinely tried and still cannot progress, read a writeup afterwards and then redo the challenge yourself without looking. The goal is not the flag. The goal is understanding the technique well enough to recognize it next time."
        },
        {
          heading: "What CTFs Teach You About Writing Code",
          text: "The biggest lesson is that every vulnerability starts as a small assumption: trusting user input, forgetting a permission check, exposing a debug page. After seeing how these mistakes get exploited, you start writing code differently. You validate input, check permissions on the server and think about error messages. Just remember the rule that makes all of this ethical: only practice on systems built for it or where you have explicit permission."
        }
      ]
    }
    ,
    {
      id: "nmap-burp-suite-beginners",
      title: "Nmap and Burp Suite for Beginners: Your First Vulnerability Assessment",
      date: "January 2026",
      excerpt: "A gentle introduction to scanning with Nmap and inspecting web traffic with Burp Suite, including the ground rules every beginner should follow.",
      category: "Tutorial / How-To",
      tags: ["security", "technical", "tutorial"],
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1200",
      content: [
        {
          heading: "First Rule: Only Test What You Have Permission to Test",
          text: "Scanning or attacking systems without permission can be illegal, even if your intentions are good. Practice only on your own machines, virtual labs, or deliberately vulnerable apps such as OWASP Juice Shop, DVWA and TryHackMe rooms. If you ever do this professionally, get written authorization that defines exactly what you may test. Treat this as the foundation of the skill, not a footnote."
        },
        {
          heading: "Nmap: Seeing What Is Exposed",
          text: "Nmap is a network scanner that tells you which ports on a machine are open and which services are listening. A common starting point is a simple service detection scan against a target you own, using the sV option so Nmap tries to identify software versions. The Nmap project provides scanme.nmap.org as a host you may scan lightly for learning, but be polite and avoid aggressive repeated scans."
        },
        {
          heading: "Reading Nmap Output Like a Human",
          text: "Each line in the output shows a port, its state and the service behind it. Open means something is listening, closed means nothing is, and filtered usually means a firewall is hiding it. Every open port is part of your attack surface, so the useful question is whether it needs to be open at all. Version information matters too, because outdated software is one of the most common ways systems get compromised."
        },
        {
          heading: "Burp Suite: Looking at Web Traffic",
          text: "Burp Suite sits between your browser and a web app as a proxy, so you can see and edit every request. Set your browser to use Burp, visit the target app and watch the traffic appear. The Repeater tool lets you modify a request and resend it, which is perfect for testing how a server reacts to unexpected input. The free Community edition is enough for learning the basics."
        },
        {
          heading: "From Findings to a Report",
          text: "Finding an issue is only half the job. A good report states what you found, where, the steps to reproduce it, how serious it is, and how to fix it. Screenshots and exact requests help the developer understand quickly. Remediation advice is what makes your work valuable, because a list of problems without solutions only creates stress. Clear, calm writing is a security skill in its own right."
        }
      ]
    }
    ,
    {
      id: 'jwt-authentication-mern-rbac',
      title: 'JWT Authentication and Role-Based Access Control in a MERN App',
      date: 'May 2026',
      excerpt: 'How JSON Web Tokens work, how to protect Express routes with middleware, and how to add role-based access so different users can do different things.',
      category: 'Tutorial / How-To',
      tags: ['technical', 'security', 'tutorial'],
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200',
      content: [
        {
          heading: "What a JWT Actually Is",
          text: "A JSON Web Token is a compact string made of three parts separated by dots: a header, a payload and a signature. The payload carries claims such as the user's id and role. The signature is created with a secret that only your server knows, so if anyone changes the payload, verification fails. The important detail is that a JWT is signed, not encrypted. Anyone can decode and read the payload, so never put passwords or other secrets inside it."
        },
        {
          heading: "Issuing a Token at Login",
          text: "Start by hashing passwords with bcrypt when users register, never storing them in plain text. At login, find the user, compare the submitted password with the stored hash using bcrypt.compare, and if it matches, create a token with jwt.sign. Put only what you need in the payload, usually the user id and role, set a reasonable expiry such as one hour, and sign it with a secret read from your .env file. Send the token back to the client and keep that secret out of your repository."
        },
        {
          heading: "Protecting Routes With Middleware",
          text: "Authentication belongs in a reusable Express middleware, not copied into every route. The client sends the token in the Authorization header as a Bearer token. The middleware reads it, calls jwt.verify with your secret, attaches the decoded user to req.user, and calls next. If the token is missing, invalid or expired, it responds with 401 Unauthorized and stops. Apply this middleware to any router or route that needs a logged-in user, and your handlers can trust req.user."
        },
        {
          heading: "Adding Role-Based Access Control",
          text: "Authentication answers who you are. Authorization answers what you are allowed to do. Since the role is already inside the token, a second middleware can check it. Write an authorize function that accepts a list of allowed roles and returns a middleware, which responds with 403 Forbidden if req.user.role is not in that list. Then a route like creating a batch can require a manufacturer role, while verifying a batch can require a pharmacy role. One small function gives you clean, readable permission rules across the whole API."
        },
        {
          heading: "Common Mistakes to Avoid",
          text: "Do not rely on hiding buttons in the frontend as security. Role checks must happen on the server, because anyone can call your API directly. Avoid very long token lifetimes, since a stolen token stays valid until it expires. Be careful where you store tokens in the browser: localStorage is easy but exposed to XSS, while httpOnly cookies are safer against script access. Never log tokens, never commit your secret, and consider refresh tokens once your app grows. Good authentication is mostly about avoiding these small, boring mistakes."
        }
      ]
    }
    ,
    {
      id: "ai-lead-scoring-openai-api",
      title: "Building AI Lead Scoring with the OpenAI API",
      date: "June 2026",
      excerpt: "How to turn a language model into a practical sales feature: designing the prompt, getting reliable JSON, and showing the reasoning behind each score.",
      category: "Tutorial / How-To",
      tags: ["technical", "ai", "tutorial"],
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1200",
      content: [
        {
          heading: "Why Lead Scoring Is a Good First AI Feature",
          text: "A good first AI feature is narrow, has a clear output and is easy to judge. Lead scoring fits perfectly: you give the model information about a lead and ask for a number from 0 to 100 plus a short reason. Users can instantly tell whether the result feels sensible, and you can improve it gradually. It also shows value quickly, because it helps a salesperson decide who to contact first."
        },
        {
          heading: "Designing the Prompt",
          text: "Tell the model its role, then list the criteria it should weigh, such as budget, urgency, fit with your product and engagement so far. Ask for a specific JSON shape containing a numeric score and a short reasoning string. Keep the temperature low so results stay consistent between runs. A prompt that is specific about the scoring rules produces far more stable output than one that simply says to rate this lead."
        },
        {
          heading: "Getting Structured Output You Can Trust",
          text: "Never pass the raw model text straight into your database. Parse the JSON inside a try and catch block, then validate it: is the score a number, is it between 0 and 100, is the reasoning a string? A schema library such as Zod makes this easy. If validation fails, retry once, and if it still fails, store an error state instead of a made-up value. Treat model output as untrusted input."
        },
        {
          heading: "Showing the Reasoning in the UI",
          text: "A bare number is hard to trust. Display the score as a clear badge and show the reasoning in a tooltip or detail panel so the user understands why a lead scored high or low. Let users override the score manually, since they know context the model does not. Explanations and control turn an AI feature from a black box into a tool people are willing to rely on."
        },
        {
          heading: "Costs, Limits and Privacy",
          text: "Scoring every lead on every page load will burn money. Cache the result and rescore only when the lead data changes, use a smaller model where quality allows, and rate limit the endpoint. Send only the fields the model actually needs, not entire customer records. Finally, handle API failures gracefully so the rest of your app keeps working when the AI service is slow or unavailable."
        }
      ]
    }
    ,
    {
      id: "google-oauth-email-mfa-nodejs",
      title: "Adding Google OAuth and Email MFA to a Node.js App",
      date: "July 2026",
      excerpt: "A practical walkthrough of Sign in with Google and email-based one-time codes, plus the security details that are easy to forget.",
      category: "Tutorial / How-To",
      tags: ["technical", "security", "tutorial"],
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=1200",
      content: [
        {
          heading: "Why Add More Than a Password",
          text: "Passwords get reused, guessed and phished. Letting users sign in with Google means you never store or handle their password at all, and adding a second step means a stolen password alone is not enough to get in. Together, OAuth and multi-factor authentication give your app a much stronger front door without making the experience painful for users."
        },
        {
          heading: "How Google OAuth Works",
          text: "The flow has four steps. Your app redirects the user to Google, the user approves access, Google redirects back to your server with a short-lived code, and your server exchanges that code for tokens and reads the user's profile. In Node.js you can use Passport with the Google strategy or the official google-auth-library. Create an OAuth client in the Google Cloud console and make sure your redirect URIs match exactly, since a tiny mismatch causes confusing errors."
        },
        {
          heading: "Linking Google Accounts to Your Users",
          text: "When Google returns a profile, look up your user by Google id or by verified email. If none exists, create one on first login. Only trust the email if Google marks it as verified. After that, issue your own session or JWT so the rest of your app does not depend on Google tokens. This keeps your authorization logic in one place and your routes simple."
        },
        {
          heading: "Email-Based MFA Step by Step",
          text: "After the first login step succeeds, generate a six-digit code using crypto.randomInt, not Math.random. Store a hash of the code with an expiry of five to ten minutes, and email it with Nodemailer. When the user submits the code, compare it against the stored hash, and only then mark the session as fully authenticated. Until that happens, protected routes should keep returning an unauthorized response."
        },
        {
          heading: "Security Details People Forget",
          text: "Limit how many attempts a user gets, make every code single-use and delete it after success or expiry. Avoid messages that reveal whether an email address exists. Remember that email codes are weaker than authenticator apps, because anyone with access to the inbox gets the code. Email MFA is a solid improvement over passwords alone, and adding TOTP authenticator support later is a natural next step."
        }
      ]
    }
    ,
    {
      id: "docker-compose-pm2-nginx-deploy",
      title: "Deploying a Full-Stack App with Docker Compose, PM2 and Nginx",
      date: "August 2026",
      excerpt: "How these three tools fit together when you deploy a Node.js and Next.js app to your own server, and which problems each one actually solves.",
      category: "Tutorial / How-To",
      tags: ["technical", "devops", "tutorial"],
      image: "https://images.unsplash.com/photo-1605745341112-85968b19335b?auto=format&fit=crop&q=80&w=1200",
      content: [
        {
          heading: "The Problem: It Works on My Machine",
          text: "Some apps depend on more than npm packages. If your backend calls command-line tools such as FFmpeg, the server needs those installed in the right versions too. Docker solves this by packaging your app together with everything it needs, so the environment on your laptop is the same one that runs in production. That consistency alone saves hours of debugging."
        },
        {
          heading: "Writing a Dockerfile That Does Not Hurt",
          text: "Start from a slim base image, copy package.json first so Docker can cache the dependency layer, then run npm ci and copy the rest of your code. Add a .dockerignore so node_modules and local files do not end up in the image. Where possible, run the app as a non-root user. These small habits make builds faster and images smaller and safer."
        },
        {
          heading: "Docker Compose for Multiple Services",
          text: "Compose lets you describe your frontend, backend and any other services in one file and start them with a single command. Pass configuration through an env file, expose only the ports you need and set a restart policy such as unless-stopped so containers come back after a reboot. Having the whole stack defined in one place also makes the setup easy to repeat on a new server."
        },
        {
          heading: "Nginx as the Front Door",
          text: "Nginx sits in front of your containers as a reverse proxy. It receives traffic on ports 80 and 443 and forwards requests to the right service, while handling HTTPS with certificates from Let's Encrypt through Certbot. Set the proxy headers correctly, and configure sensible limits such as maximum upload size. This way only Nginx is exposed to the internet, not your application ports."
        },
        {
          heading: "Where PM2 Fits",
          text: "PM2 is a process manager for Node.js that restarts your app if it crashes and keeps logs. Running it inside a container can be useful, but Docker restart policies often cover the same need, so avoid stacking tools without a reason. Whatever you choose, make sure you can read logs and know when something fails. Deployment is not finished until you can see what your app is doing."
        }
      ]
    }
    ,
    {
      id: "freelancing-vs-internships-students",
      title: "Freelancing vs Internships: What I Would Tell a Student Starting Out",
      date: "September 2026",
      excerpt: "Both paths can launch a tech career, but they teach different things. Here is an honest comparison and how to combine them.",
      category: "Career / Reflection",
      tags: ["career", "learning", "freelance"],
      image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1200",
      content: [
        {
          heading: "Two Different Kinds of Learning",
          text: "Students often ask whether they should freelance or find an internship first. The honest answer is that they teach different skills. An internship teaches you how professional teams work. Freelancing teaches you how to find, scope and deliver work on your own. Neither is better in every case, and understanding what each one offers helps you choose based on where you are right now."
        },
        {
          heading: "What Internships Give You",
          text: "Internships give structure. You see real workflows such as code review, version control and deadlines, you get feedback from experienced people, and you gain a credible line on your resume. They are especially valuable when you are new, because you learn what good work looks like before you are fully responsible for it."
        },
        {
          heading: "What Freelancing Gives You",
          text: "Freelancing gives ownership. You talk to the client, define the scope, estimate time, build the solution and handle feedback yourself. You also learn to communicate clearly and manage expectations, which many graduates never practice. Every finished project becomes a portfolio piece, and a paid project is a strong signal to future employers. That is one reason I keep a Services page on this site."
        },
        {
          heading: "The Risks of Each",
          text: "Internships can be unpaid or low paid, and the quality varies a lot depending on the company and mentor. Freelancing has no mentor to catch your mistakes, and beginners often underprice work or let the scope grow without limits. Late payments and unclear requirements are common problems. Knowing these risks in advance lets you protect yourself instead of learning the hard way."
        },
        {
          heading: "My Advice: Do Both If You Can",
          text: "If you are just starting, begin with an internship to build foundations, then add small freelance projects as your confidence grows. Always agree on scope in writing, even for a small job, and keep a record of what was promised. Whichever path you take, keep your own portfolio growing. Your projects are the one thing that stays with you no matter where you work."
        }
      ]
    }
    ,
    {
      id: "resume-tips-fresh-graduate",
      title: "How to Build a Resume as a Fresh Graduate With Internships but No Full-Time Job",
      date: "October 2026",
      excerpt: "Practical advice for graduates: what to include, how to make internships and projects stand out, and the small details that quietly cost interviews.",
      category: "Career / Reflection",
      tags: ["career", "resume", "beginner"],
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=1200",
      content: [
        {
          heading: "One Page, Clear Structure",
          text: "As a fresh graduate, one page is enough. Put a short summary at the top, then education, experience, projects and skills in a consistent order. Use the same date format everywhere and plenty of white space. Recruiters often scan a resume in seconds, so clarity matters more than decoration. If something does not help the reader decide to interview you, cut it."
        },
        {
          heading: "Make Internships and Projects Do the Heavy Lifting",
          text: "You may not have a full-time job, but internships and projects are real experience. Start each bullet with an action verb and describe what you did and the result. Add numbers only when they are true, such as the number of APIs built or campaigns supported. Include live links to your projects so a recruiter can click and see your work instead of just reading about it."
        },
        {
          heading: "Tailor It to Every Role",
          text: "Keep a master version with everything, then create a trimmed version for each type of job. Adjust the summary and reorder your skills to match the job description, using the same terms the employer uses where they honestly apply to you. A resume aimed at a specific role feels more relevant than a generic one, even when most of the content is the same."
        },
        {
          heading: "Details That Quietly Cost You Interviews",
          text: "Typos, an unprofessional email address, broken links and inconsistent dates all send the wrong signal. Photos are another detail to think about: many employers, especially in some countries, prefer resumes without one, so check local norms. Save the file as a PDF with a clear name that includes your own name. These small things take minutes to fix and can save you from being filtered out."
        },
        {
          heading: "Get a Second Pair of Eyes",
          text: "Ask a friend, mentor or senior to read your resume and tell you what is unclear. Test every link on your phone and on a laptop. Then keep it alive: update it after every project or internship while the details are fresh. A resume is not something you write once. It is a document that grows with you."
        }
      ]
    }
    ,
    {
      id: 'internships-lessons-beyond-code',
      title: 'What Four Internships Taught Me Beyond Writing Code',
      date: 'November 2026',
      excerpt: 'Cybersecurity, marketing, web development and software training: the lessons that carried across every internship, and none of them were about a specific framework.',
      category: 'Career / Reflection',
      tags: ['career', 'learning', 'internship'],
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1200',
      content: [
        {
          heading: "Four Internships, Four Different Worlds",
          text: "Over about a year I worked in four very different roles. At Hack Secure I worked on cybersecurity tasks remotely. At BariTechSol I was a marketing intern doing SEO and analytics work. At Synent Technologies I built corporate web projects as a remote web development intern. At Techoid I completed a summer program as a trainee developer. On paper they look unrelated. In practice, the most valuable lessons were the ones that repeated in every single one."
        },
        {
          heading: "Documentation Is Part of the Job",
          text: "In the security internship, finding an issue was only half of the work. The other half was writing it down clearly so someone else could understand it, reproduce it and fix it. Drafting incident reports taught me that clear writing is a technical skill. The same habit now shows up in my commit messages, README files and code comments. If your work cannot be explained simply, it is not finished yet."
        },
        {
          heading: "Working Remotely Means Owning Your Time",
          text: "Remote internships remove the safety net of someone glancing at your screen. You decide when to start, when to ask for help and how to break a big task into pieces you can actually finish. What worked for me was setting small daily goals, communicating early when something was blocked instead of going silent, and delivering on time even when the work was unglamorous. Reliability turns out to be noticed more than brilliance."
        },
        {
          heading: "Skills Cross Over More Than You Expect",
          text: "I did not expect the marketing internship to make me a better developer, but it did. Running SEO audits and reading traffic data in Google Analytics and Search Console taught me how people and search engines actually find a website. I used exactly that knowledge to set up this portfolio. Likewise, the security mindset from penetration testing exercises changed how I think about authentication, input validation and error handling when I write code."
        },
        {
          heading: "Advice for Anyone Starting Out",
          text: "Say yes to small tasks, because they often teach the most. Ask questions early, and write down the answers. Keep a simple log of what you learned each week, since it becomes material for your resume and interviews later. Keep building your own projects alongside the internship so that your learning does not depend on what a company happens to assign you. And do not worry if your path looks scattered. Every different environment adds a skill you will end up using."
        }
      ]
    }
    ,
    {
      id: "deploy-react-vite-vercel-guide",
      title: "Deploying React and Vite on Vercel: Rewrites, Env Vars and Common Errors",
      date: "December 2026",
      excerpt: "The deployment problems that trip up almost every beginner, from 404 errors on refresh to missing environment variables, and how to fix each one.",
      category: "Tutorial / How-To",
      tags: ["technical", "vercel", "tutorial"],
      image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&q=80&w=1200",
      content: [
        {
          heading: "Why Vercel Works Well With Vite",
          text: "Vercel recognizes a Vite project automatically. It runs your build command, publishes the dist folder and redeploys every time you push to Git. For most projects the defaults just work, which is why it is such a popular choice for portfolios and small apps. The problems usually appear later, in routing, environment variables and build differences between your laptop and the server."
        },
        {
          heading: "The 404 on Refresh Problem",
          text: "A React Router app runs entirely in the browser, so only index.html really exists. When someone opens /portfolio directly or refreshes the page, the server looks for a file called portfolio and returns a 404. The fix is a vercel.json file with a rewrite that sends every route to index.html. Files in your public folder are still served normally, so things like your sitemap and robots.txt keep working."
        },
        {
          heading: "Environment Variables Done Right",
          text: "Add variables in the Vercel dashboard under project settings, then redeploy, because changes only apply to new builds. In Vite, only variables starting with VITE_ are exposed to browser code. That also means anything with that prefix is public to every visitor, so never put real secrets there. Keep private keys on a backend, not in your frontend bundle."
        },
        {
          heading: "Case Sensitivity and Other Linux Surprises",
          text: "Vercel builds on Linux, where file names are case sensitive. An import that says Footer when the file is called footer works on Windows and fails in production. TypeScript errors can also fail the build. The simple habit that prevents most surprises is running npm run build locally before you push, so you see the same errors Vercel would."
        },
        {
          heading: "Domains, Previews and Rollbacks",
          text: "Every branch and pull request gets its own preview URL, which is great for checking changes before they go live. If a deployment goes wrong, you can roll back to a previous one in a click. When you attach or change a custom domain, remember to update your canonical URLs, sitemap and robots.txt, and add the new address as a fresh property in Google Search Console."
        }
      ]
    }
    ,
    {
      id: 'seo-for-developers-portfolio',
      title: 'SEO for Developers: How I Got My React Portfolio Onto Google',
      date: 'December 2026',
      excerpt: 'A practical checklist for making a React and Vite site discoverable: meta tags, sitemaps, robots.txt and Google Search Console, explained from a developer\'s point of view.',
      category: 'Tutorial / How-To',
      tags: ['technical', 'seo', 'tutorial'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
      content: [
        {
          heading: "Why a React Site Needs Extra SEO Attention",
          text: "A single-page app ships a nearly empty HTML file and builds the page in the browser with JavaScript. Google can render JavaScript, but it does so in a second, slower pass, and other crawlers and link previews often do not do it at all. That means the important things, your title, description and social preview, should never depend on JavaScript alone. Put sensible defaults in index.html, then update them per route so every page tells search engines what it is about."
        },
        {
          heading: "Meta Tags That Actually Matter",
          text: "You do not need dozens of tags. Focus on a unique title and meta description for every page, a canonical URL so Google knows which address is the real one, and Open Graph and Twitter tags so your links look good when shared. In a React app, a tiny helper that sets these values whenever the route changes is enough. The golden rule is uniqueness: if every page has the same title and description, search engines have no reason to treat them as different pages."
        },
        {
          heading: "Sitemap and robots.txt: The Two Files Crawlers Read First",
          text: "A sitemap.xml lists every URL you want indexed, and robots.txt tells crawlers what they may visit and where your sitemap lives. In a Vite project, put both inside the public folder and they are served from your site root automatically. Use full absolute URLs with your real domain, and remember to add a new entry every time you publish a page or a blog post. A stale sitemap is one of the most common reasons new pages take longer to appear."
        },
        {
          heading: "Verifying Your Site With Google Search Console",
          text: "Search Console is Google's free dashboard for your site. Add your site as a property, then prove you own it. The simplest method for a static host is the HTML file option: download the verification file, drop it into your public folder, deploy, and press Verify. Next, open the Sitemaps section and submit your sitemap.xml. After that, the URL Inspection tool lets you ask Google to crawl important pages sooner, although it has a daily quota. Keep the verification file in your project permanently, and remember that moving to a new domain means creating and verifying a brand new property."
        },
        {
          heading: "Be Patient, Then Keep Improving",
          text: "Indexing can take anywhere from a few days to a few weeks, so do not panic if nothing shows up immediately. Check the Pages report in Search Console to see what is indexed and why anything is not. While you wait, improve the things that help both users and crawlers: fast load times, one clear heading per page, descriptive alt text on images, meaningful link text, and genuinely useful content. SEO is not a trick you apply once. It is a habit of making your site easy to find and easy to understand."
        }
      ]
    }
  ];

  const activeBlog = blogId ? blogs.find((b) => b.id === blogId) ?? null : null;

  useEffect(() => {
    if (activeBlog) {
      setSEO({
        title: `${activeBlog.title} | A² Dev Blog`,
        description: activeBlog.excerpt,
        path: `/portfolio/${activeBlog.id}`,
        image: activeBlog.image,
      });
      window.scrollTo(0, 0);
    }
    // The /portfolio (no post) case is handled by the route-level SEOHandler
    // in App.tsx, so we don't need an else branch here.
  }, [activeBlog]);

  // Helper function to get section-specific images based on blog id and section index
  const getSectionImage = (blogId: string, sectionIndex: number): string => {
    const imageMap: Record<string, Record<number, string>> = {
      'tutorial-hell-to-production': {
        0: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=1200',
        1: 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?auto=format&fit=crop&q=80&w=1200',
        2: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?auto=format&fit=crop&q=80&w=1200',
        3: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1200',
        4: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200',
        5: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200',
        6: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200',
        7: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200',
        8: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200',
      },
      'journey-mern-web3': {
        0: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1200',
        1: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1200',
        2: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200',
        3: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1200',
      },
      'tailwind-game-changer': {
        0: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=1200',
        1: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200',
        2: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=1200',
      },
      'building-projects-fresher': {
        0: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200',
        1: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200',
        2: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=1200',
      },
      'chrome-extensions-mv3-architecture': {
        0: 'https://images.unsplash.com/photo-1607798748738-b15c40d33d57?auto=format&fit=crop&q=80&w=1200',
        1: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=1200',
        2: 'https://images.unsplash.com/photo-1633356122104-3b6017f58a0a?auto=format&fit=crop&q=80&w=1200',
        3: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200',
        4: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&q=80&w=1200',
      },
      'building-ai-chatbot-nodejs': {
        0: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&q=80&w=1200',
        1: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200',
        2: 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?auto=format&fit=crop&q=80&w=1200',
        3: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=1200',
        4: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&q=80&w=1200',
      },
      'seo-for-developers-portfolio': {
        0: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200',
        1: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&q=80&w=1200',
        2: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200',
        3: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=1200',
      },
      'jwt-authentication-mern-rbac': {
        0: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200',
        1: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1200',
        2: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=1200',
        3: 'https://images.unsplash.com/photo-1457305237443-44c3d5a30b89?auto=format&fit=crop&q=80&w=1200',
      },
      'internships-lessons-beyond-code': {
        0: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&q=80&w=1200',
        1: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=1200',
        2: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=1200',
        3: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200',
      },
      'ctf-lessons-security-beginners': {
        0: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=1200',
        1: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?auto=format&fit=crop&q=80&w=1200',
        2: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=1200',
        3: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&q=80&w=1200',
      },
      'nmap-burp-suite-beginners': {
        0: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200',
        1: 'https://images.unsplash.com/photo-1564865878688-9a244444042a?auto=format&fit=crop&q=80&w=1200',
        2: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200',
        3: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200',
      },
      'ai-lead-scoring-openai-api': {
        0: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&q=80&w=1200',
        1: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
        2: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200',
        3: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=1200',
      },
      'google-oauth-email-mfa-nodejs': {
        0: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=1200',
        1: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=1200',
        2: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=1200',
        3: 'https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2?auto=format&fit=crop&q=80&w=1200',
      },
      'docker-compose-pm2-nginx-deploy': {
        0: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1200',
        1: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200',
        2: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&q=80&w=1200',
        3: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=1200',
      },
      'freelancing-vs-internships-students': {
        0: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?auto=format&fit=crop&q=80&w=1200',
        1: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=1200',
        2: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&q=80&w=1200',
        3: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&q=80&w=1200',
      },
      'resume-tips-fresh-graduate': {
        0: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1200',
        1: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200',
        2: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1200',
        3: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200',
      },
      'deploy-react-vite-vercel-guide': {
        0: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=1200',
        1: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=1200',
        2: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200',
        3: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=1200',
      },
    };
    
    const blogImages = imageMap[blogId];
    if (blogImages && blogImages[sectionIndex]) {
      return blogImages[sectionIndex];
    }
    
    const fallbackMap: Record<string, string> = {
      'tutorial-hell-to-production': 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=1200',
      'journey-mern-web3': 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1200',
      'tailwind-game-changer': 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=1200',
      'building-projects-fresher': 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200',
      'chrome-extensions-mv3-architecture': 'https://images.unsplash.com/photo-1607798748738-b15c40d33d57?auto=format&fit=crop&q=80&w=1200',
      'building-ai-chatbot-nodejs': 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&q=80&w=1200',
      'seo-for-developers-portfolio': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
      'jwt-authentication-mern-rbac': 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200',
      'internships-lessons-beyond-code': 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1200',
      'ctf-lessons-security-beginners': 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&q=80&w=1200',
      'nmap-burp-suite-beginners': 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1200',
      'ai-lead-scoring-openai-api': 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1200',
      'google-oauth-email-mfa-nodejs': 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=1200',
      'docker-compose-pm2-nginx-deploy': 'https://images.unsplash.com/photo-1605745341112-85968b19335b?auto=format&fit=crop&q=80&w=1200',
      'freelancing-vs-internships-students': 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1200',
      'resume-tips-fresh-graduate': 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=1200',
      'deploy-react-vite-vercel-guide': 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&q=80&w=1200',
    };
    
    return fallbackMap[blogId] || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200';
  };

  // Get all unique tags from blogs
  const allTags = Array.from(new Set(blogs.flatMap(blog => blog.tags)));

  // Filter blogs by selected tag
  const filteredBlogs = selectedTag 
    ? blogs.filter(blog => blog.tags.includes(selectedTag))
    : blogs;

  if (activeBlog) {
    return (
      <article className="min-h-screen bg-[#050505] pt-32 pb-32 animate-fadeIn">
        <div className="max-w-5xl mx-auto px-6 space-y-16">
          <button 
            onClick={() => navigate('/blog')}
            className="group flex items-center gap-4 text-slate-500 hover:text-white transition-colors"
            aria-label="Back to Blog"
          >
            <i className="fas fa-arrow-left text-sm group-hover:-translate-x-1 transition-transform"></i>
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Back to Blog</span>
          </button>

          <header className="space-y-10">
            <div className="space-y-4">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500 block">
                {activeBlog.category} • {activeBlog.date}
              </span>
              <h1 className="text-4xl md:text-8xl font-black uppercase tracking-tighter text-white leading-[0.9] max-w-4xl">
                {activeBlog.title}
              </h1>
            </div>
            
            <figure className="w-full aspect-[21/9] overflow-hidden border border-white/10 glass-effect">
               <img 
                 src={activeBlog.image} 
                 alt={`${activeBlog.title} Featured Image`} 
                 onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = BLOG_IMAGE_FALLBACK; }}
                 className="w-full h-full object-cover"
               />
            </figure>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <aside className="lg:col-span-3 space-y-12">
               <div className="space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-600">Author</h4>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center font-black text-xs">A²</div>
                    <div>
                      <p className="text-sm font-bold text-white uppercase">Ahmer Amir</p>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Full Stack Dev</p>
                    </div>
                  </div>
               </div>
               <div className="space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-600">Share</h4>
                  <div className="flex gap-4">
                    <button className="w-10 h-10 border border-white/5 flex items-center justify-center hover:bg-blue-600 transition-all"><i className="fab fa-twitter"></i></button>
                    <button className="w-10 h-10 border border-white/5 flex items-center justify-center hover:bg-blue-600 transition-all"><i className="fab fa-linkedin"></i></button>
                  </div>
               </div>
            </aside>

            <div className="lg:col-span-9 space-y-16">
              {activeBlog.content.map((section, i) => (
                <section key={i} className="space-y-6">
                  {section.heading && (
                    <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white border-l-4 border-blue-600 pl-6">
                      {section.heading}
                    </h2>
                  )}
                  <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-medium">
                    {section.text}
                  </p>
                  
                  {/* Add image between sections, not after the last one */}
                  {i < activeBlog.content.length - 1 && (
                    <div className="pt-8">
                      <div className="aspect-[16/9] overflow-hidden rounded-lg border border-white/10 grayscale hover:grayscale-0 transition-all duration-500">
                        <img 
                          src={getSectionImage(activeBlog.id, i)} 
                          alt={`Illustration for ${section.heading || 'section'}`}
                          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = BLOG_IMAGE_FALLBACK; }}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  )}
                </section>
              ))}
              
              <footer className="pt-20 border-t border-white/5">
                <div className="p-16 border border-white/5 bg-white/[0.01] flex flex-col md:flex-row justify-between items-center gap-12">
                  <div className="text-center md:text-left space-y-4">
                    <h3 className="text-3xl font-black uppercase tracking-tighter text-white">Let's build together.</h3>
                    <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">Liked this article? Let's discuss your next project.</p>
                  </div>
                  <button 
                    onClick={() => { navigate('/blog'); window.scrollTo(0, 0); }}
                    className="px-12 py-6 bg-white text-black font-black uppercase text-[10px] tracking-[0.3em] hover:bg-blue-600 hover:text-white transition-all shadow-2xl shadow-blue-600/10"
                  >
                    Back to Blog
                  </button>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] pb-32">
      <header className="max-w-7xl mx-auto px-6 pt-24 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 text-blue-500 font-black uppercase text-[10px] tracking-[0.3em]">
              <span className="w-8 h-px bg-blue-500" aria-hidden="true"></span>
              <span>Selected Works</span>
            </div>
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-white uppercase leading-none">
              {view === 'Projects' ? <>My <br /><span className="text-blue-600">Projects</span></> : <>My <br /><span className="text-blue-600">Insights</span></>}
            </h1>
          </div>
          
          <nav className="flex gap-4 mb-4" aria-label="Content view toggle">
            <button 
              onClick={() => {
                setView('Projects');
                setSelectedTag(null);
              }}
              aria-pressed={view === 'Projects'}
              className={`px-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] border transition-all ${view === 'Projects' ? 'bg-white text-black border-white' : 'border-white/10 text-slate-500 hover:text-white'}`}
            >
              Projects
            </button>
            <button 
              onClick={() => {
                setView('Blogs');
                setSelectedTag(null);
              }}
              aria-pressed={view === 'Blogs'}
              className={`px-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] border transition-all ${view === 'Blogs' ? 'bg-white text-black border-white' : 'border-white/10 text-slate-500 hover:text-white'}`}
            >
              Blogs
            </button>
          </nav>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6" aria-label={view === 'Projects' ? "Portfolio Projects" : "Blog Posts"}>
        {view === 'Projects' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
            {projects.map((project, index) => (
              <article key={project.title} className={`group cursor-pointer ${index % 2 !== 0 ? 'md:mt-32' : ''}`}>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="block">
                  <div className="relative overflow-hidden aspect-[16/10] bg-zinc-900 mb-8 border border-white/5 grayscale group-hover:grayscale-0 transition-all duration-700">
                    <img src={project.image} alt={`${project.title} Project Screenshot - A² Dev`} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/40 opacity-40"></div>
                    <div className="absolute bottom-6 left-6 flex flex-wrap gap-2">
                      {project.tech.map(t => (
                        <span key={t} className="text-[8px] font-black uppercase tracking-widest bg-black/60 backdrop-blur-md text-white border border-white/10 px-3 py-1.5">{t}</span>
                      ))}
                    </div>
                  </div>
                </a>
                <div className="space-y-4">
                  <h2 className="text-2xl font-black uppercase tracking-widest text-white group-hover:text-blue-500 transition-colors">{project.title}</h2>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-lg">{project.description}</p>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-block text-[10px] font-black uppercase tracking-[0.3em] text-white border-b border-white/20 pb-1 hover:border-blue-500 transition-all">
                    View Project <i className="fas fa-arrow-right ml-2 text-blue-500" aria-hidden="true"></i>
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="space-y-12">
            {/* Tag Filter Bar */}
            <div className="flex flex-wrap gap-3 pb-8 border-b border-white/10">
              <button
                onClick={() => setSelectedTag(null)}
                className={`text-[10px] font-black uppercase tracking-wider px-4 py-2 transition-all ${
                  selectedTag === null 
                    ? 'bg-blue-500 text-white' 
                    : 'border border-white/10 text-slate-400 hover:border-white/30'
                }`}
              >
                All
              </button>
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`text-[10px] font-black uppercase tracking-wider px-4 py-2 transition-all ${
                    selectedTag === tag 
                      ? 'bg-blue-500 text-white' 
                      : 'border border-white/10 text-slate-400 hover:border-white/30'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Blog List */}
            {filteredBlogs.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-slate-500 text-sm uppercase tracking-widest">No blogs found with this tag</p>
                <button 
                  onClick={() => setSelectedTag(null)}
                  className="mt-4 text-blue-500 text-[10px] font-black uppercase tracking-wider hover:underline"
                >
                  Clear filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-12">
                {filteredBlogs.map((blog) => (
                  <article 
                    key={blog.id} 
                    onClick={() => navigate(`/portfolio/${blog.id}`)}
                    className="group border border-white/5 hover:bg-white/[0.02] transition-all flex flex-col lg:flex-row items-stretch cursor-pointer overflow-hidden"
                  >
                    <div className="lg:w-1/3 aspect-video lg:aspect-auto overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                      <img src={blog.image} alt={blog.title} onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = BLOG_IMAGE_FALLBACK; }} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                    </div>
                    <div className="flex-1 p-12 lg:p-16 flex flex-col justify-center space-y-6">
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-2 items-center">
                          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500">{blog.category} • {blog.date}</span>
                          {blog.tags.map(tag => (
                            <span key={tag} className="text-[8px] font-black uppercase tracking-wider text-slate-500 border border-white/10 px-2 py-1">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white group-hover:text-blue-500 transition-colors leading-[0.9]">{blog.title}</h2>
                      </div>
                      <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">{blog.excerpt}</p>
                      <div className="flex items-center gap-6 pt-4">
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white border-b border-white/20 pb-1 group-hover:border-blue-500 transition-all">Read Full Article</span>
                        <i className="fas fa-long-arrow-alt-right text-xl text-blue-600 group-hover:translate-x-4 transition-all" aria-hidden="true"></i>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-6 pt-48" aria-labelledby="github-cta-heading">
        <div className="border border-white/10 p-16 md:p-24 flex flex-col items-center text-center space-y-8">
          <h2 id="github-cta-heading" className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
            Check my latest <span className="text-blue-500 italic">commits</span>
          </h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">
            I'm consistently pushing updates and learning new things on GitHub.
          </p>
          <a href="https://github.com/Ahmer-kun" target="_blank" rel="noopener noreferrer" className="px-12 py-5 bg-white text-black font-black uppercase text-[10px] tracking-[0.4em] hover:bg-blue-600 hover:text-white transition-all">
            Visit My GitHub
          </a>
        </div>
      </section>
    </main>
  );
};

export default Portfolio;