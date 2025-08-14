import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { GradientText } from "@/components/ui/gradient-text";
import { type BlogPost } from "@shared/schema";

export function BlogPreview() {
  const { data: posts, isLoading, error } = useQuery<BlogPost[]>({
    queryKey: ['/api/blog-posts'],
  });

  if (isLoading) {
    return (
      <section className="py-20 bg-dark-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <GradientText>Latest Insights</GradientText>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-dark-bg rounded-2xl overflow-hidden border border-gray-800">
                <div className="w-full h-48 bg-gray-700 animate-pulse"></div>
                <div className="p-6">
                  <div className="h-4 bg-gray-700 rounded mb-4 animate-pulse"></div>
                  <div className="h-6 bg-gray-700 rounded mb-3 animate-pulse"></div>
                  <div className="h-16 bg-gray-700 rounded mb-4 animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || !posts) {
    return (
      <section className="py-20 bg-dark-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <GradientText>Latest Insights</GradientText>
            </h2>
            <p className="text-gray-custom">Unable to load blog posts at the moment.</p>
          </div>
        </div>
      </section>
    );
  }

  const formatDate = (date: Date | null) => {
    if (!date) return "Recently";
    return new Intl.DateTimeFormat('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }).format(new Date(date));
  };

  return (
    <section className="py-20 bg-dark-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <GradientText>Latest Insights</GradientText>
          </h2>
          <p className="text-xl text-gray-custom max-w-3xl mx-auto">
            Stay updated with the latest trends in scalable web and mobile app development
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.slice(0, 3).map((post, index) => (
            <article 
              key={post.id}
              className="bg-dark-bg rounded-2xl overflow-hidden card-hover border border-gray-800"
              data-testid={`blog-post-${index}`}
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
                <p className="text-gray-custom mb-4">
                  {post.excerpt}
                </p>
                <Link 
                  href={`/blog/${post.id}`} 
                  className="text-cosmic-primary hover:text-cosmic-secondary transition-colors duration-300"
                  data-testid={`blog-link-${index}`}
                >
                  Read More <i className="fas fa-arrow-right ml-2"></i>
                </Link>
              </div>
            </article>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link href="/blog" data-testid="link-view-all-posts">
            <button className="btn-primary px-8 py-3 rounded-full text-white font-semibold">
              View All Posts
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
