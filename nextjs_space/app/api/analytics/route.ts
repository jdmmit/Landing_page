
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const days = parseInt(searchParams.get("days") || "7");

    const dateFrom = new Date();
    dateFrom.setDate(dateFrom.getDate() - days);

    // Total de visitantes
    const totalVisitors = await prisma.visitor.count({
      where: {
        timestamp: {
          gte: dateFrom,
        },
      },
    });

    // Visitantes por día
    const visitorsByDay = await prisma.$queryRaw<Array<{ date: Date; count: bigint }>>`
      SELECT DATE(timestamp) as date, COUNT(*)::bigint as count
      FROM "Visitor"
      WHERE timestamp >= ${dateFrom}
      GROUP BY DATE(timestamp)
      ORDER BY date ASC
    `;

    // Páginas más visitadas
    const pageViews = await prisma.visitor.groupBy({
      by: ["page"],
      _count: {
        page: true,
      },
      where: {
        timestamp: {
          gte: dateFrom,
        },
      },
      orderBy: {
        _count: {
          page: "desc",
        },
      },
      take: 10,
    });

    // Visitantes por país
    const visitorsByCountry = await prisma.visitor.groupBy({
      by: ["country"],
      _count: {
        country: true,
      },
      where: {
        timestamp: {
          gte: dateFrom,
        },
        country: {
          not: null,
        },
      },
      orderBy: {
        _count: {
          country: "desc",
        },
      },
      take: 10,
    });

    // Convertir BigInt a string para JSON
    const visitorsByDayFormatted = visitorsByDay.map((item) => ({
      date: item.date,
      count: Number(item.count),
    }));

    return NextResponse.json({
      totalVisitors,
      visitorsByDay: visitorsByDayFormatted,
      pageViews: pageViews.map((pv) => ({
        page: pv.page,
        count: pv._count.page,
      })),
      visitorsByCountry: visitorsByCountry.map((vc) => ({
        country: vc.country || "Desconocido",
        count: vc._count.country,
      })),
    });
  } catch (error) {
    console.error("Error fetching analytics:", error);
    return NextResponse.json(
      { error: "Error al obtener analytics" },
      { status: 500 }
    );
  }
}
