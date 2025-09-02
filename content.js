/*
  Edit this single file to update your portfolio content.
  No HTML changes needed. All sections render from this data.
*/

const siteData = {
  profile: {
    name: 'Khushbu Singh',
    headline: 'Data Analyst • Business Intelligence • SQL • Power BI • Python',
    summary:
      "Data analyst with hands-on experience across SQL, Python, Power BI, and modern BI stacks. Built dashboards, automated reporting, and transformed large datasets to drive faster decision-making.",
    photo: 'assets/profile.jpg',
    location: 'San Jose, CA',
    email: 'k_singh21@u.pacific.edu',
    linkedin: 'https://www.linkedin.com/in/khushbu-sanjeev-singh/',
    github: 'https://github.com/your-github', // update to your GitHub URL
    phone: '+1 408 393 8628',
    resumeUrl: 'assets/resume_ks.pdf',
    highlights: [
      { label: 'Dashboards', value: '10+' },
      { label: 'Datasets', value: '50K+ rows' },
      { label: 'Savings', value: '$10K+' },
      { label: 'Accuracy', value: '+30%' },
    ],
    // Set your Formspree endpoint to enable contact form submissions
    formspreeEndpoint: 'https://formspree.io/f/xxxxxx',
  },

  skills: {
    technical: [
      'SQL', 'Python', 'R', 'Power BI', 'Tableau', 'Google BigQuery', 'Airflow', 'SAS-JMP', 'Grafana', 'Looker',
      'Advanced Excel', 'Oracle', 'Jira', 'VS Code', 'Git', 'Slack', 'Microsoft Office Suite', 'Monday.com',
      'GCP', 'AWS', 'Linux', 'Bash Scripting', 'Salesforce', 'Databricks', 'SaaS', 'Apache', 'DAX', 'Power Query'
    ],
    analytical: [
      'Data Mining', 'Data Science', 'Pandas', 'Data Cleaning', 'Dashboarding', 'A/B Testing', 'Data Modeling', 'ETL',
      'Business Strategy', 'Financial Markets', 'Market Analysis', 'Product Analysis', 'Business Intelligence', 'Sales',
      'Machine Learning', 'Statistics', 'KPI Design', 'Forecasting'
    ],
    soft: [
      'Problem-Solving', 'Stakeholder Communication', 'Requirements Translation', 'Attention to Detail',
      'Collaborative Workflow', 'Presentation Skills', 'Organization Skills'
    ],
  },

  experience: [
    {
      title: 'Budget Analyst (Remote)',
      company: 'Rebecca Everlene Trust Company',
      location: 'Chicago, IL',
      startDate: 'Feb 2025',
      endDate: 'Present',
      achievements: [
        'Analyzed $250K+ non-personnel budget data using Google Sheets, Power BI, and Tableau; improved forecasting accuracy by 30% and identified $10K in savings.',
        'Managed 20+ tasks weekly on Monday.com and coordinated with 5+ team members via Slack, boosting delivery efficiency by 10%.',
        'Co-developed onboarding materials reducing new hire ramp-up time by 25%.',
      ],
    },
    {
      title: 'Business Intelligence (Remote)',
      company: 'AAK-TeleScience',
      location: 'Davis, CA',
      startDate: 'May 2024',
      endDate: 'Aug 2024',
      achievements: [
        'Extracted and transformed 50K+ rows using PostgreSQL and Excel; improved data quality and enabled timely insights for weekly executive reports, cutting turnaround time by 40%.',
        'Built 10+ Power BI reports enabling data-driven decisions across 3 business units and improved project turnaround time by 15%.',
      ],
    },
    {
      title: 'Data Analyst Intern (Remote, Part-time)',
      company: 'Spare-Provider',
      location: 'Haryana, IN',
      startDate: 'Apr 2024',
      endDate: 'Jun 2024',
      achievements: [
        'Automated data collection from 100+ web pages using Python and Instant Data Scraper; cleaned data in Google Sheets to reduce manual errors by 80%.',
        'Developed Power BI dashboards to present financial and operational metrics, enhancing decision-making by 13%.',
      ],
    },
    {
      title: 'Data Analyst Intern (Remote)',
      company: 'Brickfield',
      location: 'Ireland',
      startDate: 'Mar 2024',
      endDate: 'Apr 2024',
      achievements: [
        'Converted large-scale JSON (~10K+ records) into structured Excel via Python, reducing processing time by 22%.',
        'Identified UX trends leading to a 12% improvement in feature engagement.',
      ],
    },
    {
      title: 'Assistant Professor',
      company: 'Pune University',
      location: 'Pune, IN',
      startDate: 'Sep 2021',
      endDate: 'May 2022',
      achievements: [
        'Delivered coursework in Business Finance, Accounting, HR, Organizational Behavior, and Business Communication to 200+ students.',
        'Mentored 10+ analytics capstone projects focused on real-world business problems.',
      ],
    },
  ],

  projects: [
    {
      title: 'Comprehensive Analysis of Diamond Pricing and 4Cs',
      description:
        'Analyzed diamond pricing with heat maps and regression in MS Excel, finding lab-made diamonds ~20% cheaper.',
      technologies: ['Excel', 'Regression', 'Data Visualization'],
      github: '#',
      demo: 'assets/diamond.pdf',
      image: 'assets/diamond_preview.png',
      pdfPreview: '',
    },
    {
      title: 'Analytics Dashboard: Shopping Trends Projection',
      description:
        'Developed a Grafana dashboard with SQL queries on BigQuery to track real-time market trends; supported 5+ strategy reports, leading to 20% faster decision-making.',
      technologies: ['Grafana', 'BigQuery', 'SQL'],
      github: '#',
      demo: 'assets/shopping_trends.pdf',
      image: 'assets/shopping_trends_preview.png',
      pdfPreview: '',
    },
  ],

  education: [
    {
      degree: 'Master of Science, Business Analytics',
      institution: 'University of the Pacific',
      location: 'Stockton, CA',
      startDate: 'Aug 2023',
      endDate: 'Dec 2024',
      gpa: '3.95',
      coursework: [
        'Data Analytics', 'Programming Languages', 'Data Visualization', 'Data Manipulation & Analysis',
        'Database Management', 'Tools & Environments', 'Specialized Topics in Business Analytics'
      ],
    },
    {
      degree: "Master's in Commerce, Business Administration",
      institution: 'Pune University',
      location: 'Pune, IN',
      startDate: 'Jul 2016',
      endDate: 'Jun 2018',
      gpa: '8.19',
      coursework: [
        'Financial Analysis and Control', 'Management Accounting', 'Business Finance', 'Capital and Financial Services'
      ],
    },
  ],

  certifications: [
    { name: 'Accenture Data Analysis and Visualization Job Simulation', issuer: 'Forage', date: 'Jan 2024', url: 'assets/da_accenture.pdf', image: 'assets/da_accenture_preview.png' },
    { name: 'UGC-NET (All India) — Qualified (3x) for Assistant Professor in Business and Finance', issuer: 'UGC', date: '', url: '' },
  ],
};


