export const coursesData = [
  {
    id: '1',
    title: 'Advanced React & Next.js Masterclass',
    trainer: 'Dr. Sarah Jenkins',
    duration: '8 Weeks',
    modulesCount: 12,
    status: 'Published',
    level: 'Advanced',
    rating: 4.9,
    studentsCount: 1420,
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
    description: 'Master the latest React 18 features, Server Actions, routing with Next.js App Router, state management with Zustand, and performance optimization techniques. Build enterprise-scale, search-engine-optimized web applications with seamless server-side rendering.',
    syllabus: [
      { id: 'm1', title: 'React 18 Architecture & Concurrent Rendering', details: 'Deep dive into concurrent features like transitions, Suspense, and useDeferredValue.' },
      { id: 'm2', title: 'Next.js App Router & File-based Routing', details: 'Understand layout patterns, nested routes, template files, and route handlers.' },
      { id: 'm3', title: 'Server Components & Client Components', details: 'Optimize the hybrid rendering model, learning when and how to split components.' },
      { id: 'm4', title: 'Advanced State Management & Performance', details: 'Explore Zustand, Context optimization, useMemo, useCallback, and bundle analysis.' }
    ]
  },
  {
    id: '2',
    title: 'Python for Machine Learning & AI',
    trainer: 'Alex Mercer',
    duration: '10 Weeks',
    modulesCount: 15,
    status: 'Published',
    level: 'Intermediate',
    rating: 4.8,
    studentsCount: 2310,
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #10b981 100%)',
    description: 'Go from basic Python syntax to training state-of-the-art machine learning models. Learn data manipulation with Pandas, numerical computing with NumPy, data visualization, and model training using Scikit-Learn and PyTorch.',
    syllabus: [
      { id: 'm1', title: 'Scientific Computing with NumPy & Pandas', details: 'Learn multi-dimensional arrays, vectorization, indexing, and data wrangling.' },
      { id: 'm2', title: 'Supervised Learning Algorithms', details: 'Implement Linear Regression, Decision Trees, Support Vector Machines, and ensemble methods.' },
      { id: 'm3', title: 'Deep Learning Foundations with PyTorch', details: 'Build neural network layers, write custom training loops, and handle backpropagation.' },
      { id: 'm4', title: 'Model Evaluation & Fine-Tuning', details: 'Cross-validation, hyperparameter tuning with Optuna, and deploying models to production.' }
    ]
  },
  {
    id: '3',
    title: 'Modern UI/UX Design System with Figma',
    trainer: 'Elena Rostova',
    duration: '6 Weeks',
    modulesCount: 8,
    status: 'Published',
    level: 'Beginner',
    rating: 4.7,
    studentsCount: 890,
    gradient: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
    description: 'Learn to design beautiful, consistent, and user-centric user interfaces. Create professional-grade design systems in Figma using auto-layout, variables, interactive components, and master advanced prototyping workflows.',
    syllabus: [
      { id: 'm1', title: 'Figma Fundamentals & Auto-Layout 5.0', details: 'Learn responsive grid design, padding, spacing, and modern auto-layout constraints.' },
      { id: 'm2', title: 'Designing Accessible Color & Type Systems', details: 'Master WCAG contrast rules, establish typographic hierarchies, and use Google Fonts.' },
      { id: 'm3', title: 'Component Libraries & Design Tokens', details: 'Create atomic components, variants, properties, and define design variables.' },
      { id: 'm4', title: 'High-Fidelity Interactive Prototyping', details: 'Animate micro-interactions, page transitions, and build complete user-flow walkthroughs.' }
    ]
  },
  {
    id: '4',
    title: 'Full-Stack Web Development with Node.js',
    trainer: 'Marcus Thorne',
    duration: '12 Weeks',
    modulesCount: 18,
    status: 'Draft',
    level: 'Advanced',
    rating: 4.9,
    studentsCount: 0,
    gradient: 'linear-gradient(135deg, #10b981 0%, #6366f1 100%)',
    description: 'A comprehensive curriculum designed to take you from a frontend developer to a competent full-stack engineer. Build scalable backend services using Express, Fastify, PostgreSQL, MongoDB, and Redis.',
    syllabus: [
      { id: 'm1', title: 'Asynchronous JavaScript & Node Core', details: 'Master Event Loop, streams, buffers, file systems, and asynchronous patterns.' },
      { id: 'm2', title: 'RESTful API & Server Frameworks', details: 'Design, document, and build robust APIs with Express, validation, and error middleware.' },
      { id: 'm3', title: 'Relational & NoSQL Database Integration', details: 'Write schema designs, custom indexes, joins, and optimize queries with Prisma and Mongoose.' },
      { id: 'm4', title: 'Authentication, Security & Deployment', details: 'Implement JWT, OAuth2, bcrypt hashing, CORS, rate-limiting, and Docker deployment.' }
    ]
  },
  {
    id: '5',
    title: 'Cybersecurity Fundamentals & Ethical Hacking',
    trainer: 'Dmitry Vance',
    duration: '9 Weeks',
    modulesCount: 11,
    status: 'Published',
    level: 'Intermediate',
    rating: 4.8,
    studentsCount: 1540,
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    description: 'Protect systems and networks from cyber threats. Learn the methodologies of penetration testers and ethical hackers, and master security scanning tools, vulnerability assessments, and network auditing.',
    syllabus: [
      { id: 'm1', title: 'Network Protocols & Vulnerability Scanning', details: 'Understand TCP/IP, DNS, ARP, and use Nmap, Wireshark, and Nessus for auditing.' },
      { id: 'm2', title: 'System Hacking & Exploitation Techniques', details: 'Gain root shell access, run Metasploit modules, and understand buffer overflows.' },
      { id: 'm3', title: 'Web Application Pentesting (OWASP Top 10)', details: 'Find and exploit SQL Injection, Cross-Site Scripting (XSS), CSRF, and broken authentication.' },
      { id: 'm4', title: 'Defensive Security & Incident Response', details: 'Configure firewalls, set up IDS/IPS rules, perform log analysis, and harden OS.' }
    ]
  },
  {
    id: '6',
    title: 'Cloud Architecture & DevOps with AWS',
    trainer: 'Jane Zhao',
    duration: '8 Weeks',
    modulesCount: 10,
    status: 'Published',
    level: 'Advanced',
    rating: 4.9,
    studentsCount: 1120,
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    description: 'Learn to architect and deploy highly available, fault-tolerant, and secure cloud environments on Amazon Web Services. Build automated CI/CD pipelines using GitHub Actions, Terraform, and Docker.',
    syllabus: [
      { id: 'm1', title: 'AWS Core Services & Global Infrastructure', details: 'Design private clouds with VPC, subnet masks, route tables, EC2 instances, and RDS.' },
      { id: 'm2', title: 'Infrastructure as Code (IaC) with Terraform', details: 'Write modular Terraform configuration files, manage state, and plan resources.' },
      { id: 'm3', title: 'Docker Containers & Kubernetes Orchestration', details: 'Containerize microservices, write Dockerfiles, and manage clusters in AWS EKS.' },
      { id: 'm4', title: 'CI/CD Pipelines & Site Reliability', details: 'Automate build/test/deploy cycles, monitor infrastructure metrics using CloudWatch.' }
    ]
  },
  {
    id: '7',
    title: 'Product Management Strategy & Growth',
    trainer: 'Richard Hendricks',
    duration: '5 Weeks',
    modulesCount: 6,
    status: 'Draft',
    level: 'Beginner',
    rating: 4.6,
    studentsCount: 0,
    gradient: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
    description: 'Master the frameworks and leadership skills required to launch and scale digital products. Learn how to conduct user interviews, prioritize feature backlogs, define key performance indicators (KPIs), and coordinate cross-functional agile teams.',
    syllabus: [
      { id: 'm1', title: 'Product Market Fit & Customer Research', details: 'Define target personas, run discovery interviews, and map empathy frameworks.' },
      { id: 'm2', title: 'Product Strategy & Roadmap Formulation', details: 'Use RICE/Kano prioritization methods to align stakeholders and define release milestones.' },
      { id: 'm3', title: 'Agile Frameworks & Scrum Ceremonies', details: 'Write user stories, define acceptance criteria, run sprint planning, and refine backlogs.' },
      { id: 'm4', title: 'Product Analytics, Metrics & Growth Loops', details: 'Track user activation, retention rates, LTV/CAC ratios, and optimize conversion funnels.' }
    ]
  },
  {
    id: '8',
    title: 'Data Science & Visual Analytics with R',
    trainer: 'Dr. Evelyn Carter',
    duration: '8 Weeks',
    modulesCount: 10,
    status: 'Published',
    level: 'Intermediate',
    rating: 4.7,
    studentsCount: 950,
    gradient: 'linear-gradient(135deg, #14b8a6 0%, #0ea5e9 100%)',
    description: 'Harness the power of R to analyze data, create beautiful charts, and compile automated report dashboards. Learn the Tidyverse ecosystem, ggplot2 visual plotting grammar, and interactive dashboard creation with Shiny.',
    syllabus: [
      { id: 'm1', title: 'R Programming & Tidyverse Foundations', details: 'Manipulate tibble structures using dplyr (filter, mutate, summarize, select, arrange).' },
      { id: 'm2', title: 'Visual Grammar with ggplot2', details: 'Build layered plots, customize axes/themes, and plot multi-variable scatterplots.' },
      { id: 'm3', title: 'Statistical Modeling & Hypothesis Testing', details: 'Conduct ANOVA tests, linear regression modeling, and correlation analyses in R.' },
      { id: 'm4', title: 'Building Interactive Apps with Shiny', details: 'Design UI layout, reactive server components, and host web dashboards.' }
    ]
  }
];
