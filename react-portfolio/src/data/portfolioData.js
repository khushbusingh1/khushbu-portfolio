export const portfolioData = {
  profile: {
    name: 'Khushbu Singh',
    title: 'Business/Data Analyst',
    tagline: 'Bridging Business Strategy with Data-Driven Insights',
    summary: 'Business and Data Analyst with 2+ years of experience combining business acumen with technical expertise. Specialized in budget analysis, forecasting, and translating complex business requirements into analytical solutions. Expert in developing executive dashboards and delivering insights that drive $250K+ budget optimizations and 30% improvement in decision-making efficiency.',
    photo: 'assets/profile.jpg',
    location: 'San Jose, CA',
    email: 'k_singh21@u.pacific.edu',
    linkedin: 'https://www.linkedin.com/in/khushbu-sanjeev-singh/',
    github: 'https://github.com/khushbusingh1',
    resumeUrl: 'assets/resume_ks.pdf',
  },

  skills: {
    technical: [
      { name: 'SQL', level: 95, icon: '🗄️' },
      { name: 'Python', level: 90, icon: '🐍' },
      { name: 'Power BI', level: 92, icon: '📊' },
      { name: 'Tableau', level: 80, icon: '📈' },
      { name: 'BigQuery', level: 85, icon: '☁️' },
      { name: 'Excel', level: 88, icon: '📑' },
      { name: 'R', level: 75, icon: '📉' },
      { name: 'Grafana', level: 78, icon: '📋' },
    ],
    analytical: [
      'Data Mining', 'Data Science', 'Pandas', 'Data Cleaning', 
      'Dashboarding', 'A/B Testing', 'Data Modeling', 'ETL',
      'Machine Learning', 'Statistics', 'KPI Design', 'Forecasting'
    ],
    soft: [
      'Problem-Solving', 'Stakeholder Communication', 'Requirements Translation',
      'Attention to Detail', 'Collaborative Workflow', 'Presentation Skills'
    ],
  },

  experience: [
    {
      title: 'Budget Analyst',
      company: 'Rebecca Everlene Trust Company',
      companyUrl: 'https://www.rebeccaeverlene.org/',
      location: 'Chicago, IL (Remote)',
      startDate: 'Feb 2025',
      endDate: 'Present',
      achievements: [
        'Analyzed $250K+ non-personnel budget data using Google Sheets, Power BI, and Tableau',
        'Improved forecasting accuracy by 30% and identified $10K in savings',
        'Managed 20+ tasks weekly on Monday.com, boosting delivery efficiency by 10%',
        'Co-developed onboarding materials reducing new hire ramp-up time by 25%',
      ],
    },
    {
      title: 'Business Intelligence',
      company: 'AAK-TeleScience',
      companyUrl: 'https://aakscience.com/',
      location: 'Davis, CA (Remote)',
      startDate: 'May 2024',
      endDate: 'Aug 2024',
      achievements: [
        'Extracted and transformed 50K+ rows using PostgreSQL and Excel',
        'Built 10+ Power BI reports enabling data-driven decisions across 3 business units',
        'Improved project turnaround time by 15% through automated reporting',
      ],
    },
    {
      title: 'Data Analyst Intern',
      company: 'Spare-Provider',
      companyUrl: 'https://spareprovider.com/',
      location: 'Haryana, IN (Remote)',
      startDate: 'Apr 2024',
      endDate: 'Jun 2024',
      achievements: [
        'Automated data collection from 100+ web pages using Python',
        'Developed Power BI dashboards enhancing decision-making by 13%',
        'Reduced manual errors by 80% through data cleaning automation',
      ],
    },
    {
      title: 'Data Analyst Intern',
      company: 'Brickfield',
      companyUrl: 'https://brickfield.ie/',
      location: 'Ireland (Remote)',
      startDate: 'Mar 2024',
      endDate: 'Apr 2024',
      achievements: [
        'Converted large-scale JSON (~10K+ records) into structured Excel via Python',
        'Reduced processing time by 22% through optimization',
        'Identified UX trends leading to 12% improvement in feature engagement',
      ],
    },
    {
      title: 'Assistant Professor',
      company: 'Pune University',
      companyUrl: 'http://sppu.in/',
      location: 'Pune, IN',
      startDate: 'Sep 2021',
      endDate: 'May 2022',
      achievements: [
        'Delivered Coursework in Business Finance, Accounting, Organization Skill Development, Human Resource Management, Organizational Behavior, Business Communication to 200+ students',
        'Designed assignments and mentored 10+ student analytics capstone projects',
      ],
    },
  ],

  projects: [
    {
      id: 1,
      title: 'Comprehensive Analysis of Diamond Pricing',
      description: 'Analyzed diamond pricing with heat maps and regression in MS Excel, finding lab-made diamonds ~20% cheaper than natural ones.',
      technologies: ['Excel', 'Regression', 'Data Visualization', 'Statistical Analysis'],
      image: 'assets/diamon_dashboard.jpg',
      demoUrl: 'assets/diamond.pdf',
      featured: true,
    },
    {
      id: 2,
      title: 'Analytics Dashboard: Shopping Trends',
      description: 'Developed a Grafana dashboard with SQL queries on BigQuery to track real-time market trends, supporting 5+ strategy reports.',
      technologies: ['Grafana', 'BigQuery', 'SQL', 'Real-time Analytics'],
      image: 'assets/shopping_trends_dashboard.jpg',
      demoUrl: 'assets/shopping_trends.pdf',
      featured: true,
    },
    {
      id: 3,
      title: 'Decision Tree Classification in Python',
      description: 'Built and visualized a decision tree model using scikit-learn, applying data preprocessing and model evaluation techniques to classify datasets and gain insights from structured data.',
      technologies: ['Python', 'scikit-learn', 'Decision Trees', 'Data Preprocessing', 'Model Evaluation'],
      image: 'assets/265_A5_DecisionTree.jpg',
      githubUrl: 'https://github.com/khushbusingh1/MSBA-Materials-UoP/blob/main/265_assignments/A5/ClassificationInPython.ipynb',
      featured: false,
    },
    {
      id: 4,
      title: 'Unsupervised K-Means Clustering',
      description: 'Applied K-means clustering using scikit-learn to group unlabeled data, including exploration of cluster count and centroid dynamics through preprocessing, model fitting, and visualization.',
      technologies: ['Python', 'scikit-learn', 'K-means', 'Unsupervised Learning', 'Data Preprocessing', 'Visualization'],
      image: 'assets/265_A8_Kmeans.jpg',
      githubUrl: 'https://github.com/khushbusingh1/MSBA-Materials-UoP/blob/main/265_assignments/A8/A8Unsupervised_Kmeans_Clustering.ipynb',
      featured: false,
    },
    {
      id: 5,
      title: 'Principal Component Analysis (PCA)',
      description: 'Applied PCA for dimensionality reduction using scikit-learn to uncover the most important features and streamline high-dimensional data.',
      technologies: ['Python', 'scikit-learn', 'PCA', 'Dimensionality Reduction', 'Feature Engineering'],
      image: 'assets/265_A9_PCAonMNIST_Dataset.jpg',
      githubUrl: 'https://github.com/khushbusingh1/MSBA-Materials-UoP/blob/main/265_assignments/A9/A9_PCA.ipynb',
      featured: false,
    },
    {
      id: 6,
      title: 'Customer Lifetime Value (CLV) Prediction',
      description: 'Developed predictive models and advanced visualizations to estimate and analyze Customer Lifetime Value. Key findings highlighted profitable coverage types, geographic and demographic trends, and product/channel performance. Leveraged Random Forest and Tableau to deliver data-driven strategies for customer retention, targeted marketing, and profitability optimization.',
      technologies: ['Python', 'Random Forest', 'Tableau', 'CLV Analysis', 'Predictive Modeling', 'Data Visualization'],
      image: 'assets/286_Predicting_CLV.png',
      demoUrl: 'https://github.com/khushbusingh1/MSBA-Materials-UoP/blob/main/286_final_project/MSBA%20286%20Final%20Project%20Report%20Group%201.pdf',
      featured: true,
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
      link: 'https://www.pacific.edu/business',
      coursework: [
        'Data Analytics', 'Programming Languages', 'Data Visualization',
        'Database Management', 'Business Analytics'
      ],
    },
    {
      degree: "Master's in Commerce, Business Administration",
      institution: 'Pune University',
      location: 'Pune, IN',
      startDate: 'Jul 2016',
      endDate: 'Jun 2018',
      gpa: '8.19',
      link: 'http://sppu.in/',
      coursework: [
        'Financial Analysis', 'Management Accounting', 'Business Finance'
      ],
    },
    {
      degree: "Bachelor's in Commerce, Accounting and Finance",
      institution: 'Pune University',
      location: 'Pune, IN',
      startDate: 'July 2013',
      endDate: 'June 2016',
      gpa: '8.5',
      link: 'http://sppu.in/',
      coursework: [
        'Accounting', 'Financial Management', 'Business Economics'
      ],
    },
  ],

  certifications: [
    {
      name: 'Accenture Data Analysis and Visualization Job Simulation',
      issuer: 'Forage',
      date: 'Jan 2024',
      image: 'assets/da_accenture_preview.png',
      credential: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Accenture%20North%20America/hzmoNKtzvAzXsEqx8_Accenture%20North%20America_ekC9x66ndqx7Kqe9B_1705015733231_completion_certificate.pdf',
    },
    {
      name: 'Generative AI Essentials',
      issuer: 'Google',
      date: 'Sep 2025',
      image: 'assets/generative_ai_essentials_preview.JPG',
      credential: 'https://www.coursera.org/account/accomplishments/verify/JGPKRDCB5UY3',
    },
    {
      name: 'UGC-NET (All India) — Qualified (3x)',
      issuer: 'UGC',
      description: 'Assistant Professor in Business and Finance',
    },
  ],

  stats: [
    { label: 'Dashboards Built', value: '10+', icon: '📊' },
    { label: 'Data Processed', value: '50K+ rows', icon: '📈' },
    { label: 'Cost Savings', value: '$10K+', icon: '💰' },
    { label: 'Accuracy Improved', value: '+30%', icon: '🎯' },
  ],
};

