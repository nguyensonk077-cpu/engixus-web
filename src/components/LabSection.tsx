import React, { useState } from "react";
import { 
  Cpu, Layers, Play, HardDrive, Check,
  Sparkles, Terminal, Activity, ToggleLeft, ToggleRight, ArrowUpRight, Zap,
  Binary, Compass, BookOpen, ChevronRight, RefreshCw
} from "lucide-react";

interface LabDetail {
  id: string;
  name: string;
  desc: string;
  illustration: string;
  equipment: string[];
  software: string[];
  tutorial: {
    title: string;
    steps: string[];
  };
}

export const LABS_DATA: LabDetail[] = [
  {
    id: "ic-design-lab",
    name: "IC Design Lab (Phòng Lab Thiết Kế Vi Mạch)",
    desc: "Nơi thực hiện các quy trình thiết kế và tối ưu mạch tích hợp bán dẫn từ RTL đến sơ đồ nguyên lý Schematic.",
    illustration: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    equipment: ["Máy chủ điện toán hiệu năng cao (HPC)", "Trạm làm việc Linux đa luồng", "Màn hình kép 4K chuyên dụng"],
    software: ["Synopsys Design Compiler", "Cadence Genus", "Mentor Graphics"],
    tutorial: {
      title: "RTL to Gate-Level Netlist Tutorial (Synopsys)",
      steps: [
        "Bước 1: Tải RTL code (.v) và file mô tả thư viện công nghệ (.lib) vào Design Compiler.",
        "Bước 2: Định nghĩa ràng buộc tần số xung nhịp (create_clock -period 2.0 [get_ports clk]).",
        "Bước 3: Thực thi biên dịch logic (compile_ultra) để ánh xạ RTL thành thư viện cổng vật lý.",
        "Bước 4: Kiểm tra báo cáo vi phạm timing (report_timing) và xuất file Netlist (.v) đã tổng hợp."
      ]
    }
  },
  {
    id: "fpga-lab",
    name: "FPGA Lab (Phòng Lab FPGA thực chiến)",
    desc: "Môi trường nạp code phần cứng, kiểm thử và chạy thực tế trên các bo mạch phát triển FPGA hàng đầu thế giới.",
    illustration: "https://images.unsplash.com/photo-1601524909162-be87252be298?auto=format&fit=crop&w=600&q=80",
    equipment: ["Xilinx Cyclone, DE10-Lite Boards", "Altera Cyclone IV development kits", "Oscilloscopes & Logic Analyzers"],
    software: ["Xilinx Vivado Design Suite", "Intel Quartus Prime Pro", "ModelSim Enterprise"],
    tutorial: {
      title: "32-bit RISC-V FPGA Synthesis Tutorial",
      steps: [
        "Bước 1: Viết mã nguồn Verilog mô tả các khối xử lý ALU, Registers và Control Unit.",
        "Bước 2: Chỉ định sơ đồ chân (Pin Constraints) ánh xạ tín hiệu I/O tới Switch và LED trên kit DE10-Lite.",
        "Bước 3: Chạy quy trình Synthesis và Place & Route trong phần mềm Intel Quartus Prime.",
        "Bước 4: Nạp file cấu hình SRAM (.sof) qua cáp USB-Blaster và kiểm thử chu trình ALU thực tế."
      ]
    }
  },
  {
    id: "embedded-lab",
    name: "Embedded Systems Lab (Hệ Thống Nhúng)",
    desc: "Lập trình vi điều khiển, tối ưu hóa driver thiết bị nhúng và thiết kế hệ thống thời gian thực (RTOS).",
    illustration: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=600&q=80",
    equipment: ["STM32 Nucleo Boards", "ESP32-S3 IoT Development Boards", "ARM Cortex-M Debuggers"],
    software: ["STM32CubeIDE", "Keil uVision 5", "ESP-IDF / FreeRTOS Core"],
    tutorial: {
      title: "FreeRTOS Task Scheduling on STM32 Nucleo",
      steps: [
        "Bước 1: Khởi tạo project mới trong STM32CubeMX, cấu hình Clock và kích hoạt phần mềm trung gian FreeRTOS.",
        "Bước 2: Tạo 2 luồng công việc (Task_Sensor đọc ADC, Task_Display xuất màn hình OLED) với độ ưu tiên khác nhau.",
        "Bước 3: Viết hàm xử lý luồng, dùng xSemaphore để đồng bộ hóa tài nguyên tranh chấp bộ nhớ.",
        "Bước 4: Biên dịch mã nguồn, nạp xuống chip qua mạch ST-LINK và theo dõi biểu đồ nạp luồng."
      ]
    }
  },
  {
    id: "linux-lab",
    name: "Linux Cloud Lab (Hạ Tầng Điện Toán Đám Mây)",
    desc: "Thực hành thiết lập máy chủ EDA ảo hóa, lập lịch công việc hàng đợi LSF/SGE và viết script tự động hóa.",
    illustration: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=600&q=80",
    equipment: ["Cụm máy chủ ảo hóa RedHat Enterprise", "Docker / Kubernetes Orchestration", "Hệ thống lưu trữ NAS tốc độ cao"],
    software: ["RedHat Linux (RHEL 8+)", "LSF Job Scheduler", "GitLab CI/CD Pipelines"],
    tutorial: {
      title: "EDA Multi-User Job Queue Setup (LSF)",
      steps: [
        "Bước 1: Thiết lập tài khoản người dùng dùng chung NFS trên cụm máy chủ RedHat Enterprise.",
        "Bước 2: Khởi chạy LSF daemon và cấu hình hàng đợi làm việc mặc định cho kỹ sư vi mạch.",
        "Bước 3: Gửi một tác vụ giả lập sóng dài ngày (bsub -q long_running_sim 'vcs -f run.f').",
        "Bước 4: Sử dụng lệnh bjobs để giám sát tài nguyên CPU/RAM và thu hồi log kết quả từ xa."
      ]
    }
  },
  {
    id: "ai-hardware-lab",
    name: "AI Hardware Acceleration Lab",
    desc: "Nghiên cứu kiến trúc vi mạch tăng tốc phần cứng cho AI, tự động thiết kế kiến trúc NPU và Tensor Core.",
    illustration: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    equipment: ["NVIDIA Jetson AGX Orin Dev Kit", "Edge TPU Accelerators", "TensorFlow Processing Units"],
    software: ["TensorRT Compiler", "TVM Deep Learning Compiler", "Chisel / PyTorch Core"],
    tutorial: {
      title: "Tensor Core Acceleration Workshop",
      steps: [
        "Bước 1: Chuyển đổi mô hình PyTorch CNN sang định dạng trung gian ONNX gọn nhẹ.",
        "Bước 2: Sử dụng bộ biên dịch TensorRT tối ưu hóa biểu đồ tính toán và ghép các toán tử nhân ma trận.",
        "Bước 3: Lượng tử hóa mô hình từ số thực FP32 sang số nguyên INT8 để tối đa băng thông phần cứng.",
        "Bước 4: Đo đạc độ trễ suy luận trên chip Jetson Orin để xác nhận hiệu năng tăng tốc gấp 4 lần."
      ]
    }
  },
  {
    id: "iot-lab",
    name: "IoT & Sensory RF Lab (Mạch Không Dây & Cảm Biến)",
    desc: "Thiết kế bộ thu phát vô tuyến, ăng-ten tầm ngắn và mạng lưới cảm biến thông minh không dây.",
    illustration: "https://images.unsplash.com/photo-1518481612222-68bbe828ecd1?auto=format&fit=crop&w=600&q=80",
    equipment: ["SDR (Software Defined Radio)", "Máy phân tích phổ Anritsu MS2720T", "RF Signal Generators"],
    software: ["KiCad RF Extension", "Ansys HFSS", "GNURadio / MATLAB RF Toolbox"],
    tutorial: {
      title: "SDR Signal Analysis Tutorial",
      steps: [
        "Bước 1: Kết nối thiết bị SDR vào máy tính chạy môi trường GNURadio Companion.",
        "Bước 2: Thiết kế sơ đồ khối thu tín hiệu FM, bao gồm khối Source, Low Pass Filter và Audio Sink.",
        "Bước 3: Điều chỉnh tần số trung tâm trên máy phát tín hiệu RF để kiểm nghiệm độ nhạy tín hiệu thu được.",
        "Bước 4: Sử dụng máy phân tích phổ Anritsu đo đạc các hài bậc cao và lập biểu đồ truyền phát sóng."
      ]
    }
  },
  {
    id: "pcb-design-lab",
    name: "PCB Layout High-Speed Lab",
    desc: "Thiết kế bo mạch in đa lớp tốc độ cao, xử lý nhiễu điện từ EMI và toàn vẹn tín hiệu SI/PI.",
    illustration: "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=600&q=80",
    equipment: ["Kính hiển vi soi mạch phân giải cao", "Trạm hàn thiếc thông minh Hakko", "Máy khắc mạch PCB CNC siêu mịn"],
    software: ["Altium Designer 24", "Cadence Allegro PCB", "HyperLynx SI/PI Analyzer"],
    tutorial: {
      title: "High-Speed PCB Design & Impedance Matching",
      steps: [
        "Bước 1: Thiết lập Stack-up bo mạch 6 lớp trong Altium Designer với lớp GND chắn tín hiệu chuyên dụng.",
        "Bước 2: Định nghĩa luật căn đều chiều dài đường truyền (Differential Pairs) cho bus dữ liệu DDR4.",
        "Bước 3: Sử dụng HyperLynx chạy giả lập phản xạ tín hiệu (Reflection) và crosstalk nhiễu xuyên âm.",
        "Bước 4: Điều chỉnh độ rộng đường mạch (Impedance Matching 50 Ohm) để loại bỏ méo dạng sóng xung."
      ]
    }
  },
  {
    id: "verification-lab",
    name: "Verification & Emulation Lab",
    desc: "Mô phỏng tiền silicon, xây dựng các testbench ngẫu nhiên có ràng buộc sử dụng UVM tiên tiến.",
    illustration: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
    equipment: ["Cụm giả lập Synopsys ZeBu Server", "Hệ thống lưu trữ log phân tán", "Trạm kiểm soát sóng Verdi"],
    software: ["Synopsys VCS Simulator", "Cadence Xcelium", "Synopsys Verdi Debug Platform"],
    tutorial: {
      title: "SystemVerilog / UVM Constraint Random Verification",
      steps: [
        "Bước 1: Định nghĩa cấu trúc gói tin (UVM Sequence Item) với các biến ngẫu nhiên có ràng buộc constraint.",
        "Bước 2: Xây dựng Driver để chuyển đổi các transaction mức cao thành tín hiệu pin-level vật lý.",
        "Bước 3: Thiết lập Monitor thu thập tín hiệu đầu ra của chip và chuyển đến khối so sánh Scoreboard.",
        "Bước 4: Khởi chạy trình giả lập Synopsys VCS, thu thập báo cáo độ phủ chức năng (Functional Coverage)."
      ]
    }
  }
];

export default function LabSection({ language }: { language: "vi" | "en" | "zh" | "ko" }) {
  // Tabs for the interactive chip sandbox
  const [activeDemo, setActiveDemo] = useState<"gates" | "adder" | "kmap" | "fsm" | "binary">("gates");
  
  // Tab 1: Logic Gates states
  const [sw0, setSw0] = useState(false);
  const [sw1, setSw1] = useState(false);
  const [selectedGate, setSelectedGate] = useState<"AND" | "OR" | "XOR" | "NAND">("AND");
  const [logs, setLogs] = useState<string[]>([
    "System booted. Silicon simulator core initialized.",
    "Hardware PLL reference clock set to 50.00 MHz."
  ]);

  const addLog = (msg: string) => {
    const time = new Date().toLocaleTimeString();
    setLogs(prev => [`[${time}] ${msg}`, ...prev.slice(0, 4)]);
  };

  const getGateOutput = () => {
    if (selectedGate === "AND") return sw0 && sw1;
    if (selectedGate === "OR") return sw0 || sw1;
    if (selectedGate === "XOR") return sw0 !== sw1;
    if (selectedGate === "NAND") return !(sw0 && sw1);
    return false;
  };

  const toggleGateInput = (num: 0 | 1) => {
    if (num === 0) {
      setSw0(!sw0);
      addLog(`Gate Input A changed to ${!sw0 ? "1 (HIGH)" : "0 (LOW)"}`);
    } else {
      setSw1(!sw1);
      addLog(`Gate Input B changed to ${!sw1 ? "1 (HIGH)" : "0 (LOW)"}`);
    }
  };

  // Tab 2: Adder states
  const [addA, setAddA] = useState(false);
  const [addB, setAddB] = useState(false);
  const [addCin, setAddCin] = useState(false);

  const getAdderOutput = () => {
    const sum = addA !== addB !== addCin;
    const carry = (addA && addB) || (addCin && (addA !== addB));
    return { sum, carry };
  };
  const adderOut = getAdderOutput();

  // Tab 3: K-map states (2x2 grid representing functions of inputs A, B)
  // Indices represent: f(0,0), f(0,1), f(1,0), f(1,1) where rows are A=0,1 and cols are B=0,1
  const [kMap, setKMap] = useState<[boolean, boolean, boolean, boolean]>([false, true, true, false]);
  
  const toggleKMapCell = (idx: number) => {
    const nextMap = [...kMap] as [boolean, boolean, boolean, boolean];
    nextMap[idx] = !nextMap[idx];
    setKMap(nextMap);
    addLog(`K-Map Cell ${idx} changed to ${nextMap[idx] ? "1" : "0"}`);
  };

  const getKMapSOP = () => {
    const [f00, f01, f10, f11] = kMap;
    const trueCount = [f00, f01, f10, f11].filter(Boolean).length;
    if (trueCount === 4) return "Y = 1 (Tautology)";
    if (trueCount === 0) return "Y = 0";
    
    const terms: string[] = [];
    // Single optimization pairs
    const checkA = f10 && f11; // A (independent of B)
    const checkA_bar = f00 && f01; // A' (independent of B)
    const checkB = f01 && f11; // B (independent of A)
    const checkB_bar = f00 && f10; // B' (independent of A)

    let covered = [false, false, false, false];
    
    if (checkA) {
      terms.push("A");
      covered[2] = true;
      covered[3] = true;
    }
    if (checkA_bar) {
      terms.push("A'");
      covered[0] = true;
      covered[1] = true;
    }
    if (checkB) {
      if (!covered[1] || !covered[3]) {
        terms.push("B");
        covered[1] = true;
        covered[3] = true;
      }
    }
    if (checkB_bar) {
      if (!covered[0] || !covered[2]) {
        terms.push("B'");
        covered[0] = true;
        covered[2] = true;
      }
    }

    // Min-terms for uncovered single ones
    if (f00 && !covered[0]) terms.push("A'·B'");
    if (f01 && !covered[1]) terms.push("A'·B");
    if (f10 && !covered[2]) terms.push("A·B'");
    if (f11 && !covered[3]) terms.push("A·B");

    return "Y = " + terms.join(" + ");
  };

  // Tab 4: FSM states (detecting sequence 1-0-1)
  const [fsmState, setFsmState] = useState<number>(0); // 0=RESET, 1=S1(1), 2=S2(10), 3=S3(101-DETECTED)
  const [fsmInputHistory, setFsmInputHistory] = useState<number[]>([]);

  const feedFSMBit = (bit: 0 | 1) => {
    setFsmInputHistory(prev => [...prev.slice(-6), bit]);
    let nextState = 0;
    if (fsmState === 0) {
      nextState = bit === 1 ? 1 : 0;
    } else if (fsmState === 1) {
      nextState = bit === 0 ? 2 : 1;
    } else if (fsmState === 2) {
      nextState = bit === 1 ? 3 : 0;
    } else if (fsmState === 3) {
      nextState = bit === 1 ? 1 : 2;
    }
    setFsmState(nextState);
    const stateNames = ["RESET", "STATE_1 (Got '1')", "STATE_2 (Got '10')", "STATE_3 (DETECTED '101')"];
    addLog(`FSM Bit Input: ${bit} -> Transition to ${stateNames[nextState]}`);
  };

  const resetFSM = () => {
    setFsmState(0);
    setFsmInputHistory([]);
    addLog("FSM seq detector reset to state RESET");
  };

  // Tab 5: Binary Converter states
  const [decimalVal, setDecimalVal] = useState<number>(85); // 0-255

  const getBinaryBits = (val: number) => {
    const bits = [];
    for (let i = 7; i >= 0; i--) {
      bits.push((val >> i) & 1);
    }
    return bits;
  };
  const binaryBits = getBinaryBits(decimalVal);

  // Tutorial state modal
  const [activeTutorial, setActiveTutorial] = useState<LabDetail | null>(null);

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 text-left">
      
      {/* Interactive simulation widget with 5 Tabs */}
      <div className="p-6 md:p-8 rounded-2xl border border-white/5 bg-slate-900/20 backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 right-0 h-48 w-48 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        
        {/* Navigation Tabs Header */}
        <div className="flex flex-wrap gap-1 bg-slate-950/60 p-1.5 rounded-xl border border-white/5 mb-8">
          {[
            { id: "gates", label: "Logic Gates", icon: Cpu },
            { id: "adder", label: "Half/Full Adder", icon: Zap },
            { id: "kmap", label: "K-Map Simplification", icon: Layers },
            { id: "fsm", label: "FSM Seq Detector", icon: RefreshCw },
            { id: "binary", label: "Binary Register", icon: Binary }
          ].map(tab => {
            const Icon = tab.icon;
            const isTabActive = activeDemo === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveDemo(tab.id as any);
                  addLog(`Switched sandbox view to: ${tab.label}`);
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  isTabActive 
                    ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20" 
                    : "text-gray-400 hover:text-gray-200 hover:bg-slate-900"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Sandbox Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Interactive Controls & Theory */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            
            {/* 1. Logic Gates View Controls */}
            {activeDemo === "gates" && (
              <div className="space-y-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-[9px] font-mono text-amber-300 font-extrabold uppercase mb-2">
                    <Activity className="w-3 h-3" /> Gate Simulation
                  </span>
                  <h3 className="text-lg font-bold text-white">Mô phỏng Cổng Logic Số</h3>
                  <p className="text-xs text-gray-400 mt-1">Thay đổi các trạng thái tín hiệu đầu vào bằng công tắc gạt để quan sát sự chuyển dịch xung nhị phân qua các cổng logic cơ bản.</p>
                </div>

                <div className="space-y-3 bg-slate-950/40 p-4 rounded-xl border border-white/5">
                  <h4 className="text-[10px] font-mono uppercase text-indigo-400 font-bold">Input Signals</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-gray-300">Tín hiệu đầu vào A (SW0)</span>
                    <button onClick={() => toggleGateInput(0)} className="cursor-pointer">
                      {sw0 ? <ToggleRight className="w-10 h-10 text-indigo-400" /> : <ToggleLeft className="w-10 h-10 text-gray-600" />}
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-gray-300">Tín hiệu đầu vào B (SW1)</span>
                    <button onClick={() => toggleGateInput(1)} className="cursor-pointer">
                      {sw1 ? <ToggleRight className="w-10 h-10 text-indigo-400" /> : <ToggleLeft className="w-10 h-10 text-gray-600" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[10px] font-mono uppercase text-indigo-400 font-bold">Select Active Gate</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {(["AND", "OR", "XOR", "NAND"] as const).map(g => (
                      <button
                        key={g}
                        onClick={() => { setSelectedGate(g); addLog(`Selected Gate: ${g}`); }}
                        className={`py-2 text-xs font-mono font-bold rounded-lg border transition-all cursor-pointer ${
                          selectedGate === g 
                            ? "bg-indigo-500/20 border-indigo-500/40 text-white" 
                            : "bg-slate-950/40 border-white/5 text-gray-400 hover:text-white"
                        }`}
                      >
                        {g} GATE
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. Half/Full Adder Controls */}
            {activeDemo === "adder" && (
              <div className="space-y-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-mono text-emerald-300 font-extrabold uppercase mb-2">
                    <Zap className="w-3 h-3" /> Arithmetic Core
                  </span>
                  <h3 className="text-lg font-bold text-white">Mô phỏng Bộ Cộng Nhị Phân</h3>
                  <p className="text-xs text-gray-400 mt-1">Khối xử lý số học cơ bản ALU sử dụng các cổng XOR, AND và OR kết hợp để tính toán tổng (Sum) và số nhớ (Carry Out).</p>
                </div>

                <div className="space-y-3 bg-slate-950/40 p-4 rounded-xl border border-white/5">
                  <h4 className="text-[10px] font-mono uppercase text-indigo-400 font-bold">Adder Input Pins</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-gray-300">Tín hiệu A</span>
                    <button onClick={() => { setAddA(!addA); addLog(`Adder Input A = ${!addA ? "1" : "0"}`); }} className="cursor-pointer">
                      {addA ? <ToggleRight className="w-10 h-10 text-emerald-400" /> : <ToggleLeft className="w-10 h-10 text-gray-600" />}
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-gray-300">Tín hiệu B</span>
                    <button onClick={() => { setAddB(!addB); addLog(`Adder Input B = ${!addB ? "1" : "0"}`); }} className="cursor-pointer">
                      {addB ? <ToggleRight className="w-10 h-10 text-emerald-400" /> : <ToggleLeft className="w-10 h-10 text-gray-600" />}
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-gray-300">Số nhớ vào (Carry In)</span>
                    <button onClick={() => { setAddCin(!addCin); addLog(`Adder Input Carry In = ${!addCin ? "1" : "0"}`); }} className="cursor-pointer">
                      {addCin ? <ToggleRight className="w-10 h-10 text-emerald-400" /> : <ToggleLeft className="w-10 h-10 text-gray-600" />}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Karnaugh Map (K-Map) Controls */}
            {activeDemo === "kmap" && (
              <div className="space-y-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-pink-500/10 border border-pink-500/20 text-[9px] font-mono text-pink-300 font-extrabold uppercase mb-2">
                    <Layers className="w-3 h-3" /> Logic Optimization
                  </span>
                  <h3 className="text-lg font-bold text-white">Rút gọn Đại Số Karnaugh</h3>
                  <p className="text-xs text-gray-400 mt-1">Karnaugh Map giúp kỹ sư tối giản hóa số lượng cổng logic vật lý cần dùng bằng cách nhóm các ô giá trị kề nhau trên sơ đồ.</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/40 border border-white/5">
                  <h4 className="text-[10px] font-mono uppercase text-pink-400 font-bold mb-3">SOP Simplified Equation</h4>
                  <div className="bg-slate-950 p-3 rounded-lg border border-white/5 flex items-center justify-center">
                    <span className="text-base font-bold text-pink-400 font-mono tracking-wide">{getKMapSOP()}</span>
                  </div>
                  <p className="text-[10px] text-gray-500 mt-2 font-mono leading-relaxed">*Nhấp trực tiếp vào các ô 1/0 ở màn hiển thị bên phải để cập nhật phương trình biểu thức rút gọn.</p>
                </div>
              </div>
            )}

            {/* 4. FSM Sequence Detector Controls */}
            {activeDemo === "fsm" && (
              <div className="space-y-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/20 text-[9px] font-mono text-purple-300 font-extrabold uppercase mb-2">
                    <RefreshCw className="w-3 h-3" /> Sequential Logic
                  </span>
                  <h3 className="text-lg font-bold text-white">Mạch Trạng Thái FSM</h3>
                  <p className="text-xs text-gray-400 mt-1">Thiết kế một Sequence Detector phát hiện chuỗi nhị phân liên tiếp <strong>1-0-1</strong>. Trạng thái tiếp theo phụ thuộc hoàn toàn vào bit dữ liệu đưa vào.</p>
                </div>

                <div className="space-y-3 bg-slate-950/40 p-4 rounded-xl border border-white/5">
                  <h4 className="text-[10px] font-mono uppercase text-purple-400 font-bold">Feed Bits Sequence</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => feedFSMBit(0)}
                      className="py-2.5 bg-slate-950 hover:bg-slate-900 text-xs font-mono font-bold text-white rounded-lg border border-white/10 hover:border-purple-500/30 transition-all cursor-pointer"
                    >
                      Bơm BIT 0
                    </button>
                    <button
                      onClick={() => feedFSMBit(1)}
                      className="py-2.5 bg-slate-950 hover:bg-slate-900 text-xs font-mono font-bold text-white rounded-lg border border-white/10 hover:border-purple-500/30 transition-all cursor-pointer"
                    >
                      Bơm BIT 1
                    </button>
                  </div>
                  <button
                    onClick={resetFSM}
                    className="w-full py-2 bg-purple-500/10 hover:bg-purple-500/20 text-[10px] font-mono font-bold text-purple-300 rounded-lg border border-purple-500/20 transition-all cursor-pointer uppercase tracking-wider"
                  >
                    Reset FSM
                  </button>
                </div>
              </div>
            )}

            {/* 5. Binary Converter Controls */}
            {activeDemo === "binary" && (
              <div className="space-y-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 text-[9px] font-mono text-cyan-300 font-extrabold uppercase mb-2">
                    <Binary className="w-3 h-3" /> Data Register
                  </span>
                  <h3 className="text-lg font-bold text-white">Thanh Ghi Nhị Phân (8-bit)</h3>
                  <p className="text-xs text-gray-400 mt-1">Thanh ghi lưu trữ là cấu trúc phần cứng cơ bản của bộ nhớ đệm CPU. Xem dữ liệu số nguyên biến đổi trực tiếp sang dạng nhị phân, hex và octal.</p>
                </div>

                <div className="space-y-4 bg-slate-950/40 p-4 rounded-xl border border-white/5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[10px] font-mono uppercase text-cyan-400 font-bold">Decimal Input</h4>
                    <span className="text-xs font-mono text-white font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">{decimalVal}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="255"
                    value={decimalVal}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setDecimalVal(v);
                      addLog(`Decimal value modified to ${v}`);
                    }}
                    className="w-full accent-cyan-500 cursor-ew-resize bg-slate-900 rounded-lg"
                  />
                  <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-gray-400 pt-1">
                    <div className="bg-slate-950 p-2 rounded border border-white/5">
                      <span className="text-gray-500 block">HEXADECIMAL</span>
                      <span className="text-white font-bold">0x{decimalVal.toString(16).toUpperCase().padStart(2, "0")}</span>
                    </div>
                    <div className="bg-slate-950 p-2 rounded border border-white/5">
                      <span className="text-gray-500 block">OCTAL</span>
                      <span className="text-white font-bold">0o{decimalVal.toString(8).padStart(3, "0")}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom info banner */}
            <div className="pt-4 border-t border-white/5 text-[10px] font-mono text-gray-500">
              <span className="text-gray-400 block uppercase font-bold">Simulation Engine</span>
              <p className="mt-1 leading-relaxed">Bộ công cụ thiết kế vi mạch của ENGIXUS cho phép học viên viết code Verilog thực tế và chạy giả lập sóng timing trực tiếp trên nền tảng đám mây.</p>
            </div>
          </div>

          {/* Center panel: Graphical Schematic / Simulation Canvas */}
          <div className="lg:col-span-5 bg-[#060a17] rounded-xl border border-white/5 p-6 flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden">
            <span className="text-[9px] font-mono uppercase text-gray-500 absolute top-4 left-4 tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>LIVE RTL SCHEMATIC</span>
            </span>

            {/* 1. Schema Logic Gates */}
            {activeDemo === "gates" && (
              <div className="flex items-center gap-5 sm:gap-7 font-mono">
                <div className="flex flex-col gap-6 text-xs text-gray-400">
                  <div className="flex items-center gap-2">
                    <span className="text-indigo-400 font-bold">INPUT A</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${sw0 ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-gray-800 text-gray-400"}`}>
                      {sw0 ? "1" : "0"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-indigo-400 font-bold">INPUT B</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${sw1 ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-gray-800 text-gray-400"}`}>
                      {sw1 ? "1" : "0"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-9 items-center">
                  <div className={`w-12 h-[2px] ${sw0 ? "bg-emerald-400" : "bg-gray-700"} transition-colors duration-300`} />
                  <div className={`w-12 h-[2px] ${sw1 ? "bg-emerald-400" : "bg-gray-700"} transition-colors duration-300`} />
                </div>

                <div className="relative px-6 py-4 rounded-xl border border-indigo-500/30 bg-slate-900/80 shadow-lg min-w-[90px] text-center">
                  <div className="absolute inset-0 bg-indigo-500/5 rounded-xl pointer-events-none" />
                  <span className="text-sm font-black font-mono text-white tracking-widest">{selectedGate}</span>
                </div>

                <div className={`w-12 h-[2px] ${getGateOutput() ? "bg-emerald-400" : "bg-gray-700"} transition-colors duration-300`} />

                <div className="flex flex-col items-center gap-1.5">
                  <span className="text-[10px] text-gray-500">OUTPUT Y</span>
                  <div className={`px-3 py-1.5 rounded-lg text-xs font-black font-mono transition-all duration-300 border ${
                    getGateOutput() 
                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-lg shadow-emerald-500/10 animate-pulse" 
                      : "bg-slate-950 border-white/5 text-gray-600"
                  }`}>
                    {getGateOutput() ? "1" : "0"}
                  </div>
                </div>
              </div>
            )}

            {/* 2. Schema Adder */}
            {activeDemo === "adder" && (
              <div className="flex flex-col items-center gap-6 font-mono w-full max-w-sm">
                <div className="grid grid-cols-3 gap-4 text-xs text-center w-full">
                  <div className="bg-slate-950 p-2 rounded border border-white/5">
                    <span className="text-gray-500 text-[9px] block">A</span>
                    <span className={`text-xs font-bold ${addA ? "text-emerald-400" : "text-gray-500"}`}>{addA ? "1" : "0"}</span>
                  </div>
                  <div className="bg-slate-950 p-2 rounded border border-white/5">
                    <span className="text-gray-500 text-[9px] block">B</span>
                    <span className={`text-xs font-bold ${addB ? "text-emerald-400" : "text-gray-500"}`}>{addB ? "1" : "0"}</span>
                  </div>
                  <div className="bg-slate-950 p-2 rounded border border-white/5">
                    <span className="text-gray-500 text-[9px] block">CARRY IN (Cin)</span>
                    <span className={`text-xs font-bold ${addCin ? "text-emerald-400" : "text-gray-500"}`}>{addCin ? "1" : "0"}</span>
                  </div>
                </div>

                <div className="relative px-8 py-6 rounded-xl border border-emerald-500/30 bg-slate-900/80 shadow-lg text-center w-full">
                  <span className="text-xs font-black text-white tracking-widest block mb-1">1-BIT FULL ADDER</span>
                  <span className="text-[9px] text-indigo-400 font-bold block uppercase tracking-wider">Combines XOR, AND, OR</span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center w-full">
                  <div className={`p-2.5 rounded-xl border transition-all duration-300 ${
                    adderOut.sum 
                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-md shadow-emerald-500/5 animate-pulse" 
                      : "bg-slate-950 border-white/5 text-gray-600"
                  }`}>
                    <span className="text-[9px] text-gray-500 block uppercase">SUM (S)</span>
                    <span className="text-xs font-extrabold">{adderOut.sum ? "1" : "0"}</span>
                  </div>
                  <div className={`p-2.5 rounded-xl border transition-all duration-300 ${
                    adderOut.carry 
                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-md shadow-emerald-500/5 animate-pulse" 
                      : "bg-slate-950 border-white/5 text-gray-600"
                  }`}>
                    <span className="text-[9px] text-gray-500 block uppercase">CARRY OUT (Cout)</span>
                    <span className="text-xs font-extrabold">{adderOut.carry ? "1" : "0"}</span>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Schema K-Map */}
            {activeDemo === "kmap" && (
              <div className="font-mono flex flex-col items-center gap-4">
                <span className="text-[10px] text-gray-500 mb-1">AB TRUTH TABLE / CARNAUGH 2x2 MAP</span>
                <div className="grid grid-cols-2 gap-2 w-36 h-36">
                  {kMap.map((val, i) => {
                    // Coordinates: 00 -> f00, 01 -> f01, 10 -> f10, 11 -> f11
                    const r = Math.floor(i / 2);
                    const c = i % 2;
                    return (
                      <button
                        key={i}
                        onClick={() => toggleKMapCell(i)}
                        className={`flex flex-col items-center justify-center rounded-xl border transition-all cursor-pointer ${
                          val 
                            ? "bg-pink-500/20 border-pink-500/40 text-pink-300 shadow-md shadow-pink-500/10" 
                            : "bg-slate-950 border-white/5 text-gray-500 hover:border-pink-500/20"
                        }`}
                      >
                        <span className="text-[8px] text-gray-500">A={r},B={c}</span>
                        <span className="text-base font-black mt-1">{val ? "1" : "0"}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. Schema FSM Sequence Detector */}
            {activeDemo === "fsm" && (
              <div className="flex flex-col items-center gap-6 w-full font-mono text-xs">
                {/* State circles bubble path */}
                <div className="flex items-center gap-3 sm:gap-4 justify-between w-full max-w-sm px-2">
                  {[
                    { id: 0, label: "RESET", desc: "Start" },
                    { id: 1, label: "S1", desc: "Got '1'" },
                    { id: 2, label: "S2", desc: "Got '10'" },
                    { id: 3, label: "S3", desc: "GOT '101'" }
                  ].map(state => {
                    const isStateActive = fsmState === state.id;
                    const isDetected = state.id === 3 && isStateActive;
                    return (
                      <div key={state.id} className="flex flex-col items-center gap-1.5 flex-1 relative">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center border font-bold transition-all duration-300 text-center text-[11px] ${
                          isStateActive 
                            ? isDetected
                              ? "bg-emerald-500 text-slate-950 border-emerald-500 shadow-lg shadow-emerald-500/30 animate-pulse scale-110"
                              : "bg-purple-500/20 text-purple-300 border-purple-500 scale-110 ring-1 ring-purple-500/30"
                            : "bg-slate-950 border-white/5 text-gray-500"
                        }`}>
                          {state.label}
                        </div>
                        <span className="text-[8px] text-gray-500 font-semibold uppercase">{state.desc}</span>
                      </div>
                    );
                  })}
                </div>

                {/* History list */}
                <div className="bg-slate-950 p-3 rounded-xl border border-white/5 w-full text-center">
                  <span className="text-[9px] text-gray-500 uppercase block mb-1">Recent Bitstream History</span>
                  <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-white min-h-[16px]">
                    {fsmInputHistory.length === 0 ? (
                      <span className="text-gray-600 font-normal italic">Bơm bit để cấp dữ liệu đầu vào...</span>
                    ) : (
                      fsmInputHistory.map((bit, idx) => (
                        <span key={idx} className={`px-1.5 py-0.5 rounded text-[10px] ${bit === 1 ? "bg-purple-500/10 text-purple-300" : "bg-slate-900 text-gray-400"}`}>
                          {bit}
                        </span>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* 5. Schema Binary Converter Register */}
            {activeDemo === "binary" && (
              <div className="flex flex-col items-center gap-5 w-full font-mono">
                <div className="grid grid-cols-8 gap-1.5 sm:gap-2 w-full max-w-sm">
                  {binaryBits.map((bit, idx) => {
                    const exponent = 7 - idx;
                    return (
                      <div key={idx} className="flex flex-col items-center gap-1">
                        <span className="text-[8px] text-gray-600">2^{exponent}</span>
                        <div className={`w-9 py-2.5 rounded-lg border text-center font-black text-sm transition-all duration-300 ${
                          bit === 1 
                            ? "bg-cyan-500/20 border-cyan-500/40 text-cyan-300 shadow-md shadow-cyan-500/10 scale-105" 
                            : "bg-slate-950 border-white/5 text-gray-600"
                        }`}>
                          {bit}
                        </div>
                        <span className="text-[7px] text-gray-500">{bit === 1 ? 1 << exponent : 0}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="bg-slate-950/80 px-4 py-2.5 rounded-xl border border-white/5 text-center">
                  <span className="text-[9px] text-gray-500 uppercase block">Bit summation equation</span>
                  <span className="text-[10px] text-cyan-300 mt-1 font-bold block">
                    {binaryBits.map((b, i) => b === 1 ? (1 << (7 - i)) : null).filter(Boolean).join(" + ") || "0"} = {decimalVal}
                  </span>
                </div>
              </div>
            )}

          </div>

          {/* Right panel: Console logs or System Terminal logs */}
          <div className="lg:col-span-3 flex flex-col h-full justify-between p-4 bg-slate-950 rounded-xl border border-white/5">
            <div>
              <h4 className="text-xs font-mono uppercase text-gray-400 mb-3 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-indigo-400" /> Console Logs
              </h4>
              <div className="space-y-2 font-mono text-[10px] text-gray-500 max-h-[160px] overflow-y-auto">
                {logs.map((log, idx) => (
                  <p key={idx} className="leading-normal"><span className="text-indigo-500">&gt;</span> {log}</p>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 space-y-2 text-left">
              <span className="text-[9px] text-gray-500 uppercase block font-semibold">Active Chip Engine</span>
              <p className="text-[11px] text-gray-300">Học viên tại ENGIXUS được thực hành trực tiếp với EDA tools thương mại chạy thật trên đám mây.</p>
            </div>
          </div>

        </div>
      </div>

      {/* Grid of 8 physical semiconductor labs */}
      <div>
        <div className="max-w-2xl mb-10 text-left">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-400" /> Danh mục 8 Phòng Lab Công Nghiệp
          </h3>
          <p className="text-xs text-gray-400 mt-1">Các cơ sở nghiên cứu và phòng máy ảo hóa cao cấp hỗ trợ toàn vẹn chu trình thiết kế vi mạch.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {LABS_DATA.map((lab) => (
            <div 
              key={lab.id}
              className="group relative rounded-xl border border-white/5 bg-slate-900/40 overflow-hidden flex flex-col justify-between hover:border-indigo-500/30 transition-all duration-300"
            >
              {/* Picture banner */}
              <div className="relative h-32 w-full overflow-hidden">
                <img 
                  src={lab.illustration} 
                  alt={lab.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
              </div>

              {/* Lab info */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h4 className="text-xs font-extrabold text-white group-hover:text-indigo-400 transition-colors line-clamp-2">{lab.name}</h4>
                  <p className="text-[11px] text-gray-400 leading-relaxed line-clamp-3">{lab.desc}</p>
                </div>

                {/* Specs */}
                <div className="space-y-2 border-t border-white/5 pt-3">
                  <div>
                    <span className="text-[9px] font-mono text-indigo-300 uppercase block">Thiết bị phần cứng:</span>
                    <ul className="list-disc list-inside text-[9px] text-gray-400 space-y-0.5">
                      {lab.equipment.slice(0, 2).map((eq, i) => (
                        <li key={i} className="truncate">{eq}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <span className="text-[9px] font-mono text-purple-300 uppercase block">Hệ thống & Phần mềm:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {lab.software.map((sw, i) => (
                        <span key={i} className="px-1.5 py-0.5 rounded bg-slate-950 text-[8px] font-mono text-gray-300 border border-white/5">{sw}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Explore Button (Opens interactive tutorial) */}
                <button 
                  onClick={() => {
                    setActiveTutorial(lab);
                    addLog(`Opened interactive lab tutorial for: ${lab.name}`);
                  }}
                  className="w-full py-2 bg-slate-950 hover:bg-indigo-500 text-[10px] font-mono font-bold text-gray-400 hover:text-white rounded-lg border border-white/10 hover:border-indigo-500/30 transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>Xem Hướng Dẫn Lab</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Embedded Lab Tutorial Lightbox Modal */}
      {activeTutorial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-[#090d1e] rounded-2xl border border-white/10 p-6 md:p-8 shadow-2xl">
            <button 
              onClick={() => setActiveTutorial(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white cursor-pointer font-mono font-bold p-1.5"
            >
              ✕ CLOSE
            </button>
            
            <div className="space-y-6 text-left">
              <span className="px-3 py-1.5 rounded-full bg-indigo-500/10 text-indigo-300 font-mono text-xs border border-indigo-500/20 uppercase tracking-widest inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Cổng Học Viên - Tài Liệu Thực Hành</span>
              </span>

              <div>
                <h3 className="text-xl font-bold text-white">{activeTutorial.name}</h3>
                <span className="text-xs text-indigo-400 font-mono font-bold block mt-1 uppercase">{activeTutorial.tutorial.title}</span>
              </div>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono font-black text-gray-300 uppercase tracking-wider">Quy Trình Các Bước Thực Hành:</h4>
                <div className="space-y-2">
                  {activeTutorial.tutorial.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-slate-950/40 p-3.5 rounded-xl border border-white/5 font-sans">
                      <div className="w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 font-mono text-[10px] flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <p className="text-xs text-gray-300 leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-gray-500 uppercase font-black block">EDA Server Access</span>
                  <p className="text-[11px] text-gray-300">Yêu cầu tài khoản học viên để truy cập trạm làm việc Linux ảo hóa.</p>
                </div>
                <button 
                  onClick={() => {
                    setActiveTutorial(null);
                    alert("Đang khởi tạo kết nối SSH tới máy chủ EDA của ENGIXUS... Vui lòng đảm bảo bạn đã cài đặt VPN nội bộ.");
                  }}
                  className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-xs font-mono font-bold text-white rounded-xl transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <span>Kết nối Máy Chủ EDA</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
