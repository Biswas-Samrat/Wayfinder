import {
  Compass,
  Briefcase,
  PenTool,
  Megaphone,
  Users,
  MessageCircle,
  BadgeCheck,
  ImageIcon,
} from "lucide-react";

const services = [
  {
    id: 1,
    title: "Marketing Strategy",
    slug: "marketing-strategy",
    description:
      "A thoughtful roadmap for positioning your business with clarity and momentum.",
    icon: Compass,
  },
  {
    id: 2,
    title: "Branding",
    slug: "branding",
    description:
      "Identity systems and messaging that feel grounded, memorable, and refined.",
    icon: BadgeCheck,
  },
  {
    id: 3,
    title: "Website Design",
    slug: "website-design",
    description:
      "Elegant digital experiences crafted to support your next stage of growth.",
    icon: ImageIcon,
  },
  {
    id: 4,
    title: "Copywriting",
    slug: "copywriting",
    description:
      "Clear and persuasive content that helps your voice feel confident online.",
    icon: PenTool,
  },
  {
    id: 5,
    title: "Business Planning",
    slug: "business-planning",
    description:
      "Practical planning support for founders seeking a steadier path forward.",
    icon: Briefcase,
  },
  {
    id: 6,
    title: "Business Support",
    slug: "business-support",
    description:
      "Flexible guidance that keeps your priorities moving when demands rise.",
    icon: Users,
  },
  {
    id: 7,
    title: "Customer Communication",
    slug: "customer-communication",
    description: "A more intentional communications framework.",
    icon: MessageCircle,
  },
  {
    id: 8,
    title: "Social Media",
    slug: "social-media",
    description:
      "A measured social presence with calm, strategic content direction.",
    icon: Megaphone,
  },
];

export default services;
