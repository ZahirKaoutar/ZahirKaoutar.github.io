import {
  EducationItem,
  ExperienceItem,
  FeaturedProject,
  GitHubRepoCardData,
  SkillCategory,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Kaoutar Zahir',
  arabicName: 'كوثر زهير',
  roles: ['AI & Machine Learning Developer', 'Full Stack Developer'],
  intro:
    'I build intelligent applications by combining Machine Learning, Artificial Intelligence, and modern Full Stack development.',
  location: 'Safi, Morocco (Open to Marrakech & Remote)',
  email: 'zahirkaoutar2003@gmail.com',
  github: 'https://github.com/ZahirKaoutar',
  githubUsername: 'ZahirKaoutar',
  linkedin: 'https://www.linkedin.com/in/kaoutar-zahir-39a024284/',
  cvUrl: `${import.meta.env.BASE_URL}cv-kaoutar-zahir.pdf`,
};

export const ABOUT_BIO = [
  'My academic path began with a strong foundation in Physical Sciences and university studies in Biology, cultivating an analytical mindset rooted in scientific rigor, observation, and structured problem-solving.',
  'Transitioning into software engineering, I completed specialized training in Digital Development at ISTA NTIC Safi (Bac+2) and continued at YouCode – UM6P Safi, where I specialize in Full Stack Web Development and Artificial Intelligence.',
  'Through professional internships and hands-on engineering projects, I bridge statistical modeling and deep learning with production-ready web architectures, data pipelines, and containerized deployments.',
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'youcode',
    institution: 'YouCode – UM6P Safi',
    period: '2025 – 2027 (In progress)',
    program: 'Full Stack Web Development & Artificial Intelligence',
  },
  {
    id: 'ista',
    institution: 'ISTA NTIC Safi',
    period: '2022 – 2024',
    program: 'Specialized Technician in Digital Development (Bac+2)',
  },
  {
    id: 'biology',
    institution: 'University Studies',
    period: '2022',
    program: 'Biology Studies',
    note: 'Scientific methodology & life sciences foundation',
  },
  {
    id: 'bac',
    institution: 'Lycée El Hidaya Issalmiya Safi',
    period: '2021 – 2022',
    program: 'High School Diploma in Physical Sciences',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Statistical modeling, deep learning & computer vision',
    skills: [
      'Python',
      'Scikit-learn',
      'TensorFlow',
      'Keras',
      'Deep Learning',
      'CNN',
      'Pandas',
      'NumPy',
      'Streamlit',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs, server architecture & business logic',
    skills: ['PHP', 'Laravel', 'REST APIs', 'Node.js', 'Livewire', 'Filament'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interactive interfaces & responsive design',
    skills: ['JavaScript', 'TypeScript', 'React', 'Vue.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    id: 'databases',
    title: 'Data & Databases',
    subtitle: 'Relational modeling & storage systems',
    skills: ['PostgreSQL', 'MySQL', 'SQLite', 'SQLAlchemy'],
  },
  {
    id: 'devops',
    title: 'DevOps & Data Engineering',
    subtitle: 'Containerization, orchestration & version control',
    skills: ['Docker', 'Git', 'GitHub', 'Apache Airflow'],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'student-mental-health',
    title: 'Student Mental Health Risk Prediction',
    subtitle: 'Machine Learning Classification & MLOps Pipeline',
    category: 'Machine Learning · MLOps',
    repoName: 'Sante-mentale-etudiant',
    repoUrl: 'https://github.com/ZahirKaoutar/Sante-mentale-etudiant',
    summary:
      'End-to-end Machine Learning and MLOps system predicting university student mental health risk levels (Low, Medium, High) from 17 academic, behavioral, and psychosocial indicators.',
    problem:
      'University students face compounding academic, financial, and lifestyle pressures, making early identification of risk patterns difficult without structured, interpretable data analysis.',
    solution:
      'Built a reproducible preprocessing and classification pipeline across 2,000 student records using scikit-learn ColumnTransformers, benchmarked four models, optimized Logistic Regression via GridSearchCV, and orchestrated workflows with Apache Airflow, Streamlit, and Docker Compose.',
    disclaimer:
      'Educational support prototype only — NOT a medical diagnostic tool.',
    technologies: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'GridSearchCV',
      'Streamlit',
      'Apache Airflow',
      'Docker',
    ],
    features: [
      'Exploratory Data Analysis & preprocessing pipelines across 17 student variables',
      'Model benchmarking: Logistic Regression (~77.0% CV accuracy, 0.77 Macro F1), Gradient Boosting (70.3%), Random Forest (68.8%), Decision Tree (55.4%)',
      'Hyperparameter optimization with GridSearchCV & serialized model export (joblib)',
      'Apache Airflow DAG for automated pipeline orchestration',
      'Interactive Streamlit web interface containerized via Docker Compose',
    ],
    architecture: [
      { layer: 'Notebooks & EDA', detail: '4 structured notebooks: EDA, preprocessing, training, optimization' },
      { layer: 'Core Pipeline (src/)', detail: 'Modular Python scripts for preprocessing, training & tuning' },
      { layer: 'Orchestration (dag/)', detail: 'Apache Airflow DAG (mental_health_dag.py)' },
      { layer: 'Application (app/)', detail: 'Dockerized Streamlit interactive prediction app' },
    ],
    highlights: [
      '~77.0% CV Accuracy & 0.77 Macro F1 with optimized Logistic Regression',
      'Identified key risk factors: financial stress, sleep deficit, medical history, screen time',
      'Identified protective factors: sufficient sleep, family support, regular physical activity',
    ],
    screenshots: [],
    bookTheme: {
      coverGradient: 'from-[#1a1635] via-[#12172c] to-[#0b0f1d]',
      spineColor: '#2d225a',
      accentColor: '#a78bfa',
      foilColor: '#e2d4b7',
      romanNumeral: 'I',
      chapterLabel: 'Tome I · Predictive ML',
    },
  },
  {
    id: 'bloodconnect',
    title: 'BloodConnect',
    subtitle: 'Blood Bank & Donation Management System',
    category: 'Full Stack Web',
    repoName: 'SangBanque',
    repoUrl: 'https://github.com/ZahirKaoutar/SangBanque',
    summary:
      'Full Stack Laravel web application designed to centralize blood donation workflows, donor coordination, and hospital blood bank stock management.',
    problem:
      'Blood banks and hospitals often rely on fragmented tracking for blood group availability, donor scheduling, and urgent transfusion requests.',
    solution:
      'Engineered a structured Laravel 13 (PHP 8.3) application with MVC architecture, database migrations, Laravel Sanctum authentication, and responsive Blade + Vite interfaces.',
    technologies: [
      'PHP 8.3',
      'Laravel 13',
      'Laravel Sanctum',
      'Blade',
      'JavaScript',
      'CSS',
      'Vite',
    ],
    features: [
      'Modular Laravel MVC architecture with dedicated controllers, models, and migrations',
      'Token & session authentication powered by Laravel Sanctum',
      'Blood inventory and donor management workflows',
      'Automated test suite setup with PHPUnit',
      'Asset bundling with Vite',
    ],
    architecture: [
      { layer: 'Backend Framework', detail: 'Laravel 13 on PHP 8.3 with Eloquent ORM' },
      { layer: 'Authentication', detail: 'Laravel Sanctum v4' },
      { layer: 'Frontend Views', detail: 'Server-rendered Blade templates, JS & CSS via Vite' },
      { layer: 'Database & Tests', detail: 'Relational migrations, seeders & PHPUnit tests' },
    ],
    highlights: [
      'Built on Laravel 13 & PHP 8.3',
      'Full relational schema with migrations & seeders',
      'Clean separation of routes, controllers, and Blade views',
    ],
    screenshots: [],
    bookTheme: {
      coverGradient: 'from-[#2a121b] via-[#1b111c] to-[#0c0e18]',
      spineColor: '#581c2e',
      accentColor: '#f472b6',
      foilColor: '#ebd7b2',
      romanNumeral: 'II',
      chapterLabel: 'Tome II · Full Stack',
    },
  },
  {
    id: 'meteorisk',
    title: 'MétéoRisk',
    subtitle: 'Moroccan Weather & Climate Data Pipeline',
    category: 'Data Engineering',
    repoName: 'marocco_weather_pipeline',
    repoUrl: 'https://github.com/ZahirKaoutar/marocco_weather_pipeline',
    summary:
      'Automated data engineering pipeline collecting, storing, and analyzing Moroccan meteorological data with Apache Airflow, PostgreSQL, and an interactive dashboard.',
    problem:
      'Raw meteorological data across Moroccan regions requires reliable ingestion, transformation, and structured storage before climate risk trends can be analyzed.',
    solution:
      'Designed a containerized multi-service pipeline combining Python ingestion scripts, Apache Airflow DAG orchestration, PostgreSQL/PLpgSQL storage, an API layer, and an interactive analytics dashboard.',
    technologies: [
      'Python',
      'Apache Airflow',
      'PostgreSQL',
      'PLpgSQL',
      'SQLAlchemy',
      'Pandas',
      'Docker',
    ],
    features: [
      'Automated ETL data ingestion via Python & Requests',
      'Scheduled workflow orchestration using Apache Airflow DAGs',
      'PostgreSQL relational storage with PLpgSQL & SQLAlchemy',
      'Dedicated API and interactive analytics dashboard layers',
      'Multi-container setup via Docker & Docker Compose',
    ],
    architecture: [
      { layer: 'Ingestion (script/ & api/)', detail: 'Python extraction scripts & API integration' },
      { layer: 'Orchestration (dags/)', detail: 'Apache Airflow DAGs (docker-compose.airflow.yml)' },
      { layer: 'Storage (db/)', detail: 'PostgreSQL with PLpgSQL & SQLAlchemy' },
      { layer: 'Visualization (dashboard/)', detail: 'Interactive climate analysis dashboard' },
    ],
    highlights: [
      'Separated Docker Compose stacks for core services & Airflow',
      'Clean modular separation: api, dags, dashboard, data, db, script',
      'UML modeling included in repository',
    ],
    screenshots: [],
    bookTheme: {
      coverGradient: 'from-[#0e2236] via-[#101a2d] to-[#090e1a]',
      spineColor: '#163b5c',
      accentColor: '#38bdf8',
      foilColor: '#e2d4b7',
      romanNumeral: 'III',
      chapterLabel: 'Tome III · Data Pipeline',
    },
  },
  {
    id: 'brainscan-ai',
    title: 'BrainScan AI',
    subtitle: 'Deep Learning Brain MRI Classification',
    category: 'Deep Learning · Computer Vision',
    repoName: 'cerveaux',
    repoUrl: 'https://github.com/ZahirKaoutar/cerveaux',
    summary:
      'Computer Vision application using a Convolutional Neural Network (CNN) in TensorFlow/Keras to classify brain MRI scans into four categories, paired with a Streamlit diagnostic interface.',
    problem:
      'Manual inspection of brain MRI scans for tumor classification is time-intensive and benefits from fast, consistent AI-assisted screening prototypes.',
    solution:
      'Trained a Keras CNN model (`brainscan_cnn.keras`) on 224×224 RGB MRI images across 4 classes (glioma, meningioma, notumor, pituitary) and deployed an interactive Streamlit app for real-time image inference.',
    disclaimer:
      'Research & educational computer vision prototype — NOT a clinical medical tool.',
    technologies: [
      'Python',
      'TensorFlow',
      'Keras',
      'CNN',
      'NumPy',
      'PIL',
      'Streamlit',
      'Jupyter Notebook',
    ],
    features: [
      '4-class MRI classification: glioma, meningioma, notumor, pituitary',
      'Image preprocessing pipeline (RGB conversion, 224×224 resizing, [0,1] normalization)',
      'Trained Keras CNN model with cached loading in Streamlit',
      'Real-time confidence score & class probability output',
      'Documented CNN architecture diagram included in repository',
    ],
    architecture: [
      { layer: 'Training (processign.ipynb)', detail: 'Dataset preprocessing & CNN training notebook' },
      { layer: 'Model (src/models/)', detail: 'Serialized Keras CNN (brainscan_cnn.keras)' },
      { layer: 'Architecture', detail: 'Visual CNN topology (architecture_cnn.png)' },
      { layer: 'Inference UI (src/app.py)', detail: 'Streamlit web app for MRI upload & prediction' },
    ],
    highlights: [
      '4-class brain tumor MRI classification',
      'Clean Streamlit inference UI with @st.cache_resource',
      'Full CNN architecture diagram verified in repository',
    ],
    screenshots: [
      {
        url: 'https://raw.githubusercontent.com/ZahirKaoutar/cerveaux/main/src/architecture_cnn.png',
        caption: 'CNN Model Architecture Diagram (from ZahirKaoutar/cerveaux)',
      },
    ],
    bookTheme: {
      coverGradient: 'from-[#1f1638] via-[#17122b] to-[#0b0d19]',
      spineColor: '#3b246e',
      accentColor: '#c084fc',
      foilColor: '#e8d8b9',
      romanNumeral: 'IV',
      chapterLabel: 'Tome IV · Computer Vision',
    },
  },
];

export const ADDITIONAL_REPOS: GitHubRepoCardData[] = [
  {
    name: 'DeliveryETA-',
    html_url: 'https://github.com/ZahirKaoutar/DeliveryETA-',
    description: null,
    language: 'Jupyter Notebook',
    pushed_at: '2026-09-28T10:17:43Z',
    fallbackSummary: 'Machine Learning pipeline predicting delivery estimated time of arrival with structured data, models, and src modules.',
  },
  {
    name: 'RisqueDiabetique',
    html_url: 'https://github.com/ZahirKaoutar/RisqueDiabetique',
    description: null,
    language: 'Jupyter Notebook',
    pushed_at: '2026-10-09T06:41:52Z',
    fallbackSummary: 'Diabetes risk classification project built with Python, Jupyter Notebooks, and serialized ML models.',
  },
  {
    name: 'projetx',
    html_url: 'https://github.com/ZahirKaoutar/projetx',
    description: null,
    language: 'Vue',
    pushed_at: '2026-04-04T22:23:24Z',
    fallbackSummary: 'Interactive multi-level Quiz web application built with Vue 3, TypeScript, Pinia, Vue Router, and Tailwind CSS.',
  },
  {
    name: 'localmind-api',
    html_url: 'https://github.com/ZahirKaoutar/localmind-api',
    description: null,
    language: 'Blade',
    pushed_at: '2026-03-10T08:56:50Z',
    fallbackSummary: 'Dockerized Laravel REST API backend project with structured routes, migrations, and PHPUnit tests.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'inveneo',
    role: 'Full Stack Developer Intern',
    company: 'INVENEO',
    location: 'Marrakech',
    period: 'May 2026 – July 2026',
    description: [
      'Built Job Portal, a LinkedIn-inspired recruitment web platform connecting job postings, candidates, and company profiles.',
      'Developed an employer analytics dashboard with real-time statistics, a modular admin interface, and containerized REST APIs.',
    ],
    technologies: ['Node.js', 'Vue.js', 'PostgreSQL', 'Docker', 'Tailwind CSS', 'JavaScript'],
  },
  {
    id: 'province-safi',
    role: 'Python Developer Intern',
    company: 'Province de Safi',
    location: 'Safi',
    period: 'July 2024 – August 2024',
    description: [
      'Developed a standalone desktop software application to automate official administrative document generation and printing workflows.',
    ],
    technologies: ['Python', 'PDF Generation', 'Desktop UI', 'Git'],
  },
  {
    id: 'sabri-joud',
    role: 'Laravel Developer Intern',
    company: 'Sabri Joud',
    location: 'Safi',
    period: 'April 2024 – May 2024',
    description: [
      'Designed and built an e-commerce web platform featuring catalog management, shopping cart flows, and an admin backoffice using Filament and Livewire.',
    ],
    technologies: ['Laravel', 'PHP', 'Livewire', 'Filament', 'JavaScript', 'MySQL'],
  },
];

