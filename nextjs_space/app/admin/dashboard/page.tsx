
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AdminNav } from "@/components/admin-nav";
import { prisma } from "@/lib/db";
import { AnalyticsDashboard } from "@/components/analytics-dashboard";
import { Users, FileText, Mail, Eye } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/admin/login");
  }

  // Obtener estadísticas
  const [totalVisitors, totalPosts, totalContacts, recentContacts] = await Promise.all([
    prisma.visitor.count(),
    prisma.blogPost.count(),
    prisma.contact.count(),
    prisma.contact.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <div className="min-h-screen bg-muted/20">
      <AdminNav />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Bienvenido, {session.user?.name || session.user?.email}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={<Users className="h-6 w-6" />}
            title="Total Visitantes"
            value={totalVisitors.toString()}
            color="bg-blue-500"
          />
          <StatCard
            icon={<FileText className="h-6 w-6" />}
            title="Publicaciones"
            value={totalPosts.toString()}
            color="bg-green-500"
          />
          <StatCard
            icon={<Mail className="h-6 w-6" />}
            title="Mensajes"
            value={totalContacts.toString()}
            color="bg-purple-500"
          />
          <StatCard
            icon={<Eye className="h-6 w-6" />}
            title="Views Total"
            value={totalVisitors.toString()}
            color="bg-orange-500"
          />
        </div>

        {/* Analytics Dashboard */}
        <AnalyticsDashboard />

        {/* Recent Contacts */}
        <div className="mt-8 bg-background border rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold mb-4">Mensajes Recientes</h2>
          {recentContacts.length > 0 ? (
            <div className="space-y-4">
              {recentContacts.map((contact) => (
                <div
                  key={contact.id}
                  className="flex items-start justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold">{contact.name}</h3>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          contact.status === "unread"
                            ? "bg-primary/10 text-primary"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {contact.status === "unread" ? "No leído" : "Leído"}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{contact.email}</p>
                    <p className="text-sm font-medium">{contact.subject}</p>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(contact.createdAt).toLocaleDateString("es-ES")}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">No hay mensajes recientes</p>
          )}
        </div>
      </main>
    </div>
  );
}

function StatCard({
  icon,
  title,
  value,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  color: string;
}) {
  return (
    <div className="bg-background border rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`${color} text-white p-3 rounded-lg`}>{icon}</div>
      </div>
      <h3 className="text-2xl font-bold mb-1">{value}</h3>
      <p className="text-sm text-muted-foreground">{title}</p>
    </div>
  );
}
