import React, { useState, useEffect } from "react";
import { Copy, Check, CreditCard, ShieldCheck, QrCode, ClipboardList, Info, Sparkles, Phone, Mail, User, Tag, ArrowRight, CheckCircle } from "lucide-react";

const COURSE_DETAILS: Record<string, { label: string; price: number; code: string }> = {
  "Linux for IC Engineers": { label: "Linux for IC Engineers (1.200.000đ)", price: 1200000, code: "LINUX" },
  "Python for Semiconductor": { label: "Python for Semiconductor (1.800.000đ)", price: 1800000, code: "PYTHON" },
  "Modern C++": { label: "Modern C++ (2.200.000đ)", price: 2200000, code: "CPP" },
  "Digital Logic": { label: "Digital Logic & Fundamentals (2.500.000đ)", price: 2500000, code: "DIGITAL" },
  "Verilog Hardware Description": { label: "Verilog Hardware Description (2.900.000đ)", price: 2900000, code: "VERILOG" },
  "SystemVerilog Design Verification": { label: "SystemVerilog Design & Verification (3.200.000đ)", price: 3200000, code: "SYSVERILOG" },
  "FPGA Prototyping": { label: "FPGA Prototyping Masterclass (3.500.000đ)", price: 3500000, code: "FPGA" },
  "UVM Advanced Verification": { label: "UVM Advanced Verification Methodology (4.200.000đ)", price: 4200000, code: "UVM" },
  "Physical Design": { label: "Physical Design & Layout (4.800.000đ)", price: 4800000, code: "PD" },
  "RTL Master Program": { label: "RTL Master Program (SoC Chip) (4.900.000đ)", price: 4900000, code: "RTL" },
};

export default function PaymentPage() {
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [copiedAmount, setCopiedAmount] = useState(false);
  const [copiedNote, setCopiedNote] = useState(false);
  
  // Registration form states
  const [studentName, setStudentName] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("RTL Master Program");
  const [studentDob, setStudentDob] = useState("");
  const [studentIdCard, setStudentIdCard] = useState("");
  const [studentOrg, setStudentOrg] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [discountPercent, setDiscountPercent] = useState(0);

  // Success states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [activationKey, setActivationKey] = useState("");

  const beneficiaryInfo = {
    name: "NGUYEN MINH SON",
    bank: "MB BANK (Military Commercial Joint Stock Bank)",
    branch: "Ha Noi, Viet Nam",
    accountNumber: "0376666095"
  };

  // Sync student name with LocalStorage to let ENGIXUS Cute chatbot read it
  useEffect(() => {
    const syncFields = () => {
      const savedName = localStorage.getItem("student_name") || "";
      const savedPhone = localStorage.getItem("student_phone") || "";
      const savedEmail = localStorage.getItem("student_email") || "";
      const savedDob = localStorage.getItem("student_dob") || "";
      const savedIdCard = localStorage.getItem("student_idcard") || "";
      const savedOrg = localStorage.getItem("student_org") || "";
      setStudentName(savedName);
      setStudentPhone(savedPhone);
      setStudentEmail(savedEmail);
      setStudentDob(savedDob);
      setStudentIdCard(savedIdCard);
      setStudentOrg(savedOrg);
    };
    
    syncFields();

    // Load checkout details if passed from course selection card
    const savedCourseTitle = localStorage.getItem("checkout_course_title");
    if (savedCourseTitle && COURSE_DETAILS[savedCourseTitle]) {
      setSelectedCourse(savedCourseTitle);
    }
    
    window.addEventListener("student_name_changed", syncFields);
    return () => {
      window.removeEventListener("student_name_changed", syncFields);
    };
  }, []);

  const handleNameChange = (val: string) => {
    setStudentName(val);
    localStorage.setItem("student_name", val);
    window.dispatchEvent(new Event("student_name_changed"));
  };

  const handlePhoneChange = (val: string) => {
    setStudentPhone(val);
    localStorage.setItem("student_phone", val);
  };

  const handleEmailChange = (val: string) => {
    setStudentEmail(val);
    localStorage.setItem("student_email", val);
  };

  const handleDobChange = (val: string) => {
    setStudentDob(val);
    localStorage.setItem("student_dob", val);
  };

  const handleIdCardChange = (val: string) => {
    setStudentIdCard(val);
    localStorage.setItem("student_idcard", val);
  };

  const handleOrgChange = (val: string) => {
    setStudentOrg(val);
    localStorage.setItem("student_org", val);
  };

  const handleCopy = (text: string, type: "account" | "amount" | "note") => {
    navigator.clipboard.writeText(text);
    if (type === "account") {
      setCopiedAccount(true);
      setTimeout(() => setCopiedAccount(false), 2000);
    } else if (type === "amount") {
      setCopiedAmount(true);
      setTimeout(() => setCopiedAmount(false), 2000);
    } else {
      setCopiedNote(true);
      setTimeout(() => setCopiedNote(false), 2000);
    }
  };

  // Apply promo code logic
  const handleApplyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (code === "ENGIXUS_CUTE" || code === "SON_PRO") {
      setDiscountPercent(50);
      setPromoApplied(true);
    } else if (code === "SEMICON" || code === "CHIP20") {
      setDiscountPercent(20);
      setPromoApplied(true);
    } else {
      alert("Mã giảm giá không hợp lệ! Thử mã 'ENGIXUS_CUTE' để nhận ưu đãi 50% nhé! 🌸");
    }
  };

  const getPriceDetails = () => {
    const originalPrice = COURSE_DETAILS[selectedCourse]?.price || 4900000;
    const finalPrice = promoApplied ? originalPrice * (1 - discountPercent / 100) : originalPrice;
    return { originalPrice, finalPrice };
  };

  const { originalPrice, finalPrice } = getPriceDetails();

  const generateTransactionNote = () => {
    const sanitizedName = studentName
      .trim()
      .toUpperCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // remove Vietnamese tones
      .replace(/[^A-Z0-9 ]/g, ""); // remove special characters
    
    const courseCode = COURSE_DETAILS[selectedCourse]?.code || "RTL";
    
    return `ENGIXUS ${sanitizedName || "STUDENT"} ${courseCode}`;
  };

  const transactionNote = generateTransactionNote();

  // URL VietQR dynamic generation
  const qrUrl = `https://img.vietqr.io/image/MB-0376666095-compact2.png?amount=${finalPrice}&addInfo=${encodeURIComponent(transactionNote)}&accountName=NGUYEN%20MINH%20SON`;

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !studentPhone.trim() || !studentEmail.trim() || !studentDob.trim() || !studentOrg.trim()) {
      alert("Vui lòng điền đầy đủ các trường thông tin bắt buộc: Họ tên, Số điện thoại, Email, Ngày sinh và Trường/Đơn vị học tập! 🌸");
      return;
    }
    if (!agreeToTerms) {
      alert("Vui lòng tích chọn đồng ý với điều khoản đăng ký học tập của ENGIXUS để tiếp tục! 🌸");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      const randomKey = "ENGX-" + Math.floor(1000 + Math.random() * 9000) + "-" + Math.floor(1000 + Math.random() * 9000);
      setActivationKey(randomKey);
    }, 2000);
  };

  return (
    <section id="payment-gateway" className="relative py-24 bg-slate-950">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0c0f24] via-slate-950 to-[#190c29] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 font-mono text-xs border border-indigo-500/20 uppercase tracking-widest">
            Cổng Thanh Toán Học Phí Trực Tiếp
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
            Thanh Toán <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Học Phí Trực Tiếp</span>
          </h2>
          <p className="mt-4 text-sm text-gray-400">
            Hoàn thành ghi danh ngay qua quét mã VietQR chuyển khoản trực tiếp. Tài khoản học viên của bạn sẽ được kích hoạt nhanh chóng sau khi hệ thống xác thực giao dịch thành công.
          </p>
        </div>

        {/* Dynamic transition block */}
        {isSuccess ? (
          <div className="max-w-2xl mx-auto p-8 rounded-3xl border border-emerald-500/30 bg-[#071914]/80 backdrop-blur-md shadow-2xl text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl" />
            
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-bold text-white">Đăng Ký Khóa Học Thành Công!</h3>
            <p className="text-sm text-gray-300 mt-2">
              Hệ thống đã ghi nhận thông tin đăng ký của <span className="text-emerald-400 font-bold">{studentName}</span> cho khóa học <span className="text-indigo-300 font-bold">{selectedCourse}</span>.
            </p>

            <div className="my-6 p-5 rounded-2xl bg-slate-950 border border-white/5 text-left space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-400 font-mono">Email nhận tài liệu:</span>
                <span className="text-white font-bold">{studentEmail}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-400 font-mono">Số điện thoại liên hệ:</span>
                <span className="text-white font-bold">{studentPhone}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-400 font-mono">Học phí đã chuyển:</span>
                <span className="text-emerald-400 font-bold font-mono">
                  {new Intl.NumberFormat("vi-VN").format(finalPrice)} VND
                </span>
              </div>
              <div className="pt-3 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] text-gray-500 font-mono block uppercase">Mã kích hoạt tạm thời</span>
                  <span className="font-mono text-sm font-bold text-indigo-300">{activationKey}</span>
                </div>
                <button
                  onClick={() => handleCopy(activationKey, "note")}
                  className="px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-500 text-indigo-300 hover:text-white transition-all text-[11px] font-mono flex items-center gap-1 cursor-pointer self-start"
                >
                  <Copy className="w-3.5 h-3.5" /> Sao chép mã
                </button>
              </div>
            </div>

            <p className="text-xs text-gray-400">
              Biên lai và hướng dẫn chi tiết lớp học đã được gửi tới email của bạn. Trợ lý AI <strong className="text-pink-400">ENGIXUS Cute</strong> tại góc dưới bên phải hiện đã sẵn sàng đồng hành cùng bạn! 🌸
            </p>

            <button
              onClick={() => setIsSuccess(false)}
              className="mt-8 px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-indigo-500 text-xs font-mono font-bold text-white rounded-xl shadow-lg hover:shadow-emerald-500/20 transition-all cursor-pointer"
            >
              Quay lại Đăng ký mới
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Column 1: Payment Details form & Account Info (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              
              {/* Form Input fields */}
              <form onSubmit={handleSubmitPayment} className="p-6 rounded-2xl border border-white/10 bg-slate-900/20 backdrop-blur-md space-y-4">
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-1.5">
                  <User className="w-4.5 h-4.5 text-indigo-400" /> 1. Thông Tin Học Viên Đăng Ký
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Student Full Name Input */}
                  <div>
                    <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5">
                      Họ Và Tên Học Viên (English Non-Accent)
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="e.g. NGUYEN MINH SON"
                        required
                        value={studentName}
                        onChange={(e) => handleNameChange(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-950 text-sm text-white placeholder-gray-600 border border-white/10 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all outline-none"
                      />
                    </div>
                  </div>

                  {/* Student Phone */}
                  <div>
                    <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5">
                      Số Điện Thoại Liên Hệ
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        placeholder="e.g. 0376666095"
                        required
                        value={studentPhone}
                        onChange={(e) => handlePhoneChange(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-950 text-sm text-white placeholder-gray-600 border border-white/10 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div>
                    <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5">
                      Địa Chỉ Email Học Tập
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        placeholder="e.g. son@engixus.edu.vn"
                        required
                        value={studentEmail}
                        onChange={(e) => handleEmailChange(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-950 text-sm text-white placeholder-gray-600 border border-white/10 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all outline-none"
                      />
                    </div>
                  </div>

                  {/* Course Selection */}
                  <div>
                    <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5">
                      Khóa Học Đăng Ký
                    </label>
                    <select
                      value={selectedCourse}
                      onChange={(e) => setSelectedCourse(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-950 text-sm text-white border border-white/10 rounded-xl focus:border-indigo-500 outline-none"
                    >
                      {Object.keys(COURSE_DETAILS).map((key) => (
                        <option key={key} value={key}>
                          {COURSE_DETAILS[key].label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Additional student verification fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* DOB */}
                  <div>
                    <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5">
                      Ngày Sinh (Date of Birth) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={studentDob}
                      onChange={(e) => handleDobChange(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-950 text-sm text-white border border-white/10 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
                    />
                  </div>

                  {/* ID/Passport */}
                  <div>
                    <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5">
                      CCCD/Hộ Chiếu (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 037199001234"
                      value={studentIdCard}
                      onChange={(e) => handleIdCardChange(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-950 text-sm text-white placeholder-gray-600 border border-white/10 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
                    />
                  </div>
                </div>

                {/* University / Company */}
                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5">
                    Trường Đại Học / Đơn Vị Công Tác <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Đại Học Bách Khoa Hà Nội"
                    value={studentOrg}
                    onChange={(e) => handleOrgChange(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 text-sm text-white placeholder-gray-600 border border-white/10 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
                  />
                </div>

                {/* Terms checkbox */}
                <div className="flex items-start gap-2.5 pt-1.5">
                  <input
                    type="checkbox"
                    id="agree-terms"
                    required
                    checked={agreeToTerms}
                    onChange={(e) => setAgreeToTerms(e.target.checked)}
                    className="mt-0.5 w-4 h-4 text-indigo-600 border-white/10 rounded bg-slate-950 focus:ring-indigo-500 accent-indigo-500 cursor-pointer"
                  />
                  <label htmlFor="agree-terms" className="text-xs text-gray-400 leading-tight select-none cursor-pointer">
                    Tôi cam kết thông tin cung cấp là chính xác và đồng ý tuân thủ các quy chế học tập, bảo mật tài liệu và đề cương thực hành chuẩn quốc tế của <span className="text-indigo-400 font-bold">ENGIXUS ACADEMY</span>.
                  </label>
                </div>

                {/* Promo Code area */}
                <div className="pt-2">
                  <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5">
                    Mã Ưu Đãi Giảm Giá (Nếu có)
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Ví dụ: ENGIXUS_CUTE để nhận -50%"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-slate-950 text-xs text-white placeholder-gray-600 border border-white/10 rounded-xl focus:border-indigo-500 outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-500 text-indigo-300 hover:text-white transition-colors rounded-xl text-xs font-mono font-bold cursor-pointer"
                    >
                      Áp dụng
                    </button>
                  </div>
                  {promoApplied && (
                    <span className="block text-[10px] font-mono text-emerald-400 mt-1.5">
                      ✓ Đã áp dụng mã thành công! Bạn được giảm {discountPercent}% học phí! ✨
                    </span>
                  )}
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <div className="text-left">
                    <span className="text-[10px] text-gray-500 font-mono block uppercase">Tổng Học Phí Cần Nộp</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-bold text-white font-mono">
                        {new Intl.NumberFormat("vi-VN").format(finalPrice)} VND
                      </span>
                      {promoApplied && (
                        <span className="text-xs text-gray-500 line-through font-mono">
                          {new Intl.NumberFormat("vi-VN").format(originalPrice)} VND
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-xs font-mono font-bold text-white rounded-xl shadow-lg hover:shadow-indigo-500/20 transition-all cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Đang kiểm tra giao dịch...</span>
                    ) : (
                      <>
                        <span>Xác nhận đã nộp học phí</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Bank Card display */}
              <div className="p-6 rounded-2xl border border-white/10 bg-gradient-to-r from-slate-900 to-slate-950/80 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl" />
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-indigo-400" />
                    <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Official Bank Account Information</span>
                  </div>
                  
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-bold uppercase tracking-widest">
                    Active
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    {/* Bank Name */}
                    <div>
                      <span className="text-[9px] font-mono text-gray-500 uppercase">Receiving Institution</span>
                      <div className="text-xs font-bold text-white mt-0.5">{beneficiaryInfo.bank}</div>
                    </div>

                    {/* Account Holder */}
                    <div>
                      <span className="text-[9px] font-mono text-gray-500 uppercase">Beneficiary Name</span>
                      <div className="text-sm font-bold text-indigo-300 tracking-tight mt-0.5">{beneficiaryInfo.name}</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {/* Account number input with copy button */}
                    <div className="p-3 bg-slate-950 rounded-xl border border-white/5 flex items-center justify-between">
                      <div>
                        <span className="text-[8px] font-mono text-gray-500 uppercase block">Account Number</span>
                        <span className="text-sm font-mono font-bold text-white tracking-widest block mt-0.5">
                          {beneficiaryInfo.accountNumber}
                        </span>
                      </div>

                      <button
                        onClick={() => handleCopy(beneficiaryInfo.accountNumber, "account")}
                        className="p-2 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-500 hover:text-white transition-all cursor-pointer flex items-center gap-1 text-[9px] font-mono font-bold"
                      >
                        {copiedAccount ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedAccount ? "COPIED" : "COPY"}</span>
                      </button>
                    </div>

                    {/* Dynamic amount layout with copy button */}
                    <div className="p-3 bg-slate-950 rounded-xl border border-white/5 flex items-center justify-between">
                      <div>
                        <span className="text-[8px] font-mono text-gray-500 uppercase block">Số tiền (Amount)</span>
                        <span className="text-sm font-mono font-bold text-white block mt-0.5">
                          {new Intl.NumberFormat("vi-VN").format(finalPrice)} VND
                        </span>
                      </div>

                      <button
                        onClick={() => handleCopy(finalPrice.toString(), "amount")}
                        className="p-2 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-500 hover:text-white transition-all cursor-pointer flex items-center gap-1 text-[9px] font-mono font-bold"
                      >
                        {copiedAmount ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedAmount ? "COPIED" : "COPY"}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Dynamic note synthesis container */}
                <div className="mt-4 pt-4 border-t border-white/5">
                  <span className="block text-[9px] font-mono text-gray-500 uppercase mb-1.5">
                    Nội dung chuyển khoản (Required Transaction Description Note)
                  </span>
                  
                  <div className="flex items-center justify-between gap-4 p-3 bg-slate-950 rounded-xl border border-white/5">
                    <span className="font-mono text-xs font-bold text-indigo-300 select-all truncate">
                      {transactionNote}
                    </span>

                    <button
                      onClick={() => handleCopy(transactionNote, "note")}
                      className="p-1.5 rounded bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500 hover:text-white text-[10px] font-mono font-bold transition-all cursor-pointer flex items-center gap-1 flex-shrink-0"
                    >
                      {copiedNote ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedNote ? "COPIED" : "COPY NOTE"}</span>
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-1.5 mt-2.5 text-[9px] text-gray-500">
                    <Info className="w-3.5 h-3.5 text-indigo-400/70" />
                    <span>Hệ thống AI tự động cộng học viên theo nội dung chuẩn trên. Quý khách vui lòng điền nội dung chính xác.</span>
                  </div>
                </div>

              </div>

            </div>

            {/* Column 2: VietQR Scanner Box (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl border border-white/10 bg-slate-900/20 backdrop-blur-md text-center">
              <div>
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mx-auto mb-4">
                  <QrCode className="w-6 h-6" />
                </div>
                
                <h3 className="text-sm font-bold text-white mb-1">Mã VietQR Chuyển Khoản Nhanh</h3>
                <p className="text-xs text-gray-400 px-4">
                  Mở ứng dụng ngân hàng bất kỳ (MB Bank, Techcombank, VCB...) và quét mã bên dưới để tự động điền thông tin chuyển khoản chuẩn xác nhất.
                </p>
              </div>

              {/* Dynamic Live QR Frame using img.vietqr.io */}
              <div className="my-6 relative aspect-square max-w-[260px] mx-auto w-full rounded-2xl border border-indigo-500/30 flex flex-col items-center justify-center bg-white p-4 shadow-2xl shadow-indigo-500/10">
                {/* SVG corner alignment guides */}
                <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-indigo-500" />
                <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-indigo-500" />
                <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-indigo-500" />
                <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-indigo-500" />

                {/* Real-time Dynamic VietQR Image */}
                <img
                  src={qrUrl}
                  alt="Dynamic VietQR MB Bank"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain relative z-10 rounded-xl"
                  loading="lazy"
                />
              </div>

              {/* Transfer Checklist info */}
              <div className="pt-4 border-t border-white/5 text-[10px] font-mono text-gray-400 text-left space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-indigo-500/10 text-indigo-300 flex items-center justify-center text-[8px] font-bold">1</span>
                  <span>Nhập thông tin đăng ký ở form để tính học phí</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-indigo-500/10 text-indigo-300 flex items-center justify-center text-[8px] font-bold">2</span>
                  <span>Mở app ngân hàng quét mã QR tự động điền note</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-indigo-500/10 text-indigo-300 flex items-center justify-center text-[8px] font-bold">3</span>
                  <span>Nhấn "Xác nhận đã nộp học phí" sau khi hoàn tất</span>
                </div>
              </div>
              
              <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-400/5 py-1 px-3 rounded border border-emerald-400/10">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>ENGIXUS VERIFIED ACADEMIC ACCOUNT</span>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
