/* This file is made automatically from the "content" folder by build.js.
   Do not edit it by hand: change details in the admin panel (/admin) instead. */
window.SITE_DATA = {
  "settings": {
    "whatsappNumber": "917745801358",
    "email": "info@nexora.com",
    "address": "JM Road, Pune",
    "hours": "",
    "mapEmbedUrl": "",
    "heroVideo": "",
    "heroVideoPoster": "",
    "formEndpoint": ""
  },
  "form": {
    "homeTitle": "Get course details and batch dates",
    "button": "Send enquiry",
    "brochureButton": "Download brochure",
    "successMessage": "Thank you. We have received your enquiry and will get back to you soon.",
    "brochureSuccessMessage": "Thank you. Your brochure is downloading, and we will be in touch soon.",
    "errorMessage": "Sorry, something went wrong. Please try again, or contact us on WhatsApp or email.",
    "consentText": "I agree that Nexora Career Bridge may contact me about courses by phone, WhatsApp or email, as described in the Privacy policy.",
    "notSureOption": "Not sure yet, help me choose"
  },
  "why": [
    {
      "title": "Industry-focused trainers",
      "text": "Learn from trainers who work with the same tools and problems you will meet on the job, so what you learn matches what employers expect.",
      "short": "Trainers who teach what the job actually needs.",
      "icon": "industry",
      "key": true
    },
    {
      "title": "Experienced trainers",
      "text": "Trainers with hands-on industry experience, who explain how the work is really done. [Add trainer experience, for example average years in industry]",
      "short": "Hands-on industry experience they share in class.",
      "icon": "experience",
      "key": true
    },
    {
      "title": "Learn by doing",
      "text": "Lab exercises in every module, three weeks of projects, and a capstone that you present at the end.",
      "short": "Labs, projects and a capstone in every course.",
      "icon": "labs",
      "key": false
    },
    {
      "title": "Built around real job roles",
      "text": "Each course is planned around entry-level roles, such as Junior Data Analyst or SOC Analyst L1, and the tools those roles use.",
      "short": "Planned around the roles you will apply for.",
      "icon": "target",
      "key": false
    },
    {
      "title": "AI skills in every course",
      "text": "Learn how AI tools fit into your role, how to use them well, and how to check what they produce.",
      "short": "",
      "icon": "ai",
      "key": false
    },
    {
      "title": "Interview and placement preparation",
      "text": "Technical interview practice and mock interviews with feedback in the last two weeks. [Add any placement support you offer, such as job referrals]",
      "short": "",
      "icon": "interview",
      "key": false
    }
  ],
  "courses": [
    {
      "id": "ba",
      "name": "Business Analysis",
      "category": "business",
      "tag": "Business",
      "summary": "Gather requirements, write BRDs and user stories, model processes and support Agile teams from client meeting to sign-off.",
      "duration": "4 months (17 weeks)",
      "level": "Entry level, for freshers",
      "nextBatch": "",
      "brochure": "brochures/nexora-ba-brochure.pdf",
      "roles": [
        "Business Analyst Trainee",
        "Associate Business Analyst",
        "Junior Business Analyst",
        "Product Analyst Trainee",
        "Requirements Analyst"
      ],
      "outcomes": [
        "Explain the Business Analyst role within software projects and Agile teams",
        "Identify stakeholders and gather requirements through interviews and workshops",
        "Write a BRD, FRD, user stories with acceptance criteria and a traceability matrix (RTM)",
        "Draw current and future processes with BPMN and UML diagrams",
        "Create basic wireframes for a feature",
        "Manage a product backlog in JIRA and support user acceptance testing"
      ],
      "tools": [
        "MS Word, Excel and PowerPoint",
        "JIRA",
        "Confluence",
        "Figma",
        "Draw.io / Lucidchart",
        "Camunda Modeler or BPMN.io",
        "MySQL",
        "Postman"
      ],
      "certification": "The course is based on widely used business analysis practices (BABOK concepts and Agile). Entry-level certifications such as IIBA ECBA are optional and not included in the fee."
    },
    {
      "id": "da",
      "name": "Data Analytics",
      "category": "tech",
      "tag": "Tech",
      "summary": "Turn raw data into clear recommendations using Excel, SQL, Power BI, Python and Tableau.",
      "duration": "4 months (17 weeks)",
      "level": "Entry level, for freshers",
      "nextBatch": "",
      "brochure": "brochures/nexora-da-brochure.pdf",
      "roles": [
        "Data Analyst Trainee",
        "Junior Data Analyst",
        "MIS Executive",
        "Reporting Analyst",
        "Business Intelligence Trainee"
      ],
      "outcomes": [
        "Clean, analyse and present data in Excel, including pivot tables and dashboards",
        "Write SQL queries to answer business questions",
        "Build interactive dashboards in Power BI",
        "Analyse and visualise data with Python (pandas)",
        "Apply basic statistics to explain what the data shows",
        "Present findings clearly to a non-technical audience"
      ],
      "tools": [
        "Microsoft Excel",
        "Power Query",
        "MySQL",
        "Power BI Desktop",
        "Python",
        "Jupyter Notebook",
        "pandas",
        "Matplotlib / Seaborn",
        "Tableau Public"
      ],
      "certification": "The Power BI module covers topics in Microsoft's entry-level Power BI data analyst certification. The exam is optional and not included in the fee."
    },
    {
      "id": "soc",
      "name": "Cyber Security & SOC Analyst",
      "category": "tech",
      "tag": "Tech",
      "summary": "Monitor alerts, investigate incidents and assess vulnerabilities the way an L1 SOC analyst does.",
      "duration": "4 months (17 weeks)",
      "level": "Entry level, for freshers",
      "nextBatch": "",
      "brochure": "brochures/nexora-soc-brochure.pdf",
      "roles": [
        "SOC Analyst L1",
        "Security Analyst Trainee",
        "Incident Response Trainee",
        "Vulnerability Assessment Trainee",
        "IT Security Support Executive"
      ],
      "outcomes": [
        "Explain how networks, operating systems and common attacks work",
        "Monitor security alerts in a SIEM and triage them using a standard L1 workflow",
        "Investigate phishing emails, suspicious logins and malware alerts, and write a clear incident report",
        "Run vulnerability scans, rate findings with CVSS and write a vulnerability assessment report",
        "Understand India's incident and breach reporting timelines (CERT-In and DPDP)",
        "Present a GitHub portfolio of lab work, reports and a capstone investigation"
      ],
      "tools": [
        "Wireshark",
        "Cisco Packet Tracer",
        "Kali Linux",
        "Ubuntu",
        "Windows Server",
        "Nmap",
        "Metasploit",
        "Burp Suite Community",
        "Nessus Essentials / OpenVAS",
        "Splunk (free)",
        "Wazuh",
        "TheHive",
        "Autopsy",
        "CyberChef",
        "Python"
      ],
      "certification": "The syllabus covers topics found in entry-level industry certifications such as CompTIA Security+ and CEH. Certification exams are optional and not included in the fee."
    },
    {
      "id": "py",
      "name": "Python Development with AI Integration",
      "category": "tech",
      "tag": "Tech",
      "summary": "Build and deploy web apps and APIs with Python, Django and FastAPI, then add AI features using LLMs.",
      "duration": "4 months (17 weeks)",
      "level": "Entry level, for freshers",
      "nextBatch": "",
      "brochure": "brochures/nexora-py-brochure.pdf",
      "roles": [
        "Python Developer Trainee",
        "Junior Backend Developer",
        "Software Engineer Trainee",
        "Junior AI Application Developer"
      ],
      "outcomes": [
        "Write clean Python programs using functions, object-oriented programming and error handling",
        "Design a database and work with it using SQL and Python",
        "Build web applications with Django and REST APIs with FastAPI",
        "Add AI features to an application using large language model (LLM) APIs",
        "Build a basic document question-answering assistant (RAG)",
        "Use Git and GitHub, and deploy an application to the cloud"
      ],
      "tools": [
        "Python",
        "VS Code",
        "Git and GitHub",
        "MySQL / PostgreSQL",
        "SQLAlchemy",
        "Django",
        "FastAPI",
        "Postman",
        "LLM APIs",
        "LangChain (introduction)",
        "Docker",
        "Cloud free tier"
      ],
      "certification": "Students receive a course completion certificate. No external certification is required for entry-level Python roles; the GitHub portfolio is the main proof of skill."
    },
    {
      "id": "hr",
      "name": "HR & Talent Acquisition",
      "category": "business",
      "tag": "Business",
      "summary": "Run the full hiring cycle, from job description to joining, and handle core HR operations, payroll basics and compliance.",
      "duration": "4 months (17 weeks)",
      "level": "Entry level, for freshers",
      "nextBatch": "",
      "brochure": "brochures/nexora-hr-brochure.pdf",
      "roles": [
        "Talent Acquisition / Recruitment Executive",
        "IT Recruiter",
        "HR Executive Trainee",
        "HR Operations Executive"
      ],
      "outcomes": [
        "Run the full hiring cycle: job description, sourcing, screening, interviews, offer and joining",
        "Source candidates using job portals, LinkedIn and Boolean search",
        "Use an applicant tracking system and maintain recruitment trackers",
        "Handle onboarding, attendance, leave and payroll basics",
        "Explain key Indian labour law requirements, including the new Labour Codes and POSH",
        "Prepare standard HR letters and documents"
      ],
      "tools": [
        "MS Excel and Word",
        "LinkedIn",
        "Job portals (for example Naukri)",
        "Free applicant tracking system",
        "HRMS demos",
        "AI writing assistants"
      ],
      "certification": "Students receive a course completion certificate. Employers hiring entry-level recruiters focus on practical sourcing and communication skills."
    }
  ],
  "syllabus": {
    "ba": {
      "phases": [
        {
          "title": "Basics",
          "weeks": "Weeks 1–5",
          "intro": "Builds the foundation of the Business Analyst role: understanding projects and Agile teams, working with stakeholders and writing clear requirements.",
          "modules": [
            {
              "title": "Introduction to Business Analysis",
              "topics": [
                "What a Business Analyst does",
                "BA, Project Manager and Product Owner: how the roles differ",
                "Business problems, needs and solutions",
                "Overview of the BABOK knowledge areas"
              ]
            },
            {
              "title": "Software Development Life Cycle and Agile",
              "topics": [
                "SDLC phases",
                "Waterfall vs Agile",
                "Scrum roles, events and artifacts",
                "Kanban basics"
              ]
            },
            {
              "title": "Stakeholder Analysis and Requirement Gathering",
              "topics": [
                "Identifying and mapping stakeholders",
                "RACI matrix",
                "Interviews, workshops, questionnaires and observation",
                "Document analysis",
                "Writing meeting minutes and follow-ups"
              ]
            },
            {
              "title": "Requirements Documentation",
              "topics": [
                "Business vs functional vs non-functional requirements",
                "Business rules",
                "BRD and FRD structure",
                "Use cases",
                "User stories and acceptance criteria (Given/When/Then)",
                "Requirements traceability matrix (RTM)",
                "Edge cases and exception flows"
              ]
            }
          ]
        },
        {
          "title": "Advanced",
          "weeks": "Weeks 6–12",
          "intro": "Moves from foundations to full BA practice: modelling processes, designing screens, working with data, managing backlogs and presenting to stakeholders.",
          "modules": [
            {
              "title": "Process Modelling",
              "topics": [
                "Current state (AS-IS) and future state (TO-BE)",
                "Flowcharts",
                "BPMN 2.0 basics",
                "UML: use case, activity and sequence diagrams",
                "Gap analysis"
              ]
            },
            {
              "title": "Wireframing and UX Basics",
              "topics": [
                "Why BAs create wireframes",
                "User journeys",
                "Low-fidelity vs high-fidelity design",
                "Basic usability principles"
              ]
            },
            {
              "title": "Data Skills for Business Analysts",
              "topics": [
                "Excel for BAs: lookups, pivot tables, charts",
                "SQL basics for checking data",
                "Reading a dashboard",
                "APIs explained for BAs, and testing with Postman"
              ]
            },
            {
              "title": "Agile BA Practice and Tools",
              "topics": [
                "Product backlog and refinement",
                "Prioritisation (MoSCoW)",
                "Estimation basics",
                "User acceptance testing (UAT) and test cases",
                "Change requests"
              ]
            },
            {
              "title": "Domain Knowledge",
              "topics": [
                "Banking, payments and insurance basics",
                "E-commerce",
                "Healthcare",
                "ERP and CRM systems"
              ]
            },
            {
              "title": "Communication and AI for BAs",
              "topics": [
                "Business writing and email etiquette",
                "Presenting to stakeholders",
                "Handling conflicting requirements",
                "Using AI tools to draft and review BA documents, and checking their output"
              ]
            }
          ]
        }
      ],
      "practicalIntro": "Brings together everything learned in Phases 1 and 2 through lab exercises, projects and a capstone. Each piece of work is added to the student's portfolio.",
      "labs": [
        {
          "module": "Introduction to Business Analysis",
          "items": [
            "Analyse a real job description for a BA trainee"
          ]
        },
        {
          "module": "Software Development Life Cycle and Agile",
          "items": [
            "Run a mock sprint planning session"
          ]
        },
        {
          "module": "Stakeholder Analysis and Requirement Gathering",
          "items": [
            "Role-play a client requirement interview",
            "Create a stakeholder map and RACI"
          ]
        },
        {
          "module": "Requirements Documentation",
          "items": [
            "Write a BRD for a food delivery app",
            "Convert requirements into user stories",
            "Build an RTM"
          ]
        },
        {
          "module": "Process Modelling",
          "items": [
            "Model a loan approval process in BPMN",
            "Draw use case and activity diagrams"
          ]
        },
        {
          "module": "Wireframing and UX Basics",
          "items": [
            "Wireframe a patient appointment booking app in Figma"
          ]
        },
        {
          "module": "Data Skills for Business Analysts",
          "items": [
            "Validate requirements against sample data with SQL",
            "Call a test API in Postman"
          ]
        },
        {
          "module": "Agile BA Practice and Tools",
          "items": [
            "Set up and manage a backlog in JIRA",
            "Document the project in Confluence",
            "Write UAT test cases"
          ]
        },
        {
          "module": "Domain Knowledge",
          "items": [
            "Prepare a one-page domain note for an interview"
          ]
        },
        {
          "module": "Communication and AI for BAs",
          "items": [
            "Present a requirements walkthrough to a mock client"
          ]
        }
      ],
      "projects": [
        {
          "name": "Food delivery app BRD",
          "what": "Business requirements document with user stories and RTM"
        },
        {
          "name": "Loan approval process",
          "what": "AS-IS and TO-BE BPMN models with gap analysis"
        },
        {
          "name": "Appointment app wireframes",
          "what": "Figma wireframes and user journey"
        },
        {
          "name": "JIRA backlog",
          "what": "Prioritised backlog with acceptance criteria and UAT cases"
        }
      ],
      "capstone": {
        "intro": "Students act as the Business Analyst on a case study, from client meeting to sign-off.",
        "topics": [
          "Online learning platform",
          "Hospital appointment and billing system",
          "Digital wallet for a small business"
        ],
        "submit": "Full BA pack: BRD, FRD, BPMN diagrams, wireframes, RTM, backlog and UAT plan, plus a client presentation"
      },
      "interviewIntro": "Prepares students to face interviews for Business Analyst and requirements analyst roles.",
      "interviewAreas": [
        "BA fundamentals",
        "Requirement gathering",
        "Documentation",
        "Agile and Scrum",
        "Process modelling",
        "Scenario questions"
      ],
      "mockInterviews": [
        "Mock interviews based on Business Analyst roles",
        "Case-study rounds: gathering requirements from a mock client",
        "Presenting your capstone BA pack",
        "Feedback after each mock interview"
      ]
    },
    "da": {
      "phases": [
        {
          "title": "Basics",
          "weeks": "Weeks 1–5",
          "intro": "Builds the core analyst toolkit: working with data in Excel, understanding basic statistics and querying databases with SQL.",
          "modules": [
            {
              "title": "Excel for Data Analysis",
              "topics": [
                "Formulas and functions (IF, SUMIFS, COUNTIFS, XLOOKUP)",
                "Data cleaning: text, dates, duplicates",
                "Pivot tables and pivot charts",
                "Charts and conditional formatting",
                "Power Query basics",
                "Building an Excel dashboard"
              ]
            },
            {
              "title": "Statistics for Analysts",
              "topics": [
                "Mean, median, mode and spread",
                "Distributions and outliers",
                "Sampling basics",
                "Correlation (and why it is not causation)",
                "Introduction to hypothesis testing"
              ]
            },
            {
              "title": "SQL for Data Analysis",
              "topics": [
                "Databases and tables",
                "SELECT, WHERE, ORDER BY",
                "Joins",
                "GROUP BY and aggregate functions",
                "Subqueries and CTEs",
                "Window functions basics"
              ]
            }
          ]
        },
        {
          "title": "Advanced",
          "weeks": "Weeks 6–12",
          "intro": "Moves from foundations to full analysis: building dashboards, analysing data with Python and presenting insights clearly.",
          "modules": [
            {
              "title": "Power BI",
              "topics": [
                "Loading and shaping data with Power Query",
                "Data modelling and relationships",
                "DAX basics (measures and calculated columns)",
                "Visuals, filters and drill-downs",
                "Designing a clear dashboard",
                "Publishing and sharing reports"
              ]
            },
            {
              "title": "Python for Data Analysis",
              "topics": [
                "Python basics for analysts",
                "NumPy and pandas",
                "Cleaning and transforming data",
                "Charts with Matplotlib and Seaborn",
                "Exploratory data analysis (EDA)"
              ]
            },
            {
              "title": "Tableau Basics",
              "topics": [
                "Connecting data",
                "Building charts and a dashboard",
                "Publishing to Tableau Public"
              ]
            },
            {
              "title": "Data Storytelling and AI Tools",
              "topics": [
                "Turning analysis into a recommendation",
                "Choosing the right chart",
                "Presenting to managers",
                "Using AI assistants in Excel and Power BI safely, and checking their output"
              ]
            }
          ]
        }
      ],
      "practicalIntro": "Brings together everything learned in Phases 1 and 2 through lab exercises, projects and a capstone. Each piece of work is added to the student's portfolio.",
      "labs": [
        {
          "module": "Excel for Data Analysis",
          "items": [
            "Clean a messy sales file",
            "Build a monthly sales dashboard"
          ]
        },
        {
          "module": "Statistics for Analysts",
          "items": [
            "Summarise a dataset and explain the results in plain language"
          ]
        },
        {
          "module": "SQL for Data Analysis",
          "items": [
            "Answer 50 business questions on an e-commerce database",
            "Prepare data for a dashboard using SQL"
          ]
        },
        {
          "module": "Power BI",
          "items": [
            "Build a sales performance dashboard",
            "Build an HR attrition dashboard"
          ]
        },
        {
          "module": "Python for Data Analysis",
          "items": [
            "Run a full EDA on a public dataset in Jupyter Notebook"
          ]
        },
        {
          "module": "Tableau Basics",
          "items": [
            "Rebuild one Power BI dashboard in Tableau"
          ]
        },
        {
          "module": "Data Storytelling and AI Tools",
          "items": [
            "Present a 5-minute insight story to the class"
          ]
        }
      ],
      "projects": [
        {
          "name": "Sales dashboard (Excel)",
          "what": "Cleaned data and a one-page Excel dashboard"
        },
        {
          "name": "E-commerce SQL case study",
          "what": "Business questions answered with SQL, on GitHub"
        },
        {
          "name": "Power BI dashboards",
          "what": "Sales and HR attrition dashboards"
        },
        {
          "name": "Python EDA notebook",
          "what": "Exploratory analysis of a public dataset"
        }
      ],
      "capstone": {
        "intro": "Students take one business dataset from raw data to recommendation using SQL, Python and Power BI.",
        "topics": [
          "Retail sales and customer analysis",
          "Bank loan default analysis",
          "Food delivery operations analysis"
        ],
        "submit": "Cleaned dataset, SQL and Python code, Power BI dashboard and a short presentation"
      },
      "interviewIntro": "Prepares students to face interviews for data analyst, MIS and reporting roles.",
      "interviewAreas": [
        "Excel",
        "SQL",
        "Statistics",
        "Power BI",
        "Python",
        "Case questions"
      ],
      "mockInterviews": [
        "Technical mock interviews based on data analyst roles",
        "Live SQL and Excel tasks",
        "Presenting your capstone dashboard and findings",
        "Feedback after each mock interview"
      ]
    },
    "soc": {
      "phases": [
        {
          "title": "Basics",
          "weeks": "Weeks 1–5",
          "intro": "Builds the foundation every security role needs: how networks and operating systems work, core security concepts, and how attackers think.",
          "modules": [
            {
              "title": "Networking Fundamentals",
              "topics": [
                "OSI and TCP/IP models",
                "IP addressing and subnetting",
                "Common ports and protocols (DNS, HTTP/S, DHCP, SMTP, SSH)",
                "Routers, switches, firewalls, VPNs and proxies"
              ]
            },
            {
              "title": "Linux and Windows for Security",
              "topics": [
                "Linux command line, users, permissions and services",
                "Windows administration basics and Event Viewer",
                "Important Windows Event IDs for security",
                "Active Directory basics: users, groups, policies"
              ]
            },
            {
              "title": "Security Fundamentals and Cryptography",
              "topics": [
                "CIA triad, threats, vulnerabilities and risk",
                "Encryption, hashing, digital signatures and PKI",
                "Types of attackers and attack stages",
                "Introduction to MITRE ATT&CK"
              ]
            },
            {
              "title": "Ethical Hacking Essentials",
              "topics": [
                "Reconnaissance and information gathering",
                "Scanning and enumeration",
                "Password attacks and exploitation basics",
                "Malware types and social engineering",
                "Ethics, scope and legal boundaries of testing"
              ]
            }
          ]
        },
        {
          "title": "Advanced",
          "weeks": "Weeks 6–12",
          "intro": "Moves from foundations to the day-to-day work of a security analyst: finding weaknesses, monitoring alerts, responding to incidents and meeting reporting rules.",
          "modules": [
            {
              "title": "Web Application Security",
              "topics": [
                "How web applications work",
                "OWASP Top 10",
                "SQL injection, cross-site scripting and broken authentication",
                "API security basics"
              ]
            },
            {
              "title": "Vulnerability Assessment and Reporting",
              "topics": [
                "Vulnerability scanning process",
                "CVSS scoring and prioritisation",
                "False positives and verification",
                "Writing a vulnerability assessment report"
              ]
            },
            {
              "title": "SOC Operations and SIEM (Core Module)",
              "topics": [
                "What a SOC does: L1, L2 and L3 roles, shifts and handovers",
                "Log sources and log collection",
                "SIEM searches, dashboards and correlation rules",
                "Alert triage: enrich, classify, escalate and document",
                "Phishing email analysis",
                "Ticketing and case management"
              ]
            },
            {
              "title": "Incident Response and Forensics Basics",
              "topics": [
                "Incident response lifecycle (NIST)",
                "Indicators of compromise (IOCs)",
                "Disk and memory evidence basics",
                "Chain of custody"
              ]
            },
            {
              "title": "Cloud Security Basics",
              "topics": [
                "Shared responsibility model",
                "Identity and access management",
                "Cloud logs and common misconfigurations"
              ]
            },
            {
              "title": "GRC and India Compliance",
              "topics": [
                "Security policies and ISO 27001 overview",
                "CERT-In 6-hour incident reporting",
                "DPDP Act and Rules: 72-hour breach reporting",
                "Basics of audits and controls"
              ]
            },
            {
              "title": "Python and AI for Security",
              "topics": [
                "Python basics for log handling",
                "Automating repetitive SOC tasks",
                "Using AI assistants safely in triage"
              ]
            }
          ]
        }
      ],
      "practicalIntro": "Brings together everything learned in Phases 1 and 2 through lab exercises, projects and a capstone. Each piece of work is added to the student's portfolio.",
      "labs": [
        {
          "module": "Networking Fundamentals",
          "items": [
            "Build a small network in Packet Tracer",
            "Capture and read traffic in Wireshark",
            "Identify suspicious traffic in a sample PCAP file"
          ]
        },
        {
          "module": "Linux and Windows for Security",
          "items": [
            "Set up Kali and Ubuntu virtual machines",
            "Build a small Active Directory lab",
            "Find failed-login events in Windows logs"
          ]
        },
        {
          "module": "Security Fundamentals and Cryptography",
          "items": [
            "Encode, decode and hash data with CyberChef",
            "Map a known attack to MITRE ATT&CK techniques"
          ]
        },
        {
          "module": "Ethical Hacking Essentials",
          "items": [
            "Scan a lab network with Nmap",
            "Exploit a deliberately vulnerable machine with Metasploit",
            "Run a password attack in the lab with Hydra"
          ]
        },
        {
          "module": "Web Application Security",
          "items": [
            "Intercept and change requests with Burp Suite Community",
            "Find and document flaws in DVWA and OWASP Juice Shop"
          ]
        },
        {
          "module": "Vulnerability Assessment and Reporting",
          "items": [
            "Scan lab machines with Nessus Essentials or OpenVAS",
            "Write a vulnerability assessment report"
          ]
        },
        {
          "module": "SOC Operations and SIEM (Core Module)",
          "items": [
            "Write Splunk searches (SPL) for common attacks",
            "Set up Wazuh and monitor an endpoint",
            "Triage a queue of practice alerts",
            "Investigate a phishing email and write the report"
          ]
        },
        {
          "module": "Incident Response and Forensics Basics",
          "items": [
            "Extract IOCs from a sample incident",
            "Examine a disk image with Autopsy"
          ]
        },
        {
          "module": "Cloud Security Basics",
          "items": [
            "Review cloud activity logs on a free-tier account",
            "Find a misconfigured storage permission"
          ]
        },
        {
          "module": "GRC and India Compliance",
          "items": [
            "Draft a breach-response checklist with reporting timelines"
          ]
        },
        {
          "module": "Python and AI for Security",
          "items": [
            "Write a script that parses logs and flags failed logins"
          ]
        }
      ],
      "projects": [
        {
          "name": "Traffic analysis report",
          "what": "Analyse a capture file and report suspicious activity"
        },
        {
          "name": "Web vulnerability report",
          "what": "Find, rate and document flaws in a test web application"
        },
        {
          "name": "SIEM detection pack",
          "what": "A set of Splunk searches and a dashboard for common attacks, on GitHub"
        },
        {
          "name": "Phishing and incident reports",
          "what": "Three written investigations from practice alerts"
        }
      ],
      "capstone": {
        "intro": "In teams, students investigate a simulated attack on a lab company from first alert to final report.",
        "topics": [
          "Detect and investigate a brute-force attack followed by suspicious activity",
          "Investigate a phishing campaign that led to a malware infection",
          "Assess and report the vulnerabilities of a test web application, then build detections for them"
        ],
        "submit": "SOC incident report, vulnerability assessment report and a short presentation"
      },
      "interviewIntro": "Prepares students to face interviews for SOC and security analyst roles.",
      "interviewAreas": [
        "Networking",
        "Operating systems and logs",
        "Security concepts and attacks",
        "SOC and SIEM",
        "Scenario questions",
        "Vulnerability management and compliance"
      ],
      "mockInterviews": [
        "Technical mock interviews based on SOC and security analyst roles",
        "Scenario-based rounds: investigating an alert out loud",
        "Explaining your capstone project and portfolio to an interviewer",
        "Feedback after each mock interview"
      ]
    },
    "py": {
      "phases": [
        {
          "title": "Basics",
          "weeks": "Weeks 1–5",
          "intro": "Builds strong programming foundations: writing Python, using Git, understanding how the web works and working with databases.",
          "modules": [
            {
              "title": "Python Programming Fundamentals",
              "topics": [
                "Setting up Python and VS Code",
                "Variables, data types and operators",
                "Conditions and loops",
                "Functions",
                "Strings, lists, tuples, sets and dictionaries",
                "Reading error messages and debugging"
              ]
            },
            {
              "title": "Git, GitHub and Developer Tools",
              "topics": [
                "Version control concepts",
                "Git commands: commit, branch, merge",
                "GitHub repositories and pull requests",
                "Linux command-line basics"
              ]
            },
            {
              "title": "Web Basics for Developers",
              "topics": [
                "HTML and CSS essentials",
                "JavaScript basics",
                "How HTTP and REST work",
                "JSON and API concepts"
              ]
            },
            {
              "title": "Databases and SQL",
              "topics": [
                "Relational databases and table design",
                "SQL: create, read, update, delete",
                "Joins, grouping and subqueries",
                "Connecting Python to MySQL or PostgreSQL",
                "ORM basics with SQLAlchemy"
              ]
            }
          ]
        },
        {
          "title": "Advanced",
          "weeks": "Weeks 6–12",
          "intro": "Moves from foundations to building real applications: object-oriented design, web apps, APIs, AI features and deployment.",
          "modules": [
            {
              "title": "Advanced Python and OOP",
              "topics": [
                "Classes, objects, inheritance and polymorphism",
                "Modules, packages and virtual environments",
                "Exception handling",
                "Working with files, CSV and JSON",
                "Introduction to testing with pytest"
              ]
            },
            {
              "title": "Web Development with Django",
              "topics": [
                "Django project structure (models, views, templates)",
                "Admin panel",
                "Forms and validation",
                "User login and permissions",
                "Connecting to a database"
              ]
            },
            {
              "title": "REST APIs with FastAPI",
              "topics": [
                "Designing REST endpoints",
                "Request and response models with Pydantic",
                "Authentication with JWT",
                "API documentation with Swagger",
                "Testing APIs with Postman"
              ]
            },
            {
              "title": "AI Integration with LLMs",
              "topics": [
                "How large language models work, in plain terms",
                "Prompt writing for developers",
                "Calling LLM APIs from Python",
                "Getting structured (JSON) answers from a model",
                "Embeddings and vector search basics",
                "Retrieval-augmented generation (RAG)",
                "API key security, cost control and responsible AI"
              ]
            },
            {
              "title": "Deployment Basics",
              "topics": [
                "Environment variables and configuration",
                "Docker basics",
                "Deploying an app to a cloud platform"
              ]
            }
          ]
        }
      ],
      "practicalIntro": "Brings together everything learned in Phases 1 and 2 through lab exercises, projects and a capstone. Each piece of work is added to the student's portfolio.",
      "labs": [
        {
          "module": "Python Programming Fundamentals",
          "items": [
            "Daily coding exercises",
            "Build a command-line expense tracker"
          ]
        },
        {
          "module": "Git, GitHub and Developer Tools",
          "items": [
            "Publish your projects to GitHub",
            "Practise a team workflow with branches"
          ]
        },
        {
          "module": "Web Basics for Developers",
          "items": [
            "Build a simple responsive web page",
            "Call a public API from the browser"
          ]
        },
        {
          "module": "Databases and SQL",
          "items": [
            "Design a database for a small shop",
            "Write queries for real business questions"
          ]
        },
        {
          "module": "Advanced Python and OOP",
          "items": [
            "Build a library management system using classes",
            "Write unit tests for your code"
          ]
        },
        {
          "module": "Web Development with Django",
          "items": [
            "Build a blog or job-board application with user login"
          ]
        },
        {
          "module": "REST APIs with FastAPI",
          "items": [
            "Build a task-manager API with login",
            "Test every endpoint in Postman"
          ]
        },
        {
          "module": "AI Integration with LLMs",
          "items": [
            "Add an AI text summariser to your Django app",
            "Build a chatbot that answers questions from PDF documents"
          ]
        },
        {
          "module": "Deployment Basics",
          "items": [
            "Containerise and deploy one of your projects"
          ]
        }
      ],
      "projects": [
        {
          "name": "Expense tracker",
          "what": "Command-line app using core Python"
        },
        {
          "name": "Library management system",
          "what": "Object-oriented app with file storage and tests"
        },
        {
          "name": "Job-board web app",
          "what": "Django application with login and a database"
        },
        {
          "name": "Task-manager API",
          "what": "FastAPI service with authentication and documentation"
        },
        {
          "name": "Document Q&A chatbot",
          "what": "AI assistant that answers questions from uploaded documents"
        }
      ],
      "capstone": {
        "intro": "In teams, students build and deploy a complete web application with at least one AI feature.",
        "topics": [
          "AI resume screener that matches resumes to job descriptions",
          "Customer support assistant that answers from a company FAQ",
          "Expense manager that sorts transactions into categories using AI"
        ],
        "submit": "Deployed application, GitHub repository with documentation, and a demo presentation"
      },
      "interviewIntro": "Prepares students to face interviews for Python developer and junior backend or AI application roles.",
      "interviewAreas": [
        "Core Python",
        "Object-oriented programming",
        "Databases and SQL",
        "Web and APIs",
        "AI integration",
        "Coding round practice"
      ],
      "mockInterviews": [
        "Technical mock interviews based on Python developer roles",
        "Live coding rounds with common fresher problems",
        "Explaining your capstone project, code and design choices",
        "Feedback after each mock interview"
      ]
    },
    "hr": {
      "phases": [
        {
          "title": "Basics",
          "weeks": "Weeks 1–5",
          "intro": "Builds the foundation of HR and recruitment: how HR works, how to hire from start to finish, and how to onboard new employees.",
          "modules": [
            {
              "title": "HR Fundamentals",
              "topics": [
                "Role of HR in an organisation",
                "HR functions and career paths",
                "Organisation structures",
                "Employee lifecycle"
              ]
            },
            {
              "title": "Talent Acquisition: End to End",
              "topics": [
                "Manpower planning and hiring requests",
                "Writing job descriptions",
                "Sourcing channels: job portals, LinkedIn, referrals, campus hiring",
                "Boolean search",
                "Resume screening and phone screening",
                "Interview types and scheduling",
                "Salary discussion, offers and negotiation",
                "Background verification",
                "IT recruitment: understanding tech roles and skills"
              ]
            },
            {
              "title": "Recruitment Tools and Trackers",
              "topics": [
                "Applicant tracking systems (ATS)",
                "Job portal operations",
                "Excel recruitment trackers",
                "Recruitment measures: time to hire, offer acceptance rate"
              ]
            },
            {
              "title": "Onboarding and Induction",
              "topics": [
                "Pre-joining formalities",
                "Joining documentation",
                "Induction programmes",
                "Probation and confirmation"
              ]
            }
          ]
        },
        {
          "title": "Advanced",
          "weeks": "Weeks 6–12",
          "intro": "Moves from hiring to wider HR work: payroll, labour law compliance, performance, HR documents and modern HR tools.",
          "modules": [
            {
              "title": "HR Operations and Payroll Basics",
              "topics": [
                "Attendance and leave management",
                "Salary structure: CTC, gross and net pay",
                "PF, ESI, professional tax and TDS basics",
                "Full and final settlement",
                "Exit process"
              ]
            },
            {
              "title": "Labour Laws and Compliance",
              "topics": [
                "The four Labour Codes (in force from 21 November 2025): Wages, Industrial Relations, Social Security, and Occupational Safety",
                "POSH Act and internal committee",
                "Maternity benefit and gratuity",
                "Maharashtra Shops and Establishments basics",
                "Employee records and registers"
              ]
            },
            {
              "title": "Performance and Employee Engagement",
              "topics": [
                "Goal setting and appraisals",
                "Feedback conversations",
                "Engagement activities",
                "Grievance handling"
              ]
            },
            {
              "title": "HR Documentation and Communication",
              "topics": [
                "Offer, appointment and experience letters",
                "HR policies and the employee handbook",
                "Professional emails and calls"
              ]
            },
            {
              "title": "HRMS and AI in HR",
              "topics": [
                "HRMS tools overview (demos of common platforms)",
                "Using AI to draft JDs and screen resumes",
                "Bias, privacy and fair use of AI in hiring"
              ]
            }
          ]
        }
      ],
      "practicalIntro": "Brings together everything learned in Phases 1 and 2 through lab exercises, projects and a capstone. Each piece of work is added to the student's portfolio.",
      "labs": [
        {
          "module": "HR Fundamentals",
          "items": [
            "Map the HR functions of a sample company"
          ]
        },
        {
          "module": "Talent Acquisition: End to End",
          "items": [
            "Write job descriptions for three roles",
            "Source candidates with Boolean search",
            "Role-play screening calls and salary discussions"
          ]
        },
        {
          "module": "Recruitment Tools and Trackers",
          "items": [
            "Manage a hiring pipeline in a free ATS",
            "Build a recruitment tracker in Excel"
          ]
        },
        {
          "module": "Onboarding and Induction",
          "items": [
            "Create an onboarding checklist and induction plan"
          ]
        },
        {
          "module": "HR Operations and Payroll Basics",
          "items": [
            "Calculate a sample payslip",
            "Process a mock full and final settlement"
          ]
        },
        {
          "module": "Labour Laws and Compliance",
          "items": [
            "Prepare a compliance checklist for a small company"
          ]
        },
        {
          "module": "Performance and Employee Engagement",
          "items": [
            "Plan an employee engagement calendar"
          ]
        },
        {
          "module": "HR Documentation and Communication",
          "items": [
            "Draft a set of standard HR letters"
          ]
        },
        {
          "module": "HRMS and AI in HR",
          "items": [
            "Use an AI tool to draft a JD and review it for bias"
          ]
        }
      ],
      "projects": [
        {
          "name": "Job description pack",
          "what": "JDs and sourcing strategy for three roles"
        },
        {
          "name": "Sourcing sprint",
          "what": "Shortlist of candidates for a live-style requirement"
        },
        {
          "name": "Payroll exercise",
          "what": "Payslips and a full and final settlement"
        },
        {
          "name": "Compliance checklist",
          "what": "Labour law checklist for a sample company"
        }
      ],
      "capstone": {
        "intro": "Students run a mock hiring drive for a company, from hiring request to joining.",
        "topics": [
          "Hire 5 freshers for an IT services company",
          "Hire sales executives for a retail chain",
          "Set up hiring and onboarding for a new startup"
        ],
        "submit": "JDs, sourcing report, interview plan, tracker, offer letters, onboarding plan and a final presentation"
      },
      "interviewIntro": "Prepares students to face interviews for recruiter, talent acquisition and HR executive roles.",
      "interviewAreas": [
        "HR basics",
        "Recruitment",
        "Recruitment tools and measures",
        "Payroll basics",
        "Labour laws and compliance",
        "Scenario questions"
      ],
      "mockInterviews": [
        "Mock interviews based on recruiter and HR executive roles",
        "Role-play rounds: screening calls and salary discussions",
        "Presenting your capstone hiring drive",
        "Feedback after each mock interview"
      ]
    }
  }
};
