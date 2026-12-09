/**
 * All site content lives here. Edit this file to update the site;
 * the pages only decide how things look.
 */
import type { ReactNode } from "react";
import { TextLink } from "../components/TextLink";

export type LinkItem = { label: string; href: string };

export const profile = {
  name: "Yeonwoo Seo",
  email: "yws0322@kaist.ac.kr",
  tagline:
    "I work on robot learning, multimodal learning, and biomedical imaging.",
  photo: "/profile.jpg",
  links: {
    github: "https://github.com/yws0322",
    linkedin: "https://www.linkedin.com/in/yeonwoo-seo-8950372bb",
  },
};

export const bio: ReactNode[] = [
  <>
    I'm a master's student in Prof. Jong Chul Ye's{" "}
    <TextLink href="https://bispl-website.github.io/">BISPL Lab</TextLink> at{" "}
    <TextLink href="https://gsai.kaist.ac.kr/">KAIST AI</TextLink>, which I
    joined in September 2026 after studying Computer Science and Engineering at Korea University.
    My research spans robot learning and biomedical imaging, connected by an interest in
    representations that generalize beyond a single task. In robotics, I work on
    vision-language-action policies, focusing on decomposing demonstrations into reusable actions
    that can be recombined for new behaviors. In biomedical imaging, I've mainly worked on
    multimodal prediction, combining medical images with clinical and molecular data to anticipate
    outcomes such as cancer recurrence.
  </>,
  <>
    Before KAIST AI, I spent 2025–2026 as a research intern at the Wang Lab, University of Toronto,
    advised by Dr. Jun Ma. There I worked on 3D biomedical imaging and multimodal learning for
    medical data, and helped organize international medical imaging challenges.
  </>,
];

export type NewsItem = { date: string; content: ReactNode };

export const news: NewsItem[] = [
  {
    date: "Dec 2026",
    content: (
      <>
        <TextLink href="https://arxiv.org/abs/2612.05023">
          Learning Reusable Actions from Demonstrations via Sparse Coding
        </TextLink>{" "}
        is now on arXiv.
      </>
    ),
  },
  {
    date: "Nov 2026",
    content: (
      <>
        <TextLink href="https://arxiv.org/abs/2611.35228">
          CryoDINO: A Generalizable 3D Foundation Model for Cryo-Electron Tomography
        </TextLink>{" "}
        is now on arXiv.
      </>
    ),
  },
  {
    date: "Oct 2026",
    content: (
      <>
        <TextLink href="https://arxiv.org/abs/2610.02832">
          FastOPD: On-Policy Distillation for Lightweight VLA Deployment
        </TextLink>{" "}
        is now on arXiv.
      </>
    ),
  },
  {
    date: "Sep 2026",
    content: "Started my M.S. at KAIST AI in Prof. Jong Chul Ye's BISPL Lab.",
  },
  {
    date: "Aug 2026",
    content: (
      <>
        Our solution appears in the{" "}
        <TextLink href="https://arxiv.org/abs/2608.21497">CHIMERA Challenge overview paper</TextLink>{" "}
        on arXiv.
      </>
    ),
  },
  {
    date: "Apr 2026",
    content:
      "4th place at the ISBI 2026 CSV Challenge. Our paper MAGNET appears in the ISBI 2026 Challenge Papers track.",
  },
  {
    date: "Sep 2025",
    content:
      "2nd place (Task 1) and 4th place (Task 3) at the MICCAI 2025 CHIMERA Challenge.",
  },
  {
    date: "Apr 2025",
    content: "Joined the Wang Lab at the University of Toronto, advised by Dr. Jun Ma.",
  },
];

export type Publication = {
  id: string;
  title: string;
  /** Short name shown on the placeholder when there is no figure. */
  short: string;
  /** Mark equal contribution with a trailing "*". */
  authors: string[];
  authorNote?: string;
  venue: string;
  year: number;
  status?: string;
  image?: string;
  imageAlt?: string;
  topics: string[];
  links: LinkItem[];
};

export const publications: Publication[] = [
  {
    id: "sparse-actions",
    title: "Learning Reusable Actions from Demonstrations via Sparse Coding",
    short: "Sparse Actions",
    authors: ["Yeonwoo Seo*", "Jeongsol Kim*", "Yoojin Oh", "Jong Chul Ye"],
    venue: "arXiv preprint",
    year: 2026,
    image: "/papers/sparse-actions.webp",
    imageAlt:
      "Overview figure: demonstrations are decomposed into reusable action adapters that a router composes for a new task.",
    topics: ["Robot learning", "VLA"],
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2612.05023" },
      { label: "Project", href: "https://yws0322.github.io/reusable-actions/" },
    ],
  },
  {
    id: "cryodino",
    title: "CryoDINO: A Generalizable 3D Foundation Model for Cryo-Electron Tomography",
    short: "CryoDINO",
    authors: [
      "Ahmadreza Attarpour*",
      "Sumin Kim*",
      "Tony Xu",
      "Charles Chen",
      "Daphne Baron",
      "Ching-Yuan Yu",
      "Yeonwoo Seo",
      "Baidu Li",
      "Elnaz Khalili Samani",
      "Mohammad T. Mazhab-Jafari",
      "Maged Goubran",
      "Barry Rubin",
      "Jun Ma",
      "Bo Wang",
    ],
    venue: "arXiv preprint",
    year: 2026,
    image: "/papers/cryodino.webp",
    imageAlt:
      "CryoDINO pipeline: 1,658 raw tomograms are cut into over 425,000 3D patches for 3DINO self-supervised pretraining of a 3D ViT-L, which is then adapted for segmentation and particle detection.",
    topics: ["Foundation model", "3D imaging"],
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2611.35228" },
      { label: "Project", href: "https://cryodino.github.io/" },
      { label: "Code", href: "https://github.com/bowang-lab/CryoDINO" },
    ],
  },
  {
    id: "fastopd",
    title: "FastOPD: On-Policy Distillation for Lightweight VLA Deployment",
    short: "FastOPD",
    authors: [
      "Yoojin Oh*",
      "Jeongsol Kim*",
      "Yeonwoo Seo",
      "Jangho Park",
      "Seonghyun Jin",
      "Sunwoo Park",
      "Youngmin Kim",
      "Youngjun Jun",
      "Kyumin Choi",
      "Jong Chul Ye",
    ],
    venue: "arXiv preprint",
    year: 2026,
    image: "/papers/fastopd.webp",
    imageAlt:
      "FastOPD overview: flow-map architecture with a vision-language model and action expert, plus distillation and self-consistency losses.",
    topics: ["Robot learning", "Distillation"],
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2610.02832" },
      { label: "Project", href: "https://fastopd.github.io/" },
    ],
  },
  {
    id: "magnet",
    title:
      "MAGNET: Mask Guided Network with EMA Teacher for Joint Carotid Segmentation and Plaque Classification",
    short: "MAGNET",
    authors: ["Yeonwoo Seo*", "Minjun Youn*", "Yihan Kim*", "Lynn Y. Kim*", "Beomsu Kim", "Jongchul Ye"],
    venue: "ISBI",
    year: 2026,
    status: "Challenge Papers Track · 4th place, CSV Challenge",
    image: "/papers/magnet.webp",
    imageAlt:
      "MAGNET overview: a shared ConvNeXt encoder with view-specific U-Net decoders, a mask-guided classification head, and EMA-teacher semi-supervised training.",
    topics: ["Ultrasound", "Semi-supervised"],
    links: [
      { label: "Paper", href: "https://ieeexplore.ieee.org/document/11516016/" },
      { label: "Code", href: "https://github.com/lyyek/CSV2026" },
      { label: "Challenge", href: "http://119.29.231.17/" },
    ],
  },
];

export type Entry = {
  organization: string;
  role: ReactNode;
  period: string;
  location?: string;
  link?: string;
  details?: ReactNode[];
};

export const education: Entry[] = [
  {
    organization: "KAIST",
    role: "M.S. in Artificial Intelligence",
    period: "Sep 2026 – Present",
    location: "Seoul, Korea",
    link: "https://gsai.kaist.ac.kr/",
  },
  {
    organization: "Korea University",
    role: "B.E. in Computer Science and Engineering",
    period: "Mar 2022 – 2026",
    location: "Seoul, Korea",
    details: ["GPA 4.24 / 4.5 (major GPA 4.30 / 4.5)"],
  },
  {
    organization: "University of Toronto",
    role: "Exchange Student",
    period: "Jan 2025 – Apr 2025",
    location: "Toronto, Canada",
    details: ["GPA 3.75 / 4.0"],
  },
];

export const research: Entry[] = [
  {
    organization: "BISPL Lab, KAIST AI",
    role: "M.S. Student · Advisor: Prof. Jong Chul Ye",
    period: "Sep 2026 – Present",
    location: "Seoul, Korea",
    link: "https://bispl-website.github.io/",
    details: [
      "Research on robot learning, including reusable action components learned from demonstrations and efficient deployment of vision-language-action (VLA) models",
    ],
  },
  {
    organization: "Wang Lab, University of Toronto",
    role: "Research Intern · Advisor: Dr. Jun Ma",
    period: "Apr 2025 – Aug 2026",
    location: "Toronto, Canada",
    details: [
      "Developed foundation-model-based approaches for 3D biomedical imaging",
      "Developed multimodal learning frameworks for medical data integration",
      "Developed predictive models for prostate and bladder cancer recurrence, leading to top rankings at the MICCAI 2025 CHIMERA Challenge",
      "Coordinated international medical imaging challenges, including the MICCAI 2025 FLARE Challenge and the CVPR 2026 Foundation Models for General CT Image Diagnosis Competition",
    ],
  },
  {
    organization: "BISPL Lab, KAIST AI",
    role: "Research Intern · Advisor: Prof. Jong Chul Ye",
    period: "Jan 2026 – Feb 2026",
    location: "Seoul, Korea",
    link: "https://bispl-website.github.io/",
    details: [
      "Developed a model for carotid plaque segmentation and risk classification from multi-view ultrasound",
      "Placed 4th at the ISBI 2026 CSV Challenge; the work appears in the ISBI Challenge Papers track",
    ],
  },
  {
    organization: "DAIS Lab, Korea University",
    role: "Research Intern · Advisor: Prof. Susik Yoon",
    period: "Jul 2024 – Dec 2024",
    location: "Seoul, Korea",
    link: "https://dais.korea.ac.kr",
    details: [
      "Explored large-language-model-based approaches for structured data, focusing on representation learning and reasoning over tabular data",
    ],
  },
];

export const service: Entry[] = [
  {
    organization: "Awesome Biomedical AI Models",
    role: "Maintainer, Multimodal AI catalogue",
    period: "2026 – Present",
    link: "https://github.com/medfm-flare/AwesomeBiomedicalAI/blob/main/multimodal.md",
    details: [
      "Curate and maintain the multimodal section of an open catalogue of biomedical AI models published in leading journals and top challenge solutions",
    ],
  },
  {
    organization: "CVPR 2026 Foundation Models for General CT Image Diagnosis",
    role: "Competition Coordinator",
    period: "2026",
  },
  {
    organization: "MICCAI 2025 FLARE Challenge",
    role: "Challenge Coordinator, Task 5",
    period: "2025",
    link: "https://www.codabench.org/competitions/7151/#/pages-tab",
    details: [
      <>
        Managed{" "}
        <TextLink href="https://huggingface.co/datasets/FLARE-MedFM/FLARE-Task5-MLLM-2D">
          dataset preparation
        </TextLink>
        ,{" "}
        <TextLink href="https://github.com/medfm-flare/FLARE25-PaliGemma">baseline development</TextLink>
        , submission evaluation, and participant communication
      </>,
    ],
  },
];

export type Award = {
  event: string;
  results: string[];
  period: string;
  link?: string;
  details?: ReactNode[];
};

export const awards: Award[] = [
  {
    event: "ISBI 2026 CSV Challenge",
    results: ["4th Place"],
    period: "Apr 2026",
    link: "http://119.29.231.17/",
    details: [
      "Developed a model for carotid plaque segmentation and risk classification",
      "Selected for oral and poster presentations at the ISBI CSV Challenge session",
      "Solution to be included in the official challenge overview paper",
    ],
  },
  {
    event: "MICCAI 2025 CHIMERA Challenge",
    results: [
      "Task 1 · Prostate Cancer Biochemical Recurrence Prediction — 2nd Place",
      "Task 3 · Bladder Cancer Recurrence Prediction — 4th Place",
    ],
    period: "Sep 2025",
    link: "https://chimera.grand-challenge.org/",
    details: [
      "Received a 600 EUR prize for 2nd place in Task 1",
      "Delivered oral and poster presentations at the MICCAI CHIMERA Challenge Workshop",
      <>
        Solution included in the official{" "}
        <TextLink href="https://arxiv.org/abs/2608.21497">challenge overview paper</TextLink>
      </>,
    ],
  },
  {
    event: "InThon 2024 Datathon",
    results: ["1st Place"],
    period: "Nov 2024",
    details: [
      "Awarded by the Dean of the College of Informatics with a 3,000,000 KRW prize for an image captioning model",
    ],
  },
  {
    event: "LG Aimers Online Hackathon",
    results: ["Top 2% (15th / 740)"],
    period: "Aug 2024",
    details: [
      "Led the team in building a defect-detection classifier from structured manufacturing data",
    ],
  },
];

export const scholarships: { title: string; period: string }[] = [
  { title: "Academic Excellence Scholarship, Korea University", period: "2024 – 2025" },
  { title: "President's List, Korea University", period: "2024" },
  { title: "KU Alumni Scholarship, Korea University", period: "2024" },
  { title: "Dean's List, Korea University", period: "2024" },
  { title: "Semester High Honors, Korea University", period: "2022 – 2024" },
];

export const activities: Entry[] = [
  {
    organization: "Korea University Silicon Valley Program",
    role: "Selected Participant",
    period: "Jun 2025 – Jul 2025",
    location: "San Francisco Bay Area, USA",
    details: ["Selected for a fully funded short-term training program in Silicon Valley"],
  },
  {
    organization: "Global Technology Commercialization Exploration Program",
    role: "Selected Participant",
    period: "Jan 2025",
    location: "Tallinn, Estonia & Helsinki, Finland",
    details: [
      "Selected as an outstanding participant of the Miraenaeil Work Experience Program and awarded a fully funded trip to explore the Nordic startup ecosystem",
    ],
  },
  {
    organization: "Korea University SW Education Volunteer Group",
    role: "Volunteer",
    period: "Mar 2024 – Dec 2024",
    location: "Seoul, Korea",
    details: ["Taught AI/SW fundamentals to K-12 students and developed lecture content"],
  },
  {
    organization: "AIKU: Artificial Intelligence in Korea University",
    role: "Executive Member",
    period: "Jan 2024 – Dec 2024",
    location: "Seoul, Korea",
    details: [
      "Mentored junior members and contributed to projects applying deep learning in practice",
    ],
  },
  {
    organization: "KWEB: Korea University Web Master",
    role: "Regular Member",
    period: "Mar 2023 – Jan 2024",
    location: "Seoul, Korea",
    details: [
      <>
        Built web services collaboratively, including{" "}
        <TextLink href="https://klub.kr/">KLUB</TextLink>, a club management platform for Korea
        University
      </>,
    ],
  },
];

export const skills: { label: string; value: string }[] = [
  { label: "Languages", value: "Python, C/C++, JavaScript, SQL" },
  { label: "Machine learning", value: "PyTorch, TensorFlow" },
  { label: "Web", value: "React, Express" },
  { label: "Spoken", value: "English (fluent, IELTS 8.0) · Korean (native)" },
];
