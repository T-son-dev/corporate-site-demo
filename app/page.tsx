"use client";

import { useState, useMemo } from "react";
import {
  Building2, Users, Briefcase, FolderOpen, Phone, BookOpen, UserPlus,
  Menu, X, ChevronRight, MapPin, Clock, ArrowRight, Search,
  Play, FileText, Download, CheckCircle, AlertCircle, Lock,
  Mail, Eye, EyeOff, LogOut, GraduationCap, FileSpreadsheet,
  Award, BarChart3, Calendar, ExternalLink, Home, Zap, Hammer,
  Shield, Star, Send, ChevronDown
} from "lucide-react";
import {
  stats, team, services, projects, blogPosts, jobPositions,
  academyCourses, formTemplates, currentEmployee,
  type Service, type Project, type BlogPost, type AcademyCourse
} from "@/lib/data";

type Page = "landing" | "about" | "team" | "services" | "gallery" | "contact" | "blog" | "joinus" | "portal";
type PortalTab = "academy" | "forms";

export default function CorporateSite() {
  const [currentPage, setCurrentPage] = useState<Page>("landing");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState("all");
  const [blogSearch, setBlogSearch] = useState("");

  // Portal state
  const [isPortalLoggedIn, setIsPortalLoggedIn] = useState(false);
  const [portalTab, setPortalTab] = useState<PortalTab>("academy");
  const [portalEmail, setPortalEmail] = useState("carlos@apex.com");
  const [portalPassword, setPortalPassword] = useState("demo123");
  const [showPortalPassword, setShowPortalPassword] = useState(false);
  const [academyFilter, setAcademyFilter] = useState("all");
  const [formsFilter, setFormsFilter] = useState("all");
  const [courseProgress, setCourseProgress] = useState<Record<string, number>>(
    Object.fromEntries(academyCourses.map(c => [c.id, c.progress]))
  );

  // Contact form
  const [contactSubmitted, setContactSubmitted] = useState(false);
  // Join form
  const [joinSubmitted, setJoinSubmitted] = useState(false);
  const [selectedJob, setSelectedJob] = useState<string | null>(null);

  // Notification
  const [notification, setNotification] = useState<string | null>(null);
  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const navigate = (page: Page) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  // Gallery filter
  const filteredProjects = useMemo(() => {
    if (galleryFilter === "all") return projects;
    return projects.filter(p => p.category === galleryFilter);
  }, [galleryFilter]);

  const projectCategories = useMemo(() => Array.from(new Set(projects.map(p => p.category))), []);

  // Blog filter
  const filteredPosts = useMemo(() => {
    if (!blogSearch) return blogPosts;
    return blogPosts.filter(p =>
      p.title.toLowerCase().includes(blogSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(blogSearch.toLowerCase())
    );
  }, [blogSearch]);

  // Academy filter
  const filteredCourses = useMemo(() => {
    if (academyFilter === "all") return academyCourses;
    if (academyFilter === "mandatory") return academyCourses.filter(c => c.mandatory);
    if (academyFilter === "pending") return academyCourses.filter(c => courseProgress[c.id] < 100);
    return academyCourses.filter(c => c.category === academyFilter);
  }, [academyFilter, courseProgress]);

  // Forms filter
  const filteredForms = useMemo(() => {
    if (formsFilter === "all") return formTemplates;
    return formTemplates.filter(f => f.category === formsFilter);
  }, [formsFilter]);
  const formCategories = useMemo(() => Array.from(new Set(formTemplates.map(f => f.category))), []);

  const academyCategories = useMemo(() => Array.from(new Set(academyCourses.map(c => c.category))), []);

  // Start course
  const handleStartCourse = (courseId: string) => {
    setCourseProgress(prev => ({
      ...prev,
      [courseId]: Math.min((prev[courseId] || 0) + 25, 100),
    }));
    const course = academyCourses.find(c => c.id === courseId);
    if (course) {
      const newProgress = Math.min((courseProgress[courseId] || 0) + 25, 100);
      if (newProgress === 100) {
        showNotification(`Curso "${course.title}" completado!`);
      } else {
        showNotification(`Progreso actualizado: ${newProgress}%`);
      }
    }
  };

  // ============================
  // HEADER / NAV
  // ============================
  const Header = () => (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => navigate("landing")} className="flex items-center gap-2">
            <div className="w-9 h-9 bg-corp-900 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-corp-900">APEX</span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { id: "landing" as Page, label: "Inicio" },
              { id: "about" as Page, label: "Nosotros" },
              { id: "team" as Page, label: "Equipo" },
              { id: "services" as Page, label: "Servicios" },
              { id: "gallery" as Page, label: "Proyectos" },
              { id: "blog" as Page, label: "Blog" },
              { id: "contact" as Page, label: "Contacto" },
              { id: "joinus" as Page, label: "Únete" },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? "bg-corp-50 text-corp-900"
                    : "text-corp-600 hover:text-corp-900 hover:bg-gray-50"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => navigate("portal")}
              className="ml-2 px-4 py-2 bg-corp-900 text-white rounded-lg text-sm font-medium hover:bg-corp-800 flex items-center gap-1"
            >
              <Lock className="w-3.5 h-3.5" />
              Portal
            </button>
          </nav>

          {/* Mobile menu button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 animate-slide-down">
            {[
              { id: "landing" as Page, label: "Inicio" },
              { id: "about" as Page, label: "Nosotros" },
              { id: "team" as Page, label: "Equipo" },
              { id: "services" as Page, label: "Servicios" },
              { id: "gallery" as Page, label: "Proyectos" },
              { id: "blog" as Page, label: "Blog" },
              { id: "contact" as Page, label: "Contacto" },
              { id: "joinus" as Page, label: "Únete" },
              { id: "portal" as Page, label: "Portal Empleados" },
            ].map(item => (
              <button key={item.id} onClick={() => navigate(item.id)} className="block w-full text-left px-4 py-3 text-corp-700 hover:bg-gray-50 rounded-lg">
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );

  // ============================
  // FOOTER
  // ============================
  const Footer = () => (
    <footer className="bg-corp-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                <Building2 className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold">APEX</span>
            </div>
            <p className="text-corp-300 text-sm">Construimos el futuro con excelencia, innovación y compromiso desde hace más de 40 años.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Páginas</h4>
            <div className="space-y-2">
              {["Inicio", "Nosotros", "Servicios", "Proyectos"].map(p => (
                <p key={p} className="text-corp-300 text-sm hover:text-white cursor-pointer">{p}</p>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Empresa</h4>
            <div className="space-y-2">
              {["Blog", "Equipo", "Contacto", "Trabaja con nosotros"].map(p => (
                <p key={p} className="text-corp-300 text-sm hover:text-white cursor-pointer">{p}</p>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Contacto</h4>
            <p className="text-corp-300 text-sm">Av. Reforma 500, CDMX</p>
            <p className="text-corp-300 text-sm">+52 55 1234 5678</p>
            <p className="text-corp-300 text-sm">info@apex-corp.com</p>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-8 text-center text-corp-400 text-sm">
          © 2025 Constructora Apex. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );

  // ============================
  // PORTAL (Employee)
  // ============================
  if (currentPage === "portal") {
    if (!isPortalLoggedIn) {
      return (
        <>
          <Header />
          <main className="pt-16 min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg mx-4 animate-fade-in">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-corp-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-corp-900">Portal de Empleados</h2>
                <p className="text-corp-500 text-sm mt-1">Acceso exclusivo para personal de Apex</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-corp-700 mb-1 block">Correo electrónico</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-corp-400" />
                    <input type="email" value={portalEmail} onChange={e => setPortalEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-corp-500 focus:border-transparent"
                      placeholder="tu@apex.com" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-corp-700 mb-1 block">Contraseña</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-corp-400" />
                    <input type={showPortalPassword ? "text" : "password"} value={portalPassword} onChange={e => setPortalPassword(e.target.value)}
                      className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-corp-500 focus:border-transparent" />
                    <button onClick={() => setShowPortalPassword(!showPortalPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-corp-400">
                      {showPortalPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                <button onClick={() => { setIsPortalLoggedIn(true); showNotification("Bienvenido, Carlos!"); }}
                  className="w-full py-3 bg-corp-900 text-white rounded-xl font-medium hover:bg-corp-800 transition-colors">
                  Iniciar Sesión
                </button>
              </div>
            </div>
          </main>
          {notification && (
            <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-corp-900 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in">
              {notification}
            </div>
          )}
        </>
      );
    }

    // ===== PORTAL LOGGED IN =====
    const completedCount = Object.values(courseProgress).filter(p => p >= 100).length;
    const totalMandatory = academyCourses.filter(c => c.mandatory).length;
    const completedMandatory = academyCourses.filter(c => c.mandatory && courseProgress[c.id] >= 100).length;

    return (
      <>
        <Header />
        <main className="pt-16 min-h-screen bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Portal Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl font-bold text-corp-900">Portal de Empleados</h1>
                <p className="text-corp-500">Bienvenido, {currentEmployee.name}</p>
              </div>
              <button onClick={() => { setIsPortalLoggedIn(false); showNotification("Sesión cerrada"); }}
                className="flex items-center gap-2 text-corp-500 hover:text-corp-900 transition-colors">
                <LogOut className="w-5 h-5" /> Cerrar sesión
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <GraduationCap className="w-6 h-6 text-corp-600 mb-2" />
                <p className="text-2xl font-bold text-corp-900">{completedCount}/{academyCourses.length}</p>
                <p className="text-corp-500 text-sm">Cursos Completados</p>
              </div>
              <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <AlertCircle className="w-6 h-6 text-orange-500 mb-2" />
                <p className="text-2xl font-bold text-corp-900">{totalMandatory - completedMandatory}</p>
                <p className="text-corp-500 text-sm">Obligatorios Pendientes</p>
              </div>
              <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <FileSpreadsheet className="w-6 h-6 text-green-600 mb-2" />
                <p className="text-2xl font-bold text-corp-900">{formTemplates.length}</p>
                <p className="text-corp-500 text-sm">Formularios Disponibles</p>
              </div>
              <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <Award className="w-6 h-6 text-accent-500 mb-2" />
                <p className="text-2xl font-bold text-corp-900">{completedCount}</p>
                <p className="text-corp-500 text-sm">Certificados</p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6">
              <button onClick={() => setPortalTab("academy")}
                className={`px-5 py-2.5 rounded-lg font-medium text-sm transition-colors flex items-center gap-2 ${
                  portalTab === "academy" ? "bg-corp-900 text-white" : "bg-white text-corp-600 border border-gray-200 hover:bg-gray-50"
                }`}>
                <GraduationCap className="w-4 h-4" /> Academy
              </button>
              <button onClick={() => setPortalTab("forms")}
                className={`px-5 py-2.5 rounded-lg font-medium text-sm transition-colors flex items-center gap-2 ${
                  portalTab === "forms" ? "bg-corp-900 text-white" : "bg-white text-corp-600 border border-gray-200 hover:bg-gray-50"
                }`}>
                <FileSpreadsheet className="w-4 h-4" /> Formularios
              </button>
            </div>

            {/* Academy Tab */}
            {portalTab === "academy" && (
              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {[
                    { id: "all", label: "Todos" },
                    { id: "mandatory", label: "Obligatorios" },
                    { id: "pending", label: "Pendientes" },
                    ...academyCategories.map(c => ({ id: c, label: c })),
                  ].map(f => (
                    <button key={f.id} onClick={() => setAcademyFilter(f.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                        academyFilter === f.id ? "bg-corp-900 text-white" : "bg-white text-corp-600 border border-gray-200"
                      }`}>
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredCourses.map(course => {
                    const progress = courseProgress[course.id] || 0;
                    return (
                      <div key={course.id} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover-lift">
                        <div className="flex items-start justify-between mb-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            course.type === "video" ? "bg-blue-50" : course.type === "pdf" ? "bg-red-50" : "bg-green-50"
                          }`}>
                            {course.type === "video" ? <Play className="w-5 h-5 text-blue-600" /> :
                             course.type === "pdf" ? <FileText className="w-5 h-5 text-red-600" /> :
                             <FileSpreadsheet className="w-5 h-5 text-green-600" />}
                          </div>
                          {course.mandatory && (
                            <span className="px-2 py-0.5 bg-orange-50 text-orange-600 text-xs font-medium rounded-full">Obligatorio</span>
                          )}
                        </div>

                        <h3 className="font-semibold text-corp-900 mb-1">{course.title}</h3>
                        <p className="text-corp-500 text-sm mb-3">{course.description}</p>

                        <div className="flex items-center gap-3 text-xs text-corp-400 mb-3">
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {course.duration}</span>
                          {course.deadline && (
                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Límite: {course.deadline}</span>
                          )}
                        </div>

                        {/* Progress bar */}
                        <div className="mb-3">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-corp-500">Progreso</span>
                            <span className={`font-medium ${progress >= 100 ? "text-green-600" : "text-corp-700"}`}>{progress}%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full progress-bar ${progress >= 100 ? "bg-green-500" : "bg-corp-600"}`}
                              style={{ width: `${progress}%` }} />
                          </div>
                        </div>

                        {progress >= 100 ? (
                          <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
                            <CheckCircle className="w-4 h-4" /> Completado
                            <button className="ml-auto text-corp-500 hover:text-corp-700 text-xs flex items-center gap-1">
                              <Award className="w-3 h-3" /> Certificado
                            </button>
                          </div>
                        ) : (
                          <button onClick={() => handleStartCourse(course.id)}
                            className="w-full py-2 bg-corp-900 text-white rounded-lg text-sm font-medium hover:bg-corp-800">
                            {progress > 0 ? "Continuar" : "Iniciar"}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Forms Tab */}
            {portalTab === "forms" && (
              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  <button onClick={() => setFormsFilter("all")}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium ${formsFilter === "all" ? "bg-corp-900 text-white" : "bg-white text-corp-600 border border-gray-200"}`}>
                    Todos
                  </button>
                  {formCategories.map(c => (
                    <button key={c} onClick={() => setFormsFilter(c)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium ${formsFilter === c ? "bg-corp-900 text-white" : "bg-white text-corp-600 border border-gray-200"}`}>
                      {c}
                    </button>
                  ))}
                </div>

                <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left py-3 px-4 text-sm font-medium text-corp-700">Formulario</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-corp-700">Categoría</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-corp-700">Versión</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-corp-700">Actualizado</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-corp-700">Tipo</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-corp-700"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredForms.map(form => (
                        <tr key={form.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                          <td className="py-3 px-4 font-medium text-corp-900 text-sm">{form.title}</td>
                          <td className="py-3 px-4 text-corp-500 text-sm">{form.category}</td>
                          <td className="py-3 px-4"><span className="px-2 py-0.5 bg-corp-50 text-corp-700 rounded text-xs font-medium">v{form.version}</span></td>
                          <td className="py-3 px-4 text-corp-500 text-sm">{form.updatedAt}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-0.5 rounded text-xs font-medium uppercase ${
                              form.fileType === "pdf" ? "bg-red-50 text-red-600" :
                              form.fileType === "xlsx" ? "bg-green-50 text-green-600" :
                              "bg-blue-50 text-blue-600"
                            }`}>{form.fileType}</span>
                          </td>
                          <td className="py-3 px-4">
                            <button onClick={() => showNotification(`Descargando ${form.title}...`)}
                              className="p-2 text-corp-500 hover:text-corp-900 hover:bg-gray-100 rounded-lg transition-colors">
                              <Download className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </main>
        {notification && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-corp-900 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in">
            {notification}
          </div>
        )}
      </>
    );
  }

  // ============================
  // PUBLIC PAGES
  // ============================
  return (
    <>
      <Header />
      <main className="pt-16">

        {/* ====== LANDING ====== */}
        {currentPage === "landing" && (
          <div>
            {/* Hero */}
            <section className="relative bg-corp-900 text-white overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-corp-900 via-corp-800 to-corp-700 opacity-90" />
              <div className="absolute inset-0" style={{backgroundImage:"url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600&h=900&fit=crop')", backgroundSize:"cover", backgroundPosition:"center", opacity:0.15}} />
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
                <div className="max-w-2xl animate-fade-in">
                  <p className="text-accent-500 font-medium mb-4 uppercase tracking-wider text-sm">Desde 1983</p>
                  <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Construimos el Futuro con Excelencia</h1>
                  <p className="text-xl text-corp-200 mb-8">Más de 40 años liderando proyectos de infraestructura y construcción en México y Latinoamérica.</p>
                  <div className="flex flex-wrap gap-4">
                    <button onClick={() => navigate("gallery")} className="px-6 py-3 bg-accent-500 text-corp-900 rounded-lg font-semibold hover:bg-accent-600 transition-colors flex items-center gap-2">
                      Nuestros Proyectos <ArrowRight className="w-4 h-4" />
                    </button>
                    <button onClick={() => navigate("contact")} className="px-6 py-3 border border-white/30 text-white rounded-lg font-medium hover:bg-white/10 transition-colors">
                      Contáctenos
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Stats */}
            <section className="bg-white py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {[
                    { value: `${stats.yearsExperience}+`, label: "Años de Experiencia", icon: Calendar },
                    { value: `${stats.projectsCompleted}+`, label: "Proyectos Completados", icon: Building2 },
                    { value: `${stats.employees}+`, label: "Empleados", icon: Users },
                    { value: stats.countriesPresence, label: "Países con Presencia", icon: MapPin },
                  ].map((stat, i) => (
                    <div key={i} className="text-center opacity-0-start animate-counter" style={{ animationDelay: `${i * 150}ms` }}>
                      <stat.icon className="w-8 h-8 text-corp-600 mx-auto mb-3" />
                      <p className="text-3xl md:text-4xl font-bold text-corp-900">{stat.value}</p>
                      <p className="text-corp-500 text-sm mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Services Preview */}
            <section className="bg-gray-50 py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-corp-900 mb-4">Nuestros Servicios</h2>
                  <p className="text-corp-500 max-w-2xl mx-auto">Ofrecemos soluciones integrales de construcción e infraestructura para proyectos de cualquier escala.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {services.slice(0, 3).map((service, i) => (
                    <div key={service.id} className="bg-white rounded-xl p-6 border border-gray-100 hover-lift opacity-0-start animate-fade-in" style={{ animationDelay: `${i * 150}ms` }}>
                      <div className="w-12 h-12 bg-corp-50 rounded-xl flex items-center justify-center mb-4">
                        {service.icon === "building" ? <Building2 className="w-6 h-6 text-corp-600" /> :
                         service.icon === "factory" ? <Hammer className="w-6 h-6 text-corp-600" /> :
                         <Zap className="w-6 h-6 text-corp-600" />}
                      </div>
                      <h3 className="text-lg font-semibold text-corp-900 mb-2">{service.title}</h3>
                      <p className="text-corp-500 text-sm mb-4">{service.description}</p>
                      <button onClick={() => navigate("services")} className="text-corp-600 font-medium text-sm flex items-center gap-1 hover:text-corp-900">
                        Ver más <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="text-center mt-8">
                  <button onClick={() => navigate("services")} className="px-6 py-3 bg-corp-900 text-white rounded-lg font-medium hover:bg-corp-800">
                    Ver todos los servicios
                  </button>
                </div>
              </div>
            </section>

            {/* Featured Projects */}
            <section className="py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-corp-900 mb-4">Proyectos Destacados</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {projects.slice(0, 3).map((project, i) => (
                    <div key={project.id} className="group rounded-xl overflow-hidden border border-gray-100 hover-lift opacity-0-start animate-fade-in" style={{ animationDelay: `${i * 150}ms` }}>
                      <div className="h-48 overflow-hidden">
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-5 bg-white">
                        <span className="text-xs font-medium text-accent-600 uppercase">{project.category}</span>
                        <h3 className="text-lg font-semibold text-corp-900 mt-1">{project.title}</h3>
                        <p className="text-corp-500 text-sm mt-1 flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {project.location}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="text-center mt-8">
                  <button onClick={() => navigate("gallery")} className="px-6 py-3 border border-corp-900 text-corp-900 rounded-lg font-medium hover:bg-corp-900 hover:text-white transition-colors">
                    Ver Galería Completa
                  </button>
                </div>
              </div>
            </section>

            {/* CTA */}
            <section className="bg-corp-900 text-white py-16">
              <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold mb-4">¿Tiene un proyecto en mente?</h2>
                <p className="text-corp-200 mb-8">Nuestro equipo está listo para convertir su visión en realidad.</p>
                <button onClick={() => navigate("contact")} className="px-8 py-3 bg-accent-500 text-corp-900 rounded-lg font-semibold hover:bg-accent-600 transition-colors">
                  Contáctenos Hoy
                </button>
              </div>
            </section>
          </div>
        )}

        {/* ====== ABOUT ====== */}
        {currentPage === "about" && (
          <div>
            <section className="bg-corp-900 text-white py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold mb-4 animate-fade-in">Sobre Nosotros</h1>
                <p className="text-corp-200 text-xl max-w-3xl animate-fade-in delay-200 opacity-0-start">Desde 1983, Constructora Apex ha sido sinónimo de calidad, innovación y compromiso en la industria de la construcción.</p>
              </div>
            </section>

            <section className="py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  <div className="animate-fade-in-left opacity-0-start">
                    <h2 className="text-3xl font-bold text-corp-900 mb-6">Nuestra Historia</h2>
                    <p className="text-corp-600 mb-4">Fundada en 1983 por Roberto Hernández, Constructora Apex comenzó como una pequeña empresa de construcción residencial en Ciudad de México.</p>
                    <p className="text-corp-600 mb-4">A lo largo de más de cuatro décadas, hemos crecido hasta convertirnos en una de las empresas líderes en construcción e infraestructura de Latinoamérica, con presencia en 8 países y más de 850 proyectos completados.</p>
                    <p className="text-corp-600">Hoy, con más de 1,200 empleados, seguimos comprometidos con la excelencia, la innovación y el desarrollo sostenible.</p>
                  </div>
                  <div className="animate-fade-in-right opacity-0-start delay-200">
                    <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop" alt="Construcción" className="rounded-xl shadow-lg w-full" />
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-gray-50 py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { title: "Misión", desc: "Construir infraestructura de clase mundial que impulse el desarrollo económico y social de las comunidades.", icon: Star },
                    { title: "Visión", desc: "Ser la empresa constructora líder en Latinoamérica, reconocida por su innovación, calidad y responsabilidad social.", icon: Eye },
                    { title: "Valores", desc: "Excelencia, integridad, innovación, seguridad y trabajo en equipo como pilares de nuestra cultura.", icon: Shield },
                  ].map((item, i) => (
                    <div key={i} className="bg-white rounded-xl p-8 border border-gray-100 text-center hover-lift animate-fade-in opacity-0-start" style={{ animationDelay: `${i * 150}ms` }}>
                      <item.icon className="w-10 h-10 text-accent-500 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-corp-900 mb-3">{item.title}</h3>
                      <p className="text-corp-500">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ====== TEAM ====== */}
        {currentPage === "team" && (
          <div>
            <section className="bg-corp-900 text-white py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold mb-4 animate-fade-in">Nuestro Equipo</h1>
                <p className="text-corp-200 text-xl max-w-3xl animate-fade-in delay-200 opacity-0-start">Los profesionales que hacen posible cada proyecto.</p>
              </div>
            </section>

            <section className="py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {team.map((member, i) => (
                    <div key={member.id} className="bg-white rounded-xl p-6 border border-gray-100 text-center hover-lift animate-fade-in opacity-0-start" style={{ animationDelay: `${i * 100}ms` }}>
                      <img src={member.image} alt={member.name} className="w-24 h-24 rounded-full mx-auto mb-4 bg-corp-100" />
                      <h3 className="text-lg font-semibold text-corp-900">{member.name}</h3>
                      <p className="text-accent-600 font-medium text-sm">{member.position}</p>
                      <p className="text-corp-400 text-xs mt-1">{member.department}</p>
                      <p className="text-corp-500 text-sm mt-3">{member.bio}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ====== SERVICES ====== */}
        {currentPage === "services" && (
          <div>
            <section className="bg-corp-900 text-white py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold mb-4 animate-fade-in">Servicios</h1>
                <p className="text-corp-200 text-xl max-w-3xl animate-fade-in delay-200 opacity-0-start">Soluciones integrales de construcción para cada necesidad.</p>
              </div>
            </section>

            <section className="py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {services.map((service, i) => (
                    <div key={service.id} className="bg-white rounded-xl p-8 border border-gray-100 hover-lift animate-fade-in opacity-0-start" style={{ animationDelay: `${i * 100}ms` }}>
                      <div className="w-14 h-14 bg-corp-50 rounded-xl flex items-center justify-center mb-4">
                        {service.icon === "building" ? <Building2 className="w-7 h-7 text-corp-600" /> :
                         service.icon === "factory" ? <Hammer className="w-7 h-7 text-corp-600" /> :
                         service.icon === "road" ? <ArrowRight className="w-7 h-7 text-corp-600" /> :
                         service.icon === "home" ? <Home className="w-7 h-7 text-corp-600" /> :
                         service.icon === "zap" ? <Zap className="w-7 h-7 text-corp-600" /> :
                         <BarChart3 className="w-7 h-7 text-corp-600" />}
                      </div>
                      <h3 className="text-xl font-bold text-corp-900 mb-2">{service.title}</h3>
                      <p className="text-corp-500 mb-4">{service.description}</p>
                      <ul className="space-y-2">
                        {service.features.map((f, j) => (
                          <li key={j} className="flex items-center gap-2 text-corp-600 text-sm">
                            <CheckCircle className="w-4 h-4 text-accent-500 flex-shrink-0" /> {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ====== GALLERY ====== */}
        {currentPage === "gallery" && (
          <div>
            <section className="bg-corp-900 text-white py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold mb-4 animate-fade-in">Galería de Proyectos</h1>
                <p className="text-corp-200 text-xl max-w-3xl animate-fade-in delay-200 opacity-0-start">Explore nuestro portafolio de proyectos completados.</p>
              </div>
            </section>

            <section className="py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Filter */}
                <div className="flex flex-wrap gap-2 mb-8">
                  <button onClick={() => setGalleryFilter("all")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${galleryFilter === "all" ? "bg-corp-900 text-white" : "bg-white text-corp-600 border border-gray-200 hover:bg-gray-50"}`}>
                    Todos
                  </button>
                  {projectCategories.map(cat => (
                    <button key={cat} onClick={() => setGalleryFilter(cat)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium ${galleryFilter === cat ? "bg-corp-900 text-white" : "bg-white text-corp-600 border border-gray-200 hover:bg-gray-50"}`}>
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProjects.map((project, i) => (
                    <div key={project.id} className="group rounded-xl overflow-hidden border border-gray-100 bg-white hover-lift animate-scale-in opacity-0-start" style={{ animationDelay: `${i * 80}ms` }}>
                      <div className="h-52 overflow-hidden relative">
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="p-5">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-medium text-accent-600 uppercase">{project.category}</span>
                          <span className="text-xs text-corp-400">{project.year}</span>
                        </div>
                        <h3 className="text-lg font-semibold text-corp-900">{project.title}</h3>
                        <p className="text-corp-500 text-sm mt-1">{project.description}</p>
                        <p className="text-corp-400 text-sm mt-2 flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {project.location}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ====== CONTACT ====== */}
        {currentPage === "contact" && (
          <div>
            <section className="bg-corp-900 text-white py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold mb-4 animate-fade-in">Contáctenos</h1>
                <p className="text-corp-200 text-xl max-w-3xl animate-fade-in delay-200 opacity-0-start">Estamos listos para atender su consulta.</p>
              </div>
            </section>

            <section className="py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="animate-fade-in-left opacity-0-start">
                    <h2 className="text-2xl font-bold text-corp-900 mb-6">Envíenos un Mensaje</h2>
                    {contactSubmitted ? (
                      <div className="bg-green-50 rounded-xl p-8 text-center animate-scale-in">
                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-corp-900 mb-2">Mensaje Enviado</h3>
                        <p className="text-corp-500">Nos pondremos en contacto con usted pronto.</p>
                        <button onClick={() => setContactSubmitted(false)} className="mt-4 text-corp-600 underline text-sm">Enviar otro mensaje</button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium text-corp-700 mb-1 block">Nombre</label>
                            <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-corp-500" placeholder="Su nombre" />
                          </div>
                          <div>
                            <label className="text-sm font-medium text-corp-700 mb-1 block">Empresa</label>
                            <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-corp-500" placeholder="Empresa" />
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-corp-700 mb-1 block">Email</label>
                          <input type="email" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-corp-500" placeholder="correo@empresa.com" />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-corp-700 mb-1 block">Teléfono</label>
                          <input type="tel" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-corp-500" placeholder="+52 55 1234 5678" />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-corp-700 mb-1 block">Mensaje</label>
                          <textarea rows={4} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-corp-500 resize-none" placeholder="Cuéntenos sobre su proyecto..." />
                        </div>
                        <button onClick={() => setContactSubmitted(true)}
                          className="w-full py-3 bg-corp-900 text-white rounded-xl font-medium hover:bg-corp-800 flex items-center justify-center gap-2">
                          <Send className="w-4 h-4" /> Enviar Mensaje
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="animate-fade-in-right opacity-0-start delay-200">
                    <h2 className="text-2xl font-bold text-corp-900 mb-6">Información de Contacto</h2>
                    <div className="space-y-6">
                      {[
                        { icon: MapPin, title: "Oficina Principal", text: "Av. Reforma 500, Piso 15\nCol. Juárez, CDMX 06600" },
                        { icon: Phone, title: "Teléfono", text: "+52 55 1234 5678\n+52 55 8765 4321" },
                        { icon: Mail, title: "Email", text: "info@apex-corp.com\nproyectos@apex-corp.com" },
                        { icon: Clock, title: "Horario", text: "Lunes a Viernes: 8:00 - 18:00\nSábados: 9:00 - 14:00" },
                      ].map((item, i) => (
                        <div key={i} className="flex gap-4">
                          <div className="w-12 h-12 bg-corp-50 rounded-xl flex items-center justify-center flex-shrink-0">
                            <item.icon className="w-6 h-6 text-corp-600" />
                          </div>
                          <div>
                            <p className="font-medium text-corp-900">{item.title}</p>
                            <p className="text-corp-500 text-sm whitespace-pre-line">{item.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ====== BLOG ====== */}
        {currentPage === "blog" && (
          <div>
            <section className="bg-corp-900 text-white py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold mb-4 animate-fade-in">Blog</h1>
                <p className="text-corp-200 text-xl max-w-3xl animate-fade-in delay-200 opacity-0-start">Noticias, artículos y novedades de la industria.</p>
              </div>
            </section>

            <section className="py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                  <div className="relative max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-corp-400" />
                    <input type="text" value={blogSearch} onChange={e => setBlogSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-corp-500"
                      placeholder="Buscar artículos..." />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {filteredPosts.map((post, i) => (
                    <article key={post.id} className="bg-white rounded-xl overflow-hidden border border-gray-100 hover-lift animate-fade-in opacity-0-start" style={{ animationDelay: `${i * 100}ms` }}>
                      <div className="h-48 overflow-hidden">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-3 text-sm text-corp-400 mb-3">
                          <span className="px-2 py-0.5 bg-corp-50 text-corp-700 rounded text-xs font-medium">{post.category}</span>
                          <span>{post.date}</span>
                          <span>• {post.readTime}</span>
                        </div>
                        <h3 className="text-xl font-bold text-corp-900 mb-2">{post.title}</h3>
                        <p className="text-corp-500 text-sm mb-4">{post.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <p className="text-corp-400 text-sm">Por {post.author}</p>
                          <button className="text-corp-600 font-medium text-sm flex items-center gap-1 hover:text-corp-900">
                            Leer más <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ====== JOIN US ====== */}
        {currentPage === "joinus" && (
          <div>
            <section className="bg-corp-900 text-white py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold mb-4 animate-fade-in">Únete a Nuestro Equipo</h1>
                <p className="text-corp-200 text-xl max-w-3xl animate-fade-in delay-200 opacity-0-start">Forma parte de una empresa líder en construcción e infraestructura.</p>
              </div>
            </section>

            <section className="py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Positions */}
                <h2 className="text-2xl font-bold text-corp-900 mb-6">Vacantes Abiertas</h2>
                <div className="space-y-4 mb-12">
                  {jobPositions.map((job, i) => (
                    <div key={job.id} className="bg-white rounded-xl p-6 border border-gray-100 hover-lift animate-fade-in opacity-0-start" style={{ animationDelay: `${i * 100}ms` }}>
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-corp-900">{job.title}</h3>
                          <div className="flex flex-wrap gap-3 mt-2 text-sm text-corp-500">
                            <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" /> {job.department}</span>
                            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {job.location}</span>
                            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {job.type}</span>
                          </div>
                          <p className="text-corp-500 text-sm mt-2">{job.description}</p>
                          {selectedJob === job.id && (
                            <div className="mt-3 animate-slide-down">
                              <p className="text-sm font-medium text-corp-700 mb-2">Requisitos:</p>
                              <ul className="space-y-1">
                                {job.requirements.map((req, j) => (
                                  <li key={j} className="text-corp-500 text-sm flex items-center gap-2">
                                    <CheckCircle className="w-3.5 h-3.5 text-accent-500" /> {req}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                        <button onClick={() => setSelectedJob(selectedJob === job.id ? null : job.id)}
                          className="text-corp-600 hover:text-corp-900 p-2">
                          <ChevronDown className={`w-5 h-5 transition-transform ${selectedJob === job.id ? "rotate-180" : ""}`} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Application Form */}
                <div className="bg-white rounded-xl p-8 border border-gray-100 max-w-2xl mx-auto">
                  <h2 className="text-2xl font-bold text-corp-900 mb-6 text-center">Postularse</h2>
                  {joinSubmitted ? (
                    <div className="text-center animate-scale-in py-6">
                      <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-corp-900 mb-2">Aplicación Enviada</h3>
                      <p className="text-corp-500">Revisaremos su perfil y nos pondremos en contacto.</p>
                      <button onClick={() => setJoinSubmitted(false)} className="mt-4 text-corp-600 underline text-sm">Enviar otra aplicación</button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-corp-700 mb-1 block">Nombre completo</label>
                          <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-xl" placeholder="Su nombre" />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-corp-700 mb-1 block">Email</label>
                          <input type="email" className="w-full px-4 py-3 border border-gray-200 rounded-xl" placeholder="correo@email.com" />
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-corp-700 mb-1 block">Vacante de interés</label>
                        <select className="w-full px-4 py-3 border border-gray-200 rounded-xl text-corp-600">
                          <option>Seleccionar vacante...</option>
                          {jobPositions.map(j => <option key={j.id}>{j.title}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-corp-700 mb-1 block">Mensaje / Experiencia</label>
                        <textarea rows={4} className="w-full px-4 py-3 border border-gray-200 rounded-xl resize-none" placeholder="Cuéntenos sobre su experiencia..." />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-corp-700 mb-1 block">CV (Adjuntar archivo)</label>
                        <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center text-corp-400 hover:border-corp-300 transition-colors cursor-pointer">
                          <FileText className="w-8 h-8 mx-auto mb-2 text-corp-300" />
                          <p className="text-sm">Arrastra o haz click para subir tu CV</p>
                          <p className="text-xs text-corp-300 mt-1">PDF, DOC hasta 5MB</p>
                        </div>
                      </div>
                      <button onClick={() => setJoinSubmitted(true)}
                        className="w-full py-3 bg-corp-900 text-white rounded-xl font-medium hover:bg-corp-800 flex items-center justify-center gap-2">
                        <Send className="w-4 h-4" /> Enviar Postulación
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>
        )}

      </main>
      <Footer />
      {notification && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-corp-900 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in">
          {notification}
        </div>
      )}
    </>
  );
}
