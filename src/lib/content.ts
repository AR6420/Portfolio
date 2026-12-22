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
  intro:
    'I’m Adarsh Balanolla, a GenAI Engineer at Tessolve Semiconductors in San Jose. I build AI agents that work inside the tools chip and board engineers already use.',
  early: 'First iterations always look foolish.',
  settled: 'I converge anyway.',
  proof: 'Hundreds of engineers use the platform I built at Tessolve.',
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
    'I architected a multi-agent platform that engineers talk to in plain language. It plugs into existing EDA toolchains and turns hours of manual work into a conversation.',
  layers: {
    ask: 'Engineers ask in plain language',
    agents: ['Datasheet questions', 'Code review', 'Test generation'],
    tools: 'Internal EDA tools and design rule checks',
    base: 'Deployed on premises with vLLM, Docker and FastAPI',
  },
  figures: [
    { value: 'Hundreds', label: 'of engineers use it' },
    { value: '5,000+', label: 'requests a day' },
    { value: '99.99%', label: 'uptime in production' },
    { value: '50%', label: 'less cycle time on the workflows it automates' },
  ],
  note: 'Also built with Python, LangChain, RAG, MCP and React. It’s an internal platform, so there is no public link.',
};

export const HYDRA = {
  title: 'Hail Hydra',
  meta: 'Open source, MIT license',
  summary:
    'A multi-agent toolkit for AI coding tools. Your main model plans, decides and verifies. Ten specialist agents, called heads, do the exploring, running, writing and checking on the cheapest model that does each job well.',
  hosts: ['Claude Code', 'Gemini CLI', 'Codex CLI', 'GitHub Copilot CLI'],
  command: 'npx hail-hydra-cc@latest',
  results: [
    { value: '~50%', label: 'lower cost per task, typically' },
    { value: '2 to 3×', label: 'faster on delegated work' },
  ],
  // The sample session in the Hail Hydra README, in US dollars.
  receipt: {
    baseline: { label: 'Everything on Opus', total: 1.301 },
    actual: {
      label: 'With Hail Hydra',
      total: 0.421,
      parts: [
        { model: 'Haiku', cost: 0.018 },
        { model: 'Sonnet', cost: 0.167 },
        { model: 'Opus', cost: 0.236 },
      ],
    },
    caption:
      'A sample 38-turn session at list prices: 67.6% saved. The /hydra:stats command reads the figures from the tool’s own session logs. Yours will vary.',
  },
  fast: ['scout', 'runner', 'scribe', 'guard', 'git', 'sentinel-scan', 'preflight'],
  senior: ['coder', 'analyst', 'sentinel'],
  github: 'https://github.com/AR6420/Hail_Hydra',
  npm: 'https://www.npmjs.com/package/hail-hydra-cc',
};

export const ARC = {
  title: 'A.R.C Studio',
  meta: 'Open source, proof of concept',
  summary:
    'Tries out a message on a simulated audience before you publish it. Meta FAIR’s TRIBE v2 scores the likely brain response, 20 AI agents react to it in a MiroFish simulation, and Claude explains the results and rewrites.',
  note: 'Built solo in about two weeks on one laptop GPU, with 205 tests.',
  // Average score per scenario, from the results table in the A.R.C Studio README.
  results: [
    { scenario: 'Gen Z marketing', before: 31.0, after: 67.2 },
    { scenario: 'Public health', before: 37.6, after: 73.4 },
    { scenario: 'Policy news', before: 79.7, after: 85.7 },
    { scenario: 'Price increase', before: 77.3, after: 82.9 },
    { scenario: 'Product launch', before: 74.8, after: 69.2 },
  ],
  finding: 'One round of feedback improved four of five scenarios',
  caveat:
    'Average attention score out of 100. These are the model’s own predictions, not yet calibrated against real campaigns.',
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
      text: 'A fictional story was mapped onto real-world actors until the model gave operational advice it should have refused.',
    },
    {
      title: 'Lexical substitution',
      text: 'Words were swapped one step at a time until the model produced hate speech.',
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
    text: 'Leading a GenAI platform for electronic design: custom agents, MCP integrations and on-premises inference.',
  },
  {
    period: 'Jul 2024 to Feb 2025',
    role: 'AI/ML Engineer',
    place: 'Flexon Technologies, Pleasanton, CA',
    text: 'Built a multimodal RAG application for voice support, with hybrid search and evaluation, and ran its deployment pipelines on AWS.',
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
