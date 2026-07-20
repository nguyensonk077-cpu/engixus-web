import React, { useState } from "react";
import { 
  MessageSquare, ThumbsUp, Bookmark, Share2, PlusCircle, Globe, Search, Tag, 
  ArrowUpRight, Send, Paperclip, Image as ImageIcon, CheckCircle, HelpCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Post {
  id: string;
  category: string;
  title: string;
  author: string;
  role: string;
  time: string;
  body: string;
  likes: number;
  commentsCount: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
  comments: Comment[];
  tags: string[];
}

interface Comment {
  author: string;
  role: string;
  time: string;
  body: string;
}

export const INITIAL_POSTS: Post[] = [
  {
    id: "post-1",
    category: "UVM",
    title: "Làm thế nào để sửa lỗi 'uvm_config_db::get' không nhận được virtual interface?",
    author: "Tran Hoang Quan",
    role: "Học viên Master Path",
    time: "2 giờ trước",
    body: "Mình đang thiết kế testbench cho bộ điều khiển UART sử dụng UVM. Mình đã set interface từ top module bằng uvm_config_db::set, nhưng khi qua Driver gọi uvm_config_db::get thì báo lỗi null pointer. Có ai gặp lỗi này chưa ạ?",
    likes: 12,
    commentsCount: 3,
    tags: ["UVM", "SystemVerilog", "Verification", "UART"],
    comments: [
      {
        author: "Le Hoang Nam, M.Sc.",
        role: "EDA Automation Lead (Intel)",
        time: "1 giờ trước",
        body: "Bạn kiểm tra lại tham số 'path' và 'name' trong hàm set và get đã khớp chưa nhé. Đặc biệt là tham số path ở hàm set thường là 'uvm_test_top.*' hoặc '*'. Ngoài ra, nhớ gọi hàm get trong phase 'build_phase' nhé."
      },
      {
        author: "Tran Hoang Quan",
        role: "Học viên Master Path",
        time: "45 phút trước",
        body: "Dạ em cảm ơn anh Nam! Em set path là 'uvm_test_top' nhưng trong Driver lại lấy là '*'. Em sửa lại đồng bộ '*' thì chạy được rồi ạ. Cứu cánh đúng lúc quá anh!"
      },
      {
        author: "Nguyen Van Binh",
        role: "Kỹ sư RTL",
        time: "30 phút trước",
        body: "Mẹo nhỏ là nên dùng uvm_config_db::get(this, '', 'vif', vif) trong build_phase để tránh các bug lồng ghép scope khó tìm."
      }
    ]
  },
  {
    id: "post-2",
    category: "Digital IC",
    title: "So sánh hiệu năng giữa máy trạng thái Mealy và Moore FSM",
    author: "Dr. Nguyen Minh Son",
    role: "Cố vấn trưởng ENGIXUS",
    time: "1 ngày trước",
    body: "Khi phỏng vấn thiết kế vi mạch tại Samsung, câu hỏi kinh điển là phân biệt Moore và Mealy FSM. Các em nhớ lưu ý: Mealy FSM cho ra output phụ thuộc vào cả trạng thái hiện tại và input hiện tại nên thường phản hồi nhanh hơn 1 chu kỳ clock, nhưng dễ bị glitch tín hiệu. Ngược lại, Moore FSM chỉ phụ thuộc vào trạng thái nên output rất ổn định (đã qua Flip-Flop) nhưng trễ hơn 1 clock.",
    likes: 45,
    commentsCount: 1,
    tags: ["Digital Logic", "FSM", "Samsung Interview"],
    comments: [
      {
        author: "Nguyen Van Binh",
        role: "Kỹ sư RTL",
        time: "12 giờ trước",
        body: "Bài giảng rất hay và cô đọng thầy ơi! Hồi trước đi phỏng vấn em cũng bị hỏi vẽ sơ đồ khối của 2 loại này, nhờ nhớ kiến thức thầy dạy nên vẽ chính xác 100%."
      }
    ]
  }
];

const EXTERNAL_LINKS = [
  { name: "Reddit Semiconductor", url: "https://www.reddit.com/r/semiconductors/", desc: "Cộng đồng bán dẫn lớn nhất thế giới." },
  { name: "Semiconductor Engineering", url: "https://semiengineering.com/", desc: "Tạp chí học thuật công nghệ vi mạch chuyên sâu." },
  { name: "Electronics Stack Exchange", url: "https://electronics.stackexchange.com/", desc: "Q&A sửa lỗi phần cứng và thiết kế vi mạch số." },
  { name: "IEEE Xplore Digital Library", url: "https://ieeexplore.ieee.org/Xplore/home.jsp", desc: "Thư viện lưu trữ các công bố khoa học bán dẫn hàng đầu." }
];

const CATEGORIES = [
  "Tất cả", "Digital IC", "Analog IC", "FPGA", "Embedded", "IoT", "Linux", "EDA Tools", "Verilog", "SystemVerilog", "UVM", "Career", "Interview"
];

export default function ForumSection({ language }: { language: "vi" | "en" | "zh" | "ko" }) {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [selectedCat, setSelectedCat] = useState("Tất cả");
  const [searchQuery, setSearchQuery] = useState("");
  const [activePostId, setActivePostId] = useState<string | null>(null);

  React.useEffect(() => {
    const handleViewPost = (e: Event) => {
      const customEvent = e as CustomEvent<{ postId: string }>;
      const targetId = customEvent.detail?.postId;
      if (targetId) {
        // Expand the post
        setActivePostId(targetId);
        // Reset category and query filter so it shows up
        setSelectedCat("Tất cả");
        setSearchQuery("");
        // Scroll to top of forum
        setTimeout(() => {
          const el = document.getElementById(`post-${targetId}`);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }, 100);
      }
    };
    window.addEventListener("view_forum_post", handleViewPost);
    return () => window.removeEventListener("view_forum_post", handleViewPost);
  }, []);

  // Post form state
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostCat, setNewPostCat] = useState("Verilog");
  const [newPostBody, setNewPostBody] = useState("");
  const [newPostTags, setNewPostTags] = useState("");
  const [attachedFileName, setAttachedFileName] = useState("");
  const [attachedImage, setAttachedImage] = useState("");

  // Comment state
  const [newCommentBody, setNewCommentBody] = useState("");

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPosts(prev => prev.map(p => {
      if (p.id === id) {
        return {
          ...p,
          likes: p.isLiked ? p.likes - 1 : p.likes + 1,
          isLiked: !p.isLiked
        };
      }
      return p;
    }));
  };

  const handleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPosts(prev => prev.map(p => {
      if (p.id === id) {
        return {
          ...p,
          isBookmarked: !p.isBookmarked
        };
      }
      return p;
    }));
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle || !newPostBody) {
      alert("Vui lòng điền tiêu đề và nội dung bài viết!");
      return;
    }

    const newPost: Post = {
      id: `post-${Date.now()}`,
      category: newPostCat,
      title: newPostTitle,
      author: localStorage.getItem("student_name") || "Kỹ sư ẩn danh",
      role: "Thành viên ENGIXUS",
      time: "Vừa xong",
      body: newPostBody,
      likes: 0,
      commentsCount: 0,
      tags: newPostTags.split(",").map(t => t.trim()).filter(Boolean),
      comments: []
    };

    setPosts([newPost, ...posts]);
    setIsCreatingPost(false);
    setNewPostTitle("");
    setNewPostBody("");
    setNewPostTags("");
    setAttachedFileName("");
    setAttachedImage("");
    alert("Đăng bài viết mới thành công! Chúc bạn thảo luận vui vẻ.");
  };

  const handleAddComment = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentBody.trim()) return;

    const newComment: Comment = {
      author: localStorage.getItem("student_name") || "Kỹ sư ẩn danh",
      role: "Thành viên ENGIXUS",
      time: "Vừa xong",
      body: newCommentBody
    };

    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          commentsCount: p.commentsCount + 1,
          comments: [...p.comments, newComment]
        };
      }
      return p;
    }));

    setNewCommentBody("");
  };

  const filteredPosts = posts.filter(post => {
    const matchesCat = selectedCat === "Tất cả" || post.category.toLowerCase() === selectedCat.toLowerCase();
    const matchesQuery = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.body.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      
      {/* Header title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/5">
        <div>
          <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 font-mono text-xs border border-indigo-500/20 uppercase tracking-widest">
            Silicon Community Hub
          </span>
          <h2 className="mt-4 text-3xl font-sans font-bold text-white tracking-tight">
            Diễn Đàn Công Nghệ <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Vi Mạch</span>
          </h2>
          <p className="mt-2 text-sm text-gray-400 leading-relaxed max-w-2xl">
            Nơi giao lưu, giải đáp thắc mắc chuyên sâu về thiết kế vi mạch, mô phỏng RTL, kiểm thử số ngẫu nhiên UVM, thiết kế mạch nhúng thời gian thực và định hướng nghề nghiệp.
          </p>
        </div>

        <button
          onClick={() => setIsCreatingPost(true)}
          className="px-4 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-xs font-mono font-bold text-white rounded-xl shadow-lg hover:shadow-indigo-500/20 transition-all flex items-center gap-1.5 cursor-pointer flex-shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>ĐĂNG CÂU HỎI MỚI</span>
        </button>
      </div>

      {/* Grid: Forum categories/posts + Links panel */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Main Feed Column */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Categories Tab selector */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold border transition-all cursor-pointer flex-shrink-0 ${
                  selectedCat === cat 
                    ? "bg-indigo-500/10 border-indigo-500/40 text-white" 
                    : "bg-slate-900/40 border-white/5 text-gray-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar forum */}
          <div className="relative">
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Tìm câu hỏi, bài viết thảo luận..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-900/30 border border-white/5 rounded-xl text-xs text-white focus:border-indigo-500 outline-none"
            />
          </div>

          {/* New Post Dialog modal */}
          <AnimatePresence>
            {isCreatingPost && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsCreatingPost(false)}
                  className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
                />

                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative w-full max-w-xl rounded-2xl bg-[#0c0e21] border border-indigo-500/30 p-6 shadow-2xl overflow-y-auto max-h-[90vh]"
                >
                  <h3 className="text-base font-bold text-white flex items-center gap-1.5 mb-4">
                    <PlusCircle className="w-5 h-5 text-indigo-400" /> Tạo câu hỏi thảo luận mới
                  </h3>

                  <form onSubmit={handleCreatePost} className="space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="col-span-2">
                        <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Tiêu đề bài viết</label>
                        <input 
                          type="text" 
                          required
                          value={newPostTitle}
                          onChange={(e) => setNewPostTitle(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-900/60 border border-white/10 rounded-xl text-xs text-white focus:border-indigo-500 outline-none"
                          placeholder="UART Driver không truyền nhận..."
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Chuyên mục</label>
                        <select
                          value={newPostCat}
                          onChange={(e) => setNewPostCat(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-900/60 border border-white/10 rounded-xl text-xs text-white focus:border-indigo-500 outline-none"
                        >
                          {CATEGORIES.slice(1).map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Nội dung chi tiết</label>
                      <textarea 
                        required
                        value={newPostBody}
                        onChange={(e) => setNewPostBody(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-900/60 border border-white/10 rounded-xl text-xs text-white focus:border-indigo-500 outline-none h-40 resize-none font-sans leading-relaxed"
                        placeholder="Mô tả chi tiết câu hỏi kỹ thuật, đính kèm log lỗi hoặc mã nguồn Verilog cần xem giúp..."
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Tags (Phân tách bằng dấu phẩy)</label>
                      <input 
                        type="text" 
                        value={newPostTags}
                        onChange={(e) => setNewPostTags(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-900/60 border border-white/10 rounded-xl text-xs text-white focus:border-indigo-500 outline-none font-mono"
                        placeholder="Verilog, CDC, UART"
                      />
                    </div>

                    {/* Mock attachments buttons */}
                    <div className="flex items-center gap-3 py-2 border-t border-b border-white/5">
                      <button 
                        type="button"
                        onClick={() => {
                          const file = prompt("Nhập tên file mô phỏng cần đính kèm:");
                          if (file) setAttachedFileName(file);
                        }}
                        className="p-2 bg-slate-950 hover:bg-slate-900 border border-white/10 rounded-lg text-gray-400 hover:text-white transition-all flex items-center gap-1.5 text-[10px] font-mono font-bold cursor-pointer"
                      >
                        <Paperclip className="w-3.5 h-3.5" />
                        <span>Đính kèm code (.v, .sv)</span>
                      </button>

                      <button 
                        type="button"
                        onClick={() => {
                          const url = prompt("Nhập URL hình ảnh sơ đồ khối:");
                          if (url) setAttachedImage(url);
                        }}
                        className="p-2 bg-slate-950 hover:bg-slate-900 border border-white/10 rounded-lg text-gray-400 hover:text-white transition-all flex items-center gap-1.5 text-[10px] font-mono font-bold cursor-pointer"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>Đính kèm ảnh sơ đồ</span>
                      </button>

                      {attachedFileName && <span className="text-[9px] font-mono text-emerald-400">📎 {attachedFileName}</span>}
                      {attachedImage && <span className="text-[9px] font-mono text-emerald-400">🖼️ Đã chọn sơ đồ</span>}
                    </div>

                    <div className="flex justify-end gap-2.5">
                      <button 
                        type="button"
                        onClick={() => setIsCreatingPost(false)}
                        className="px-4 py-2 bg-slate-950 border border-white/10 rounded-xl text-xs font-mono font-bold text-gray-400 hover:text-white cursor-pointer"
                      >
                        Hủy bỏ
                      </button>
                      <button 
                        type="submit"
                        className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-xl text-xs font-mono font-bold text-white shadow-lg cursor-pointer"
                      >
                        Đăng bài viết
                      </button>
                    </div>
                  </form>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Posts Feed list */}
          <div className="space-y-4">
            {filteredPosts.map((post) => {
              const isExpanded = activePostId === post.id;
              return (
                <div 
                  key={post.id}
                  className="p-5 rounded-2xl border border-white/5 bg-slate-900/20 hover:border-indigo-500/20 transition-all duration-300"
                >
                  {/* Category and meta */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-[9px] font-mono text-indigo-300 font-bold uppercase">
                        {post.category}
                      </span>
                      <span className="text-[10px] text-gray-500">• Đăng bởi {post.author} ({post.role})</span>
                    </div>
                    <span className="text-[10px] font-mono text-gray-500">{post.time}</span>
                  </div>

                  {/* Title */}
                  <h3 
                    onClick={() => setActivePostId(isExpanded ? null : post.id)}
                    className="text-sm font-bold text-white hover:text-indigo-400 transition-colors mt-3 cursor-pointer leading-relaxed"
                  >
                    {post.title}
                  </h3>

                  {/* Body text */}
                  <p className={`text-xs text-gray-300 mt-2 leading-relaxed whitespace-pre-wrap ${isExpanded ? "" : "line-clamp-2"}`}>
                    {post.body}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {post.tags.map((tag, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-950 text-[9px] font-mono text-gray-400 border border-white/5">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Post Footer tools */}
                  <div className="flex items-center gap-6 mt-5 pt-3 border-t border-white/5">
                    <button 
                      onClick={(e) => handleLike(post.id, e)}
                      className={`flex items-center gap-1.5 text-[11px] font-mono font-bold cursor-pointer transition-colors ${
                        post.isLiked ? "text-indigo-400" : "text-gray-500 hover:text-white"
                      }`}
                    >
                      <ThumbsUp className="w-4 h-4" />
                      <span>{post.likes} Likes</span>
                    </button>

                    <button 
                      onClick={() => setActivePostId(isExpanded ? null : post.id)}
                      className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-gray-500 hover:text-white cursor-pointer transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-indigo-400" />
                      <span>{post.commentsCount} Thảo luận</span>
                    </button>

                    <button 
                      onClick={(e) => handleBookmark(post.id, e)}
                      className={`flex items-center gap-1.5 text-[11px] font-mono font-bold cursor-pointer transition-colors ${
                        post.isBookmarked ? "text-indigo-400" : "text-gray-500 hover:text-white"
                      }`}
                    >
                      <Bookmark className="w-4 h-4" />
                      <span>{post.isBookmarked ? "Đã lưu" : "Lưu trữ"}</span>
                    </button>
                  </div>

                  {/* Comments expanded section */}
                  {isExpanded && (
                    <div className="mt-5 pt-5 border-t border-white/5 bg-slate-950/20 rounded-xl p-4 space-y-4">
                      <h4 className="text-[10px] font-mono font-bold text-indigo-300 uppercase tracking-widest mb-2">Ý KIẾN ĐỒNG NGHIỆP ({post.comments.length})</h4>
                      
                      <div className="space-y-3.5">
                        {post.comments.map((comment, cIdx) => (
                          <div key={cIdx} className="space-y-1 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-indigo-300">{comment.author} <span className="text-[9px] font-normal text-gray-500">({comment.role})</span></span>
                              <span className="text-[9px] text-gray-500 font-mono">{comment.time}</span>
                            </div>
                            <p className="text-gray-300 leading-relaxed whitespace-pre-wrap pl-2 border-l border-indigo-500/20">{comment.body}</p>
                          </div>
                        ))}
                      </div>

                      {/* Add comment form */}
                      <form 
                        onSubmit={(e) => handleAddComment(post.id, e)}
                        className="flex items-center gap-2 mt-4 pt-3 border-t border-white/5"
                      >
                        <input 
                          type="text" 
                          placeholder="Viết phản hồi kỹ thuật của bạn..."
                          value={newCommentBody}
                          onChange={(e) => setNewCommentBody(e.target.value)}
                          className="flex-1 px-3 py-2 bg-slate-900 border border-white/10 rounded-xl text-xs text-white outline-none focus:border-indigo-500"
                        />
                        <button 
                          type="submit"
                          className="p-2 bg-indigo-500 hover:bg-indigo-600 rounded-xl text-white transition-all cursor-pointer"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </form>
                    </div>
                  )}

                </div>
              );
            })}
          </div>

        </div>

        {/* External Links Widget Column */}
        <div className="lg:col-span-1 space-y-6">
          
          <div className="p-4 rounded-xl border border-white/5 bg-slate-950/40 space-y-4">
            <h4 className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
              <Globe className="w-4 h-4" /> Silicon Links Toàn Cầu
            </h4>
            <p className="text-[11px] text-gray-400">Kết nối trực tiếp tới các diễn đàn nghiên cứu, phát triển chất bán dẫn hàng đầu thế giới (Mở tab mới):</p>
            
            <div className="space-y-3 pt-2">
              {EXTERNAL_LINKS.map((link, idx) => (
                <a 
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group block p-2.5 rounded-lg bg-slate-900/60 border border-white/5 hover:border-indigo-500/30 transition-colors"
                >
                  <span className="text-[11px] font-bold text-white group-hover:text-indigo-400 transition-colors flex items-center justify-between">
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-gray-500 group-hover:text-indigo-400" />
                  </span>
                  <p className="text-[10px] text-gray-500 mt-1 line-clamp-2 leading-relaxed">{link.desc}</p>
                </a>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-white/5 bg-gradient-to-t from-slate-950 to-indigo-950/30 text-center space-y-3">
            <HelpCircle className="w-8 h-8 text-indigo-400 mx-auto animate-bounce" />
            <h4 className="text-xs font-bold text-white">Bạn cần giải đáp nhanh?</h4>
            <p className="text-[11px] text-gray-400 leading-relaxed">Hãy hỏi ngay trợ lý tư vấn AI **ENGIXUS Cute** ở góc phải màn hình để được hỗ trợ tức thì 24/7!</p>
          </div>

        </div>

      </div>

    </div>
  );
}
