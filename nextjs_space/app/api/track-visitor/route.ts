
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    let { ip, page, referrer, userAgent } = body;
    
    // Si la IP viene como "client-side", obtenerla de los headers del request
    if (ip === "client-side") {
      const forwarded = req.headers.get("x-forwarded-for");
      ip = forwarded ? forwarded.split(",")[0] : req.headers.get("x-real-ip") || "unknown";
    }
    
    // Tracking básico sin geolocalización (se puede agregar después usando API externa si es necesario)
    await prisma.visitor.create({
      data: {
        ip: ip || "unknown",
        country: null, // Puede integrarse con una API de geolocalización externa si se requiere
        city: null,
        region: null,
        page: page || "/",
        referrer: referrer,
        userAgent: userAgent,
      },
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error tracking visitor:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
