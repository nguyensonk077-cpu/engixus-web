import React, { useState, useEffect } from "react";
import { 
  X, Mail, Lock, User, Sparkles, CheckCircle2, 
  ArrowLeft, Shield, Globe, Phone, AlertTriangle, 
  Check, Info, RefreshCw, Eye, EyeOff 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: "login" | "register";
  onLoginSuccess: (user: { 
    name: string; 
    email: string; 
    avatar?: string;
    role: "Guest" | "Pending Verification" | "Verified Student" | "Instructor" | "Administrator";
    provider: "email" | "google" | "github" | "microsoft" | "apple";
    joinedDate: string;
    phone?: string;
    country?: string;
  }) => void;
}

interface UserAccount {
  fullName: string;
  email: string;
  passwordHash: string;
  country: string;
  phone?: string;
  role: "Guest" | "Pending Verification" | "Verified Student" | "Instructor" | "Administrator";
  provider: "email" | "google" | "github" | "microsoft" | "apple";
  joinedDate: string;
  learningProgress: number;
  certificates: string[];
}

const DEFAULT_USERS: UserAccount[] = [
  {
    fullName: "Học viên ENGIXUS",
    email: "student@engixus.edu.vn",
    passwordHash: "Password123!",
    country: "Vietnam",
    phone: "0376666095",
    role: "Verified Student",
    provider: "email",
    joinedDate: "15/01/2026",
    learningProgress: 85,
    certificates: ["Linux for IC Engineers Masterclass"]
  },
  {
    fullName: "Dr. Nguyen Minh Son",
    email: "instructor@engixus.edu.vn",
    passwordHash: "Password123!",
    country: "Vietnam",
    phone: "0388888888",
    role: "Instructor",
    provider: "email",
    joinedDate: "01/12/2025",
    learningProgress: 100,
    certificates: ["Verilog HDL & RTL coding logic", "UVM System Verification Masterclass"]
  },
  {
    fullName: "Administrator",
    email: "admin@engixus.edu.vn",
    passwordHash: "Password123!",
    country: "Vietnam",
    phone: "0399999999",
    role: "Administrator",
    provider: "email",
    joinedDate: "10/10/2025",
    learningProgress: 100,
    certificates: ["System Architecture Control Certificate"]
  }
];

export default function LoginModal({ isOpen, onClose, defaultTab = "login", onLoginSuccess }: LoginModalProps) {
  const [activeTab, setActiveTab] = useState<"login" | "register" | "verification" | "forgot" | "reset" | "google-oauth" | "github-oauth">(defaultTab);
  
  // Registration States
  const [regFullName, setRegFullName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [regCountry, setRegCountry] = useState("Vietnam");
  const [regPhone, setRegPhone] = useState("");
  const [regRole, setRegRole] = useState<"Verified Student" | "Instructor" | "Administrator">("Verified Student");
  const [regAcceptTerms, setRegAcceptTerms] = useState(false);
  const [showPasswordReg, setShowPasswordReg] = useState(false);
  
  // Login States
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPasswordLogin, setShowPasswordLogin] = useState(false);
  
  // Forgot/Reset States
  const [forgotEmail, setForgotEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [resetNewPassword, setResetNewPassword] = useState("");
  const [resetConfirmPassword, setResetConfirmPassword] = useState("");
  
  // Verification States
  const [verificationEmail, setVerificationEmail] = useState("");
  const [enteredPin, setEnteredPin] = useState("");
  const [verificationError, setVerificationError] = useState("");
  
  // UI UX States
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Seed default accounts in localStorage if missing
  useEffect(() => {
    const existing = localStorage.getItem("engixus_users");
    if (!existing) {
      localStorage.setItem("engixus_users", JSON.stringify(DEFAULT_USERS));
    }
  }, []);

  // Sync default tab if it changes when modal opens
  useEffect(() => {
    if (isOpen) {
      setActiveTab(defaultTab);
      setErrorMessage("");
      setSuccessMessage("");
      setEnteredPin("");
    }
  }, [isOpen, defaultTab]);

  if (!isOpen) return null;

  // Password Strength Assessor
  const evaluatePassword = (pass: string) => {
    const checks = {
      length: pass.length >= 8,
      upper: /[A-Z]/.test(pass),
      lower: /[a-z]/.test(pass),
      number: /[0-9]/.test(pass),
      special: /[^A-Za-z0-9]/.test(pass)
    };
    const score = Object.values(checks).filter(Boolean).length;
    return { checks, score };
  };

  const regPassEval = evaluatePassword(regPassword);

  // Authentication Handlers
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setIsLoading(true);
    setLoadingText("Đang xác thực thông tin tài khoản...");

    setTimeout(() => {
      const users: UserAccount[] = JSON.parse(localStorage.getItem("engixus_users") || "[]");
      const user = users.find(u => u.email.toLowerCase() === loginEmail.trim().toLowerCase());

      if (!user) {
        setIsLoading(false);
        setErrorMessage("Địa chỉ Email chưa được đăng ký trong hệ thống. Vui lòng thử lại!");
        return;
      }

      if (user.passwordHash !== loginPassword) {
        setIsLoading(false);
        setErrorMessage("Mật khẩu bảo mật không chính xác. Vui lòng kiểm tra lại!");
        return;
      }

      if (user.role === "Pending Verification") {
        setIsLoading(false);
        setVerificationEmail(user.email);
        setActiveTab("verification");
        setErrorMessage("Tài khoản của bạn chưa được xác minh. Vui lòng hoàn tất xác thực email!");
        return;
      }

      // Session Storage or Local Storage depending on "Remember Me"
      if (rememberMe) {
        localStorage.setItem("student_logged_in", "true");
        localStorage.setItem("student_name", user.fullName);
        localStorage.setItem("student_email", user.email);
        localStorage.setItem("student_phone", user.phone || "");
        localStorage.setItem("auth_provider", "email");
      } else {
        sessionStorage.setItem("student_logged_in", "true");
        sessionStorage.setItem("student_name", user.fullName);
        sessionStorage.setItem("student_email", user.email);
        sessionStorage.setItem("student_phone", user.phone || "");
        sessionStorage.setItem("auth_provider", "email");
        
        // Also put a transient flag in localStorage so components can hook into state, but clear on reload
        localStorage.setItem("student_logged_in", "true");
        localStorage.setItem("student_name", user.fullName);
        localStorage.setItem("student_email", user.email);
        localStorage.setItem("student_phone", user.phone || "");
        localStorage.setItem("auth_provider", "email");
      }

      window.dispatchEvent(new Event("student_name_changed"));
      setIsLoading(false);
      setSuccessMessage("Đăng nhập hệ thống thành công!");

      setTimeout(() => {
        onLoginSuccess({
          name: user.fullName,
          email: user.email,
          role: user.role,
          provider: user.provider,
          joinedDate: user.joinedDate,
          phone: user.phone,
          country: user.country
        });
        setSuccessMessage("");
        onClose();
      }, 1000);

    }, 1200);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (regPassword !== regConfirmPassword) {
      setErrorMessage("Xác nhận mật khẩu không trùng khớp!");
      return;
    }

    if (regPassEval.score < 5) {
      setErrorMessage("Mật khẩu chưa đạt yêu cầu bảo mật tối thiểu!");
      return;
    }

    if (!regAcceptTerms) {
      setErrorMessage("Vui lòng chấp nhận Điều khoản và Quy định của học viện!");
      return;
    }

    setIsLoading(true);
    setLoadingText("Đang khởi tạo tài khoản thành viên mới...");

    setTimeout(() => {
      const users: UserAccount[] = JSON.parse(localStorage.getItem("engixus_users") || "[]");
      const exists = users.some(u => u.email.toLowerCase() === regEmail.trim().toLowerCase());

      if (exists) {
        setIsLoading(false);
        setErrorMessage("Địa chỉ Email này đã tồn tại trên hệ thống!");
        return;
      }

      // Create new user account with "Pending Verification" status
      const newUser: UserAccount = {
        fullName: regFullName,
        email: regEmail.trim(),
        passwordHash: regPassword,
        country: regCountry,
        phone: regPhone || undefined,
        role: "Pending Verification", // Verification required!
        provider: "email",
        joinedDate: new Date().toLocaleDateString("vi-VN"),
        learningProgress: 0,
        certificates: []
      };

      // Store in users db, but user will have to enter unverified pin to login
      users.push(newUser);
      localStorage.setItem("engixus_users", JSON.stringify(users));
      
      // Store intended role as metadata to unlock after verification
      localStorage.setItem(`intended_role_${newUser.email}`, regRole);

      setIsLoading(false);
      setVerificationEmail(regEmail);
      setActiveTab("verification");
      setSuccessMessage("Mã xác thực email đã được gửi đi thành công!");
    }, 1500);
  };

  const handleVerifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    setVerificationError("");
    setIsLoading(true);
    setLoadingText("Đang kiểm tra mã xác nhận...");

    setTimeout(() => {
      // Mock code 123456 or 888888 for testing convenience
      if (enteredPin !== "123456" && enteredPin !== "888888") {
        setIsLoading(false);
        setVerificationError("Mã xác minh không trùng khớp hoặc đã hết hạn (Thử lại với: 123456)");
        return;
      }

      const users: UserAccount[] = JSON.parse(localStorage.getItem("engixus_users") || "[]");
      const userIndex = users.findIndex(u => u.email.toLowerCase() === verificationEmail.toLowerCase());

      if (userIndex !== -1) {
        const intendedRole = localStorage.getItem(`intended_role_${verificationEmail}`) || "Verified Student";
        users[userIndex].role = intendedRole as any;
        localStorage.setItem("engixus_users", JSON.stringify(users));
        localStorage.removeItem(`intended_role_${verificationEmail}`);
      }

      setIsLoading(false);
      setSuccessMessage("Tài khoản của bạn đã được xác minh thành công! Vui lòng đăng nhập.");
      
      // Reset form states and swap back to login
      setTimeout(() => {
        setSuccessMessage("");
        setActiveTab("login");
        setLoginEmail(verificationEmail);
        setLoginPassword("");
      }, 1800);
    }, 1200);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setIsLoading(true);
    setLoadingText("Đang truy xuất thông tin liên kết tài khoản...");

    setTimeout(() => {
      const users: UserAccount[] = JSON.parse(localStorage.getItem("engixus_users") || "[]");
      const exists = users.some(u => u.email.toLowerCase() === forgotEmail.trim().toLowerCase());

      if (!exists) {
        setIsLoading(false);
        setErrorMessage("Địa chỉ Email chưa được liên kết với bất kỳ tài khoản nào!");
        return;
      }

      setIsLoading(false);
      setActiveTab("reset");
      setSuccessMessage(`Đã gửi đường dẫn khôi phục mật khẩu tới ${forgotEmail}!`);
    }, 1200);
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (resetNewPassword !== resetConfirmPassword) {
      setErrorMessage("Mật khẩu mới không khớp!");
      return;
    }

    if (evaluatePassword(resetNewPassword).score < 5) {
      setErrorMessage("Mật khẩu mới chưa đủ độ phức tạp an toàn!");
      return;
    }

    setIsLoading(true);
    setLoadingText("Đang cập nhật mật khẩu bảo mật mới...");

    setTimeout(() => {
      const users: UserAccount[] = JSON.parse(localStorage.getItem("engixus_users") || "[]");
      const userIndex = users.findIndex(u => u.email.toLowerCase() === forgotEmail.toLowerCase());

      if (userIndex !== -1) {
        users[userIndex].passwordHash = resetNewPassword;
        localStorage.setItem("engixus_users", JSON.stringify(users));
      }

      setIsLoading(false);
      setSuccessMessage("Đã đặt lại mật khẩu thành công! Vui lòng sử dụng mật khẩu mới để đăng nhập.");

      setTimeout(() => {
        setSuccessMessage("");
        setActiveTab("login");
        setLoginEmail(forgotEmail);
        setLoginPassword("");
      }, 1800);
    }, 1500);
  };

  // Modern Styled Google Login Flow
  const triggerGoogleLogin = () => {
    setActiveTab("google-oauth");
    setErrorMessage("");
  };

  const completeGoogleOAuth = (emailSelected: string, nameSelected: string) => {
    setIsLoading(true);
    setLoadingText("Đang xác thực thông tin tài khoản Google...");
    
    setTimeout(() => {
      const users: UserAccount[] = JSON.parse(localStorage.getItem("engixus_users") || "[]");
      let user = users.find(u => u.email.toLowerCase() === emailSelected.toLowerCase());
      
      if (!user) {
        // Automatically create a Verified Google profile in local DB
        user = {
          fullName: nameSelected,
          email: emailSelected,
          passwordHash: "OAuth-Google-Secured",
          country: "Vietnam",
          role: "Verified Student",
          provider: "google",
          joinedDate: new Date().toLocaleDateString("vi-VN"),
          learningProgress: 0,
          certificates: []
        };
        users.push(user);
        localStorage.setItem("engixus_users", JSON.stringify(users));
      }

      localStorage.setItem("student_logged_in", "true");
      localStorage.setItem("student_name", user.fullName);
      localStorage.setItem("student_email", user.email);
      localStorage.setItem("student_phone", user.phone || "");
      localStorage.setItem("auth_provider", "google");
      
      window.dispatchEvent(new Event("student_name_changed"));
      setIsLoading(false);
      setSuccessMessage(`Chào mừng trở lại, ${user.fullName}!`);

      setTimeout(() => {
        onLoginSuccess({
          name: user!.fullName,
          email: user!.email,
          role: user!.role,
          provider: "google",
          joinedDate: user!.joinedDate,
          phone: user!.phone,
          country: user!.country
        });
        setSuccessMessage("");
        onClose();
      }, 1000);
    }, 1200);
  };

  // Modern Styled GitHub Login Flow
  const triggerGithubLogin = () => {
    setActiveTab("github-oauth");
    setErrorMessage("");
  };

  const completeGithubOAuth = () => {
    setIsLoading(true);
    setLoadingText("Đang ủy quyền dịch vụ ứng dụng qua GitHub...");

    setTimeout(() => {
      const gEmail = "github-dev@engixus.edu.vn";
      const gName = "Minh Sơn (GitHub Dev)";
      
      const users: UserAccount[] = JSON.parse(localStorage.getItem("engixus_users") || "[]");
      let user = users.find(u => u.email.toLowerCase() === gEmail.toLowerCase());
      
      if (!user) {
        user = {
          fullName: gName,
          email: gEmail,
          passwordHash: "OAuth-GitHub-Secured",
          country: "Vietnam",
          role: "Verified Student",
          provider: "github",
          joinedDate: new Date().toLocaleDateString("vi-VN"),
          learningProgress: 15,
          certificates: []
        };
        users.push(user);
        localStorage.setItem("engixus_users", JSON.stringify(users));
      }

      localStorage.setItem("student_logged_in", "true");
      localStorage.setItem("student_name", user.fullName);
      localStorage.setItem("student_email", user.email);
      localStorage.setItem("student_phone", user.phone || "");
      localStorage.setItem("auth_provider", "github");

      window.dispatchEvent(new Event("student_name_changed"));
      setIsLoading(false);
      setSuccessMessage(`Chào mừng nhà phát triển, ${user.fullName}!`);

      setTimeout(() => {
        onLoginSuccess({
          name: user!.fullName,
          email: user!.email,
          role: user!.role,
          provider: "github",
          joinedDate: user!.joinedDate,
          phone: user!.phone,
          country: user!.country
        });
        setSuccessMessage("");
        onClose();
      }, 1000);
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop glass blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/85 backdrop-blur-md"
        />

        {/* Modal Main Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#070913]/95 p-6 sm:p-8 shadow-2xl z-10 backdrop-blur-2xl"
        >
          {/* Close indicator */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Success Status Banner */}
          <AnimatePresence>
            {successMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2 font-medium"
              >
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>{successMessage}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error Status Banner */}
          <AnimatePresence>
            {errorMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2 font-medium"
              >
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {isLoading ? (
            /* Premium Loading State */
            <div className="text-center flex flex-col items-center justify-center min-h-[380px] space-y-5 py-6">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-4 border-indigo-500/10" />
                <div className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin" />
              </div>
              <div className="space-y-1.5">
                <h4 className="text-sm font-bold text-white">Vui lòng chờ giây lát</h4>
                <p className="text-xs font-mono text-gray-400">{loadingText}</p>
              </div>
            </div>
          ) : activeTab === "google-oauth" ? (
            /* Modern Google Accounts Selector screen */
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }} 
              animate={{ opacity: 1, scale: 1 }} 
              className="py-2"
            >
              <div className="flex flex-col items-center mb-6">
                <svg className="w-10 h-10 mb-3" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <h3 className="text-lg font-bold text-white font-sans">Đăng nhập bằng Google</h3>
                <p className="text-xs text-gray-400 mt-1">để tiếp tục đến <span className="text-indigo-400 font-bold">engixus.edu.vn</span></p>
              </div>

              <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 font-bold block mb-2">Chọn tài khoản của bạn</span>
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                <button
                  type="button"
                  onClick={() => completeGoogleOAuth("van.a.nguyen@gmail.com", "Nguyen Van A")}
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/5 hover:border-indigo-500/30 hover:bg-white/10 transition-all text-left flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 font-bold flex items-center justify-center text-xs">
                      A
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">Nguyen Van A</p>
                      <p className="text-[10px] text-gray-400">van.a.nguyen@gmail.com</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono bg-indigo-500/10 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/20">Cá nhân</span>
                </button>

                <button
                  type="button"
                  onClick={() => completeGoogleOAuth("thi.b.tran@gmail.com", "Tran Thi B")}
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/5 hover:border-indigo-500/30 hover:bg-white/10 transition-all text-left flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center text-xs">
                      B
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">Tran Thi B</p>
                      <p className="text-[10px] text-gray-400">thi.b.tran@gmail.com</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/20">Đối tác</span>
                </button>
              </div>

              <div className="border-t border-white/5 my-4 pt-4 flex justify-between items-center text-xs">
                <button 
                  type="button"
                  onClick={() => {
                    const customEmail = prompt("Nhập Email Google của bạn:");
                    if (customEmail) {
                      const name = customEmail.split("@")[0] || "Khách Google";
                      completeGoogleOAuth(customEmail, name);
                    }
                  }}
                  className="text-indigo-400 hover:text-white transition-all font-bold"
                >
                  Sử dụng tài khoản khác
                </button>
                <button 
                  type="button"
                  onClick={() => setActiveTab("login")}
                  className="text-gray-400 hover:text-white flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Quay lại
                </button>
              </div>
            </motion.div>
          ) : activeTab === "github-oauth" ? (
            /* Modern GitHub Application Consent screen */
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }} 
              animate={{ opacity: 1, scale: 1 }} 
              className="py-2 text-center"
            >
              <div className="flex items-center justify-center gap-4 mb-5">
                <svg className="w-12 h-12 text-white fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping" />
                <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs font-mono">
                  EGX
                </div>
              </div>

              <h3 className="text-lg font-bold text-white font-sans">Authorize Engixus Academy</h3>
              <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto leading-relaxed">
                Ứng dụng đào tạo bán dẫn đang yêu cầu quyền truy cập vào thông tin công khai và địa chỉ email của bạn từ GitHub.
              </p>

              <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5 text-left text-xs text-gray-300 max-w-sm mx-auto space-y-2.5 my-5 font-sans">
                <p className="font-bold text-white pb-1 border-b border-white/5">Quyền hạn ứng dụng:</p>
                <div className="flex items-start gap-2 text-gray-400">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>Đọc thông tin hồ sơ công khai (Ảnh đại diện, Họ tên)</span>
                </div>
                <div className="flex items-start gap-2 text-gray-400">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>Xác thực địa chỉ Email học viên chính thức</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 max-w-sm mx-auto">
                <button
                  type="button"
                  onClick={completeGithubOAuth}
                  className="flex-1 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold font-mono text-xs rounded-xl shadow-lg cursor-pointer transition-all"
                >
                  AUTHORIZE ENGIXUS
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("login")}
                  className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  HỦY BỎ
                </button>
              </div>
            </motion.div>
          ) : activeTab === "verification" ? (
            /* Premium Email Verification Screen */
            <motion.div 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }}
              className="py-2"
            >
              <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-white">Xác Minh Địa Chỉ Email</h3>
                <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">
                  Mã xác thực đã được gửi tới hòm thư điện tử <strong className="text-white font-semibold">{verificationEmail}</strong>.
                </p>
              </div>

              {verificationError && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl mb-4 font-mono">
                  {verificationError}
                </div>
              )}

              <form onSubmit={handleVerifyPin} className="space-y-4 max-w-xs mx-auto">
                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5 font-bold text-center">
                    Nhập mã bảo mật 6 số (Thử với: 123456)
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="e.g. 123456"
                    value={enteredPin}
                    onChange={(e) => setEnteredPin(e.target.value.replace(/[^0-9]/g, ""))}
                    className="w-full text-center tracking-[12px] py-3 bg-slate-950 text-base font-mono font-bold text-white border border-white/10 rounded-xl focus:border-indigo-500 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-600 text-xs font-mono font-bold text-white rounded-xl shadow-lg transition-all cursor-pointer"
                >
                  XÁC NHẬN MÃ PIN
                </button>
              </form>

              <div className="border-t border-white/5 mt-6 pt-4 flex flex-col sm:flex-row justify-between items-center text-xs gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setEnteredPin("123456");
                    setVerificationError("");
                  }}
                  className="text-indigo-400 hover:text-white transition-all font-mono text-[10px]"
                >
                  💡 Điền nhanh mã kiểm thử (123456)
                </button>
                <button 
                  type="button"
                  onClick={() => {
                    setEnteredPin("");
                    setVerificationError("");
                    setSuccessMessage("Mã kích hoạt mới đã được gửi đi thành công!");
                  }}
                  className="text-gray-400 hover:text-white flex items-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Gửi lại mã PIN
                </button>
              </div>
            </motion.div>
          ) : activeTab === "forgot" ? (
            /* Forgot Password Email request screen */
            <motion.div 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }}
              className="py-2"
            >
              <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-white">Khôi Phục Mật Khẩu</h3>
                <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">
                  Nhập địa chỉ Email đăng ký tài khoản của bạn để nhận mã khôi phục bảo mật.
                </p>
              </div>

              <form onSubmit={handleForgotPassword} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5 font-bold">Địa chỉ E-mail của bạn</label>
                  <div className="relative">
                    <Mail className="w-4.5 h-4.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="e.g. your_email@domain.com"
                      required
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 bg-slate-950 text-xs text-white border border-white/10 rounded-xl focus:border-indigo-500 outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-600 text-xs font-mono font-bold text-white rounded-xl shadow-lg transition-all cursor-pointer"
                >
                  GỬI MÃ KHÔI PHỤC MẬT KHẨU
                </button>
              </form>

              <div className="border-t border-white/5 mt-6 pt-4 text-center">
                <button
                  type="button"
                  onClick={() => setActiveTab("login")}
                  className="text-gray-400 hover:text-white text-xs flex items-center gap-1.5 mx-auto"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Quay lại màn hình đăng nhập
                </button>
              </div>
            </motion.div>
          ) : activeTab === "reset" ? (
            /* Set New Password Form screen */
            <motion.div 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }}
              className="py-2"
            >
              <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-white">Thiết Lập Mật Khẩu Mới</h3>
                <p className="text-xs text-gray-400 mt-1">
                  Đặt mật khẩu bảo mật mới cho địa chỉ email <strong className="text-white font-semibold">{forgotEmail}</strong>.
                </p>
              </div>

              <form onSubmit={handleResetPassword} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5 font-bold">Mật khẩu mới</label>
                  <div className="relative">
                    <Lock className="w-4.5 h-4.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPasswordReg ? "text" : "password"}
                      required
                      placeholder="Tối thiểu 8 ký tự kèm chữ hoa, chữ thường"
                      value={resetNewPassword}
                      onChange={(e) => setResetNewPassword(e.target.value)}
                      className="w-full pl-9 pr-10 py-2.5 bg-slate-950 text-xs text-white border border-white/10 rounded-xl focus:border-indigo-500 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasswordReg(!showPasswordReg)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                    >
                      {showPasswordReg ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5 font-bold">Xác nhận mật khẩu mới</label>
                  <div className="relative">
                    <Lock className="w-4.5 h-4.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPasswordReg ? "text" : "password"}
                      required
                      placeholder="Xác nhận lại mật khẩu mới"
                      value={resetConfirmPassword}
                      onChange={(e) => setResetConfirmPassword(e.target.value)}
                      className="w-full pl-9 pr-10 py-2.5 bg-slate-950 text-xs text-white border border-white/10 rounded-xl focus:border-indigo-500 outline-none"
                    />
                  </div>
                </div>

                {/* Micro strength check indicator inside reset */}
                {resetNewPassword && (
                  <div className="p-3 bg-slate-950 rounded-xl border border-white/5 space-y-1.5">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-gray-500">Độ an toàn mật khẩu:</span>
                      <span className={[
                        "text-red-400 font-bold", "text-red-400 font-bold", 
                        "text-orange-400 font-bold", "text-amber-400 font-bold", 
                        "text-yellow-400 font-bold", "text-emerald-400 font-bold"
                      ][evaluatePassword(resetNewPassword).score]}>
                        {["Cực yếu", "Rất yếu", "Yếu", "Trung bình", "Khá mạnh", "Rất mạnh"][evaluatePassword(resetNewPassword).score]}
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-1">
                      {[1, 2, 3, 4, 5].map((idx) => (
                        <div 
                          key={idx} 
                          className={`h-1.5 rounded-full transition-all ${
                            evaluatePassword(resetNewPassword).score >= idx 
                              ? "bg-emerald-500" 
                              : "bg-white/5"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-600 text-xs font-mono font-bold text-white rounded-xl shadow-lg transition-all cursor-pointer"
                >
                  XÁC NHẬN CẬP NHẬT MẬT KHẨU MỚI
                </button>
              </form>
            </motion.div>
          ) : (
            /* Main Login / Register View screen */
            <div>
              {/* Header */}
              <div className="mb-6 text-center">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-mono text-indigo-300 font-bold uppercase tracking-wider mb-2.5">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                  <span>ENGIXUS ACADEMY</span>
                </div>
                <h3 className="text-xl font-black text-white font-sans tracking-tight">
                  {activeTab === "login" ? "Đăng Nhập Thành Viên" : "Tạo Tài Khoản Mới"}
                </h3>
                <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">
                  {activeTab === "login" 
                    ? "Kết nối học tập, nâng tầm kỹ năng thiết kế IC chuyên sâu"
                    : "Khởi tạo tương lai thiết kế vi mạch chuyên sâu cùng chuyên gia"
                  }
                </p>
              </div>

              {/* Elegant Tabs Toggle */}
              <div className="grid grid-cols-2 p-1 bg-slate-950/80 rounded-xl border border-white/5 mb-5 font-mono text-[10px] font-bold">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("login");
                    setErrorMessage("");
                  }}
                  className={`py-2 rounded-lg transition-all duration-300 cursor-pointer ${
                    activeTab === "login"
                      ? "bg-indigo-500 text-white shadow-md"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  ĐĂNG NHẬP
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("register");
                    setErrorMessage("");
                  }}
                  className={`py-2 rounded-lg transition-all duration-300 cursor-pointer ${
                    activeTab === "register"
                      ? "bg-indigo-500 text-white shadow-md"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  ĐĂNG KÝ MỚI
                </button>
              </div>

              {/* Login Form */}
              {activeTab === "login" && (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5 font-bold">Địa chỉ E-mail</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        placeholder="your_email@domain.com"
                        required
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-slate-950 text-xs text-white border border-white/10 rounded-xl focus:border-indigo-500 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5 font-bold">Mật khẩu bảo mật</label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type={showPasswordLogin ? "text" : "password"}
                        placeholder="••••••••"
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="w-full pl-9 pr-10 py-2 bg-slate-950 text-xs text-white border border-white/10 rounded-xl focus:border-indigo-500 outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPasswordLogin(!showPasswordLogin)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                      >
                        {showPasswordLogin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Remember me & Forgot Password links */}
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
                    <button
                      type="button"
                      onClick={() => setActiveTab("forgot")}
                      className="text-indigo-400 hover:text-indigo-300 font-bold transition-all"
                    >
                      Quên mật khẩu?
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-600 text-xs font-bold font-mono text-white rounded-xl transition-all shadow-lg hover:shadow-indigo-500/20 cursor-pointer"
                  >
                    XÁC NHẬN ĐĂNG NHẬP
                  </button>
                </form>
              )}

              {/* Registration Form */}
              {activeTab === "register" && (
                <form onSubmit={handleRegister} className="space-y-4 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5 font-bold">Họ và tên của bạn</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="e.g. NGUYỄN VĂN A"
                          required
                          value={regFullName}
                          onChange={(e) => setRegFullName(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-slate-950 text-xs text-white border border-white/10 rounded-xl focus:border-indigo-500 outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5 font-bold">Địa chỉ E-mail chính</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          placeholder="e.g. name@domain.com"
                          required
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-slate-950 text-xs text-white border border-white/10 rounded-xl focus:border-indigo-500 outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5 font-bold">Quốc gia của bạn</label>
                      <div className="relative">
                        <Globe className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <select
                          value={regCountry}
                          onChange={(e) => setRegCountry(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-slate-950 text-xs text-white border border-white/10 rounded-xl focus:border-indigo-500 outline-none cursor-pointer appearance-none"
                        >
                          <option value="Vietnam">Vietnam 🇻🇳</option>
                          <option value="United States">United States 🇺🇸</option>
                          <option value="Taiwan">Taiwan 🇹🇼</option>
                          <option value="South Korea">South Korea 🇰🇷</option>
                          <option value="Japan">Japan 🇯🇵</option>
                          <option value="Singapore">Singapore 🇸🇬</option>
                          <option value="Germany">Germany 🇩🇪</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5 font-bold">Số điện thoại (tùy chọn)</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          placeholder="e.g. 0376666095"
                          value={regPhone}
                          onChange={(e) => setRegPhone(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-slate-950 text-xs text-white border border-white/10 rounded-xl focus:border-indigo-500 outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5 font-bold">Mật khẩu bảo mật</label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type={showPasswordReg ? "text" : "password"}
                          placeholder="Mật khẩu của bạn"
                          required
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          className="w-full pl-9 pr-10 py-2 bg-slate-950 text-xs text-white border border-white/10 rounded-xl focus:border-indigo-500 outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPasswordReg(!showPasswordReg)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                        >
                          {showPasswordReg ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5 font-bold">Xác nhận mật khẩu</label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type={showPasswordReg ? "text" : "password"}
                          placeholder="Gõ lại mật khẩu"
                          required
                          value={regConfirmPassword}
                          onChange={(e) => setRegConfirmPassword(e.target.value)}
                          className="w-full pl-9 pr-10 py-2 bg-slate-950 text-xs text-white border border-white/10 rounded-xl focus:border-indigo-500 outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Password Strength Checker list */}
                  {regPassword && (
                    <div className="p-3 bg-slate-950/80 rounded-xl border border-white/5 space-y-2 text-[10px] font-sans">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Độ phức tạp an toàn:</span>
                        <span className={[
                          "text-red-400 font-bold", "text-red-400 font-bold", 
                          "text-orange-400 font-bold", "text-amber-400 font-bold", 
                          "text-yellow-400 font-bold", "text-emerald-400 font-bold"
                        ][regPassEval.score]}>
                          {["Rất yếu", "Quá yếu", "Yếu", "Trung bình", "Khá", "Tuyệt vời"][regPassEval.score]}
                        </span>
                      </div>
                      <div className="grid grid-cols-5 gap-1">
                        {[1, 2, 3, 4, 5].map((idx) => (
                          <div 
                            key={idx} 
                            className={`h-1.5 rounded-full transition-all ${
                              regPassEval.score >= idx ? "bg-emerald-500" : "bg-white/5"
                            }`}
                          />
                        ))}
                      </div>

                      {/* Criteria checklist items */}
                      <div className="grid grid-cols-2 gap-1.5 text-[9px] pt-1 border-t border-white/5">
                        <span className={`flex items-center gap-1 ${regPassEval.checks.length ? "text-emerald-400" : "text-gray-500"}`}>
                          <Check className={`w-3 h-3 ${regPassEval.checks.length ? "opacity-100" : "opacity-30"}`} />
                          <span>Tối thiểu 8 ký tự</span>
                        </span>
                        <span className={`flex items-center gap-1 ${regPassEval.checks.upper ? "text-emerald-400" : "text-gray-500"}`}>
                          <Check className={`w-3 h-3 ${regPassEval.checks.upper ? "opacity-100" : "opacity-30"}`} />
                          <span>Chữ viết HOA (A-Z)</span>
                        </span>
                        <span className={`flex items-center gap-1 ${regPassEval.checks.lower ? "text-emerald-400" : "text-gray-500"}`}>
                          <Check className={`w-3 h-3 ${regPassEval.checks.lower ? "opacity-100" : "opacity-30"}`} />
                          <span>Chữ viết thường (a-z)</span>
                        </span>
                        <span className={`flex items-center gap-1 ${regPassEval.checks.number ? "text-emerald-400" : "text-gray-500"}`}>
                          <Check className={`w-3 h-3 ${regPassEval.checks.number ? "opacity-100" : "opacity-30"}`} />
                          <span>Chữ số bảo vệ (0-9)</span>
                        </span>
                        <span className={`flex items-center gap-1 ${regPassEval.checks.special ? "text-emerald-400" : "text-gray-500"}`}>
                          <Check className={`w-3 h-3 ${regPassEval.checks.special ? "opacity-100" : "opacity-30"}`} />
                          <span>Ký tự đặc biệt (e.g. !)</span>
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Desired Account Role testing selector */}
                  <div>
                    <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5 font-bold">Vai trò đăng ký mong muốn (Test)</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(["Verified Student", "Instructor", "Administrator"] as const).map((role) => (
                        <button
                          key={role}
                          type="button"
                          onClick={() => setRegRole(role)}
                          className={`py-2 px-2 rounded-xl text-[9px] font-mono font-bold border transition-all ${
                            regRole === role
                              ? "bg-indigo-500/10 text-indigo-400 border-indigo-500"
                              : "bg-slate-950 text-gray-500 border-white/5 hover:text-white"
                          }`}
                        >
                          {role === "Verified Student" ? "STUDENT" : role === "Instructor" ? "INSTRUCTOR" : "ADMIN"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Terms acceptance check */}
                  <label className="flex items-start gap-2 text-[11px] text-gray-400 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={regAcceptTerms}
                      onChange={(e) => setRegAcceptTerms(e.target.checked)}
                      className="rounded border-white/10 bg-slate-950 text-indigo-500 focus:ring-0 cursor-pointer mt-0.5"
                    />
                    <span>
                      Tôi chấp nhận toàn bộ <strong className="text-indigo-400">Điều khoản sử dụng</strong> và <strong className="text-indigo-400">Quy định bảo mật</strong> của Học viện Bán dẫn ENGIXUS.
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-600 text-xs font-bold font-mono text-white rounded-xl transition-all shadow-lg hover:shadow-indigo-500/20 cursor-pointer"
                  >
                    XÁC NHẬN ĐĂNG KÝ
                  </button>
                </form>
              )}

              {/* Integrations Divider */}
              <div className="relative flex py-4 items-center">
                <div className="flex-grow border-t border-white/5"></div>
                <span className="flex-shrink mx-3 text-[9px] font-mono text-gray-500 uppercase font-bold">
                  Khóa liên kết tài khoản
                </span>
                <div className="flex-grow border-t border-white/5"></div>
              </div>

              {/* Provider Buttons */}
              <div className="grid grid-cols-2 gap-2.5">
                {/* Google Sign In */}
                <button
                  type="button"
                  onClick={triggerGoogleLogin}
                  className="py-2.5 px-3 bg-white hover:bg-gray-100 text-slate-900 rounded-xl font-bold text-[10px] transition-all flex items-center justify-center gap-2 shadow cursor-pointer font-mono"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                    <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.3 1 3.4 3.7 1.6 7.7l3.9 3C6.4 7.6 9 5 12 5z"/>
                    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"/>
                    <path fill="#FBBC05" d="M5.5 14.7c-.2-.7-.4-1.5-.4-2.7s.2-2 .4-2.7L1.6 6.3C.6 8.3 0 10.6 0 13s.6 4.7 1.6 6.7l3.9-3z"/>
                    <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.6-2.6-6.5-5.7l-3.9 3C3.4 19.3 7.3 23 12 23z"/>
                  </svg>
                  <span>Google</span>
                </button>

                {/* GitHub Sign In */}
                <button
                  type="button"
                  onClick={triggerGithubLogin}
                  className="py-2.5 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-[10px] border border-white/10 transition-all flex items-center justify-center gap-2 shadow cursor-pointer font-mono"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                  <span>GitHub</span>
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
