import React, { useState, useEffect } from "react";
import { 
  Cpu, Award, ShieldCheck, ArrowUpRight, ChevronRight, Play, Sparkles, 
  TrendingUp, Users, Zap, Compass, Globe, Briefcase, FileCheck, CheckCircle, 
  ChevronLeft, X, Heart, Eye, Database, Code, Activity, Network, ChevronDown, Plus, Minus, HelpCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import SemiconductorBackground from "./SemiconductorBackground";
import HeroVideoPanel from "./HeroVideoPanel";

interface HomeLandingProps {
  language: "vi" | "en" | "zh" | "ko";
  onNavigate: (page: string, id?: string) => void;
}

// Custom Counter component for Student Achievements
function Counter({ value, suffix = "", duration = 1500 }: { value: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 10);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / incrementTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return (
    <span className="font-sans font-black tracking-tight">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function HomeLanding({ language, onNavigate }: HomeLandingProps) {
  const [activeLightbox, setActiveLightbox] = useState<number | null>(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Content dictionary for multilingual support
  const text = {
    vi: {
      tagline: "Kỷ Nguyên Bán Dẫn Toàn Cầu",
      title: "Kiến Tạo Tương Lai",
      titleAccent: "Thiết Kế Vi Mạch",
      desc: "ENGIXUS là học viện đào tạo thiết kế chip bán dẫn chuyên nghiệp đạt chuẩn Samsung Foundry và TSMC. Chúng tôi kết nối tri thức kỹ nghệ thực chiến đỉnh cao từ Hàn Quốc, Đài Loan và Thung lũng Silicon đến các kỹ sư tương lai.",
      exploreBtn: "Khám phá Academy",
      sandboxBtn: "Vào phòng Lab",
      aboutSecTitle: "Tìm hiểu Ngành Bán dẫn",
      aboutSecSub: "Hành trình từ hạt cát Thạch anh đến bộ vi xử lý AI mạnh mẽ nhất thế giới",
      whyTitle: "Tại sao chọn Công nghệ Bán dẫn?",
      whySub: "Lĩnh vực công nghệ đỉnh cao sở hữu mức đãi ngộ và tiềm năng tăng trưởng không giới hạn",
      ecosystemTitle: "Chuỗi Giá Trị Bán Dẫn Toàn Cầu",
      ecosystemSub: "Sự phân vai địa chính trị của các cường quốc công nghệ lõi",
      partnerTitle: "Liên Minh Công Nghệ & Đối Tác",
      partnerSub: "Môi trường đào tạo sử dụng bản quyền EDA và tiêu chuẩn đóng gói quốc tế",
      achieveTitle: "Cột Mốc Tự Hào",
      achieveSub: "Những con số biết nói bảo chứng cho chất lượng giảng dạy tại ENGIXUS",
      galleryTitle: "Thư Viện Thực Nghiệm",
      gallerySub: "Hình ảnh chân thực tại các phòng Fab sạch, phòng thực hành FPGA và trung tâm nghiên cứu",
      videoTitle: "Góc Nhìn Chuyên Gia",
      videoSub: "Lắng nghe chia sẻ từ các Mentor lão luyện và những buổi seminar công nghệ chuyên sâu",
      ctaTitle: "Sẵn Sàng Trở Thành Kỹ Sư Vi Mạch Thực Thụ?",
      ctaDesc: "Đăng ký hôm nay để nhận học bổng ENGIXUS Elite lên đến 50% học phí và cơ hội kết nối việc làm trực tiếp với các hãng chip hàng đầu.",
      ctaBtn: "Bắt Đầu Ngay Hôm Nay"
    },
    en: {
      tagline: "GLOBAL SEMICONDUCTOR EPOCH",
      title: "Architecting the Future of",
      titleAccent: "Silicon & AI Chips",
      desc: "ENGIXUS is a premium semiconductor academy aligned with Samsung Foundry and TSMC standards. We bridge state-of-the-art silicon expertise from Seoul, Hsinchu, and Silicon Valley directly to emerging designers.",
      exploreBtn: "Explore Programs",
      sandboxBtn: "Access Lab Sandbox",
      aboutSecTitle: "Understanding Semiconductor",
      aboutSecSub: "The journey from raw Quartz sand to the world's most advanced AI processors",
      whyTitle: "Why Choose Semiconductor Engineering?",
      whySub: "The apex engineering field offering unprecedented compensation and career longevity",
      ecosystemTitle: "Global Semiconductor Value Chain",
      ecosystemSub: "Geopolitical layout and division of labor among core technology superpowers",
      partnerTitle: "Silicon Alliance & Enterprise Partners",
      partnerSub: "Leveraging licensed EDA toolsets and industrial physical design constraints",
      achieveTitle: "Empowering Millestones",
      achieveSub: "Real-time metrics validating ENGIXUS training quality globally",
      galleryTitle: "Experimental Gallery",
      gallerySub: "Real snapshots of silicon cleanrooms, FPGA simulation blocks, and testbenches",
      videoTitle: "Expert Insights & Lectures",
      videoSub: "Watch seminar previews, lab demos, and lessons hosted by elite mentors",
      ctaTitle: "Ready to Become an IC Design Engineer?",
      ctaDesc: "Enroll today to secure up to 50% ENGIXUS Elite scholarship and direct recruitment access to global semiconductor designers.",
      ctaBtn: "Start Your Journey"
    }
  }[language === "vi" ? "vi" : "en"];

  const faqData = [
    {
      q: language === "vi" 
        ? "ENGIXUS là gì?" 
        : "What is ENGIXUS?",
      a: language === "vi"
        ? "ENGIXUS là Học viện Đào tạo Thiết kế Vi mạch chuyên nghiệp hàng đầu, được xây dựng theo tiêu chuẩn công nghiệp toàn cầu nhằm thu hẹp khoảng cách giữa lý thuyết học thuật và thực tiễn sản xuất bán dẫn."
        : "ENGIXUS is a leading professional IC design academy built to global industrial standards, bridging the gap between academic theory and real-world semiconductor fabrication."
    },
    {
      q: language === "vi"
        ? "Tôi không có nền tảng phần cứng/điện tử có học được không?"
        : "Can I learn without a hardware/electronics background?",
      a: language === "vi"
        ? "Có! Lộ trình 9 bước của chúng tôi được thiết kế từ con số 0 (bắt đầu bằng môn Digital Logic & Fundamentals). Bạn sẽ được trang bị đầy đủ kiến thức cơ sở trước khi đi sâu vào thiết kế RTL nâng cao hay kiểm thử UVM."
        : "Yes! Our 9-step roadmap starts from absolute scratch (beginning with Digital Logic & Fundamentals). You will be fully equipped with fundamental concepts before advancing to RTL design or UVM verification."
    },
    {
      q: language === "vi"
        ? "Học phí tại ENGIXUS có chính sách hỗ trợ hay trả góp không?"
        : "Are there tuition support or installment options at ENGIXUS?",
      a: language === "vi"
        ? "ENGIXUS cam kết đồng hành cùng học viên bằng cách cung cấp các gói học bổng Elite lên đến 50% học phí, hỗ trợ chia nhỏ đợt đóng học phí hoặc thanh toán trả góp 0% lãi suất thông qua liên kết ngân hàng."
        : "ENGIXUS is committed to student support, offering Elite scholarships covering up to 50% of tuition, flexible payment split options, and 0% interest monthly installment packages."
    },
    {
      q: language === "vi"
        ? "Môi trường thực hành Lab của ENGIXUS hoạt động thế nào?"
        : "How does the ENGIXUS Lab environment work?",
      a: language === "vi"
        ? "Chúng tôi cung cấp phòng Lab ảo tương tác (EDA simulation Sandbox) hoạt động trực tiếp trên trình duyệt, cho phép bạn thiết kế mạch logic, giả lập sơ đồ Karnaugh, bộ cộng hay FSM trực quan mà không cần cài đặt phần mềm phức tạp."
        : "We provide an interactive virtual simulation lab (EDA Sandbox) running directly in your browser. You can design logic circuits, simulate Karnaugh maps, adders, or FSMs visually without complex software installations."
    },
    {
      q: language === "vi"
        ? "Học viên sau khi tốt nghiệp có cơ hội việc làm thế nào?"
        : "What are the job opportunities for graduates?",
      a: language === "vi"
        ? "ENGIXUS sở hữu mạng lưới liên minh đối tác rộng khắp với các hãng chip lớn như Synopsys, Samsung, Intel, CoAsia và Ampere. Học viên xuất sắc được cam kết giới thiệu phỏng vấn trực tiếp và hỗ trợ hoàn thiện CV chuyên nghiệp."
        : "ENGIXUS has an extensive partner network with top silicon companies like Synopsys, Samsung, Intel, CoAsia, and Ampere. Qualified graduates receive direct interview referrals and professional CV coaching."
    }
  ];

  // 2. About Semiconductor - alternating data
  const aboutItems = [
    {
      title: language === "vi" ? "01. Khởi nguồn từ Cát Thạch Anh" : "01. Silica Inception",
      desc: language === "vi" 
        ? "Cát thạch anh (SiO2) được nung chảy ở nhiệt độ 2000°C và tinh luyện đạt độ thuần khiết tuyệt đối 99.9999999% (9 con số 9). Từ khối silicon đơn tinh thể này, các wafer siêu mỏng cỡ nanomet được cắt lát tỉ mỉ làm đế vững chắc cho hàng tỷ bóng bán dẫn hoạt động." 
        : "Quartz sand is melted at 2000°C and refined to a pristine 99.9999999% mono-crystalline silicon ingot. From this, ultra-thin nanometer silicon wafers are sliced to serve as the physical bedrock for billions of transistors.",
      img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      tag: "Silicon Wafer"
    },
    {
      title: language === "vi" ? "02. Giới hạn Quang khắc EUV" : "02. The Lithography Frontier",
      desc: language === "vi"
        ? "Quang khắc cực tím cực ngắn (EUV) sử dụng các bước sóng ánh sáng 13.5nm phản xạ qua hệ thống thấu kính gương Zeiss siêu phẳng để in các sơ đồ mạch logic phức tạp lên wafer. Đây là công nghệ độc quyền kiểm soát giới hạn vật lý của chip bán dẫn thế hệ mới."
        : "Extreme Ultraviolet (EUV) lithography reflects 13.5nm light waves through ultra-flat Zeiss mirrors to print complex circuitry onto wafers, driving physical chip boundaries to sub-2nm nodes.",
      img: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80",
      tag: "Cleanroom ASML"
    },
    {
      title: language === "vi" ? "03. Thiết kế Vật lý & Đúc Chip" : "03. Design & Tape-out",
      desc: language === "vi"
        ? "Trước khi được sản xuất tại Fab (nhà máy đúc chip), các kỹ sư sử dụng các công cụ EDA để vẽ sơ đồ RTL, giả lập timing và kiểm tra quy tắc vật lý (DRC). Sau khi hoàn thiện, file GDSII được gửi đến TSMC hoặc Samsung để 'tape-out' ra đời silicon thật."
        : "Before fabrication, physical layout engineers leverage EDA tools to draft RTL, optimize timing paths, and run DRC. Once compliance is signed off, the GDSII package is dispatched to TSMC/Samsung for physical tape-out.",
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      tag: "GDSII Tape-out"
    }
  ];

  // 3. Why Semiconductor Cards
  const whyCards = [
    {
      icon: <TrendingUp className="w-6 h-6 text-indigo-400" />,
      title: language === "vi" ? "Thu nhập Thượng lưu" : "Premium Compensation",
      desc: language === "vi" 
        ? "Mức lương kỹ sư vi mạch luôn nằm trong top cao nhất ngành công nghệ, tăng nhanh theo số lượng tape-out thành công." 
        : "IC design salaries consistently lead tech industry ranks, scaling exponentially with tape-out experiences.",
      illustration: "bg-indigo-500/5 text-indigo-300"
    },
    {
      icon: <Users className="w-6 h-6 text-emerald-400" />,
      title: language === "vi" ? "Khát nhân lực Toàn cầu" : "Global Labor Deficit",
      desc: language === "vi" 
        ? "Hụt nghiêm trọng hàng trăm nghìn kỹ sư chất lượng cao tại Mỹ, Đài Loan, Hàn Quốc và làn sóng săn đón nhân tài tại Việt Nam." 
        : "A massive worldwide deficit of skilled designers is driving aggressive headhunting from USA, Taiwan, S. Korea, and Vietnam.",
      illustration: "bg-emerald-500/5 text-emerald-300"
    },
    {
      icon: <Zap className="w-6 h-6 text-purple-400" />,
      title: language === "vi" ? "Công nghệ Lõi tối thượng" : "Apex Core Technology",
      desc: language === "vi" 
        ? "Bán dẫn là nền tảng của mọi công nghệ: từ smartphone, xe điện thông minh đến siêu máy tính lượng tử." 
        : "Chips form the ultimate geopolitical platform powering autonomous EVs, hyper-scale datacenters, and modern smartphones.",
      illustration: "bg-purple-500/5 text-purple-300"
    },
    {
      icon: <Compass className="w-6 h-6 text-amber-400" />,
      title: language === "vi" ? "Kỷ nguyên Bùng nổ AI Chip" : "AI Hardware Boom",
      desc: language === "vi" 
        ? "Nhu cầu khổng lồ về kiến trúc xử lý tensor, chip đồ họa tăng tốc AI (GPU, NPU) mở ra kỷ nguyên vàng mới." 
        : "Explosive demand for tensor architectures, hardware accelerator engines, and dedicated NPUs/GPUs drives a new golden age.",
      illustration: "bg-amber-500/5 text-amber-300"
    },
    {
      icon: <Briefcase className="w-6 h-6 text-rose-400" />,
      title: language === "vi" ? "Cơ hội Đại tập đoàn" : "Fortune 500 Placement",
      desc: language === "vi" 
        ? "Dễ dàng ứng tuyển vào các 'gã khổng lồ' Samsung, Intel, Synopsys, Marvell, Ampere Computing với mạng lưới giới thiệu từ ENGIXUS." 
        : "Unlocks careers at Samsung, Intel, Synopsys, Marvell, and Ampere through our verified industrial recruitment networks.",
      illustration: "bg-rose-500/5 text-rose-300"
    }
  ];

  // 4. Global Ecosystem Timeline
  const timelineData = [
    {
      year: "USA",
      title: language === "vi" ? "Kiến trúc & Sáng chế Lõi" : "Silicon IP & Architecture",
      desc: language === "vi" ? "Nắm giữ kiến trúc tập lệnh (ISA), phần mềm thiết kế EDA cốt lõi (Synopsys, Cadence) và các bằng sáng chế chip bán dẫn quan trọng nhất thế giới." : "Dominates chip system architecture (ARM, x86, RISC-V), core EDA engineering suites, and critical physical silicon IPs.",
      icon: <Cpu className="w-5 h-5 text-indigo-400" />
    },
    {
      year: "Taiwan",
      title: language === "vi" ? "Thủ phủ Đúc chip (Foundry Hub)" : "Leading Foundry Manufacturing",
      desc: language === "vi" ? "TSMC sản xuất hơn 60% sản lượng chip thế giới và nắm giữ 90% công nghệ chế tạo bán dẫn tiên tiến nhất dưới 3nm." : "TSMC leads over 60% of total worldwide foundry outputs and holds over 90% of sub-3nm node fabrication technologies.",
      icon: <Network className="w-5 h-5 text-emerald-400" />
    },
    {
      year: "S. Korea",
      title: language === "vi" ? "Đế chế Bộ nhớ siêu cao" : "High-Bandwidth Memory Empire",
      desc: language === "vi" ? "Samsung & SK Hynix làm chủ hơn 70% thị phần DRAM, NAND Flash toàn cầu và dắt đầu công nghệ bộ nhớ băng thông rộng HBM3e cho AI." : "Samsung and SK Hynix control over 70% of DRAM/NAND Flash global market shares, leading advanced HBM3e for AI stacks.",
      icon: <Database className="w-5 h-5 text-purple-400" />
    },
    {
      year: "Japan",
      title: language === "vi" ? "Vật liệu & Thiết bị Quang học" : "Specialized Materials & Optics",
      desc: language === "vi" ? "Cung cấp hơn 50% hóa chất, photoresist đặc chủng và hệ thống gương Zeiss quang học, thiết bị đo lường kiểm định tối mật." : "Supplies over 50% of advanced photoresists, specialized chemicals, Zeiss optical components, and silicon wafer testers.",
      icon: <Compass className="w-5 h-5 text-amber-400" />
    },
    {
      year: "China",
      title: language === "vi" ? "Đóng gói & Linh kiện logic" : "Assembly & Power Semiconductors",
      desc: language === "vi" ? "Nơi tập trung các nhà máy đóng gói, kiểm thử (OSAT) lớn nhất thế giới, đồng thời dẫn đầu chip GaN, SiC công suất cao cho xe điện." : "Hosts the world's largest OSAT testing hubs and leads high-power GaN/SiC semiconductor components for smart EVs.",
      icon: <Zap className="w-5 h-5 text-rose-400" />
    },
    {
      year: "Vietnam",
      title: language === "vi" ? "Mắt xích Thiết kế mới" : "Emerging Global IC Talent",
      desc: language === "vi" ? "Quốc gia tăng trưởng nhân lực thiết kế vi mạch nhanh nhất Đông Nam Á, thu hút hàng loạt trung tâm R&D lớn từ Synopsys, Marvell." : "The fastest-growing semiconductor design ecosystem in ASEAN, hosting world-class R&D hubs of Marvell, Synopsys, and Intel.",
      icon: <Globe className="w-5 h-5 text-teal-400" />
    }
  ];

  // 5. Partner Badge Data (text-based for high fidelity & styling)
  const partnerBadges = [
    { name: "TSMC", sub: "Taiwan Foundry", color: "text-rose-400 border-rose-500/20 bg-rose-500/5" },
    { name: "SAMSUNG", sub: "Foundry & Memory", color: "text-blue-400 border-blue-500/20 bg-blue-500/5" },
    { name: "INTEL", sub: "Fab & Client CPU", color: "text-sky-400 border-sky-500/20 bg-sky-500/5" },
    { name: "SYNOPSYS", sub: "EDA / IP Lead", color: "text-purple-400 border-purple-500/20 bg-purple-500/5" },
    { name: "CADENCE", sub: "EDA Tool Suite", color: "text-indigo-400 border-indigo-500/20 bg-indigo-500/5" },
    { name: "SIEMENS EDA", sub: "Physical Verification", color: "text-teal-400 border-teal-500/20 bg-teal-500/5" },
    { name: "NVIDIA", sub: "GPU / AI Compute", color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5" },
    { name: "QUALCOMM", sub: "Mobile Snapdragon", color: "text-amber-400 border-amber-500/20 bg-amber-500/5" },
    { name: "ARM", sub: "RISC ISA Lead", color: "text-red-400 border-red-500/20 bg-red-500/5" },
    { name: "MEDIATEK", sub: "AP Architecture", color: "text-orange-400 border-orange-500/20 bg-orange-500/5" }
  ];

  // 7. Gallery Images with titles for lightbox
  const galleryImages = [
    {
      url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
      title: language === "vi" ? "Kiểm tra Silicon Wafer" : "Silicon Wafer Inspection",
      tag: "Wafer Lab",
      colSpan: "md:col-span-1"
    },
    {
      url: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=600&q=80",
      title: language === "vi" ? "Phòng Sạch Fab Siêu Vi Mạch" : "Cleanroom Lithography Suite",
      tag: "Class 10 Fab",
      colSpan: "md:col-span-2"
    },
    {
      url: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=600&q=80",
      title: language === "vi" ? "Hệ thống Bo Mạch FPGA Artix-7" : "FPGA Development Board Test",
      tag: "FPGA Sandbox",
      colSpan: "md:col-span-2"
    },
    {
      url: "https://images.unsplash.com/photo-1518481612222-68bbe828ecd1?auto=format&fit=crop&w=600&q=80",
      title: language === "vi" ? "Mô Phỏng Sóng Tín Hiệu Số" : "Digital Waveform Analysis",
      tag: "EDA Analyzer",
      colSpan: "md:col-span-1"
    },
    {
      url: "https://images.unsplash.com/photo-1601524909162-be87252be298?auto=format&fit=crop&w=600&q=80",
      title: language === "vi" ? "Dán Chân Chip Bán Dẫn MCM" : "Multi-Chip Module Bond",
      tag: "Packaging Hub",
      colSpan: "md:col-span-1"
    },
    {
      url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80",
      title: language === "vi" ? "Hệ thống Siêu Tính Toán GPU" : "AI Supercomputing Clusters",
      tag: "AI Tensor Server",
      colSpan: "md:col-span-2"
    }
  ];

  // 8. Video section mock database for carousel
  const videoHubData = [
    {
      title: language === "vi" ? "Hành Trình Chinh Phục Thiết Kế Chip Bán Dẫn" : "The Journey into Silicon Engineering",
      desc: language === "vi" ? "Buổi chia sẻ từ cố vấn trưởng kiêm Cựu Kỹ sư Samsung Foundry về quy trình thiết kế chip vật lý thực tế." : "An exclusive overview of advanced physical chip design pipelines from ex-Samsung designers.",
      speaker: "Dr. Nguyen Minh Son",
      thumbnail: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: language === "vi" ? "Giả lập Sóng Tín hiệu Waveform & RTL Debugging" : "Waveform Simulation & RTL Debugging",
      desc: language === "vi" ? "Hướng dẫn cấu hình testbench ngẫu nhiên Verilog và phân tích giản đồ xung clock logic." : "Syllabus preview: configure randomized testbenches in Verilog and analyze active clock domains.",
      speaker: "Le Hoang Nam, M.Sc.",
      thumbnail: "https://images.unsplash.com/photo-1518481612222-68bbe828ecd1?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: language === "vi" ? "Kiến trúc Bộ nhớ HBM3e cho máy chủ GPU AI" : "Memory Architecture for AI Accelerators",
      desc: language === "vi" ? "Tìm hiểu kiến trúc 3D stacking và silicon interposer kết nối bộ nhớ băng thông cao trong AI accelerators." : "Exploring 3D stacking silicon interposers and high-bandwidth interconnects in AI compute clusters.",
      speaker: "Prof. Kim Jae-Hyun",
      thumbnail: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="space-y-0 text-left">
      
      {/* 1. Hero Section */}
      <section id="hero" className="relative min-h-[90vh] flex items-center pt-20 pb-16 overflow-hidden">
        <SemiconductorBackground />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-mono text-indigo-300 font-bold uppercase tracking-wider">
              <Cpu className="w-3.5 h-3.5 text-indigo-400" />
              <span>{text.tagline}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
              {text.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400">{text.titleAccent}</span>
            </h1>
            
            <p className="text-sm sm:text-base text-gray-300 max-w-xl leading-relaxed">
              {text.desc}
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg border-t border-white/5">
              <div>
                <div className="text-2xl font-bold text-white tracking-tight">10+</div>
                <div className="text-[10px] font-mono text-gray-400 uppercase mt-0.5">CHƯƠNG TRÌNH</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-indigo-400 tracking-tight">100%</div>
                <div className="text-[10px] font-mono text-gray-400 uppercase mt-0.5">CHỨNG CHỈ ĐỘC QUYỀN</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-400 tracking-tight">24/7</div>
                <div className="text-[10px] font-mono text-gray-400 uppercase mt-0.5">LAB GIẢ LẬP SÓNG</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => onNavigate("courses")}
                className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-sm font-bold text-white rounded-xl shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all cursor-pointer flex items-center gap-2 group font-sans"
              >
                <span>{text.exploreBtn}</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate("lab")}
                className="px-6 py-3 bg-slate-900/60 hover:bg-slate-900 border border-white/10 hover:border-indigo-500/30 text-sm font-bold text-gray-200 hover:text-white rounded-xl transition-all cursor-pointer flex items-center gap-2 font-sans"
              >
                <span>{text.sandboxBtn}</span>
                <ArrowUpRight className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 w-full flex justify-center">
            <HeroVideoPanel />
          </div>

        </div>
      </section>

      {/* 2. About Semiconductor Section */}
      <section className="py-24 bg-slate-950 border-t border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-widest">
              SEMICONDUCTOR LANDSCAPE
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
              {text.aboutSecTitle}
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-gray-400 leading-relaxed">
              {text.aboutSecSub}
            </p>
          </div>

          <div className="space-y-24">
            {aboutItems.map((item, idx) => (
              <div 
                key={idx} 
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                  idx % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Text Block */}
                <div className={`lg:col-span-5 space-y-5 text-left ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                  <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full uppercase tracking-wider">
                    {item.tag}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans">{item.desc}</p>
                </div>

                {/* Large Image Block */}
                <div className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="relative rounded-2xl border border-white/10 overflow-hidden h-80 sm:h-96 shadow-2xl group cursor-default">
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-5 left-5 text-left">
                      <span className="text-[10px] font-mono text-indigo-300 uppercase block font-bold tracking-widest">ENGIXUS FAB ACADEMY</span>
                      <p className="text-[11px] text-gray-300 mt-1 font-semibold">{item.title}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Why Semiconductor Cards */}
      <section className="py-24 bg-slate-900/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest">
              CAREER & INDUSTRY OUTLOOK
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
              {text.whyTitle}
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-gray-400 leading-relaxed">
              {text.whySub}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {whyCards.map((card, idx) => (
              <div 
                key={idx}
                className="group relative p-6 rounded-2xl bg-slate-950/60 border border-white/5 hover:border-indigo-500/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border border-white/10 ${card.illustration}`}>
                    {card.icon}
                  </div>
                  <h3 className="text-sm font-bold text-white tracking-tight group-hover:text-indigo-400 transition-colors">{card.title}</h3>
                  <p className="text-[11px] text-gray-400 leading-relaxed">{card.desc}</p>
                </div>
                
                <div className="mt-4 pt-4 border-t border-white/5 flex items-center text-[10px] font-mono text-indigo-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>ENGIXUS CAREERS</span>
                  <ChevronRight className="w-3 h-3 ml-0.5" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Global Semiconductor Ecosystem Timeline */}
      <section className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/10 to-purple-950/10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-[10px] font-mono text-purple-400 font-bold uppercase tracking-widest">
              GEOPOLITICAL VALUATION
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
              {text.ecosystemTitle}
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-gray-400 leading-relaxed">
              {text.ecosystemSub}
            </p>
          </div>

          {/* Interactive Timeline Layout */}
          <div className="relative border-l-2 border-indigo-500/10 ml-4 md:ml-12 space-y-12">
            {timelineData.map((node, idx) => (
              <div key={idx} className="relative pl-8 md:pl-12 group">
                
                {/* Dot */}
                <div className="absolute -left-2.5 top-1 h-5 w-5 rounded-full bg-[#030712] border-2 border-indigo-500 flex items-center justify-center shadow-lg group-hover:border-indigo-400 transition-colors">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 group-hover:bg-indigo-400 animate-pulse" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-slate-900/25 border border-white/5 p-5 rounded-2xl hover:border-indigo-500/20 hover:bg-slate-900/40 transition-all duration-300">
                  <div className="md:col-span-3">
                    <span className="text-sm font-mono font-black text-indigo-400 tracking-wider block uppercase">{node.year}</span>
                    <span className="text-[9px] font-mono text-gray-500 uppercase font-bold tracking-widest">GLOBAL DIVISION</span>
                  </div>
                  <div className="md:col-span-9 space-y-1 text-left">
                    <h4 className="text-xs font-bold text-white flex items-center gap-1.5 uppercase">
                      {node.icon}
                      <span>{node.title}</span>
                    </h4>
                    <p className="text-[11px] text-gray-400 leading-relaxed">{node.desc}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Partner Companies Logo Wall */}
      <section className="py-16 bg-slate-950/90 border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[10px] font-mono uppercase text-gray-500 tracking-widest mb-8">
            {text.partnerTitle}
          </p>

          <div className="flex flex-wrap justify-center gap-3.5 max-w-4xl mx-auto">
            {partnerBadges.map((badge, idx) => (
              <div 
                key={idx}
                className={`px-4 py-2.5 rounded-xl border text-xs font-bold font-sans transition-all flex flex-col items-center select-none ${badge.color}`}
              >
                <span>{badge.name}</span>
                <span className="text-[8px] font-mono text-gray-500 font-normal uppercase mt-0.5">{badge.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Student Achievement (Counter Animation) */}
      <section className="py-24 bg-slate-900/25 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-widest">
              ACADEMIC SUCCESS METRICS
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
              {text.achieveTitle}
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-gray-400 leading-relaxed">
              {text.achieveSub}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="p-6 rounded-2xl bg-slate-950/60 border border-white/5 space-y-2">
              <div className="text-4xl font-extrabold text-indigo-400">
                <Counter value={4850} suffix="+" />
              </div>
              <div className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">HỌC VIÊN ĐÃ ĐÀO TẠO</div>
              <p className="text-[10px] text-gray-500">Kỹ sư từ các trường Đại học Bách Khoa, KHTN toàn quốc</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950/60 border border-white/5 space-y-2">
              <div className="text-4xl font-extrabold text-purple-400">
                <Counter value={3200} suffix="+" />
              </div>
              <div className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">CHỨNG CHỈ SỐ HOÀN THÀNH</div>
              <p className="text-[10px] text-gray-500">Mã chữ ký số xác thực dự án DRC Compliant</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950/60 border border-white/5 space-y-2">
              <div className="text-4xl font-extrabold text-emerald-400">
                <Counter value={94} suffix="%" />
              </div>
              <div className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">TỶ LỆ CÓ VIỆC LÀM</div>
              <p className="text-[10px] text-gray-500">Kỹ sư vi mạch gia nhập Marvell, Synopsys, Ampere sau 3 tháng</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950/60 border border-white/5 space-y-2">
              <div className="text-4xl font-extrabold text-amber-400">
                <Counter value={45} suffix="+" />
              </div>
              <div className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">DOANH NGHIỆP ĐỐI TÁC</div>
              <p className="text-[10px] text-gray-500">Liên kết tuyển dụng và chia sẻ bản quyền EDA thương mại</p>
            </div>
          </div>

        </div>
      </section>

      {/* 7. Gallery Section (Masonry Grid + Lightbox) */}
      <section className="py-24 bg-slate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-[10px] font-mono text-teal-400 font-bold uppercase tracking-widest">
              ENGIXUS LIVE WORKSPACE
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
              {text.galleryTitle}
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-gray-400 leading-relaxed">
              {text.gallerySub}
            </p>
          </div>

          {/* Masonry Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {galleryImages.map((image, idx) => (
              <div 
                key={idx}
                onClick={() => setActiveLightbox(idx)}
                className={`relative rounded-2xl overflow-hidden h-64 border border-white/5 shadow-xl group cursor-pointer ${image.colSpan}`}
              >
                <img 
                  src={image.url} 
                  alt={image.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-all" />
                
                {/* Tag Overlay */}
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-slate-950/90 text-[8px] font-mono font-bold text-indigo-400 uppercase tracking-widest border border-white/5">
                  {image.tag}
                </span>

                {/* Footer overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950/90 to-transparent p-4 text-left translate-y-2 group-hover:translate-y-0 transition-transform">
                  <span className="text-[9px] font-mono text-gray-400 block uppercase">TAP TO MAGNIFY</span>
                  <span className="text-xs font-bold text-white block mt-0.5">{image.title}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activeLightbox !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveLightbox(null)}
                className="absolute inset-0 bg-slate-950/95 backdrop-blur-md"
              />
              
              <motion.div 
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="relative max-w-4xl max-h-[85vh] rounded-2xl border border-white/10 overflow-hidden bg-[#020510] shadow-2xl z-10 flex flex-col justify-between"
              >
                <button
                  onClick={() => setActiveLightbox(null)}
                  className="absolute top-4 right-4 p-2 rounded-xl bg-slate-900/80 border border-white/10 text-gray-400 hover:text-white hover:scale-105 transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <img 
                  src={galleryImages[activeLightbox].url} 
                  alt={galleryImages[activeLightbox].title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain max-h-[70vh] rounded-t-2xl"
                />

                <div className="bg-slate-900 p-5 text-left flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-mono text-indigo-400 uppercase tracking-widest block font-bold">
                      {galleryImages[activeLightbox].tag} • CAPTURED SNAPSHOT
                    </span>
                    <h3 className="text-sm font-bold text-white mt-1">
                      {galleryImages[activeLightbox].title}
                    </h3>
                  </div>
                  
                  <span className="text-[10px] font-mono text-gray-500">
                    Image {activeLightbox + 1} of {galleryImages.length}
                  </span>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </section>

      {/* 8. Video Carousel Section */}
      <section className="py-24 bg-slate-900/20 relative border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-[10px] font-mono text-rose-400 font-bold uppercase tracking-widest">
              VIDEO RESOURCE HUB
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
              {text.videoTitle}
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-gray-400 leading-relaxed">
              {text.videoSub}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Active Video preview pane */}
            <div className="lg:col-span-8 space-y-4">
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black group cursor-default">
                <img 
                  src={videoHubData[activeVideoIndex].thumbnail} 
                  alt={videoHubData[activeVideoIndex].title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-60"
                />
                
                {/* Mock Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div 
                    onClick={() => alert(`Đang tải video xem thử từ hệ thống CDN: "${videoHubData[activeVideoIndex].title}"...`)}
                    className="w-16 h-16 rounded-full bg-indigo-500 hover:bg-indigo-600 border border-white/20 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-95 cursor-pointer z-10"
                  >
                    <Play className="w-7 h-7 translate-x-0.5 fill-white text-white" />
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-6 left-6 right-6 text-left">
                  <span className="text-[10px] font-mono text-indigo-400 uppercase font-bold tracking-widest">
                    ACTIVE LECTURE PREVIEW • {videoHubData[activeVideoIndex].speaker}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                    {videoHubData[activeVideoIndex].title}
                  </h3>
                  <p className="text-xs text-gray-300 mt-1.5 line-clamp-2">
                    {videoHubData[activeVideoIndex].desc}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: List of lectures to pick */}
            <div className="lg:col-span-4 space-y-3.5">
              {videoHubData.map((vid, i) => (
                <div 
                  key={i}
                  onClick={() => setActiveVideoIndex(i)}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    activeVideoIndex === i 
                      ? "bg-indigo-500/10 border-indigo-500/40 shadow-md" 
                      : "bg-slate-950/40 border-white/5 hover:border-white/10"
                  }`}
                >
                  <span className="text-[9px] font-mono text-gray-500 block uppercase font-bold tracking-widest">PREVIEW LECTURE 0{i+1}</span>
                  <span className="text-xs font-bold text-white block mt-1 line-clamp-1 group-hover:text-indigo-400 transition-colors">
                    {vid.title}
                  </span>
                  <span className="text-[10px] text-indigo-400 font-mono mt-1 block">
                    {vid.speaker}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-24 bg-slate-950 border-t border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#090d1e]/30 via-slate-950 to-slate-950 pointer-events-none" />
        <div className="absolute -left-32 -bottom-32 w-96 h-96 rounded-full bg-[#1e1b4b]/10 blur-3xl pointer-events-none" />
        <div className="absolute -right-32 -top-32 w-96 h-96 rounded-full bg-[#311042]/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3.5 py-1.5 rounded-full bg-indigo-500/10 text-indigo-300 font-mono text-xs border border-indigo-500/20 uppercase tracking-widest inline-flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
              <span>FAQ • GIẢI ĐÁP THẮC MẮC</span>
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
              {language === "vi" ? "Câu Hỏi Thường Gặp" : "Frequently Asked Questions"}
            </h2>
            <p className="mt-4 text-sm text-gray-400">
              {language === "vi" 
                ? "Tất cả các câu trả lời bạn cần biết để bắt đầu lộ trình chinh phục silicon bán dẫn chuyên nghiệp cùng ENGIXUS."
                : "Find answers to all your questions and begin your professional semiconductor career with ENGIXUS."}
            </p>
          </div>

          <div className="space-y-4">
            {faqData.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div 
                  key={idx}
                  className="rounded-2xl border border-white/5 bg-slate-900/10 hover:border-white/10 transition-all duration-300 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left text-white font-sans font-bold text-sm sm:text-base gap-4 cursor-pointer hover:bg-white/[0.01] transition-all"
                  >
                    <span>{faq.q}</span>
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/5 text-gray-400 hover:text-white transition-all">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 text-sm text-gray-400 leading-relaxed border-t border-white/5 pt-4 bg-slate-950/40">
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
      </section>

      {/* 9. Premium Final CTA Section */}
      <section className="relative py-28 bg-slate-950 text-center overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/20 via-transparent to-purple-950/20 pointer-events-none" />
        <div className="absolute -left-32 -bottom-32 w-96 h-96 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none" />
        <div className="absolute -right-32 -top-32 w-96 h-96 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-mono text-indigo-300 font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>KẾT NỐI TƯƠNG LAI SILICON</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-3xl mx-auto">
            {language === "vi" ? "Sẵn sàng trở thành Kỹ sư Thiết kế Vi mạch?" : "Ready to Become an IC Design Engineer?"}
          </h2>

          <p className="text-sm sm:text-base font-mono text-indigo-300 font-bold max-w-xl mx-auto tracking-wide">
            "This is why Samsung Foundry goes to TSMC."
          </p>

          <p className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto leading-relaxed">
            {language === "vi"
              ? "Hãy học hỏi tri thức thực chiến, sử dụng phòng Lab chuẩn quốc tế và đón đầu làn sóng dịch chuyển chuỗi cung ứng bán dẫn ngay hôm nay."
              : "Learn state-of-the-art silicon logic, utilize global standards, and ride the global semiconductor supply chain shift today."}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate("courses")}
              className="px-8 py-3.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:to-purple-600 text-sm font-bold text-white rounded-xl shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all cursor-pointer flex items-center gap-2 font-sans hover:scale-105 active:scale-95"
            >
              <span>{language === "vi" ? "Khám phá Academy" : "Explore Academy"}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate("courses", "roadmap-anchor")}
              className="px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-sm font-bold text-gray-200 hover:text-white rounded-xl border border-white/10 transition-all cursor-pointer flex items-center gap-2 font-sans hover:scale-105 active:scale-95"
            >
              <span>{language === "vi" ? "Xem lộ trình học" : "View Roadmap"}</span>
              <ArrowUpRight className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
