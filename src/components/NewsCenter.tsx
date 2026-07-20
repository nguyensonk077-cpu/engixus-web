import React, { useState } from "react";
import { NewsArticle } from "../types";
import { Clock, Calendar, Video, Share2, Facebook, Twitter, Linkedin, Link2, X, ChevronRight, Play } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const NEWS_DATA: NewsArticle[] = [
  {
    id: "news-1",
    title: "TSMC Outlines 2nm GAA Nanosheet Node in Hsinchu GigaFab",
    summary: "TSMC has officially committed to starting high-volume manufacturing of its advanced 2nm (N2) silicon transistors utilizing nanosheet Gate-All-Around architectures, optimizing performance.",
    content: "Taiwan Semiconductor Manufacturing Co. (TSMC) announced N2 development is proceeding perfectly. N nanosheet GAA transistors will offer a 10% to 15% speed increase at the same power, or a 25% to 30% power reduction at the same speed compared to current 3nm processes. Production is slated to begin in late 2026, setting the stage for the next-generation of AI super-computing chips.",
    category: "Foundry",
    date: "July 18, 2026",
    readingTime: "4 min read",
    coverImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    author: "Lee Hsien-Loong",
    videoUrl: "https://www.youtube.com/embed/Q5Ksc739bW0", // GAAFET explain
    tags: ["TSMC", "2nm", "GAAFET"],
    relatedIds: ["news-2", "news-4"]
  },
  {
    id: "news-2",
    title: "Samsung Foundry Secures 3nm GAA Order for Next-Gen AI Hardware",
    summary: "Samsung has successfully taped out its multi-bridge-channel GAAFET architecture, promising better gate controllability and higher leak efficiency.",
    content: "Samsung Electronics has secured landmark contracts for its 3nm gate-all-around (GAA) silicon node. This technology represents the absolute state of the art in planar scale downsizing. By replacing standard fin configurations with nanosheet ribbons, Samsung's design houses bypass performance bottlenecks and optimize voltage thresholds on-die.",
    category: "Foundry",
    date: "July 15, 2026",
    readingTime: "3 min read",
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    author: "Park Ji-Sung",
    videoUrl: "https://www.youtube.com/embed/SshMvY56F74", // Samsung foundry general
    tags: ["Samsung", "3nm", "GAAFET"],
    relatedIds: ["news-1", "news-3"]
  },
  {
    id: "news-3",
    title: "Intel Unveils High-Density Glass Interposer Advanced Packaging",
    summary: "Bypassing physical PCB limits. Intel introduces revolutionary glass substrates for multi-die packaging to boost next-generation AI Chiplet arrays.",
    content: "Intel Corporation announced plans to commercialize revolutionary glass substrates for advanced microchip packaging. Glass substrates offer exceptional thermal stability and flatter profiles, allowing for a ten-fold increase in routing densities compared to traditional organic substrates. This paves the way for monolithic-like performance across multi-chip modules.",
    category: "Packaging",
    date: "July 10, 2026",
    readingTime: "5 min read",
    coverImage: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80",
    author: "Sarah Jenkins",
    videoUrl: "https://www.youtube.com/embed/lA0gE1X-Vf0", // Chiplet packaging explain
    tags: ["Intel", "Advanced Packaging", "Chiplet"],
    relatedIds: ["news-4"]
  },
  {
    id: "news-4",
    title: "NVIDIA and SK Hynix Team Up on Custom HBM4 Architectures",
    summary: "Consolidating compute and high bandwidth. SK Hynix accelerates production of ultra-dense HBM4, implementing advanced packaging on host logic dies.",
    content: "SK Hynix has officially partnered with NVIDIA to design and manufacture the world's first HBM4 memory stacks. By shifting the memory interface down to custom logic dies using TSMC N5 and N3 foundry processes, the alliance achieves unprecedented memory speeds and throughput, removing major bottlenecks in large language model (LLM) processing cores.",
    category: "AI Chip",
    date: "July 05, 2026",
    readingTime: "5 min read",
    coverImage: "https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&w=800&q=80",
    author: "Kim Woo-Bin",
    tags: ["NVIDIA", "SK hynix", "HBM4", "AI Chip"],
    relatedIds: ["news-1", "news-3"]
  }
];

export default function NewsCenter() {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [copied, setCopied] = useState(false);

  React.useEffect(() => {
    const handleViewNews = (e: Event) => {
      const customEvent = e as CustomEvent<{ newsId: string }>;
      const art = NEWS_DATA.find((item) => item.id === customEvent.detail?.newsId);
      if (art) {
        setSelectedArticle(art);
      }
    };
    window.addEventListener("view_news_details", handleViewNews);
    return () => window.removeEventListener("view_news_details", handleViewNews);
  }, []);

  const handleShareClick = (platform: string) => {
    if (platform === "copy") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } else {
      // General alert mockup
      console.log(`Sharing via ${platform}`);
    }
  };

  return (
    <section id="news" className="relative py-24 bg-slate-950/40 border-t border-b border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 via-transparent to-indigo-500/5 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
            Semiconductor <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">News Center</span>
          </h2>
          <p className="mt-4 text-base text-gray-400">
            Stay updated with global lithography shifts, high-volume manufacturing updates, and advanced packaging innovations from global industry leaders.
          </p>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {NEWS_DATA.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="group flex flex-col h-full rounded-2xl bg-slate-900/30 border border-white/5 overflow-hidden hover:border-purple-500/30 transition-all duration-300"
              onClick={() => setSelectedArticle(article)}
            >
              {/* Cover Image/Thumbnail Container */}
              <div className="relative aspect-video w-full overflow-hidden border-b border-white/5 bg-slate-950">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                
                {/* Embedded Video Overlay Icon */}
                {article.videoUrl && (
                  <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-purple-500/80 backdrop-blur flex items-center justify-center text-white shadow-md">
                    <Video className="w-4 h-4" />
                  </div>
                )}

                <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/20">
                  {article.category}
                </span>
              </div>

              {/* News Body info */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-[10px] font-mono text-gray-400 mb-2.5">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-purple-400" />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-purple-400" />
                      {article.readingTime}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors duration-200 line-clamp-2">
                    {article.title}
                  </h3>
                  
                  <p className="mt-2 text-xs text-gray-400 leading-relaxed line-clamp-3">
                    {article.summary}
                  </p>
                </div>

                {/* Tags footer */}
                <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {article.tags.slice(0, 2).map((t) => (
                      <span key={t} className="text-[9px] font-mono text-gray-500 bg-slate-950/40 px-1.5 py-0.5 rounded border border-white/5">
                        #{t}
                      </span>
                    ))}
                  </div>
                  
                  <span className="text-[10px] font-mono font-bold text-purple-400 group-hover:text-purple-300 transition-colors flex items-center gap-0.5">
                    Read <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Read Article Detail Drawer/Modal */}
        <AnimatePresence>
          {selectedArticle && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedArticle(null)}
                className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
              />

              {/* Modal Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-3xl rounded-2xl bg-[#0e0a1f] border border-purple-500/30 p-6 md:p-8 shadow-2xl shadow-purple-500/10 overflow-y-auto max-h-[90vh] scrollbar-thin"
              >
                {/* Close Trigger */}
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-900 border border-white/10 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Article Header info */}
                <div className="flex items-center gap-3 text-xs font-mono text-purple-400 mb-3">
                  <span className="px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/20">
                    {selectedArticle.category}
                  </span>
                  <span className="flex items-center gap-1 text-gray-400">
                    <Calendar className="w-3.5 h-3.5" /> {selectedArticle.date}
                  </span>
                  <span className="flex items-center gap-1 text-gray-400">
                    <Clock className="w-3.5 h-3.5" /> {selectedArticle.readingTime}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                  {selectedArticle.title}
                </h3>
                
                <p className="text-xs font-mono text-gray-500 mt-1">Written by {selectedArticle.author}</p>

                {/* Article Layout Body */}
                <div className="space-y-6 mt-6 pt-6 border-t border-white/5">
                  
                  {/* Optional video / cover layout */}
                  {selectedArticle.videoUrl ? (
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400 flex items-center gap-1">
                        <Video className="w-3.5 h-3.5" /> Embedded Silicon Video Report
                      </span>
                      <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black border border-white/5">
                        <iframe
                          src={selectedArticle.videoUrl}
                          title={selectedArticle.title}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-white/5">
                      <img
                        src={selectedArticle.coverImage}
                        alt={selectedArticle.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Summary Callout Card */}
                  <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/10 italic text-sm text-purple-300">
                    "{selectedArticle.summary}"
                  </div>

                  {/* Detailed Body content */}
                  <div className="text-sm text-gray-300 leading-relaxed space-y-4">
                    <p>{selectedArticle.content}</p>
                    <p>This development is expected to redefine major semiconductor ecosystems, boosting compute scaling across autonomous driving clusters, data center supercomputing architectures, and highly complex high-performance compute logic structures.</p>
                  </div>

                  {/* Share Panel and Tags */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/5">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {selectedArticle.tags.map((tag) => (
                        <span key={tag} className="text-[10px] font-mono text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Interactive Share icons */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-gray-400 flex items-center gap-1">
                        <Share2 className="w-3.5 h-3.5 text-purple-400" /> Share article:
                      </span>
                      
                      <button 
                        onClick={() => handleShareClick("fb")}
                        className="p-1.5 rounded-lg bg-slate-900 border border-white/5 text-gray-400 hover:text-white transition-colors"
                      >
                        <Facebook className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => handleShareClick("tw")}
                        className="p-1.5 rounded-lg bg-slate-900 border border-white/5 text-gray-400 hover:text-white transition-colors"
                      >
                        <Twitter className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => handleShareClick("in")}
                        className="p-1.5 rounded-lg bg-slate-900 border border-white/5 text-gray-400 hover:text-white transition-colors"
                      >
                        <Linkedin className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => handleShareClick("copy")}
                        className="p-1.5 rounded-lg bg-slate-900 border border-white/5 text-gray-400 hover:text-white transition-colors relative"
                      >
                        <Link2 className="w-3.5 h-3.5" />
                        {copied && (
                          <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-purple-500 text-[9px] font-bold text-white rounded shadow-md whitespace-nowrap">
                            Copied Link!
                          </span>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Related Articles list */}
                  {selectedArticle.relatedIds && selectedArticle.relatedIds.length > 0 && (
                    <div className="pt-6 border-t border-white/5">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-purple-400 mb-3">
                        Related Chip Technology Articles
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {NEWS_DATA.filter((a) => selectedArticle.relatedIds.includes(a.id)).map((item) => (
                          <div
                            key={item.id}
                            onClick={() => setSelectedArticle(item)}
                            className="p-3 rounded-xl bg-slate-900/40 border border-white/5 hover:border-purple-500/20 cursor-pointer transition-colors flex items-center justify-between"
                          >
                            <span className="text-xs font-bold text-white truncate max-w-[200px]">
                              {item.title}
                            </span>
                            <ChevronRight className="w-4 h-4 text-purple-400 flex-shrink-0" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
