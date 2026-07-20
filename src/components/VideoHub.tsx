import React, { useState, useEffect, useRef } from "react";
import { Search, Play, BookOpen, Layers, Clock, Flame, Award, ChevronDown } from "lucide-react";
import { VideoLesson } from "../types";
import { fetchVideoLessons } from "../services/videoService";
import { motion, AnimatePresence } from "motion/react";

const CATEGORIES = ["All", "Manufacturing", "RTL Design", "Verification", "Advanced Technology", "FPGA Prototyping"];
const DIFFICULTIES = ["All", "Beginner", "Intermediate", "Advanced", "Popular", "Newest"];

export default function VideoHub() {
  const [videos, setVideos] = useState<VideoLesson[]>([]);
  const [activeVideo, setActiveVideo] = useState<VideoLesson | null>(null);
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [search, setSearch] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isInfiniteLoading, setIsInfiniteLoading] = useState(false);

  // Load initial videos
  useEffect(() => {
    const loadVideos = async () => {
      setIsLoading(true);
      try {
        const result = await fetchVideoLessons({
          category,
          difficulty,
          search,
          page: 1,
          limit: 4
        });
        setVideos(result.videos);
        setHasMore(result.hasMore);
        setPage(1);
        if (result.videos.length > 0) {
          setActiveVideo(result.videos[0]);
        } else {
          setActiveVideo(null);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    loadVideos();
  }, [category, difficulty, search]);

  // Infinite/Lazy load next page
  const handleLoadMore = async () => {
    if (isInfiniteLoading || !hasMore) return;
    setIsInfiniteLoading(true);
    const nextPage = page + 1;
    try {
      const result = await fetchVideoLessons({
        category,
        difficulty,
        search,
        page: nextPage,
        limit: 4
      });
      setVideos(prev => [...prev, ...result.videos]);
      setHasMore(result.hasMore);
      setPage(nextPage);
    } catch (err) {
      console.error(err);
    } finally {
      setIsInfiniteLoading(false);
    }
  };

  return (
    <section id="video-hub" className="relative py-20 bg-slate-950/60 border-t border-b border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 via-transparent to-purple-500/5 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
            Interactive <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Video Learning Hub</span>
          </h2>
          <p className="mt-4 text-base text-gray-400">
            Professional semiconductor and chip design masterclass lessons streamed live from global engineering resources.
          </p>
        </div>

        {/* Filters and Search Bar Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-white/5">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium font-mono whitespace-nowrap transition-all duration-300 ${
                  category === cat
                    ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                    : "bg-slate-900/40 text-gray-400 border border-white/5 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box with Expand Micro-Animation */}
          <div className="relative flex items-center justify-end">
            <motion.div
              animate={{ width: isSearchFocused ? 320 : 240 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full"
            >
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search silicon lessons..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className="w-full pl-10 pr-4 py-2 bg-slate-900/60 text-sm text-white placeholder-gray-400 border border-white/10 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all outline-none"
              />
            </motion.div>
          </div>
        </div>

        {/* Difficulty Selector Row */}
        <div className="flex items-center gap-3 mb-8 overflow-x-auto pb-2 scrollbar-none">
          <span className="text-xs font-mono text-gray-500 uppercase flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-indigo-400" /> Filter Difficulty:
          </span>
          {DIFFICULTIES.map((diff) => (
            <button
              key={diff}
              onClick={() => setDifficulty(diff)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                difficulty === diff
                  ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                  : "bg-slate-900/30 text-gray-400 hover:text-white"
              }`}
            >
              {diff}
            </button>
          ))}
        </div>

        {/* Video Hub Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Active Lesson Display Column (Left 2 spans) */}
          <div className="lg:col-span-2 space-y-4">
            {isLoading ? (
              // Skeleton Loader for main player
              <div className="animate-pulse space-y-4">
                <div className="aspect-video w-full rounded-2xl bg-slate-900/80" />
                <div className="h-6 bg-slate-900/80 rounded w-2/3" />
                <div className="h-4 bg-slate-900/80 rounded w-1/3" />
                <div className="space-y-2">
                  <div className="h-4 bg-slate-900/80 rounded" />
                  <div className="h-4 bg-slate-900/80 rounded w-5/6" />
                </div>
              </div>
            ) : activeVideo ? (
              <div className="space-y-4">
                {/* Active Player Frame */}
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl">
                  <iframe
                    src={`${activeVideo.youtubeUrl}?autoplay=1&mute=1`}
                    title={activeVideo.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Active Metadata display */}
                <div className="p-6 rounded-2xl border border-white/10 bg-slate-900/30 backdrop-blur-md">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                        {activeVideo.category}
                      </span>
                      <span className={`px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded ${
                        activeVideo.difficulty === "Beginner" ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20" :
                        activeVideo.difficulty === "Intermediate" ? "bg-amber-500/10 text-amber-300 border border-amber-500/20" :
                        "bg-rose-500/10 text-rose-300 border border-rose-500/20"
                      }`}>
                        {activeVideo.difficulty}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs font-mono text-gray-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-indigo-400" />
                        {activeVideo.duration}
                      </span>
                      <span>{activeVideo.channel}</span>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {activeVideo.title}
                  </h3>
                  
                  <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                    {activeVideo.description}
                  </p>
                </div>
              </div>
            ) : (
              <div className="h-96 rounded-2xl border border-dashed border-white/10 flex flex-col items-center justify-center bg-slate-900/20 p-6 text-center">
                <BookOpen className="w-12 h-12 text-indigo-400/40 mb-3" />
                <h4 className="text-lg font-bold text-white">No Semiconductor Lessons Found</h4>
                <p className="text-sm text-gray-400 mt-1 max-w-sm">
                  We couldn't find any microchip lessons matching your filters. Try selecting other difficulties or search keys.
                </p>
              </div>
            )}
          </div>

          {/* Playlist Side Column (Right 1 span) */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 flex items-center justify-between">
              <span>Class Curriculum</span>
              <span className="text-gray-500 font-normal">({videos.length} loaded)</span>
            </h4>

            {/* Scrollable Playlist Cards */}
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-indigo-500/20">
              {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="animate-pulse flex gap-3 p-3 bg-slate-900/40 rounded-xl">
                    <div className="w-24 h-16 rounded bg-slate-800" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-slate-800 rounded w-5/6" />
                      <div className="h-3 bg-slate-800 rounded w-1/2" />
                    </div>
                  </div>
                ))
              ) : videos.length > 0 ? (
                <AnimatePresence mode="popLayout">
                  {videos.map((vid) => {
                    const isActive = activeVideo?.id === vid.id;
                    return (
                      <motion.div
                        key={vid.id}
                        layoutId={`playlist-card-${vid.id}`}
                        onClick={() => setActiveVideo(vid)}
                        className={`group relative flex gap-3 p-3 rounded-xl cursor-pointer transition-all duration-300 border ${
                          isActive
                            ? "bg-indigo-500/10 border-indigo-500/30 shadow-md shadow-indigo-500/5"
                            : "bg-slate-900/40 border-white/5 hover:border-indigo-500/20 hover:bg-slate-900/60"
                        }`}
                        whileHover={{ y: -2 }}
                      >
                        {/* Hover Preview Glow border */}
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                        {/* Thumbnail */}
                        <div className="relative w-24 h-16 flex-shrink-0 rounded-lg overflow-hidden border border-white/5">
                          <img
                            src={vid.thumbnail}
                            alt={vid.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-115"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Play className="w-5 h-5 text-white fill-white" />
                          </div>
                          {/* Duration Tag */}
                          <span className="absolute bottom-1 right-1 px-1 bg-black/80 text-[8px] font-mono font-bold text-gray-300 rounded">
                            {vid.duration}
                          </span>
                        </div>

                        {/* Text Description */}
                        <div className="flex-1 min-w-0">
                          <h5 className={`text-xs font-bold leading-snug truncate ${
                            isActive ? "text-indigo-400" : "text-gray-200 group-hover:text-white"
                          }`}>
                            {vid.title}
                          </h5>
                          <p className="text-[10px] font-mono text-gray-400 mt-1 flex items-center gap-1.5">
                            <span>{vid.channel}</span>
                          </p>
                          <div className="flex items-center gap-1.5 mt-2">
                            <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-gray-400">
                              {vid.category}
                            </span>
                            <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded ${
                              vid.difficulty === "Beginner" ? "bg-emerald-500/5 text-emerald-400" :
                              vid.difficulty === "Intermediate" ? "bg-amber-500/5 text-amber-400" :
                              "bg-rose-500/5 text-rose-400"
                            }`}>
                              {vid.difficulty}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              ) : (
                <div className="py-8 text-center text-xs text-gray-500">
                  No courses loaded.
                </div>
              )}
            </div>

            {/* Load More Button (Simulating Playlist Lazy Loading) */}
            {hasMore && (
              <button
                onClick={handleLoadMore}
                disabled={isInfiniteLoading}
                className="w-full py-2.5 mt-2 bg-slate-900 border border-white/5 hover:border-indigo-500/30 text-xs font-mono font-bold text-indigo-400 hover:text-indigo-300 rounded-xl flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer disabled:opacity-50"
              >
                {isInfiniteLoading ? (
                  <div className="w-4 h-4 border-2 border-indigo-400/30 border-t-indigo-400 rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Load More Lessons</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
