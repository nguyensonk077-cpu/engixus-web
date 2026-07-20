import React from "react";
import { 
  GitCommit, ChevronRight, Play, Award, Milestone, Clock, CheckCircle2, AlertCircle, ArrowRight
} from "lucide-react";
import { motion } from "motion/react";

interface MilestoneItem {
  id: string;
  step: string;
  title: string;
  desc: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  skills: string[];
  illustration: string;
  courseId: string;
}

export const ROADMAP_ITEMS: MilestoneItem[] = [
  {
    id: "step1",
    step: "Bước 01",
    title: "Digital Logic Fundamentals (Mạch Số Cơ Bản)",
    desc: "Tìm hiểu về hệ thống số, đại số Boolean, cổng logic, mạch tổ hợp (mux, demux, adder) và mạch tuần tự (Flip-Flops, thanh ghi, bộ đếm).",
    duration: "2 tuần (12 giờ)",
    level: "Beginner",
    skills: ["Boolean Algebra", "Logic Gates", "K-maps", "FSM (Trạng thái)"],
    illustration: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80",
    courseId: "course-digital"
  },
  {
    id: "step2",
    step: "Bước 02",
    title: "Linux & EDA Scripting Automation",
    desc: "Sử dụng Linux shell, hệ thống máy chủ EDA công nghiệp, viết các script tự động chạy mô phỏng bằng Bash và Python.",
    duration: "4 tuần (24 giờ)",
    level: "Beginner",
    skills: ["Linux Commands", "Bash Scripting", "Python Automations", "Tcl script"],
    illustration: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=400&q=80",
    courseId: "course-linux"
  },
  {
    id: "step3",
    step: "Bước 03",
    title: "Verilog RTL Design (Thiết Kế RTL)",
    desc: "Ngôn ngữ mô tả phần cứng Verilog, thiết kế các khối tổ hợp, tuần tự, bộ nhớ SRAM, bộ điều khiển FSM và testbench cơ bản.",
    duration: "6 tuần (36 giờ)",
    level: "Beginner",
    skills: ["Verilog HDL", "RTL Coding", "FSM Design", "Basic Testbench"],
    illustration: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=400&q=80",
    courseId: "course-verilog"
  },
  {
    id: "step4",
    step: "Bước 04",
    title: "FPGA Prototyping (Kiểm Thử Trên Board)",
    desc: "Nạp thiết kế RTL lên các bo mạch thực tế Xilinx/Intel, xử lý đồng bộ xung clock, giao tiếp ngoại vi UART/SPI/I2C.",
    duration: "6 tuần (36 giờ)",
    level: "Intermediate",
    skills: ["Xilinx Vivado", "Quartus Prime", "FPGA Boards", "Hardware Debugging"],
    illustration: "https://images.unsplash.com/photo-1601524909162-be87252be298?auto=format&fit=crop&w=400&q=80",
    courseId: "course-fpga"
  },
  {
    id: "step5",
    step: "Bước 05",
    title: "SystemVerilog Verification OOP",
    desc: "Xây dựng các môi trường kiểm thử hướng đối tượng OOP, sinh dữ liệu ngẫu nhiên có ràng buộc và đo lường độ bao phủ (functional coverage).",
    duration: "8 tuần (48 giờ)",
    level: "Intermediate",
    skills: ["SystemVerilog", "OOP Verification", "Constraint Random", "Functional Coverage"],
    illustration: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80",
    courseId: "course-sysverilog"
  },
  {
    id: "step6",
    step: "Bước 06",
    title: "UVM (Universal Verification Methodology)",
    desc: "Làm chủ kiến trúc kiểm thử chuẩn công nghiệp UVM. Xây dựng Driver, Monitor, Sequencer, Scoreboard kết nối chặt chẽ.",
    duration: "8 tuần (48 giờ)",
    level: "Advanced",
    skills: ["UVM Library", "UVM Agents", "SVA (Assertions)", "Reg Model (RAL)"],
    illustration: "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=400&q=80",
    courseId: "course-uvm"
  },
  {
    id: "step7",
    step: "Bước 07",
    title: "ASIC SoC Integration (Tích Hợp Hệ Thống)",
    desc: "Tích hợp lõi vi xử lý RISC-V với các ngoại vi qua mạng bus AMBA AXI/AHB, xử lý CDC (Multi-clock) chuyên nghiệp.",
    duration: "10 tuần (60 giờ)",
    level: "Advanced",
    skills: ["SoC Integration", "AMBA AXI4/APB", "CDC Analysis", "DFT Basics"],
    illustration: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80",
    courseId: "course-rtl"
  },
  {
    id: "step8",
    step: "Bước 08",
    title: "Physical Design (Thiết Kế Vật Lý Layout)",
    desc: "Tổng hợp logic, phân hoạch mặt bằng (floorplan), chèn lưới nguồn, định tuyến tín hiệu và sửa lỗi timing (STA), vật lý (DRC/LVS).",
    duration: "8 tuần (48 giờ)",
    level: "Advanced",
    skills: ["Synopsys ICC2", "Cadence Innovus", "STA Sign-off", "DRC / LVS Analysis"],
    illustration: "https://images.unsplash.com/photo-1518481612222-68bbe828ecd1?auto=format&fit=crop&w=400&q=80",
    courseId: "course-pd"
  },
  {
    id: "step9",
    step: "Bước 09",
    title: "Tape-out Ready & Chip Manufacturing",
    desc: "Đóng gói file GDSII gửi tới nhà máy đúc chip (Foundry TSMC/Samsung). Trở thành kỹ sư vi mạch thực thụ.",
    duration: "Trọn đời",
    level: "Advanced",
    skills: ["GDSII Delivery", "Silicon Bring-up", "Sign-off checks", "Post-Silicon verification"],
    illustration: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80",
    courseId: "course-rtl"
  }
];

interface RoadmapProps {
  language: "vi" | "en" | "zh" | "ko";
  onSelectCourse: (courseId: string) => void;
}

export default function RoadmapSection({ language, onSelectCourse }: RoadmapProps) {
  return (
    <div className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 font-mono text-xs border border-indigo-500/20 uppercase tracking-widest">
          {language === "vi" ? "Lộ trình Đào Tạo Cao Cấp" : "Semiconductor Roadmap"}
        </span>
        <h2 className="mt-4 text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
          Lộ Trình Trở Thành <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Kỹ Sư Vi Mạch</span>
        </h2>
        <p className="mt-4 text-sm text-gray-400 leading-relaxed">
          {language === "vi"
            ? "Lộ trình học bài bản đi từ những khái niệm căn bản của mạch số số học, lập trình RTL cho tới việc đóng gói tape-out thiết kế gửi sang Samsung Foundry hoặc TSMC. Click vào từng bước để xem khóa học tương ứng."
            : "A rigorous, hardware-proven learning blueprint starting from raw Boolean algebra up to sending your fully-routed GDSII files directly to foundry hubs."}
        </p>
      </div>

      {/* Vertical Timeline */}
      <div className="relative border-l border-indigo-500/20 ml-4 md:ml-32 space-y-12">
        {ROADMAP_ITEMS.map((item, index) => {
          return (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline dot marker with pulsing core */}
              <div className="absolute -left-3.5 top-1.5 h-7 w-7 rounded-full bg-[#030712] border border-indigo-500/40 flex items-center justify-center shadow-lg">
                <span className="h-2 w-2 rounded-full bg-indigo-400 animate-ping absolute" />
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-500 relative z-10" />
              </div>

              {/* Offset step header for desktop */}
              <div className="absolute hidden md:block -left-36 top-1.5 w-24 text-right">
                <span className="text-xs font-mono font-bold text-indigo-400 tracking-wider block">{item.step}</span>
                <span className="text-[10px] font-mono text-gray-500 uppercase block">{item.level}</span>
              </div>

              {/* Main content box */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-900/40 border border-white/5 p-5 md:p-6 rounded-2xl hover:border-indigo-500/30 hover:bg-slate-900/60 transition-all duration-300 shadow-xl group">
                
                {/* Visual Thumbnail */}
                <div className="relative h-32 rounded-xl overflow-hidden md:col-span-1">
                  <img 
                    src={item.illustration} 
                    alt={item.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-950/90 text-[9px] font-mono font-bold text-gray-300">
                    {item.duration}
                  </div>
                </div>

                {/* Details */}
                <div className="md:col-span-2 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-indigo-400 md:hidden uppercase tracking-widest block mb-1">
                      {item.step} • {item.level}
                    </span>
                    <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-gray-400 mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {/* Skills Grid */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                    {item.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="px-2 py-0.5 rounded bg-slate-950 text-[9px] font-mono text-gray-400 border border-white/5">
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Action Link to course list */}
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => onSelectCourse(item.courseId)}
                      className="px-3.5 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 hover:border-indigo-500/40 text-[10px] font-mono font-bold text-indigo-300 rounded-lg flex items-center gap-1 cursor-pointer transition-all"
                    >
                      <span>Xem khóa học tương ứng</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>

              </div>
            </motion.div>
          );
        })}
      </div>

    </div>
  );
}
