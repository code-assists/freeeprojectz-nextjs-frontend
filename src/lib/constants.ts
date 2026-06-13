// =============================================================================
// FreeProjectz — Constants
// =============================================================================

export const SITE_NAME = "FreeProjectz";
export const SITE_DESCRIPTION =
  "Premium source code projects for students and developers. Download PHP, Java, Python, React, Angular projects with full documentation.";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://freeprojectz.com";
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://61q6kdl6b5.execute-api.us-east-1.amazonaws.com";
export const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";
export const S3_BUCKET_URL =
  process.env.NEXT_PUBLIC_S3_BUCKET_URL || "https://freeprojectz-web-content.s3.amazonaws.com";

export const DEFAULT_PAGE_LIMIT = 20;

export const FRONTEND_TECHNOLOGIES = [
  { name: "PHP Projects", slug: "PHP Projects", icon: "php", color: "#777BB4" },
  { name: "Java Projects", slug: "Java Projects", icon: "java", color: "#ED8B00" },
  { name: "Django Projects", slug: "Django Projects", icon: "python", color: "#3776AB" },
  { name: "Java Spring Boot", slug: "Java Spring Boot", icon: "spring", color: "#6DB33F" },
  { name: "AngularJS Projects", slug: "AngularJS Projects", icon: "angular", color: "#DD0031" },
  { name: "ASP Projects", slug: "ASP Projects", icon: "dotnet", color: "#512BD4" },
  { name: "HTML Projects", slug: "HTML Projects", icon: "html", color: "#E34F26" },
  { name: "VB.Net Projects", slug: "VB.Net Projects", icon: "dotnet", color: "#512BD4" },
  { name: "Advanced Machine Learning Projects", slug: "Advanced Machine Learning Projects", icon: "python", color: "#FF6F00" },
  { name: "Data Analytics Projects", slug: "Data Analytics Projects", icon: "python", color: "#4B8BBE" },
  { name: "Android Projects", slug: "Andriod Projects", icon: "android", color: "#3DDC84" },
];

export const DATABASE_TECHNOLOGIES = [
  { name: "MySQL Projects", slug: "MySQL Projects", icon: "mysql", color: "#4479A1" },
  // Note: DB stores "SQL Server  Projects" with two spaces — exact match required
  { name: "SQL Server Projects", slug: "SQL Server  Projects", icon: "sqlserver", color: "#CC2927" },
  { name: "MongoDB Projects", slug: "MongoDB Projects", icon: "mongodb", color: "#47A248" },
  { name: "PostgreSQL Projects", slug: "PostgreSQL Projects", icon: "postgresql", color: "#4169E1" },
  { name: "File Handling Projects", slug: "File Handling Projects", icon: "file", color: "#6B7280" },
  { name: "Web API Projects", slug: "Web API", icon: "api", color: "#047857" },
];

export const BACKEND_TECHNOLOGIES = [
  { name: "Java Projects", slug: "Java Projects", icon: "java", color: "#ED8B00" },
  { name: "Spring Boot Projects", slug: "Java Spring Boot", icon: "spring", color: "#6DB33F" },
  { name: "Node.js Projects", slug: "Node.js Projects", icon: "nodejs", color: "#339933" },
  { name: "PHP Projects", slug: "PHP Projects", icon: "php", color: "#777BB4" },
  { name: "Django Projects", slug: "Django Projects", icon: "python", color: "#3776AB" },
  { name: "ASP.NET Projects", slug: "ASP Projects", icon: "dotnet", color: "#512BD4" },
];

export const MOBILE_TECHNOLOGIES = [
  { name: "Android Projects", slug: "Andriod Projects", icon: "android", color: "#3DDC84" },
  { name: "Flutter Projects", slug: "Flutter Projects", icon: "flutter", color: "#02569B" },
  { name: "React Native Projects", slug: "React Native Projects", icon: "react", color: "#61DAFB" },
];

export const CLOUD_DEVOPS_TECHNOLOGIES = [
  { name: "AWS Projects", slug: "AWS Projects", icon: "aws", color: "#FF9900" },
  { name: "Machine Learning", slug: "Advanced Machine Learning Projects", icon: "ml", color: "#FF6F00" },
  { name: "Data Analytics", slug: "Data Analytics Projects", icon: "data", color: "#4B8BBE" },
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
];
