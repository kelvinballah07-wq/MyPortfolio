export const profile = {
  name: "Kelvin B. Ballah",
  logo: "KB",
  role: "Web Developer",
  intro:
    "I am a third-year software engineering student at Unilak-Kigali, building fast, clean websites and web apps for small businesses and startups.",
  photo: "/image.jpeg",
  email: "kelvinballah07@gmail.com",
  github: "https://github.com/kelvinballah07-wq",
  linkedin: "https://www.linkedin.com/feed/",
  about:
    "I'm Kelvin B. Ballah, a third-year software engineering student at UNILAK in Kigali, Rwanda. I build real projects alongside my coursework. I care about clear communication, clean code, and delivering on time.",
  stats: [
    { value: "3rd", label: "Year of study" },
    { value: "3+", label: "Projects built" },
    { value: "100%", label: "Delivered on time" },
  ],
};

export const services = [
  { title: "Website Design", text: "Responsive, modern sites for businesses, portfolios and landing pages." },
  { title: "Web Applications", text: "Dashboards, booking tools and custom apps built with React and a backend of your choice." },
  { title: "Mobile-Friendly Builds", text: "Every page works on phones first, then scales up to desktop." },
  { title: "Fixes and Upgrades", text: "Speed, bugs and redesigns for sites you already have." },
];

const icon = (slug: string, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${slug}/${slug}-${variant}.svg`;

export const skills = [
  { name: "HTML", icon: icon("html5") },
  { name: "CSS", icon: icon("css3") },
  { name: "JavaScript", icon: icon("javascript") },
  { name: "TypeScript", icon: icon("typescript") },
  { name: "React", icon: icon("react") },
  { name: "Node.js", icon: icon("nodejs") },
  { name: "MySQL", icon: icon("mysql") },
  { name: "Git", icon: icon("git") },
  { name: "GitHub", icon: icon("github") },
];

export const projects = [
  { title: "JosLeeCrocs", photo: "/image1.png", text: "An e-commerce website for JosLeeCrocs.", link: "https://github.com/kelvinballah07-wq" },
  { title: "Apple.com", photo: "/image2.png",  text: "A modern landing page for Apple's product showcase.", link: "https://github.com/kelvinballah07-wq" },
  { title: "WordPress.com", photo: "/image3.png", text: "A mobile-first application for sales.", link: "https://github.com/kelvinballah07-wq" },
];

type Plan = { name: string; price: string; featured?: boolean; items: string[] };

export const pricing: Plan[] = [
  { name: "Landing Page", price: "$150", items: ["1 page", "Mobile responsive", "Contact form", "1 revision round"] },
  { name: "Business Website", price: "$400", featured: true, items: ["Up to 5 pages", "Mobile responsive", "Basic SEO", "3 revision rounds"] },
  { name: "Web App", price: "Custom", items: ["Custom features", "Database and login", "Deployment", "Ongoing support"] },
];

export const testimonials = [
  { name: "UNILAK", role: "University", text: "A Proud Third-Year Student." },
  { name: "SecureAI Labs", role: "Intership", text: "Kelvin is a talented and dedicated software engineering student who consistently demonstrates a strong work ethic and a passion for learning. He has shown great potential in his field and is highly recommended for any future endeavors." },
  { name: "Mewaseh B. Dolo", role: "CEO at DoloHoldings", text: "Smart Projects and Professional Working Environment." },
];