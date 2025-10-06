
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed de la base de datos...");

  // Crear usuario admin por defecto
  const hashedPassword = await bcrypt.hash("johndoe123", 10);
  
  const admin = await prisma.user.upsert({
    where: { email: "john@doe.com" },
    update: {},
    create: {
      email: "john@doe.com",
      password: hashedPassword,
      name: "Admin",
      role: "admin",
    },
  });

  console.log("✅ Usuario admin creado:", admin.email);

  // Crear publicaciones de blog de ejemplo
  const blogCategories = ["Tecnología", "Desarrollo", "Tutoriales", "Redes", "Seguridad"];
  
  const blogPosts = [
    {
      title: "Introducción al Desarrollo Web Moderno",
      content: `
        <p>El desarrollo web ha evolucionado significativamente en los últimos años. Hoy en día, las aplicaciones web son más complejas, interactivas y potentes que nunca.</p>
        
        <h2>Tecnologías Fundamentales</h2>
        <p>Las tecnologías fundamentales del desarrollo web incluyen:</p>
        <ul>
          <li><strong>Frontend:</strong> HTML, CSS, JavaScript, React, Next.js</li>
          <li><strong>Backend:</strong> Node.js, Python, PostgreSQL</li>
          <li><strong>DevOps:</strong> Docker, CI/CD, Cloud Services</li>
        </ul>
        
        <h2>Mejores Prácticas</h2>
        <p>Es importante seguir las mejores prácticas de la industria para crear aplicaciones escalables y mantenibles.</p>
      `,
      excerpt: "Explora las tecnologías y prácticas fundamentales del desarrollo web moderno",
      category: "Desarrollo",
      tags: ["web", "desarrollo", "javascript"],
      featuredImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop",
    },
    {
      title: "Seguridad en Aplicaciones Web",
      content: `
        <p>La seguridad es un aspecto crítico en el desarrollo de aplicaciones web. Proteger los datos de los usuarios y prevenir vulnerabilidades es fundamental.</p>
        
        <h2>Amenazas Comunes</h2>
        <ul>
          <li>SQL Injection</li>
          <li>Cross-Site Scripting (XSS)</li>
          <li>Cross-Site Request Forgery (CSRF)</li>
          <li>Ataques de fuerza bruta</li>
        </ul>
        
        <h2>Medidas de Protección</h2>
        <p>Implementar autenticación robusta, validación de entrada, y mantener las dependencias actualizadas son pasos esenciales.</p>
      `,
      excerpt: "Aprende sobre las principales amenazas de seguridad y cómo proteger tus aplicaciones",
      category: "Seguridad",
      tags: ["seguridad", "ciberseguridad", "web"],
      featuredImage: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop",
    },
    {
      title: "Optimización de Redes: Guía Completa",
      content: `
        <p>Una red bien optimizada es esencial para el rendimiento de cualquier infraestructura tecnológica.</p>
        
        <h2>Conceptos Clave</h2>
        <p>Entender los protocolos de red, el enrutamiento y la gestión del ancho de banda es fundamental.</p>
        
        <h2>Herramientas de Monitoreo</h2>
        <p>Existen diversas herramientas para monitorear y diagnosticar problemas de red en tiempo real.</p>
      `,
      excerpt: "Descubre cómo optimizar el rendimiento de tu red con las mejores prácticas",
      category: "Redes",
      tags: ["redes", "optimización", "infraestructura"],
      featuredImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop",
    },
  ];

  for (const post of blogPosts) {
    const slug = post.title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");

    await prisma.blogPost.upsert({
      where: { slug: `${slug}-${Date.now()}` },
      update: {},
      create: {
        title: post.title,
        slug: `${slug}-${Date.now()}`,
        content: post.content,
        excerpt: post.excerpt,
        featuredImage: post.featuredImage,
        category: post.category,
        tags: post.tags,
        published: true,
        publishedAt: new Date(),
        authorId: admin.id,
      },
    });
  }

  console.log("✅ Publicaciones de blog creadas");

  // Crear algunos registros de visitantes de ejemplo
  const pages = ["/", "/sobre-mi", "/cv", "/portafolio", "/blog", "/contacto"];

  for (let i = 0; i < 20; i++) {
    await prisma.visitor.create({
      data: {
        ip: `192.168.1.${Math.floor(Math.random() * 255)}`,
        country: null,
        city: null,
        region: null,
        page: pages[Math.floor(Math.random() * pages.length)],
        referrer: "https://google.com",
        userAgent: "Mozilla/5.0",
        timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      },
    });
  }

  console.log("✅ Registros de visitantes creados");

  console.log("🎉 Seed completado exitosamente!");
}

main()
  .catch((e) => {
    console.error("❌ Error durante el seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
