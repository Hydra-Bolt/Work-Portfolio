interface WorkExperience {
  id: number;
  company: string;
  position: string;
  duration: string;
  startDate: string;
  endDate: string;
  location: string;
  description: string[];
  technologies?: string[];
  achievements?: string[];
}

const WORK_EXPERIENCE: WorkExperience[] = [
    {
        id: 1,
        company: "TekRevol",
        position: "AI Developer Intern",
        duration: "March - April 2025",
        startDate: "2025-03",
        endDate: "2025-04",
        location: "Remote",
        description: [
            "Built a localized fine-tuning pipeline for LLMs, improving training efficiency.",
            "Optimized GPU usage with Unsloth to enable efficient LoRA training on limited hardware.",
            "Developed autonomous AI agents and document-driven assistants with secure RAG pipelines.",
            "Implemented a scalable backend using FastAPI and Supabase."
        ],
        technologies: ["LLMs", "Unsloth", "LoRA", "RAG", "Supabase", "FastAPI", "AI Agents"],
        achievements: ["40% training efficiency boost", "4x GPU usage improvement", "85% accuracy in market research"]
    },
    {
        id: 2,
        company: "National Center of Artificial Intelligence (NCAI)",
        position: "AI Research Intern",
        duration: "September 2024 - March 2025",
        startDate: "2024-09",
        endDate: "2025-03",
        location: "Karachi, Pakistan",
        description: [
            "Designed real-time decision systems that significantly reduced analysis latency.",
            "Implemented model monitoring and rollback frameworks to ensure high reliability.",
            "Built visualization dashboards and optimized edge deployments to cut inference costs.",
            "Worked on LiDAR-based parking detection using convolutional networks."
        ],
        technologies: ["Machine Learning", "Computer Vision", "LiDAR", "Edge Computing", "Real-time Systems", "Data Visualization"],
        achievements: ["85% latency reduction", "99.9% system reliability", "65% cost reduction", "40% decision-making improvement"]
    },
    {
        id: 3,
        company: "Freelancing (Fiverr/Upwork)",
        position: "AI Engineer & Full-Stack Developer",
        duration: "November 2022 - Present",
        startDate: "2022-11",
        endDate: "Present",
        location: "Remote",
        description: [
            "Fine-tuned 20+ LLMs and applied prompt engineering for domain tasks.",
            "Built conversational agents and autonomous workflows with vector DBs.",
            "Implemented NLP pipelines and secure REST integrations with monitoring."
        ],
        technologies: ["GPT-4", "LLama", "Falcon", "LangChain", "Pinecone", "ChromaDB", "FAISS", "NLP", "REST APIs"],
        achievements: ["20+ LLM fine-tuning projects", "90% accuracy rate", "50% API cost reduction", "85% retrieval accuracy improvement", "98% uptime"]
    }
];

export default WORK_EXPERIENCE;
export type { WorkExperience };
