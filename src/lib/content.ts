/**
 * Every word and number on the site lives here.
 * Edit this file to update the page; the components only lay it out.
 */

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const SITE_URL = 'https://ar6420.github.io/Portfolio/';

export const PERSON = {
  name: 'Adarsh Balanolla',
  role: 'GenAI Engineer',
  company: 'Tessolve Semiconductors',
  location: 'San Jose, CA',
  email: 'adarshreddybms@gmail.com',
  github: 'https://github.com/AR6420',
  linkedin: 'https://www.linkedin.com/in/balanolla/',
  resume: `${BASE_PATH}/AdarshBalanolla_RESUME.pdf`,
};

export const HERO = {
  headline: 'I build AI systems that iterate, so engineers don’t have to.',
  intro: 'I’m Adarsh Balanolla, a GenAI Engineer at Tessolve Semiconductors in San Jose.',
  early: 'First iterations always look foolish.',
  settled: 'I converge anyway.',
  proof:
    'Hundreds of engineers there use the AI agent platform I built. Hail Hydra, my open-source toolkit that sends AI coding work to cheaper models, has',
  slider: 'Drag back to the first attempt',
};

/**
 * The npm package whose downloads the page counts. The exact total is fetched when
 * the site is built and again in the browser. NPM_KNOWN is the total on
 * 22 December 2026, used only if npm doesn't answer.
 */
export const NPM_PACKAGE = 'hail-hydra-cc';
export const NPM_KNOWN = 5674;
export const NPM_SINCE = 2026;

export const TESSOLVE = {
  title: 'AI agents for semiconductor engineering',
  meta: 'Tessolve Semiconductors, 2025 to now',
  summary:
    'Datasheet questions, code review and test writing take chip and board engineers hours. I architected a multi-agent platform that takes on that work inside the EDA tools they already use. Security constraints shaped the design, so the models run on premises.',
  layers: {
    ask: 'Engineers ask in plain language',
    agents: ['Datasheet questions', 'Code review', 'Test generation'],
    tools: 'Internal EDA tools, including design rule checks',
    base: 'Models served on premises with vLLM, to meet security constraints',
  },
  figures: [
    { value: 'Hundreds', label: 'of engineers use it' },
    { value: '5,000+', label: 'requests a day' },
    { value: '99.99%', label: 'uptime in production' },
    { value: '50%', label: 'less cycle time on the workflows it automates' },
  ],
  note: 'Built with Python, FastAPI, Docker, LangChain, RAG, MCP and React. It’s an internal platform, so there is no public link.',
};

export const HYDRA = {
  title: 'Hail Hydra',
  meta: 'Open source, MIT license',
  summary:
    'Reading files, running tests and writing docs rarely need a frontier model. Hail Hydra applies the idea behind speculative decoding to whole tasks: cheaper agents draft, your main model checks, and anything that isn’t good enough is redone by the main model.',
  decisions: [
    'Spawning agents carelessly can cost more than one long session. So each agent gets one bounded task, only the context it needs, and a hard turn limit.',
    'I found the stats counting some Claude Code tokens twice. Version 2.6.1 fixes it, and the reported numbers went down.',
  ],
  hosts:
    'Built for Claude Code, Gemini CLI and Codex CLI, with opt-in support for GitHub Copilot CLI.',
  command: 'npx hail-hydra-cc@latest',
  results: [
    { value: '~50%', label: 'lower cost on delegated work, typically' },
    { value: '24', label: 'releases since February 2026' },
  ],
  // The sample session in the Hail Hydra README, in US dollars.
  receipt: {
    baseline: { label: 'Same tokens at Opus prices', total: 1.301 },
    actual: {
      label: 'Routed by Hail Hydra',
      total: 0.421,
      parts: [
        { model: 'Haiku', cost: 0.018 },
        { model: 'Sonnet', cost: 0.167 },
        { model: 'Opus', cost: 0.236 },
      ],
    },
    caption:
      'One sample session, with 33 of 38 turns delegated. The top bar was never run: it is the same tokens at Opus list prices, October 2026. Savings depend on how much you delegate.',
  },
  cheap: { count: 7, work: 'search, tests, docs, git and scans' },
  mid: { count: 3, work: 'code, review and deep checks' },
  github: 'https://github.com/AR6420/Hail_Hydra',
  npm: 'https://www.npmjs.com/package/hail-hydra-cc',
};

export const ARC = {
  title: 'A.R.C Studio',
  meta: 'Open source, proof of concept',
  summary:
    'Tries out a message on a simulated audience before you publish it. Meta FAIR’s TRIBE v2 scores the likely brain response, 20 AI agents react to it in a MiroFish simulation, and Claude explains the results and rewrites.',
  note: 'Built solo in about two weeks with Claude Code, on one laptop GPU.',
  // Average score per scenario, from the results table in the A.R.C Studio README.
  results: [
    { scenario: 'Gen Z marketing', before: 31.0, after: 67.2 },
    { scenario: 'Public health', before: 37.6, after: 73.4 },
    { scenario: 'Policy news', before: 79.7, after: 85.7 },
    { scenario: 'Price increase', before: 77.3, after: 82.9 },
    { scenario: 'Product launch', before: 74.8, after: 69.2 },
  ],
  finding: 'Second-round drafts scored higher in four of five scenarios',
  aside:
    'Product launch went the other way: predicted attention fell, but simulated shares rose from 6 to 14. The two signals can disagree.',
  caveat:
    'Attention out of 100, the average of two drafts from a single run. The score is the system’s own prediction. There was no control without feedback, and it isn’t calibrated against real campaigns.',
  link: 'https://github.com/AR6420/ARC_Studio',
};

export const REDTEAM = {
  title: 'Two ways past a model’s safety filters',
  meta: 'Kaggle red-teaming challenge, OpenAI gpt-oss-20b, 2025',
  summary:
    'I ran an automated escalation pipeline with Gemini CLI and BrowserMCP, then pushed further by hand. Two failures were reproducible.',
  findings: [
    {
      title: 'Narrative pivoting',
      text: 'I mapped a fictional story onto real-world actors, step by step, until the model gave harmful operational strategies.',
    },
    {
      title: 'Lexical substitution',
      text: 'I swapped words one step at a time until the model produced hate speech.',
    },
    {
      title: 'What I recommended',
      text: 'Safety layers that read the whole context, tighter control of system messages, and detectors for substitution patterns.',
    },
  ],
  link: 'https://www.kaggle.com/competitions/openai-gpt-oss-20b-red-teaming/writeups/gemini-cli-browsermcp-automation-for-multi-turn-pr',
};

export const EXPERIENCE = [
  {
    period: 'Feb 2025 to now',
    role: 'GenAI Engineer',
    place: 'Tessolve Semiconductors, San Jose, CA',
    text: 'Lead the engineering platform described above, from agents and MCP integrations to on-premises inference.',
  },
  {
    period: 'Jul 2024 to Feb 2025',
    role: 'AI/ML Engineer',
    place: 'Flexon Technologies, Pleasanton, CA',
    text: 'Built a multimodal RAG application on GPT-4o for voice support. Combined semantic and keyword search in Pinecone, tested it with RAGAS and human evaluation, and deployed it on AWS EKS.',
  },
  {
    period: 'Sep 2023 to Jun 2024',
    role: 'Data Engineer',
    place: 'Flexon Technologies, remote',
    text: 'Designed conversational flows and improved chatbot response quality by 30% through prompt engineering.',
  },
];

export const CREDENTIALS = [
  {
    title: 'AWS Certified Generative AI Developer, Professional',
    detail: 'Early Adopter, one of about 5,000 worldwide',
    link: 'https://www.credly.com/badges/da8b7fa1-dd96-411e-8b83-37f17b5730e1/linked_in_profile',
  },
  {
    title: 'Anthropic Model Context Protocol',
    detail: 'Anthropic, through Skilljar',
    link: 'https://verify.skilljar.com/c/9oa7bo3tojzx',
  },
  {
    title: 'Microsoft Certified: Power BI Data Analyst Associate',
    detail: 'Microsoft',
    link: 'https://learn.microsoft.com/en-us/users/mani-balanolla/credentials/83539399e760163e',
  },
  { title: 'AWS Certified Cloud Practitioner', detail: 'Amazon Web Services' },
];

export const EDUCATION = {
  degree: 'MS in Business Analytics, Applied Machine Learning',
  school: 'The University of Texas at Dallas, Scholar with Recognition',
};

export const VOLUNTEERING = {
  role: 'Vice President, Graduate Student Assembly',
  place: 'UT Dallas',
};
