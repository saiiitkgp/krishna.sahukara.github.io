export const email = "krishsai.5733@gmail.com";
export const linkedIn =
  "https://www.linkedin.com/in/krishna-sai-sahukara-9b12a9167/";
export const github = "https://github.com/saiiitkgp";
export const resume = import.meta.env.BASE_URL + "Krishna-Sai-Sahukara.pdf";
export const summary =
  "I build AI agents, forecasting models and the pipelines that keep them running in production.";
export const jobs = [
  {
    company: "Hase & Igel GmbH",
    role: "AI Engineer",
    dates: "Jun 2024 — Present",
    location: "Oldenburg, Germany",
    detail:
      "I develop the Neutrum assistant and connect agents to backend services. I also build customer targeting and forecasting models, track experiments and test how agents choose tools.",
  },
  {
    company: "Fraunhofer IISB",
    role: "Research Assistant",
    dates: "Jun 2023 — Apr 2024",
    location: "Erlangen, Germany",
    detail:
      "I trained models to detect demagnetisation in electric motors. I automated experiments with Airflow and built a delivery pipeline for Docker-based IoT Edge modules.",
  },
  {
    company: "Siemens Energy",
    role: "Intern",
    dates: "Mar 2020 — Jul 2020",
    location: "",
    detail:
      "I worked on solar power and thermal load time series. I implemented DBSCAN in Python for one-dimensional data and developed tools to detect outliers and combine data sources.",
  },
];
export const education = [
  [
    "M.Sc.",
    "Artificial Intelligence and Data Science",
    "Technische Hochschule Deggendorf",
    "1.5",
    "I evaluated how new training data affected the accuracy of TableNet.",
  ],
  [
    "B.Eng.",
    "Internet of Things",
    "Technische Hochschule Deggendorf",
    "1.6",
    "I explored online learning for retail sales forecasts using Walmart store data.",
  ],
  [
    "B.Tech.",
    "Computer Science Engineering",
    "Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology",
    "9.21",
    "",
  ],
];
export const skills = [
  {
    title: "Agents & retrieval",
    tools: "LangChain, OpenAI, MCP, RAG, Pinecone, pgvector",
    use: "I connect language models to documents and backend tools so an assistant can look up an answer or carry out a request.",
    project: 0,
  },
  {
    title: "Machine learning",
    tools: "scikit-learn, pandas, NumPy, SHAP, PyTorch, TensorFlow",
    use: "I compare models on held-out data and use feature contributions to explain individual classifications.",
    project: 1,
  },
  {
    title: "Data & backend",
    tools: "Python, SQL, Java, Flask, FastAPI, REST APIs, PostgreSQL, dbt",
    use: "I turn raw inputs into repeatable data pipelines and make predictions available to other applications.",
    project: 2,
  },
  {
    title: "MLOps & cloud",
    tools: "Airflow, MLflow, Docker, Azure DevOps, AWS, CI/CD",
    use: "I automate training and package models with their dependencies, including for devices at the industrial edge.",
    project: 3,
  },
  {
    title: "Evaluation & tracing",
    tools: "pytest, DeepEval, Langfuse, MLflow",
    use: "I follow agent traces and test three things separately. Did retrieval find the right context? Was the answer useful? Did the agent call the right tool?",
    project: 0,
  },
];
export const projects = [
  {
    title: "Conversational AI",
    field: "Agent systems",
    company: jobs[0].company,
    question: "How can one assistant answer a question and act on a request?",
    brief:
      "Neutrum users need help understanding services and working with them. A question about a feature calls for documentation. A request to use it can require a backend action.",
    approach:
      "I built a retrieval assistant and a multi-agent application using LangChain and OpenAI models. I exposed service functions through MCP servers and REST APIs.",
    challenge:
      "A fluent answer can hide a bad retrieval or an incorrect tool call. I used Langfuse to inspect the execution path and pytest with DeepEval to check context, answer quality and tool selection separately.",
    outcome:
      "Users can ask about Neutrum services in natural language. The team can trace tool calls and rerun representative questions after changes.",
    steps: [
      [
        "Knowledge",
        "I split service documents into chunks, generated embeddings and indexed them in Pinecone.",
      ],
      [
        "Retrieval",
        "The assistant looks up passages relevant to the question to ground its response.",
      ],
      [
        "Tools",
        "For requests that need action, agents can call registered functions through MCP and REST.",
      ],
      [
        "Checks",
        "Traces record the path through the system. Automated checks compare the result and tool choice with expectations.",
      ],
    ],
  },
  {
    title: "Customer potential",
    field: "Explainable ML",
    company: jobs[0].company,
    question: "Which companies should a sales team approach first, and why?",
    brief:
      "For Neutrum Kundenfinder, the challenge was to turn financial, regional and industry data into a short list of potential customers that people could understand.",
    approach:
      "I worked with stakeholders to define three levels of potential. I built a training pipeline to tune and compare Random Forest and Gradient Boosting classifiers.",
    challenge:
      "Teams needed to understand what influenced a particular prediction. I used SHAP to show how features contributed and MLflow to keep comparisons reproducible.",
    outcome:
      "The system classifies companies by high, medium or low potential and produces explanations alongside versioned models.",
    steps: [
      [
        "Inputs",
        "I combined financial data, regional statistics and NACE industry classifications.",
      ],
      [
        "Training",
        "The pipeline searches model settings and compares classifiers with cross-validation.",
      ],
      [
        "Tracking",
        "MLflow records experiments and model versions for later comparison.",
      ],
      [
        "Explanation",
        "SHAP attributes a prediction to the factors that pushed the score up or down.",
      ],
    ],
  },
  {
    title: "Recurring forecasts",
    field: "Time series",
    company: jobs[0].company,
    question:
      "How well does a monthly forecast hold up further into the future?",
    brief:
      "Energy portfolio and labour market planning need fresh forecasts at regular intervals. A model that performs well next month may be less reliable several months out.",
    approach:
      "I built automated forecasting pipelines, compared statistical and ensemble methods and scheduled periodic retraining.",
    challenge:
      "A single aggregate error can disguise differences across time horizons. I compared mean absolute percentage error (MAPE) over short and long horizons.",
    outcome:
      "The pipelines produce updated monthly forecasts with a repeatable way to compare model quality over different planning horizons.",
    steps: [
      ["Series", "Prepare historical observations for each forecasting task."],
      [
        "Models",
        "Compare ARIMA, seasonal ARIMA, regression and ensemble methods.",
      ],
      [
        "Horizons",
        "Evaluate percentage error at short and long forecast horizons.",
      ],
      [
        "Refresh",
        "Generate predictions monthly and retrain the models periodically.",
      ],
    ],
  },
  {
    title: "Motor fault detection",
    field: "Industrial AI",
    company: jobs[1].company,
    question:
      "Can sensor data reveal when an electric motor is losing magnetisation?",
    brief:
      "At Fraunhofer IISB, I studied how to identify demagnetisation faults from experimental sensor data and run the resulting detector on edge devices.",
    approach:
      "I prepared the datasets, reduced the sensor features with principal component analysis (PCA) and trained a support vector machine (SVM) to classify faults.",
    challenge:
      "Research experiments and deployment had different requirements. I automated the experimental workflow in Apache Airflow and packaged the detector as a Docker module.",
    outcome:
      "The work produced a repeatable fault-detection pipeline and an Azure DevOps build and deployment path for IoT Edge.",
    steps: [
      [
        "Sensors",
        "Preprocess industrial sensor readings from motor experiments.",
      ],
      ["PCA", "Transform correlated measurements into principal components."],
      [
        "SVM",
        "Train and validate a classifier to distinguish fault conditions.",
      ],
      [
        "IoT Edge",
        "Build the module as a Docker image and deliver it with Azure DevOps.",
      ],
    ],
  },
];
