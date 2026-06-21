// ============================================================
// Portfolio Data — Single source of truth for all content
// ============================================================

const portfolioData = {

  // ── Personal Info ──────────────────────────────────────────
  personal: {
    name: "Abhinav Sharma",
    title: "B.E. Computer Science Engineering (AI & ML)",
    university: "Chitkara University, Punjab",
    tagline: "B.E. AI & ML student passionate about intelligent systems, data analysis, and software development, with experience in programming languages and modern development frameworks.",
    focus: [
      "Machine Learning & AI",
      "Software Development",
      "Data Analytics",
      "Problem Solving"
    ],
    email: "as0673505@gmail.com",
    phone: "+91 82198 04600",
    location: "Chandigarh, India",
    github: "https://github.com/abhinavsharma",
    linkedin: "https://linkedin.com/in/abhinavsharma",
    resume: "assets/resume.pdf"
  },

  // ── Metrics ────────────────────────────────────────────────
  metrics: [
    { value: 2, label: "Projects Built",      icon: "code-2" },
    { value: 9, label: "Core Skills",          icon: "layers" },
    { value: 3, label: "Certifications",      icon: "award" },
    { value: 3, label: "Languages Spoken",    icon: "globe" }
  ],

  // ── Tech Stack ─────────────────────────────────────────────
  techStack: {
    languages: [
      {
        name: "Python",
        level: 90,
        description: "Primary language for ML modeling, data preprocessing, and web applications. Experienced with NumPy, Pandas, scikit-learn, and Django.",
        projects: ["Movie Recommender", "AI Narrative Reframer"]
      },
      {
        name: "C++",
        level: 85,
        description: "Core language for data structures, algorithms, and high-performance competitive programming.",
        projects: ["Problem Solving Core"]
      },
      {
        name: "Java",
        level: 80,
        description: "Solid foundation in object-oriented programming concepts and algorithm implementations.",
        projects: ["Problem Solving Core"]
      },
      {
        name: "Rust",
        level: 60,
        description: "System-level coding and understanding of memory safety without garbage collection.",
        projects: ["Systems Projects"]
      }
    ],
    frontend: [
      {
        name: "Frontend Development",
        level: 80,
        description: "Creating modular, accessible, and responsive user interfaces with HTML5, CSS3, and modern layouts.",
        projects: ["AI Narrative Reframer", "Portfolio Website"]
      }
    ],
    backend: [
      {
        name: "Django",
        level: 85,
        description: "Full-featured MVC web framework. Built narrative reframing application backend, routing, and user session management.",
        projects: ["AI Narrative Reframer"]
      },
      {
        name: "REST APIs",
        level: 80,
        description: "Connecting user interfaces with underlying machine learning pipelines and third-party LLM services.",
        projects: ["AI Narrative Reframer"]
      }
    ],
    database: [
      {
        name: "DBMS",
        level: 80,
        description: "Database management systems design, query optimization, normalization, and relational storage mappings.",
        projects: ["AI Narrative Reframer"]
      }
    ],
    tools: [
      {
        name: "Machine Learning",
        level: 88,
        description: "Applying text vectorization, dimension reduction, neural networks, and similarity metrics to extract predictions.",
        projects: ["Movie Recommender"]
      },
      {
        name: "Data Analytics",
        level: 85,
        description: "Cleaning and processing raw metadata, extracting statistics, and building predictive analytic features.",
        projects: ["Movie Recommender"]
      },
      {
        name: "Problem Solving",
        level: 90,
        description: "Rigorous training in data structures and algorithmic complexity. Recognized Stage 2 Candidate at AlgoUniversity.",
        projects: ["AlgoUniversity Stage 2", "Problem Solving Core"]
      }
    ]
  },

  // ── Projects (Centerpiece) ─────────────────────────────────
  projects: [
    {
      id: "movie-recommender",
      name: "Movie Recommender",
      fullName: "Personalized Movie Recommendation System",
      tagline: "Content-based recommender using TF-IDF and SVD matrix factorization on movie metadata",
      problem: "Users experience selection paralysis when looking for movies, while simplistic keyword matchers fail to capture deeper thematic and semantic relationships between films.",
      features: [
        "Metadata extraction aggregating overview text, genres, and keywords",
        "TF-IDF Vectorizer to extract semantic token frequencies",
        "Singular Value Decomposition (SVD) for matrix factorization and latent factor extraction",
        "Real-time Cosine Similarity computations for highly accurate recommendation lists",
        "Vectorized calculations ensuring rapid retrieval of similar titles"
      ],
      techStack: ["Python", "Machine Learning", "Data Analytics", "Scikit-learn"],
      architecture: "Content-based analytical pipeline. Raw metadata is cleaned and consolidated in Pandas, vectorized via Scikit-learn's TF-IDF, compressed using Truncated SVD, and indexed to compute pairwise cosine similarities dynamically.",
      challenges: [
        "High-dimensional sparse matrices generated by TF-IDF, leading to memory overhead and slow query speeds.",
        "Cold-start issues for new movies with sparse description text."
      ],
      solutions: [
        "Implemented Truncated SVD matrix factorization to compress the high-dimensional sparse representations into dense, lower-dimensional latent factor vectors.",
        "Implemented fallback weighting algorithms leveraging genre matching profiles when description text is insufficient."
      ],
      timeline: "Sep 2024 – Nov 2024",
      duration: "3 months",
      github: "https://github.com/abhinavsharma/movie-recommendation-system",
      demo: "https://github.com/abhinavsharma/movie-recommendation-system",
      color: "#6366f1",
      caseStudy: {
        objective: "Build an efficient, CPU-friendly content-based movie recommender that utilizes modern natural language vectorization and matrix decomposition methods to identify thematic matches.",
        systemDesign: "The pipeline consists of: metadata parser -> text processor -> TF-IDF feature builder -> Truncated SVD dimensionality reducer -> Cosine similarity indexer -> recommendations serving layer.",
        databaseDesign: "Utilized local cached feather/parquet formats for rapid vector loading, avoiding traditional database query overhead for mathematical operations.",
        techSelection: "Python for its superior numeric and data science libraries. Scikit-learn to handle standardized preprocessing pipelines and SVD. NumPy for low-level vector operations.",
        implementation: "Phase 1: Feature collection from raw CSV files. Phase 2: Metadata tokenization and clean-up. Phase 3: Building the TF-IDF representation matrix. Phase 4: Training the SVD model to extract latent dimensions. Phase 5: Creating the recommendations retrieval function.",
        futureImprovements: [
          "Incorporate collaborative filtering to blend user review scores with content similarities.",
          "Expose the recommender as a high-performance REST API using FastAPI.",
          "Add support for real-time dataset expansion via web scraping engines."
        ]
      }
    },
    {
      id: "narrative-reframer",
      name: "AI Narrative Reframer",
      fullName: "AI-Powered Narrative Reframing System",
      tagline: "Translates personal journal entries into empowering first-person cinematic stories using LLMs",
      problem: "Traditional journal writing helps capture thoughts but does not guide the writer on cognitive reframing, which is vital for building resilience and viewing events from empowering perspectives.",
      features: [
        "First-person text transformation engine translating journal logs to cinematic narratives",
        "Generative pipeline powered by LLM API endpoints with custom prompting structures",
        "Controllable parameters allowing user adjustments to narrative tone, style, and creativity levels",
        "Secure Django backend framework managing user sessions and request routing",
        "Responsive, modern glassmorphism frontend interface for entry creation and reading"
      ],
      techStack: ["Django", "Python", "REST APIs", "Frontend Development", "DBMS"],
      architecture: "Model-View-Template (MVT) architecture. Django handles session tracking and relays structured narrative prompts to external generative LLM APIs via REST endpoints. The responsive UI uses async Javascript to display real-time text typewriter animations.",
      challenges: [
        "Ensuring LLM output adheres strictly to positive, resilient reframing parameters without tone drift.",
        "Managing latency from LLM APIs to prevent server-side blockages and maintain UI responsiveness."
      ],
      solutions: [
        "Structured strict system instructions, few-shot prompt examples, and parameter constraints (temperature and top-p).",
        "Developed an asynchronous frontend fetch loading flow with typing states, preventing thread lockups and visual freezes."
      ],
      timeline: "Dec 2024 – Feb 2025",
      duration: "3 months",
      github: "https://github.com/abhinavsharma/ai-narrative-reframing",
      demo: "https://github.com/abhinavsharma/ai-narrative-reframing",
      color: "#06b6d4",
      caseStudy: {
        objective: "Develop a functional Django-based web application that connects cognitive journaling techniques with modern LLMs to dynamically generate therapeutic, cinematic stories.",
        systemDesign: "Client-server architecture: Vanilla JS frontend -> Django views (session, routing, API orchestration) -> REST client (LLM API interactions) -> SQLite DB (session storage and user configurations).",
        databaseDesign: "Relational database models mapping sessions to entries, generated narratives, settings (tone, complexity), and timestamps.",
        techSelection: "Django for its ready-made security features, session tracking, and ORM. Python for direct API client integrations. CSS variables and modern HTML5 tags for a light, responsive theme.",
        implementation: "Phase 1: Database models and Django setup. Phase 2: Building the API connector module. Phase 3: Drafting and refining system prompt engineering. Phase 4: Constructing the responsive glassmorphism client views. Phase 5: Formatting and optimizing the async story load animations.",
        futureImprovements: [
          "Introduce local, private model inference (e.g. Llama-3 running on user machine) to guarantee complete diary privacy.",
          "Add audio dictation capabilities for hands-free journaling.",
          "Implement visual storyboards using AI image generation APIs based on the reframed text."
        ]
      }
    }
  ],

  // ── Achievements ───────────────────────────────────────────
  achievements: [
    {
      title: "ATF 2025 Candidate",
      subtitle: "AlgoUniversity Stage 2",
      description: "Selected as a Stage 2 Candidate in ATF 2025, validating core strengths in advanced data structures, complex algorithms, and analytical problem-solving.",
      verifyLink: "",
      date: "2025",
      icon: "trophy"
    },
    {
      title: "Sports Analytics Foundations",
      subtitle: "University of Michigan (Coursera)",
      description: "Mastered data representation, modeling, and analytical structures to evaluate performance trends in sports using quantitative methods.",
      verifyLink: "",
      date: "2024",
      icon: "bar-chart-2"
    },
    {
      title: "Creative Thinking Tools",
      subtitle: "Imperial College London (Coursera)",
      description: "Acquired systematic problem-solving frameworks, cognitive tools, and idea generation methods to guide success and leadership.",
      verifyLink: "",
      date: "2024",
      icon: "brain"
    }
  ],

  // ── Learning Journey ───────────────────────────────────────
  learningJourney: [
    {
      skill: "Core Engineering Foundations",
      period: "Aug 2024",
      milestone: "B.E. CSE AI & ML Starts",
      description: "Began academic training at Chitkara University, Punjab. Deepened mastery in Python, C++, Java, and DBMS."
    },
    {
      skill: "Machine Learning & Math",
      period: "Oct 2024",
      milestone: "Movie Recommendation System",
      description: "Applied TF-IDF vectorization and Singular Value Decomposition (SVD) matrix algorithms on high-dimensional text metadata."
    },
    {
      skill: "Full Stack Web Apps",
      period: "Dec 2024",
      milestone: "AI Narrative Reframer",
      description: "Integrated generative LLM APIs with Django backends, building responsive, user-controlled storytelling platforms."
    },
    {
      skill: "Advanced Algorithms",
      period: "Jan 2025",
      milestone: "AlgoUniversity ATF 2025",
      description: "Qualified for Stage 2 candidate status, solving competitive programming challenges and benchmarking complex data structures."
    },
    {
      skill: "Analytical & Creative Foundations",
      period: "Mar 2025",
      milestone: "Global Certifications",
      description: "Completed specialization courses from University of Michigan (Sports Analytics) and Imperial College London (Creative Thinking)."
    },
    {
      skill: "Next-Gen Intelligent Systems",
      period: "Current Focus",
      milestone: "AI/ML Specialization",
      description: "Continuing studies at Chitkara University (expected grad 07/2028), developing responsive ML pipelines and data-driven systems."
    }
  ],

  // ── GitHub Stats ───────────────────────────────────────────
  github: {
    username: "abhinavsharma",
    totalRepos: 15,
    topLanguages: [
      { name: "Python",    percentage: 55, color: "#3572A5" },
      { name: "C++",       percentage: 25, color: "#f34b7d" },
      { name: "Java",      percentage: 12, color: "#b07219" },
      { name: "HTML/CSS",  percentage: 8,  color: "#e34c26" }
    ],
    pinnedRepos: [
      { name: "movie-recommendation-system", description: "Content-based movie recommendation system using TF-IDF and SVD matrix factorization on metadata", language: "Python", languageColor: "#3572A5", stars: 5, forks: 1 },
      { name: "ai-narrative-reframer", description: "Django application reframing journal logs into empowering stories using LLM API pipelines", language: "Python", languageColor: "#3572A5", stars: 6, forks: 2 },
      { name: "dsa-solutions", description: "Data structures and algorithm solutions in C++ and Java", language: "C++", languageColor: "#f34b7d", stars: 4, forks: 0 },
      { name: "portfolio-website", description: "Personal recruiter-focused developer portfolio featuring Three.js particles and an interactive skill graph", language: "JavaScript", languageColor: "#f1e05a", stars: 2, forks: 0 }
    ]
  },

  // ── Resume Data ────────────────────────────────────────────
  resume: {
    education: {
      degree: "B.E. in Computer Science Engineering (AI & ML)",
      university: "Chitkara University, Punjab",
      period: "08/2024 – 07/2028",
      status: "Pursuing (Rajpura)"
    },
    skills: {
      languages: ["Python", "C++", "Java", "Rust"],
      frontend: ["Frontend Development", "HTML", "CSS", "JavaScript"],
      backend: ["Django", "REST APIs"],
      database: ["DBMS"],
      ml: ["Machine Learning", "Data Analytics", "Scikit-learn", "NumPy", "Pandas"],
      tools: ["Problem Solving", "VS Code", "Jupyter Notebook", "Git", "GitHub"]
    },
    certifications: [
      "ATF 2025: Stage 2 Candidate — AlgoUniversity",
      "Foundations of Sports Analytics: Data, Representation, and Models in Sports — University of Michigan",
      "Creative Thinking Tools for Success and Leadership — Imperial College London"
    ]
  }
};
