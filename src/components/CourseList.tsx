import React, { useState, useEffect, useRef } from "react";
import { 
  Terminal, Code2, Binary, Cpu, Layers, HardDrive, ChevronLeft,
  Settings, Award, Star, CheckCircle, Clock, BookOpen, X, ChevronRight, GraduationCap
} from "lucide-react";
import { Course } from "../types";
import { motion, AnimatePresence } from "motion/react";

export const COURSES_DATA: Course[] = [
  {
    id: "course-linux",
    title: "Linux for IC Engineers",
    category: "Infrastructure",
    description: "Master terminal command pipelines, bash scripting, and environmental orchestration tailored specifically for executing synopsis and cadence toolsets.",
    duration: "4 Weeks (24 Hours)",
    difficulty: "Beginner",
    price: 1200000,
    originalPrice: 2000000,
    rating: 4.8,
    reviewsCount: 128,
    discount: "-40%",
    hasCertificate: true,
    teacher: {
      name: "Dr. Nguyen Minh Son",
      role: "Ex-Samsung Semiconductor Architect",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
      bio: "12+ years design leadership at top-tier global design houses."
    },
    lessonsCount: 16,
    icon: "Terminal",
    curriculum: [
      "Introduction to UNIX/Linux File System Hierarchy",
      "Mastering Terminal Commands & Dynamic Pipelines",
      "Vim Editor & Configuration Secrets for IC Engineers",
      "Tcl Scripting Basics & Tool Interfaces",
      "Shell Scripting: Automating Compilation Workflows",
      "Job Scheduler (LSF/SGE) Queue Management in Grid Clusters"
    ],
    careerOutcomes: ["EDA Environment Administrator", "IC CAD Engineer", "Junior SoC Physical Layout Engineer"]
  },
  {
    id: "course-python",
    title: "Python for Semiconductor",
    category: "Automation",
    description: "Write robust design-automation scripts, parser models for netlist verification, and test report synthesizers using Python core packages.",
    duration: "6 Weeks (36 Hours)",
    difficulty: "Beginner",
    price: 1800000,
    originalPrice: 2800000,
    rating: 4.9,
    reviewsCount: 164,
    discount: "-35%",
    hasCertificate: true,
    teacher: {
      name: "Le Hoang Nam, M.Sc.",
      role: "EDA Automation Lead at Intel Sg",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
      bio: "Python automation master with multiple open-source tool contributions."
    },
    lessonsCount: 22,
    icon: "Code2",
    curriculum: [
      "Core Python Fundamentals & OOP Concepts",
      "Regex for Parser Design: Reading Verilog Netlists",
      "Interfacing with EDA Tools via Python Subprocesses",
      "Parsing Log files & CSV data reports with Pandas",
      "Automated Testbench Wrapper Generation",
      "Web GUI for Waveform Diagnostics"
    ],
    careerOutcomes: ["Design Automation Engineer", "EDA Tool Developer", "Verification scripting expert"]
  },
  {
    id: "course-cpp",
    title: "Modern C++ for Semiconductor",
    category: "System Software",
    description: "Build ultra-high-speed cycle-accurate simulators, system-level prototypes, and learn memory allocation paradigms for hardware description frameworks.",
    duration: "8 Weeks (48 Hours)",
    difficulty: "Intermediate",
    price: 2200000,
    originalPrice: 3200000,
    rating: 4.9,
    reviewsCount: 95,
    discount: "-31%",
    hasCertificate: true,
    teacher: {
      name: "Prof. Kim Jae-Hyun",
      role: "Advisory Scientist, SK Hynix",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
      bio: "Professor in Embedded VLSI Systems, researcher in Memory Controller models."
    },
    lessonsCount: 30,
    icon: "Settings",
    curriculum: [
      "Modern Memory Management: Smart pointers and custom Allocators",
      "Template Metaprogramming & Compile-time Logic",
      "SystemC Foundations: Modeling hardware behavior in C++",
      "Modeling Registers, Memories, and Clock Domains",
      "Cycle-Accurate Instruction Set Simulator (ISS) Project",
      "Multithreading Simulation Core design"
    ],
    careerOutcomes: ["SystemC Modeling Engineer", "EDA Simulator Architect", "Virtual Prototype Engineer"]
  },
  {
    id: "course-digital-logic",
    title: "Digital Logic & Fundamentals",
    category: "Hardware",
    description: "The absolute gateway. Understand number systems, logic gate minimizes, flip-flop setups, sequential clock boundaries, and setup/hold timing margins.",
    duration: "5 Weeks (30 Hours)",
    difficulty: "Beginner",
    price: 2500000,
    originalPrice: 3500000,
    rating: 4.7,
    reviewsCount: 310,
    discount: "-28%",
    hasCertificate: true,
    teacher: {
      name: "Dr. Nguyen Minh Son",
      role: "Ex-Samsung Semiconductor Architect",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
      bio: "12+ years design leadership at top-tier global design houses."
    },
    lessonsCount: 20,
    icon: "Binary",
    curriculum: [
      "Binary, Hexadecimal, and Fixed Point Mathematics",
      "Boolean Minimization: Karnaugh maps & Quine-McCluskey",
      "Combinational circuits: Multiplexers, Decoders, ALUs",
      "Sequential logic: Latches, D Flip-flops, and shift registers",
      "Finite State Machine (FSM) Mealy and Moore Implementations",
      "Introduction to Setup and Hold Time constraints"
    ],
    careerOutcomes: ["Junior Digital Design Engineer", "Pre-silicon Validation Intern", "Hardware Assistant"]
  },
  {
    id: "course-verilog",
    title: "Verilog Hardware Description",
    category: "RTL Design",
    description: "Synthesizable RTL coding. Design multiplexers, counters, pipeline registers, memory files, state machines and structural top modules.",
    duration: "8 Weeks (48 Hours)",
    difficulty: "Intermediate",
    price: 2900000,
    originalPrice: 4000000,
    rating: 4.8,
    reviewsCount: 245,
    discount: "-27%",
    hasCertificate: true,
    teacher: {
      name: "Dr. Nguyen Minh Son",
      role: "Ex-Samsung Semiconductor Architect",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
      bio: "12+ years design leadership at top-tier global design houses."
    },
    lessonsCount: 32,
    icon: "Cpu",
    curriculum: [
      "Verilog Lexical tokens & Behavioral modeling paradigms",
      "Continuous vs. Procedural blocks (always, assign, initial)",
      "Designing Blocking vs. Non-blocking assignments safely",
      "Parameterized design structures & generate loops",
      "Designing a synthesizable FIFO queue controller",
      "Developing a self-checking testbench architecture"
    ],
    careerOutcomes: ["RTL Design Engineer", "FPGA Implementation Engineer", "SoC Integration Specialist"]
  },
  {
    id: "course-systemverilog",
    title: "SystemVerilog for Design & Verification",
    category: "Verification",
    description: "Master advanced OOP capabilities of SystemVerilog. Build dynamic verification modules, randomized generators, and structural design interfaces.",
    duration: "10 Weeks (60 Hours)",
    difficulty: "Intermediate",
    price: 3200000,
    originalPrice: 4500000,
    rating: 4.9,
    reviewsCount: 198,
    discount: "-29%",
    hasCertificate: true,
    teacher: {
      name: "Prof. Kim Jae-Hyun",
      role: "Advisory Scientist, SK Hynix",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
      bio: "Professor in Embedded VLSI Systems, researcher in Memory Controller models."
    },
    lessonsCount: 40,
    icon: "Layers",
    curriculum: [
      "SystemVerilog Data Types (logic, packed/unpacked arrays, queues)",
      "Interfaces, Modports, and Clocking blocks",
      "Object-Oriented Programming (Classes, inheritance, virtual methods)",
      "Constrained Randomization & Coverage-driven verification",
      "Functional Coverage: covergroups, coverpoints, bins",
      "SystemVerilog Assertions (SVA) for protocol checking"
    ],
    careerOutcomes: ["Design Verification Engineer", "SystemVerilog Design Lead", "Pre-silicon Verification specialist"]
  },
  {
    id: "course-fpga",
    title: "FPGA Prototyping Masterclass",
    category: "Hardware",
    description: "Hardware prototyping flow. Flash code onto Xilinx Artix-7, program GPIO lines, configure PLL clocks, and debug hardware via Vivado ILA.",
    duration: "8 Weeks (48 Hours)",
    difficulty: "Intermediate",
    price: 3500000,
    originalPrice: 5000000,
    rating: 4.8,
    reviewsCount: 154,
    discount: "-30%",
    hasCertificate: true,
    teacher: {
      name: "Le Hoang Nam, M.Sc.",
      role: "EDA Automation Lead at Intel Sg",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
      bio: "Python automation master with multiple open-source tool contributions."
    },
    lessonsCount: 24,
    icon: "HardDrive",
    curriculum: [
      "Introduction to Xilinx & Altera Silicon Architectures",
      "Writing synthesizable Verilog optimized for FPGA slices",
      "Constraints Design: Setting Clock boundaries & pin mappings",
      "In-System Debugging with Vivado Integrated Logic Analyzer (ILA)",
      "Hardware interfaces: SPI, I2C, UART and HDMI controllers",
      "Nios II / MicroBlaze soft processor core integration"
    ],
    careerOutcomes: ["FPGA Prototyping Engineer", "Hardware Emulation Specialist", "Embedded System Integrator"]
  }
];

export default function CourseList() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSnapIndex, setActiveSnapIndex] = useState(0);
  const [accentColor, setAccentColor] = useState<string>("indigo");

  useEffect(() => {
    const handleAccentChange = () => {
      setAccentColor(localStorage.getItem("engixus_accent") || "indigo");
    };
    handleAccentChange();
    window.addEventListener("storage", handleAccentChange);
    window.addEventListener("engixus_accent_changed", handleAccentChange);
    return () => {
      window.removeEventListener("storage", handleAccentChange);
      window.removeEventListener("engixus_accent_changed", handleAccentChange);
    };
  }, []);

  useEffect(() => {
    const handleViewCourseDetails = (e: Event) => {
      const customEvent = e as CustomEvent<{ courseId: string }>;
      const courseId = customEvent.detail?.courseId;
      if (courseId) {
        const found = COURSES_DATA.find(c => c.id === courseId);
        if (found) {
          setSelectedCourse(found);
        }
      }
    };
    window.addEventListener("view_course_details", handleViewCourseDetails);
    return () => {
      window.removeEventListener("view_course_details", handleViewCourseDetails);
    };
  }, []);

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat("vi-VN").format(value) + " VND";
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

  const renderIcon = (name: string) => {
    switch (name) {
      case "Terminal": return <Terminal className="w-5 h-5" />;
      case "Code2": return <Code2 className="w-5 h-5" />;
      case "Binary": return <Binary className="w-5 h-5" />;
      case "Cpu": return <Cpu className="w-5 h-5" />;
      case "Layers": return <Layers className="w-5 h-5" />;
      case "HardDrive": return <HardDrive className="w-5 h-5" />;
      case "Settings": return <Settings className="w-5 h-5" />;
      case "Award": return <Award className="w-5 h-5" />;
      default: return <Cpu className="w-5 h-5" />;
    }
  };

  const handleScroll = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      const maxScroll = scrollWidth - clientWidth;
      const progress = maxScroll > 0 ? (scrollLeft / maxScroll) * 100 : 0;
      setScrollProgress(progress);

      const cardWidth = 340 + 32; // Width of card + gap
      const index = Math.round(scrollLeft / cardWidth);
      setActiveSnapIndex(Math.min(Math.max(0, index), COURSES_DATA.length - 1));
    }
  };

  const scrollLeft = () => {
    if (carouselRef.current) {
      const cardWidth = 340 + 32;
      carouselRef.current.scrollBy({ left: -cardWidth, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      const cardWidth = 340 + 32;
      carouselRef.current.scrollBy({ left: cardWidth, behavior: "smooth" });
    }
  };

  const scrollToCard = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = 340 + 32;
      carouselRef.current.scrollTo({
        left: index * cardWidth,
        behavior: "smooth"
      });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!carouselRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - carouselRef.current.offsetLeft);
    setScrollLeftState(carouselRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !carouselRef.current) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    carouselRef.current.scrollLeft = scrollLeftState - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleEnrollClick = (course: Course) => {
    const isLoggedIn = localStorage.getItem("student_logged_in") === "true";
    if (!isLoggedIn) {
      alert(`Để đăng ký khóa học "${course.title}", vui lòng đăng nhập tài khoản học viên trước. Hệ thống sẽ tự động mở biểu mẫu đăng nhập cho bạn! 🌸`);
      window.dispatchEvent(new CustomEvent("open_login_modal", { detail: { tab: "login" } }));
    } else {
      const COURSE_THUMBNAILS: Record<string, string> = {
        "course-linux": "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=400&q=80",
        "course-python": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80",
        "course-cpp": "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80",
        "course-digital-logic": "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=400&q=80",
        "course-verilog": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80",
        "course-systemverilog": "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=400&q=80",
        "course-fpga": "https://images.unsplash.com/photo-1631553127988-3487f9175da2?auto=format&fit=crop&w=400&q=80"
      };

      localStorage.setItem("checkout_course_id", course.id);
      localStorage.setItem("checkout_course_title", course.title);
      localStorage.setItem("checkout_course_price", String(course.price));
      localStorage.setItem("checkout_course_mentor", course.teacher.name);
      localStorage.setItem("checkout_course_thumbnail", COURSE_THUMBNAILS[course.id] || "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80");
      
      alert(`Khởi tạo hồ sơ đăng ký thành công cho khóa học "${course.title}". Hệ thống đang chuyển hướng bạn đến trang Thanh Toán... 💳`);
      window.dispatchEvent(new CustomEvent("navigate_to_page", { detail: { page: "payment" } }));
    }
  };

  return (
    <section id="courses" className="relative py-24 bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950/20 via-transparent to-purple-950/20 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
              Chương Trình Đào Tạo <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400">Vi Mạch Thực Chiến</span>
            </h2>
            <p className="mt-4 text-sm text-gray-400">
              Đột phá sự nghiệp với các khóa học thiết kế vi mạch, kiểm thử, tự động hóa EDA và thiết kế vật lý layout chuẩn công nghiệp. Kéo thả hoặc vuốt chạm để xem thêm danh mục.
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Custom sliding indicators */}
            <div className="flex items-center gap-2">
              <button 
                onClick={scrollLeft}
                className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-indigo-500/30 transition-all cursor-pointer shadow-lg"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={scrollRight}
                className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-indigo-500/30 transition-all cursor-pointer shadow-lg"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-3 bg-slate-900/40 p-1.5 rounded-xl border border-white/5 text-xs font-mono">
              <span className="px-3 py-1.5 rounded-lg bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30">
                ENGIXUS ELITE
              </span>
              <span className="text-gray-400 pr-3">Giáo Trình Chuẩn Công Nghiệp</span>
            </div>
          </div>
        </div>

        {/* Courses Horizontal Carousel (Slider) */}
        <div 
          ref={carouselRef}
          onScroll={handleScroll}
          className="flex gap-8 overflow-x-auto pb-8 scroll-smooth select-none snap-x snap-mandatory scrollbar-none"
          style={{ cursor: isDragging ? "grabbing" : "grab" }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {COURSES_DATA.map((course, idx) => {
            const isActive = idx === activeSnapIndex;
            return (
              <div
                key={course.id}
                className={`group relative flex flex-col h-[460px] w-[340px] sm:w-[360px] flex-shrink-0 rounded-2xl p-6 transition-all duration-500 shadow-xl snap-start border ${
                  isActive 
                    ? "bg-slate-900/70 border-indigo-500/40 scale-100 opacity-100 shadow-2xl shadow-indigo-500/5 ring-1 ring-indigo-500/20" 
                    : "bg-slate-900/30 border-white/5 scale-[0.97] opacity-60 hover:opacity-90 hover:scale-[0.99]"
                }`}
              >
                {/* Highlight Neon Glow Border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Course Icon & Category */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400">
                    {renderIcon(course.icon)}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {course.discount && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20 animate-pulse">
                        {course.discount} OFF
                      </span>
                    )}
                    <span className="text-xs font-mono text-gray-500 uppercase font-semibold">
                      {course.category}
                    </span>
                  </div>
                </div>

                {/* Course Title & Description */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors duration-200 line-clamp-1">
                      {course.title}
                    </h3>
                    
                    <p className="mt-2 text-xs text-gray-400 leading-relaxed line-clamp-3 h-[54px]">
                      {course.description}
                    </p>

                    {/* Info Points */}
                    <div className="grid grid-cols-2 gap-3 mt-4 py-3 border-t border-b border-white/5 text-[10px] font-mono text-gray-400">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{course.lessonsCount} Core Syllabus</span>
                      </div>
                    </div>
                  </div>

                  {/* Teacher block with Avatar */}
                  <div className="flex items-center gap-2.5 py-2.5 bg-slate-950/30 px-3 rounded-xl border border-white/5 mt-2">
                    <img 
                      src={course.teacher.avatar} 
                      alt={course.teacher.name} 
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-full object-cover border border-white/10" 
                    />
                    <div>
                      <span className="text-[10px] text-gray-300 font-bold block">{course.teacher.name}</span>
                      <span className="text-[8px] text-indigo-400 font-mono block line-clamp-1">{course.teacher.role}</span>
                    </div>
                  </div>
                </div>

                {/* Price & Rating Row */}
                <div className="mt-4 pt-3 border-t border-white/5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-base font-black text-white tracking-tight">
                        {formatPrice(course.price)}
                      </span>
                      {course.originalPrice && (
                        <span className="text-[10px] text-gray-500 line-through">
                          {formatPrice(course.originalPrice)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 text-[11px] text-amber-400 font-bold font-mono">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{course.rating}</span>
                      <span className="text-gray-500 font-normal">({course.reviewsCount})</span>
                    </div>
                  </div>

                  {/* Sub Action Buttons: "Xem đề cương" & "Đăng ký ngay" */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button 
                      onClick={() => setSelectedCourse(course)}
                      className="py-2 bg-slate-950 hover:bg-slate-900 border border-white/10 hover:border-indigo-500/30 text-[10px] font-mono font-bold text-gray-300 rounded-lg transition-all cursor-pointer text-center"
                    >
                      Xem Đề Cương
                    </button>
                    <button 
                      onClick={() => handleEnrollClick(course)}
                      className="py-2 bg-indigo-500 hover:bg-indigo-600 text-[10px] font-mono font-bold text-white rounded-lg transition-all cursor-pointer text-center"
                    >
                      Đăng Ký Ngay
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modern Accent-Themed Progress Indicator and Pagination Ticks */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Progress bar with glowing active ratio */}
          <div className="flex-1 max-w-md h-1.5 bg-slate-900 rounded-full overflow-hidden relative border border-white/5">
            <div 
              className={`h-full ${getAccentBgClass(accentColor)} transition-all duration-300 shadow-md`}
              style={{ width: `${Math.max(4, scrollProgress)}%` }}
            />
          </div>

          {/* Navigation dots/ticks with indices */}
          <div className="flex items-center gap-1.5">
            {COURSES_DATA.map((_, index) => {
              const isActive = index === activeSnapIndex;
              return (
                <button
                  key={index}
                  onClick={() => scrollToCard(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive 
                      ? `w-8 ${getAccentBgClass(accentColor)}` 
                      : "w-2.5 bg-gray-700 hover:bg-gray-500"
                  }`}
                  aria-label={`Slide ${index + 1}`}
                />
              );
            })}
          </div>
        </div>

        {/* Course Details Modal */}
        <AnimatePresence>
          {selectedCourse && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedCourse(null)}
                className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", duration: 0.4 }}
                className="relative w-full max-w-3xl rounded-2xl bg-[#0d1226] border border-indigo-500/30 p-6 md:p-8 shadow-2xl shadow-indigo-500/10 overflow-y-auto max-h-[90vh] scrollbar-thin"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCourse(null)}
                  className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-900 border border-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Course Header */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    {selectedCourse.category}
                  </span>
                  <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-slate-900 text-gray-400">
                    {selectedCourse.difficulty}
                  </span>
                  {selectedCourse.hasCertificate && (
                    <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 flex items-center gap-1">
                      <Award className="w-3 h-3" /> VERIFIED CERTIFICATE
                    </span>
                  )}
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                  {selectedCourse.title}
                </h3>
                
                <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                  {selectedCourse.description}
                </p>

                {/* Two-Column Detail Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 pt-6 border-t border-white/5">
                  
                  {/* Left Column: Syllabus */}
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-4 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4" /> Class Syllabus
                    </h4>
                    
                    <div className="space-y-3">
                      {selectedCourse.curriculum.map((topic, i) => (
                        <div key={i} className="flex gap-3 text-xs text-gray-300">
                          <span className="font-mono text-indigo-400 font-bold">0{i+1}.</span>
                          <span>{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Teacher, Career Outcomes, Price */}
                  <div className="space-y-6">
                    {/* Instructor Card */}
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-3 flex items-center gap-1.5">
                        <GraduationCap className="w-4 h-4" /> Lead Instructor
                      </h4>
                      
                      <div className="flex gap-3 p-3 bg-slate-900/40 rounded-xl border border-white/5">
                        <img
                          src={selectedCourse.teacher.avatar}
                          alt={selectedCourse.teacher.name}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <h5 className="text-xs font-bold text-white">{selectedCourse.teacher.name}</h5>
                          <p className="text-[10px] text-indigo-300 font-mono mt-0.5">{selectedCourse.teacher.role}</p>
                          <p className="text-[10px] text-gray-400 mt-1 line-clamp-2">{selectedCourse.teacher.bio}</p>
                        </div>
                      </div>
                    </div>

                    {/* Career Path Outcomes */}
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-3">
                        Career Path Outcomes
                      </h4>
                      <div className="space-y-2">
                        {selectedCourse.careerOutcomes.map((job, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                            <span>{job}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Checkout Details */}
                    <div className="p-4 bg-indigo-950/20 rounded-xl border border-indigo-500/10 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-gray-400 uppercase">Tuition Fee</span>
                        <div className="text-lg font-bold text-white mt-0.5">{formatPrice(selectedCourse.price)}</div>
                      </div>
                      
                      <button
                        onClick={() => {
                          setSelectedCourse(null);
                          handleEnrollClick(selectedCourse);
                        }}
                        className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-xs font-bold text-white rounded-lg transition-colors cursor-pointer"
                      >
                        Enroll & Checkout
                      </button>
                    </div>

                  </div>

                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
