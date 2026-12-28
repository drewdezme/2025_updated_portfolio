// Every fact on the homepage lives here. The Ask box may only use what is published on this site.

export const email = 'andrew.hernandez.swe@gmail.com'
export const links = {
  github: 'https://github.com/drewdezme',
  linkedin: 'https://linkedin.com/in/drewdezme',
  resumePdf: '/andrew_hernandez_swe_resume.pdf',
}

export interface Project {
  art: string
  title: string
  when?: string
  text: string
  tech: string
  link?: { label: string; href?: string; ask?: AnswerId }
}

// Oldest first. PitRoster has its own card after these.
export const projectSets: { name: string; projects: Project[] }[] = [
  {
    name: 'Splunk and security',
    projects: [
      { art: 'cmd', title: 'Splunk search commands', when: 'SAIC, 2023', text: 'Custom commands in Python that gave 500+ users new ways to work with their data, right inside Splunk.', tech: 'Python, Splunk, REST APIs' },
      { art: 'dash', title: 'Splunk dashboards', when: 'SAIC, 2023', text: 'Interactive dashboards with custom JavaScript, live data and a feedback button built into the page.', tech: 'JavaScript, Splunk, HTML, CSS' },
      { art: 'cyber', title: 'Cyber security integration', when: 'SAIC, 2023 to 2026', text: 'Replaced a manual Excel and Outlook process with one automated pipeline. 50+ operators used it, and turnaround dropped by more than 75%.', tech: 'Python, Splunk, REST APIs' },
    ],
  },
  {
    name: 'Data, AI and testing',
    projects: [
      { art: 'sync', title: 'SharePoint and Splunk pipeline', when: 'SAIC, 2023 to 2026', text: 'Moves data both ways, so 20 to 30 teams could load and export their own without waiting on a new connection.', tech: 'Python, Microsoft Graph, Splunk' },
      { art: 'report', title: 'AI data analysis', when: 'SAIC, 2023 to 2026', text: 'Turns raw tables into finished cyber security reports with GPT-4o. Covered 15 recurring reports and cut the effort by up to 55%.', tech: 'Python, Pandas, Databricks, GPT-4o' },
      { art: 'ui', title: 'System validation testing', text: 'Playwright tests that check the interface, the APIs and the full path a user takes through both.', tech: 'Playwright, Python, CI/CD' },
    ],
  },
  {
    name: 'Personal projects',
    projects: [
      { art: 'site', title: 'This website', when: 'Personal project', text: "You're on it. Light and dark modes, and an Ask box that answers questions about my work.", tech: 'React, TypeScript, Vite, Cloudflare', link: { label: 'See the code', href: 'https://github.com/drewdezme/2025_updated_portfolio' } },
      { art: 'dq', title: 'Data Quality SDK', when: 'Personal project', text: 'Finds bad data before someone builds a report on it. Checks it against your rules and compares two snapshots.', tech: 'Python, Pandas, pytest', link: { label: 'See the code', href: 'https://github.com/drewdezme/dq_sdk' } },
      { art: 'api', title: 'API Contract Tester', when: 'Personal project', text: "Reads an API's spec, writes the tests, and tells you why something failed: bad test data, an outage or a real bug.", tech: 'Python, Docker, GitLab CI/CD, OpenAPI', link: { label: 'Ask how it works', ask: 'api' } },
    ],
  },
]

export const jobs = [
  { when: 'Nov 2026 to now', title: 'Platform developer, Feith Systems', text: 'Designing, developing and implementing enterprise platform solutions that turn customer needs into working software.' },
  { when: 'Mar to Jul 2026', title: 'System engineer II (SDET), Charter', text: 'Built a test suite that checks 100+ microservices, and an AI agent that cut manual test writing by roughly 90%.' },
  { when: '2023 to 2026', title: 'Software engineer, SAIC', text: 'Started as an intern. Built data pipelines that 20 to 30 teams run themselves, and automated reporting that cut effort by up to 55%.' },
  { when: 'Feb to Apr 2023', title: 'Software engineer intern, U.S. Department of State', text: 'Wrote Python tools that collected and classified public embassy data, improving accuracy downstream by 20%.' },
]

export type AnswerId = 'data' | 'ai' | 'best' | 'now' | 'api' | 'duck' | 'miss'

export const answers: Record<AnswerId, { text: string; source?: { label: string; href: string } }> = {
  data: { text: 'Yes. At SAIC, Drew built a pipeline that 20 to 30 teams use to move their own data, and automated 15 recurring reports with Python, Databricks and GPT-4o.', source: { label: 'From his work at SAIC', href: '#experience' } },
  ai: { text: 'On PitRoster, he runs AI agents that check each other: one builds, one reviews and one tries to prove it wrong. At Charter, he built an agent that cut manual test writing by roughly 90%. At SAIC, his LLM reports saved 10 to 20 hours each.', source: { label: 'See PitRoster', href: '#pitroster' } },
  best: { text: 'Replacing slow manual work with software people actually use. One SAIC pipeline took over from Excel and Outlook and cut turnaround by more than 75%.', source: { label: 'From his work at SAIC', href: '#experience' } },
  now: { text: 'Drew is a platform developer at Feith Systems, building solutions with customers. He keeps the details of that work private. On his own time, he leads PitRoster.', source: { label: 'See PitRoster', href: '#pitroster' } },
  api: { text: 'You point it at an OpenAPI spec and pick an environment. It generates the contract and uptime tests, runs them, and sorts each failure by cause.', source: { label: 'See the project', href: '#work' } },
  duck: { text: 'Quack.' },
  miss: { text: "There's no published answer for that here yet. Drew can tell you himself.", source: { label: 'Email Drew', href: '#contact' } },
}

export const topics: { id: AnswerId; label: string }[] = [
  { id: 'data', label: 'Data work' },
  { id: 'ai', label: 'AI projects' },
  { id: 'best', label: 'What is he best at?' },
  { id: 'now', label: 'What is he doing now?' },
]
