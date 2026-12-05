import { site } from "./site";

export const siteEn = {
  title: "PhaseTide | Software Development, FDE & AI Deployment",
  description:
    "PhaseTide (相位潮汐) is a Shenzhen technology company offering custom software development, forward deployed engineering, and AI model training and deployment.",
  navigation: [
    { label: "Services", href: "#solutions" },
    { label: "How we work", href: "#delivery" },
    { label: "About", href: "#about" },
  ],
  hero: {
    title: "Custom software and AI for your business",
    description:
      "PhaseTide is a Shenzhen-based technology company. We build business software, work alongside your team, and help you train and deploy AI models.",
    contactAction: "Discuss your project",
    solutionsAction: "Explore our services",
  },
  solutions: {
    title: "Our services",
    description:
      "Start with the problem you need to solve. We can help you scope the work, test an approach, and build a solution your team can maintain.",
    action: "Discuss this service",
  },
  services: [
    {
      title: "Custom software development",
      english: "Web applications and business systems",
      description:
        "We design and build software around your team's workflows, from a new web application to improvements to existing systems.",
      items: [
        "Web applications and internal tools",
        "API development and system integration",
        "Software architecture and performance improvements",
      ],
    },
    {
      title: "Forward deployed engineering",
      english: "FDE",
      description:
        "Our engineers work alongside your team to understand how the business operates, test ideas in context, and deliver working software.",
      items: [
        "Workflow discovery and technical validation",
        "Embedded collaboration and rapid iteration",
        "Documentation and knowledge transfer",
      ],
    },
    {
      title: "AI training and deployment",
      english: "Applied AI and infrastructure",
      description:
        "We help you bring AI models into real workflows, from preparing data and fine-tuning models to deploying and optimizing inference.",
      items: [
        "Data preparation and model fine-tuning",
        "Retrieval-augmented generation (RAG) and AI agents",
        "Private deployments and inference optimization",
      ],
    },
  ],
  serviceLabels: [
    "Custom software development",
    "Forward deployed engineering (FDE)",
    "AI training and deployment",
    "Multiple services / still exploring",
  ],
  delivery: {
    title: "How we deliver",
    description:
      "We agree on what to test, what to deliver, and how to evaluate the result at each stage.",
  },
  deliverySteps: [
    {
      title: "Understand the business",
      text: "Review your current workflow, define the problem, and agree on what success looks like.",
      result: "Agreed requirements and scope",
    },
    {
      title: "Test the approach",
      text: "Use prototypes and technical experiments to check the most important assumptions early.",
      result: "A tested approach to implementation",
    },
    {
      title: "Build and deliver",
      text: "Work in stages, review progress together, and verify the software against the agreed requirements.",
      result: "Working software and documentation",
    },
    {
      title: "Improve and hand over",
      text: "Use feedback to improve performance and usability, and share what your team needs to maintain the system.",
      result: "A handover and a plan for further improvements",
    },
  ],
  about: {
    title: "About PhaseTide",
    paragraphs: [
      `PhaseTide (${site.chineseName}) is the brand of ${site.company}, a technology company based in Shenzhen, China. We provide custom software development, forward deployed engineering (FDE), and AI training and deployment for businesses.`,
      "We build web applications and internal business systems and connect them to existing tools. Our engineers can work directly with your team on discovery and delivery. For AI projects, we can help prepare data, fine-tune models, and deploy them in private environments.",
    ],
  },
  contact: {
    title: "Tell us about your project",
    description:
      "Share your business goal, technical challenge, or early idea. We'll use that to start a conversation about what to build and how to approach it.",
    emailNote: "You can also email us directly.",
    loading: "Loading the contact form…",
  },
};
