
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Mail, MapPin, Calendar, Award, Briefcase } from "lucide-react";

export const metadata = {
  title: "Sobre Mí - Juan David Murillo Mejía",
  description: "Conoce más sobre mi trayectoria profesional, formación académica y experiencia",
};

export default function SobreMiPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* Header */}
        <section className="w-full py-16 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Sobre Mí</h1>
            <p className="text-xl text-muted-foreground">
              Conoce mi trayectoria profesional y académica
            </p>
          </div>
        </section>

        {/* Perfil */}
        <section className="w-full py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-background border rounded-xl shadow-sm p-8">
              <div className="flex items-center justify-center mb-6">
                <div className="h-32 w-32 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center">
                  <span className="text-5xl font-bold text-white">JDM</span>
                </div>
              </div>
              
              <h2 className="text-3xl font-bold text-center mb-6">Juan David Murillo Mejía</h2>
              
              <div className="space-y-3 mb-8">
                <InfoItem icon={<Mail />} text="juandavidmm0718@gmail.com" />
                <InfoItem icon={<MapPin />} text="Medellín, Colombia" />
                <InfoItem icon={<Calendar />} text="18 de julio de 1982" />
              </div>

              <div className="prose prose-slate dark:prose-invert max-w-none">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Desarrollador e ingeniero en formación con pasión por la tecnología y la innovación.
                  Me especializo en crear soluciones digitales eficientes y de alto impacto que conectan
                  creatividad con resultados reales.
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground mt-4">
                  Con experiencia en gestión de puntos de venta y administración, combino habilidades
                  técnicas con capacidades de liderazgo para entregar proyectos exitosos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Formación */}
        <section className="w-full py-12 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center mb-8">
              <Award className="h-8 w-8 mr-3 text-primary" />
              <h2 className="text-3xl font-bold">Formación Académica</h2>
            </div>

            <div className="space-y-6">
              <EducationCard
                title="Ingeniería de Telecomunicaciones"
                institution="Universidad de Antioquia, Medellín"
                period="agosto 2024 - presente"
                description={[
                  "Diseño y optimización de sistemas de comunicación inalámbrica y redes móviles",
                  "Estudio y aplicación de técnicas de transmisión de señales y modulación digital",
                  "Implementación y gestión de redes de fibra óptica y tecnologías de transmisión avanzadas"
                ]}
              />

              <EducationCard
                title="Tecnólogo en Análisis y Desarrollo de Software"
                institution="SENA, Medellín"
                period="agosto 2023 - presente"
                description={[
                  "Diseño y desarrollo de aplicaciones de software utilizando lenguajes de programación modernos",
                  "Análisis de requerimientos para la creación de soluciones informáticas eficientes",
                  "Implementación de bases de datos relacionales para el almacenamiento y gestión de información"
                ]}
              />

              <EducationCard
                title="Tecnólogo en Regencia de Farmacia"
                institution="SENA, Medellín"
                period="septiembre 2011"
                description={[
                  "Gestión y control eficiente de inventarios farmacéuticos",
                  "Conocimiento en normativas sanitarias y legales aplicables a la dispensación de medicamentos",
                  "Administración y supervisión de puntos de venta en farmacias"
                ]}
              />
            </div>
          </div>
        </section>

        {/* Experiencia */}
        <section className="w-full py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center mb-8">
              <Briefcase className="h-8 w-8 mr-3 text-primary" />
              <h2 className="text-3xl font-bold">Experiencia Profesional</h2>
            </div>

            <div className="space-y-6">
              <ExperienceCard
                title="Administrador de Punto de Venta"
                company="Droguería San David Bello"
                location="Bello"
                period="julio 2023 - mayo 2025"
                responsibilities={[
                  "Liderazgo de equipos optimizando procesos para incrementar ventas y satisfacción del cliente",
                  "Gestión administrativa y contable de ventas con informes estadísticos de crecimiento",
                  "Manejo de inventarios y control de caja",
                  "Supervisión del talento humano dentro del punto de venta"
                ]}
              />

              <ExperienceCard
                title="Administrador de Punto de Venta"
                company="Ortopédicos Futuro Medellín"
                location="Medellín"
                period="enero 2023 - julio 2023"
                responsibilities={[
                  "Gestión administrativa y contable de ventas diarias y mensuales",
                  "Elaboración de compras internas y externas",
                  "Trabajo en equipo y manejo del inventario",
                  "Supervisión del talento humano"
                ]}
              />

              <ExperienceCard
                title="Administrador de Punto de Venta"
                company="Caldasfarma"
                location="Caldas"
                period="diciembre 2017 - septiembre 2021"
                responsibilities={[
                  "Gestión administrativa y contable de ventas con informes estadísticos",
                  "Manejo del inventario y supervisión del talento humano"
                ]}
              />

              <ExperienceCard
                title="Administrador de Punto de Venta"
                company="Distribuidora Pasteur"
                location="Medellín"
                period="mayo 2001 - octubre 2017"
                responsibilities={[
                  "Gestión administrativa y contable de ventas diarias y mensuales",
                  "Elaboración de compras y manejo de inventario",
                  "Supervisión del talento humano durante más de 16 años"
                ]}
              />
            </div>
          </div>
        </section>

        {/* Habilidades */}
        <section className="w-full py-12 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-8">Habilidades y Competencias</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <SkillsCard
                title="Habilidades Técnicas"
                skills={[
                  "Python, C++",
                  "Git & GitHub",
                  "Bases de Datos (SQL)",
                  "Power BI",
                  "Análisis de Datos",
                  "Ciberseguridad",
                  "Redes Informáticas"
                ]}
              />
              
              <SkillsCard
                title="Habilidades Blandas"
                skills={[
                  "Trabajo en equipo",
                  "Liderazgo",
                  "Comunicación efectiva",
                  "Orientación al cliente",
                  "Gestión del estrés",
                  "Proactividad",
                  "Empatía",
                  "Resolución de problemas"
                ]}
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function InfoItem({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center text-muted-foreground">
      <div className="mr-3 text-primary">{icon}</div>
      <span>{text}</span>
    </div>
  );
}

function EducationCard({ 
  title, 
  institution, 
  period, 
  description 
}: { 
  title: string; 
  institution: string; 
  period: string; 
  description: string[] 
}) {
  return (
    <div className="bg-background border rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
      <h3 className="text-xl font-semibold mb-1">{title}</h3>
      <p className="text-primary font-medium mb-1">{institution}</p>
      <p className="text-sm text-muted-foreground mb-4">{period}</p>
      <ul className="space-y-2">
        {description.map((item, index) => (
          <li key={index} className="text-muted-foreground text-sm flex">
            <span className="mr-2">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ExperienceCard({ 
  title, 
  company, 
  location, 
  period, 
  responsibilities 
}: { 
  title: string; 
  company: string; 
  location: string; 
  period: string; 
  responsibilities: string[] 
}) {
  return (
    <div className="bg-background border rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
      <h3 className="text-xl font-semibold mb-1">{title}</h3>
      <p className="text-primary font-medium mb-1">{company} - {location}</p>
      <p className="text-sm text-muted-foreground mb-4">{period}</p>
      <ul className="space-y-2">
        {responsibilities.map((item, index) => (
          <li key={index} className="text-muted-foreground text-sm flex">
            <span className="mr-2">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SkillsCard({ title, skills }: { title: string; skills: string[] }) {
  return (
    <div className="bg-background border rounded-xl shadow-sm p-6">
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
