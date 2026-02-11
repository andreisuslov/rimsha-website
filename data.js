const DATA = {
  meta: {
    title: "Rimsha Kayastha",
    description: "Rimsha Kayastha — Software Engineer. Research enthusiast passionate about data and technology in healthcare.",
  },

  nav: {
    name: "Rimsha Kayastha",
    href: "/",
  },

  hero: {
    heading: "Hi, I'm Rimsha",
    text: "A software engineer always striving to discover more of herself. Research enthusiast with a passion for applying data and technology to improve various industries, particularly healthcare.",
    image: {
      src: "rimsha.png",
      alt: "Photo of Rimsha Kayastha",
    },
  },

  about: {
    summary: [
      { type: "text", value: "Committed to projects that push the boundaries of human understanding and continuous self-improvement. Currently learning:" },
    ],
    learning: [
      "Machine learning solutions using R programming language",
      "French language proficiency",
    ],
  },

  personalProjects: {
    heading: "Personal Projects",
    items: [
      {
        name: "Alzheimer's Detection",
        description: "Predicts Alzheimer's based on age, years of education, Socioeconomic Status, Mini Mental State Examination, Clinical Dementia Rating, estimated Total Intracranial Volume, normalized Whole Brain Volume, and Atlas Scaling Factor.",
        github: "https://github.com/rimshaTest/Alzheimers-Detection",
        tags: ["Machine Learning", "Healthcare", "Python"],
      },
      {
        name: "PaperBites",
        description: "An app that uses AI to convert research papers into TikTok-like format for easy knowledge-gain.",
        live: "https://paperbites-frontend.onrender.com",
        github: "https://github.com/rimshaTest/PaperBites",
        tags: ["AI", "Full Stack", "NLP"],
      },
      {
        name: "Job Assistant",
        description: "A web app that scans users' resumes and automates job applications to relevant positions with a rebuilt parse-able resume.",
        live: "https://applicant-mayb.onrender.com",
        github: "https://github.com/rimshaTest/Applicant",
        tags: ["Automation", "Full Stack", "NLP"],
      },
    ],
  },

  courseProjects: {
    heading: "Course Projects",
    items: [
      {
        name: "Accented ASR",
        course: "Advanced Perception",
        description: "Assessing Wav2vec 2.0's ASR performance on accented English from Mozilla Common Voice, and optimizing its finetuning using LORA Adapters.",
        github: "https://github.com/rimshaTest/Accented-English-Speech-Recognition",
        tags: ["Wav2vec 2.0", "LORA Adapters", "Python"],
      },
      {
        name: "Multi-level Summarization",
        course: "Data Science Capstone",
        description: "Implementing and finetuning a base BART model for summarizing and simplifying biomedical research papers.",
        github: "https://github.com/Niloofark/Multi-Level-Text-Summarization-and-Simplification-with-BART",
        tags: ["BART", "NLP", "Machine Learning"],
      },
      {
        name: "EMUTIVO",
        course: "Research",
        description: "Data science research project that aimed to train machine learning models to detect mental health issues like depression and anxiety using mobile sensors and survey data.",
        github: "https://github.com/rkayastha98/IEEEjBHI2020",
        tags: ["Machine Learning", "Mobile Sensors", "Data Analysis"],
      },
      {
        name: "MassWeatherHub",
        course: "Intro to Data Management",
        description: "Weather dashboard specific for Massachusetts that shows historical and forecasted weather conditions through interactive visualizations.",
        github: "https://github.com/rimshaTest/DS5110-Final-Project",
        tags: ["Data Visualization", "Python", "Web Development"],
      },
      {
        name: "Fake News NLP",
        course: "Supervised Machine Learning",
        description: "Develop a machine learning model using optimized combinations of pre-trained BERT model and classification models like logistic regression and K-nearest Neighbors.",
        github: "https://github.com/rimshaTest/Fake-News-NLP",
        tags: ["BERT", "NLP", "Logistic Regression", "KNN"],
      },
      {
        name: "Bomberman and Connect4",
        course: "Artificial Intelligence",
        description: "Two games developed based on AI techniques for gameplay.",
        github: "https://github.com/rkayastha98/CS4341-projects",
        tags: ["AI", "Game Development", "Python"],
      },
      {
        name: "Task Manager",
        course: "WebWare",
        description: "Website intended to help users manage their to-do lists.",
        github: "https://github.com/rkayastha98/final-project",
        tags: ["Web Development", "Full Stack"],
      },
      {
        name: "Writer's Apprentice",
        course: "Human-Computer Interaction",
        description: "An app meant to help users who are writers \u2014 a complete tool that helps them map out their stories and characters for easy story-building.",
        github: "https://github.com/rkayastha98/WritersApprentice",
        tags: ["Web/Mobile", "HCI", "UI/UX"],
      },
    ],
  },

  publications: {
    heading: "Publications",
    items: [
      {
        title: "EMU: Early Mental Health Uncovering Framework and Dataset",
        authors: "M. Tlachac, E. Toto, J. Lovering, R. Kayastha, N. Taurich, E. Rundensteiner",
        venue: "2021 20th IEEE International Conference on Machine Learning and Applications (ICMLA)",
        location: "Pasadena, CA, USA",
        year: 2021,
        pages: "1311-1318",
        doi: "https://doi.org/10.1109/ICMLA52953.2021.00213",
      },
      {
        title: "StudentSADD: Rapid Mobile Depression and Suicidal Ideation Screening of College Students during the Coronavirus Pandemic",
        authors: "M. L. Tlachac, R. Flores, M. Reisch, R. Kayastha, N. Taurich, V. Melican, C. Bruneau, H. Caouette, J. Lovering, E. Toto, E. A. Rundensteiner",
        venue: "Proceedings of the ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies",
        year: 2022,
        volume: "6(2), Article 76, pp. 1-32",
        doi: "https://doi.org/10.1145/3534604",
      },
    ],
  },

  contact: {
    heading: "Get in touch",
    text: "I am always available for exciting discussions and collaboration opportunities.",
    location: "Cambridge, MA",
    socials: [
      {
        name: "GitHub",
        url: "https://github.com/rimshaTest",
        icon: "github",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/rimsha-kayastha-041a45123/",
        icon: "linkedin",
      },
    ],
  },
};
