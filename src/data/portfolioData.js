export const personal = {
  name: "Nandan Kumar Sharma",
  shortName: "Nandan Sharma",
  title: "AI Engineer",
  subtitle: "Python, RAG & Agentic AI | Backend Development",
  location: "Bengaluru, Karnataka, India",
  email: "nandan.sharma.tech@gmail.com",
  phone: "+91-8970243018",
  github: "https://github.com/nandan91531",
  linkedin: "https://linkedin.com/in/nandan-sharma-b4a472288/",
  // Web3Forms Access Key for silent background email delivery directly to nandan.sharma.tech@gmail.com
  web3formsKey: "94596bdf-9d21-4f2f-ac13-86b8d0876bf4",
  college: "Bangalore Institute of Technology",
  degree: "Bachelor of Engineering in Electronics & Communication Engineering",
  period: "2023 – Present",
  cgpa: "8.25 / 10",
  summary: "AI Engineer focused on building Python-based RAG applications, agentic AI systems, and scalable backend solutions. Hands-on experience with LangGraph, MCP, FastAPI, vector databases, LLM evaluation, guardrails, and human-in-the-loop workflows. Demonstrated engineering skills through end-to-end AI projects and a merged open-source contribution to Haystack, backed by strong foundations in DSA, OOP, DBMS, and SQL."
};

export const stats = [
  { value: "250+", label: "DSA Problems Solved" },
  { value: "Merged PR", label: "deepset Haystack (#13755)" },
  { value: "8.25", label: "B.E. CGPA (BIT)" },
];

export const experience = [
  {
    company: "Bluestock Fintech",
    badge: "Offer Letter",
    role: "Data Analyst Intern",
    period: "Nov 2026 – Jan 2027",
    location: "Bengaluru, Karnataka",
    points: [
      "Analyze financial and stock market datasets to identify trends, patterns, and actionable business insights.",
      "Perform data cleaning, preprocessing, and exploratory data analysis (EDA) using Python and Pandas.",
      "Use SQL to query, organize, and analyze structured financial data.",
      "Work on financial metrics, data visualization, and analytical reporting to support data-driven decision making."
    ]
  }
];

export const openSource = [
  {
    project: "Haystack (deepset-ai)",
    badge: "Merged PR #13755",
    prUrl: "https://github.com/deepset-ai/haystack/pull/13755",
    role: "Open Source Contributor",
    tech: ["Python", "Pytest", "Dataclasses", "Vector Stores"],
    summary: "Fixed unintended metadata mutation in InMemoryDocumentStore and reinforced vector store document isolation.",
    points: [
      "Fixed unintended metadata mutation in InMemoryDocumentStore.update_by_filter() using dataclasses.replace(), preventing changes to original Document objects and unintended side effects across shared document stores.",
      "Added regression tests to verify document isolation and metadata consistency; validated with 421 tests passed, 8 skipped, along with strict formatting checks."
    ]
  }
];

export const projects = [
  {
    title: "Lectura AI",
    subtitle: "YouTube & Lecture Study Assistant",
    period: "2026",
    tech: ["Python", "FastAPI", "Whisper", "FFmpeg", "yt-dlp", "ChromaDB", "Hugging Face", "Mistral AI", "Docker"],
    description: "An end-to-end audio-to-RAG study assistant converting video and audio into timestamped transcripts, grounded Mistral summaries, and interactive Q&A.",
    points: [
      "Built an end-to-end audio-to-RAG pipeline using Whisper, FFmpeg and yt-dlp to generate timestamped lecture transcripts, chunk and index content using Hugging Face embeddings and ChromaDB.",
      "Developed grounded question-answering using Mistral with semantic retrieval, generating answers linked to relevant lecture timestamps for source traceability.",
      "Evaluated RAG quality using Contextual Precision, Contextual Recall, Faithfulness and Answer Relevancy, assessing retrieval quality and grounded response generation across lectures of varying lengths."
    ],
    github: "https://github.com/nandan91531",
    liveDemo: "https://lectura-ai-youtube.onrender.com/",
    featured: true
  },
  {
    title: "TripMate AI",
    subtitle: "MCP Multi-Agent Travel Planner",
    period: "2026",
    tech: ["LangGraph", "MCP (Model Context Protocol)", "LangChain", "Groq", "FastAPI", "PostgreSQL", "Docker", "Tavily", "AviationStack", "OpenWeather"],
    description: "An autonomous multi-agent travel planning system orchestrating flight, hotel, weather, and budget tools via a supervisor-driven workflow.",
    points: [
      "Built a multi-agent travel planning system using LangGraph and MCP, orchestrating flight, hotel, weather and budget-related tools through a supervisor-driven workflow.",
      "Implemented dynamic agent routing, input guardrails, Human-in-the-Loop approval using LangGraph interrupts and PostgreSQL checkpointing for resumable workflows.",
      "Evaluated agent responses using LLM-as-a-Judge across correctness, relevance and coherence, alongside task completion rate and workflow latency."
    ],
    github: "https://github.com/nandan91531/Tripmate-AI",
    liveDemo: "https://tripmate-ai-khiv.onrender.com",
    featured: true
  },
  {
    title: "Regression Guard",
    subtitle: "AI-Powered Automated Regression Testing Agent",
    period: "2025",
    tech: ["Python", "Ollama", "Llama 3.2", "Git", "pytest", "Prompt Engineering"],
    description: "An automated LLM pipeline analyzing buggy and fixed Git commits to synthesize targeted boundary and regression test suites.",
    points: [
      "Developed an LLM-powered test generation pipeline that analyzes Git source-code diffs and generates targeted boundary and regression test cases using Ollama.",
      "Implemented isolated dual-workspace testing against buggy and fixed commits, enforcing a FAIL-to-PASS invariant to validate generated tests against actual code changes.",
      "Built a self-healing test refinement loop using Pytest traceback feedback with up to three retries, evaluating test effectiveness on real-world code changes from the Humanize library."
    ],
    github: "https://github.com/nandan91531",
    featured: true
  },
  {
    title: "Credit Risk Assessment & Prediction System",
    subtitle: "ML-Based Loan Default Risk Classifier",
    period: "2025 – 2026",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "XGBoost", "FastAPI", "SHAP"],
    description: "Machine learning system predicting loan default probability using borrower financial records and interpretability algorithms.",
    points: [
      "Developed an ML-based system to predict loan default probability using borrower financial and credit history data.",
      "Performed data preprocessing, EDA, and feature engineering for model development.",
      "Implemented an optimized classification threshold to categorize applicants into High-Risk and Low-Risk segments.",
      "Built a FastAPI backend with an interactive web interface and deployed it on Render."
    ],
    github: "https://github.com/nandan91531/credit-risk-assessment",
    liveDemo: "https://credit-risk-assessment-w7tp.onrender.com",
    featured: true
  },
  {
    title: "Academic Result Automation System",
    subtitle: "Web Scraping & Analytics Pipeline",
    period: "2025",
    tech: ["Python", "Flask", "Requests", "BeautifulSoup", "OpenCV", "Tesseract OCR", "Power BI"],
    description: "Automated high-throughput scraping suite for university result portals with OCR CAPTCHA solving and Power BI analytics.",
    points: [
      "Developed an automated system to scrape, extract, and structure academic result data from web pages.",
      "Stored extracted result data in Excel and used Power BI to analyze and visualize academic performance.",
      "Automated repeated result retrieval and processing with error handling for inconsistent or unexpected result-page data.",
      "Built a Flask web app that fetches results for multiple USNs in parallel using a thread pool.",
      "Automated CAPTCHA reading with OpenCV preprocessing and Tesseract OCR."
    ],
    github: "https://github.com/nandan91531",
    liveDemo: "https://vtu-scraper-nandan-sharma-1.onrender.com",
    featured: true
  }
];

export const skills = {
  "Languages & Core CS": ["Python", "SQL", "Data Structures & Algorithms (DSA)", "OOP", "DBMS", "Operating Systems"],
  "Agentic AI & LLMs": ["Multi-Agent Systems", "LangGraph", "Human-in-the-Loop (HITL)", "LangChain", "Guardrails", "Prompt Engineering", "Groq", "OpenAI", "Gemini", "Hugging Face", "Ollama"],
  "RAG & Vector Search": ["Retrieval-Augmented Generation (RAG)", "Text Embeddings", "Vector Search", "ChromaDB", "OpenAI Whisper"],
  "Backend & Data Validation": ["FastAPI", "Flask", "REST APIs", "Asynchronous Programming", "Pydantic", "Input/Output Validation", "PostgreSQL", "MySQL", "SQLite"],
  "ML, Testing & DevOps": ["Scikit-learn", "Pandas", "NumPy", "pytest", "Docker", "Cloud Deployment", "Git", "GitHub", "Linux"]
};

export const education = [
  {
    institution: "Bangalore Institute of Technology",
    location: "Bengaluru, Karnataka",
    degree: "Bachelor of Engineering in Electronics & Communication Engineering",
    period: "2023 – Present",
    score: "CGPA: 8.25 / 10",
    logo: "/bit-logo.png"
  },
  {
    institution: "Kendriya Vidyalaya",
    location: "Hinoo, Ranchi, Jharkhand – 834002",
    degree: "Senior Secondary (Class XII – CBSE)",
    period: "Completed",
    score: "87.2%",
    logo: "/kvs-logo.svg"
  },
  {
    institution: "Kendriya Vidyalaya",
    location: "Hinoo, Ranchi, Jharkhand – 834002",
    degree: "Secondary School (Class X – CBSE)",
    period: "Completed",
    score: "83.4%",
    logo: "/kvs-logo.svg"
  }
];

export const certifications = [
  { title: "Develop Generative AI Applications", issuer: "IBM", logo: "/ibm-logo.svg" },
  { title: "RAG & Agentic AI", issuer: "IBM", logo: "/ibm-logo.svg" },
  { title: "Google AI Fundamentals", issuer: "Google", logo: "/google-logo.svg" },
  { title: "Agentic AI Certified Foundations Associate", issuer: "Oracle", logo: "/oracle-logo.svg" },
  { title: "AI for Data Analysis", issuer: "Google", logo: "/google-logo.svg" },
  { title: "Docker Essentials: A Developer Introduction", issuer: "IBM", logo: "/ibm-logo.svg" },
  { title: "The Ultimate Job Ready Data Science Course", issuer: "CodeWithHarry", logo: "/cwh-logo.svg" },
  { title: "GenAI Powered Data Analytics Job Simulation", issuer: "Tata Group", logo: "/tata-logo.svg" }
];

export const achievements = [
  "Solved 250+ DSA problems across LeetCode and takeUforward; completed LeetCode SQL 50.",
  "Merged Open Source Contribution into deepset-ai/haystack (PR #13755) for vector store metadata isolation."
];

export const leadership = [
  {
    role: "Engineering Team Lead",
    type: "team",
    tag: "ECG Architecture",
    description: "Coordinating ECG project architecture, team milestones, and end-to-end engineering development."
  },
  {
    role: "Technical Peer Mentor",
    type: "peer",
    tag: "Core Mentorship",
    description: "Mentoring junior students in Python, Data Structures & Algorithms, and Machine Learning foundations."
  },
  {
    role: "Sports & Chess Enthusiast",
    type: "sports",
    tag: "Competitions & Strategy",
    description: "School-level cricket and racing competition winner; avid chess player passionate about tactical calculation."
  }
];
