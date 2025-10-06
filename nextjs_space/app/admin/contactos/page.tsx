
"use client";

import { AdminNav } from "@/components/admin-nav";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Calendar, CheckCircle, Archive } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

export default function AdminContactosPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    fetchContacts();
  }, [filter]);

  const fetchContacts = async () => {
    try {
      const url = filter === "all" ? "/api/contact" : `/api/contact?status=${filter}`;
      const response = await fetch(url);
      const data = await response.json();
      setContacts(data);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      toast.error("Error al cargar mensajes");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      const response = await fetch("/api/contact", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });

      if (response.ok) {
        toast.success("Estado actualizado");
        fetchContacts();
      } else {
        toast.error("Error al actualizar estado");
      }
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Error al actualizar estado");
    }
  };

  return (
    <div className="min-h-screen bg-muted/20">
      <AdminNav />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Mensajes de Contacto</h1>
          <p className="text-muted-foreground">Gestiona los mensajes recibidos</p>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            onClick={() => setFilter("all")}
            size="sm"
          >
            Todos
          </Button>
          <Button
            variant={filter === "unread" ? "default" : "outline"}
            onClick={() => setFilter("unread")}
            size="sm"
          >
            No Leídos
          </Button>
          <Button
            variant={filter === "read" ? "default" : "outline"}
            onClick={() => setFilter("read")}
            size="sm"
          >
            Leídos
          </Button>
          <Button
            variant={filter === "archived" ? "default" : "outline"}
            onClick={() => setFilter("archived")}
            size="sm"
          >
            Archivados
          </Button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Cargando mensajes...</p>
          </div>
        ) : contacts.length > 0 ? (
          <div className="space-y-4">
            {contacts.map((contact) => (
              <div
                key={contact.id}
                className="bg-background border rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">{contact.name}</h3>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          contact.status === "unread"
                            ? "bg-primary/10 text-primary"
                            : contact.status === "read"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                        }`}
                      >
                        {contact.status === "unread"
                          ? "No leído"
                          : contact.status === "read"
                          ? "Leído"
                          : "Archivado"}
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center">
                        <Mail className="h-4 w-4 mr-1" />
                        {contact.email}
                      </span>
                      {contact.phone && (
                        <span className="flex items-center">
                          <Phone className="h-4 w-4 mr-1" />
                          {contact.phone}
                        </span>
                      )}
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(contact.createdAt).toLocaleDateString("es-ES", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>

                    <div className="mb-3">
                      <h4 className="font-medium text-sm mb-1">Asunto:</h4>
                      <p className="text-sm">{contact.subject}</p>
                    </div>

                    <div className="bg-muted/50 rounded-lg p-4">
                      <h4 className="font-medium text-sm mb-2">Mensaje:</h4>
                      <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                        {contact.message}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t">
                  {contact.status === "unread" && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateStatus(contact.id, "read")}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Marcar como leído
                    </Button>
                  )}
                  {contact.status === "read" && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateStatus(contact.id, "archived")}
                    >
                      <Archive className="h-4 w-4 mr-2" />
                      Archivar
                    </Button>
                  )}
                  {contact.status === "archived" && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateStatus(contact.id, "read")}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Desarchivar
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-background border rounded-xl">
            <p className="text-muted-foreground">No hay mensajes con este filtro</p>
          </div>
        )}
      </main>
    </div>
  );
}
