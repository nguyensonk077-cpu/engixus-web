import React, { useState, useEffect, useRef } from "react";
import { 
  Cpu, Menu, X, ChevronDown, ChevronRight, ArrowRight, Sun, Moon, 
  Settings, User, Globe, MessageSquare, Terminal, Award, BookOpen, 
  Layers, CreditCard, ShieldCheck, Newspaper, GraduationCap, HelpCircle 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import SearchBarApple from "./SearchBarApple";
import UserMenu from "./UserMenu";

interface NavbarProps {
  currentUser: { name: string; email: string; avatar?: string } | null;
  onLogout: () => void;
  page: string;
  onNavigate: (page: string, id?: string) => void;
  onOpenSettings: () => void;
  language: "vi" | "en" | "zh" | "ko";
  onLanguageChange: (lang: "vi" | "en" | "zh" | "ko") => void;
  theme: "dark" | "light";
  onThemeChange: (theme: "dark" | "light") => void;
  accentColor: "indigo" | "purple" | "emerald" | "rose" | "amber";
  onOpenLogin: (tab?: "login" | "register") => void;
}

export default function Navbar({
  currentUser,
  onLogout,
  page,
  onNavigate,
  onOpenSettings,
  language,
  onLanguageChange,
  theme,
  onThemeChange,
  accentColor,
  onOpenLogin
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<"dao-tao" | "trung-tam" | "cong-dong" | null>(null);
  
  // Mobile Accordion state
  const [mobileDaoTaoOpen, setMobileDaoTaoOpen] = useState(false);
  const [mobileTrungTamOpen, setMobileTrungTamOpen] = useState(false);
  const [mobileCongDongOpen, setMobileCongDongOpen] = useState(false);

  // Close mobile menu on navigate
  const handleMobileNavigate = (targetPage: string, targetId?: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(targetPage, targetId);
  };

  const getAccentTextClass = (color: string) => {
    switch (color) {
      case "indigo": return "text-indigo-400";
      case "purple": return "text-purple-400";
      case "emerald": return "text-emerald-400";
      case "rose": return "text-rose-400";
      case "amber": return "text-amber-400";
      default: return "text-indigo-400";
    }
  };

  const getAccentBgClass = (color: string) => {
    switch (color) {
      case "indigo": return "bg-indigo-500/10 border-indigo-500/20 text-indigo-400";
      case "purple": return "bg-purple-500/10 border-purple-500/20 text-purple-400";
      case "emerald": return "bg-emerald-500/10 border-emerald-500/20 text-emerald-400";
      case "rose": return "bg-rose-500/10 border-rose-500/20 text-rose-400";
      case "amber": return "bg-amber-500/10 border-amber-500/20 text-amber-400";
      default: return "bg-indigo-500/10 border-indigo-500/20 text-indigo-400";
    }
  };

  const getAccentHoverBorderClass = (color: string) => {
    switch (color) {
      case "indigo": return "group-hover:border-indigo-500/40";
      case "purple": return "group-hover:border-purple-500/40";
      case "emerald": return "group-hover:border-emerald-500/40";
      case "rose": return "group-hover:border-rose-500/40";
      case "amber": return "group-hover:border-amber-500/40";
      default: return "group-hover:border-indigo-500/40";
    }
  };

  const getMenuTranslations = () => {
    switch (language) {
      case "vi":
        return {
          daoTao: "Đào Tạo",
          courses: "Khóa Học",
          roadmap: "Lộ Trình",
          explore: "Khám Phá",
          center: "Trung Tâm",
          community: "Cộng Đồng",
          about: "Liên Hệ",
          login: "Đăng Nhập",
          register: "Đăng Ký",
          services: "Dịch Vụ",
          tuition: "Học Phí",
          payment: "Thanh Toán",
          news: "Tin Tức",
          forum: "Diễn Đàn"
        };
      case "en":
        return {
          daoTao: "Academia",
          courses: "Courses",
          roadmap: "Roadmaps",
          explore: "Explore",
          center: "Edu Center",
          community: "Community",
          about: "Contact",
          login: "Log In",
          register: "Register",
          services: "Services",
          tuition: "Tuition",
          payment: "Payments",
          news: "Silicon Blog",
          forum: "Tech Forum"
        };
      case "zh":
        return {
          daoTao: "系统培训",
          courses: "精品课程",
          roadmap: "学习路线",
          explore: "探索实验室",
          center: "学生中心",
          community: "社区论坛",
          about: "联系我们",
          login: "登录",
          register: "注册",
          services: "技术服务",
          tuition: "学费标准",
          payment: "在线支付",
          news: "行业快讯",
          forum: "讨论社区"
        };
      case "ko":
        return {
          daoTao: "교육 과정",
          courses: "전문 과정",
          roadmap: "로드맵",
          explore: "실습 실험실",
          center: "지원 센터",
          community: "커뮤니티",
          about: "문의하기",
          login: "로그인",
          register: "회원가입",
          services: "제공 서비스",
          tuition: "수강료 안내",
          payment: "간편 결제",
          news: "반도체 뉴스",
          forum: "학습 포럼"
        };
    }
  };

  const menu = getMenuTranslations();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-slate-950/70 backdrop-blur-md border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left: LOGO */}
        <div className="flex items-center cursor-pointer flex-shrink-0" onClick={() => onNavigate("home")}>
          <div className={`w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 mr-2.5`}>
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-sans text-lg font-black tracking-wider text-white leading-none">
              ENGIXUS
            </span>
            <span className="text-[7.5px] font-mono text-gray-400 font-bold tracking-widest mt-1 uppercase">
              THE ENGINEER NEXUS
            </span>
          </div>
        </div>

        {/* Center: NAVIGATION LINKS (Desktop only) */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2 font-sans font-bold text-xs">
          
          {/* Menu 1: Đào tạo (Hover Mega Menu) */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveMega("dao-tao")}
            onMouseLeave={() => setActiveMega(null)}
          >
            <button 
              className={`px-3 py-2 rounded-xl transition-all cursor-pointer hover:bg-white/5 flex items-center gap-1 ${
                page === "courses" ? `${getAccentTextClass(accentColor)} bg-white/5` : "text-gray-400 hover:text-white"
              }`}
            >
              <span>{menu.daoTao}</span>
              <ChevronDown className="w-3 h-3 text-gray-500" />
            </button>

            {/* Simple Dropdown container */}
            <AnimatePresence>
              {activeMega === "dao-tao" && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.98 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute left-1/2 -translate-x-1/2 mt-2 w-72 rounded-xl border border-white/10 bg-[#090d1e]/95 p-3 shadow-2xl backdrop-blur-xl z-50 flex flex-col gap-1 text-left"
                >
                  <div className="text-[10px] font-mono tracking-widest text-gray-500 px-3 pt-1 pb-1 uppercase select-none font-bold">
                    {menu.daoTao}
                  </div>
                  
                  <div className="border-t border-white/5 my-1" />

                  {/* 📖 Khóa học */}
                  <div 
                    onClick={() => { setActiveMega(null); onNavigate("courses", "course-list-anchor"); }}
                    className="group flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm">📖</span>
                      <span className="text-xs font-bold text-gray-300 group-hover:text-white transition-colors">{menu.courses}</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-gray-600 group-hover:text-gray-400 group-hover:translate-x-0.5 transition-all" />
                  </div>

                  {/* 🛣️ Lộ trình */}
                  <div 
                    onClick={() => { setActiveMega(null); onNavigate("courses", "roadmap-anchor"); }}
                    className="group flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm">🛣️</span>
                      <span className="text-xs font-bold text-gray-300 group-hover:text-white transition-colors">{menu.roadmap}</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-gray-600 group-hover:text-gray-400 group-hover:translate-x-0.5 transition-all" />
                  </div>

                  <div className="border-t border-white/5 my-1" />

                  {/* → Academy */}
                  <div 
                    onClick={() => { setActiveMega(null); onNavigate("courses"); }}
                    className="group flex items-center justify-between px-3 py-2 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/10 hover:border-indigo-500/20 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs">→</span>
                      <span className="text-xs font-black text-indigo-300 group-hover:text-indigo-200 transition-colors">Academy</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-indigo-400 group-hover:translate-x-0.5 transition-all" />
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Menu 3: Khám phá (Interactive Lab) */}
          <button 
            onClick={() => onNavigate("lab")}
            className={`px-3 py-2 rounded-xl transition-all cursor-pointer hover:bg-white/5 flex items-center gap-1.5 ${
              page === "lab" ? "text-emerald-400 bg-white/5" : "text-gray-400 hover:text-white"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            {menu.explore}
          </button>

          {/* Menu 4: Trung tâm (Hover Mega Menu) */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveMega("trung-tam")}
            onMouseLeave={() => setActiveMega(null)}
          >
            <button 
              className={`px-3 py-2 rounded-xl transition-all cursor-pointer hover:bg-white/5 flex items-center gap-1 ${
                page === "services" || page === "tuition" ? `${getAccentTextClass(accentColor)} bg-white/5` : "text-gray-400 hover:text-white"
              }`}
            >
              <span>{menu.center}</span>
              <ChevronDown className="w-3 h-3 text-gray-500" />
            </button>

            {/* Mega Menu container */}
            <AnimatePresence>
              {activeMega === "trung-tam" && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute left-1/2 -translate-x-1/2 mt-2 w-[480px] rounded-2xl border border-white/10 bg-[#090d1e]/95 p-4 shadow-2xl backdrop-blur-xl z-50 grid grid-cols-1 gap-2"
                >
                  {/* Card 1: Dịch vụ */}
                  <div 
                    onClick={() => { setActiveMega(null); onNavigate("services"); }}
                    className={`group flex items-center justify-between p-3 rounded-xl bg-white/5 border border-transparent hover:bg-white/10 ${getAccentHoverBorderClass(accentColor)} transition-all cursor-pointer`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${getAccentBgClass(accentColor)}`}>
                        <Layers className="w-4.5 h-4.5" />
                      </div>
                      <div className="text-left">
                        <span className="text-xs font-bold text-white block group-hover:text-indigo-300 transition-colors">{menu.services}</span>
                        <span className="text-[10px] text-gray-400 block mt-0.5">Dịch vụ CAD/EDA, Tape-out multi-project wafer</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-500 group-hover:translate-x-0.5 transition-transform" />
                  </div>

                  {/* Card 2: Học phí */}
                  <div 
                    onClick={() => { setActiveMega(null); onNavigate("tuition"); }}
                    className={`group flex items-center justify-between p-3 rounded-xl bg-white/5 border border-transparent hover:bg-white/10 ${getAccentHoverBorderClass(accentColor)} transition-all cursor-pointer`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                        <GraduationCap className="w-4.5 h-4.5" />
                      </div>
                      <div className="text-left">
                        <span className="text-xs font-bold text-white block group-hover:text-emerald-300 transition-colors">{menu.tuition}</span>
                        <span className="text-[10px] text-gray-400 block mt-0.5">Học phí ưu đãi, học bổng ENGIXUS Elite</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-500 group-hover:translate-x-0.5 transition-transform" />
                  </div>

                  {/* Card 3: Thanh toán */}
                  <div 
                    onClick={() => { setActiveMega(null); onNavigate("home", "payment-gateway"); }}
                    className={`group flex items-center justify-between p-3 rounded-xl bg-white/5 border border-transparent hover:bg-white/10 ${getAccentHoverBorderClass(accentColor)} transition-all cursor-pointer`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
                        <CreditCard className="w-4.5 h-4.5" />
                      </div>
                      <div className="text-left">
                        <span className="text-xs font-bold text-white block group-hover:text-purple-300 transition-colors">{menu.payment}</span>
                        <span className="text-[10px] text-gray-400 block mt-0.5">Cổng đóng học phí tự động 24/7 an toàn</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-500 group-hover:translate-x-0.5 transition-transform" />
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Menu 5: Cộng đồng (Hover Mega Menu) */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveMega("cong-dong")}
            onMouseLeave={() => setActiveMega(null)}
          >
            <button 
              className={`px-3 py-2 rounded-xl transition-all cursor-pointer hover:bg-white/5 flex items-center gap-1 ${
                page === "forum" ? `${getAccentTextClass(accentColor)} bg-white/5` : "text-gray-400 hover:text-white"
              }`}
            >
              <span>{menu.community}</span>
              <ChevronDown className="w-3 h-3 text-gray-500" />
            </button>

            {/* Mega Menu container */}
            <AnimatePresence>
              {activeMega === "cong-dong" && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute left-1/2 -translate-x-1/2 mt-2 w-[520px] rounded-2xl border border-white/10 bg-[#090d1e]/95 p-5 shadow-2xl backdrop-blur-xl z-50 grid grid-cols-2 gap-6"
                >
                  {/* Left Column: Tin tức */}
                  <div className="space-y-3.5 text-left border-r border-white/5 pr-4">
                    <div 
                      onClick={() => { setActiveMega(null); onNavigate("home", "news"); }}
                      className="flex items-center gap-2 text-indigo-400 font-extrabold text-xs cursor-pointer hover:text-indigo-300"
                    >
                      <Newspaper className="w-4 h-4" />
                      <span>{menu.news}</span>
                    </div>
                    <div className="space-y-2.5">
                      {["Tin công nghệ", "Sự kiện", "Workshop", "Seminar"].map((sub, i) => (
                        <div 
                          key={i} 
                          onClick={() => { setActiveMega(null); onNavigate("home", "news"); }}
                          className="text-[11px] text-gray-400 hover:text-white hover:translate-x-0.5 transition-all cursor-pointer flex items-center gap-1.5"
                        >
                          <ChevronRight className="w-3 h-3 text-gray-600" />
                          <span>{sub}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Diễn đàn */}
                  <div className="space-y-3.5 text-left">
                    <div 
                      onClick={() => { setActiveMega(null); onNavigate("forum"); }}
                      className="flex items-center gap-2 text-emerald-400 font-extrabold text-xs cursor-pointer hover:text-emerald-300"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>{menu.forum}</span>
                    </div>
                    <div className="space-y-2.5">
                      {["Q&A Thảo luận", "Chia sẻ tài liệu", "Việc làm bán dẫn", "Career Path"].map((sub, i) => (
                        <div 
                          key={i} 
                          onClick={() => { setActiveMega(null); onNavigate("forum"); }}
                          className="text-[11px] text-gray-400 hover:text-white hover:translate-x-0.5 transition-all cursor-pointer flex items-center gap-1.5"
                        >
                          <ChevronRight className="w-3 h-3 text-gray-600" />
                          <span>{sub}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Menu 6: Liên hệ / Về chúng tôi */}
          <button 
            onClick={() => onNavigate("about")}
            className={`px-3 py-2 rounded-xl transition-all cursor-pointer hover:bg-white/5 ${
              page === "about" ? `${getAccentTextClass(accentColor)} bg-white/5` : "text-gray-400 hover:text-white"
            }`}
          >
            {menu.about}
          </button>

        </nav>

        {/* Right: ACTION PANEL (Search, Lang, Theme, Auth, Settings) */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          
          {/* Apple styled Search Bar */}
          <SearchBarApple onNavigate={onNavigate} />

          {/* Quick Language Dropdown Toggle */}
          <div className="relative">
            <button
              onClick={() => onLanguageChange(language === "vi" ? "en" : language === "en" ? "zh" : language === "zh" ? "ko" : "vi")}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/5 text-gray-400 hover:text-white cursor-pointer transition-all uppercase text-[10px] font-mono font-bold"
              title={`Đổi ngôn ngữ (Hiện tại: ${language.toUpperCase()})`}
            >
              <Globe className="w-4 h-4 mr-0.5 text-gray-400" />
              <span>{language}</span>
            </button>
          </div>

          {/* Quick Theme Toggle */}
          <button
            onClick={() => onThemeChange(theme === "dark" ? "light" : "dark")}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/5 text-gray-400 hover:text-white cursor-pointer transition-all shadow-sm"
            title="Đổi giao diện nhanh"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <span className="hidden sm:inline text-white/5 font-light">|</span>

          {/* User Menu / Avatar or Login Buttons */}
          {currentUser ? (
            <UserMenu 
              currentUser={currentUser} 
              onLogout={onLogout} 
              onNavigate={onNavigate} 
              onOpenSettings={onOpenSettings} 
            />
          ) : (
            <div className="flex items-center gap-2 font-sans">
              <button 
                onClick={() => onOpenLogin("login")}
                className="text-xs font-bold text-gray-300 hover:text-white transition-all cursor-pointer px-2.5 py-1.5 rounded-xl hover:bg-white/5"
              >
                {menu.login}
              </button>
              <button 
                onClick={() => onOpenLogin("register")}
                className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white rounded-xl transition-all shadow-md shadow-indigo-600/15 cursor-pointer hover:scale-105 active:scale-95"
              >
                {menu.register}
              </button>
            </div>
          )}

          {/* System Settings Icon (Gear) */}
          <button
            onClick={onOpenSettings}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/5 text-gray-400 hover:text-white cursor-pointer transition-all shadow-sm hover:scale-105"
            title="Cài đặt hệ thống"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Hamburger Menu (Mobile only) */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/5 text-gray-400 hover:text-white cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>

      </div>

      {/* Mobile Menu Slide-down Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden w-full bg-[#070b19] border-b border-white/10 overflow-hidden font-sans"
          >
            <div className="px-4 py-6 space-y-4 text-left">
              
              {/* Menu 1: Đào tạo (Accordion for Mobile) */}
              <div className="border-b border-white/5 pb-1">
                <button
                  onClick={() => setMobileDaoTaoOpen(!mobileDaoTaoOpen)}
                  className="w-full text-left py-2 text-sm font-bold text-gray-300 hover:text-white flex items-center justify-between"
                >
                  <span>{menu.daoTao}</span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${mobileDaoTaoOpen ? "rotate-180" : ""}`} />
                </button>
                
                <AnimatePresence>
                  {mobileDaoTaoOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-4 pt-1 pb-2 space-y-2 text-xs"
                    >
                      <button
                        onClick={() => handleMobileNavigate("courses", "course-list-anchor")}
                        className="w-full text-left py-2 text-gray-400 hover:text-white flex items-center gap-2"
                      >
                        <span className="text-sm">📖</span>
                        <span>{menu.courses}</span>
                      </button>
                      <button
                        onClick={() => handleMobileNavigate("courses", "roadmap-anchor")}
                        className="w-full text-left py-2 text-gray-400 hover:text-white flex items-center gap-2"
                      >
                        <span className="text-sm">🛣️</span>
                        <span>{menu.roadmap}</span>
                      </button>
                      <button
                        onClick={() => handleMobileNavigate("courses")}
                        className="w-full text-left py-2 text-indigo-400 hover:text-white flex items-center gap-2 font-bold"
                      >
                        <span className="text-sm">→</span>
                        <span>Academy</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Menu 3: Khám phá */}
              <button
                onClick={() => handleMobileNavigate("lab")}
                className="w-full text-left py-2 border-b border-white/5 text-sm font-bold text-gray-300 hover:text-white flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  {menu.explore}
                </span>
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </button>

              {/* Menu 4: Trung tâm (Accordion) */}
              <div className="border-b border-white/5 pb-1">
                <button
                  onClick={() => setMobileTrungTamOpen(!mobileTrungTamOpen)}
                  className="w-full text-left py-2 text-sm font-bold text-gray-300 hover:text-white flex items-center justify-between"
                >
                  <span>{menu.center}</span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${mobileTrungTamOpen ? "rotate-180" : ""}`} />
                </button>
                
                <AnimatePresence>
                  {mobileTrungTamOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-4 pt-1 pb-2 space-y-2 text-xs"
                    >
                      <button
                        onClick={() => handleMobileNavigate("services")}
                        className="w-full text-left py-1.5 text-gray-400 hover:text-white flex items-center gap-2"
                      >
                        <Layers className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{menu.services}</span>
                      </button>
                      <button
                        onClick={() => handleMobileNavigate("tuition")}
                        className="w-full text-left py-1.5 text-gray-400 hover:text-white flex items-center gap-2"
                      >
                        <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{menu.tuition}</span>
                      </button>
                      <button
                        onClick={() => handleMobileNavigate("home", "payment-gateway")}
                        className="w-full text-left py-1.5 text-gray-400 hover:text-white flex items-center gap-2"
                      >
                        <CreditCard className="w-3.5 h-3.5 text-purple-400" />
                        <span>{menu.payment}</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Menu 5: Cộng đồng (Accordion) */}
              <div className="border-b border-white/5 pb-1">
                <button
                  onClick={() => setMobileCongDongOpen(!mobileCongDongOpen)}
                  className="w-full text-left py-2 text-sm font-bold text-gray-300 hover:text-white flex items-center justify-between"
                >
                  <span>{menu.community}</span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${mobileCongDongOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {mobileCongDongOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-4 pt-1 pb-2 space-y-2 text-xs"
                    >
                      <button
                        onClick={() => handleMobileNavigate("home", "news")}
                        className="w-full text-left py-1.5 text-gray-400 hover:text-white flex items-center gap-2"
                      >
                        <Newspaper className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{menu.news} (Tin tức)</span>
                      </button>
                      <button
                        onClick={() => handleMobileNavigate("forum")}
                        className="w-full text-left py-1.5 text-gray-400 hover:text-white flex items-center gap-2"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{menu.forum} (Diễn đàn)</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Menu 6: Liên hệ */}
              <button
                onClick={() => handleMobileNavigate("about")}
                className="w-full text-left py-2 border-b border-white/5 text-sm font-bold text-gray-300 hover:text-white flex items-center justify-between"
              >
                <span>{menu.about}</span>
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </button>

              {/* Auth state for Mobile */}
              {!currentUser && (
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <button
                    onClick={() => { setIsMobileMenuOpen(false); onOpenLogin("login"); }}
                    className="py-2.5 border border-white/10 rounded-xl text-center text-xs font-bold text-gray-300 hover:text-white cursor-pointer"
                  >
                    {menu.login}
                  </button>
                  <button
                    onClick={() => { setIsMobileMenuOpen(false); onOpenLogin("register"); }}
                    className="py-2.5 bg-indigo-600 rounded-xl text-center text-xs font-bold text-white shadow cursor-pointer"
                  >
                    {menu.register}
                  </button>
                </div>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
