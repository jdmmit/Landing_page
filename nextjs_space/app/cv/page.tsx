
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Download, Mail, MapPin, Phone, Briefcase, Award, Code, Book } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "CV Interactivo - Juan David Murillo Mejía",
  description: "Currículum vitae interactivo de Juan David Murillo Mejía",
};

export default function CVPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        <section className="w-full py-16 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold mb-4">Currículum Vitae</h1>
              <p className="text-muted-foreground mb-6">Versión interactiva de mi trayectoria profesional</p>
              <Button asChild>
                <a href="/assets/cv-juan-david-murillo.pdf" download>
                  <Download className="mr-2 h-5 w-5" />
                  Descargar PDF
                </a>
              </Button>
            </div>

            {/* Header CV */}
            <div className="bg-background border rounded-xl shadow-lg p-8 mb-8">
              <div className="text-center mb-6">
                <div className="inline-flex h-24 w-24 rounded-full bg-gradient-to-br from-primary to-primary/50 items-center justify-center mb-4">
                  <span className="text-3xl font-bold text-white">JDM</span>
                </div>
                <h2 className="text-3xl font-bold mb-2">Juan David Murillo Mejía</h2>
                <p className="text-lg text-muted-foreground mb-4">
                  Desarrollador e Ingeniero en Formación
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <ContactInfo icon={<Mail />} text="juandavidmm0718@gmail.com" />
                <ContactInfo icon={<Phone />} text="+57 3015371477" />
                <ContactInfo icon={<MapPin />} text="Medellín, Colombia" />
                <ContactInfo icon={<Code />} text="juandmurilom.com.co" />
              </div>
            </div>

            {/* Perfil Profesional */}
            <CVSection
              icon={<Briefcase />}
              title="Perfil Profesional"
              color="bg-blue-500"
            >
              <p className="text-muted-foreground leading-relaxed">
                Desarrollador e ingeniero en formación, con pasión por la tecnología y la innovación.
                Me especializo en crear soluciones digitales eficientes y de alto impacto que conectan
                creatividad con resultados reales. Amplia experiencia en gestión de puntos de venta,
                liderazgo de equipos y optimización de procesos.
              </p>
            </CVSection>

            {/* Formación */}
            <CVSection
              icon={<Award />}
              title="Formación Académica"
              color="bg-green-500"
            >
              <div className="space-y-6">
                <CVItem
                  title="Ingeniería de Telecomunicaciones"
                  subtitle="Universidad de Antioquia, Medellín"
                  period="agosto 2024 - presente"
                  items={[
                    "Diseño y optimización de sistemas de comunicación inalámbrica",
                    "Transmisión de señales y modulación digital",
                    "Redes de fibra óptica y tecnologías avanzadas"
                  ]}
                />
                <CVItem
                  title="Tecnólogo en Análisis y Desarrollo de Software"
                  subtitle="SENA, Medellín"
                  period="agosto 2023 - presente"
                  items={[
                    "Desarrollo de aplicaciones con lenguajes modernos",
                    "Análisis de requerimientos de software",
                    "Implementación de bases de datos relacionales"
                  ]}
                />
                <CVItem
                  title="Tecnólogo en Regencia de Farmacia"
                  subtitle="SENA, Medellín"
                  period="septiembre 2011"
                  items={[
                    "Gestión de inventarios farmacéuticos",
                    "Normativas sanitarias y legales",
                    "Administración de puntos de venta"
                  ]}
                />
              </div>
            </CVSection>

            {/* Experiencia */}
            <CVSection
              icon={<Briefcase />}
              title="Experiencia Profesional"
              color="bg-purple-500"
            >
              <div className="space-y-6">
                <CVItem
                  title="Administrador de Punto de Venta"
                  subtitle="Droguería San David Bello - Bello"
                  period="julio 2023 - mayo 2025"
                  items={[
                    "Liderazgo de equipos y optimización de procesos",
                    "Gestión administrativa y contable de ventas",
                    "Manejo de inventarios y control de caja"
                  ]}
                />
                <CVItem
                  title="Administrador de Punto de Venta"
                  subtitle="Ortopédicos Futuro Medellín - Medellín"
                  period="enero 2023 - julio 2023"
                  items={[
                    "Gestión de ventas diarias y mensuales",
                    "Elaboración de compras",
                    "Supervisión del talento humano"
                  ]}
                />
                <CVItem
                  title="Administrador de Punto de Venta"
                  subtitle="Caldasfarma - Caldas"
                  period="diciembre 2017 - septiembre 2021"
                  items={[
                    "Gestión administrativa y contable",
                    "Manejo de inventarios"
                  ]}
                />
                <CVItem
                  title="Administrador de Punto de Venta"
                  subtitle="Distribuidora Pasteur - Medellín"
                  period="mayo 2001 - octubre 2017"
                  items={[
                    "16 años de experiencia en administración",
                    "Gestión de ventas y talento humano"
                  ]}
                />
              </div>
            </CVSection>

            {/* Cursos y Certificaciones */}
            <CVSection
              icon={<Book />}
              title="Cursos y Certificaciones"
              color="bg-orange-500"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <CertificationBadge title="Redes Informáticas" date="octubre 2024" />
                <CertificationBadge title="Google Coursera" date="junio 2024" />
                <CertificationBadge title="Ciberseguridad Google" date="febrero 2024" />
                <CertificationBadge title="Análisis de Datos" date="2024" />
                <CertificationBadge title="Inteligencia Artificial" date="2024" />
                <CertificationBadge title="Bases de Datos SQL" date="2024" />
                <CertificationBadge title="Power BI" date="2024" />
                <CertificationBadge title="Soporte Técnico" date="agosto 2025" />
              </div>
            </CVSection>

            {/* Habilidades */}
            <CVSection
              icon={<Code />}
              title="Habilidades"
              color="bg-red-500"
            >
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Técnicas</h4>
                  <div className="space-y-2">
                    {["Git & GitHub", "Python", "C++", "Bases de Datos", "Power BI", "Análisis de Datos"].map((skill) => (
                      <div key={skill} className="flex items-center">
                        <div className="h-2 w-2 rounded-full bg-primary mr-2" />
                        <span className="text-sm text-muted-foreground">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Gestión</h4>
                  <div className="space-y-2">
                    {["Inventarios", "Punto de Venta", "Control de Caja", "Compras", "Capacitación"].map((skill) => (
                      <div key={skill} className="flex items-center">
                        <div className="h-2 w-2 rounded-full bg-primary mr-2" />
                        <span className="text-sm text-muted-foreground">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Blandas</h4>
                  <div className="space-y-2">
                    {["Liderazgo", "Trabajo en Equipo", "Comunicación", "Empatía", "Proactividad"].map((skill) => (
                      <div key={skill} className="flex items-center">
                        <div className="h-2 w-2 rounded-full bg-primary mr-2" />
                        <span className="text-sm text-muted-foreground">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CVSection>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function ContactInfo({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center text-sm">
      <div className="mr-2 text-primary">{icon}</div>
      <span className="text-muted-foreground">{text}</span>
    </div>
  );
}

function CVSection({ 
  icon, 
  title, 
  color, 
  children 
}: { 
  icon: React.ReactNode; 
  title: string; 
  color: string; 
  children: React.ReactNode 
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center mb-6">
        <div className={`${color} text-white p-2 rounded-lg mr-3`}>
          {icon}
        </div>
        <h3 className="text-2xl font-bold">{title}</h3>
      </div>
      <div className="bg-background border rounded-xl shadow-sm p-6">
        {children}
      </div>
    </div>
  );
}

function CVItem({ 
  title, 
  subtitle, 
  period, 
  items 
}: { 
  title: string; 
  subtitle: string; 
  period: string; 
  items: string[] 
}) {
  return (
    <div className="border-l-2 border-primary pl-4 pb-4 last:pb-0">
      <h4 className="text-lg font-semibold mb-1">{title}</h4>
      <p className="text-primary text-sm font-medium mb-1">{subtitle}</p>
      <p className="text-xs text-muted-foreground mb-3">{period}</p>
      <ul className="space-y-1">
        {items.map((item, index) => (
          <li key={index} className="text-sm text-muted-foreground flex">
            <span className="mr-2">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CertificationBadge({ title, date }: { title: string; date: string }) {
  return (
    <div className="bg-muted/50 rounded-lg p-4 border hover:border-primary transition-colors">
      <h4 className="font-semibold text-sm mb-1">{title}</h4>
      <p className="text-xs text-muted-foreground">{date}</p>
    </div>
  );
}
