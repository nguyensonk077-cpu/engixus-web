import React, { useState } from "react";
import { 
  Users, Briefcase, FileText, Calendar, Compass, ArrowUpRight, CheckCircle2, Star, Sparkles, X, ShieldAlert 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ServiceItem {
  id: string;
  icon: React.ReactNode;
  name: string;
  price: string;
  desc: string;
  deliverables: string[];
  duration: string;
  rating: number;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "mentor-11",
    icon: <Users className="w-5 h-5" />,
    name: "Mentor 1-1 (Kèm Cặp Kỹ Thuật Riêng Tư)",
    price: "Theo giờ / Tháng",
    desc: "Học tập trực tiếp cùng Senior Engineer từ Samsung Foundry, Synopsys. Sửa lỗi code Verilog, tối ưu cấu trúc UVM hay layout thiết kế vật lý dự án cá nhân.",
    deliverables: [
      "Giải đáp code & thiết kế trực tiếp qua Meet / Zoom",
      "Hỗ trợ gỡ lỗi (debug) mô phỏng Synopsys VCS, Verdi",
      "Định hướng dự án tốt nghiệp hoặc dự án cá nhân (tapeout)",
      "Giải đáp thắc mắc tài liệu kỹ thuật nâng cao"
    ],
    duration: "Linh hoạt (1h/buổi)",
    rating: 4.9
  },
  {
    id: "career-coaching",
    icon: <Compass className="w-5 h-5" />,
    name: "Career Coaching (Định Hướng Sự Nghiệp)",
    price: "Miễn Phí Cho Học Viên",
    desc: "Tìm hiểu xu hướng tuyển dụng ngành Bán dẫn tại Việt Nam, Hàn Quốc, Đài Loan và cách thăng tiến từ Kỹ sư thiết kế lên Principal Architect.",
    deliverables: [
      "Đánh giá năng lực chuyên môn hiện tại",
      "Hoạt động lộ trình học tập tối ưu với điểm xuất phát riêng",
      "Kết nối các vị trí hot tại FPT Semiconductor, Viettel, Marvell",
      "Tư vấn xin học bổng sau đại học (Thạc sĩ/Tiến sĩ) Hàn Quốc"
    ],
    duration: "45 phút/buổi",
    rating: 4.8
  },
  {
    id: "cv-review",
    icon: <FileText className="w-5 h-5" />,
    name: "CV Review & ATS Optimization (Chuẩn Hóa CV)",
    price: "Hỗ trợ học viên miễn phí",
    desc: "Tinh chỉnh CV kỹ sư phần cứng làm nổi bật các dự án mô phỏng RTL, các thông số thiết kế vật lý, vượt qua màng lọc ATS của các tập đoàn đa quốc gia.",
    deliverables: [
      "Soạn CV chuẩn chuyên ngành Bán dẫn tiếng Anh/Hàn/Trung",
      "Tối ưu mô tả dự án (Sử dụng chỉ số tần số clock, diện tích chip, năng lượng)",
      "Đóng gói Git link chứng thực mã nguồn Verilog sạch đẹp",
      "Đánh giá và viết thư giới thiệu cá nhân từ Mentor uy tín"
    ],
    duration: "Xử lý trong 48 giờ",
    rating: 4.9
  },
  {
    id: "mock-interview",
    icon: <Calendar className="w-5 h-5" />,
    name: "Mock Interview (Phỏng Vấn Thử Áp Lực)",
    price: "Hỗ trợ học viên miễn phí",
    desc: "Trải nghiệm kỳ phỏng vấn kỹ thuật thực tế với bộ câu hỏi chuẩn từ Samsung, Synopsys, Marvell, Amkor. Rèn luyện phản xạ vẽ mạch trên bảng trắng.",
    deliverables: [
      "2 buổi phỏng vấn (1 buổi kỹ thuật thiết kế, 1 buổi hành vi)",
      "Bộ câu hỏi về Setup/Hold time, CDC, FIFO, OOP, UVM",
      "Nhận xét chi tiết điểm mạnh, điểm yếu kèm barem điểm chuẩn",
      "Định hướng cách trả lời khi gặp câu hỏi hóc búa chưa biết"
    ],
    duration: "60 phút/buổi",
    rating: 5.0
  },
  {
    id: "internship-support",
    icon: <Briefcase className="w-5 h-5" />,
    name: "Internship Support (Bảo Trợ Thực Tập)",
    price: "Cam kết đầu ra",
    desc: "Đồng hành cùng học viên ứng tuyển các chương trình thực tập sinh vi mạch tại các đối tác liên kết của ENGIXUS.",
    deliverables: [
      "Cung cấp danh sách các vị trí thực tập độc quyền",
      "Bảo lãnh chuyên môn trực tiếp tới bộ phận tuyển dụng kỹ thuật",
      "Hỗ trợ giải đáp kiến thức trong suốt 3 tháng thực tập đầu tiên",
      "Hướng dẫn viết báo cáo thực tập đạt điểm xuất sắc"
    ],
    duration: "Trọn vẹn kỳ thực tập",
    rating: 4.7
  },
  {
    id: "company-connection",
    icon: <ArrowUpRight className="w-5 h-5" />,
    name: "Company Connection (Cầu Nối Doanh Nghiệp)",
    price: "Hợp tác đào tạo",
    desc: "Chuyển giao nguồn nhân lực chất lượng cao, thiết kế các chương trình đào tạo may đo (customized) theo yêu cầu kỹ thuật riêng của từng doanh nghiệp.",
    deliverables: [
      "Kết nối tuyển dụng Headhunter chuyên nghiệp",
      "Tổ chức hội thảo công nghệ, TechTalk định kỳ",
      "Cung cấp chương trình đào tạo nâng cao năng lực kỹ sư (Up-skilling)",
      "Đánh giá độc lập trình độ ứng viên tuyển dụng đầu vào"
    ],
    duration: "Ký kết dài hạn",
    rating: 4.9
  }
];

export default function ServicesSection({ language }: { language: "vi" | "en" | "zh" | "ko" }) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", note: "" });
  const [isBooked, setIsBooked] = useState(false);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("Vui lòng điền tên và email của bạn!");
      return;
    }
    setIsBooked(true);
    setTimeout(() => {
      setIsBooked(false);
      setSelectedService(null);
      setFormData({ name: "", email: "", phone: "", note: "" });
      alert("Đăng ký thành công! Mentor của ENGIXUS sẽ liên hệ với bạn trong vòng 12h tới qua email/số điện thoại.");
    }, 1500);
  };

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 font-mono text-xs border border-indigo-500/20 uppercase tracking-widest">
          {language === "vi" ? "Dịch Vụ Đồng Hành Toàn Diện" : "Premium Support Services"}
        </span>
        <h2 className="mt-4 text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
          Dịch Vụ <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Độc Quyền</span> Học Viên
        </h2>
        <p className="mt-4 text-sm text-gray-400 leading-relaxed">
          {language === "vi"
            ? "Chúng tôi không chỉ dạy học, chúng tôi đồng hành trọn đời từ lúc bạn chưa biết gì về silicon cho đến khi bạn nhận được offer chính thức từ Samsung, Synopsys, Marvell, Bosch."
            : "We go beyond lectures. We offer end-to-end career guidance to secure high-paying engineering roles in leading design houses."}
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES_DATA.map((service) => (
          <div 
            key={service.id}
            className="group relative rounded-2xl border border-white/5 bg-slate-900/20 p-6 flex flex-col justify-between hover:border-indigo-500/30 transition-all duration-300 shadow-xl hover:shadow-indigo-500/5 cursor-pointer"
            onClick={() => setSelectedService(service)}
          >
            {/* Hover highlight glow */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            <div className="space-y-4">
              {/* Header icon and price */}
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
                  {service.icon}
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-300 text-[10px] font-mono font-bold border border-indigo-500/20">
                  {service.price}
                </span>
              </div>

              {/* Text */}
              <div className="space-y-2">
                <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors">{service.name}</h3>
                <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">{service.desc}</p>
              </div>

              {/* Highlights deliverables */}
              <ul className="space-y-1.5 border-t border-white/5 pt-3">
                {service.deliverables.slice(0, 3).map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-[11px] text-gray-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action text link */}
            <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono font-bold text-gray-400 group-hover:text-indigo-400 transition-colors">
              <span className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{service.rating} Rating</span>
              </span>
              <span className="flex items-center gap-1">
                <span>Đặt lịch tư vấn</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </div>

          </div>
        ))}
      </div>

      {/* Booking Dialog Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg rounded-2xl bg-[#0c0e21] border border-indigo-500/30 p-6 md:p-8 shadow-2xl overflow-y-auto max-h-[90vh] scrollbar-thin"
            >
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-900 border border-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-6">
                <div>
                  <span className="px-2.5 py-0.5 rounded bg-indigo-500/10 text-indigo-300 font-mono text-[10px] font-bold border border-indigo-500/20">
                    {selectedService.price}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-pink-400" /> {selectedService.name}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">{selectedService.desc}</p>
                </div>

                {/* Deliverables detail list */}
                <div className="bg-slate-950/50 p-4 rounded-xl border border-white/5 space-y-3">
                  <h4 className="text-xs font-mono font-bold text-gray-300 uppercase tracking-wide">Quyền lợi chi tiết bao gồm:</h4>
                  <ul className="space-y-2 text-xs text-gray-300">
                    {selectedService.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Booking Form */}
                <form onSubmit={handleBook} className="space-y-3">
                  <h4 className="text-xs font-mono font-bold text-gray-300 uppercase tracking-wide">Nhập thông tin đăng ký tư vấn</h4>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Họ & Tên</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-3 py-2 bg-slate-900/60 border border-white/10 rounded-xl text-xs text-white focus:border-indigo-500 outline-none"
                        placeholder="Nguyen Van A"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Email liên hệ</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-3 py-2 bg-slate-900/60 border border-white/10 rounded-xl text-xs text-white focus:border-indigo-500 outline-none"
                        placeholder="a@gmail.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Số điện thoại (Zalo)</label>
                    <input 
                      type="text" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-3 py-2 bg-slate-900/60 border border-white/10 rounded-xl text-xs text-white focus:border-indigo-500 outline-none"
                      placeholder="037xxxxxxx"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Lời nhắn / Ghi chú kỹ thuật cần hỗ trợ</label>
                    <textarea 
                      value={formData.note}
                      onChange={(e) => setFormData({...formData, note: e.target.value})}
                      className="w-full px-3 py-2 bg-slate-900/60 border border-white/10 rounded-xl text-xs text-white focus:border-indigo-500 outline-none h-16 resize-none"
                      placeholder="Ghi rõ khung giờ rảnh hoặc link đồ án muốn review..."
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-600 font-mono font-bold text-xs text-white rounded-xl shadow-lg transition-all cursor-pointer mt-2"
                  >
                    GỬI ĐĂNG KÝ NGAY
                  </button>
                </form>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
