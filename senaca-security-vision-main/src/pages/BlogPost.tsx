import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import { Helmet } from "react-helmet-async";
import ScrollReveal from "@/components/ScrollReveal";
import { blogPosts } from "@/data/blogPosts";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
          <Link to="/blog" className="text-primary hover:underline">
            ← Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  // Simple markdown-like rendering
  const renderContent = (content: string) => {
    const lines = content.trim().split("\n");
    const elements: React.ReactNode[] = [];
    let inTable = false;
    let tableRows: string[][] = [];
    let tableHeaders: string[] = [];
    let inList = false;
    let listItems: string[] = [];

    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={`list-${elements.length}`} className="space-y-2 my-4 ml-6">
            {listItems.map((item, i) => (
              <li key={i} className="text-muted-foreground leading-relaxed list-disc">
                <span dangerouslySetInnerHTML={{ __html: formatInline(item) }} />
              </li>
            ))}
          </ul>
        );
        listItems = [];
        inList = false;
      }
    };

    const flushTable = () => {
      if (tableHeaders.length > 0) {
        elements.push(
          <div key={`table-${elements.length}`} className="overflow-x-auto my-6">
            <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-primary/10">
                  {tableHeaders.map((h, i) => (
                    <th key={i} className="text-left p-3 font-semibold">{h.trim()}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, i) => (
                  <tr key={i} className="border-t border-border">
                    {row.map((cell, j) => (
                      <td key={j} className="p-3 text-muted-foreground">{cell.trim()}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        tableHeaders = [];
        tableRows = [];
        inTable = false;
      }
    };

    const formatInline = (text: string) => {
      return text
        .replace(/\*\*(.+?)\*\*/g, '<strong class="text-foreground font-semibold">$1</strong>')
        .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-primary hover:underline">$1</a>')
        .replace(/`(.+?)`/g, '<code class="bg-secondary px-1.5 py-0.5 rounded text-sm">$1</code>');
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      if (!line) {
        flushList();
        continue;
      }

      // Table
      if (line.startsWith("|") && line.endsWith("|")) {
        const cells = line.slice(1, -1).split("|").map((c) => c.trim());
        if (!inTable) {
          tableHeaders = cells;
          inTable = true;
        } else if (cells.every((c) => /^[-:]+$/.test(c))) {
          continue; // separator row
        } else {
          tableRows.push(cells);
        }
        continue;
      } else if (inTable) {
        flushTable();
      }

      // Headings
      if (line.startsWith("### ")) {
        flushList();
        elements.push(
          <h3 key={`h3-${i}`} className="text-xl font-bold mt-8 mb-3">{line.slice(4)}</h3>
        );
        continue;
      }
      if (line.startsWith("## ")) {
        flushList();
        elements.push(
          <h2 key={`h2-${i}`} className="text-2xl font-bold mt-10 mb-4">{line.slice(3)}</h2>
        );
        continue;
      }

      // HR
      if (line === "---") {
        flushList();
        elements.push(<hr key={`hr-${i}`} className="my-8 border-border" />);
        continue;
      }

      // List items
      if (line.startsWith("- ") || line.match(/^\d+\.\s/)) {
        inList = true;
        const text = line.replace(/^[-\d.]+\s/, "");
        listItems.push(text);
        continue;
      }

      // Italic paragraph (for CTAs)
      if (line.startsWith("*") && line.endsWith("*") && !line.startsWith("**")) {
        flushList();
        elements.push(
          <p key={`em-${i}`} className="text-sm text-muted-foreground italic mt-4 p-4 bg-secondary rounded-xl border border-border">
            <span dangerouslySetInnerHTML={{ __html: formatInline(line.slice(1, -1)) }} />
          </p>
        );
        continue;
      }

      // Regular paragraph
      flushList();
      elements.push(
        <p key={`p-${i}`} className="text-muted-foreground leading-relaxed my-3">
          <span dangerouslySetInnerHTML={{ __html: formatInline(line) }} />
        </p>
      );
    }

    flushList();
    flushTable();

    return elements;
  };

  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <Helmet>
        <title>{post.title} | Senaca EA Blog</title>
        <meta name="description" content={post.metaDescription} />
        <meta name="keywords" content={post.keywords.join(", ")} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.metaDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={post.image} />
        <link rel="canonical" href={`https://senacaea.co.ke/blog/${post.slug}`} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            datePublished: post.date,
            author: { "@type": "Organization", name: "Senaca EA" },
            publisher: { "@type": "Organization", name: "Senaca EA" },
            description: post.metaDescription,
            keywords: post.keywords.join(", "),
          })}
        </script>
      </Helmet>

      <div>
        {/* Hero */}
        <section className="relative min-h-[45vh] flex items-end overflow-hidden">
          <img src={post.image} alt={post.title} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 hero-overlay" />
          <div className="relative max-w-4xl mx-auto section-padding py-16 w-full">
            <ScrollReveal>
              <Link to="/blog" className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground text-sm mb-4 transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back to Blog
              </Link>
              <div className="flex items-center gap-3 mb-4">
                <span className="label-caps bg-primary text-primary-foreground px-3 py-1 rounded-full text-[10px]">{post.category}</span>
                <span className="text-primary-foreground/60 text-sm flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {post.date}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight">{post.title}</h1>
            </ScrollReveal>
          </div>
        </section>

        {/* Article */}
        <article className="py-16">
          <div className="max-w-3xl mx-auto section-padding">
            <ScrollReveal>
              <div className="prose-custom">
                {renderContent(post.content)}
              </div>
            </ScrollReveal>

            {/* Tags */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex flex-wrap items-center gap-2">
                <Tag className="w-4 h-4 text-muted-foreground" />
                {post.keywords.map((kw) => (
                  <span key={kw} className="text-xs bg-secondary text-muted-foreground px-3 py-1 rounded-full border border-border">{kw}</span>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* Related Posts */}
        <section className="py-16 bg-secondary">
          <div className="max-w-7xl mx-auto section-padding">
            <h2 className="heading-section mb-8">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((rp) => (
                <Link key={rp.slug} to={`/blog/${rp.slug}`} className="bg-background rounded-2xl overflow-hidden border border-border hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1 transition-all duration-300 group">
                  <div className="relative h-40 overflow-hidden">
                    <img src={rp.image} alt={rp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    <div className="absolute inset-0 bg-primary/20" />
                  </div>
                  <div className="p-6">
                    <span className="text-xs text-muted-foreground">{rp.date}</span>
                    <h3 className="font-semibold mt-1 leading-snug group-hover:text-primary transition-colors">{rp.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default BlogPost;
