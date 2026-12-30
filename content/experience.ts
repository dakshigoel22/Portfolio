export type Role = { role: string; company: string; start: string; end?: string; location: string; logo: string; points: string[]; stack: string[] };

// Newest first. Dates are YYYY-MM.
export const EXPERIENCE: Role[] = [
  {
    "role": "Teaching Assistant",
    "company": "University of Maryland",
    "start": "2026-02",
    "location": "College Park, MD",
    "logo": "/images/logos/umd.png",
    "points": [
      "Assisting and grading 30+ students for Introduction to Data Science in the Computer Science department."
    ],
    "stack": [
      "Python",
      "Data Science",
      "Jupyter"
    ]
  },
  {
    "role": "AI Product Associate",
    "company": "The Real Brokerage",
    "start": "2024-12",
    "location": "Florida (Remote)",
    "logo": "/images/logos/real.png",
    "points": [
      "Optimized a hybrid vector search and reranking strategy, increasing retrieval accuracy by 11%.",
      "Analyzed 10K+ real-time conversations using LangFuse to diagnose intent routing failures, collaborating with PMs.",
      "Won AI Hackathon (among 200+ employees) by building a data annotation tool to accelerate model training."
    ],
    "stack": [
      "LangFuse",
      "GPT-4",
      "RAG",
      "Vector Search",
      "Docker",
      "Datadog",
      "Prompt Engineering"
    ],
    "end": "2025-08"
  },
  {
    "role": "AI Developer",
    "company": "Mozrest",
    "start": "2023-12",
    "location": "London (Remote)",
    "logo": "/images/logos/mozrest.png",
    "points": [
      "Architected an agentic chatbot using GPT-3.5 Turbo and LangGraph for restaurant booking, integrated Stripe payment gateway, deployed on AWS.",
      "Created a restaurant review response generation chatbot using few-shot prompting on GPT-3.5, deployed via AWS Lambda.",
      "Built a restaurant sales forecasting model using ARIMA and LSTM, achieving RMSE 7.2 on 50+ daily bookings."
    ],
    "stack": [
      "Python",
      "LangGraph",
      "AWS Lambda",
      "AWS SageMaker",
      "ARIMA",
      "LSTM",
      "FastAPI"
    ],
    "end": "2024-12"
  },
  {
    "role": "AI Innovation Intern",
    "company": "Infineon",
    "start": "2023-07",
    "location": "Bangalore, India",
    "logo": "/images/logos/infineon.svg",
    "points": [
      "Developed RAG pipeline for QnA on semiconductor datasheets using LLaMA-13B + FAISS, achieving 0.65 BLEU score.",
      "Implemented T5 transformer and performed recursive chunking for translation and summarization on semiconductor data."
    ],
    "stack": [
      "RAG",
      "FAISS",
      "LLaMA",
      "FastAPI",
      "Transformers"
    ],
    "end": "2023-12"
  },
  {
    "role": "Machine Learning Intern",
    "company": "LTIMindtree",
    "start": "2023-05",
    "location": "Bangalore, India",
    "logo": "/images/logos/lti.png",
    "points": [
      "Implemented LLaMA-2 13B for code generation on scraped Snowpark data, reducing hallucinations by 38%.",
      "Built a Streamlit chatbot interface and integrated it with FastAPI, increasing user engagement by 20%."
    ],
    "stack": [
      "LLaMA-2",
      "Streamlit",
      "FastAPI",
      "HuggingFace",
      "BeautifulSoup"
    ],
    "end": "2023-07"
  }
];

const month = (d: string) => new Date(`${d}-15`).toLocaleString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
export const period = (r: Role) => `${month(r.start)} to ${r.end ? month(r.end) : "now"}`;
