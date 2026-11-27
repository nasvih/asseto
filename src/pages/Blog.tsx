import { Link } from "react-router-dom";
import { ArrowUpRight, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTABanner from "@/components/CTABanner";
import Seo from "@/components/Seo";
import { posts } from "@/content/posts";
import { SITE_URL, businessJsonLd } from "@/lib/seo";

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const Blog = () => {
  const blogLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    name: "Asseto Blog",
    url: `${SITE_URL}/blog`,
    description: "Guides on buying, selling and renting property and cars in Kerala.",
    publisher: { "@id": `${SITE_URL}/#business` },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE_URL}/blog/${p.slug}`,
      datePublished: p.date,
    })),
  };
  const crumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
    ],
  };

  return (
    <>
      <Seo
        title="Property & Car Guides for Kerala | Asseto Blog"
        description="Practical guides on selling and buying property, renting out your home, selling a used car and renting a car in Kerala, from the Asseto team."
        path="/blog"
        jsonLd={[businessJsonLd, blogLd, crumbsLd]}
      />
      <Navbar />
      <main>
        <section className="bg-surface-dark pt-32 pb-14 md:pt-40 md:pb-20">
          <div className="container mx-auto px-6">
            <nav aria-label="Breadcrumb" className="text-xs text-surface-dark-foreground/50 mb-6">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-surface-dark-foreground/80">Blog</span>
            </nav>
            <span className="text-primary font-semibold tracking-[0.15em] uppercase text-xs">Asseto Blog</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-surface-dark-foreground mt-4 leading-[1.1] tracking-tight max-w-3xl">
              Guides for Buying, Selling &amp; <span className="text-gradient">Renting in Kerala</span>
            </h1>
            <p className="mt-6 text-lg text-surface-dark-foreground/70 max-w-2xl leading-relaxed">
              Plain-English advice on property resale, rentals, used cars and car hire across Kerala, so you know what to expect before you make a move.
            </p>
          </div>
        </section>

        <section className="section-padding bg-secondary/50">
          <div className="container mx-auto px-6 py-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="group bg-background rounded-2xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 flex flex-col"
                >
                  <div className="aspect-[16/9] overflow-hidden relative">
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      loading="lazy"
                      width={640}
                      height={360}
                    />
                    <span className="absolute top-4 left-4 text-xs font-semibold bg-primary text-primary-foreground px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="text-lg font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
                        {post.title}
                      </h2>
                      <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 shrink-0 mt-1" />
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{post.description}</p>
                    <p className="mt-5 text-xs text-muted-foreground flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5" /> {post.readMinutes} min read · {formatDate(post.date)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CTABanner />
      </main>
      <Footer />
    </>
  );
};

export default Blog;
