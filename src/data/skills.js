import {
  SiJavascript, SiNodedotjs, SiExpress, SiMongodb, SiMongoose, SiRedis, SiJsonwebtokens,
  SiRazorpay, SiZoom, SiFirebase, SiCloudflare, SiSocketdotio, SiJest, SiPostman, SiGit,
  SiGithub, SiReact, SiHtml5, SiCss,
} from "react-icons/si";
import { FaAws, FaDatabase } from "react-icons/fa";
import {
  Webhook, Layers, ShieldCheck, Gauge, ShieldAlert, CreditCard, Truck, BellRing, Clock, Workflow, Users,
} from "lucide-react";

// Brand icons where one exists; neutral lucide icons otherwise.
// Very dark brand colours are lightened so they stay visible on the black theme.
export const skillGroups = [
  { title: "Programming", items: [{ name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" }] },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
      { name: "REST APIs", icon: Webhook, color: "#FF1B2D" },
      { name: "Middleware", icon: Layers, color: "#FF1B2D" },
    ],
  },
  {
    title: "Database",
    items: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Mongoose", icon: SiMongoose, color: "#F04D35" },
      { name: "Redis", icon: SiRedis, color: "#DC382D" },
    ],
  },
  {
    title: "Authentication & Security",
    items: [
      { name: "JWT", icon: SiJsonwebtokens, color: "#FFFFFF" },
      { name: "RBAC", icon: Users, color: "#FF1B2D" },
      { name: "Rate Limiting", icon: Gauge, color: "#FF1B2D" },
      { name: "CAPTCHA Verification", icon: ShieldAlert, color: "#FF1B2D" },
    ],
  },
  {
    title: "Integrations & Cloud",
    items: [
      { name: "Razorpay", icon: SiRazorpay, color: "#3395FF" },
      { name: "CCAvenue", icon: CreditCard, color: "#FF1B2D" },
      { name: "Shiprocket", icon: Truck, color: "#FF1B2D" },
      { name: "Zoom API", icon: SiZoom, color: "#4A8CFF" },
      { name: "FCM", icon: SiFirebase, color: "#FFCA28" },
      { name: "AWS S3", icon: FaAws, color: "#FF9900" },
      { name: "Cloudflare R2", icon: SiCloudflare, color: "#F38020" },
    ],
  },
  {
    title: "Real-time & Background",
    items: [
      { name: "Socket.io", icon: SiSocketdotio, color: "#FFFFFF" },
      { name: "Web Push", icon: BellRing, color: "#FF1B2D" },
      { name: "node-cron", icon: Clock, color: "#FF1B2D" },
      { name: "Promise.all()", icon: Workflow, color: "#FF1B2D" },
    ],
  },
  {
    title: "Testing & Tools",
    items: [
      { name: "Jest", icon: SiJest, color: "#C21325" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
    ],
  },
];

export const additionalKnowledge = [
  { name: "React.js", icon: SiReact, color: "#61DAFB" },
  { name: "SQL", icon: FaDatabase, color: "#B8B8B8" },
  { name: "HTML", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS", icon: SiCss, color: "#1572B6" },
];

// Used for tech badges on cards / detail pages. Falls back to a text-only chip.
export const techIcon = (name) => {
  const all = [...skillGroups.flatMap((g) => g.items), ...additionalKnowledge];
  return all.find((s) => s.name.toLowerCase() === name.toLowerCase()) || null;
};
