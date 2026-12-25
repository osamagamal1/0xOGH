// =========================================================================
// 0xOGH PORTFOLIO — CENTRAL STATIC DATA FILE
// Update this file whenever you add a new writeup or blog article.
// =========================================================================

const PROFILE = {
  handle: '0xOGH',
  location: 'Cairo, Egypt',
  email: 'osamahegazey605@gmail.com',
  linkedin: 'https://www.linkedin.com/in/osama-hegazi-050aa7293/',
  medium: 'https://medium.com/@osamahegazey605'
};

// -------------------------------------------------------------------------
// 1. SKILLS & OFFENSIVE ARSENAL (Synced with CV)
// -------------------------------------------------------------------------
const SKILLS_DATA = [
  {
    domain: 'web',
    title: 'Web & API Security',
    badge: 'OWASP Top 10',
    accent: 'emerald',
    description:
      'Web Application Penetration Testing, API Security Testing, and Authentication & Authorization Security assessments.',
    tools: ['Burp Suite', 'Subfinder', 'ffuf', 'SQLMap', 'HTML / CSS / JS', 'PHP / MySQL']
  },
  {
    domain: 'ad',
    title: 'Active Directory & Network',
    badge: 'AD & Networking',
    accent: 'cyan',
    description:
      'Active Directory & Network Penetration Testing backed by TCP/IP, DNS, HTTP/HTTPS, Ports & Protocols, Firewalls, and VPN fundamentals.',
    tools: ['BloodHound', 'Certipy', 'Impacket', 'PowerView', 'NetExec', 'Nmap', 'Wireshark']
  },
  {
    domain: 'network',
    title: 'Exploitation & PrivEsc',
    badge: 'Offensive Ops',
    accent: 'emerald',
    description:
      'Reconnaissance, enumeration, vulnerability assessment, exploitation, credential attacks, and privilege escalation on Linux & Windows.',
    tools: ['Metasploit', 'Hydra', 'Evil-WinRM', 'LinPEAS', 'WinPEAS', 'Linux', 'Windows']
  },
  {
    domain: 'recon',
    title: 'Scripting & Reporting',
    badge: 'Python & Docs',
    accent: 'cyan',
    description:
      'Automation scripting with Python alongside structured Report Writing, Vulnerability Documentation, and Remediation Suggestions.',
    tools: ['Python', 'Bash', 'Report Writing', 'Vulnerability Docs', 'Remediation', 'RHEL / CCNA']
  }
];

// -------------------------------------------------------------------------
// 2. PROFESSIONAL EXPERIENCE & EDUCATION (Synced with CV)
// -------------------------------------------------------------------------
const EXPERIENCE_DATA = [
  {
    role: 'Red Team & Penetration Testing Trainee',
    organization: 'National Telecommunication Institute (NTI), Smart Village',
    period: '07/2026 – 10/2026',
    badge: 'Offensive Security',
    accent: 'emerald',
    points: [
      'Hands-on Web Application, Network, and Active Directory Penetration Testing in practical lab environments.',
      'Practiced full assessment lifecycle: reconnaissance, enumeration, vulnerability assessment, exploitation, and privilege escalation.'
    ]
  },
  {
    role: 'IT Support Specialist',
    organization: 'Agouza Rehabilitation Center (ARRC), Giza, Egypt',
    period: '2025 – 2026',
    badge: 'Systems & Network',
    accent: 'cyan',
    points: [
      'Troubleshot hardware, software, and network issues, strengthening system and network diagnostics.',
      'Administered Windows systems, user accounts, and core network configurations.'
    ]
  }
];

const EDUCATION_DATA = {
  degree: "Bachelor's Degree in Information Technology (IT)",
  institution: 'Mansoura University',
  period: '2020 – 2024',
  grade: 'Very Good Grade',
  project: 'Graduation Project: Smart Diagnostics in Dentistry (Excellent Grade)',
  languages: ['Arabic — Native/Bilingual', 'English — Proficient'],
  softSkills: [
    'Effective Problem Solving',
    'Analytical Thinking',
    'Fast Learner',
    'Teamwork',
    'Communication'
  ],
  courses: [
    'Certified Penetration Testing Specialist [ HTB CPTS ]',
    'RedHat System Administrator (RHEL)',
    'Cisco Certified Network Associate (CCNA)',
    'Junior Penetration Tester Path (TryHackMe)'
  ]
};

// -------------------------------------------------------------------------
// 3. WRITEUPS INDEX (0xOGH Writeups Only)
// To add a new writeup:
//   1. Copy writeups/_template.html -> writeups/your-machine.html
//   2. Add an entry below pointing to url: 'writeups/your-machine.html'
// -------------------------------------------------------------------------
const WRITEUPS_DATA = [
  {
    id: 'htb-spindle',
    platform: 'Hack The Box',
    difficulty: 'Easy',
    os: 'Linux',
    title: 'HTB: Spindle — Langflow RCE, Meterpreter Pivoting, LiteLLM CVE-2026-40217 & Root .so Injection',
    date: '2026-12-25',
    readTime: '11 min read',
    tags: ['Linux', 'Langflow', 'Meterpreter', 'LiteLLM', 'CVE-2026-40217', 'PrivEsc'],
    summary:
      'Exploiting Langflow 1.10.0 RCE for an initial foothold, pivoting via Meterpreter SOCKS/portfwd to reach internal LiteLLM (CVE-2026-40217), and escalating to root via spindle-model-loader custom_ops .so injection.',
    url: 'writeups/spindle.html'
  },
  {
    id: 'htb-bedside',
    platform: 'Hack The Box',
    difficulty: 'Medium',
    os: 'Linux',
    title: 'HTB: Bedside — pdfminer.six Deserialization (CVE-2025-64512), esm.sh LFI & PyTorch RCE',
    date: '2026-12-06',
    readTime: '9 min read',
    tags: ['Linux', 'CVE-2025-64512', 'esm.sh LFI', 'CVE-2025-59341', 'PyTorch', 'PrivEsc'],
    summary:
      'Enumerating the research virtual host, exploiting CVE-2025-64512 via malicious Pickle/PDF deserialization in pdfminer.six, pivoting via esm.sh LFI to steal SSH keys, and escalating to root via PyTorch checkpoint deserialization.',
    url: 'writeups/bedside.html'
  },
  {
    id: 'htb-unclaimed',
    platform: 'Hack The Box',
    difficulty: 'Medium',
    os: 'Windows / SQL Server',
    title: 'HTB: Unclaimed — SQL Server Enumeration to SeBackupPrivilege Root Compromise',
    date: '2026-12-06',
    readTime: '8 min read',
    tags: ['MSSQL', 'Initial Access', 'SeBackupPrivilege', 'PrivEsc'],
    summary:
      'Walking through full reconnaissance, SQL Server enumeration for initial access, and abusing SeBackupPrivilege to escalate privileges and capture the root flag.',
    url: 'writeups/unclaimed.html'
  },
  {
    id: 'htb-layover',
    platform: 'Hack The Box',
    difficulty: 'Medium',
    os: 'Linux',
    title: 'HTB: Layover — Authenticated Enumeration, CVE-2026-92592 & Root PrivEsc',
    date: '2026-12-05',
    readTime: '8 min read',
    tags: ['Linux', 'CVE-2026-92592', 'Web Exploitation', 'PrivEsc'],
    summary:
      'Starting with provided HTB credentials, enumerating services, exploiting CVE-2026-92592 for foothold access, and escalating privileges to root.',
    url: 'writeups/layover.html'
  },
  {
    id: 'htb-enigma',
    platform: 'Hack The Box',
    difficulty: 'Easy',
    os: 'Linux',
    title: 'HTB: Enigma — CVE-2025-69212 & CVE-2026-27626 Exploitation to Root',
    date: '2026-12-04',
    readTime: '9 min read',
    tags: ['Linux', 'CVE-2025-69212', 'CVE-2026-27626', 'PrivEsc'],
    summary:
      'Detailed walkthrough of Enigma on Hack The Box, chaining enumeration findings with CVE-2025-69212 and CVE-2026-27626 to achieve full root compromise.',
    url: 'writeups/enigma.html'
  },
  {
    id: 'htb-cohort',
    platform: 'Hack The Box',
    difficulty: 'Easy',
    os: 'Linux',
    title: 'HTB: Cohort — SSRF to Internal Marimo CVE-2026-41651 & Pack2TheRoot PrivEsc',
    date: '2026-12-04',
    readTime: '6 min read',
    tags: ['Linux', 'SSRF', 'CVE-2026-41651', 'Pack2TheRoot', 'PrivEsc'],
    summary:
      'Exploiting an SSRF vulnerability to uncover an internal Marimo subdomain, gaining initial access via CVE-2026-41651, and escalating privileges using Pack2TheRoot.',
    url: 'writeups/cohort.html'
  },
  {
    id: 'htb-management',
    platform: 'Hack The Box',
    difficulty: 'Easy',
    os: 'Linux',
    title: 'HTB: Management — Enumeration, CVE-2026-33439 Foothold & Root Escalation',
    date: '2026-12-04',
    readTime: '8 min read',
    tags: ['Linux', 'CVE-2026-33439', 'Web Exploitation', 'PrivEsc'],
    summary:
      'Step-by-step walkthrough covering service discovery, web enumeration, exploiting CVE-2026-33439 for initial foothold, and escalating privileges to read /root.',
    url: 'writeups/management.html'
  },
  {
    id: 'htb-touch',
    platform: 'Hack The Box',
    difficulty: 'Medium',
    os: 'Linux',
    title: 'HTB: Touch — Full Enumeration, Exploitation Chain & Root Compromise',
    date: '2026-12-04',
    readTime: '10 min read',
    tags: ['Linux', 'Enumeration', 'Web', 'PrivEsc'],
    summary:
      'End-to-end penetration test of the Touch machine on Hack The Box from initial Nmap reconnaissance through user foothold and root privilege escalation.',
    url: 'writeups/touch.html'
  },
  {
    id: 'thm-corp-website',
    platform: 'TryHackMe',
    difficulty: 'Easy',
    os: 'Linux',
    title: 'THM: Corp Website (2026) — Port 3000 Web Exploitation & Root PrivEsc',
    date: '2026-12-04',
    readTime: '5 min read',
    tags: ['TryHackMe', 'Web', 'Reverse Shell', 'Linux PrivEsc'],
    summary:
      'Compromising the Corp Website TryHackMe room by enumerating the web app on port 3000, obtaining a reverse shell, and escalating privileges to capture root.txt.',
    url: 'writeups/corp-website.html'
  }
];

// -------------------------------------------------------------------------
// 4. BLOG & SECURITY RESEARCH INDEX
// -------------------------------------------------------------------------
const BLOG_DATA = [
  {
    id: 'blog-ad-lateral',
    os: 'Active Directory',
    title: 'Modern Active Directory Lateral Movement Without Touching LSASS',
    date: '2026-12-01',
    readTime: '9 min read',
    tags: ['Red Team', 'Active Directory', 'Kerberos', 'OPSEC'],
    summary:
      'A practical breakdown of OPSEC-safe lateral movement techniques including Resource-Based Constrained Delegation (RBCD), Shadow Credentials, and DPAPI triage.',
    url: 'blog/ad-lateral-movement.html'
  },
  {
    id: 'blog-ad-checklist',
    os: 'Active Directory',
    title: 'Active Directory Enumeration & Exploitation Methodology Checklist',
    date: '2026-11-12',
    readTime: '8 min read',
    tags: ['Active Directory', 'BloodHound', 'ADCS', 'Methodology'],
    summary:
      'Structured field guide for internal network assessments: null-session SMB/LDAP recon, Kerberoasting, ACL abuse, and ADCS ESC1-ESC8 escalation checks.',
    url: 'blog/ad-enumeration-checklist.html'
  }
];
