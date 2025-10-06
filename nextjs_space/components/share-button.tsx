"use client";

import { Button } from "@/components/ui/button";
import { Share2 } from "lucide-react";
import { toast } from "sonner";

export function ShareButton({ title, excerpt, url }: { title: string; excerpt: string; url?: string }) {
  const handleShare = async () => {
    const shareUrl = url || window.location.href;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: excerpt,
          url: shareUrl,
        });
        toast.success("Compartido exitosamente");
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          toast.error("Error al compartir");
        }
      }
    } else {
      // Fallback: copiar al portapapeles
      try {
        await navigator.clipboard.writeText(shareUrl);
        toast.success("Enlace copiado al portapapeles");
      } catch (error) {
        toast.error("Error al copiar el enlace");
      }
    }
  };

  return (
    <Button variant="outline" size="sm" onClick={handleShare}>
      <Share2 className="mr-2 h-4 w-4" />
      Compartir
    </Button>
  );
}
