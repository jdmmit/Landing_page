
"use client";

import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";

interface AnalyticsData {
  totalVisitors: number;
  visitorsByDay: { date: string; count: number }[];
  pageViews: { page: string; count: number }[];
  visitorsByCountry: { country: string; count: number }[];
}

const COLORS = ["#60B5FF", "#FF9149", "#FF9898", "#FF90BB", "#80D8C3", "#A19AD3", "#72BF78", "#FF6363"];

export function AnalyticsDashboard() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [days, setDays] = useState(7);

  useEffect(() => {
    fetchAnalytics();
  }, [days]);

  const fetchAnalytics = async () => {
    try {
      const response = await fetch(`/api/analytics?days=${days}`);
      const data = await response.json();
      setAnalytics(data);
    } catch (error) {
      console.error("Error fetching analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-background border rounded-xl shadow-sm p-6">
        <p className="text-muted-foreground text-center">Cargando analytics...</p>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="bg-background border rounded-xl shadow-sm p-6">
        <p className="text-muted-foreground text-center">No hay datos disponibles</p>
      </div>
    );
  }

  const visitorsByDayFormatted = analytics.visitorsByDay.map((item) => ({
    ...item,
    date: new Date(item.date).toLocaleDateString("es-ES", { month: "short", day: "numeric" }),
  }));

  return (
    <div className="space-y-6">
      {/* Visitors by Day */}
      <div className="bg-background border rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Visitantes por Día</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setDays(7)}
              className={`px-3 py-1 text-sm rounded-md ${
                days === 7 ? "bg-primary text-primary-foreground" : "bg-muted"
              }`}
            >
              7 días
            </button>
            <button
              onClick={() => setDays(30)}
              className={`px-3 py-1 text-sm rounded-md ${
                days === 30 ? "bg-primary text-primary-foreground" : "bg-muted"
              }`}
            >
              30 días
            </button>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={visitorsByDayFormatted}>
            <XAxis 
              dataKey="date" 
              tickLine={false}
              tick={{ fontSize: 10 }}
              label={{ value: "Fecha", position: "insideBottom", offset: -15, style: { textAnchor: "middle", fontSize: 11 } }}
            />
            <YAxis 
              tickLine={false}
              tick={{ fontSize: 10 }}
              label={{ value: "Visitantes", angle: -90, position: "insideLeft", style: { textAnchor: "middle", fontSize: 11 } }}
            />
            <Tooltip 
              contentStyle={{ fontSize: 11 }}
            />
            <Line 
              type="monotone" 
              dataKey="count" 
              stroke="#60B5FF" 
              strokeWidth={2}
              dot={{ fill: "#60B5FF", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Page Views */}
        <div className="bg-background border rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold mb-6">Páginas Más Visitadas</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analytics.pageViews.slice(0, 5)}>
              <XAxis 
                dataKey="page" 
                tickLine={false}
                tick={{ fontSize: 10 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                tickLine={false}
                tick={{ fontSize: 10 }}
              />
              <Tooltip 
                contentStyle={{ fontSize: 11 }}
              />
              <Bar dataKey="count" fill="#FF9149" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Visitors by Country */}
        <div className="bg-background border rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold mb-6">Visitantes por País</h2>
          {analytics.visitorsByCountry && analytics.visitorsByCountry.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analytics.visitorsByCountry.slice(0, 5)}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ country, percent }) => `${country} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {analytics.visitorsByCountry.slice(0, 5).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ fontSize: 11 }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-muted-foreground">
              <p>Datos de ubicación no disponibles</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
