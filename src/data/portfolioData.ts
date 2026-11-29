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
  roles: ['Développeuse Full Stack Web & IA', 'Machine Learning & Deep Learning'],
  intro:
    "Développeuse Full Stack orientée Intelligence Artificielle, je conçois des applications web modernes (Laravel, Vue.js, API REST) et des solutions de Machine Learning et de Deep Learning. À la recherche d'une pré-embauche ou d'un poste junior.",
  location: 'Safi, Maroc · Mobilité : Marrakech et autres villes',
  phone: '0771962960',
  email: 'zahirkaoutar@gmail.com',
  github: 'https://github.com/ZahirKaoutar',
  githubUsername: 'ZahirKaoutar',
  linkedin: 'https://www.linkedin.com/in/kaoutar-zahir-39a024284/',
  cvUrl: `${import.meta.env.BASE_URL}cv-kaoutar-zahir.pdf`,
};

export const ABOUT_BIO = [
  'Développeuse Full Stack orientée Intelligence Artificielle, Technicienne Spécialisée en Développement Digital (Bac+2), actuellement en formation à YouCode – UM6P Safi.',
  'Mon parcours a débuté par un Baccalauréat en Sciences Physiques, forgeant une rigueur scientifique et une approche analytique structurée que j’applique aujourd’hui à l’ingénierie logicielle et à la science des données.',
  "À travers mes stages et projets techniques, je conçois des applications web complètes (Laravel, Vue.js, Node.js, API REST) ainsi que des pipelines de Machine Learning, Deep Learning et d'orchestration de données conteneurisés.",
];

export const LANGUAGES = [
  { name: 'Arabe', level: 'Langue maternelle' },
  { name: 'Français', level: 'Niveau intermédiaire' },
  { name: 'Anglais', level: 'Niveau intermédiaire' },
];

export const INTERESTS = ['Lecture', 'Sport', 'Gaming'];

export const EDUCATION: EducationItem[] = [
  {
    id: 'youcode',
    institution: 'YouCode – UM6P Safi, Maroc',
    period: '2025 – 2027 (en cours)',
    program: 'Développement Web Full Stack et Intelligence Artificielle',
  },
  {
    id: 'ista',
    institution: 'ISTA NTIC Safi, Maroc',
    period: '2022 – 2024',
    program: 'Technicienne Spécialisée en Développement Digital (Bac+2)',
  },
  {
    id: 'bac',
    institution: 'El Hidaya Issalmiya Safi, Maroc',
    period: '2021 – 2022',
    program: 'Baccalauréat Sciences Physiques',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-ml',
    title: 'Data & IA',
    subtitle: 'Machine Learning, Deep Learning & Vision par Ordinateur',
    skills: [
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'TensorFlow',
      'Machine Learning',
      'Deep Learning',
      'CNN',
      'InceptionV3',
      'YOLOv8',
      'Streamlit',
    ],
  },
  {
    id: 'frontend',
    title: 'Front-End',
    subtitle: 'Interfaces modernes & design adaptatif',
    skills: [
      'HTML',
      'CSS',
      'Tailwind CSS',
      'Bootstrap',
      'JavaScript',
      'TypeScript',
      'React.js',
      'Vue.js',
    ],
  },
  {
    id: 'backend',
    title: 'Back-End',
    subtitle: 'APIs REST, architecture serveur & logique métier',
    skills: ['PHP', 'Laravel', 'Livewire', 'Filament', 'Node.js', 'Python', 'C', 'API REST'],
  },
  {
    id: 'databases',
    title: 'Bases de données',
    subtitle: 'Modélisation relationnelle, NoSQL & stockage',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
  },
  {
    id: 'devops',
    title: 'Analyse, Gestion & Outils',
    subtitle: 'Conteneurisation, orchestration, UML & Agile',
    skills: [
      'Git',
      'GitHub',
      'Docker',
      'Apache Airflow',
      'UML',
      'Trello',
      'Jira',
      'Agile (Scrum, Kanban)',
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'student-mental-health',
    title: 'Student Mental Health Risk',
    subtitle: 'Classification Machine Learning & Pipeline MLOps',
    category: 'Machine Learning · MLOps',
    repoName: 'Sante-mentale-etudiant',
    repoUrl: 'https://github.com/ZahirKaoutar/Sante-mentale-etudiant',
    summary:
      'Système complet de Machine Learning prédisant les niveaux de risque de santé mentale chez les étudiants (Faible, Moyen, Élevé) à partir de 2 000 dossiers étudiants.',
    problem:
      "Les étudiants universitaires font face à des pressions académiques, financières et personnelles complexes, rendant difficile l'identification précoce des situations à risque sans analyse structurée.",
    solution:
      'Analyse exploratoire et pipeline de preprocessing sur 2 000 étudiants, comparaison de plusieurs classifieurs, régression logistique multiclasse optimisée (~77 % de précision en validation croisée) et prototype de prédiction Streamlit orchestré avec Airflow et Docker.',
    disclaimer:
      'Prototype éducatif et de démonstration uniquement — ne constitue PAS un outil de diagnostic médical.',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Streamlit',
      'Apache Airflow',
      'Docker',
    ],
    features: [
      'Analyse exploratoire (EDA) et pipeline de preprocessing sur 2 000 étudiants',
      'Comparaison de plusieurs classifieurs (Régression Logistique ~77 % en validation croisée, Gradient Boosting, Random Forest, Decision Tree)',
      'Régression logistique multiclasse optimisée avec GridSearchCV et export joblib',
      'DAG Apache Airflow pour l’orchestration automatisée du pipeline',
      'Prototype interactif de prédiction Streamlit conteneurisé avec Docker Compose',
    ],
    architecture: [
      { layer: 'Notebooks & EDA', detail: '4 notebooks structurés : EDA, preprocessing, entraînement, optimisation' },
      { layer: 'Pipeline Core (src/)', detail: 'Scripts Python modulaires pour preprocessing, training et tuning' },
      { layer: 'Orchestration (dag/)', detail: 'DAG Apache Airflow (mental_health_dag.py)' },
      { layer: 'Application (app/)', detail: 'Interface de prédiction interactive Streamlit sous Docker' },
    ],
    highlights: [
      'Environ 77 % de précision en validation croisée (0.77 Macro F1)',
      'Identification des facteurs de risque clés : stress financier, déficit de sommeil, temps d’écran',
      'Prototype complet reproductible via Docker Compose',
    ],
    screenshots: [],
    bookTheme: {
      coverGradient: 'from-[#1a1635] via-[#12172c] to-[#0b0f1d]',
      spineColor: '#2d225a',
      accentColor: '#a78bfa',
      foilColor: '#e2d4b7',
      romanNumeral: 'I',
      chapterLabel: 'Tome I · ML Prédictif',
    },
  },
  {
    id: 'bloodconnect',
    title: 'BloodConnect',
    subtitle: 'Gestion des Dons & Banques de Sang',
    category: 'Web Full Stack',
    repoName: 'SangBanque',
    repoUrl: 'https://github.com/ZahirKaoutar/SangBanque',
    summary:
      'Application web Full Stack Laravel conçue pour centraliser les dons de sang, la coordination des donneurs et le suivi des stocks des banques de sang.',
    problem:
      'Les banques de sang et hôpitaux manquent souvent d’un suivi centralisé pour la disponibilité des groupes sanguins, la planification des dons et les demandes urgentes.',
    solution:
      'Conception d’une application structurée sous Laravel 13 (PHP 8.3) avec architecture MVC, migrations relationnelles, authentification Laravel Sanctum et vues Blade + Vite.',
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
      'Architecture MVC Laravel modulaire avec contrôleurs, modèles et migrations dédiés',
      'Authentification sécurisée par sessions et jetons via Laravel Sanctum',
      'Workflows de gestion des stocks sanguins et des donneurs',
      'Suite de tests automatisés configurée avec PHPUnit',
      'Compilation optimisée des assets avec Vite',
    ],
    architecture: [
      { layer: 'Framework Back-End', detail: 'Laravel 13 sur PHP 8.3 avec Eloquent ORM' },
      { layer: 'Authentification', detail: 'Laravel Sanctum v4' },
      { layer: 'Vues Front-End', detail: 'Templates Blade, JavaScript & CSS compilés via Vite' },
      { layer: 'Base de données & Tests', detail: 'Migrations relationnelles, seeders & tests PHPUnit' },
    ],
    highlights: [
      'Développé avec Laravel 13 & PHP 8.3',
      'Schéma relationnel complet avec migrations & seeders',
      'Séparation claire entre routes, contrôleurs et vues Blade',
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
    subtitle: 'Pipeline de Données Météo (Medallion)',
    category: 'Data Engineering',
    repoName: 'marocco_weather_pipeline',
    repoUrl: 'https://github.com/ZahirKaoutar/marocco_weather_pipeline',
    summary:
      'Pipeline automatisé de données météorologiques en architecture Medallion (Bronze, Silver, Gold), orchestré avec Apache Airflow, stocké dans PostgreSQL et visualisé avec Streamlit.',
    problem:
      'Les données météorologiques brutes nécessitent une ingestion fiable, un nettoyage structuré et un stockage analytique avant de pouvoir suivre les risques climatiques.',
    solution:
      'Pipeline automatisé multi-conteneurs en architecture Medallion (Bronze, Silver, Gold) combinant Python, Apache Airflow, PostgreSQL/PLpgSQL, Docker et visualisation Streamlit.',
    technologies: [
      'Python',
      'Apache Airflow',
      'PostgreSQL',
      'PLpgSQL',
      'Docker',
      'Streamlit',
      'Pandas',
    ],
    features: [
      'Pipeline automatisé en architecture Medallion (Bronze, Silver, Gold)',
      'Orchestration planifiée des tâches avec les DAGs Apache Airflow',
      'Stockage relationnel dans PostgreSQL avec PLpgSQL & SQLAlchemy',
      'Visualisation interactive des données météo via Streamlit',
      'Déploiement multi-conteneurs orchestré par Docker & Docker Compose',
    ],
    architecture: [
      { layer: 'Ingestion (script/ & api/)', detail: 'Scripts d’extraction Python & intégration API' },
      { layer: 'Orchestration (dags/)', detail: 'DAGs Apache Airflow (docker-compose.airflow.yml)' },
      { layer: 'Stockage (db/)', detail: 'PostgreSQL en couches Bronze, Silver, Gold (PLpgSQL)' },
      { layer: 'Visualisation (dashboard/)', detail: 'Tableau de bord interactif Streamlit' },
    ],
    highlights: [
      'Architecture Medallion (Bronze, Silver, Gold) complète',
      'Stacks Docker Compose séparées pour les services cœur et Airflow',
      'Modélisation UML incluse dans le dépôt',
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
    subtitle: 'Classification d’IRM Cérébrales par CNN',
    category: 'Deep Learning · Vision par Ordinateur',
    repoName: 'cerveaux',
    repoUrl: 'https://github.com/ZahirKaoutar/cerveaux',
    summary:
      'Application de Vision par Ordinateur utilisant un réseau de neurones convolutifs (CNN) sous TensorFlow/Keras pour classifier des IRM cérébrales en 4 catégories, avec interface Streamlit.',
    problem:
      "L'analyse manuelle d'images IRM pour la classification des tumeurs est chronophage et bénéficie d'outils d'aide au dépistage rapides et reproductibles.",
    solution:
      'Entraînement d’un modèle CNN Keras (`brainscan_cnn.keras`) sur des images IRM RGB 224×224 réparties en 4 classes (gliome, méningiome, sans tumeur, pituitaire) et déploiement via Streamlit.',
    disclaimer:
      'Prototype de recherche et d’apprentissage — ne constitue PAS un outil médical clinique.',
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
      'Classification IRM en 4 classes : glioma, meningioma, notumor, pituitary',
      'Pipeline de prétraitement d’images (conversion RGB, redimensionnement 224×224, normalisation [0,1])',
      'Modèle CNN Keras entraîné avec chargement mis en cache dans Streamlit',
      'Affichage en temps réel des probabilités et du score de confiance',
      'Diagramme complet de l’architecture CNN documenté dans le dépôt',
    ],
    architecture: [
      { layer: 'Entraînement (processign.ipynb)', detail: 'Notebook de prétraitement et d’entraînement CNN' },
      { layer: 'Modèle (src/models/)', detail: 'Modèle CNN Keras sérialisé (brainscan_cnn.keras)' },
      { layer: 'Architecture', detail: 'Topologie visuelle du CNN (architecture_cnn.png)' },
      { layer: 'Interface (src/app.py)', detail: 'Application web Streamlit pour import d’IRM et prédiction' },
    ],
    highlights: [
      'Classification multi-classes de tumeurs cérébrales par IRM',
      'Interface d’inférence Streamlit optimisée avec @st.cache_resource',
      'Diagramme d’architecture CNN vérifié dans le dépôt',
    ],
    screenshots: [
      {
        url: 'https://raw.githubusercontent.com/ZahirKaoutar/cerveaux/main/src/architecture_cnn.png',
        caption: "Diagramme de l'architecture du modèle CNN (depuis ZahirKaoutar/cerveaux)",
      },
    ],
    bookTheme: {
      coverGradient: 'from-[#1f1638] via-[#17122b] to-[#0b0d19]',
      spineColor: '#3b246e',
      accentColor: '#c084fc',
      foilColor: '#e8d8b9',
      romanNumeral: 'IV',
      chapterLabel: 'Tome IV · Vision IA',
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
    fallbackSummary:
      "Projet de Machine Learning sur l'estimation des délais de livraison avec pipeline de données et modèles sérialisés.",
  },
  {
    name: 'RisqueDiabetique',
    html_url: 'https://github.com/ZahirKaoutar/RisqueDiabetique',
    description: null,
    language: 'Jupyter Notebook',
    pushed_at: '2026-10-09T06:41:52Z',
    fallbackSummary:
      'Projet de Machine Learning sur la prédiction du risque diabétique développé en Python et Jupyter Notebook.',
  },
  {
    name: 'projetx',
    html_url: 'https://github.com/ZahirKaoutar/projetx',
    description: null,
    language: 'Vue',
    pushed_at: '2026-04-04T22:23:24Z',
    fallbackSummary:
      'Application web interactive de Quiz multi-niveaux conçue avec Vue 3, TypeScript, Pinia, Vue Router et Tailwind CSS.',
  },
  {
    name: 'localmind-api',
    html_url: 'https://github.com/ZahirKaoutar/localmind-api',
    description: null,
    language: 'Blade',
    pushed_at: '2026-03-10T08:56:50Z',
    fallbackSummary:
      'Backend API REST Laravel conteneurisé avec Docker, routes structurées, migrations et tests PHPUnit.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'inveneo',
    role: 'Stagiaire Développeuse Full Stack',
    company: 'INVENEO',
    location: 'Marrakech',
    period: 'Mai 2026 – Juillet 2026',
    description: [
      'Développement de Job Portal, plateforme de recrutement inspirée de LinkedIn (offres, candidatures, profils entreprises).',
      "Tableau de bord employeur avec statistiques en temps réel, interface d'administration ; frontend et backend.",
    ],
    technologies: ['Node.js', 'Vue.js', 'PostgreSQL', 'Docker', 'Tailwind CSS', 'JavaScript'],
  },
  {
    id: 'province-safi',
    role: 'Stagiaire',
    company: 'Province de Safi',
    location: 'Safi',
    period: 'Juillet 2024 – Août 2024',
    description: [
      "Création d'une application desktop d'impression de documents.",
    ],
    technologies: ['Python'],
  },
  {
    id: 'sabri-joud',
    role: 'Stagiaire',
    company: 'Sabri Joud',
    location: 'Safi',
    period: 'Avril 2024 – Mai 2024',
    description: [
      "Conception et développement d'un site web e-commerce.",
    ],
    technologies: ['Laravel', 'Livewire', 'Filament', 'JavaScript'],
  },
];
