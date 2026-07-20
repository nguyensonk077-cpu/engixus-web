import React, { useState, useEffect, useRef } from "react";
import { Search, X, BookOpen, Terminal, Users, FileText, ChevronRight, Trash2, History, Flame, HelpCircle, Layers, MessageSquare, Map } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { getUnifiedSearchIndex, SearchItem } from "../lib/searchIndex";

interface SearchBarAppleProps {
  onNavigate: (page: string, id?: string) => void;
}

const PLACEHOLDERS = [
  "Tìm khóa học bán dẫn...",
  "Tìm phòng Lab thực chiến...",
  "Tìm Mentor dẫn dắt...",
  "Tìm bài viết công nghệ mới...",
  "Tìm câu hỏi đáp FAQ...",
  "Tìm dịch vụ đồng hành...",
  "Tìm thảo luận diễn đàn..."
];

const HOT_SUGGESTIONS = ["Linux", "Verilog", "Waveform", "UVM", "GAA 2nm", "Setup & Hold", "Samsung", "Học bổng"];

export default function SearchBarApple({ onNavigate }: SearchBarAppleProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [searchResults, setSearchResults] = useState<SearchItem[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [history, setHistory] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  // Retrieve unified search index dynamically
  const searchDatabase = React.useMemo(() => getUnifiedSearchIndex(), []);

  // Load Search History on mount
  useEffect(() => {
    const saved = localStorage.getItem("engixus_search_history");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        setHistory(["Linux", "RTL", "Waveform", "UVM"]);
      }
    } else {
      setHistory(["Linux", "RTL", "Waveform", "UVM"]);
    }
  }, []);

  // Save successful search item term
  const saveToHistory = (term: string) => {
    if (!term.trim()) return;
    const cleanTerm = term.trim();
    const newHistory = [cleanTerm, ...history.filter(h => h.toLowerCase() !== cleanTerm.toLowerCase())].slice(0, 6);
    setHistory(newHistory);
    localStorage.setItem("engixus_search_history", JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("engixus_search_history");
  };

  // Debounce the search query by exactly 200ms
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 200);
    return () => clearTimeout(handler);
  }, [query]);

  // Rotate placeholders every 3 seconds
  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isOpen]);

  // Autofocus when open
  useEffect(() => {
    if (isOpen) {
      setActiveIndex(-1);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    } else {
      setQuery("");
      setSearchResults([]);
      setActiveIndex(-1);
    }
  }, [isOpen]);

  // Handle global keyboard shortcuts (Ctrl+K, Esc, Arrows, Enter)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        return;
      }

      if (!isOpen) return;

      if (e.key === "Escape") {
        setIsOpen(false);
        return;
      }

      const itemsList = query.trim() === "" 
        ? []
        : searchResults;

      if (itemsList.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % itemsList.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + itemsList.length) % itemsList.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (activeIndex >= 0 && activeIndex < itemsList.length) {
          handleItemClick(itemsList[activeIndex]);
        }
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, searchResults, query, activeIndex]);

  // Filter search results with debounced query
  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const cleanQuery = debouncedQuery.toLowerCase().normalize("NFC");
    const filtered = searchDatabase.filter((item) => {
      const matchTitle = item.title.toLowerCase().normalize("NFC").includes(cleanQuery);
      const matchDesc = item.description.toLowerCase().normalize("NFC").includes(cleanQuery);
      return matchTitle || matchDesc;
    });
    setSearchResults(filtered);
    setActiveIndex(-1); // Reset keyboard focus on new searches
  }, [debouncedQuery, searchDatabase]);

  const handleItemClick = (item: SearchItem) => {
    saveToHistory(item.title);
    setIsOpen(false);

    // Deep link routing with appropriate dispatch triggers
    if (item.category === "course" && item.originalId) {
      onNavigate("courses", item.targetId);
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent("view_course_details", { detail: { courseId: item.originalId } }));
      }, 100);
    } else if (item.category === "roadmap" && item.originalId) {
      onNavigate("roadmap", item.targetId);
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent("view_course_details", { detail: { courseId: item.originalId } }));
      }, 100);
    } else if (item.category === "article" && item.originalId) {
      onNavigate("news", item.targetId);
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent("view_news_details", { detail: { newsId: item.originalId } }));
      }, 100);
    } else if (item.category === "forum" && item.originalId) {
      onNavigate("forum", item.targetId);
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent("view_forum_post", { detail: { postId: item.originalId } }));
      }, 100);
    } else {
      // Standard page navigation
      onNavigate(item.targetPage, item.targetId);
    }
  };

  const getCategoryIcon = (category: SearchItem["category"]) => {
    switch (category) {
      case "course":
        return <BookOpen className="w-4 h-4 text-indigo-400" />;
      case "roadmap":
        return <Map className="w-4 h-4 text-amber-400" />;
      case "lab":
        return <Terminal className="w-4 h-4 text-emerald-400" />;
      case "mentor":
        return <Users className="w-4 h-4 text-purple-400" />;
      case "article":
        return <FileText className="w-4 h-4 text-pink-400" />;
      case "service":
        return <Layers className="w-4 h-4 text-blue-400" />;
      case "faq":
        return <HelpCircle className="w-4 h-4 text-teal-400" />;
      case "forum":
        return <MessageSquare className="w-4 h-4 text-orange-400" />;
      default:
        return <Search className="w-4 h-4 text-gray-400" />;
    }
  };

  const getCategoryLabel = (category: SearchItem["category"]) => {
    switch (category) {
      case "course":
        return "Khóa Học";
      case "roadmap":
        return "Lộ Trình";
      case "lab":
        return "Phòng Lab";
      case "mentor":
        return "Chuyên Gia";
      case "article":
        return "Tin Tức";
      case "service":
        return "Dịch Vụ";
      case "faq":
        return "Hỏi Đáp";
      case "forum":
        return "Diễn Đàn";
      default:
        return "Khác";
    }
  };

  // Highlighting matching terms in search results
  const highlightText = (text: string, search: string) => {
    if (!search.trim()) return text;
    const escapedSearch = search.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
    const regex = new RegExp(`(${escapedSearch})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? (
        <span key={i} className="text-indigo-300 font-extrabold bg-indigo-500/20 px-0.5 rounded">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <>
      {/* Trigger Button (Apple-style clean icon) */}
      <button
        id="search-trigger-btn"
        onClick={() => setIsOpen(true)}
        className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/5 transition-all text-gray-400 hover:text-white cursor-pointer shadow-sm hover:scale-105 active:scale-95"
        title="Tìm kiếm hệ thống (Ctrl+K)"
      >
        <Search className="w-4 h-4" />
      </button>

      {/* Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden flex justify-center pt-20 px-4">
            {/* Backdrop with elegant heavy blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-xl"
            />

            {/* Apple styled centered search container */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              ref={modalRef}
              className="relative w-full max-w-2xl bg-slate-900/80 border border-white/10 rounded-2xl shadow-2xl p-4 backdrop-blur-2xl flex flex-col max-h-[80vh]"
            >
              {/* Header Input Area */}
              <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={PLACEHOLDERS[placeholderIndex]}
                  className="w-full bg-transparent text-sm text-white placeholder-gray-500 outline-none font-sans"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer text-xs font-mono"
                  title="Nhấn ESC để đóng"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Suggestions / Results Panel */}
              <div className="flex-1 overflow-y-auto pt-4 pr-1 scrollbar-none">
                {query.trim() === "" ? (
                  // Default Spotlight dashboard
                  <div className="space-y-5 text-left">
                    {/* 1. Recent Search History */}
                    {history.length > 0 && (
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-[10px] font-mono uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                            <History className="w-3.5 h-3.5 text-indigo-400" />
                            Lịch sử tìm kiếm gần đây
                          </h4>
                          <button
                            onClick={clearHistory}
                            className="text-[10px] font-mono text-gray-500 hover:text-rose-400 flex items-center gap-1 transition-colors cursor-pointer"
                            title="Xóa toàn bộ lịch sử"
                          >
                            <Trash2 className="w-3 h-3" />
                            Xóa hết
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {history.map((term, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                setQuery(term);
                                inputRef.current?.focus();
                              }}
                              className="px-3 py-1.5 rounded-full bg-white/5 border border-white/5 hover:border-indigo-500/30 text-xs text-gray-300 hover:text-white transition-all cursor-pointer flex items-center gap-1.5 font-sans"
                            >
                              <span>{term}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 2. Hot suggestions */}
                    <div>
                      <h4 className="text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2 flex items-center gap-1.5">
                        <Flame className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                        Từ khóa tìm kiếm nổi bật
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {HOT_SUGGESTIONS.map((tag, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              setQuery(tag);
                              inputRef.current?.focus();
                            }}
                            className="px-3 py-1.5 rounded-full bg-indigo-500/5 border border-indigo-500/10 hover:border-indigo-500/30 text-xs text-indigo-300 hover:text-white transition-all cursor-pointer font-sans"
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 3. Featured Courses */}
                    <div>
                      <h4 className="text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2.5">
                        Chương trình đào tạo tiêu biểu
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {searchDatabase.filter(item => item.category === "course").slice(0, 4).map((item, idx) => {
                          return (
                            <div
                              key={item.id}
                              onClick={() => handleItemClick(item)}
                              className="flex items-center gap-3 p-2.5 rounded-xl border transition-all cursor-pointer text-left bg-white/5 border-white/5 hover:border-indigo-500/30 hover:bg-white/10"
                            >
                              <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                                <BookOpen className="w-3.5 h-3.5" />
                              </div>
                              <div>
                                <span className="text-xs font-bold text-white block line-clamp-1">{item.title}</span>
                                <span className="text-[9px] text-gray-400 block line-clamp-1">{item.description}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : searchResults.length > 0 ? (
                  // Search Results with Keyword Highlight
                  <div className="space-y-1 text-left">
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-gray-500 px-2 mb-2">
                      Kết quả tìm kiếm ({searchResults.length})
                    </h4>
                    {searchResults.map((item, idx) => {
                      const isSelected = activeIndex === idx;
                      return (
                        <div
                          key={item.id}
                          onClick={() => handleItemClick(item)}
                          className={`flex items-center justify-between p-2.5 rounded-xl border transition-all cursor-pointer text-left group ${
                            isSelected 
                              ? "bg-white/15 border-indigo-500/50 scale-[1.01] shadow-lg shadow-indigo-500/15" 
                              : "bg-transparent border-transparent hover:bg-white/5"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                              {getCategoryIcon(item.category)}
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors block truncate">
                                {highlightText(item.title, debouncedQuery)}
                              </span>
                              <span className="text-[10px] text-gray-400 block truncate">
                                {highlightText(item.description, debouncedQuery)}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                            <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 bg-white/5 text-gray-400 rounded whitespace-nowrap">
                              {getCategoryLabel(item.category)}
                            </span>
                            <ChevronRight className="w-3.5 h-3.5 text-gray-500 group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  // No Results found
                  <div className="p-8 text-center flex flex-col items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mb-3 border border-rose-500/20">
                      <X className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold text-white">Không tìm thấy kết quả</h4>
                    <p className="text-xs text-gray-400 mt-1 max-w-sm">
                      Thử tìm từ khóa khác như "Linux", "RTL", "Timing", "Sóng", hoặc liên hệ AI Assistant để được giải đáp tức thì.
                    </p>
                  </div>
                )}
              </div>

              {/* Status Footer */}
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500">
                <span>Nhấn ESC để đóng · Di chuyển bằng ↑ ↓ · Nhấn Enter để xem</span>
                <span>ENGIXUS SEARCH V3</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
