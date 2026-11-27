import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import PostBody from "@/components/blog/PostBody";
import NotFound from "@/pages/NotFound";
import { getService, services } from "@/content/services";
import { posts } from "@/content/posts";
import { PHONE_DISPLAY, PHONE_E164, SITE_URL, WHATSAPP_URL, businessJsonLd } from "@/lib/seo";

const ServicePage = ({ slug: slugProp }: { slug?: string }) => {
  const params = useParams();
  const service = getService(slugProp ?? params.slug ?? "");
  if (!service) return <NotFound />;

  const url = `${SITE_URL}/${service.slug}`;
  const guides = posts.filter((p) => p.category === service.category);
  const others = services.filter((s) => s.slug !== service.slug);

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.h1,
    serviceType: service.name,
    description: service.description,
    url,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: { "@type": "State", name: "Kerala" },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const crumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: service.name, item: url },
    ],
  };

  return (
    <>
      <Seo
        title={service.seoTitle}
        description={service.description}
        path={`/${service.slug}`}
        imageAlt={service.imageAlt}
        jsonLd={[serviceLd, faqLd, crumbsLd, businessJsonLd]}
      />
      <Navbar />
      <main>
        <section className="bg-surface-dark pt-32 pb-12 md:pt-40 md:pb-16">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl">
              <nav aria-label="Breadcrumb" className="text-xs text-surface-dark-foreground/50 mb-6">
                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                <span className="mx-2">/</span>
                <span className="text-surface-dark-foreground/80">{service.name}</span>
              </nav>
              <span className="text-primary font-semibold tracking-[0.15em] uppercase text-xs">Asseto Services</span>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-surface-dark-foreground mt-4 leading-[1.1] tracking-tight">
                {service.h1}
              </h1>
              <p className="mt-6 text-base md:text-lg text-surface-dark-foreground/70 leading-relaxed">{service.intro}</p>
              <div className="mt-6 flex gap-2 flex-wrap">
                {service.tags.map((t) => (
                  <span key={t} className="text-xs font-medium bg-surface-dark-foreground/10 text-surface-dark-foreground/90 px-3 py-1 rounded-full">{t}</span>
                ))}
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-sm font-semibold hover:bg-primary/90 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30">
                  Chat on WhatsApp
                </a>
                <a href={`tel:${PHONE_E164}`} className="inline-flex items-center justify-center gap-2 rounded-lg border border-surface-dark-foreground/20 text-surface-dark-foreground px-8 py-4 text-sm font-semibold hover:bg-surface-dark-foreground/10 transition-all duration-300">
                  <Phone className="w-4 h-4" /> Call {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-background pb-16 md:pb-20">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto pt-10 md:pt-12">
              <div className="rounded-2xl overflow-hidden aspect-[16/9]">
                <img src={service.image} alt={service.imageAlt} className="w-full h-full object-cover" width={800} height={450} />
              </div>
              <div className="mt-4 text-[15px] md:text-base">
                <PostBody body={service.body} />
              </div>

              <h2 id="faq" className="text-2xl md:text-3xl font-bold text-foreground mt-14 mb-6">Frequently asked questions</h2>
              <div className="space-y-4">
                {service.faqs.map((f) => (
                  <div key={f.q} className="rounded-2xl bg-secondary/50 border border-border p-5 md:p-6">
                    <h3 className="text-base md:text-lg font-bold text-foreground">{f.q}</h3>
                    <p className="mt-2 text-sm md:text-[15px] text-muted-foreground leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>

              <aside className="mt-14 rounded-2xl bg-surface-dark p-6 md:p-8">
                <p className="text-primary font-semibold tracking-[0.15em] uppercase text-xs">Talk to Asseto</p>
                <p className="text-xl md:text-2xl font-bold text-surface-dark-foreground mt-3">Tell us what you need</p>
                <p className="mt-3 text-sm text-surface-dark-foreground/60 leading-relaxed">
                  Send us the details on WhatsApp or call, and our team will get back to you.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3.5 text-sm font-semibold hover:bg-primary/90 transition-all duration-300">
                    Chat on WhatsApp
                  </a>
                  <a href="/#contact" className="inline-flex items-center justify-center rounded-lg border border-surface-dark-foreground/20 text-surface-dark-foreground px-6 py-3.5 text-sm font-semibold hover:bg-surface-dark-foreground/10 transition-all duration-300">
                    Send an enquiry
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="section-padding bg-secondary/50">
          <div className="container mx-auto px-6 py-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">{service.name} guides</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {guides.map((p) => (
                <Link key={p.slug} to={`/blog/${p.slug}`} className="group bg-background rounded-2xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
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

            <h2 className="text-xl md:text-2xl font-bold text-foreground mt-14 mb-6">Other services</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {others.map((s) => (
                <Link key={s.slug} to={`/${s.slug}`} className="group flex items-center justify-between gap-3 bg-background rounded-xl border border-border p-5 hover:border-primary/30 transition-all duration-300">
                  <span className="font-semibold text-foreground group-hover:text-primary transition-colors">{s.name}</span>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0" />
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

export default ServicePage;
