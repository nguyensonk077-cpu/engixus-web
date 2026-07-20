import React, { useState } from "react";
import { 
  MapPin, Phone, Mail, Clock, ShieldCheck, HeartHandshake, Award, 
  Send, ExternalLink, MessageSquare, Compass, Globe, CheckCircle2 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ContactPageProps {
  language: "vi" | "en" | "zh" | "ko";
}

export default function ContactPage({ language }: ContactPageProps) {
  const [activeCenter, setActiveCenter] = useState<"hn" | "dn" | "hcm">("hn");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    interest: "recruitment",
    message: ""
  });

  const centers = {
    hn: {
      name: language === "vi" ? "Trụ Sở & Lab 1 - Hà Nội" : "Hanoi Headquarters & Lab 1",
      address: "Tầng 5, Tòa nhà TechnoPark, Vinhomes Ocean Park, Gia Lâm, Hà Nội",
      phone: "+84 (024) 7300-8888",
      email: "hanoi.lab@engixus.edu.vn",
      hours: "08:00 - 21:30 (Thứ 2 - Thứ 7)",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.8475510619176!2d105.94073357597148!3d21.0007511888124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135afe6704b2b69%3A0xe54d6fae08f5fc1c!2sTechnoPark%20Tower!5e0!3m2!1svi!2s!4v1700000000000!5m2!1svi!2s",
      coord: "21.0008° N, 105.9412° E",
      image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=600&q=80"
    },
    dn: {
      name: language === "vi" ? "Trung Tâm Nghiên Cứu & Lab 2 - Đà Nẵng" : "Danang R&D Center & Lab 2",
      address: "Tòa nhà FPT Complex, Đường Nam Kỳ Khởi Nghĩa, Ngũ Hành Sơn, Đà Nẵng",
      phone: "+84 (0236) 7300-9999",
      email: "danang.lab@engixus.edu.vn",
      hours: "08:30 - 18:00 (Thứ 2 - Thứ 6)",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3835.7333342080084!2d108.24941327584102!3d15.975471441369528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3142108ecf6f920f%3A0x2da86db3fb730620!2sFPT%20Complex!5e0!3m2!1svi!2s!4v1700000000001!5m2!1svi!2s",
      coord: "15.9755° N, 108.2494° E",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80"
    },
    hcm: {
      name: language === "vi" ? "Cơ Sở Đào Tạo & Lab 3 - TP. Hồ Chí Minh" : "HCMC Training Base & Lab 3",
      address: "Khu Công nghệ cao Quận 9 (SHTP), Đường D1, Thủ Đức, TP. Hồ Chí Minh",
      phone: "+84 (028) 7300-7777",
      email: "hcmc.lab@engixus.edu.vn",
      hours: "08:00 - 21:30 (Thứ 2 - Thứ 7)",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.485458694082!2d106.79975767574246!3d10.850654057813295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317527393437535b%3A0x6b87c7a522a36b3c!2sSaigon%20Hi-Tech%20Park!5e0!3m2!1svi!2s!4v1700000000002!5m2!1svi!2s",
      coord: "10.8507° N, 106.7998° E",
      image: "https://images.unsplash.com/photo-1601524909162-be87252be298?auto=format&fit=crop&w=600&q=80"
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        interest: "recruitment",
        message: ""
      });
    }, 4000);
  };

  const text = {
    vi: {
      title: "Hệ Thống Trụ Sở & Phòng Lab",
      subtitle: "Khám phá không gian thực nghiệm vi mạch hiện đại và kết nối trực tiếp với đội ngũ cố vấn ENGIXUS.",
      contactInfo: "Thông Tin Liên Hệ",
      commitTitle: "Cam Kết Độc Quyền ENGIXUS",
      commitSub: "Bảo chứng uy tín tối thượng cho tương lai nghề nghiệp của học viên",
      partnerInquiry: "Liên Kết Hợp Tác Doanh Nghiệp",
      partnerInquirySub: "Quý doanh nghiệp vui lòng để lại thông tin để thiết lập chương trình đào tạo in-house hoặc tiếp cận hồ sơ kỹ sư xuất sắc.",
      submit: "Gửi Yêu Cầu Liên Hệ",
      thanks: "Cảm ơn bạn! ENGIXUS đã tiếp nhận thông tin và sẽ phản hồi trong vòng 24 giờ làm việc."
    },
    en: {
      title: "HQ & Lab Network Sites",
      subtitle: "Locate our state-of-the-art semiconductor laboratories and get in touch with our expert advisors.",
      contactInfo: "Contact Information",
      commitTitle: "ENGIXUS Sovereign Guarantees",
      commitSub: "Ultimate security benchmarks protecting our students' educational investment",
      partnerInquiry: "Enterprise Partnership & In-House Inquiry",
      partnerInquirySub: "Submit corporate requests for specialized tape-out training, tool evaluation, or direct talent matching pipelines.",
      submit: "Submit Partnership Proposal",
      thanks: "Thank you! Our academic coordinators will reach out within 24 working hours."
    }
  }[language === "vi" ? "vi" : "en"];

  const commitments = [
    {
      icon: <Award className="w-5 h-5 text-indigo-400" />,
      title: language === "vi" ? "100% Cam Kết Việc Làm" : "100% Career Placement Signed",
      desc: language === "vi" 
        ? "Cam kết hoàn trả 100% học phí hoặc đào tạo lại miễn phí nếu học viên hoàn thành khóa học nhưng không nhận được đề xuất phỏng vấn tại ít nhất 3 hãng chip hàng đầu." 
        : "Complete tuition reimbursement if qualified graduates fail to secure official interviews at 3 or more global silicon corporations."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      title: language === "vi" ? "Bản Quyền EDA Thương Mại" : "Licensed Industrial EDA Suites",
      desc: language === "vi" 
        ? "Độc quyền máy chủ giả lập, thực hành trực tiếp trên các bộ công cụ EDA có bản quyền thương mại chuẩn Synopsys, Cadence, Siemens EDA thay vì bản crack." 
        : "Train exclusively on real commercial clusters hosting legal Synopsys, Cadence, and Siemens suites rather than open-source fallbacks."
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-purple-400" />,
      title: language === "vi" ? "Học Bổng Trợ Giá 50%" : "50% Merit Scholarships",
      desc: language === "vi" 
        ? "Học bổng ENGIXUS Elite bảo trợ từ các quỹ vi mạch đối tác giúp giảm thiểu gánh nặng học phí, chấp nhận trả góp 0% qua ngân hàng liên kết." 
        : "Sovereign funding alliances offer up to 50% tuition subsidies for excellent candidates, with 0% interest monthly installment plans."
    }
  ];

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 text-left">
      
      {/* 1. Header Banner */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-mono text-indigo-300 font-bold uppercase tracking-widest">
          ENGIXUS SITES & LAB CONNECTIVITY
        </span>
        <h2 className="mt-4 text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight">
          {text.title}
        </h2>
        <p className="mt-4 text-xs sm:text-sm text-gray-400 leading-relaxed">
          {text.subtitle}
        </p>
      </div>

      {/* 2. Interactive Locations grid & Mock Satellite Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: Buttons & Details */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-[10px] font-mono text-gray-500 uppercase font-bold tracking-widest block">PICK YOUR REGION LAB</span>
            
            <div className="grid grid-cols-3 gap-3">
              {(["hn", "dn", "hcm"] as const).map(key => (
                <button
                  key={key}
                  onClick={() => setActiveCenter(key)}
                  className={`py-3 px-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                    activeCenter === key 
                      ? "bg-indigo-500/10 border-indigo-500 text-white shadow-lg" 
                      : "bg-slate-950/40 border-white/5 text-gray-400 hover:text-white hover:border-white/10"
                  }`}
                >
                  {key === "hn" ? "Hà Nội" : key === "dn" ? "Đà Nẵng" : "TP. HCM"}
                </button>
              ))}
            </div>
          </div>

          {/* Active Center info card */}
          <div className="p-6 rounded-2xl bg-slate-900/30 border border-white/5 space-y-5 text-left flex-grow">
            <div className="inline-flex items-center gap-2 text-[10px] font-mono text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full uppercase font-bold">
              <Compass className="w-3.5 h-3.5" />
              <span>{centers[activeCenter].coord}</span>
            </div>

            <h3 className="text-lg font-bold text-white tracking-tight">{centers[activeCenter].name}</h3>
            
            <div className="space-y-3.5 pt-2 text-xs text-gray-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                <span>{centers[activeCenter].address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{centers[activeCenter].phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-purple-400 flex-shrink-0" />
                <span className="font-mono">{centers[activeCenter].email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{centers[activeCenter].hours}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 flex gap-4">
              <a 
                href={`mailto:${centers[activeCenter].email}`} 
                className="text-[10px] font-mono text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-bold"
              >
                <span>SEND MAIL</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a 
                href={`tel:${centers[activeCenter].phone}`} 
                className="text-[10px] font-mono text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-bold"
              >
                <span>CALL LAB</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Map Embed Container */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 overflow-hidden min-h-[350px] bg-slate-950 relative shadow-2xl">
          {/* We will embed an iframe of Google Maps using referrerPolicy="no-referrer" for absolute stability and compliance! */}
          <iframe 
            src={centers[activeCenter].mapEmbedUrl}
            width="100%" 
            height="100%" 
            style={{ border: 0, minHeight: "350px" }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer"
            title="ENGIXUS Lab Map Location"
            className="w-full h-full grayscale opacity-75 hover:grayscale-0 hover:opacity-90 transition-all duration-300"
          />
        </div>

      </div>

      {/* 3. Commitments Section */}
      <div className="py-16 border-t border-b border-white/5 relative bg-slate-900/20 rounded-3xl p-8 sm:p-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/10 to-transparent pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 space-y-4 text-left">
            <span className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest">
              GUARANTEE BILL OF TRUST
            </span>
            <h3 className="text-2xl font-bold text-white tracking-tight">{text.commitTitle}</h3>
            <p className="text-xs text-gray-400 leading-relaxed">{text.commitSub}</p>
          </div>

          <div className="lg:col-span-8 space-y-6">
            {commitments.map((com, idx) => (
              <div key={idx} className="flex gap-4 p-4 rounded-xl bg-slate-950/60 border border-white/5 hover:border-indigo-500/20 transition-all text-left">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center flex-shrink-0 text-white">
                  {com.icon}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">{com.title}</h4>
                  <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">{com.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Contact Form / Enterprise Partnership */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left column: Slogan, Socials */}
        <div className="lg:col-span-5 space-y-6 text-left">
          <span className="text-[10px] font-mono text-gray-500 uppercase font-bold tracking-widest">CONNECT VIRTUALLY</span>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            {language === "vi" ? "Mạng Lưới Kỹ Sư Toàn Cầu" : "Our International Alumnus"}
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed font-sans">
            {language === "vi"
              ? "Bất kỳ thắc mắc nào về khóa học, tư vấn lộ trình học từ con số 0 hoặc quy trình tape-out vi mạch, bạn đều có thể trò chuyện trực tiếp qua các mạng xã hội chính thức của chúng tôi."
              : "Whether you have questions regarding the basic entry syllabus, tuition credits, or commercial multi-project-wafer tape-out programs, our mentors are active across official platforms."}
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-4 rounded-xl bg-slate-950/60 border border-white/5 hover:border-indigo-500/30 text-left block group"
            >
              <span className="text-[9px] font-mono text-gray-500 block uppercase">PROFESSIONAL NETWORKING</span>
              <span className="text-xs font-bold text-white mt-1 block group-hover:text-indigo-400 transition-colors flex items-center gap-1">
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5 text-gray-500" />
              </span>
            </a>

            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-4 rounded-xl bg-slate-950/60 border border-white/5 hover:border-indigo-500/30 text-left block group"
            >
              <span className="text-[9px] font-mono text-gray-500 block uppercase">STUDENT DISCUSSION HUB</span>
              <span className="text-xs font-bold text-white mt-1 block group-hover:text-indigo-400 transition-colors flex items-center gap-1">
                <span>Facebook Page</span>
                <ExternalLink className="w-3.5 h-3.5 text-gray-500" />
              </span>
            </a>

            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-4 rounded-xl bg-slate-950/60 border border-white/5 hover:border-indigo-500/30 text-left block group"
            >
              <span className="text-[9px] font-mono text-gray-500 block uppercase">EDA SCRIPTS PLATFORM</span>
              <span className="text-xs font-bold text-white mt-1 block group-hover:text-indigo-400 transition-colors flex items-center gap-1">
                <span>GitHub Workspace</span>
                <ExternalLink className="w-3.5 h-3.5 text-gray-500" />
              </span>
            </a>

            <a 
              href="https://discord.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-4 rounded-xl bg-slate-950/60 border border-white/5 hover:border-indigo-500/30 text-left block group"
            >
              <span className="text-[9px] font-mono text-gray-500 block uppercase">24/7 LIVE VERILOG DISCUSSION</span>
              <span className="text-xs font-bold text-white mt-1 block group-hover:text-indigo-400 transition-colors flex items-center gap-1">
                <span>Discord Community</span>
                <ExternalLink className="w-3.5 h-3.5 text-gray-500" />
              </span>
            </a>
          </div>
        </div>

        {/* Right column: Form */}
        <div className="lg:col-span-7 bg-slate-950/50 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl relative text-left">
          <AnimatePresence mode="wait">
            {!formSubmitted ? (
              <motion.form 
                key="form"
                onSubmit={handleSubmit} 
                className="space-y-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">{text.partnerInquiry}</h3>
                  <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">{text.partnerInquirySub}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest block">Họ và Tên / Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Dr. Nguyen Van A"
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 transition-colors font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest block">Đơn Vị / Company / University</label>
                    <input 
                      type="text" 
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="e.g. Synopsys Vietnam"
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 transition-colors font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest block">Email liên hệ / Business Email</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. partner@synopsys.com"
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 transition-colors font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest block">Số Điện Thoại / Phone</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +84 901 234 567"
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 transition-colors font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest block">Nội dung hợp tác / Cooperation Purpose</label>
                  <select 
                    name="interest"
                    value={formData.interest}
                    onChange={handleInputChange}
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 transition-colors font-sans"
                  >
                    <option value="recruitment">Đăng ký tuyển dụng Kỹ sư tốt nghiệp ENGIXUS</option>
                    <option value="inhouse">Đào tạo In-house & Hợp tác học thuật</option>
                    <option value="eda">Tài trợ license phần mềm EDA thương mại</option>
                    <option value="other">Ý kiến đóng góp khác</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest block">Chi Tiết Yêu Cầu / Message Description</label>
                  <textarea 
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Quý đối tác vui lòng ghi rõ số lượng nhân sự hoặc yêu cầu đề cương cụ thể..."
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 transition-colors font-sans resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 rounded-xl text-xs font-bold text-white transition-all hover:shadow-lg hover:shadow-indigo-500/20 active:scale-98 flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{text.submit}</span>
                </button>
              </motion.form>
            ) : (
              <motion.div 
                key="thanks"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="py-12 flex flex-col items-center justify-center text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/10 animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="max-w-md space-y-2">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">SUBMITTED SUCCESSFULLY</h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">
                    {text.thanks}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
