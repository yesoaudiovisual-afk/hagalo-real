import { Project, Testimonial } from './types';

export const EXTERNAL_URL = "https://ninosdelfuturo.com/";
export const INSTAGRAM_URL = "https://www.instagram.com/ninos.del.futuro/";

export const INITIAL_PROJECTS: Project[] = [
  { 
    id: 1, 
    title: "SUEÑOS FIRMES", 
    category: "Dignidad", 
    description: "Camas propias pa' que los pelados descansen como se debe. En la comuna, soñar bonito empieza por dormir tranquilo.", 
    goal: 5000000, 
    raised: 3500000, 
    icon: '🛌', 
    pillar: 'Bienestar',
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800"
  },
  { 
    id: 2, 
    title: "FLOW Y CALLE", 
    category: "Cultura", 
    description: "Sacamos a los pelaos de las esquinas calientes y les damos micrófono. Aquí se disparan rimas, no balas.", 
    goal: 3000000, 
    raised: 2900000, 
    icon: '🎤', 
    pillar: 'Esperanza',
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800"
  },
  { 
    id: 3, 
    title: "FOGÓN Y SAZÓN", 
    category: "Alimento", 
    description: "Cocinar es resistir. Enseñamos a los niños a preparar lo suyo, creando comunidad alrededor de la olla.", 
    goal: 4500000, 
    raised: 1200000, 
    icon: '🔥', 
    pillar: 'Educación',
    image: "https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?auto=format&fit=crop&q=80&w=800"
  },
  { 
    id: 4, 
    title: "LAS CAPITANAS", 
    category: "Deporte", 
    description: "Fútbol femenino con carácter. Las nenas toman la cancha y demuestran quién manda en el barrio.", 
    goal: 6000000, 
    raised: 5800000, 
    icon: '⚽', 
    pillar: 'Educación',
    image: "https://images.unsplash.com/photo-1517466787929-bc90951d64b8?auto=format&fit=crop&q=80&w=800"
  },
];

export const TESTIMONIALS: Testimonial[] = [
  { 
    id: 1,
    quote: "Antes dormía en el suelo, parce. Ahora tengo mi cama y hasta me va mejor en el colegio. La buena pa' los que ayudan.", 
    name: "Ana P.", 
    age: "La Comuna 13", 
    city: "Beneficiaria" 
  },
  { 
    id: 2,
    quote: "El arte salvó mi vida, literal. En vez de estar en malos pasos, estoy tirando lírica. Esto es cultura real.", 
    name: "El Rima", 
    age: "Manrique", 
    city: "Artista Urbano" 
  },
  { 
    id: 3,
    quote: "Ver a mi niña jugando fútbol y sintiéndose poderosa no tiene precio. Aquí crecemos todos juntos, como familia.", 
    name: "Doña Marta", 
    age: "Bello", 
    city: "Madre Líder" 
  },
];