import React, { useState, useEffect } from "react";
import { 
  Settings, X, Moon, Sun, Palette, Globe, Eye, Sparkles, 
  Bell, Shield, User, RotateCcw, Check, HardDrive, ChevronDown 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  language: "vi" | "en" | "zh" | "ko";
  onLanguageChange: (lang: "vi" | "en" | "zh" | "ko") => void;
  theme: "dark" | "light";
  onThemeChange: (theme: "dark" | "light") => void;
  accentColor: "indigo" | "purple" | "emerald" | "rose" | "amber";
  onAccentColorChange: (color: "indigo" | "purple" | "emerald" | "rose" | "amber") => void;
  animationsEnabled: boolean;
  onAnimationsChange: (enabled: boolean) => void;
}

export default function SettingsPanel({
  isOpen,
  onClose,
  language,
  onLanguageChange,
  theme,
  onThemeChange,
  accentColor,
  onAccentColorChange,
  animationsEnabled,
  onAnimationsChange
}: SettingsPanelProps) {
  const [largeText, setLargeText] = useState(false);
  const [emailNotify, setEmailNotify] = useState(true);
  const [desktopNotify, setDesktopNotify] = useState(false);
  const [incognito, setIncognito] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Load preferences from localStorage on mount
  useEffect(() => {
    const savedLargeText = localStorage.getItem("engixus_large_text") === "true";
    const savedEmailNotify = localStorage.getItem("engixus_email_notify") !== "false";
    const savedDesktopNotify = localStorage.getItem("engixus_desktop_notify") === "true";
    const savedIncognito = localStorage.getItem("engixus_incognito") === "true";

    setLargeText(savedLargeText);
    setEmailNotify(savedEmailNotify);
    setDesktopNotify(savedDesktopNotify);
    setIncognito(savedIncognito);
  }, []);

  const handleSave = () => {
    // Save to LocalStorage
    localStorage.setItem("engixus_large_text", String(largeText));
    localStorage.setItem("engixus_email_notify", String(emailNotify));
    localStorage.setItem("engixus_desktop_notify", String(desktopNotify));
    localStorage.setItem("engixus_incognito", String(incognito));
    
    // Trigger accessibility styles on root
    if (largeText) {
      document.documentElement.classList.add("text-lg");
    } else {
      document.documentElement.classList.remove("text-lg");
    }

    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 1200);
  };

  const handleReset = () => {
    if (window.confirm("Bạn có muốn đặt lại toàn bộ cài đặt về mặc định của ENGIXUS?")) {
      onLanguageChange("vi");
      onThemeChange("dark");
      onAccentColorChange("indigo");
      onAnimationsChange(true);
      setLargeText(false);
      setEmailNotify(true);
      setDesktopNotify(false);
      setIncognito(false);
      document.documentElement.classList.remove("text-lg");
      
      localStorage.removeItem("engixus_large_text");
      localStorage.removeItem("engixus_email_notify");
      localStorage.removeItem("engixus_desktop_notify");
      localStorage.removeItem("engixus_incognito");
    }
  };

  const getAccentBgClass = (color: string) => {
    switch (color) {
      case "indigo": return "bg-indigo-500";
      case "purple": return "bg-purple-500";
      case "emerald": return "bg-emerald-500";
      case "rose": return "bg-rose-500";
      case "amber": return "bg-amber-500";
      default: return "bg-indigo-500";
    }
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

  const getAccentGlowClass = (color: string) => {
    switch (color) {
      case "indigo": return "shadow-indigo-500/40";
      case "purple": return "shadow-purple-500/40";
      case "emerald": return "shadow-emerald-500/40";
      case "rose": return "shadow-rose-500/40";
      case "amber": return "shadow-amber-500/40";
      default: return "shadow-indigo-500/40";
    }
  };

  return (
    <>
      {/* Sliding Drawer panel container */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
            {/* Dark glass backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            {/* Apple/Fluent Style Sliding panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-full max-w-sm h-full bg-[#070b19]/95 border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl backdrop-blur-2xl overflow-y-auto scrollbar-none"
            >
              <div>
                {/* Header block */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                  <div className="flex items-center gap-2">
                    <Settings className={`w-5 h-5 ${getAccentTextClass(accentColor)} animate-spin-slow`} />
                    <h3 className="text-base font-bold text-white tracking-tight">Cài Đặt Hệ Thống</h3>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-1.5 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Categories */}
                <div className="space-y-6">
                  
                  {/* Category 1: Appearance */}
                  <div className="space-y-3.5">
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                      <Palette className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Giao diện (Appearance)</span>
                    </h4>

                    {/* Theme selector - Modern Capsule Segmented Control */}
                    <div className="bg-slate-950/50 rounded-2xl p-4 border border-white/5 space-y-4">
                      <div className="space-y-2">
                        <span className="text-[11px] text-gray-400 block font-bold font-sans">Chủ đề (Theme)</span>
                        <div className="relative flex p-1 bg-slate-900/90 rounded-full border border-white/5 w-full h-10">
                          {/* Animated sliding capsule background */}
                          <div className="absolute inset-y-1 left-1 right-1 pointer-events-none">
                            <motion.div
                              className={`h-full rounded-full ${getAccentBgClass(accentColor)} shadow-lg ${getAccentGlowClass(accentColor)}`}
                              animate={{
                                x: theme === "dark" ? "0%" : "100%"
                              }}
                              style={{
                                width: "50%"
                              }}
                              transition={{ type: "spring", stiffness: 350, damping: 28 }}
                            />
                          </div>

                          <button
                            onClick={() => onThemeChange("dark")}
                            className={`relative z-10 flex-1 text-center text-xs font-bold font-sans transition-colors duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
                              theme === "dark" ? "text-white" : "text-gray-400 hover:text-white"
                            }`}
                          >
                            <Moon className="w-3.5 h-3.5" /> DARK
                          </button>
                          <button
                            onClick={() => onThemeChange("light")}
                            className={`relative z-10 flex-1 text-center text-xs font-bold font-sans transition-colors duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
                              theme === "light" ? "text-white" : "text-gray-400 hover:text-white"
                            }`}
                          >
                            <Sun className="w-3.5 h-3.5" /> LIGHT
                          </button>
                        </div>
                      </div>

                      {/* Accent Color selection - Circle color picker */}
                      <div className="pt-3 border-t border-white/5 space-y-2">
                        <span className="text-[11px] text-gray-400 block font-bold font-sans">Màu điểm nhấn (Accent Color)</span>
                        <div className="flex items-center gap-3 pt-1">
                          {(["indigo", "purple", "emerald", "rose", "amber"] as const).map((color) => (
                            <button
                              key={color}
                              onClick={() => onAccentColorChange(color)}
                              className={`relative w-7 h-7 rounded-full border flex items-center justify-center transition-all cursor-pointer hover:scale-110 active:scale-95 ${
                                getAccentBgClass(color)
                              } ${
                                accentColor === color 
                                  ? "border-white ring-2 ring-white/20 scale-115 shadow-lg" 
                                  : "border-transparent opacity-70 hover:opacity-100"
                              }`}
                              title={color.toUpperCase()}
                            >
                              {accentColor === color && (
                                <Check className="w-3.5 h-3.5 text-white drop-shadow" />
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Category 2: Language - Translucent Acrylic dropdown */}
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Ngôn ngữ (Language)</span>
                    </h4>

                    <div className="relative">
                      <select
                        value={language}
                        onChange={(e) => onLanguageChange(e.target.value as any)}
                        className="w-full h-10 pl-3 pr-10 bg-slate-950/70 backdrop-blur-md border border-white/10 rounded-xl text-xs font-sans text-gray-200 hover:text-white hover:border-white/20 focus:border-indigo-500 outline-none appearance-none cursor-pointer transition-all"
                      >
                        <option value="vi" className="bg-slate-900 text-white">Tiếng Việt (Vietnamese)</option>
                        <option value="en" className="bg-slate-900 text-white">English (US)</option>
                        <option value="zh" className="bg-slate-900 text-white">中文 (Chinese)</option>
                        <option value="ko" className="bg-slate-900 text-white">한국어 (Korean)</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Category 3: Accessibility & Animation */}
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Trợ năng & Chuyển động</span>
                    </h4>

                    <div className="bg-slate-950/50 rounded-2xl p-4 border border-white/5 space-y-4 text-xs text-gray-300">
                      {/* Font Size Toggle */}
                      <div className="flex items-center justify-between">
                        <span>Chữ lớn (Large Text)</span>
                        <button
                          onClick={() => setLargeText(!largeText)}
                          className={`w-9 h-5 rounded-full transition-all relative cursor-pointer ${
                            largeText ? getAccentBgClass(accentColor) : "bg-slate-800"
                          }`}
                        >
                          <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-all ${
                            largeText ? "translate-x-4" : "translate-x-0"
                          }`} />
                        </button>
                      </div>

                      {/* Animations Toggle */}
                      <div className="flex items-center justify-between pt-3 border-t border-white/5">
                        <span>Hiệu ứng (Animations)</span>
                        <button
                          onClick={() => onAnimationsChange(!animationsEnabled)}
                          className={`w-9 h-5 rounded-full transition-all relative cursor-pointer ${
                            animationsEnabled ? getAccentBgClass(accentColor) : "bg-slate-800"
                          }`}
                        >
                          <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-all ${
                            animationsEnabled ? "translate-x-4" : "translate-x-0"
                          }`} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Category 4: Notifications & Privacy */}
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Thông báo & Bảo mật</span>
                    </h4>

                    <div className="bg-slate-950/50 rounded-2xl p-4 border border-white/5 space-y-4 text-xs text-gray-300">
                      {/* Email Notifications */}
                      <div className="flex items-center justify-between">
                        <span>Email thông báo học tập</span>
                        <button
                          onClick={() => setEmailNotify(!emailNotify)}
                          className={`w-9 h-5 rounded-full transition-all relative cursor-pointer ${
                            emailNotify ? getAccentBgClass(accentColor) : "bg-slate-800"
                          }`}
                        >
                          <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-all ${
                            emailNotify ? "translate-x-4" : "translate-x-0"
                          }`} />
                        </button>
                      </div>

                      {/* Incognito Search */}
                      <div className="flex items-center justify-between pt-3 border-t border-white/5">
                        <span>Bảo mật lịch sử tìm kiếm</span>
                        <button
                          onClick={() => setIncognito(!incognito)}
                          className={`w-9 h-5 rounded-full transition-all relative cursor-pointer ${
                            incognito ? getAccentBgClass(accentColor) : "bg-slate-800"
                          }`}
                        >
                          <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-all ${
                            incognito ? "translate-x-4" : "translate-x-0"
                          }`} />
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Save & Reset buttons */}
              <div className="pt-6 border-t border-white/10 flex flex-col gap-2 mt-6">
                <button
                  onClick={handleSave}
                  className={`w-full py-2.5 text-xs font-mono font-bold text-white rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer ${
                    isSaved ? "bg-emerald-500" : `${getAccentBgClass(accentColor)} hover:opacity-90`
                  }`}
                >
                  {isSaved ? (
                    <>
                      <Check className="w-4 h-4" /> ĐÃ LƯU THÀNH CÔNG
                    </>
                  ) : (
                    <>
                      <HardDrive className="w-4 h-4" /> LƯU THIẾT LẬP
                    </>
                  )}
                </button>
                <button
                  onClick={handleReset}
                  className="w-full py-2.5 bg-slate-950 hover:bg-slate-900 border border-white/5 hover:border-white/10 text-[10px] font-mono text-gray-400 hover:text-white rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Khôi phục mặc định
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
