
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Rocket, Users, Download } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Inicio - Juan David Murillo Mejía",
  description: "Desarrollador e ingeniero en formación, especializado en crear soluciones digitales eficientes y de alto impacto",
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full py-20 lg:py-32 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                  Hola, soy{" "}
                  <span className="text-primary">Juan David Murillo</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Desarrollador e ingeniero en formación con pasión por la tecnología y la innovación.
                  Me especializo en crear soluciones digitales eficientes y de alto impacto.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button asChild size="lg">
                    <Link href="/portafolio">
                      Ver Proyectos <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/contacto">
                      Contactar
                    </Link>
                  </Button>
                  <Button asChild variant="secondary" size="lg">
                    <a href="/assets/cv-juan-david-murillo.pdf" download>
                      <Download className="mr-2 h-5 w-5" />
                      Descargar CV
                    </a>
                  </Button>
                </div>
              </div>
              
              <div className="relative aspect-square max-w-md mx-auto lg:max-w-none">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-primary/5 rounded-3xl" />
                <div className="relative h-full flex items-center justify-center">
                  <div className="text-9xl font-bold text-primary/10">JDM</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="w-full py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">¿Qué hago?</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Combino creatividad con resultados reales para entregar soluciones tecnológicas de calidad
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard
                icon={<Code className="h-10 w-10" />}
                title="Desarrollo de Software"
                description="Diseño y desarrollo de aplicaciones utilizando tecnologías modernas y mejores prácticas de la industria."
              />
              <FeatureCard
                icon={<Rocket className="h-10 w-10" />}
                title="Soluciones Innovadoras"
                description="Análisis de requerimientos para crear soluciones informáticas eficientes adaptadas a cada necesidad."
              />
              <FeatureCard
                icon={<Users className="h-10 w-10" />}
                title="Trabajo en Equipo"
                description="Experiencia liderando equipos y optimizando procesos para alcanzar objetivos comunes."
              />
            </div>
          </div>
        </section>

        {/* Latest Blog Posts Section */}
        <section className="w-full py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl font-bold mb-2">Últimas Publicaciones</h2>
                <p className="text-muted-foreground">Artículos y reflexiones sobre tecnología</p>
              </div>
              <Button asChild variant="outline">
                <Link href="/blog">Ver todo</Link>
              </Button>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <BlogPreviewCard
                title="Próximamente"
                excerpt="Contenido en desarrollo..."
                date="2025"
                category="General"
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-20 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl font-bold">¿Tienes un proyecto en mente?</h2>
            <p className="text-lg opacity-90">
              Estoy disponible para colaborar en proyectos innovadores y desafiantes
            </p>
            <Button asChild size="lg" variant="secondary">
              <Link href="/contacto">
                Hablemos <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="group p-6 rounded-xl bg-background border shadow-sm hover:shadow-md transition-all duration-300">
      <div className="mb-4 text-primary group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

function BlogPreviewCard({ title, excerpt, date, category }: { title: string; excerpt: string; date: string; category: string }) {
  return (
    <div className="group p-6 rounded-xl bg-background border shadow-sm hover:shadow-md transition-all duration-300">
      <div className="mb-3">
        <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
          {category}
        </span>
      </div>
      <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{excerpt}</p>
      <div className="text-xs text-muted-foreground">{date}</div>
    </div>
  );
}
