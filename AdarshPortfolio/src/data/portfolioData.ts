/**
 * Verified portfolio data for Adarsh Tiwari.
 * Every value below comes from the verified extraction (adarshBiodata.md).
 * Do not add internships, metrics, testimonials, or completed projects here.
 */

export const profile = {
  fullName: 'Adarsh Tiwari',
  wordmark: 'ADARSH.',
  monogram: 'AT',
  photoUrl: '/adarsh%20photo%20for%20portfolio.png',
  headline: 'Aspiring Data Scientist',
  tagline:
    'Exploring data, learning Python and SQL, and building my foundation in Data Science.',
  bio: "I'm a BCA student at Maharshi Dayanand University (MDU) based in Ayodhya, Uttar Pradesh, India. Passionate about Data Science, data analysis, and technology, I enjoy learning programming and understanding how data can solve real-world problems. Currently strengthening my foundations in Core Python, Basic SQL, and Statistics while working toward a Data Science Internship and Career.",
  location: 'Ayodhya, Uttar Pradesh, India',
  availability: 'Open to Data Science & Data Analytics Internships',
  email: 'adarshtiwari123fd@gmail.com',
  githubUrl: 'https://github.com/adarsh-tiwari-ds',
  linkedinUrl: 'https://www.linkedin.com/in/adarsh-tiwari-bb80bb380',
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    university: 'Maharshi Dayanand University (MDU)',
    short: 'BCA @ Maharshi Dayanand University',
  },
  currentFocus: ['Core Python', 'SQL', 'Statistics'],
} as const

export type NavLink = {
  id: string
  label: string
}

export const navLinks: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'lab', label: 'Data Lab' },
  { id: 'contact', label: 'Contact' },
]

export type Certification = {
  id: string
  title: string
  issuer: string
  date: string
  credentialId: string
  verifyUrl: string
  verifyLabel: string
}

export const certifications: Certification[] = [
  {
    id: 'ibm-data-fundamentals',
    title: 'IBM SkillsBuild — Data Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: 'Feb 21, 2026',
    credentialId: '0b4f8356-a9a4-442f-8e93-5c5ee40c8648',
    verifyUrl:
      'https://www.credly.com/badges/0b4f8356-a9a4-442f-8e93-5c5ee40c8648',
    verifyLabel: 'Verify on Credly',
  },
  {
    id: 'ibm-data-analysis-python',
    title: 'Data Analysis with Python (DA0101EN)',
    issuer: 'IBM SkillsBuild (IBM Developer Skills Network)',
    date: 'Feb 21, 2026',
    credentialId: '6f14d46e94444c279569abfd65e04ab0',
    verifyUrl:
      'https://courses.skillsbuild.skillsnetwork.site/certificates/6f14d46e94444c279569abfd65e04ab0',
    verifyLabel: 'Verify on IBM SkillsBuild',
  },
]

export type SkillStage = 'Core' | 'Learning' | 'Roadmap'

export type SkillTabId = 'core' | 'libraries-eda' | 'statistics' | 'ml-roadmap'

export type SkillCategory = {
  id: string
  name: string
  stage: SkillStage
  tab: SkillTabId
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    name: 'Programming',
    stage: 'Core',
    tab: 'core',
    skills: ['Python (Core fundamentals)', 'SQL (Basic)'],
  },
  {
    id: 'tools',
    name: 'Tools',
    stage: 'Core',
    tab: 'core',
    skills: ['MySQL', 'VS Code', 'Git', 'GitHub'],
  },
  {
    id: 'python-libraries',
    name: 'Python Libraries',
    stage: 'Learning',
    tab: 'libraries-eda',
    skills: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
  },
  {
    id: 'data-analysis',
    name: 'Data Analysis',
    stage: 'Learning',
    tab: 'libraries-eda',
    skills: [
      'Data Cleaning',
      'Exploratory Data Analysis (EDA)',
      'Data Visualization',
    ],
  },
  {
    id: 'statistics-math',
    name: 'Statistics & Mathematics',
    stage: 'Learning',
    tab: 'statistics',
    skills: [
      'Mean, Median & Mode',
      'Variance & Standard Deviation',
      'Probability',
      'Probability Distributions',
      'Descriptive Statistics',
      'Inferential Statistics',
      'Hypothesis Testing',
      'Correlation & Covariance',
      'Linear Algebra Basics',
      'Calculus Basics',
      'Sampling',
      'Confidence Intervals',
    ],
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    stage: 'Roadmap',
    tab: 'ml-roadmap',
    skills: [
      'Supervised & Unsupervised Learning',
      'Linear Regression',
      'Logistic Regression',
      'Decision Trees',
      'K-Means Clustering',
      'Train-Test Split',
      'Model Evaluation',
    ],
  },
]

export const githubReposApiUrl =
  'https://api.github.com/users/adarsh-tiwari-ds/repos?sort=updated&per_page=6'

export const statsTopicsCount = 12
