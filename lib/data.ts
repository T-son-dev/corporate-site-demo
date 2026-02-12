export interface TeamMember {
  id: string;
  name: string;
  position: string;
  department: string;
  image: string;
  bio: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  image: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  image: string;
  readTime: string;
}

export interface JobPosition {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
}

export interface AcademyCourse {
  id: string;
  title: string;
  description: string;
  type: "video" | "pdf" | "document";
  duration: string;
  mandatory: boolean;
  deadline?: string;
  progress: number;
  category: string;
}

export interface FormTemplate {
  id: string;
  title: string;
  category: string;
  updatedAt: string;
  version: string;
  fileType: "pdf" | "docx" | "xlsx";
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: "admin" | "manager" | "employee";
  department: string;
  completedCourses: number;
  totalCourses: number;
}

// ============ SAMPLE DATA ============

export const stats = {
  yearsExperience: 42,
  projectsCompleted: 850,
  employees: 1200,
  countriesPresence: 8,
};

export const team: TeamMember[] = [
  { id: "t1", name: "Roberto Hernández", position: "CEO & Fundador", department: "Dirección", image: "https://api.dicebear.com/7.x/initials/svg?seed=RH&backgroundColor=243b53", bio: "Más de 30 años liderando proyectos de infraestructura a nivel internacional." },
  { id: "t2", name: "Carolina Vega", position: "Directora de Operaciones", department: "Operaciones", image: "https://api.dicebear.com/7.x/initials/svg?seed=CV&backgroundColor=334e68", bio: "Especialista en optimización de procesos constructivos y gestión de calidad." },
  { id: "t3", name: "Miguel Ángel Torres", position: "Director de Ingeniería", department: "Ingeniería", image: "https://api.dicebear.com/7.x/initials/svg?seed=MT&backgroundColor=486581", bio: "Ingeniero civil con maestría en estructuras y 20 años de experiencia." },
  { id: "t4", name: "Sofía Ramírez", position: "Directora de RRHH", department: "Recursos Humanos", image: "https://api.dicebear.com/7.x/initials/svg?seed=SR&backgroundColor=627d98", bio: "Gestión de talento y desarrollo organizacional en empresas constructoras." },
  { id: "t5", name: "Andrés Gutiérrez", position: "Director Financiero", department: "Finanzas", image: "https://api.dicebear.com/7.x/initials/svg?seed=AG&backgroundColor=829ab1", bio: "Estrategia financiera y gestión de proyectos de gran envergadura." },
  { id: "t6", name: "Laura Morales", position: "Directora Comercial", department: "Comercial", image: "https://api.dicebear.com/7.x/initials/svg?seed=LM&backgroundColor=9fb3c8", bio: "Desarrollo de negocios y relaciones con clientes institucionales." },
];

export const services: Service[] = [
  { id: "s1", title: "Construcción Comercial", description: "Edificios comerciales, centros de retail y oficinas corporativas con los más altos estándares.", icon: "building", features: ["Diseño-construcción", "Gestión de proyecto", "Certificación LEED", "Entrega llave en mano"] },
  { id: "s2", title: "Infraestructura Industrial", description: "Plantas industriales, almacenes y centros de distribución de gran escala.", icon: "factory", features: ["Plantas de manufactura", "Centros logísticos", "Instalaciones especializadas", "Expansiones industriales"] },
  { id: "s3", title: "Obras Civiles", description: "Carreteras, puentes, túneles y obras públicas de infraestructura vial.", icon: "road", features: ["Puentes y viaductos", "Carreteras", "Sistemas de drenaje", "Obras hidráulicas"] },
  { id: "s4", title: "Construcción Residencial", description: "Desarrollos residenciales de alta gama y proyectos habitacionales.", icon: "home", features: ["Condominios", "Torres residenciales", "Urbanizaciones", "Remodelaciones premium"] },
  { id: "s5", title: "Energía & Misión Crítica", description: "Instalaciones de energía, data centers y edificios de misión crítica.", icon: "zap", features: ["Data centers", "Subestaciones", "Plantas de energía", "Hospitales"] },
  { id: "s6", title: "Consultoría & BIM", description: "Servicios de consultoría, modelado BIM y gestión de activos.", icon: "cube", features: ["Modelado BIM", "Consultoría técnica", "Gestión de activos", "Auditorías"] },
];

export const projects: Project[] = [
  { id: "p1", title: "Torre Meridian 55", category: "Comercial", location: "Ciudad de México", year: "2024", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop", description: "Torre de oficinas de 55 pisos con certificación LEED Platinum." },
  { id: "p2", title: "Planta Automotriz Norteña", category: "Industrial", location: "Monterrey, NL", year: "2024", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop", description: "Planta de manufactura automotriz de 120,000 m²." },
  { id: "p3", title: "Puente Río Grande", category: "Infraestructura", location: "Veracruz", year: "2023", image: "https://images.unsplash.com/photo-1545296664-39db56ad95bd?w=600&h=400&fit=crop", description: "Puente vehicular de 800 metros sobre el Río Grande." },
  { id: "p4", title: "Residencial Los Olivos", category: "Residencial", location: "Guadalajara, JAL", year: "2024", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop", description: "Complejo residencial de lujo con 4 torres de 20 pisos." },
  { id: "p5", title: "Data Center Atlas", category: "Misión Crítica", location: "Querétaro", year: "2023", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop", description: "Centro de datos Tier IV con redundancia completa." },
  { id: "p6", title: "Centro Comercial Vista", category: "Comercial", location: "Puebla", year: "2023", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop", description: "Centro comercial de 85,000 m² con 200+ locales." },
  { id: "p7", title: "Autopista del Sol Tramo II", category: "Infraestructura", location: "Guerrero", year: "2022", image: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=600&h=400&fit=crop", description: "45 km de autopista de 4 carriles con 3 túneles." },
  { id: "p8", title: "Hospital Regional Norte", category: "Misión Crítica", location: "Chihuahua", year: "2024", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&h=400&fit=crop", description: "Hospital de 300 camas con tecnología de punta." },
];

export const blogPosts: BlogPost[] = [
  { id: "b1", title: "Tendencias en Construcción Sostenible 2025", excerpt: "Las últimas innovaciones en materiales y técnicas de construcción verde que están transformando la industria.", category: "Sostenibilidad", author: "Carolina Vega", date: "2025-05-08", image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=600&h=400&fit=crop", readTime: "5 min" },
  { id: "b2", title: "BIM: El Futuro del Diseño Constructivo", excerpt: "Cómo el Building Information Modeling está revolucionando la planificación y ejecución de proyectos.", category: "Tecnología", author: "Miguel Torres", date: "2025-04-22", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop", readTime: "7 min" },
  { id: "b3", title: "Seguridad en Obra: Nuevos Estándares", excerpt: "Implementación de protocolos de seguridad de clase mundial en todos nuestros proyectos.", category: "Seguridad", author: "Roberto Hernández", date: "2025-04-10", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop", readTime: "4 min" },
  { id: "b4", title: "Apex Obtiene Certificación ISO 45001", excerpt: "Nuestra empresa recibe la certificación internacional en gestión de seguridad y salud ocupacional.", category: "Empresa", author: "Sofía Ramírez", date: "2025-03-28", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop", readTime: "3 min" },
];

export const jobPositions: JobPosition[] = [
  { id: "j1", title: "Ingeniero Residente de Obra", department: "Ingeniería", location: "Ciudad de México", type: "Tiempo completo", description: "Supervisión y coordinación de obras civiles en sitio.", requirements: ["Ing. Civil titulado", "5+ años de experiencia", "Conocimiento en BIM", "Disponibilidad para viajar"] },
  { id: "j2", title: "Arquitecto de Proyectos", department: "Diseño", location: "Guadalajara", type: "Tiempo completo", description: "Diseño arquitectónico y coordinación de proyectos comerciales.", requirements: ["Arquitectura titulado", "3+ años de experiencia", "Dominio de AutoCAD/Revit", "Portafolio de proyectos"] },
  { id: "j3", title: "Gerente de Seguridad Industrial", department: "Seguridad", location: "Monterrey", type: "Tiempo completo", description: "Implementación y supervisión de protocolos de seguridad en obra.", requirements: ["Ing. Industrial o afín", "Certificación STPS", "8+ años de experiencia", "Liderazgo de equipos"] },
  { id: "j4", title: "Analista BIM Jr.", department: "Tecnología", location: "Remoto", type: "Tiempo completo", description: "Modelado y coordinación BIM en proyectos de infraestructura.", requirements: ["Ing. Civil o Arquitectura", "Conocimiento en Revit", "1+ año de experiencia", "Inglés intermedio"] },
];

export const academyCourses: AcademyCourse[] = [
  { id: "a1", title: "Inducción General de Seguridad", description: "Protocolo de seguridad obligatorio para todo el personal de campo.", type: "video", duration: "45 min", mandatory: true, deadline: "2025-06-01", progress: 100, category: "Seguridad" },
  { id: "a2", title: "Manejo de Maquinaria Pesada", description: "Procedimientos correctos para operación de maquinaria en obra.", type: "video", duration: "2 horas", mandatory: true, deadline: "2025-06-15", progress: 65, category: "Operaciones" },
  { id: "a3", title: "Protocolos de Emergencia 2025", description: "Actualización de protocolos de emergencia y evacuación.", type: "pdf", duration: "30 min", mandatory: true, deadline: "2025-05-30", progress: 0, category: "Seguridad" },
  { id: "a4", title: "Introducción a BIM para Campo", description: "Conceptos básicos de BIM aplicados al trabajo de campo.", type: "video", duration: "1.5 horas", mandatory: false, progress: 40, category: "Tecnología" },
  { id: "a5", title: "Normativa Ambiental Vigente", description: "Regulaciones ambientales aplicables a proyectos de construcción.", type: "pdf", duration: "1 hora", mandatory: true, deadline: "2025-07-01", progress: 20, category: "Normativa" },
  { id: "a6", title: "Gestión de Calidad en Concreto", description: "Control de calidad en procesos de vaciado y curado de concreto.", type: "document", duration: "2 horas", mandatory: false, progress: 80, category: "Calidad" },
];

export const formTemplates: FormTemplate[] = [
  { id: "f1", title: "Reporte Diario de Obra", category: "Operaciones", updatedAt: "2025-05-05", version: "3.2", fileType: "xlsx" },
  { id: "f2", title: "Check-list de Seguridad Pre-Jornada", category: "Seguridad", updatedAt: "2025-05-01", version: "2.1", fileType: "pdf" },
  { id: "f3", title: "Solicitud de Material", category: "Logística", updatedAt: "2025-04-28", version: "1.5", fileType: "xlsx" },
  { id: "f4", title: "Reporte de Incidente", category: "Seguridad", updatedAt: "2025-04-20", version: "4.0", fileType: "pdf" },
  { id: "f5", title: "Control de Avance de Obra", category: "Operaciones", updatedAt: "2025-05-03", version: "2.8", fileType: "xlsx" },
  { id: "f6", title: "Evaluación de Proveedor", category: "Calidad", updatedAt: "2025-03-15", version: "1.2", fileType: "docx" },
  { id: "f7", title: "Permiso de Trabajo en Alturas", category: "Seguridad", updatedAt: "2025-04-10", version: "3.0", fileType: "pdf" },
  { id: "f8", title: "Bitácora de Concreto", category: "Calidad", updatedAt: "2025-04-25", version: "2.3", fileType: "xlsx" },
];

export const currentEmployee: Employee = {
  id: "e1", name: "Carlos Rodríguez", email: "carlos@apex.com",
  role: "employee", department: "Ingeniería",
  completedCourses: 3, totalCourses: 6,
};
