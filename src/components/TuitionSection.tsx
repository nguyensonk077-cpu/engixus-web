import React, { useState } from "react";
import { 
  Check, Play, HelpCircle, HardDrive, ShieldCheck, ChevronDown, ChevronUp, Sparkles, MessageSquare
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Package {
  name: string;
  badge?: string;
  price: string;
  period: string;
  desc: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

const PACKAGES: Package[] = [
  {
    name: "ENGIXUS FOUNDATION",
    price: "1.200.000 VND",
    period: "mỗi khóa lẻ",
    desc: "Bắt đầu làm quen với nền tảng thiết kế chip từ căn bản như hệ điều hành Linux, lập trình tự động hóa Python/C++.",
    features: [
      "Xem toàn bộ kho video bài giảng chất lượng cao",
      "Bài tập trắc nghiệm và mã nguồn mẫu",
      "Hỗ trợ giải đáp cơ bản từ chatbot AI",
      "Chứng chỉ số hoàn thành khóa học điện tử"
    ],
    cta: "Mua Khóa Lẻ"
  },
  {
    name: "ENGIXUS MASTER PATH",
    badge: "Phổ biến nhất",
    price: "4.900.000 VND",
    period: "trọn bộ lộ trình RTL/UVM",
    desc: "Lộ trình hoàn chỉnh chuẩn công nghiệp để trở thành kỹ sư thiết kế RTL chuyên nghiệp hoặc kỹ sư kiểm thử UVM thực thụ.",
    features: [
      "Toàn quyền truy cập 10+ khóa học chuyên sâu",
      "Kèm cặp trực tiếp 1-1 với mentor 2 giờ/tuần",
      "Thực hành trực tiếp trên máy chủ Linux công nghiệp thật",
      "Hỗ trợ sửa CV & Phỏng vấn thử Mock Interview",
      "Chứng chỉ xác thực Blockchain liên kết đối tác doanh nghiệp",
      "Cam kết giới thiệu thực tập tại các đối tác lớn"
    ],
    cta: "Đăng Ký Master",
    popular: true
  },
  {
    name: "ENGIXUS ELITE ENTERPRISE",
    price: "Liên hệ tư vấn",
    period: "doanh nghiệp / dự án đặc biệt",
    desc: "Đào tạo may đo chuyên biệt nâng cấp trình độ cho đội ngũ kỹ sư của các tập đoàn, chuẩn bị cho các đợt tapeout lớn.",
    features: [
      "Giáo trình tùy biến phù hợp với công nghệ riêng của hãng",
      "Cung cấp hạ tầng HPC và license EDA theo chuẩn dự án",
      "Học trực tiếp offline hoặc online bảo mật cao",
      "Cam kết bảo mật IP thiết kế tuyệt đối",
      "Đội ngũ cố vấn trực tiếp từ Hàn Quốc & Mỹ giám sát chất lượng"
    ],
    cta: "Yêu Cầu Đào Tạo"
  }
];

export const FAQS = [
  {
    q: "Học tại ENGIXUS có được thực hành trên phần mềm EDA thật không?",
    a: "Có! 100% học viên tham gia lộ trình Master sẽ được cấp tài khoản SSH truy cập trực tiếp vào hệ thống máy chủ Linux của học viện, đã cấu hình sẵn các công cụ chuẩn công nghiệp như Synopsys VCS, Verdi, Design Compiler để chạy mô phỏng và tổng hợp mạch thực tế."
  },
  {
    q: "Học viện có hỗ trợ trả góp học phí không?",
    a: "Có, học viện hỗ trợ trả góp học phí với lãi suất 0% thông qua liên kết thẻ tín dụng hoặc chia nhỏ thanh toán thành 2-3 đợt đối với học sinh, sinh viên gặp khó khăn kinh tế. Vui lòng chat với ENGIXUS Cute để được hướng dẫn làm thủ tục nhanh chóng."
  },
  {
    q: "Chứng chỉ hoàn thành khóa học có giá trị thế nào?",
    a: "Mỗi chứng chỉ hoàn thành khóa học được cấp kèm mã băm cryptographic hash riêng biệt lưu trữ bảo mật. Nhà tuyển dụng (Samsung, TSMC, Marvell) có thể trực tiếp tra cứu mã băm này trên trang xác thực của ENGIXUS để kiểm chứng điểm đồ án cuối khóa của học viên."
  },
  {
    q: "Tôi là người mới bắt đầu, không học ngành Điện tử có học được không?",
    a: "Lộ trình đào tạo của ENGIXUS được thiết kế khoa học bắt đầu từ con số 0 (Mạch số cơ bản). Miễn là bạn có tư duy logic tốt và quyết tâm cao, đội ngũ Mentor của chúng tôi sẽ kèm cặp tận tình để bạn nhanh chóng làm quen và bứt phá."
  },
  {
    q: "Học bổng ENGIXUS được xét duyệt như thế nào?",
    a: "Học viện có quỹ học bổng khuyến học trị giá từ 10% đến 50% học phí dành cho các bạn sinh viên có GPA xuất sắc (từ 3.2/4.0), đạt giải thưởng Olympic phần cứng hoặc hoàn thành xuất sắc bài thi đánh giá đầu vào độc quyền của ENGIXUS."
  }
];

export default function TuitionSection({ language, onEnroll }: { language: "vi" | "en" | "zh" | "ko", onEnroll: (planName: string) => void }) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 font-mono text-xs border border-indigo-500/20 uppercase tracking-widest">
          {language === "vi" ? "Gói Đào Tạo Cạnh Tranh" : "Transparent Tuition Packages"}
        </span>
        <h2 className="mt-4 text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
          Học Phí Trọn Gói & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Ưu Đãi Đặc Biệt</span>
        </h2>
        <p className="mt-4 text-sm text-gray-400 leading-relaxed">
          Đầu tư xứng đáng cho tương lai của bạn. Chúng tôi cam kết mang lại giáo trình thực chiến chất lượng cao nhất với chi phí tối ưu cùng nhiều chính sách học bổng, hỗ trợ trả góp linh hoạt.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {PACKAGES.map((pkg, idx) => (
          <div 
            key={idx}
            className={`relative rounded-2xl border p-6 md:p-8 flex flex-col justify-between transition-all duration-300 shadow-2xl ${
              pkg.popular 
                ? "bg-slate-900/60 border-indigo-500/50 shadow-indigo-500/5 lg:-translate-y-4" 
                : "bg-slate-900/20 border-white/5 hover:border-indigo-500/20"
            }`}
          >
            {/* Spotlight popular glow decoration */}
            {pkg.popular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full text-[10px] font-mono font-extrabold text-white uppercase tracking-widest flex items-center gap-1 shadow-lg">
                <Sparkles className="w-3 h-3 animate-pulse" /> {pkg.badge}
              </div>
            )}

            <div className="space-y-6">
              <div>
                <h3 className="text-xs font-mono font-black text-indigo-400 tracking-wider uppercase">{pkg.name}</h3>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-2xl md:text-3xl font-sans font-black text-white">{pkg.price}</span>
                  <span className="text-xs text-gray-500">/ {pkg.period}</span>
                </div>
                <p className="mt-3 text-xs text-gray-400 leading-relaxed">{pkg.desc}</p>
              </div>

              {/* Feature check list */}
              <ul className="space-y-3 border-t border-b border-white/5 py-5 text-xs text-gray-300">
                {pkg.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA action button */}
            <button
              onClick={() => onEnroll(pkg.name)}
              className={`w-full py-2.5 rounded-xl font-sans font-bold text-xs transition-all cursor-pointer mt-6 flex items-center justify-center gap-1 ${
                pkg.popular 
                  ? "bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-500/20" 
                  : "bg-slate-950 hover:bg-slate-900 text-gray-300 border border-white/10 hover:border-indigo-500/30"
              }`}
            >
              <span>{pkg.cta}</span>
            </button>

          </div>
        ))}
      </div>

      {/* Installment banner & Free trial class */}
      <div className="p-6 md:p-8 rounded-2xl border border-white/5 bg-gradient-to-r from-slate-950/60 to-indigo-950/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 h-32 w-32 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-3">
            <span className="px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[10px] font-mono font-bold uppercase tracking-wider inline-block">
              Học Thử Miễn Phí
            </span>
            <h3 className="text-lg font-bold text-white">Bạn muốn học thử trước khi đóng học phí?</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              ENGIXUS cung cấp 3 buổi học thử hoàn toàn miễn phí, bao gồm học cài đặt hệ điều hành Linux và làm quen với công cụ thiết kế vi mạch. Đăng ký tài khoản học viên để kích hoạt học thử ngay lập tức!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-end">
            <button 
              onClick={() => alert("Chương trình trả góp học phí 0%: \n- Kỳ hạn linh hoạt: 3 - 6 - 9 - 12 tháng.\n- Không phát sinh lãi suất ẩn.\n- Liên kết 25+ ngân hàng nội địa.\n\nVui lòng nhắn tin cho trợ lý AI 'ENGIXUS Cute' để nhận mẫu biểu đăng ký trả góp.")}
              className="px-4 py-2.5 bg-slate-950 hover:bg-slate-900 border border-white/10 text-xs font-mono font-bold text-gray-300 rounded-xl transition-all cursor-pointer"
            >
              Xem Chi Tiết Trả Góp
            </button>
            <button 
              onClick={() => onEnroll("Học Thử")}
              className="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-xs font-mono font-bold text-white rounded-xl shadow-lg hover:shadow-indigo-500/20 transition-all cursor-pointer flex items-center justify-center gap-1"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Đăng Ký Học Thử Ngay</span>
            </button>
          </div>
        </div>
      </div>

      {/* FAQ Accordion Section */}
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="text-center mb-10">
          <h3 className="text-xl font-bold text-white flex items-center justify-center gap-2">
            <HelpCircle className="w-5 h-5 text-indigo-400" /> Các Câu Hỏi Thường Gặp (FAQs)
          </h3>
          <p className="text-xs text-gray-400 mt-1">Giải đáp chi tiết các thắc mắc phổ biến của học viên về chương trình học bán dẫn.</p>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div 
                key={idx}
                className="rounded-xl border border-white/5 bg-slate-900/10 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-900/30 transition-colors"
                >
                  <span className="text-xs font-bold text-white leading-relaxed">{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />}
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-white/5 bg-slate-950/40"
                    >
                      <div className="p-5 text-xs text-gray-400 leading-relaxed whitespace-pre-wrap">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
