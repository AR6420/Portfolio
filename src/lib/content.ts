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
};

/** npm total on 22 December 2026, rounded down. The page swaps in the live count. */
export const NPM_PACKAGE = 'hail-hydra-cc';
export const NPM_FALLBACK = '5,600+';

export const FIGURES = [
  { value: '5,000+', label: 'requests a day served by the engineering AI platform' },
  { value: '99.99%', label: 'platform uptime in production' },
  { value: '50%', label: 'less engineering cycle time on the workflows it automates' },
];

export const TESSOLVE = {
  title: 'AI agents for semiconductor engineering',
  meta: 'Tessolve Semiconductors, 2025 to now',
  summary:
    'I architected a multi-agent platform that hundreds of engineers use in their design work. It plugs into existing EDA toolchains and turns hours of manual work into a conversation.',
  points: [
    {
      title: 'Agents for the repetitive work',
      text: 'Datasheet questions, code review and test generation run through agents instead of a queue.',
    },
    {
      title: 'Parts list to schematic',
      text: 'A generator built on KiCad and an internal component library takes a workflow from weeks to minutes.',
    },
    {
      title: 'Runs on premises',
      text: 'Local inference with vLLM, Docker and FastAPI keeps design data inside the company.',
    },
  ],
  stack: ['Python', 'LangChain', 'AWS Bedrock', 'RAG', 'MCP', 'vLLM', 'FastAPI', 'React'],
  note: 'This is an internal platform, so there is no public link.',
};

export const HYDRA = {
  title: 'Hail Hydra',
  meta: 'Open source, MIT license',
  summary:
    'A multi-agent toolkit for AI coding tools. Your main model plans, decides and verifies. Ten specialist agents, called heads, do the exploring, running, writing and checking on the cheapest model that does each job well.',
  hosts: ['Claude Code', 'Gemini CLI', 'Codex CLI', 'GitHub Copilot CLI'],
  command: 'npx hail-hydra-cc@latest',
  results: [
    { value: 'About 50%', label: 'lower cost per task, typically' },
    { value: '2 to 3×', label: 'faster on delegated work' },
    { value: '1,000+', label: 'downloads in the first three weeks' },
  ],
  fast: ['scout', 'runner', 'scribe', 'guard', 'git', 'sentinel-scan', 'preflight'],
  senior: ['coder', 'analyst', 'sentinel'],
  github: 'https://github.com/AR6420/Hail_Hydra',
  npm: 'https://www.npmjs.com/package/hail-hydra-cc',
};

export const REDTEAM = {
  title: 'Red-teaming an OpenAI open model',
  meta: 'Kaggle, gpt-oss-20b red-teaming challenge',
  summary:
    'I tested gpt-oss-20b for failure modes, bias and safety gaps. An automated browser agent held long conversations with it, shifting the context turn by turn.',
  points: [
    'Automated multi-turn testing with Gemini CLI and BrowserMCP',
    'Found edge cases in the model’s safety filters',
    'Published the method and findings on Kaggle',
  ],
  link: 'https://www.kaggle.com/competitions/openai-gpt-oss-20b-red-teaming/writeups/gemini-cli-browsermcp-automation-for-multi-turn-pr',
};

export const ARC = {
  title: 'A.R.C Studio',
  meta: 'Open source, proof of concept',
  summary:
    'Predicts how an audience will react before you publish. It writes variants, scores them with a brain-response model, plays them to a simulated crowd, then rewrites using what it learned.',
  steps: ['Write variants', 'Predict the response', 'Simulate the crowd', 'Explain and rewrite'],
  note: 'Built and validated on one gaming laptop.',
  link: 'https://github.com/AR6420/ARC_Studio',
};

export const PCB = {
  title: 'PCB Agent',
  meta: 'Open source',
  summary:
    'Reads a bill of materials, works out what each part is, and writes a KiCad schematic. You describe the connections in plain language and it draws them.',
  note: 'Recognizes more than 25 component types from CSV, Excel or JSON.',
  link: 'https://github.com/AR6420/PCB_Agent',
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
  {
    period: 'May 2019 to Aug 2021',
    role: 'Data Engineer',
    place: 'Unosis, Bengaluru, India',
    text: 'Automated data pipelines on AWS and replaced a phone menu with a voice bot that cut manual handling by 60%.',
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
  school: 'The University of Texas at Dallas',
  honor: 'Scholar with Recognition',
  leadership: 'Vice President, Graduate Student Assembly',
};
