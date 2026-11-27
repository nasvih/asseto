import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Clock, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import PostBody from "@/components/blog/PostBody";
import NotFound from "@/pages/NotFound";
import { getPost, posts } from "@/content/posts";
import { PHONE_DISPLAY, PHONE_E164, SITE_URL, WHATSAPP_URL, businessJsonLd } from "@/lib/seo";
import { formatDate } from "@/pages/Blog";

const BlogPost = () => {
  const { slug = "" } = useParams();
  const post = getPost(slug);
  if (!post) return <NotFound />;

  const url = `${SITE_URL}/blog/${post.slug}`;
  const imageUrl = post.image.startsWith("http") ? post.image : `${SITE_URL}${post.image}`;
  const related = posts.filter((p) => p.slug !== post.slug).sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category)).slice(0, 3);
  const wordCount = post.body.split(/\s+/).length;

  const postLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: post.title,
    description: post.description,
    image: imageUrl,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "en-IN",
    articleSection: post.category,
    wordCount,
    author: { "@type": "Organization", name: "Asseto", url: `${SITE_URL}/` },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#business`,
      name: "Asseto",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-512.png` },
    },
  };
  const crumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  return (
    <>
      <Seo
        title={post.seoTitle}
        description={post.description}
        path={`/blog/${post.slug}`}
        type="article"
        image={imageUrl}
        imageAlt={post.imageAlt}
        publishedTime={post.date}
        modifiedTime={post.date}
        jsonLd={[postLd, crumbsLd, businessJsonLd]}
      />
      <Navbar />
      <main>
        <section className="bg-surface-dark pt-32 pb-12 md:pt-40 md:pb-16">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto">
              <nav aria-label="Breadcrumb" className="text-xs text-surface-dark-foreground/50 mb-6 flex flex-wrap gap-y-1">
                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                <span className="mx-2">/</span>
                <Link to="/blog" className="hover:text-primary transition-colors">Blog</Link>
                <span className="mx-2">/</span>
                <span className="text-surface-dark-foreground/80">{post.category}</span>
              </nav>
              <span className="inline-block text-xs font-semibold bg-primary text-primary-foreground px-3 py-1 rounded-full">
                {post.category}
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-surface-dark-foreground mt-5 leading-[1.15] tracking-tight">
                {post.title}
              </h1>
              <p className="mt-5 text-base md:text-lg text-surface-dark-foreground/70 leading-relaxed">{post.description}</p>
              <p className="mt-6 text-xs text-surface-dark-foreground/50 flex items-center gap-2 uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5" />
                <span>{post.readMinutes} min read</span>
                <span>·</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span>·</span>
                <span>Asseto Team</span>
              </p>
            </div>
          </div>
        </section>

        <article className="bg-background pb-16 md:pb-24">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto">
              <div className="pt-10 md:pt-12">
                <div className="rounded-2xl overflow-hidden aspect-[16/9]">
                  <img src={post.image} alt={post.imageAlt} className="w-full h-full object-cover" width={1280} height={720} />
                </div>
              </div>

              <div className="mt-4 text-[15px] md:text-base">
                <PostBody body={post.body} />
              </div>

              <aside className="mt-14 rounded-2xl bg-secondary/50 border border-border p-6 md:p-8">
                <p className="text-primary font-semibold tracking-[0.15em] uppercase text-xs">Talk to Asseto</p>
                <p className="text-xl md:text-2xl font-bold text-foreground mt-3">Have a property or car in Kerala to buy, sell or rent?</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Tell us what you need and our team will get back to you with honest, practical advice.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground px-6 py-3.5 text-sm font-semibold hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
                  >
                    Chat on WhatsApp
                  </a>
                  <a
                    href={`tel:${PHONE_E164}`}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-border text-foreground px-6 py-3.5 text-sm font-semibold hover:border-primary/40 hover:text-primary transition-all duration-300"
                  >
                    <Phone className="w-4 h-4" /> Call {PHONE_DISPLAY}
                  </a>
                </div>
              </aside>

              <Link to="/blog" className="mt-10 inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all duration-300">
                <ArrowLeft className="w-4 h-4" /> All guides
              </Link>
            </div>
          </div>
        </article>

        <section className="section-padding bg-secondary/50">
          <div className="container mx-auto px-6 py-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">More guides</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}`}
                  className="group bg-background rounded-2xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <img src={p.image} alt={p.imageAlt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" loading="lazy" width={640} height={360} />
                  </div>
                  <div className="p-5 flex items-start justify-between gap-3">
                    <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-primary transition-colors">{p.title}</h3>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0 mt-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default BlogPost;
