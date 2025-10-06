
"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Code2, Database, Shield, BarChart3, Network, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Hackathon Talento TECH 2025",
    description: "Proyecto desarrollado durante el Hackathon Talento TECH 2025. Solución innovadora que combina tecnologías emergentes para resolver desafíos del sector tecnológico. Incluye desarrollo full-stack, integración de APIs y optimización de rendimiento.",
    category: "Desarrollo Web",
    technologies: ["Python", "JavaScript", "APIs", "Git", "Hackathon"],
    icon: <Code2 className="h-8 w-8" />,
    color: "bg-indigo-500",
    githubUrl: "https://github.com/jdmmit",
    demoUrl: "#",
  },
  {
    id: 2,
    title: "APP Citas Médicas",
    description: "Sistema completo para gestión de citas médicas desarrollado con tecnologías web modernas. Incluye panel de administración, sistema de notificaciones, base de datos optimizada y diseño responsivo para una experiencia de usuario excepcional.",
    category: "Desarrollo Web",
    technologies: ["Web Development", "Database", "UI/UX", "JavaScript", "HTML/CSS"],
    icon: <Database className="h-8 w-8" />,
    color: "bg-emerald-500",
    githubUrl: "https://github.com/jdmmit/APP_Citas_Medicas",
    demoUrl: "#",
  },
  {
    id: 3,
    title: "Dashboard de Análisis de Datos con Power BI",
    description: "Dashboard interactivo para análisis de métricas empresariales desarrollado con Power BI y Python para automatización de datos. Incluye reportes dinámicos, visualizaciones personalizadas y conexión automática a bases de datos SQL para actualización en tiempo real.",
    category: "Business Intelligence",
    technologies: ["Power BI", "Python", "SQL", "Data Analysis", "Business Intelligence"],
    icon: <BarChart3 className="h-8 w-8" />,
    color: "bg-amber-500",
    githubUrl: "https://github.com/jdmmit/Dashboard_de_An-lisis_de_Datos_con_Power_BI",
    demoUrl: "#",
  },
];

const categories = ["Todos", "Desarrollo Web", "Business Intelligence"];

export default function PortafolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  const filteredProjects = selectedCategory === "Todos"
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        <section className="w-full py-16 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl sm:text-5xl font-bold mb-4">Portafolio de Proyectos</h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Explora los proyectos en los que he trabajado, aplicando tecnología para resolver problemas reales
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Projects Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-16 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">¿Tienes un proyecto en mente?</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Me encantaría colaborar contigo en tu próximo proyecto
            </p>
            <Button asChild size="lg">
              <a href="/contacto">Hablemos</a>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function ProjectCard({ project }: { project: typeof projects[0] }) {
  return (
    <div className="group bg-background border rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col">
      <div className={`${project.color} p-6 text-white`}>
        <div className="flex items-center justify-between mb-4">
          {project.icon}
          <span className="text-xs font-semibold px-2 py-1 bg-white/20 rounded-full">
            {project.category}
          </span>
        </div>
        <h3 className="text-xl font-bold mb-2">{project.title}</h3>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2 py-1 bg-muted rounded-md text-muted-foreground font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-2 pt-4 border-t">
          <Button asChild variant="default" size="sm" className="flex-1">
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Code2 className="mr-2 h-4 w-4" />
              Código
            </a>
          </Button>
          {project.demoUrl !== "#" && (
            <Button asChild variant="outline" size="sm" className="flex-1">
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                Ver Demo
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
