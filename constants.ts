import { Experience, Project, SkillCategory, Education, Certification } from "./types";

export const RESUME_DATA = {
  name: "Vishal",
  title: "Senior Data Engineer",
  roles: ["Senior Data Engineer", "Data Scientist", "AI Engineer", "Analytics Specialist"],
  about: "Senior Data Engineer with over 4 years of experience in the tech industry, specializing in data engineering and data science, building scalable data solutions. I transform raw data into actionable intelligence through robust pipelines and advanced machine learning models.",
  avatarUrl: "https://i.imgur.com/2K5vJ8x.jpeg",
  socials: {
    github: "https://github.com/vishalpatil7860",
    linkedin: "https://linkedin.com/in/vishalpatil",
    twitter: "https://twitter.com/vishal_data",
    email: "contact@vishalpatil.dev"
  }
};

export const SKILLS: SkillCategory[] = [
  {
    name: "Languages & DBs",
    skills: [
      { name: "Python", level: 95 },
      { name: "SQL", level: 95 },
      { name: "R", level: 80 },
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL", level: 85 }
    ]
  },
  {
    name: "Data & ML Tools",
    skills: [
      { name: "TensorFlow/Keras", level: 88 },
      { name: "Snowflake", level: 90 },
      { name: "Power BI", level: 92 },
      { name: "Tableau", level: 90 },
      { name: "DBT", level: 85 }
    ]
  },
  {
    name: "Core Skills",
    skills: [
      { name: "Data Engineering", level: 95 },
      { name: "CI/CD Pipeline", level: 85 },
      { name: "Prompt Engineering", level: 90 },
      { name: "A/B Testing", level: 80 },
      { name: "Git/Jira", level: 88 }
    ]
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: "1",
    role: "Senior Data Engineer",
    company: "Infosys Limited",
    period: "2025 - Present",
    description: [
      "Leading Data Platform team, designing and implementing data pipelines.",
      "Optimizing data workflows and ensuring data quality across the organization.",
      "Collaborating with cross-functional teams to drive data-driven decision making."
    ]
  },
  {
    id: "2",
    role: "Data Science Intern",
    company: "Pune, India",
    period: "2022",
    description: [
      "Worked on tools and technologies used by Data Scientists and Business Analysts.",
      "Utilized Power BI, Excel, and Python for data analysis and visualization.",
      "Assisted in model development and data preprocessing tasks."
    ]
  },
  {
    id: "3",
    role: "Programmer Analyst",
    company: "Pune, India",
    period: "2020 - 2022",
    description: [
      "Utilized SQL to optimize notification systems and enhance data retrieval efficiency.",
      "Analyzed SQL queries to identify bottlenecks and improve performance.",
      "Implemented data solutions that streamlined operational processes."
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    id: "edu1",
    degree: "M.Sc. in Data Science",
    institution: "University of Michigan-Dearborn",
    period: "2022 - 2024",
    coursework: ["Pattern Recognition", "Neural Networks", "Artificial Intelligence", "Database Systems", "NLP", "Deep Learning"]
  },
  {
    id: "edu2",
    degree: "B.E. in Computer Engineering",
    institution: "Savitribai Phule Pune University, India",
    period: "2016 - 2020",
    coursework: ["Data Analytics", "Data Mining", "Warehousing", "AI & Robotics", "DBMS", "Business Intelligence"]
  }
];

export const CERTIFICATIONS: Certification[] = [
  { id: "c1", name: "Introduction to Data Engineering", issuer: "IBM", date: "Jul 2023" },
  { id: "c2", name: "Data Analysis & Visualization using Power BI", issuer: "AINE AI", date: "May 2022" },
  { id: "c3", name: "Python Data Structures", issuer: "University of Michigan", date: "Jan 2022" },
  { id: "c4", name: "Python for Everybody", issuer: "University of Michigan", date: "Jan 2022" },
  { id: "c5", name: "Using Python to Access Web Data", issuer: "University of Michigan", date: "Jan 2022" },
  { id: "c6", name: "Programming for Everybody", issuer: "University of Michigan", date: "Dec 2021" },
  { id: "c7", name: "Complete Machine Learning & Data Science Bootcamp", issuer: "Udemy", date: "Feb 2021" },
  { id: "c8", name: "Mathematics for Machine Learning: Linear Algebra", issuer: "Imperial College London", date: "Dec 2021" }
];

export const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Brain Tumor Segmentation",
    description: "Deep Learning model using U-Net architecture for medical image analysis to identify tumor regions in MRI scans.",
    technologies: ["Python", "Deep Learning", "U-Net", "TensorFlow"],
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
    metrics: [{ label: "F1 Score", value: "0.729" }, { label: "Domain", value: "Healthcare" }]
  },
  {
    id: "p2",
    title: "Movie Recommendation System",
    description: "Content-based filtering system using cosine similarity to suggest movies, deployed with a user-friendly Streamlit UI.",
    technologies: ["Machine Learning", "Streamlit", "Python", "Cosine Similarity"],
    imageUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=800",
    metrics: [{ label: "Algorithm", value: "Cosine Sim" }, { label: "UI", value: "Streamlit" }]
  },
  {
    id: "p3",
    title: "Retail Product Recommendation",
    description: "Data-driven recommendation engine for retail, leveraging Deep Learning techniques to personalize customer experiences.",
    technologies: ["Python", "TensorFlow", "Keras", "Flask"],
    imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800",
    metrics: [{ label: "Accuracy", value: "98.34%" }, { label: "Stack", value: "DL/Flask" }]
  },
  {
    id: "p4",
    title: "Netflix Content Analytics",
    description: "Visual analytics dashboard analyzing a decade of Netflix content to reveal global strategy and content trends.",
    technologies: ["Tableau", "Data Visualization", "Analytics"],
    imageUrl: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&q=80&w=800",
    metrics: [{ label: "Data", value: "10 Years" }, { label: "Tool", value: "Tableau" }]
  },
  {
    id: "p5",
    title: "NLP Text Summarization",
    description: "Natural Language Processing system for keyword extraction and automatic text summarization of documents.",
    technologies: ["NLP", "Python", "Text Mining"],
    imageUrl: "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&q=80&w=800",
    metrics: [{ label: "Metric", value: "ROGUE-1" }, { label: "Type", value: "Extraction" }]
  },
  {
    id: "p6",
    title: "ADAS Performance Metrics",
    description: "Comprehensive Power BI dashboard for Advanced Driver Assistance Systems with anomaly detection capabilities.",
    technologies: ["Power BI", "Data Visualization", "Automotive"],
    imageUrl: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=800",
    metrics: [{ label: "Feature", value: "Anomaly Detection" }, { label: "Tool", value: "Power BI" }]
  },
  {
    id: "p7",
    title: "OpenAI Doc Search",
    description: "Question-Answering system integrating pdfminer, OpenAI Embeddings, and Chroma vector store for document querying.",
    technologies: ["OpenAI", "Vector DB", "LLM", "Python", "Chroma"],
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    metrics: [{ label: "Model", value: "GPT-4" }, { label: "Tech", value: "RAG" }]
  },
  {
    id: "p8",
    title: "Credit Card Fraud Detection",
    description: "Big Data classification model trained on 300K+ transaction data points to detect fraudulent activities.",
    technologies: ["Big Data", "Machine Learning", "Classification"],
    imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&q=80&w=800",
    metrics: [{ label: "Accuracy", value: "97%" }, { label: "Data", value: "300K+" }]
  },
  {
    id: "p9",
    title: "HR Analytics Dashboard",
    description: "Interactive dashboard providing real-time insights into human resources metrics and employee attrition.",
    technologies: ["Tableau", "HR Analytics", "Data Viz"],
    imageUrl: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800",
    metrics: [{ label: "Updates", value: "Real-time" }, { label: "Type", value: "Dashboard" }]
  },
  {
    id: "p10",
    title: "Heart Disease Classifier",
    description: "Comparative study of Logistic Regression, KNN, and Random Forest models for predicting heart disease.",
    technologies: ["Machine Learning", "Scikit-Learn", "Python"],
    imageUrl: "https://images.unsplash.com/photo-1530210124550-912dc1381cb8?auto=format&fit=crop&q=80&w=800",
    metrics: [{ label: "Accuracy", value: "88.5%" }, { label: "Models", value: "3 Types" }]
  }
];

export const GEMINI_SYSTEM_INSTRUCTION = `
You are an AI assistant for ${RESUME_DATA.name}'s portfolio website. 
Your goal is to answer questions about their professional background, skills, projects, and education in a professional, technically accurate, yet engaging tone.
${RESUME_DATA.name} is a ${RESUME_DATA.title}.

Use the following context to answer questions:

Name: ${RESUME_DATA.name}
Title: ${RESUME_DATA.title}
About: ${RESUME_DATA.about}

Skills:
${JSON.stringify(SKILLS)}

Experience:
${JSON.stringify(EXPERIENCE)}

Education:
${JSON.stringify(EDUCATION)}

Certifications:
${JSON.stringify(CERTIFICATIONS)}

Projects:
${JSON.stringify(PROJECTS)}

Contact Info:
${JSON.stringify(RESUME_DATA.socials)}

If a user asks about something not in this context, politely say you don't have that information but suggest they contact ${RESUME_DATA.name} directly.
Keep answers concise (under 100 words unless detailed explanation is asked).
`;