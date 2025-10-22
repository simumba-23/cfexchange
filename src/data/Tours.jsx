// src/data/learningTours.js
import arusha from '../assets/logo.jpg'
import mwanza from '../assets/caju_article.webp'
import dodoma from '../assets/images.webp'


export const tours = [
  {
    id: 1,
    name: "Dar es Salaam Entrepreneurship Workshop",
    location: "Dar es Salaam, Tanzania",
    description:
      "A 3-day hands-on workshop for local entrepreneurs on business planning, marketing, and finance.",
    image: arusha,
  },
  {
    id: 2,
    name: "Arusha Agribusiness Learning Tour",
    location: "Arusha, Tanzania",
    description:
      "Visit successful small-scale farms and agro-processing units to learn modern farming and value addition techniques.",
    image:arusha,
  },
  {
    id: 3,
    name: "Mwanza Small Industries Visit",
    location: "Mwanza, Tanzania",
    description:
      "Tour local manufacturing and handicraft businesses to understand production, packaging, and local marketing strategies.",
    image: mwanza,
  },
  {
    id: 4,
    name: "Dodoma Microfinance & Startup Bootcamp",
    location: "Dodoma, Tanzania",
    description:
      "Learn from microfinance institutions and successful startups on funding, loan management, and scaling small businesses.",
    image: dodoma,
  }

]