import { projectIndex } from "./projects";

export const profile = {
  name: "Jaykumar Pokar",
  title: "Full Stack AI Engineer | .NET, Angular/React, AI-Integrated Applications",
  location: "Pune, India",
  email: "jaykumarpokar9@gmail.com",
  github: "https://github.com/Jaykumar93",
  linkedin: "https://www.linkedin.com/in/jaykumarpokar/",
  resumeUrl: "/resume.pdf",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "engineering", label: "Engineering" },
  { id: "experience", label: "Experience" },
  { id: "toolkit", label: "Toolkit" },
  { id: "contact", label: "Contact" },
] as const;

export const metrics = [
  { value: 40, suffix: "%", label: "efficiency gain from bulk upload, bulk update and automated reporting", project: projectIndex("Connect & Sell") },
  { value: 25, suffix: "%", label: "faster API requests after the filter pipeline refactor", project: projectIndex("Connect & Sell") },
  { value: 200, suffix: "+", label: "production and pre-production defects resolved", project: projectIndex("Connect & Sell") },
  { value: 35, suffix: "%", label: "lower database load from Redis caching in the Diet Planner", project: projectIndex("Diet Planner") },
];
