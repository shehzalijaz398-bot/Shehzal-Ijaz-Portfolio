"use client";

import React from "react";
import { AnimeNavBar, NavItem } from "@/components/ui/anime-navbar";
import {
  Home,
  UserRound,
  Code2,
  BriefcaseBusiness,
  FolderOpen,
  Award,
  Mail,
} from "lucide-react";

export const navItems: NavItem[] = [
  {
    name: "Home",
    url: "#home",
    icon: Home,
  },
  {
    name: "About",
    url: "#about",
    icon: UserRound,
  },
  {
    name: "Skills",
    url: "#skills",
    icon: Code2,
  },
  {
    name: "Services",
    url: "#services",
    icon: BriefcaseBusiness,
  },
  {
    name: "Projects",
    url: "#projects",
    icon: FolderOpen,
  },
  {
    name: "Experience",
    url: "#experience",
    icon: Award,
  },
  {
    name: "Contact",
    url: "#contact",
    icon: Mail,
  },
];

export const Navbar: React.FC = () => {
  return <AnimeNavBar items={navItems} defaultActive="Home" />;
};

export default Navbar;
