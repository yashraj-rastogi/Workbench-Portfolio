import {
  Github,
  Linkedin,
  Mail,
  Store,
  AudioLines,
  Radio,
  ShieldCheck,
  LayoutGrid,
  Terminal,
  Database,
  CodeXml,
  FileCode2,
  GitBranch,
  Cloud,
  Smartphone,
  PanelsTopLeft,
  BrainCircuit,
  Braces,
  Workflow,
} from 'lucide-react';
export const contact = {
  email: 'yashrajrastogi7@gmail.com',
  github: 'https://github.com/yashraj-rastogi',
  linkedIn: 'https://www.linkedin.com/in/yashraj-rastogi',
  cv: 'Yashraj-Rastogi-Resume.pdf',
};
export const socials = [
  { name: 'GitHub', Icon: Github, url: contact.github },
  { name: 'LinkedIn', Icon: Linkedin, url: contact.linkedIn },
  { name: 'Email', Icon: Mail, url: 'mailto:' + contact.email },
];
export const credential =
  'https://www.guvi.in/verify-certificate?id=8lA17t83Oc171254Vs';
export const projects = [
  {
    id: 'muneemji',
    name: 'MuneemJi',
    type: 'Offline inventory',
    role: 'Full-stack developer',
    icon: Store,
    color: '#233fff',
    tint: '#e9edff',
    label: '#dbe4ff',
    question: 'Can a shop keep selling without Wi-Fi?',
    summary:
      'A stock notebook that works offline, built for small kirana shops.',
    problem:
      'A customer asks for half a kilo of besan. The connection drops. A shopkeeper should still be able to tap once, see the new stock balance and correct a mistake.',
    decision:
      'I stored every sale as a movement in IndexedDB. Undo writes a reversal against the original sale. That keeps the history intact and lets the phone rebuild a balance without a server.',
    tradeoff:
      'The ledger belongs to one browser profile. I added password-protected backups because clearing browser storage can erase local records.',
    proof: '20.2 ms p95',
    proofLabel: 'to derive 2,000 stock balances',
    evidence:
      'In a local Node 24 test over 20 runs, the calculation grouped 100,000 in-memory movements. It excluded database reads and screen rendering.',
    stack: ['React', 'TypeScript', 'IndexedDB', 'PWA'],
    live: 'https://muneemji.vercel.app/',
    liveLabel: 'Open demo shop',
    repo: 'muneemji',
    source: 'blob/main/docs/ENGINEERING.md',
    sourceLabel: 'Engineering notes',
    shot: 'assets/muneemji.jpg',
    alt: 'The MuneemJi demo shop, sale, stock and reorder screens',
    play: 'Sell an item offline, then undo it.',
  },
  {
    id: 'revguard',
    name: 'RevGuard',
    type: 'Subscription recovery',
    role: 'Solo developer',
    icon: ShieldCheck,
    color: '#ff592c',
    tint: '#ffece5',
    label: '#ffe2ce',
    question: 'What if one payment triggers two notifications?',
    summary: 'A dashboard that groups repeated renewal events by invoice.',
    problem:
      'A failed renewal can show up in several notifications. Treating each one as a new case risks duplicate reminders and misleading revenue reports.',
    decision:
      'I gave the event and the invoice separate identities. A Firestore transaction returns the saved result for a repeated event ID. New events about the same invoice join its existing case.',
    tradeoff:
      'The browser demo uses fictional invoices. In staging, Razorpay Test Mode imports stay separate from synthetic cases so a demo cannot inflate the merchant’s totals.',
    proof: '100 actions',
    proofLabel: 'from 100 events and 100 replays',
    evidence:
      'A local Firestore emulator test submitted every event twice. It produced one distinct action per original event. The test did not move money.',
    stack: ['React', 'FastAPI', 'Firestore', 'Razorpay Test Mode'],
    live: 'https://rev-gaurd.vercel.app/demo',
    liveLabel: 'Open dashboard',
    repo: 'RevGuard',
    source: 'blob/main/docs/PORTFOLIO.md',
    sourceLabel: 'Test results',
    shot: 'assets/revguard.jpg',
    alt: 'RevGuard merchant workspace with fictional invoice records',
    play: 'Record a payment and replay its notification.',
  },
  {
    id: 'crisis-os',
    name: 'Crisis OS',
    type: 'Hotel emergency response',
    role: 'Team lead · GDG Solution Challenge',
    icon: Radio,
    color: '#ffc636',
    tint: '#fff6d9',
    label: '#fff0bf',
    question: 'Which room still needs help?',
    summary:
      'A real-time check-in board for guests, hotel staff and responders.',
    problem:
      'A manager coordinating an emergency needs room numbers and current guest reports. A stream of messages can bury the one reply that needs attention.',
    decision:
      'I led a team building a five-role app and built the manager’s live dashboard. Firestore listeners update the floor and zone views whenever a guest checks in.',
    tradeoff:
      'The dashboard keeps unanswered rooms separate from confirmed safe rooms. Gemini helps draft checklists and notices, while staff review the message before broadcasting it.',
    proof: 'Five roles',
    proofLabel: 'share one incident record',
    evidence:
      'Guests can reply from a phone. Staff report conditions, managers review the board, responders receive a handoff and admins manage the property.',
    stack: ['React', 'TypeScript', 'Firebase', 'Gemini'],
    live: 'https://crisis-os.web.app/',
    liveLabel: 'Open app',
    repo: 'Crisis-OS',
    source: '#core-workflow',
    sourceLabel: 'Response workflow',
    play: 'Send a fictional guest reply and watch the floor board change.',
  },
  {
    id: 'voiceguard',
    name: 'VoiceGuard',
    type: 'Synthetic speech detection',
    role: 'Machine learning & API development',
    icon: AudioLines,
    color: '#29292d',
    tint: '#eeebff',
    label: '#dcd1ff',
    question: 'What makes a recording sound synthetic?',
    summary:
      'An audio classifier that explains the signals behind a prediction.',
    problem:
      'A reviewer gets a label saying a voice might be synthetic. They still need to know which parts of the sound influenced the result and what could make it unreliable.',
    decision:
      'I combined a fine-tuned Wav2Vec 2.0 classifier with acoustic features. The FastAPI service returns a prediction alongside a plain-language explanation of signals such as spectral smoothness.',
    tradeoff:
      'Compression and background noise can change the signal. I present the model’s output as evidence for review. The samples here illustrate the idea without asking for microphone access.',
    proof: '5th nationally',
    proofLabel: 'at the India AI Impact Buildathon',
    evidence:
      'VoiceGuard placed fifth nationally among 40,000+ participants. The certificate records a Top 2% finish.',
    stack: ['Python', 'FastAPI', 'PyTorch', 'Wav2Vec 2.0'],
    live: 'https://huggingface.co/spaces/Pandaisop/voice-detection-api',
    liveLabel: 'Open live space',
    repo: 'voice-detection-api',
    source: credential,
    sourceLabel: 'View credential',
    play: 'Compare two illustrative waveforms and their acoustic features.',
  },
];
export const extras = [
  [
    'FinBuddy',
    'Scan-to-bill checkout and a multilingual merchant copilot',
    'Hack-e-Awadh',
    contact.github + '/Fin-Buddy',
  ],
  [
    'AcadVault',
    'Academic records and verified achievements',
    'SIH 2025 · Internal qualifier',
    contact.github + '/AcadVault',
  ],
  [
    'MedEasy',
    'Prescription digitization and pharmacy search',
    'Team project',
    contact.github + '/medeasy',
  ],
  [
    'NyayaPath',
    'Explains government notices in Hindi and English and drafts RTI requests',
    'Civic tech',
    contact.github + '/nyayapath',
  ],
  [
    'Planlyyy',
    'A shared study planner for friends',
    'Personal project',
    'https://planlyyy.vercel.app/',
  ],
];
export const skills = [
  [
    'React',
    PanelsTopLeft,
    '#c5eefe',
    'I used React to build RevGuard’s merchant dashboard.',
  ],
  [
    'TypeScript',
    FileCode2,
    '#2e4bfc',
    'I use typed stock movements in MuneemJi to keep quantities and units consistent.',
  ],
  [
    'Python',
    Terminal,
    '#ffda43',
    'Python connects the audio processing and API layers in VoiceGuard.',
  ],
  [
    'Firebase',
    Cloud,
    '#ff8659',
    'In Crisis OS, a Firestore listener keeps room statuses current without manual refreshes.',
  ],
  [
    'FastAPI',
    Workflow,
    '#c4efcf',
    'FastAPI handles RevGuard’s workspace access checks and VoiceGuard’s detection endpoint.',
  ],
  [
    'IndexedDB',
    Database,
    '#e7d7ff',
    'MuneemJi keeps its stock history on the device so the counter can work offline.',
  ],
  [
    'Java',
    Braces,
    '#ffffff',
    'I teach searching, sorting and data structures in Java at AlgoZenith SRMCEM.',
  ],
  [
    'PyTorch',
    BrainCircuit,
    '#ff7344',
    'VoiceGuard uses a speech classifier built with PyTorch.',
  ],
  [
    'Next.js',
    LayoutGrid,
    '#26262b',
    'I used Next.js for Planlyyy, my personal study planning app.',
  ],
  [
    'GitHub',
    GitBranch,
    '#fef7e6',
    'I share project walkthroughs and test notes on GitHub and helped organize GitHub Copilot DevDays on campus.',
  ],
  [
    'PWA',
    Smartphone,
    '#c3f084',
    'I built MuneemJi as a mobile web app that can open from a cached copy.',
  ],
  [
    'Gemini',
    CodeXml,
    '#ffbdeb',
    'Crisis OS uses Gemini to turn an incident report into a draft staff checklist.',
  ],
];
export const about = {
  Experience: [
    [
      'Co-lead & Technical Lead',
      'AlgoZenith SRMCEM',
      'Oct 2025 – Present',
      'I teach Java and DSA, organized Algo-Arena and Vibe Coding Contest, and coordinated industry-led workshops.',
    ],
    [
      'Technical Head',
      'Unstop Igniters SRMCEM',
      'Former role · Started Apr 2026',
      'I led the student team building the website and tools for club events.',
    ],
    [
      'Google Student Ambassador',
      'Google India',
      'May – Sep 2026',
      'I organized hands-on Gemini and NotebookLM workshops and worked with student founders.',
    ],
  ],
  Recognition: [
    [
      'Team lead · Crisis OS',
      'GDG Solution Challenge 2026',
      '2026',
      'Submitted a five-role hotel emergency response app.',
    ],
    [
      'Heat Sense',
      'GDG Solution Challenge 2025',
      '2025',
      'Selected for the campus challenge with a mobile fire safety training app.',
      'https://certificate.hack2skill.com/user/gdgscsubmissions/2025H2S01GSC-I11860',
    ],
    [
      '5th nationally',
      'India AI Impact Buildathon',
      'Feb 2026',
      'VoiceGuard placed fifth. The certificate recognizes the top 2% of 40,000+ participants.',
      credential,
    ],
    [
      'Top 10 finalist',
      'CodeRush',
      '2026',
      'Placed in the final ten teams at CodeRush.',
    ],
    [
      'Top 10 finalist',
      'Hack Nerds · PW IOI',
      'On campus',
      'Made the top ten in this in-person hackathon.',
    ],
  ],
  Education: [
    [
      'B.Tech · Computer Science & Engineering',
      'SRMCEM, Lucknow',
      '2024 – 2028',
      'Shri Ramswaroop Memorial College of Engineering and Management. CGPA 7.5/10. My current interests include offline storage, event processing and applied machine learning.',
    ],
    [
      'Intermediate · Science',
      'City Convent School',
      '2022 – 2023',
      'Completed Class XII with 90.25%.',
    ],
    [
      'High School',
      'City Convent School',
      '2020 – 2021',
      'Completed Class X with 84%.',
    ],
  ],
};
