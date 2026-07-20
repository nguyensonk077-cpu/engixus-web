import React, { useState, useEffect, useRef } from "react";
import SemiconductorBackground from "./components/SemiconductorBackground";
import HeroVideoPanel from "./components/HeroVideoPanel";
import VideoHub from "./components/VideoHub";
import CourseList from "./components/CourseList";
import NewsCenter from "./components/NewsCenter";
import PaymentPage from "./components/PaymentPage";
import AiAssistant from "./components/AiAssistant";
import LoginModal from "./components/LoginModal";
import Navbar from "./components/Navbar";
import SettingsPanel from "./components/SettingsPanel";

// Custom Sub-views for Dedicated Navbar Navigation
import HomeLanding from "./components/HomeLanding";
import ContactPage from "./components/ContactPage";
import LabSection from "./components/LabSection";
import RoadmapSection from "./components/RoadmapSection";
import ServicesSection from "./components/ServicesSection";
import TuitionSection from "./components/TuitionSection";
import StudentPortal from "./components/StudentPortal";
import ForumSection from "./components/ForumSection";

import { translations } from "./lib/translations";
import { 
  Cpu, Terminal, Layers, Award, Network, ChevronRight, 
  ArrowRight, ShieldCheck, GraduationCap, ArrowUpRight, MessageSquare,
  Search, Globe, LogOut, ChevronDown, User, Sparkles, X, Check, Play, Sliders
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const PARTNER_LOGOS = [
  { name: "TSMC", type: "Foundry" },
  { name: "Samsung", type: "Foundry" },
  { name: "Intel", type: "EDA Substrates" },
  { name: "NVIDIA", type: "HPC Design" },
  { name: "SK Hynix", type: "HBM3 Memory" },
  { name: "Synopsys", type: "EDA Tools" },
  { name: "Cadence", type: "Verification Systems" }
];

type PageState = "home" | "courses" | "lab" | "roadmap" | "about" | "services" | "tuition" | "payment" | "news" | "forum" | "student";

export default function App() {
  const [currentUser, setCurrentUser] = useState<{ 
    name: string; 
    email: string; 
    avatar?: string;
    role?: "Guest" | "Pending Verification" | "Verified Student" | "Instructor" | "Administrator";
    provider?: "email" | "google" | "github" | "microsoft" | "apple";
    joinedDate?: string;
    phone?: string;
    country?: string;
  } | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [loginTab, setLoginTab] = useState<"login" | "register">("login");
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  
  // Custom routing/page navigation state
  const [page, setPage] = useState<PageState>("home");
  
  // Language switcher state
  const [language, setLanguage] = useState<"vi" | "en" | "zh" | "ko">("vi");
  
  // System theme, accent color, and animation preferences states
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [accentColor, setAccentColor] = useState<"indigo" | "purple" | "emerald" | "rose" | "amber">("indigo");
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Load visual preferences from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("engixus_theme") as "dark" | "light" || "dark";
    const savedAccent = localStorage.getItem("engixus_accent") as any || "indigo";
    const savedAnimations = localStorage.getItem("engixus_animations") !== "false";
    const savedLang = localStorage.getItem("engixus_lang") as any || "vi";

    setTheme(savedTheme);
    setAccentColor(savedAccent);
    setAnimationsEnabled(savedAnimations);
    setLanguage(savedLang);
    
    // Apply initial text size from local storage
    if (localStorage.getItem("engixus_large_text") === "true") {
      document.documentElement.classList.add("text-lg");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("engixus_theme", theme);
    if (theme === "light") {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("engixus_accent", accentColor);
  }, [accentColor]);

  useEffect(() => {
    localStorage.setItem("engixus_animations", String(animationsEnabled));
  }, [animationsEnabled]);

  const handleLanguageChange = (lang: "vi" | "en" | "zh" | "ko") => {
    setLanguage(lang);
    localStorage.setItem("engixus_lang", lang);
  };

  // Load session from localStorage on mount
  useEffect(() => {
    const handleAuthCheck = () => {
      const loggedIn = localStorage.getItem("student_logged_in") === "true";
      if (loggedIn) {
        const savedName = localStorage.getItem("student_name") || "Học viên ENGIXUS";
        const savedEmail = localStorage.getItem("student_email") || "student@engixus.edu.vn";
        const savedProvider = localStorage.getItem("auth_provider") as any || "email";
        
        // Find in local database to load detailed info
        const users = JSON.parse(localStorage.getItem("engixus_users") || "[]");
        const found = users.find((u: any) => u.email.toLowerCase() === savedEmail.toLowerCase());
        
        setCurrentUser({
          name: found ? found.fullName : savedName,
          email: savedEmail,
          avatar: savedProvider === "google" ? "G" : savedProvider === "github" ? "GH" : undefined,
          role: found ? found.role : "Verified Student",
          provider: savedProvider,
          joinedDate: found ? found.joinedDate : "20/07/2026",
          phone: found ? found.phone : undefined,
          country: found ? found.country : "Vietnam"
        });
      } else {
        setCurrentUser(null);
      }
    };

    handleAuthCheck();
    window.addEventListener("student_name_changed", handleAuthCheck);
    return () => {
      window.removeEventListener("student_name_changed", handleAuthCheck);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("student_logged_in");
    localStorage.removeItem("student_name");
    localStorage.removeItem("student_email");
    localStorage.removeItem("student_phone");
    localStorage.removeItem("auth_provider");
    setCurrentUser(null);
    setIsProfileDropdownOpen(false);
    setPage("home");
    window.dispatchEvent(new Event("student_name_changed"));
  };

  const handleScrollTo = (id: string) => {
    setPage("home");
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const handleStudentTabClick = () => {
    const loggedIn = localStorage.getItem("student_logged_in") === "true";
    if (!loggedIn) {
      setLoginTab("login");
      setIsLoginOpen(true);
      alert("Vui lòng đăng nhập hoặc liên kết tài khoản để truy cập Cổng Học Viên của ENGIXUS.");
    } else {
      setPage("student");
    }
  };

  const getLanguageLabel = () => {
    switch (language) {
      case "vi": return "Tiếng Việt";
      case "en": return "English";
      case "zh": return "中文";
      case "ko": return "한국어";
      default: return "Tiếng Việt";
    }
  };

  const t = translations[language];

  // Dedicated About Us View (Redesigned modern Contact & Guarantee)
  const renderAboutPage = () => {
    return <ContactPage language={language} />;
  };

  return (
    <div 
      id="engixus-landing-root" 
      className={`min-h-screen transition-colors duration-300 overflow-x-hidden selection:bg-indigo-500/30 selection:text-white ${
        theme === "light" 
          ? "bg-gray-50 text-gray-900" 
          : "bg-[#030712] text-gray-100"
      }`}
    >
      
      {/* 1. New Custom Apple-Style Navbar and Mega-Menu */}
      <Navbar
        currentUser={currentUser}
        onLogout={handleLogout}
        page={page}
        onNavigate={(p, id) => {
          if (p === "student") {
            handleStudentTabClick();
          } else {
            setPage(p as any);
            if (id) {
              setTimeout(() => handleScrollTo(id), 150);
            }
          }
        }}
        onOpenSettings={() => setIsSettingsOpen(true)}
        language={language}
        onLanguageChange={handleLanguageChange}
        theme={theme}
        onThemeChange={setTheme}
        accentColor={accentColor}
        onOpenLogin={(tab) => {
          setLoginTab(tab || "login");
          setIsLoginOpen(true);
        }}
      />

      {/* Slide-out System Settings Config Panel */}
      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        language={language}
        onLanguageChange={handleLanguageChange}
        theme={theme}
        onThemeChange={setTheme}
        accentColor={accentColor}
        onAccentColorChange={setAccentColor}
        animationsEnabled={animationsEnabled}
        onAnimationsChange={setAnimationsEnabled}
      />

      {/* 2. Page Content Render Router */}
      <main className="min-h-screen pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {page === "home" && (
              <HomeLanding 
                language={language} 
                onNavigate={(p, id) => {
                  setPage(p as any);
                  if (id) {
                    setTimeout(() => {
                      const el = document.getElementById(id);
                      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                    }, 180);
                  }
                }}
              />
            )}

            {page === "courses" && (
              <div className="space-y-16 pb-20">
                {/* Module 1: GIỚI THIỆU HỌC VIỆN ENGIXUS */}
                <div id="academy-intro-anchor" className="relative py-16 px-4 sm:px-6 lg:px-8 border-b border-white/5 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-[#090d1e]/20 via-transparent to-transparent pointer-events-none" />
                  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-7 space-y-6 text-left">
                      <span className="px-3.5 py-1.5 rounded-full bg-indigo-500/10 text-indigo-300 font-mono text-xs border border-indigo-500/20 uppercase tracking-widest inline-flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Học Viện Đào Tạo Chuẩn Quốc Tế</span>
                      </span>
                      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                        Kiến tạo Thế hệ <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400">Kỹ sư Vi mạch</span> Tương lai
                      </h2>
                      <p className="text-sm text-gray-300 leading-relaxed font-sans">
                        Học viện ENGIXUS tự hào là đơn vị tiên phong đào tạo thiết kế chip bán dẫn chuyên nghiệp theo chuẩn công nghiệp của Samsung Foundry và TSMC. Với mục tiêu xây dựng đội ngũ kỹ sư vi mạch chất lượng cao, chúng tôi cung cấp chương trình đào tạo thực chiến tích hợp trực tiếp với các bộ công cụ thiết kế hàng đầu thế giới từ Synopsys và Cadence.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        <div className="flex items-start gap-3 bg-slate-900/40 p-4 rounded-xl border border-white/5">
                          <Check className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="text-xs font-bold text-white uppercase font-mono">Bản Quyền EDA Thương Mại</h4>
                            <p className="text-[11px] text-gray-400 mt-1">Học viên thực hành trực tiếp trên các license phần mềm EDA chính hãng, không sử dụng bản crack hay học thuật hạn chế.</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 bg-slate-900/40 p-4 rounded-xl border border-white/5">
                          <Check className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="text-xs font-bold text-white uppercase font-mono">Đồng Hành Với TSMC & Samsung</h4>
                            <p className="text-[11px] text-gray-400 mt-1">Giáo trình liên tục cập nhật theo các Physical Design Constraints và tiến trình đúc chip 3nm/2nm tiên tiến nhất.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="lg:col-span-5 relative">
                      <div className="relative rounded-2xl overflow-hidden border border-white/10 h-72 sm:h-96 shadow-2xl">
                        <img 
                          src="https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=600&q=80" 
                          alt="ENGIXUS cleanroom and simulation class" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
                        <div className="absolute bottom-5 left-5 text-left">
                          <div className="flex items-center gap-1 text-emerald-400 text-[10px] font-mono font-bold uppercase tracking-wider mb-1">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span>VĂN PHÒNG ĐÀO TẠO THỰC THẾ</span>
                          </div>
                          <span className="text-xs font-bold text-white">Lớp học thiết kế RTL & UVM Verification</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Module 2: LỘ TRÌNH ĐÀO TẠO (Placed BEFORE Courses for structural alignment!) */}
                <div id="roadmap-anchor" className="relative py-8">
                  <div className="text-center max-w-3xl mx-auto mb-10 px-4">
                    <span className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest">
                      SYSTEMATIC STUDY PATH
                    </span>
                    <h2 className="mt-4 text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
                      Lộ Trình Đào Tạo <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-indigo-400">9 Bước Độc Quyền</span>
                    </h2>
                    <p className="mt-4 text-xs sm:text-sm text-gray-400 leading-relaxed">
                      Từ một kỹ sư chưa có kinh nghiệm đến việc ký duyệt bản vẽ (Tape-out) chip Silicon thành công. Lộ trình được thiết kế bài bản, liên kết sâu sắc với các chương trình đào tạo của học viện.
                    </p>
                  </div>
                  
                  <RoadmapSection 
                    language={language} 
                    onSelectCourse={(courseId) => {
                      // Trigger CustomEvent to open the selected course details modal
                      window.dispatchEvent(new CustomEvent("view_course_details", { detail: { courseId } }));
                      // Smooth scroll back to CourseList
                      const element = document.getElementById("course-list-anchor");
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }} 
                  />
                </div>

                {/* Module 3: KHÓA HỌC CHUYÊN SÂU */}
                <div id="course-list-anchor" className="border-t border-white/5 pt-12">
                  <CourseList />
                </div>

                {/* Module 4: ĐỘI NGŨ MENTOR */}
                <div id="mentor-anchor" className="py-16 border-t border-b border-white/5 bg-slate-950/25 relative overflow-hidden">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                      <span className="px-3.5 py-1.5 rounded-full bg-purple-500/10 text-purple-300 font-mono text-xs border border-purple-500/20 uppercase tracking-widest inline-flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                        <span>Đội Ngũ Cố Vấn Tinh Hoa</span>
                      </span>
                      <h2 className="mt-4 text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
                        Học Hỏi Trực Tiếp Từ <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Các Chuyên Gia Đầu Ngành</span>
                      </h2>
                      <p className="mt-4 text-sm text-gray-400">
                        ENGIXUS quy tụ các cựu kiến trúc sư trưởng và chuyên gia thiết kế vi mạch kỳ cựu từ Samsung, Intel, SK Hynix và TSMC, mang đến những kiến thức thực chiến đắt giá nhất.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                      {[
                        {
                          name: "Dr. Nguyen Minh Son",
                          role: "Ex-Samsung Semiconductor Architect",
                          desc: "Hơn 12 năm dẫn dắt các dự án SoC lớn tại Hàn Quốc, chuyên gia hàng đầu về vi mạch tích hợp cao.",
                          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
                        },
                        {
                          name: "Prof. Kim Jae-Hyun",
                          role: "Advisory Scientist, SK Hynix",
                          desc: "Giáo sư hệ thống VLSI tích hợp, chuyên gia nghiên cứu thuật toán điều khiển bộ nhớ và băng thông cao.",
                          avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80"
                        },
                        {
                          name: "Le Hoang Nam, M.Sc.",
                          role: "EDA Automation Lead at Intel Sg",
                          desc: "Chuyên gia tự động hóa luồng thiết kế IC CAD và tối ưu hóa hiệu năng tổng hợp logic (Synthesis).",
                          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80"
                        },
                        {
                          name: "Ms. Sophia Chen",
                          role: "Ex-TSMC Lead Physical Design",
                          desc: "Hơn 9 năm kinh nghiệm triển khai physical layout và ký duyệt DRC timing cho các tiến trình sub-5nm.",
                          avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80"
                        }
                      ].map((mentor, i) => (
                        <div key={i} className="group relative rounded-2xl bg-[#070b19]/60 border border-white/5 p-6 hover:border-indigo-500/30 transition-all duration-300 text-center">
                          <div className="relative w-20 h-20 mx-auto rounded-full overflow-hidden border border-white/10 mb-4 shadow-lg">
                            <img src={mentor.avatar} alt={mentor.name} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                          </div>
                          <h4 className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">{mentor.name}</h4>
                          <span className="text-[10px] font-mono text-indigo-400 font-bold block mt-1 uppercase">{mentor.role}</span>
                          <p className="text-[11px] text-gray-400 mt-3 leading-relaxed">{mentor.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Module 5: LAB THỰC HÀNH */}
                <div id="lab-anchor" className="py-8">
                  <div className="text-center max-w-3xl mx-auto mb-10 px-4">
                    <span className="px-3 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-[10px] font-mono text-pink-400 font-bold uppercase tracking-widest">
                      EDA SIMULATION SANDBOX
                    </span>
                    <h2 className="mt-4 text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
                      Phòng Thí Nghiệm <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">Giả Lập Vi Mạch</span> Trực Tuyến
                    </h2>
                    <p className="mt-4 text-xs sm:text-sm text-gray-400 leading-relaxed">
                      Thiết kế mạch logic số, phân tích sóng timing, giả lập bộ cộng hay FSM trực tuyến ngay trên trình duyệt mà không cần cài đặt phần cứng phức tạp.
                    </p>
                  </div>
                  <LabSection language={language} />
                </div>

                {/* Module 6: ĐĂNG KÝ & HỌC PHÍ TRỌN GÓI */}
                <div id="payment-anchor" className="border-t border-white/5 pt-12">
                  <TuitionSection 
                    language={language} 
                    onEnroll={(packageName) => {
                      let priceNum = 4900000;
                      let pkgTitle = packageName;
                      if (packageName === "ENGIXUS FOUNDATION") {
                        priceNum = 1200000;
                      } else if (packageName === "ENGIXUS MASTER PATH") {
                        priceNum = 4900000;
                      } else {
                        alert("Đăng ký thành công! Ban tư vấn doanh nghiệp của ENGIXUS sẽ gửi báo giá chi tiết và lộ trình riêng qua email của bạn trong 24 giờ làm việc. 💼");
                        return;
                      }

                      localStorage.setItem("checkout_course_id", "package-" + packageName.toLowerCase().replace(/ /g, "-"));
                      localStorage.setItem("checkout_course_title", pkgTitle);
                      localStorage.setItem("checkout_course_price", String(priceNum));

                      const loggedIn = localStorage.getItem("student_logged_in") === "true";
                      if (!loggedIn) {
                        alert(`Để đăng ký gói học tập "${pkgTitle}", vui lòng đăng nhập tài khoản học viên trước. ENGIXUS sẽ tự động mở biểu mẫu đăng nhập bảo mật cho bạn! 🌸`);
                        setLoginTab("login");
                        setIsLoginOpen(true);
                      } else {
                        setPage("payment");
                      }
                    }} 
                  />
                </div>
              </div>
            )}

            {page === "lab" && <LabSection language={language} />}
            {page === "roadmap" && (
              <RoadmapSection 
                language={language} 
                onSelectCourse={(courseId) => {
                  setPage("courses");
                  setTimeout(() => {
                    window.dispatchEvent(new CustomEvent("view_course_details", { detail: { courseId } }));
                    const el = document.getElementById("course-list-anchor");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }, 180);
                }} 
              />
            )}
            {page === "about" && renderAboutPage()}
            {page === "services" && <ServicesSection language={language} />}
            {page === "tuition" && (
              <TuitionSection 
                language={language} 
                onEnroll={(planName) => {
                  setPage("payment");
                }} 
              />
            )}
            {page === "payment" && <PaymentPage />}
            {page === "news" && <NewsCenter />}
            {page === "forum" && <ForumSection language={language} />}
            {page === "student" && (
              <StudentPortal 
                language={language} 
                currentUser={currentUser!} 
                onLogout={handleLogout} 
                onNavigateToCourses={() => {
                  setPage("courses");
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. High-Fidelity Modern Dark Footer */}
      <footer className="relative bg-slate-950/90 border-t border-white/5 py-12 text-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-indigo-400" />
              <span className="font-display text-sm font-bold tracking-wider text-white uppercase">ENGIXUS GLOBAL</span>
            </div>
            <p className="text-[10px] text-gray-500 font-mono mt-1 uppercase max-w-md">
              Elevating semiconductor capabilities across Southeast Asia. Designed under TSMC & Samsung pre-silicon layout guidelines.
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-400/5 py-1 px-3 rounded border border-emerald-400/10">
            <ShieldCheck className="w-3.5 h-3.5 animate-pulse" />
            <span>DRC TIMING STATUS: COMPLIANT</span>
          </div>

          <div className="text-[10px] font-mono text-gray-600">
            © {new Date().getFullYear()} ENGIXUS. All rights reserved.
          </div>

        </div>
      </footer>

      {/* 4. Real-Time Gemini AI Chat assistant: "ENGIXUS Cute" */}
      <AiAssistant />

      {/* 5. Authentication (Login / Register / Linked accounts) Modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        defaultTab={loginTab}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          setIsLoginOpen(false);
          // Auto-direct to Student portal upon login
          setPage("student");
          alert(`Đăng nhập thành công! Chào mừng học viên ${user.name} đến với Cổng Học Viên ENGIXUS.`);
        }}
      />

    </div>
  );
}
