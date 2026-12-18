import { foodBridgeStudy } from "@/data/case-studies/foodbridge";
import { linfolioStudy } from "@/data/case-studies/linfolio";
import { wajbatiStudy } from "@/data/case-studies/wajbati";
import { wastaStudy } from "@/data/case-studies/wasta";
import { nemouwStudy } from "@/data/case-studies/nemouw";
import type { ProjectsContent } from "@/types";

/** The first card leads the grid. Cards without a `study` stay summaries. */
export const projectsContent: ProjectsContent = {
  title: "Projects",
  subtitle: "Started with a problem, ended up with a product",
  actionLabel: "View case study",
  items: [
    {
      id: "nemouw",
      title: "Nemouw",
      eyebrow: "Co-founder · Pre-launch",
      description:
        "Specialist-discovery platform I am co-founding. I build the Spring Boot backend, and my co-founder owns the frontend.",
      highlights: [
        "Refresh tokens are single-use, so a reused token ends the whole session, and a suspension applies on the next request.",
        "Found a flaw in my own auth audit: normalizing passwords before hashing made different passwords collapse into one hash. They are now hashed exactly as typed.",
      ],
      image: {
        src: "/images/projects/nemouw.png",
        alt: "Nemouw project cover",
      },
      tech: ["spring", "postgresql", "docker"],
      study: nemouwStudy,
    },
    {
      id: "linfolio",
      title: "Linfolio",
      eyebrow: "Backend engineer · Codendot",
      description:
        "Profile and mini-website builder with nearly 500 customers. I owned its authentication and moved about 80,000 rows of production data to a redesigned schema.",
      image: {
        src: "/images/projects/linfolio.png",
        alt: "Linfolio project cover",
      },
      tech: ["php", "yii", "mysql", "vue"],
      study: linfolioStudy,
    },
    {
      id: "foodbridge",
      title: "FoodBridge",
      eyebrow: "Backend developer · LASeR",
      description:
        "Matches surplus restaurant food with charities. I built the Django backend APIs and trained the deep learning matching model, lifting its accuracy from 30% to 88%.",
      image: {
        src: "/images/projects/foodbridge.png",
        alt: "FoodBridge project cover with a bridge over a river",
      },
      tech: ["django", "python"],
      study: foodBridgeStudy,
    },
    {
      id: "wasta",
      title: "Wasta",
      eyebrow: "Backend team lead · Senior project",
      description:
        "Connects job seekers with employers. I led the backend: API schema, REST endpoints and authentication.",
      image: {
        src: "/images/projects/wasta.jpeg",
        alt: "Wasta project cover with connected profile cards",
      },
      tech: ["nodejs", "mongodb"],
      study: wastaStudy,
    },
    {
      id: "wajbati",
      title: "Wajbati",
      eyebrow: "ML engineer · Zaka AI training",
      description:
        "RAG dietary chatbot with personalized recommendations. I prepared 100K+ recipe records and fine-tuned the models under GPU limits.",
      image: {
        src: "/images/projects/wajbati.jpg",
        alt: "Wajbati project cover with chat bubbles",
      },
      tech: ["python", "rag"],
      study: wajbatiStudy,
    },
  ],
};
