import type { PublicSocia, SociaUser } from "../types/socia";
export const publicSocias: PublicSocia[] = [
  {
    id: "socia-001",
    name: "Lucía Fernández",
    imageUrl: "/images/socias/lucia-fernandez.jpg",
    specialty: "Dirección documental",
    bio: "Directora y realizadora especializada en historias documentales sobre cultura y memoria.",
    portfolio: ["https://example.com/portfolio/lucia", "https://example.com/film/lucia"],
  },
  {
    id: "socia-002",
    name: "Marina Torres",
    imageUrl: "/images/socias/marina-torres.jpg",
    specialty: "Producción audiovisual",
    bio: "Productora independiente centrada en proyectos de cine y narrativas contemporáneas.",
    portfolio: ["https://example.com/portfolio/marina"],
  },
  {
    id: "socia-003",
    name: "Elena Ruiz",
    imageUrl: "/images/socias/elena-ruiz.jpg",
    specialty: "Guion",
    bio: "Guionista interesada en relatos íntimos, diversidad y nuevas voces cinematográficas.",
    portfolio: ["https://example.com/portfolio/elena"],
  },
];
// These credentials are placeholders for local demonstrations, never real account secrets.
export const demoSociaUsers: SociaUser[] = [
  {
    id: "demo-socia-001",
    name: "Cuenta de demostración",
    email: "demo@example.com",
    password: "demo-only-not-a-real-password",
    bio: "Perfil ficticio para probar la estructura de datos.",
    role: "socia",
    specialty: "Producción audiovisual",
    portfolio: ["https://example.com/portfolio/demo"],
  },
];