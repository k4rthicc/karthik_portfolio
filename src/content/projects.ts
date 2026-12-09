/**
 * Case studies. The two numbers on the Copilot (~70% fewer routine tickets, ~5 hours a day saved)
 * come from the brief. Everything else is DRAFT copy written from the brief. Rewrite it in your
 * own words and add your real numbers in place of every `TBD:` before publishing.
 */

export type Category = 'AI agents' | 'Automation' | 'Governance';

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  categories: Category[];
  featured?: boolean;
  role: string;
  stack: string[];
  problem: string;
  why: string;
  users?: string[];
  discovery?: string[];
  thinking: string[];
  decisions?: {title: string; body: string}[];
  workflow: string[];
  architecture: {title: string; detail: string}[];
  console: {ask: string; lines: string[]};
  results: {value: string; label: string}[];
  lessons?: string[];
};

export const categories: Category[] = ['AI agents', 'Automation', 'Governance'];

export const projects: Project[] = [
  {
    slug: 'ai-uam-operations-copilot',
    title: 'AI UAM Operations Copilot',
    tagline: 'An assistant that resolves routine access tickets before an analyst opens them.',
    categories: ['AI agents', 'Automation'],
    featured: true,
    role: 'Builder & product owner',
    stack: ['LLM', 'RAG', 'Python', 'SailPoint IdentityIQ', 'Active Directory'],
    problem:
      'User-access-management analysts spent most of the day on repeatable tickets: access requests, status checks and known fixes. The work that needed judgement waited behind them.',
    why: 'Every hour on a routine ticket was an hour not spent on risky access, audits or production incidents. Requesters also waited longer than the fix itself took.',
    users: [
      'UAM analysts working the daily ticket queue',
      'Employees and managers requesting or chasing access',
      'IAM leads accountable for SLAs and audit trails',
    ],
    discovery: [
      'Sorted the ticket backlog by type to find which categories repeat, and how often.',
      'Shadowed analysts to see where time actually goes: lookups, context-switching, copy-paste.',
      'Mapped which steps need human approval and which are pure lookups.',
    ],
    thinking: [
      'Automate the boring 70%, not the risky 30%: anything that changes access stays with a human.',
      'Answer from the organisation’s own runbooks (RAG) so responses match policy, not generic advice.',
      'Measure success in analyst hours returned, not in tickets the bot touched.',
    ],
    decisions: [
      {title: 'Human in the loop on every change', body: 'The copilot drafts and explains; analysts approve anything that grants or revokes access.'},
      {title: 'Grounded answers only', body: 'Responses cite the runbook or system record they came from, so analysts can trust and audit them.'},
      {title: 'Meet analysts in their queue', body: 'No new tool to learn: the copilot works inside the existing ticket flow.'},
    ],
    workflow: [
      'Ticket arrives and is classified by intent',
      'Copilot pulls identity context from IAM systems',
      'Runbook answer retrieved and drafted',
      'Routine cases resolved; risky ones routed to an analyst with a summary',
    ],
    architecture: [
      {title: 'Ticket intake', detail: 'Queue events, intent classification'},
      {title: 'Copilot service', detail: 'LLM + retrieval over runbooks'},
      {title: 'Identity context', detail: 'IdentityIQ, AD, LDAP lookups'},
      {title: 'Analyst review', detail: 'Approve, edit, audit log'},
    ],
    console: {
      ask: 'Why can’t j.tan access the finance reporting app?',
      lines: [
        '› Classified: access-status enquiry',
        '› IdentityIQ: role “FIN-Report-Viewer” requested 2 days ago',
        '› Pending manager approval, reminder sent',
        '✓ Drafted reply to requester · no access change needed',
      ],
    },
    results: [
      {value: '~70%', label: 'fewer routine tickets reaching analysts'},
      {value: '~5 hrs', label: 'analyst time saved per day'},
      {value: 'TBD: add number', label: 'faster time to resolution'},
    ],
    lessons: [
      'Trust is the product: grounded answers with sources mattered more than clever ones.',
      'Start with the highest-volume, lowest-risk ticket type and expand from proof.',
      'Analysts adopt tools that remove steps, not tools that add a new screen.',
    ],
  },
  {
    slug: 'sailpoint-onboarding-accelerator',
    title: 'SailPoint Application Onboarding Accelerator',
    tagline: 'Templates and checks that make onboarding an app into IdentityIQ repeatable.',
    categories: ['Automation', 'Governance'],
    role: 'IAM engineer',
    stack: ['SailPoint IdentityIQ', 'JDBC connectors', 'Web-services connectors', 'LDAP'],
    problem:
      'Each new application onboarded into SailPoint was hand-built: connector settings, schema mapping and correlation rules started from scratch every time.',
    why: 'Across 500+ applications, slow onboarding means more apps sitting ungoverned, and every hand-built config is a fresh chance for an error.',
    thinking: [
      'Treat onboarding as a product with a funnel: intake, configure, test, go-live.',
      'Standardise the 80% that repeats (connector types, attribute maps), so engineers spend time on the 20% that is unique.',
      'Build checks in, so errors are caught before go-live rather than in production.',
    ],
    workflow: ['Application intake form', 'Connector template chosen (JDBC, web services, LDAP)', 'Schema and correlation pre-filled', 'Automated test aggregation and sign-off'],
    architecture: [
      {title: 'Intake', detail: 'App owner questionnaire'},
      {title: 'Template library', detail: 'Connector + schema presets'},
      {title: 'IdentityIQ', detail: 'Application config, aggregation'},
      {title: 'Validation', detail: 'Test runs, checklist, sign-off'},
    ],
    console: {
      ask: 'Onboard “Vendor Portal” (JDBC)',
      lines: ['› Template: JDBC · Oracle', '› Mapped 14 of 16 attributes automatically', '! 2 attributes need owner input', '✓ Test aggregation passed'],
    },
    results: [
      {value: 'TBD: add number', label: 'faster onboarding per application'},
      {value: 'TBD: add number', label: 'applications onboarded with it'},
    ],
  },
  {
    slug: 'iam-automation-suite',
    title: 'IAM Automation Suite',
    tagline: 'Scripts and workflows that take repetitive IAM operations off people’s plates.',
    categories: ['Automation'],
    role: 'IAM engineer',
    stack: ['PowerShell', 'Python', 'Active Directory', 'APIs'],
    problem: 'Routine IAM operations (bulk updates, account clean-ups, report pulls) were run by hand, step by step, across systems.',
    why: 'Manual steps are slow, hard to audit and easy to get wrong under pressure.',
    thinking: [
      'Pick the most frequent jobs first and automate them end to end.',
      'Every automation logs what it did, so it is auditable by default.',
      'Make it safe to run: dry-run mode before any change.',
    ],
    workflow: ['Job requested or scheduled', 'Dry run shows the planned changes', 'Approved run executes', 'Report and audit log produced'],
    architecture: [
      {title: 'Scheduler', detail: 'On-demand or timed jobs'},
      {title: 'Automation scripts', detail: 'PowerShell / Python'},
      {title: 'Target systems', detail: 'AD, LDAP, app APIs'},
      {title: 'Reporting', detail: 'Logs, summaries, audit trail'},
    ],
    console: {
      ask: 'Disable stale accounts > 90 days (dry run)',
      lines: ['› Scanned 12,400 accounts', '› 38 matched the rule', '› 3 excluded: service accounts', '✓ Plan ready for approval'],
    },
    results: [{value: 'TBD: add number', label: 'manual hours removed per month'}],
  },
  {
    slug: 'access-certification-assistant',
    title: 'Access Certification Assistant Agent',
    tagline: 'Helps reviewers certify access with context instead of rubber-stamping it.',
    categories: ['AI agents', 'Governance'],
    role: 'Builder',
    stack: ['LLM agents', 'SailPoint IdentityIQ', 'Python'],
    problem: 'Access reviews ask managers to approve long lists of entitlements they don’t understand, so most just click “approve all”.',
    why: 'Rubber-stamped certifications leave excess access in place and weaken audit evidence.',
    thinking: [
      'Explain each entitlement in plain language, with how often it is used.',
      'Flag the few items that genuinely need a decision; let the rest move fast.',
      'The goal is better decisions, not just faster completion.',
    ],
    workflow: ['Certification campaign opens', 'Agent explains each entitlement and its usage', 'Risky or unused access flagged', 'Reviewer decides with context'],
    architecture: [
      {title: 'Campaign data', detail: 'IdentityIQ certifications'},
      {title: 'Context agent', detail: 'LLM + usage and peer data'},
      {title: 'Risk flags', detail: 'Unused, toxic or outlier access'},
      {title: 'Reviewer UI', detail: 'Approve / revoke with reasons'},
    ],
    console: {
      ask: 'Review access for m.lee (12 items)',
      lines: ['› 9 items: used this month, peers match', '! 2 items: unused for 120 days', '! 1 item: no peer has this role', '✓ Suggested: revoke 3, keep 9'],
    },
    results: [{value: 'TBD: add number', label: 'more revocations of unused access'}],
  },
  {
    slug: 'provisioning-failure-agent',
    title: 'Provisioning Failure Investigation Agent',
    tagline: 'Finds why an account didn’t provision and proposes the fix.',
    categories: ['AI agents', 'Automation'],
    role: 'Builder',
    stack: ['LLM agents', 'SailPoint IdentityIQ', 'Logs', 'Python'],
    problem: 'When provisioning failed, engineers dug through logs across systems to find the cause, often the same handful of causes.',
    why: 'Failed provisioning blocks people from working on day one and eats senior engineering time.',
    thinking: [
      'Most failures follow known patterns: teach the agent the patterns.',
      'Return a diagnosis and a proposed fix, not a wall of logs.',
      'Escalate unknown patterns to a human and learn from the outcome.',
    ],
    workflow: ['Failure event detected', 'Agent gathers logs and identity state', 'Matched to a known failure pattern', 'Fix proposed or escalated with a summary'],
    architecture: [
      {title: 'Failure events', detail: 'Provisioning errors'},
      {title: 'Investigation agent', detail: 'LLM + log retrieval'},
      {title: 'Pattern library', detail: 'Known causes and fixes'},
      {title: 'Engineer handoff', detail: 'Summary, proposed fix'},
    ],
    console: {
      ask: 'Why did provisioning fail for new joiner #4471?',
      lines: ['› Target: LDAP · error 68 (entry exists)', '› Matched pattern: rehire with stale DN', '› Proposed: correlate to existing account', '✓ Summary sent to on-call engineer'],
    },
    results: [{value: 'TBD: add number', label: 'faster root-cause time'}],
  },
  {
    slug: 'leaver-validation-assistant',
    title: 'Leaver Validation Assistant',
    tagline: 'Confirms that people who leave really lose access everywhere.',
    categories: ['AI agents', 'Governance'],
    role: 'Builder',
    stack: ['LLM agents', 'Active Directory', 'SailPoint IdentityIQ'],
    problem: 'Leaver processes can miss accounts in connected and disconnected apps, and checking by hand doesn’t scale.',
    why: 'Orphaned access after someone leaves is one of the most common audit findings and a real security risk.',
    thinking: [
      'Verify, don’t assume: check every connected system after a leaver event.',
      'Produce evidence auditors can use without extra work.',
      'Chase owners of disconnected apps automatically.',
    ],
    workflow: ['Leaver event from HR', 'Assistant checks every connected system', 'Leftover access flagged and owners notified', 'Evidence report for audit'],
    architecture: [
      {title: 'HR trigger', detail: 'Leaver events'},
      {title: 'Validation agent', detail: 'Cross-system checks'},
      {title: 'Owner follow-up', detail: 'Disconnected apps'},
      {title: 'Audit evidence', detail: 'Report per leaver'},
    ],
    console: {
      ask: 'Validate leaver: r.kumar (last day Friday)',
      lines: ['› AD: disabled ✓', '› 11 of 12 connected apps revoked ✓', '! Legacy CRM: account still active', '✓ Owner notified · evidence report saved'],
    },
    results: [{value: 'TBD: add number', label: 'orphaned accounts caught'}],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
