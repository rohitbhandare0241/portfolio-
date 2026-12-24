// ============================================================================
// SINGLE SOURCE OF TRUTH — Edit your links, email, Formspree ID, and content
// here without touching any UI component.
// ============================================================================

export const PROFILE = {
  name: 'Rohit Bhandare',
  firstName: 'Rohit',
  lastName: 'Bhandare',
  role: 'Data Analyst',
  secondaryRole: 'Aspiring Data Scientist',
  tagline:
    'Turning raw operational and business data into clear, decision-ready insights using Python, SQL, Power BI, and Excel.',
  location: 'Sangli, Maharashtra, India',
  workLocationNote: 'Sangli & Pune, Maharashtra, India',
  email: 'rohitbhandare4321@gmail.com',
  phone: '+91 9156889827',
  resumeUrl: '/assets/resume/Rohit_Bhandare_Resume.pdf',
  profileImage: '/assets/images/rohit-profile.jpg',
  github: 'https://github.com/rohitbhandare0241',
  linkedin: 'https://www.linkedin.com/in/rohit-bhandare/',
  availability: 'Open to Data Analyst, BI & Entry-Level Data Science Roles',
  languages: ['Marathi', 'Hindi', 'English'],
  // Optional: Paste your Formspree form endpoint here (e.g., "https://formspree.io/f/xxxxxxx")
  // When empty, the contact form cleanly prepares a pre-filled mailto message and shows setup info.
  formspreeEndpoint: '',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT = {
  paragraphs: [
    'I am an aspiring Data Analyst with a background in Information Technology and practical training in data analysis and data science. I enjoy transforming raw data into meaningful insights through data cleaning, exploratory data analysis, visualization, and statistical techniques.',
    'I have hands-on experience with Python, SQL, Power BI, and Excel. I am continuously improving my analytical and technical skills by working on real-world projects and exploring machine learning concepts.',
    'My goal is to build a career in Data Analytics and Data Science, where I can solve business problems using data-driven insights.',
  ],
  highlights: [
    { label: 'Core Stack', value: 'SQL · Python · Power BI · Excel' },
    { label: 'Target Roles', value: 'Data Analyst · BI Analyst · Jr. Data Scientist' },
    { label: 'Location', value: 'Sangli / Pune, India' },
    { label: 'Education', value: 'B.Sc. IT (2026)' },
  ],
  approach: [
    {
      step: '01',
      title: 'Frame the Question',
      description:
        'Start with the business decision, target KPIs, and data grain before writing a single query or chart.',
    },
    {
      step: '02',
      title: 'Clean & Model',
      description:
        'Resolve missing values, duplicates, date formats, and schema joins to establish a reliable single source of truth.',
    },
    {
      step: '03',
      title: 'Analyze & Visualize',
      description:
        'Use SQL analytics, Python EDA, and interactive Power BI dashboards to surface patterns, outliers, and drivers.',
    },
    {
      step: '04',
      title: 'Communicate Actions',
      description:
        'Translate findings into concise recommendations and honest caveats — including flagging data gaps when they exist.',
    },
  ],
};

export const EXPERIENCE = [
  {
    type: 'Experience',
    role: 'Data Analyst',
    organization: 'Greateway Software Pvt. Ltd.',
    period: 'Jun 2026 – Nov 2026',
    location: 'Pune, India',
    summary: 'Supported Sales and Operations teams with SQL validation, MIS reconciliation, and Power BI reporting.',
    bullets: [
      'Analyzed 50K+ sales records using SQL to detect and correct duplicate and inconsistent entries, reconciling database tables and Excel files into clean MIS reports.',
      'Identified 3 slow-moving product categories across 50K+ sales records to help the Sales team refine stock management decisions.',
      'Built a dynamic Power BI dashboard using DAX measures for sales revenue and region-specific KPIs, serving as the Sales team’s primary performance view.',
      'Leveraged LLMs to categorize 5,000+ customer comments, surfacing recurring late-delivery and sizing issues for Operations.',
    ],
    tags: ['SQL', 'Power BI', 'DAX', 'Excel', 'MIS Reporting'],
  },
  {
    type: 'Training',
    role: 'Data Analysis & Data Science Training',
    organization: 'Fusion Institute',
    period: 'Practical Training Program',
    location: 'Pune, India',
    summary:
      'Structured, hands-on training covering end-to-end analytics workflows from data cleaning and relational databases to BI dashboards and machine learning fundamentals.',
    bullets: [
      'Practiced Python data analysis with Pandas, NumPy, Matplotlib, and Seaborn on exploratory analysis tasks.',
      'Strengthened relational SQL querying in MySQL including joins, CTEs, subqueries, views, and window functions.',
      'Applied statistical reasoning, dashboard design in Power BI, and foundational supervised/unsupervised ML concepts.',
    ],
    tags: ['Python', 'MySQL', 'Power BI', 'Statistics', 'ML Fundamentals'],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming & Data Analysis',
    icon: 'Code2',
    accent: 'blue',
    description: 'Core scripting and tabular analysis libraries for cleaning, transforming, and visualizing datasets.',
    skills: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  },
  {
    id: 'database',
    title: 'Database & SQL',
    icon: 'Database',
    accent: 'violet',
    description: 'Relational querying, data validation, and analytical modeling inside MySQL.',
    skills: ['SQL', 'MySQL', 'DBMS', 'Joins', 'Subqueries', 'CTEs', 'Window Functions', 'Views', 'Star Schema'],
  },
  {
    id: 'bi',
    title: 'BI & Visualization',
    icon: 'BarChart3',
    accent: 'sky',
    description: 'Interactive dashboards, KPI tracking, and structured reporting workflows for business teams.',
    skills: ['Power BI', 'DAX', 'Power Query', 'Microsoft Excel', 'Pivot Tables', 'XLOOKUP / VLOOKUP', 'Data Visualization', 'Dashboard Development'],
  },
  {
    id: 'datascience',
    title: 'Data Science & Statistics',
    icon: 'BrainCircuit',
    accent: 'indigo',
    description: 'Foundational statistical techniques and entry-level modeling workflows for structured data.',
    skills: [
      'Data Cleaning',
      'Exploratory Data Analysis (EDA)',
      'Data Preprocessing',
      'Descriptive Statistics',
      'Hypothesis Testing',
      'ML Fundamentals',
      'Linear Regression',
      'Classification',
      'Data Interpretation',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    icon: 'Wrench',
    accent: 'slate',
    description: 'Everyday environment for notebooks, version control, and reproducible analysis.',
    skills: ['Jupyter Notebook', 'VS Code', 'Git', 'GitHub'],
  },
];

export const PROJECT_FILTERS = ['All', 'SQL & MySQL', 'Power BI', 'Python & ML', 'Operations'];

export const PROJECTS = [
  {
    id: 'bank-transaction',
    title: 'NorthStar Bank Transaction Analytics & Risk Compliance',
    shortDescription:
      'End-to-end MySQL and Power BI analysis of 12,207 banking transactions to uncover channel trends, transaction failure risks, and pending-KYC compliance exposure.',
    category: ['SQL & MySQL', 'Power BI'],
    featured: true,
    statusLabel: 'Verified Project',
    visualType: 'image',
    image: '/assets/images/bank-transaction.png',
    imageAlt: 'Bank Transaction Analytics and Risk Compliance Power BI Dashboard by Rohit Bhandare',
    githubUrl: 'https://github.com/rohitbhandare0241/bank-transactions-SQL-analysis',
    liveUrl: '',
    tools: ['SQL', 'MySQL', 'Power BI', 'DAX', 'Data Analysis'],
    metrics: [
      { label: 'Transactions', value: '12,207' },
      { label: 'Success Rate', value: '94.36%' },
      { label: 'AML Flagged', value: '634' },
    ],
    problemStatement:
      'Banking teams need clear visibility into transaction volume, payment channel reliability, high-value activity, and KYC compliance gaps across accounts and branches.',
    approach: [
      'Designed and executed MySQL analytical queries using filtering, aggregations, and joins across 12,207 transactions, 1,500 accounts, and 20 branches.',
      'Evaluated transaction status splits, initial deposit distribution across Savings, Current, and Salary accounts, and channel-level failure rates.',
      'Segmented customers (Retail, Premium, Corporate), flagged high-value transactions for AML review, and built an interactive Power BI dashboard with merchant and state slicers.',
    ],
    keyFindings: [
      '109 of 111 Pending-KYC accounts were still actively transacting — prioritized for immediate compliance follow-up.',
      'UPI emerged as the top channel (30.5% of transactions; 91.35M in volume), while Cheque Deposit showed the highest failure rate (5.18%).',
      '634 high-value transactions were flagged for AML review across an overall volume of 299M (₹28+ Cr) and 94.36% transaction success rate.',
    ],
  },
  {
    id: 'superstore-sales',
    title: 'Sales & Business Performance Dashboard (Superstore)',
    shortDescription:
      'Interactive Power BI report transforming 9,994 retail order lines into a star schema model with 30+ DAX measures tracking revenue, profit margins, and regional performance.',
    category: ['Power BI'],
    featured: true,
    statusLabel: 'Verified Project',
    visualType: 'image',
    image: '/assets/images/superstore-sales.png',
    imageAlt: 'Superstore Sales Performance Power BI Dashboard by Rohit Bhandare',
    githubUrl: '',
    liveUrl: '',
    tools: ['Power BI', 'DAX', 'Power Query', 'Microsoft Excel'],
    metrics: [
      { label: 'Total Sales', value: '$2.30M' },
      { label: 'Total Profit', value: '$286.4K' },
      { label: 'Profit Margin', value: '12.5%' },
    ],
    problemStatement:
      'Retail management needed a unified view of 4 years of sales data (2014–2017) across categories, customer segments, and US regions to see whether revenue growth was translating into healthy profit.',
    approach: [
      'Cleaned raw CSV data (9,994 rows, 21 columns) in Power Query: fixed en-US date parsing, zero-padded 5-digit postal codes, resolved 32 Product IDs with multiple names, and built a composite Geo Key.',
      'Modeled a Star Schema separating Fact_Sales from Dim_Customer, Dim_Product, Dim_Geography, and Dim_ShipMode.',
      'Created DAX measures for Total Sales, Total Profit, Profit Margin %, Total Orders, Total Customers, and Avg Order Value with Year, Region, and Segment slicers.',
    ],
    keyFindings: [
      'Sales grew steadily every year from 2015 through 2017, reaching $2.30M total revenue across ~5,009 orders and 793 customers.',
      'Despite consistent sales growth, overall profit margin stayed modest at 12.5% ($286.40K profit, $458.61 average order value).',
      'Technology led total category revenue ahead of Furniture and Office Supplies, while state-level mapping highlighted uneven regional margins.',
    ],
  },
  {
    id: 'manufacturing-downtime',
    title: 'Manufacturing Downtime & Production Analytics',
    shortDescription:
      'Relational MySQL 8.x schema and 20+ analytical SQL queries linking shift-level production logs with machine downtime events across 10 machines and 3 production lines.',
    category: ['SQL & MySQL', 'Operations'],
    featured: true,
    statusLabel: 'Verified Project',
    visualType: 'manufacturing-chart',
    image: '',
    imageAlt: 'Manufacturing Downtime Hours by Machine chart from verified Manufacturing Insights Report',
    githubUrl: '',
    liveUrl: '',
    tools: ['MySQL 8.x', 'SQL', 'CTEs', 'Window Functions', 'Views'],
    metrics: [
      { label: 'Avg Availability', value: '90.5%' },
      { label: 'Avg Quality', value: '97.2%' },
      { label: 'Open Downtime', value: '38%' },
    ],
    problemStatement:
      'Production output (1,390 shift records) and maintenance downtime logs (964 events) lived in separate spreadsheets, making it difficult to calculate machine efficiency, link root causes to lost output, or track unresolved maintenance backlogs.',
    approach: [
      'Designed a MySQL schema with composite indexing on (machine_id, production_date, shift) and documented data gaps (15 missing rejected_units, 20 missing operator_name, and missing Ideal Cycle Time for full OEE Performance).',
      'Wrote 21+ analytical queries using INNER/LEFT JOINs, correlated subqueries, CTEs, RANK(), running SUM() OVER, LAG(), and created the vw_daily_machine_kpi reporting view.',
      'Summarized KPIs and root-cause patterns into an executive Manufacturing Insights Report (June–August 2025).',
    ],
    keyFindings: [
      '38% of total downtime minutes (13,588 of 35,088 min; 364 of 964 events) remained Pending or In Progress — a larger improvement lever than any single machine.',
      'Injection Molder 01 (M003) recorded the highest downtime (70.2 hrs) and lowest output-vs-plan ratio (87.15%), while M002 and M001 carried the most unresolved critical minutes (1,009 and 785 min).',
      'Top 3 drivers (Calibration, Operator Unavailability, PLC/Software Error) accounted for 34% of minutes; PLC/Software Errors drove 61% of Critical-severity minutes (2,355 of 3,863).',
      'Monthly downtime rose +5.9% from June (11,354 min) to August (12,022 min) while produced units dipped from July to August.',
    ],
  },
  {
    id: 'customer-analytics-ml',
    title: 'Customer Analytics & Machine Learning',
    shortDescription:
      'Exploratory behavioral analysis and foundational ML workflow on a 50,000-record customer dataset covering preprocessing, outlier checks, churn risk, and CLV exploration.',
    category: ['Python & ML'],
    featured: false,
    statusLabel: 'In Portfolio Queue',
    visualType: 'placeholder',
    placeholderTitle: 'Python Notebook & EDA Visuals',
    placeholderSubtitle: 'Screenshot placeholder — drop notebook or chart image in /public/assets/images/ to display.',
    placeholderIcon: 'LineChart',
    githubUrl: '',
    liveUrl: '',
    tools: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Machine Learning'],
    metrics: [
      { label: 'Dataset Size', value: '50,000 rows' },
      { label: 'Focus', value: 'CLV & Churn' },
      { label: 'Status', value: 'EDA / ML Study' },
    ],
    problemStatement:
      'Understand customer purchasing patterns, identify signs of churn risk, and explore customer lifetime value (CLV) drivers from a large, raw customer dataset requiring structured preprocessing.',
    approach: [
      'Performed data cleaning and preprocessing in Python using Pandas and NumPy, including missing-value treatment and outlier detection.',
      'Conducted exploratory data analysis (EDA) with Matplotlib and Seaborn to examine behavioral segments and purchasing distributions.',
      'Explored foundational machine learning concepts for churn risk classification and customer segmentation.',
    ],
    keyFindings: [
      'No unverified metrics or model accuracy scores are published here — final validated notebook findings and screenshots will be linked once the repository is finalized.',
    ],
  },
  {
    id: 'deloitte-daikibo',
    title: 'Deloitte Daikibo Telemetry Analysis',
    shortDescription:
      'Industrial telemetry data exploration completed as part of the Deloitte Data Analytics Job Simulation (Forage), investigating machine downtime patterns and operational performance.',
    category: ['Operations'],
    featured: false,
    statusLabel: 'Job Simulation',
    visualType: 'placeholder',
    placeholderTitle: 'Industrial Telemetry Dashboard',
    placeholderSubtitle: 'Screenshot placeholder — add final dashboard export to display the telemetry view.',
    placeholderIcon: 'Activity',
    githubUrl: '',
    liveUrl: '',
    tools: ['Data Analysis', 'Forensic Technology', 'Downtime Analysis', 'Operational Insights'],
    metrics: [
      { label: 'Program', value: 'Deloitte Forage' },
      { label: 'Completed', value: 'Oct 2026' },
      { label: 'Domain', value: 'Telemetry' },
    ],
    problemStatement:
      'Analyze industrial machine telemetry records to pinpoint where operational downtime concentrates across factories and device types, supporting clearer maintenance prioritization.',
    approach: [
      'Examined raw telemetry logs to structure operational status and downtime indicators consistently.',
      'Compared downtime occurrences across machines and operational contexts to surface recurring bottlenecks.',
      'Communicated practical observations aligned with business and forensic-analysis requirements of the simulation.',
    ],
    keyFindings: [
      'Verified completion of practical tasks in Data Analysis and Forensic Technology under the Deloitte Data Analytics Job Simulation (October 2026).',
      'Detailed visual exports and repository links can be attached as soon as the final dashboard asset is uploaded.',
    ],
  },
];

// Exact verified numbers from Manufacturing_Insights_Report.docx (June–August 2025)
export const MANUFACTURING_CHART_DATA = {
  machines: [
    { id: 'M003', name: 'Injection Molder 01', hours: 70.2, availability: 90.35, highlight: true },
    { id: 'M006', name: 'Welding Robot 01', hours: 68.4, availability: 91.08, highlight: false },
    { id: 'M002', name: 'CNC Lathe 02', hours: 64.8, availability: 90.82, highlight: true },
    { id: 'M001', name: 'CNC Lathe 01', hours: 59.4, availability: 90.83, highlight: false },
    { id: 'M007', name: 'Hydraulic Press 01', hours: 56.6, availability: 90.15, highlight: false },
    { id: 'M010', name: 'Laser Cutter 01', hours: 56.5, availability: 90.45, highlight: false },
  ],
  resolvedMinutes: 21773,
  openMinutes: 13588,
  totalMinutes: 35088,
  openShare: 38,
};

export const CERTIFICATIONS = [
  {
    id: 'cisco',
    title: 'Data Analytics Essentials',
    issuer: 'Cisco Networking Academy',
    date: '09 Jul 2026',
    image: '/assets/certificates/cisco-cert.png',
    credentialLabel: 'Certificate ID',
    credentialCode: '959df529-a159-4f72-822c-ab0aa8e1e5bb',
    verifyUrl: '', // Paste Cisco/Credly verification URL here when ready
    summary:
      'Completed foundational coursework covering the data analytics lifecycle, data preparation, analytical querying, visualization, and storytelling.',
  },
  {
    id: 'deloitte',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte (via Forage)',
    date: '29 Oct 2026',
    image: '/assets/certificates/deloitte-cert.png',
    credentialLabel: 'Enrolment Code',
    credentialCode: '6ae32eba78cb222c2c030d33',
    secondaryCodeLabel: 'User Verification Code',
    secondaryCode: '6ae31c5578cb222c2cffe0b7',
    verifyUrl: '', // Paste Forage verification URL here when ready
    summary:
      'Completed practical job-simulation tasks in Data Analysis and Forensic Technology, translating industrial data patterns into structured business observations.',
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Science in Information Technology (B.Sc. IT)',
    institution: 'Willingdon College, Sangli — Shivaji University, Kolhapur',
    period: '2026',
    location: 'Maharashtra, India',
    highlight: true,
    details:
      'Built strong foundations in database management systems (DBMS), SQL, programming fundamentals, software concepts, and analytical problem solving.',
  },
  {
    degree: 'Higher Secondary Certificate (HSC) — Science',
    institution: 'Miraj Mahavidyalaya, Miraj',
    period: '2022',
    location: 'Sangli, Maharashtra',
    highlight: false,
    details: 'Science stream with emphasis on quantitative reasoning and analytical foundations.',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'KBPV, Mhaisal',
    period: '2020',
    location: 'Sangli, Maharashtra',
    highlight: false,
    details: 'Completed secondary education in Sangli district, Maharashtra.',
  },
];
