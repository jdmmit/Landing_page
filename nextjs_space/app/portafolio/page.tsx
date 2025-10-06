
"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Code2, Database, Shield, BarChart3, Network, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Sistema de Gestión de Inventarios",
    description: "Desarrollo de sistema completo para control de inventarios farmacéuticos con alertas automáticas y reportes en tiempo real.",
    category: "Desarrollo Web",
    technologies: ["Python", "PostgreSQL", "Flask", "Bootstrap"],
    icon: <Database className="h-8 w-8" />,
    color: "bg-blue-500",
  },
  {
    id: 2,
    title: "Dashboard de Análisis de Ventas",
    description: "Creación de dashboard interactivo en Power BI para visualización de métricas de ventas y rendimiento de puntos de venta.",
    category: "Análisis de Datos",
    technologies: ["Power BI", "Excel", "SQL"],
    icon: <BarChart3 className="h-8 w-8" />,
    color: "bg-green-500",
  },
  {
    id: 3,
    title: "Aplicación de Monitoreo de Redes",
    description: "Herramienta para monitoreo y diagnóstico de redes LAN con visualización de topología y detección de problemas.",
    category: "Redes",
    technologies: ["Python", "Tkinter", "Socket", "Matplotlib"],
    icon: <Network className="h-8 w-8" />,
    color: "bg-purple-500",
  },
  {
    id: 4,
    title: "Sistema de Seguridad con IA",
    description: "Implementación de sistema de detección de amenazas utilizando machine learning y análisis de patrones.",
    category: "Ciberseguridad",
    technologies: ["Python", "TensorFlow", "Scikit-learn"],
    icon: <Shield className="h-8 w-8" />,
    color: "bg-red-500",
  },
  {
    id: 5,
    title: "API REST para E-commerce",
    description: "Desarrollo de API RESTful para plataforma de comercio electrónico con autenticación JWT y gestión de pedidos.",
    category: "Backend",
    technologies: ["Node.js", "Express", "MongoDB", "JWT"],
    icon: <Code2 className="h-8 w-8" />,
    color: "bg-yellow-500",
  },
  {
    id: 6,
    title: "Sistema Embebido IoT",
    description: "Prototipo de sistema IoT para monitoreo ambiental con transmisión de datos en tiempo real a la nube.",
    category: "IoT",
    technologies: ["C++", "Arduino", "MQTT", "Firebase"],
    icon: <Cpu className="h-8 w-8" />,
    color: "bg-indigo-500",
  },
];

const categories = ["Todos", "Desarrollo Web", "Análisis de Datos", "Redes", "Ciberseguridad", "Backend", "IoT"];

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
    <div className="group bg-background border rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className={`${project.color} p-6 text-white`}>
        <div className="flex items-center justify-between mb-4">
          {project.icon}
          <span className="text-xs font-semibold px-2 py-1 bg-white/20 rounded-full">
            {project.category}
          </span>
        </div>
        <h3 className="text-xl font-bold mb-2">{project.title}</h3>
      </div>
      
      <div className="p-6">
        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2 py-1 bg-muted rounded-md text-muted-foreground font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
