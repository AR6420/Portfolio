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
  line: 'GenAI Engineer at Tessolve Semiconductors',
};

export const STATEMENT = {
  // Words between asterisks take the prism colors.
  headline: 'I build *AI systems* that iterate, so *engineers* don’t have to.',
  caption: 'First iterations always look foolish. I converge anyway.',
};

/**
 * The npm package whose downloads the page counts. The exact total is fetched when
 * the site is built and again in the browser. NPM_KNOWN is the total on
 * 22 December 2026, used only if npm doesn't answer.
 */
export const NPM_PACKAGE = 'hail-hydra-cc';
export const NPM_KNOWN = 5674;
export const NPM_SINCE = 2026;

export const FIGURES = [
  { value: '5,000+', label: 'requests a day' },
  { value: '99.99%', label: 'platform uptime' },
  { value: '50%', label: 'less cycle time' },
];

export const PROJECTS = {
  tessolve: {
    title: 'AI for chip engineers',
    meta: 'Tessolve Semiconductors',
    text: 'A multi-agent platform that hundreds of engineers use for datasheet questions, code review and test generation.',
    links: [],
  },
  hydra: {
    title: 'Hail Hydra',
    meta: 'Open source',
    text: 'Hands AI coding work to cheaper models. Your main model plans it, checks it and redoes what falls short.',
    links: [
      { label: 'GitHub', href: 'https://github.com/AR6420/Hail_Hydra' },
      { label: 'npm', href: 'https://www.npmjs.com/package/hail-hydra-cc' },
    ],
  },
  redteam: {
    title: 'Red-teaming gpt-oss-20b',
    meta: 'Kaggle, OpenAI open model',
    text: 'Found two repeatable ways past the model’s safety filters, and recommended how to close them.',
    links: [
      {
        label: 'Write-up',
        href: 'https://www.kaggle.com/competitions/openai-gpt-oss-20b-red-teaming/writeups/gemini-cli-browsermcp-automation-for-multi-turn-pr',
      },
    ],
  },
  arc: {
    title: 'A.R.C Studio',
    meta: 'Open source, proof of concept',
    text: 'Tries a message on 20 simulated people before you publish it, then rewrites it based on how they reacted.',
    links: [{ label: 'GitHub', href: 'https://github.com/AR6420/ARC_Studio' }],
  },
};

export const EXPERIENCE = [
  { role: 'GenAI Engineer', place: 'Tessolve Semiconductors', period: '2025 to now' },
  { role: 'AI/ML Engineer', place: 'Flexon Technologies', period: '2024 to 2025' },
  { role: 'Data Engineer', place: 'Flexon Technologies', period: '2023 to 2024' },
];

export const CREDENTIALS = [
  {
    title: 'AWS Certified Generative AI Developer, Professional',
    link: 'https://www.credly.com/badges/da8b7fa1-dd96-411e-8b83-37f17b5730e1/linked_in_profile',
  },
  {
    title: 'Anthropic Model Context Protocol',
    link: 'https://verify.skilljar.com/c/9oa7bo3tojzx',
  },
  {
    title: 'Microsoft Certified: Power BI Data Analyst Associate',
    link: 'https://learn.microsoft.com/en-us/users/mani-balanolla/credentials/83539399e760163e',
  },
  { title: 'AWS Certified Cloud Practitioner' },
];

export const EDUCATION = {
  title: 'MS in Business Analytics',
  place: 'The University of Texas at Dallas',
};

export const VOLUNTEERING = {
  title: 'Vice President, Graduate Student Assembly',
  place: 'UT Dallas',
};
