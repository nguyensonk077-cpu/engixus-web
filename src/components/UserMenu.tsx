import React, { useState, useRef, useEffect } from "react";
import { User, BookOpen, CreditCard, Award, Settings, LogOut, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface UserMenuProps {
  currentUser: { name: string; email: string; avatar?: string } | null;
  onLogout: () => void;
  onNavigate: (page: string, id?: string) => void;
  onOpenSettings: () => void;
}

export default function UserMenu({ currentUser, onLogout, onNavigate, onOpenSettings }: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!currentUser) return null;

  const handleItemClick = (page: string, id?: string) => {
    setIsOpen(false);
    onNavigate(page, id);
  };

  const getAvatarLetter = () => {
    if (currentUser.avatar) return currentUser.avatar;
    return currentUser.name.charAt(0).toUpperCase();
  };

  return (
    <div className="relative" ref={containerRef}>
      {/* Trigger Button with subtle hover scale */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1 bg-white/5 border border-white/5 hover:border-indigo-500/30 hover:bg-white/10 rounded-full transition-all cursor-pointer shadow-sm hover:scale-105 active:scale-95"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white flex items-center justify-center text-xs font-black shadow-inner">
          {getAvatarLetter()}
        </div>
        <span className="text-xs font-bold text-gray-200 hidden md:inline max-w-[80px] truncate pr-1">
          {currentUser.name}
        </span>
        <ChevronDown className={`w-3.5 h-3.5 text-gray-400 mr-1.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {/* Glassmorphic Dropdown List */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2.5 w-56 rounded-2xl border border-white/10 bg-[#0c0d1e]/95 shadow-2xl p-2 z-50 text-left space-y-0.5 backdrop-blur-xl"
          >
            {/* User Details Box */}
            <div className="px-3.5 py-2.5 border-b border-white/5 text-xs">
              <p className="font-bold text-white truncate">{currentUser.name}</p>
              <p className="text-[10px] text-gray-400 truncate mt-0.5">{currentUser.email}</p>
            </div>

            {/* Menu Items */}
            <button
              onClick={() => handleItemClick("student")}
              className="w-full text-left px-3.5 py-2 text-xs text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors flex items-center gap-2.5 cursor-pointer"
            >
              <User className="w-4 h-4 text-indigo-400" />
              <span>Học viên (LMS)</span>
            </button>

            <button
              onClick={() => handleItemClick("student")}
              className="w-full text-left px-3.5 py-2 text-xs text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors flex items-center gap-2.5 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span>Khóa học của tôi</span>
            </button>

            <button
              onClick={() => handleItemClick("home", "payment-gateway")}
              className="w-full text-left px-3.5 py-2 text-xs text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors flex items-center gap-2.5 cursor-pointer"
            >
              <CreditCard className="w-4 h-4 text-purple-400" />
              <span>Thanh toán</span>
            </button>

            <button
              onClick={() => handleItemClick("student")}
              className="w-full text-left px-3.5 py-2 text-xs text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors flex items-center gap-2.5 cursor-pointer"
            >
              <Award className="w-4 h-4 text-amber-400" />
              <span>Chứng chỉ số</span>
            </button>

            {/* Open Settings panel */}
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenSettings();
              }}
              className="w-full text-left px-3.5 py-2 text-xs text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors flex items-center gap-2.5 cursor-pointer"
            >
              <Settings className="w-4 h-4 text-indigo-400" />
              <span>Cài đặt hệ thống</span>
            </button>

            {/* Logout button */}
            <div className="pt-1.5 border-t border-white/5">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onLogout();
                }}
                className="w-full text-left px-3.5 py-2 text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-500/5 rounded-xl transition-colors flex items-center gap-2.5 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Đăng xuất tài khoản</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
