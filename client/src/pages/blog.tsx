import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { GradientText } from "@/components/ui/gradient-text";
import { type BlogPost } from "@shared/schema";
import { COMPANY_INFO } from "@/lib/constants";

export default function Blog() {
  const { data: posts, isLoading, error } = useQuery<BlogPost[]>({
    queryKey: ['/api/blog-posts'],
  });

  useEffect(() => {
    document.title = `Blog - ${COMPANY_INFO.name}`;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Stay updated with the latest trends in scalable web and mobile app development. Read our insights on technology, best practices, and industry news.");
    }
  }, []);

  const formatDate = (date: Date | null) => {
    if (!date) return "Recently";
    return new Intl.DateTimeFormat('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }).format(new Date(date));
  };

  if (isLoading) {
    return (
      <main className="pt-20">
        <section className="cosmic-bg py-20">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <GradientText>Blog</GradientText>
            </h1>
            <p className="text-xl text-gray-custom max-w-3xl mx-auto">
              Stay updated with the latest trends in scalable web and mobile app development
            </p>
          </div>
        </section>

        <section className="py-20 bg-dark-bg">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-dark-secondary rounded-2xl overflow-hidden border border-gray-800">
                  <div className="w-full h-48 bg-gray-700 animate-pulse"></div>
                  <div className="p-6">
                    <div className="h-4 bg-gray-700 rounded mb-4 animate-pulse"></div>
                    <div className="h-6 bg-gray-700 rounded mb-3 animate-pulse"></div>
                    <div className="h-16 bg-gray-700 rounded animate-pulse"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (error || !posts) {
    return (
      <main className="pt-20">
        <section className="cosmic-bg py-20">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <GradientText>Blog</GradientText>
            </h1>
            <p className="text-xl text-gray-custom max-w-3xl mx-auto">
              Stay updated with the latest trends in scalable web and mobile app development
            </p>
          </div>
        </section>

        <section className="py-20 bg-dark-bg">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-md mx-auto">
              <i className="fas fa-exclamation-triangle text-4xl text-yellow-500 mb-4"></i>
              <h2 className="text-2xl font-bold text-white mb-4">Unable to Load Posts</h2>
              <p className="text-gray-custom">
                We're experiencing issues loading blog posts. Please try again later.
              </p>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="cosmic-bg py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <GradientText>Blog</GradientText>
          </h1>
          <p className="text-xl text-gray-custom max-w-3xl mx-auto">
            Stay updated with the latest trends in scalable web and mobile app development
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-dark-bg">
        <div className="container mx-auto px-6">
          {posts.length === 0 ? (
            <div className="text-center">
              <i className="fas fa-file-alt text-4xl text-gray-500 mb-4"></i>
              <h2 className="text-2xl font-bold text-white mb-4">No Posts Yet</h2>
              <p className="text-gray-custom">
                We're working on creating valuable content for you. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, index) => (
                <article 
                  key={post.id}
                  className="bg-dark-secondary rounded-2xl overflow-hidden card-hover border border-gray-800"
                  data-testid={`blog-post-full-${index}`}
                >
                  {post.imageUrl && (
                    <img 
                      src={post.imageUrl} 
                      alt={post.title}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <div className="p-6">
                    <div className="text-cosmic-primary text-sm mb-2">
                      {formatDate(post.publishedAt)}
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-white">
                      {post.title}
                    </h3>
                    <p className="text-gray-custom mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <Link 
                      href={`/blog/${post.id}`} 
                      className="text-cosmic-primary hover:text-cosmic-secondary transition-colors duration-300 font-medium"
                      data-testid={`blog-full-link-${index}`}
                    >
                      Read More <i className="fas fa-arrow-right ml-2"></i>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
