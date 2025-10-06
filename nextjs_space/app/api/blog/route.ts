
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const published = searchParams.get("published");

    const posts = await prisma.blogPost.findMany({
      where: {
        ...(category && category !== "all" ? { category } : {}),
        ...(published === "true" ? { published: true } : {}),
      },
      include: {
        author: {
          select: {
            name: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(posts);
  } catch (error) {
    console.error("Error fetching posts:", error);
    return NextResponse.json(
      { error: "Error al obtener publicaciones" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const body = await req.json();
    const { title, content, excerpt, featuredImage, category, tags, published } = body;

    if (!title || !content || !category) {
      return NextResponse.json(
        { error: "Título, contenido y categoría son requeridos" },
        { status: 400 }
      );
    }

    const slug = title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();

    const post = await prisma.blogPost.create({
      data: {
        title,
        slug: `${slug}-${Date.now()}`,
        content,
        excerpt: excerpt || null,
        featuredImage: featuredImage || null,
        category,
        tags: tags || [],
        published: published || false,
        publishedAt: published ? new Date() : null,
        authorId: (session.user as any).id,
      },
      include: {
        author: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });

    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    console.error("Error creating post:", error);
    return NextResponse.json(
      { error: "Error al crear publicación" },
      { status: 500 }
    );
  }
}
