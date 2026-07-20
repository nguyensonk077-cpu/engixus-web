import React, { useState } from "react";
import { X, Mail, Lock, User, Sparkles, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: "login" | "register";
  onLoginSuccess: (user: { name: string; email: string; avatar?: string }) => void;
}

export default function LoginModal({ isOpen, onClose, defaultTab = "login", onLoginSuccess }: LoginModalProps) {
  const [activeTab, setActiveTab] = useState<"login" | "register">(defaultTab);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSocialLogin = (provider: "Google" | "GitHub" | "Microsoft" | "Apple") => {
    setIsLoading(true);
    setLoadingText(`Đang kết nối qua ${provider}...`);
    
    setTimeout(() => {
      setLoadingText(`Đang đồng bộ hồ sơ học tập từ ${provider}...`);
      setTimeout(() => {
        const dummyName = provider === "GitHub" ? "Minh Sơn (GitHub Dev)" : `Học viên ${provider}`;
        const dummyEmail = `${provider.toLowerCase()}@engixus.edu.vn`;
        
        localStorage.setItem("student_name", dummyName);
        localStorage.setItem("student_email", dummyEmail);
        localStorage.setItem("student_phone", "0376666095");
        localStorage.setItem("student_logged_in", "true");
        localStorage.setItem("auth_provider", provider.toLowerCase());

        window.dispatchEvent(new Event("student_name_changed"));
        
        setIsLoading(false);
        setShowSuccess(true);
        
        setTimeout(() => {
          onLoginSuccess({
            name: dummyName,
            email: dummyEmail,
            avatar: provider.charAt(0)
          });
          setShowSuccess(false);
          onClose();
        }, 1200);

      }, 1200);
    }, 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "register" && !fullName.trim()) {
      alert("Vui lòng nhập họ và tên của bạn! 🌸");
      return;
    }
    
    setIsLoading(true);
    setLoadingText(activeTab === "login" ? "Đang xác thực tài khoản..." : "Đang khởi tạo hồ sơ học tập...");
    
    setTimeout(() => {
      const resolvedName = activeTab === "register" ? fullName : (email.split("@")[0] || "Học viên ENGIXUS");
      const resolvedEmail = email || "student@engixus.edu.vn";
      const resolvedPhone = phone || "0376666095";

      localStorage.setItem("student_name", resolvedName);
      localStorage.setItem("student_email", resolvedEmail);
      localStorage.setItem("student_phone", resolvedPhone);
      localStorage.setItem("student_logged_in", "true");
      localStorage.setItem("auth_provider", "email");
      
      window.dispatchEvent(new Event("student_name_changed"));
      
      setIsLoading(false);
      setShowSuccess(true);
      
      setTimeout(() => {
        onLoginSuccess({
          name: resolvedName,
          email: resolvedEmail
        });
        setShowSuccess(false);
        onClose();
      }, 1200);
    }, 1200);
  };

  const handleForgotPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    alert("Hệ thống đã gửi link đặt lại mật khẩu về địa chỉ email của bạn. Vui lòng kiểm tra hộp thư đến (hoặc Spam).");
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        />

        {/* Modal content body */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0c0d1e]/95 p-6 sm:p-8 shadow-2xl z-10 backdrop-blur-xl"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {showSuccess ? (
            <div className="text-center flex flex-col items-center justify-center min-h-[360px]">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 animate-bounce" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Xác Thực Thành Công!</h3>
              <p className="text-xs text-gray-400">
                Chào mừng bạn đến với Cổng học tập công nghệ bán dẫn <strong className="text-indigo-400">ENGIXUS</strong>.
              </p>
            </div>
          ) : isLoading ? (
            <div className="text-center flex flex-col items-center justify-center min-h-[360px] space-y-4">
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 rounded-full border-4 border-indigo-500/20" />
                <div className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin" />
              </div>
              <p className="text-xs font-mono text-gray-300">{loadingText}</p>
            </div>
          ) : (
            <div>
              {/* Header */}
              <div className="mb-6 text-center">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-mono text-indigo-300 font-bold uppercase tracking-wider mb-2.5">
                  <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
                  <span>ENGIXUS PORTAL</span>
                </div>
                <h3 className="text-xl font-black text-white">
                  {activeTab === "login" ? "Đăng Nhập Thành Viên" : "Tạo Tài Khoản Mới"}
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Khởi tạo tương lai thiết kế vi mạch chuyên sâu cùng chuyên gia
                </p>
              </div>

              {/* Login/Register Tab Toggle */}
              <div className="grid grid-cols-2 p-1 bg-slate-950/80 rounded-xl border border-white/5 mb-5 font-mono text-[10px] font-bold">
                <button
                  type="button"
                  onClick={() => setActiveTab("login")}
                  className={`py-2 rounded-lg transition-all cursor-pointer ${
                    activeTab === "login"
                      ? "bg-indigo-500 text-white shadow-md"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  ĐĂNG NHẬP
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("register")}
                  className={`py-2 rounded-lg transition-all cursor-pointer ${
                    activeTab === "register"
                      ? "bg-indigo-500 text-white shadow-md"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  ĐĂNG KÝ MỚI
                </button>
              </div>

              {/* Form Input fields */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {activeTab === "register" && (
                  <div>
                    <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5 font-bold">Họ và tên của bạn</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="e.g. NGUYỄN MINH SƠN"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-slate-950 text-xs text-white border border-white/10 rounded-xl focus:border-indigo-500 outline-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5 font-bold">Địa chỉ E-mail</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="e.g. name@domain.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-slate-950 text-xs text-white border border-white/10 rounded-xl focus:border-indigo-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5 font-bold">Mật khẩu bảo mật</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      placeholder="••••••••"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-slate-950 text-xs text-white border border-white/10 rounded-xl focus:border-indigo-500 outline-none"
                    />
                  </div>
                </div>

                {/* Remember Me & Forgot Password link */}
                <div className="flex items-center justify-between text-xs py-1">
                  <label className="flex items-center gap-1.5 text-gray-400 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-white/10 bg-slate-950 text-indigo-500 focus:ring-0 cursor-pointer"
                    />
                    <span>Ghi nhớ tài khoản</span>
                  </label>
                  <a
                    href="#"
                    onClick={handleForgotPassword}
                    className="text-indigo-400 hover:text-indigo-300 font-bold transition-all"
                  >
                    Quên mật khẩu?
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-600 text-xs font-bold font-mono text-white rounded-xl transition-all shadow-lg hover:shadow-indigo-500/20 cursor-pointer"
                >
                  {activeTab === "login" ? "XÁC NHẬN ĐĂNG NHẬP" : "XÁC NHẬN ĐĂNG KÝ"}
                </button>
              </form>

              {/* Separator */}
              <div className="relative flex py-4 items-center">
                <div className="flex-grow border-t border-white/5"></div>
                <span className="flex-shrink mx-3 text-[9px] font-mono text-gray-500 uppercase font-bold">Đăng nhập liên kết</span>
                <div className="flex-grow border-t border-white/5"></div>
              </div>

              {/* Comprehensive Social Logins (Google, GitHub, Microsoft, Apple) */}
              <div className="grid grid-cols-2 gap-2.5">
                {/* Google */}
                <button
                  type="button"
                  onClick={() => handleSocialLogin("Google")}
                  className="py-2 px-3 bg-white hover:bg-gray-100 text-slate-900 rounded-xl font-bold text-[10px] transition-all flex items-center justify-center gap-2 shadow cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                    <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.3 1 3.4 3.7 1.6 7.7l3.9 3C6.4 7.6 9 5 12 5z"/>
                    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"/>
                    <path fill="#FBBC05" d="M5.5 14.7c-.2-.7-.4-1.5-.4-2.7s.2-2 .4-2.7L1.6 6.3C.6 8.3 0 10.6 0 13s.6 4.7 1.6 6.7l3.9-3z"/>
                    <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.6-2.6-6.5-5.7l-3.9 3C3.4 19.3 7.3 23 12 23z"/>
                  </svg>
                  <span>Google</span>
                </button>

                {/* GitHub */}
                <button
                  type="button"
                  onClick={() => handleSocialLogin("GitHub")}
                  className="py-2 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-[10px] border border-white/10 transition-all flex items-center justify-center gap-2 shadow cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                  <span>GitHub</span>
                </button>

                {/* Microsoft */}
                <button
                  type="button"
                  onClick={() => handleSocialLogin("Microsoft")}
                  className="py-2 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-[10px] border border-white/10 transition-all flex items-center justify-center gap-2 shadow cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 23 23">
                    <rect x="0" y="0" width="10.5" height="10.5" fill="#f25022"/>
                    <rect x="11.5" y="0" width="10.5" height="10.5" fill="#7fba00"/>
                    <rect x="0" y="11.5" width="10.5" height="10.5" fill="#00a4ef"/>
                    <rect x="11.5" y="11.5" width="10.5" height="10.5" fill="#ffb900"/>
                  </svg>
                  <span>Microsoft</span>
                </button>

                {/* Apple */}
                <button
                  type="button"
                  onClick={() => handleSocialLogin("Apple")}
                  className="py-2 px-3 bg-slate-950 hover:bg-slate-900 text-white rounded-xl font-bold text-[10px] border border-white/15 transition-all flex items-center justify-center gap-2 shadow cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 170 170">
                    <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.34.13-9.13-1.92-14.37-6.15-3.57-2.85-7.53-7.79-11.9-14.81-6-9.75-10.77-21.44-14.33-35.07-3.56-13.63-5.34-26.29-5.34-37.99 0-14.97 3.39-26.93 10.15-35.87 6.77-8.94 15.19-13.48 25.3-13.61 5.02 0 10.19 1.5 15.5 4.5s9.47 4.5 12.49 4.5c3.35 0 7.37-1.35 12.06-4.05 4.7-2.7 9.4-4.08 14.12-4.14 13.53-.25 24.3 4.58 32.32 14.51-11.17 6.8-16.66 16.12-16.48 27.97.19 9.38 3.56 17.22 10.1 23.51 6.53 6.3 14.37 9.68 23.51 10.16 2.05 5.25.12 11.54-5.77 24.11zm-21.75-92.48c.06-8.24-2.85-15.66-8.74-21.25-5.89-5.59-13.1-8.52-21.62-8.79.13 8.36 3.1 15.66 8.92 21.32 5.82 5.66 13.11 8.65 21.44 8.72z" />
                  </svg>
                  <span>Apple Sign In</span>
                </button>
              </div>

            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
