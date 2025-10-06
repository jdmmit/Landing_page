
import { prisma } from "./db";

export async function trackVisitor(request: Request, page: string) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0] : request.headers.get("x-real-ip") || "unknown";
    
    const referrer = request.headers.get("referer") || request.headers.get("referrer") || null;
    const userAgent = request.headers.get("user-agent") || null;

    await prisma.visitor.create({
      data: {
        ip: ip,
        country: null,
        city: null,
        region: null,
        page: page,
        referrer: referrer,
        userAgent: userAgent,
      },
    });
  } catch (error) {
    console.error("Error tracking visitor:", error);
  }
}
