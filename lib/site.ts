export const siteName = "AI.XPO";
export const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2547XXXXXXXX").replace(/\D/g, "");
export const whatsappLink = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export const starterProjects = [
  { id: "outlier", name: "Outlier", category: "AI evaluation", description: "Explore freelance opportunities involving AI model feedback and specialist tasks.", url: "https://outlier.ai/" },
  { id: "rws", name: "RWS", category: "Language & AI", description: "Look for language, data collection, annotation and AI-related opportunities.", url: "https://www.rws.com/" },
  { id: "telus", name: "TELUS Digital", category: "AI community", description: "Explore AI community roles and online task opportunities listed by the company.", url: "https://www.telusdigital.com/careers/ai-community" },
  { id: "appen", name: "Appen", category: "Data services", description: "Check current crowd-based projects, data tasks and language-related opportunities.", url: "https://appen.com/" }
];
