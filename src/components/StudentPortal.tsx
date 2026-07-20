import React, { useState } from "react";
import { 
  User, BookOpen, Clock, Award, CreditCard, Clipboard, Calendar, Activity, 
  Play, Lock, FileText, ChevronRight, Bell, Settings, Star, AlertCircle, LogOut,
  Globe, Phone, ShieldCheck, CheckCircle2, Cpu, GraduationCap, Laptop, BadgeCheck
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PortalProps {
  language: "vi" | "en" | "zh" | "ko";
  currentUser: { 
    name: string; 
    email: string; 
    avatar?: string;
    role?: "Guest" | "Pending Verification" | "Verified Student" | "Instructor" | "Administrator";
    provider?: "email" | "google" | "github" | "microsoft" | "apple";
    joinedDate?: string;
    phone?: string;
    country?: string;
  };
  onLogout: () => void;
  onNavigateToCourses: () => void;
}

const MY_COURSES = [
  {
    id: "active-1",
    title: "Linux for IC Engineers",
    progress: 85,
    lessonsDone: 14,
    totalLessons: 16,
    instructor: "Dr. Nguyen Minh Son",
    currentLecture: "Bài 15: Lập lịch hàng đợi công việc LSF trong máy chủ Grid",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "active-2",
    title: "Verilog Hardware Description",
    progress: 40,
    lessonsDone: 12,
    totalLessons: 30,
    instructor: "Dr. Nguyen Minh Son",
    currentLecture: "Bài 13: Thiết kế máy trạng thái FSM kiểu Mealy & Moore",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
];

const SCHEDULE = [
  { time: "Thứ Hai (19:30 - 21:30)", subject: "Verilog HDL & RTL coding logic", type: "Học trực tuyến Meet", mentor: "Dr. Nguyen Minh Son" },
  { time: "Thứ Tư (19:30 - 21:30)", subject: "Thực hành thiết kế FSM trên máy chủ Linux", type: "Phòng máy ảo ENGIXUS", mentor: "Le Hoang Nam, M.Sc." },
  { time: "Thứ Sáu (20:00 - 22:00)", subject: "Review đồ án 1-1, sửa lỗi code Verilog", type: "Mentor 1-1 Private", mentor: "Dr. Nguyen Minh Son" }
];

const ASSIGNMENTS = [
  { id: "asm-1", name: "Đồ án 01: Thiết kế bộ đếm thời gian thực Real-time BCD Counter", deadline: "Đã nộp", score: "9.5/10", status: "graded" },
  { id: "asm-2", name: "Đồ án 02: Thiết kế bộ điều khiển đèn giao thông FSM Moore/Mealy", deadline: "Còn 3 ngày", score: "Chờ chấm", status: "graded" },
  { id: "asm-3", name: "Đồ án 03: Thiết kế bộ nhớ FIFO bất đồng bộ Dual-Clock (CDC)", deadline: "Hạn chót: 25/07", score: "--", status: "open" }
];

const INVOICES = [
  { id: "INV-0941", item: "Lộ trình đào tạo ENGIXUS Master Path", amount: "4.900.000 VND", date: "12/07/2026", method: "MB Bank VietQR", status: "Đã thanh toán" }
];

const CERTIFICATES = [
  { course: "Linux for IC Engineers Masterclass", date: "Sắp đạt (Đạt 85%)", hash: "SHA256: 0a9d821ffb8377...", verifyUrl: "#" }
];

export default function StudentPortal({ language, currentUser, onLogout, onNavigateToCourses }: PortalProps) {
  const [activeTab, setActiveTab] = useState<"dashboard" | "profile" | "courses" | "schedule" | "certificates" | "invoices" | "assignments">("dashboard");
  const [selectedVideoUrl, setSelectedVideoUrl] = useState<string | null>(null);

  const getRoleColorClass = (role?: string) => {
    switch (role) {
      case "Administrator":
        return "bg-red-500/10 text-red-400 border border-red-500/20";
      case "Instructor":
        return "bg-amber-500/10 text-amber-400 border border-amber-500/20";
      case "Pending Verification":
        return "bg-gray-500/10 text-gray-400 border border-gray-500/20";
      default:
        return "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20";
    }
  };

  const getAvatarLetter = () => {
    if (currentUser.avatar) return currentUser.avatar;
    return currentUser.name.charAt(0).toUpperCase();
  };

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      
      {/* Top Banner Greetings */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 right-0 h-40 w-40 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold text-xl border-2 border-indigo-500/40">
            {getAvatarLetter()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">CỔNG HỌC VIÊN ENGIXUS</span>
              <span className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-wider ${getRoleColorClass(currentUser.role)}`}>
                {currentUser.role || "Verified Student"}
              </span>
            </div>
            <h2 className="text-xl font-bold text-white mt-1">Xin chào, {currentUser.name}! 👋</h2>
            <p className="text-xs text-gray-400 mt-0.5">{currentUser.email} • Mã số: EGX-2026-9407</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-4 py-2 bg-slate-950/60 rounded-xl border border-white/5 text-center">
            <span className="text-[9px] font-mono text-gray-500 uppercase block">Daily Streak</span>
            <span className="text-sm font-black font-mono text-indigo-400">🔥 12 Ngày</span>
          </div>
          <button 
            onClick={onLogout}
            className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl border border-red-500/20 transition-all cursor-pointer flex items-center justify-center gap-1.5 text-xs font-bold"
            title="Đăng xuất tài khoản"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Thoát</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Sidebar + Subviews */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1 space-y-1.5 bg-slate-950/40 p-3 rounded-2xl border border-white/5 h-fit">
          <span className="text-[9px] font-mono font-bold text-gray-500 uppercase block px-3 mb-2">QUẢN LÝ TIẾN TRÌNH</span>
          
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-mono font-bold flex items-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "dashboard" ? "bg-indigo-500/10 border border-indigo-500/30 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            <Activity className="w-4 h-4 text-indigo-400" />
            <span>Tổng quan (Dashboard)</span>
          </button>

          <button
            onClick={() => setActiveTab("profile")}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-mono font-bold flex items-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "profile" ? "bg-indigo-500/10 border border-indigo-500/30 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            <User className="w-4 h-4 text-indigo-400" />
            <span>Hồ sơ cá nhân (Profile)</span>
          </button>

          <button
            onClick={() => setActiveTab("courses")}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-mono font-bold flex items-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "courses" ? "bg-indigo-500/10 border border-indigo-500/30 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            <BookOpen className="w-4 h-4 text-indigo-400" />
            <span>Khóa học của tôi ({MY_COURSES.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("schedule")}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-mono font-bold flex items-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "schedule" ? "bg-indigo-500/10 border border-indigo-500/30 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            <Calendar className="w-4 h-4 text-indigo-400" />
            <span>Lịch học tuần này</span>
          </button>

          <button
            onClick={() => setActiveTab("assignments")}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-mono font-bold flex items-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "assignments" ? "bg-indigo-500/10 border border-indigo-500/30 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            <Clipboard className="w-4 h-4 text-indigo-400" />
            <span>Bài tập & Đồ án</span>
          </button>

          <button
            onClick={() => setActiveTab("certificates")}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-mono font-bold flex items-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "certificates" ? "bg-indigo-500/10 border border-indigo-500/30 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            <Award className="w-4 h-4 text-indigo-400" />
            <span>Chứng chỉ vi mạch</span>
          </button>

          <button
            onClick={() => setActiveTab("invoices")}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-mono font-bold flex items-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "invoices" ? "bg-indigo-500/10 border border-indigo-500/30 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            <CreditCard className="w-4 h-4 text-indigo-400" />
            <span>Lịch sử học phí</span>
          </button>
        </div>

        {/* Dynamic subview panel */}
        <div className="lg:col-span-3 min-h-[400px]">
          
          {/* Subview: Dashboard */}
          {activeTab === "dashboard" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-white/5 bg-slate-900/20">
                  <span className="text-[10px] font-mono text-gray-500 uppercase block">Thời gian tự học</span>
                  <div className="text-xl font-black text-white mt-1">42 Giờ</div>
                  <div className="w-full bg-slate-950 rounded-full h-1 mt-3 overflow-hidden">
                    <div className="bg-indigo-500 h-1 rounded-full" style={{ width: "65%" }}></div>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-white/5 bg-slate-900/20">
                  <span className="text-[10px] font-mono text-gray-500 uppercase block">Tiến độ tổng hợp</span>
                  <div className="text-xl font-black text-white mt-1">62.5%</div>
                  <div className="w-full bg-slate-950 rounded-full h-1 mt-3 overflow-hidden">
                    <div className="bg-indigo-500 h-1 rounded-full" style={{ width: "62.5%" }}></div>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-white/5 bg-slate-900/20">
                  <span className="text-[10px] font-mono text-gray-500 uppercase block">Xếp hạng lớp học</span>
                  <div className="text-xl font-black text-indigo-400 mt-1">Top #4</div>
                  <p className="text-[10px] text-gray-400 mt-2">Dựa trên kết quả chấm điểm các đồ án Verilog.</p>
                </div>
              </div>

              {/* Course items quick links */}
              <div className="p-5 rounded-2xl border border-white/5 bg-slate-900/20 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-indigo-400" /> Đang học dở dang
                </h3>
                
                <div className="space-y-3">
                  {MY_COURSES.map(course => (
                    <div key={course.id} className="p-3 rounded-xl bg-slate-950/60 border border-white/5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                      <div>
                        <h4 className="text-xs font-bold text-white">{course.title}</h4>
                        <p className="text-[10px] text-gray-400 mt-0.5 font-mono">{course.currentLecture}</p>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <span className="text-[10px] font-mono text-indigo-300">{course.progress}% hoàn thành</span>
                        <button 
                          onClick={() => { setActiveTab("courses"); setSelectedVideoUrl(course.videoUrl); }}
                          className="px-3 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-[10px] font-mono font-bold text-white rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Học tiếp</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Notification block */}
              <div className="p-4 rounded-xl border border-white/5 bg-indigo-950/10 space-y-3">
                <h4 className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wide flex items-center gap-1.5">
                  <Bell className="w-4 h-4" /> THÔNG BÁO TỪ HỌC VIỆN
                </h4>
                <ul className="text-xs text-gray-300 space-y-2">
                  <li className="flex gap-2">
                    <span className="text-indigo-400 font-bold">•</span>
                    <span>Lớp thực hành kiểm thử UVM nâng cao tối thứ 6 tuần này sẽ dời lên 20:00 thay vì 19:30.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-indigo-400 font-bold">•</span>
                    <span>Đã mở đăng ký xét duyệt học bổng Samsung Semiconductor Scholarship 2026 đợt 2.</span>
                  </li>
                </ul>
              </div>

            </motion.div>
          )}

          {/* Subview: Real-world Profile Manager with account statuses */}
          {activeTab === "profile" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="p-6 rounded-2xl border border-white/5 bg-slate-900/20 backdrop-blur-sm space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3">
                  <ShieldCheck className="w-16 h-16 text-indigo-500/10" />
                </div>

                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <User className="w-4 h-4 text-indigo-400" /> 
                    <span>Thông Tin Hồ Sơ Học Viên (LMS Profile)</span>
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    Quản lý và cập nhật thông tin tài khoản được lưu trữ an toàn trên máy chủ của Học viện ENGIXUS.
                  </p>
                </div>

                <div className="border-t border-white/5 pt-5 grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                  {/* Left fields */}
                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] font-mono text-gray-500 uppercase block font-semibold">Họ và tên đầy đủ</span>
                      <p className="text-sm font-bold text-white mt-1 bg-slate-950/60 p-2.5 rounded-xl border border-white/5">
                        {currentUser.name}
                      </p>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono text-gray-500 uppercase block font-semibold">Địa chỉ E-mail học viên</span>
                      <p className="text-sm font-mono text-white mt-1 bg-slate-950/60 p-2.5 rounded-xl border border-white/5 truncate">
                        {currentUser.email}
                      </p>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono text-gray-500 uppercase block font-semibold">Số điện thoại liên lạc</span>
                      <p className="text-sm font-mono text-white mt-1 bg-slate-950/60 p-2.5 rounded-xl border border-white/5">
                        {currentUser.phone || "Chưa bổ sung thông tin liên hệ"}
                      </p>
                    </div>
                  </div>

                  {/* Right fields */}
                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] font-mono text-gray-500 uppercase block font-semibold">Phân quyền tài khoản / Trạng thái</span>
                      <div className="mt-1 bg-slate-950/60 p-2.5 rounded-xl border border-white/5 flex items-center gap-2.5 justify-between">
                        <span className="text-sm font-bold text-white">
                          {currentUser.role || "Verified Student"}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-wider ${getRoleColorClass(currentUser.role)}`}>
                          Active
                        </span>
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono text-gray-500 uppercase block font-semibold">Nhà cung cấp tài khoản (Provider)</span>
                      <p className="text-sm font-mono text-indigo-300 mt-1 bg-slate-950/60 p-2.5 rounded-xl border border-white/5 uppercase">
                        {currentUser.provider === "google" ? "Google OAuth 2.0" : currentUser.provider === "github" ? "GitHub Authentication" : "E-mail & Mật khẩu"}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <span className="text-[10px] font-mono text-gray-500 uppercase block font-semibold">Quốc gia</span>
                        <p className="text-xs font-bold text-white mt-1 bg-slate-950/60 p-2.5 rounded-xl border border-white/5 truncate">
                          {currentUser.country || "Vietnam 🇻🇳"}
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-gray-500 uppercase block font-semibold">Ngày tham gia</span>
                        <p className="text-xs font-mono text-white mt-1 bg-slate-950/60 p-2.5 rounded-xl border border-white/5 truncate">
                          {currentUser.joinedDate || "20/07/2026"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sub-section: Security & Credentials Placeholder for Architecture */}
                <div className="border-t border-white/5 pt-5 space-y-3">
                  <div className="flex items-center gap-2 text-indigo-400">
                    <Laptop className="w-4 h-4" />
                    <span className="font-mono text-[10px] uppercase font-bold tracking-wider">Cấu hình kết nối hệ thống (Developer Architecture)</span>
                  </div>
                  <p className="text-[11px] text-gray-400 leading-relaxed bg-indigo-950/5 p-3 rounded-xl border border-indigo-500/10">
                    Cổng học viên được liên kết an toàn qua API trung gian. Đối với phát triển thực tế, cấu hình bảo mật được đồng bộ với <strong className="text-indigo-300 font-semibold">Firebase Authentication SDK</strong> hoặc <strong className="text-indigo-300 font-semibold">Clerk Auth Provider</strong> để quản lý các phiên đăng nhập JWT, cookie samesite và cơ chế khôi phục qua hộp thư độc lập.
                  </p>
                </div>
              </div>

              {/* Bento Grid layout of Academic records */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Academic Progress */}
                <div className="p-5 rounded-2xl border border-white/5 bg-slate-900/20 space-y-4">
                  <h4 className="text-xs font-mono font-bold text-indigo-400 uppercase flex items-center gap-2">
                    <Cpu className="w-4 h-4" />
                    <span>Lĩnh vực nghiên cứu & Tiến trình học tập</span>
                  </h4>
                  <div className="space-y-3.5">
                    <div>
                      <div className="flex justify-between text-[11px] mb-1 text-gray-300">
                        <span>Thiết kế logic số với Verilog RTL</span>
                        <span className="font-mono">85%</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: "85%" }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1 text-gray-300">
                        <span>Hệ điều hành Linux & Lập trình Shell máy chủ</span>
                        <span className="font-mono">60%</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: "60%" }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1 text-gray-300">
                        <span>Kiểm thử vi mạch nâng cao (UVM Method)</span>
                        <span className="font-mono">15%</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: "15%" }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Verification Credential Certificate List */}
                <div className="p-5 rounded-2xl border border-white/5 bg-slate-900/20 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono font-bold text-indigo-400 uppercase flex items-center gap-2">
                      <GraduationCap className="w-4 h-4" />
                      <span>Chứng nhận & Chứng chỉ đạt được</span>
                    </h4>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Các chứng chỉ xác thực chữ ký mật mã đã mã hóa trên hệ thống sổ cái Blockchain của ENGIXUS, thuận tiện cho đối tác tuyển dụng quốc tế truy xuất kiểm tra tức thì.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="p-3 bg-slate-950/80 rounded-xl border border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <BadgeCheck className="w-4 h-4 text-emerald-400" />
                        <span className="text-[11px] font-bold text-white">Kỹ sư Linux Vi Mạch (EGX-LX)</span>
                      </div>
                      <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">Verified</span>
                    </div>

                    <div className="p-3 bg-slate-950/80 rounded-xl border border-white/5 flex items-center justify-between opacity-50">
                      <div className="flex items-center gap-2">
                        <BadgeCheck className="w-4 h-4 text-gray-500" />
                        <span className="text-[11px] font-bold text-gray-400">Thiết Kế RTL Chuyên Nghiệp (EGX-RTL)</span>
                      </div>
                      <span className="text-[9px] font-mono text-gray-500 bg-white/5 px-1.5 py-0.5 rounded">In Progress</span>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* Subview: My Courses */}
          {activeTab === "courses" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              
              {/* Optional embedded Video player */}
              {selectedVideoUrl && (
                <div className="space-y-3">
                  <div className="relative aspect-video rounded-2xl border border-indigo-500/30 bg-slate-950 overflow-hidden shadow-2xl">
                    <iframe 
                      src={selectedVideoUrl} 
                      title="Lecture Player" 
                      className="absolute inset-0 w-full h-full"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <div className="flex justify-between items-center bg-slate-900/40 p-4 rounded-xl border border-white/5">
                    <div>
                      <span className="text-[9px] font-mono text-indigo-400 uppercase">ĐANG PHÁT BÀI GIẢNG</span>
                      <h4 className="text-xs font-bold text-white mt-1">Hệ sinh thái thiết kế Verilog & Kiểm thử IC Design nâng cao</h4>
                    </div>
                    <button 
                      onClick={() => setSelectedVideoUrl(null)}
                      className="px-2.5 py-1 text-[10px] bg-slate-950 border border-white/10 hover:border-red-500/30 text-gray-400 hover:text-red-400 rounded-lg cursor-pointer transition-all"
                    >
                      Đóng trình phát
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {MY_COURSES.map((course) => (
                  <div key={course.id} className="p-5 rounded-2xl border border-white/5 bg-slate-900/20 space-y-4">
                    <div>
                      <span className="text-[9px] font-mono text-indigo-400 uppercase">{course.instructor}</span>
                      <h3 className="text-base font-bold text-white mt-1">{course.title}</h3>
                      <p className="text-[11px] text-gray-400 mt-1">{course.currentLecture}</p>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] font-mono text-gray-400">
                        <span>Tiến độ học</span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${course.progress}%` }}></div>
                      </div>
                      <span className="block text-[9px] font-mono text-gray-500 text-right">{course.lessonsDone}/{course.totalLessons} Bài học</span>
                    </div>

                    <button
                      onClick={() => setSelectedVideoUrl(course.videoUrl)}
                      className="w-full py-2 bg-indigo-500 hover:bg-indigo-600 text-xs font-mono font-bold text-white rounded-xl shadow-lg transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Phát video bài học</span>
                    </button>
                  </div>
                ))}
              </div>

              <div className="text-center p-6 bg-slate-950/40 rounded-xl border border-white/5 space-y-3">
                <p className="text-xs text-gray-400">Bạn muốn học thêm các khóa chuyên sâu về FPGA, UVM hay Physical Layout?</p>
                <button
                  onClick={onNavigateToCourses}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-indigo-500/30 text-xs font-mono font-bold text-indigo-300 hover:text-white rounded-xl transition-all cursor-pointer"
                >
                  Khám Phá Toàn Bộ Giáo Trình
                </button>
              </div>

            </motion.div>
          )}

          {/* Subview: Schedule */}
          {activeTab === "schedule" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <h3 className="text-sm font-bold text-white">Lịch giảng dạy & Mentor trực tiếp tuần này</h3>
              
              <div className="space-y-3">
                {SCHEDULE.map((item, i) => (
                  <div key={i} className="p-4 rounded-xl border border-white/5 bg-slate-900/20 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div className="space-y-1">
                      <span className="px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-[9px] font-mono text-indigo-300 font-bold block w-fit">
                        {item.time}
                      </span>
                      <h4 className="text-xs font-bold text-white mt-1">{item.subject}</h4>
                      <p className="text-[10px] text-gray-500 font-mono">Giảng viên: {item.mentor}</p>
                    </div>

                    <span className="text-[11px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20 flex-shrink-0 text-center">
                      {item.type}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Subview: Assignments */}
          {activeTab === "assignments" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <h3 className="text-sm font-bold text-white">Hệ thống nộp bài & Bảng điểm đồ án (LMS)</h3>
              
              <div className="space-y-3">
                {ASSIGNMENTS.map((item) => (
                  <div key={item.id} className="p-4 rounded-xl border border-white/5 bg-slate-900/20 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div>
                      <h4 className="text-xs font-bold text-white">{item.name}</h4>
                      <p className="text-[10px] text-gray-500 font-mono mt-0.5">Trạng thái: {item.deadline}</p>
                    </div>

                    <div className="flex items-center gap-4">
                      {item.status === "graded" && (
                        <span className="px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono font-bold text-emerald-400">
                          Điểm: {item.score}
                        </span>
                      )}
                      {item.status === "pending" && (
                        <span className="px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-[10px] font-mono font-bold text-amber-400">
                          Chờ chấm
                        </span>
                      )}
                      {item.status === "open" && (
                        <button 
                          onClick={() => alert(`Nộp bài cho ${item.name}:\nHệ thống đang kết nối GitLab repository... Vui lòng push mã nguồn Verilog của bạn lên nhánh 'main' để autograder tự động chấm bài.`)}
                          className="px-3.5 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-[10px] font-mono font-bold text-white rounded-lg transition-all cursor-pointer"
                        >
                          Nộp bài (Git Push)
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Subview: Certificates */}
          {activeTab === "certificates" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <h3 className="text-sm font-bold text-white">Chứng chỉ năng lực vi mạch học thuật</h3>
              
              {CERTIFICATES.map((cert, i) => (
                <div key={i} className="p-5 rounded-2xl border border-white/5 bg-slate-900/20 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-mono text-indigo-300 font-bold">
                      VERIFIED ON BLOCKCHAIN
                    </span>
                    <span className="text-xs text-gray-400">{cert.date}</span>
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-white">{cert.course}</h4>
                    <p className="text-[11px] text-gray-500 font-mono mt-1">Mã xác thực: {cert.hash}</p>
                  </div>

                  <p className="text-xs text-gray-400 leading-relaxed">
                    Chứng chỉ được cấp tự động sau khi học viên hoàn thành xuất sắc đồ án tốt nghiệp cuối khóa và đạt tối thiểu 80% độ bao phủ (coverage) trong bài thi thực tế. Đầy đủ liên kết xác minh để gắn trực tiếp lên LinkedIn nộp tới nhà tuyển dụng Samsung.
                  </p>

                  <button
                    disabled
                    className="px-4 py-2 bg-slate-950 border border-white/5 rounded-xl text-xs font-mono font-bold text-gray-500 flex items-center gap-1 cursor-not-allowed"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Tải chứng chỉ PDF (Sắp đạt)</span>
                  </button>
                </div>
              ))}
            </motion.div>
          )}

          {/* Subview: Invoices */}
          {activeTab === "invoices" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <h3 className="text-sm font-bold text-white">Lịch sử thanh toán học phí & Hóa đơn điện tử</h3>
              
              <div className="space-y-3">
                {INVOICES.map((inv) => (
                  <div key={inv.id} className="p-4 rounded-xl border border-white/5 bg-slate-900/20 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div>
                      <span className="text-[9px] font-mono text-gray-500 uppercase">MÃ HÓA ĐƠN: {inv.id}</span>
                      <h4 className="text-xs font-bold text-white mt-1">{inv.item}</h4>
                      <p className="text-[10px] text-gray-400 mt-0.5">{inv.date} • {inv.method}</p>
                    </div>

                    <div className="text-right flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-4 sm:gap-1.5">
                      <span className="text-xs font-bold text-white font-mono">{inv.amount}</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-mono text-emerald-400 font-bold uppercase">
                        {inv.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </div>

      </div>

    </div>
  );
}
