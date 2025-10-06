
"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { Calendar, User, Eye, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export default function BlogPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch("/api/blog?published=true");
      const data = await response.json();
      setPosts(data);
      
      // Extraer categorías únicas
      const uniqueCategories = Array.from(new Set(data.map((post: any) => post.category)));
      setCategories(uniqueCategories as string[]);
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPosts = selectedCategory === "Todos" 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        <section className="w-full py-16 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl sm:text-5xl font-bold mb-4">Blog</h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Artículos, reflexiones y tutoriales sobre tecnología y desarrollo
              </p>
            </div>

            {/* Categories */}
            {categories.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2 mb-12">
                <Button 
                  variant={selectedCategory === "Todos" ? "default" : "outline"} 
                  size="sm"
                  onClick={() => setSelectedCategory("Todos")}
                >
                  Todos
                </Button>
                {categories.map((cat) => (
                  <Button 
                    key={cat} 
                    variant={selectedCategory === cat ? "default" : "outline"} 
                    size="sm"
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </Button>
                ))}
              </div>
            )}

            {/* Posts Grid */}
            {loading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">Cargando publicaciones...</p>
              </div>
            ) : filteredPosts.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.map((post) => (
                  <BlogPostCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">
                  No hay publicaciones disponibles en este momento.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function BlogPostCard({ post }: { post: any }) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <div className="group bg-background border rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col overflow-hidden">
        {post.featuredImage && (
          <div className="relative aspect-video bg-muted">
            <img
              src={post.featuredImage}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
              {post.category}
            </span>
            {post.tags && post.tags.length > 0 && (
              <span className="text-xs text-muted-foreground flex items-center">
                <Tag className="h-3 w-3 mr-1" />
                {post.tags[0]}
              </span>
            )}
          </div>
          
          <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {post.title}
          </h3>
          
          {post.excerpt && (
            <p className="text-muted-foreground text-sm mb-4 line-clamp-3 flex-1">
              {post.excerpt}
            </p>
          )}
          
          <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t">
            <div className="flex items-center gap-4">
              <span className="flex items-center">
                <User className="h-3 w-3 mr-1" />
                {post.author?.name || "Admin"}
              </span>
              <span className="flex items-center">
                <Eye className="h-3 w-3 mr-1" />
                {post.views}
              </span>
            </div>
            <span className="flex items-center">
              <Calendar className="h-3 w-3 mr-1" />
              {new Date(post.createdAt).toLocaleDateString("es-ES", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
