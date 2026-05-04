import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import blogHero from "@/assets/blog-hero.jpg";
import { blogPosts } from "@/data/blogPosts";

const Blog = () => (
  <div>
    <Helmet>
      <title>Security Blog & Insights | Senaca EA</title>
      <meta name="description" content="Expert security insights, industry trends, and guides from East Africa's leading security provider." />
      <meta name="keywords" content="security blog Kenya, corporate security insights, CCTV technology Africa" />
      <link rel="canonical" href="https://senacaea.co.ke/blog" />
    </Helmet>

    <PageHero badge="BLOG" title="Security Insights & Updates" description="Expert analysis, industry trends, and company news from East Africa's leading security provider." backgroundImage={blogHero} />

    <section className="py-10 sm:py-14">
      <div className="max-w-5xl mx-auto section-padding">
        <div className="space-y-8 sm:space-y-12">
          {blogPosts.map((post, i) => {
            const isEven = i % 2 === 0;
            return (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6 }}
              >
                <Link to={`/blog/${post.slug}`} className="group block">
                  <div className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-6 md:gap-10`}>
                    <div className="flex-1 w-full">
                      <div className="rounded-xl overflow-hidden">
                        <img src={post.image} alt={post.title} className="w-full h-40 sm:h-48 md:h-52 object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] uppercase tracking-[0.15em] text-primary font-semibold">{post.category}</span>
                        <div className="w-5 h-px bg-border" />
                        <span className="text-xs text-muted-foreground">{post.date}</span>
                      </div>
                      <h2 className="text-lg sm:text-xl font-bold tracking-tight mb-2 group-hover:text-primary transition-colors duration-300 leading-snug">{post.title}</h2>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-2">{post.excerpt}</p>
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground/70 group-hover:text-foreground transition-colors">
                        Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  </div>
);

export default Blog;
