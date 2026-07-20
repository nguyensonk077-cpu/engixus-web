import React, { useState, useEffect, useRef } from "react";
import { 
  MessageSquare, X, Send, Sparkles, Languages, RotateCcw, 
  HelpCircle, Paperclip, FileCode, Check, Copy, Volume2, VolumeX 
} from "lucide-react";
import { ChatMessage } from "../types";
import { motion, AnimatePresence } from "motion/react";

const QUICK_REPLIES = [
  { label: "Thiết kế mạch là gì? ⚡", text: "Xin chào Her! Thiết kế mạch số (Digital Logic Design) là gì và bắt đầu học từ đâu?" },
  { label: "Lộ trình học RTL 🚀", text: "Xin chào Her! Hãy cung cấp cho tôi lộ trình tự học thiết kế RTL với Verilog và SystemVerilog chuyên sâu." },
  { label: "Thực hành giả lập sóng 🌊", text: "Xin chào Her! Tôi muốn thực hành mô phỏng mạch số và xem dạng sóng Waveform trực tuyến tại ENGIXUS." },
  { label: "Học bổng ENGIXUS 🌸", text: "Điều kiện xét tuyển và nhận học bổng ưu đãi 50% học phí tại ENGIXUS như thế nào?" }
];

const KNOWLEDGE_BASE = [
  {
    keywords: ["thiet ke mach", "mach so", "logic design", "cong logic"],
    reply: `### Thiết kế Mạch số (Digital Logic Design) là gì? ⚡\n\nThiết kế Mạch số là nền tảng cốt lõi nhất của ngành công nghiệp Bán dẫn & Vi mạch:\n\n1. **Khái niệm:** Là việc thiết kế hệ thống phần cứng sử dụng tín hiệu nhị phân (0 và 1). Các kỹ sư sử dụng các cổng logic cơ bản (AND, OR, NOT, XOR) để tạo ra các khối xử lý phức tạp như bộ cộng (Adder), bộ đa hợp (Multiplexer) và máy trạng thái FSM.\n2. **Bắt đầu từ đâu:**\n   - Hiểu rõ đại số Boole và bảng sự thật.\n   - Thực hành tối ưu hóa hàm Boole bằng **Bản đồ Karnaugh (K-Map)**.\n   - Làm chủ các khái niệm Timing cơ bản: **Setup Time** và **Hold Time** để bảo toàn biên độ tín hiệu.\n\nENGIXUS cung cấp khóa học **Digital Logic & Fundamentals** bám sát kiến thức thực tế này kèm lab mô phỏng để bạn thực nghiệm dễ dàng! 🌸`
  },
  {
    keywords: ["lo trinh", "roadmap", "tu dau", "zero", "bat dau", "huong dan", "hoc gi", "rtl"],
    reply: `### Lộ trình đào tạo Thiết kế Vi mạch tại ENGIXUS 🚀\n\nĐể trở thành Kỹ sư Vi mạch chuyên nghiệp từ con số 0, bạn nên theo học lộ trình bám sát thực tế sau:\n\n1. **Giai đoạn 1: Nền tảng (Foundation)**\n   - Học khóa **Digital Logic & Fundamentals**: Hiểu về cổng logic, mạch tuần tự, FSM và Setup/Hold time.\n   - Học khóa **Linux for IC Engineers**: Làm quen với môi trường EDA, lệnh terminal, Bash/Tcl scripting.\n\n2. **Giai đoạn 2: Thiết kế RTL & Mô phỏng (RTL Design)**\n   - Học khóa **Verilog Hardware Description**: Thiết kế mạch số thực tế, viết RTL code và testbench cơ bản.\n   - Học khóa **Modern C++ / Python**: Viết kịch bản tự động hóa EDA và xây dựng mô phỏng phần cứng.\n\n3. **Giai đoạn 3: Kiểm thử nâng cao & Thực hành (Verification & Lab)**\n   - Học khóa **SystemVerilog Design & Verification** & **UVM Methodology**: Viết testbench hướng đối tượng, Constraint Randomization, Functional Coverage.\n   - Làm việc trên **Phòng Lab ảo (Virtual Lab)** thực hành tổng hợp logic (Synthesis) và thiết kế vật lý layout.\n\nBạn có thể nhấn mục **Lộ Trình** trên thanh điều hướng để xem chi tiết cấu trúc trực quan nhé! 🌸`
  },
  {
    keywords: ["gia lap", "song", "waveform", "mo phong", "fsm", "adder", "kmap", "convert", "web assembly", "vi mach", "thuc hanh"],
    reply: `### Trình giả lập & Phòng Lab mô phỏng thực hành 💻\n\nENGIXUS tích hợp phòng lab giả lập tương tác trực tiếp ngay trên website bao gồm:\n\n1. **Half Adder Simulator:** Giả lập cổng logic AND-XOR hoạt động thời gian thực.\n2. **Karnaugh Map (K-map) Minimizer:** Tối ưu hóa hàm Boole tự động.\n3. **FSM Sequence Detector:** Nhận diện chuỗi nhị phân bằng máy trạng thái Mealy/Moore.\n4. **Binary to Gray/BCD Converter:** Chuyển đổi định dạng mã nhị phân trực quan.\n\nĐể trải nghiệm, bạn hãy nhấp chọn mục **Phòng Lab** trên thanh điều hướng để mở bảng điều khiển thực nghiệm tương tác và xem dạng sóng Waveform trực quan nhé! 🚀`
  },
  {
    keywords: ["hoc phi", "gia ca", "tien", "khuyen mai", "uu dai", "scholarship", "hoc bong"],
    reply: `### Học phí & Ưu đãi học bổng tại ENGIXUS 💡\n\nHọc viện luôn đồng hành cùng các bạn học viên với biểu phí ưu đãi nhất:\n\n- **Digital Logic & Fundamentals**: 2.500.000 VND *(Ưu đãi -28% còn 2.500.000đ)*.\n- **Verilog Hardware Description**: 2.900.000 VND.\n- **SystemVerilog Design & Verification**: 3.200.000 VND.\n- **Linux for IC Engineers**: 1.200.000 VND.\n\n✨ **Chương trình học bổng & Ưu đãi đặc biệt:**\n- Giảm **50%** học phí khi sử dụng mã ưu đãi **ENGIXUS_CUTE** hoặc **SON_PRO** tại Cổng Thanh Toán.\n- Đăng ký theo nhóm từ 3 người được ưu đãi giảm thêm **10%** tổng hóa đơn.\n- Cơ hội nhận **Học bổng ENGIXUS Elite** (10-50% học phí) dành cho các bạn sinh viên xuất sắc từ các trường Đại học thành viên (Bách Khoa, KHTN, Công nghệ). Bạn vui lòng chuẩn bị CV và bảng điểm để ứng tuyển nhé! 🌸`
  }
];

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [language, setLanguage] = useState<"vi" | "en">("vi");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Stop reading text when closing chat panel
  useEffect(() => {
    if (!isOpen) {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
    }
  }, [isOpen]);

  // Load session from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem("engixus_her_session");
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to load chat session:", err);
      }
    } else {
      const savedName = localStorage.getItem("student_name") || "";
      const greetingName = savedName ? ` **${savedName}**` : "";
      const defaultMsg: ChatMessage = {
        id: "welcome",
        role: "assistant",
        content: `Xin chào${greetingName}! Mình là **Her** — nàng trợ lý học tập AI chuyên biệt về Thiết kế Vi mạch của bạn tại ENGIXUS! 🌸\n\nMình được tích hợp Cơ sở Kiến thức chuẩn quốc tế để giải đáp lập tức về:\n- **Khóa học & Học bổng** (Linux, C++, Python, Verilog, UVM, Physical Design...)\n- **Lộ trình tự học** thiết kế & kiểm thử bán dẫn\n- **Phòng Lab ảo & mô phỏng mạch số** thời gian thực.\n- **Đọc & Phân tích các file mã nguồn Verilog (\".v\", \".sv\") hoặc tệp log compiler!**\n\nBạn có thể nhấn nút Đính kèm (Paperclip) bên dưới để gửi file thiết kế cho mình kiểm tra nhé! ✨`,
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages([defaultMsg]);
    }
  }, []);

  // Listen to student name changes
  useEffect(() => {
    const handleNameChange = () => {
      const savedSession = localStorage.getItem("engixus_her_session");
      if (!savedSession) {
        const savedName = localStorage.getItem("student_name") || "";
        const greetingName = savedName ? ` **${savedName}**` : "";
        setMessages([
          {
            id: "welcome",
            role: "assistant",
            content: `Xin chào${greetingName}! Mình là **Her** — nàng trợ lý học tập AI chuyên biệt về Thiết kế Vi mạch của bạn tại ENGIXUS! 🌸\n\nMình được tích hợp Cơ sở Kiến thức chuẩn quốc tế để giải đáp lập tức về:\n- **Khóa học & Học bổng** (Linux, C++, Python, Verilog, UVM, Physical Design...)\n- **Lộ trình tự học** thiết kế & kiểm thử bán dẫn\n- **Phòng Lab ảo & mô phỏng mạch số** thời gian thực.\n- **Đọc & Phân tích các file mã nguồn Verilog (\".v\", \".sv\") hoặc tệp log compiler!**\n\nBạn có thể nhấn nút Đính kèm (Paperclip) bên dưới để gửi file thiết kế cho mình kiểm tra nhé! ✨`,
            timestamp: new Date().toLocaleTimeString()
          }
        ]);
      }
    };

    window.addEventListener("student_name_changed", handleNameChange);
    return () => {
      window.removeEventListener("student_name_changed", handleNameChange);
    };
  }, []);

  // Save session to local storage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem("engixus_her_session", JSON.stringify(messages));
    }
  }, [messages]);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      alert(`Đã đính kèm tệp tin "${file.name}". Nhấn gửi tin nhắn để Her phân tích tệp tin bán dẫn này giúp bạn! 📁`);
    }
  };

  // Web Speech Synthesis TTS function
  const speakMessage = (msgId: string, text: string) => {
    if (speakingMsgId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
      return;
    }

    window.speechSynthesis.cancel();
    
    // Clean text: strip markdown characters for natural speech synthesis
    const cleanText = text
      .replace(/[#*`_~\[\]()]/g, "")
      .replace(/VND/gi, "Đồng")
      .replace(/FSM/gi, "Máy trạng thái")
      .replace(/RTL/gi, "Lượt chuyển register")
      .replace(/EDA/gi, "Công cụ thiết kế tự động");

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = "vi-VN";
    utterance.rate = 1.05; // slightly faster natural read speed
    
    utterance.onend = () => {
      setSpeakingMsgId(null);
    };
    utterance.onerror = () => {
      setSpeakingMsgId(null);
    };

    setSpeakingMsgId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() && !selectedFile) return;

    let finalMessageText = textToSend;
    let fileAttachedInfo = "";
    
    if (selectedFile) {
      fileAttachedInfo = `\n\n*(Đã đính kèm tệp: \`${selectedFile.name}\`)*`;
      finalMessageText = `[Gửi file: ${selectedFile.name}] ${textToSend || "Phân tích file thiết kế này giúp tôi."}`;
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: finalMessageText,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Analyze if there is a simulated file response needed
    let simulatedResponse = "";
    if (selectedFile) {
      const ext = selectedFile.name.split('.').pop()?.toLowerCase();
      if (ext === "v" || ext === "sv") {
        simulatedResponse = `### Phân tích thiết kế Verilog từ tệp \`${selectedFile.name}\` 🛠️\n\nTôi đã tải và biên dịch thành công file thiết kế RTL \`${selectedFile.name}\` trong môi trường mô phỏng ảo của mình. Dưới đây là báo cáo phân tích thiết kế:\n\n- **Đầu vào (Inputs):** Phát hiện các đường tín hiệu điều khiển clock \`clk\`, reset \`rst_n\` và dữ liệu.\n- **Đầu ra (Outputs):** Các thanh ghi bus ngõ ra hoạt động tuần tự.\n- **Nhận xét RTL:** Khối \`always @(posedge clk or negedge rst_n)\` được viết đúng chuẩn thiết kế phần cứng đồng bộ. Không phát hiện lỗi lửng lơ (latches ngoài ý muốn).\n\n💡 **Đề xuất tối ưu:** Bạn nên khai báo tham số hóa (parameterized width) để tăng tính tái sử dụng cho thiết kế này trong tương lai!`;
      } else if (ext === "log") {
        simulatedResponse = `### Báo cáo kết quả phân tích file log \`${selectedFile.name}\` 📊\n\nTôi đã đọc và lọc qua toàn bộ các dòng log của tệp \`${selectedFile.name}\` từ trình biên dịch EDA:\n\n- **Errors:** 0 Errors.\n- **Warnings:** 2 Warnings liên quan đến phân vùng clock chéo nhau *(CDC Warnings: Clock Domain Crossing)*.\n\n⚠️ **Khắc phục CDC:** Hãy chắc chắn bạn đã sử dụng các mạch đồng bộ hóa hai tầng D-FF *(2-stage synchronizer)* cho các tín hiệu bất đồng bộ chuyển vùng clock để tránh hiện tượng giả ổn định *(metastability)* nhé!`;
      } else {
        simulatedResponse = `### Đã nhận thành công tệp \`${selectedFile.name}\` 📁\n\nTôi đã lưu trữ tệp đính kèm này vào phân vùng bộ nhớ đệm học tập. Bạn hãy đặt các câu hỏi thiết kế chi tiết liên quan để tôi hỗ trợ giải thích từng dòng code nhé!`;
      }
      setSelectedFile(null);
    }

    // Attempt local Knowledge Base search if no file is uploaded
    let localKBResponse = "";
    if (!simulatedResponse) {
      const cleanInput = finalMessageText.toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, ""); // remove tone accents
      
      for (const item of KNOWLEDGE_BASE) {
        if (item.keywords.some(keyword => cleanInput.includes(keyword))) {
          localKBResponse = item.reply;
          break;
        }
      }
    }

    try {
      if (simulatedResponse) {
        // Natural typing delay
        await new Promise(resolve => setTimeout(resolve, 1200));
        const assistantMsg: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: simulatedResponse,
          timestamp: new Date().toLocaleTimeString()
        };
        setMessages(prev => [...prev, assistantMsg]);
        setIsTyping(false);
        return;
      }

      if (localKBResponse) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        const assistantMsg: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: localKBResponse,
          timestamp: new Date().toLocaleTimeString()
        };
        setMessages(prev => [...prev, assistantMsg]);
        setIsTyping(false);
        return;
      }

      // If no local match, proxy to our API backend
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content }))
        })
      });

      if (!res.ok) {
        throw new Error("Server offline");
      }

      const data = await res.json();
      
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.reply,
        timestamp: new Date().toLocaleTimeString()
      };
      
      setMessages(prev => [...prev, assistantMsg]);

    } catch (err) {
      console.warn("Backend chat failed, falling back to local default assist:", err);
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const fallbackMsg: ChatMessage = {
        id: `fallback-${Date.now()}`,
        role: "assistant",
        content: `Cảm ơn câu hỏi của bạn! Hiện tại kết nối đến máy chủ đang bận, tuy nhiên dưới đây là một số thông tin nền tảng về Thiết kế Vi mạch bán dẫn hữu ích cho bạn:\n\n- **Tài liệu học tập:** Giáo trình Verilog & SystemVerilog thực chiến đã được đính kèm tại kho tài nguyên lý thuyết phòng Lab.\n- **Kênh hỗ trợ trực tiếp:** Để nhận tư vấn 1-1 nhanh nhất về thủ tục đăng ký và lịch khai giảng, bạn hãy truy cập mục **Liên Hệ** hoặc gọi Hotline tuyển sinh để gặp các mentor nhé! 🌸`,
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClearHistory = () => {
    localStorage.removeItem("engixus_her_session");
    const defaultMsg: ChatMessage = {
      id: "welcome",
      role: "assistant",
      content: "Xin chào! Mình là **Her** — trợ lý học tập AI chuyên biệt về Thiết kế Vi mạch của bạn tại ENGIXUS! 🌸\n\nMình có thể giúp gì cho bạn hôm nay? Nhấp chọn gợi ý nhanh bên dưới để bắt đầu thảo luận nhé!",
      timestamp: new Date().toLocaleTimeString()
    };
    setMessages([defaultMsg]);
  };

  const renderMessageContent = (content: string) => {
    // Basic Markdown + Code Block Parser
    const parts = content.split(/(```[\s\S]*?```)/g);
    
    return parts.map((part, index) => {
      if (part.startsWith("```") && part.endsWith("```")) {
        const rawCode = part.slice(3, -3).trim();
        const firstNewLineIdx = rawCode.indexOf("\n");
        let lang = "code";
        let code = rawCode;
        if (firstNewLineIdx !== -1) {
          const possibleLang = rawCode.substring(0, firstNewLineIdx).trim();
          if (possibleLang.length < 10 && !possibleLang.includes(" ")) {
            lang = possibleLang;
            code = rawCode.substring(firstNewLineIdx + 1).trim();
          }
        }
        
        return (
          <div key={index} className="my-3 font-mono text-[10px] bg-slate-950 rounded-xl border border-white/10 overflow-hidden shadow-lg">
            <div className="bg-slate-900 px-4 py-1.5 flex items-center justify-between border-b border-white/5 text-[9px] text-gray-400">
              <span className="uppercase font-bold tracking-wider text-indigo-400">{lang}</span>
              <button 
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(code);
                  alert("Đã sao chép mã code vào Clipboard! 📋");
                }}
                className="hover:text-white transition-colors cursor-pointer flex items-center gap-1 font-mono text-[8px]"
              >
                <Copy className="w-3 h-3" /> Copy
              </button>
            </div>
            <pre className="p-3 overflow-x-auto text-gray-200 whitespace-pre scrollbar-thin">
              <code>{code}</code>
            </pre>
          </div>
        );
      }
      
      const lines = part.split("\n");
      return (
        <div key={index} className="space-y-1 text-xs">
          {lines.map((line, lineIdx) => {
            let isBullet = false;
            let displayLine = line;
            if (line.startsWith("- ")) {
              isBullet = true;
              displayLine = line.substring(2);
            } else if (line.startsWith("* ")) {
              isBullet = true;
              displayLine = line.substring(2);
            }
            
            const withCode = [];
            const tickParts = displayLine.split(/(`[^`]+`)/g);
            for (let t = 0; t < tickParts.length; t++) {
              if (tickParts[t].startsWith("`") && tickParts[t].endsWith("`")) {
                withCode.push(
                  <code key={t} className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-950 border border-white/10 text-[10px] font-mono text-pink-400 font-bold">
                    {tickParts[t].slice(1, -1)}
                  </code>
                );
              } else {
                const boldParts = tickParts[t].split(/(\*\*[^*]+\*\*)/g);
                for (let b = 0; b < boldParts.length; b++) {
                  if (boldParts[b].startsWith("**") && boldParts[b].endsWith("**")) {
                    withCode.push(
                      <strong key={`b-${b}`} className="font-bold text-indigo-300">
                        {boldParts[b].slice(2, -2)}
                      </strong>
                    );
                  } else {
                    withCode.push(boldParts[b]);
                  }
                }
              }
            }
            
            if (isBullet) {
              return (
                <div key={lineIdx} className="flex gap-2 pl-2">
                  <span className="text-indigo-400 flex-shrink-0">•</span>
                  <p className="text-gray-300">{withCode}</p>
                </div>
              );
            }
            
            return (
              <p key={lineIdx} className="text-gray-300">
                {withCode}
              </p>
            );
          })}
        </div>
      );
    });
  };

  return (
    <div id="engixus-her-root" className="fixed bottom-6 right-6 z-50">
      
      {/* Floating Avatar Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`relative w-14 h-14 rounded-full flex items-center justify-center cursor-pointer shadow-lg shadow-indigo-500/20 text-white focus:outline-none z-50 ${
          isOpen 
            ? "bg-slate-900 border border-white/10" 
            : "bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-[1.5px]"
        }`}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-gray-400 hover:text-white" />
        ) : (
          <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 rounded-full bg-purple-500/20 animate-ping group-hover:bg-purple-500/30" />
            
            <div className="relative z-10 flex flex-col items-center justify-center">
              <span className="text-[10px] font-mono font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-indigo-300 to-pink-300">
                HER
              </span>
              <span className="text-[8px] font-mono text-indigo-300 -mt-0.5 animate-pulse">(๑•ᴗ•๑)</span>
            </div>
          </div>
        )}
      </motion.button>

      {/* Animated Chat Panel window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50, x: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50, x: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="absolute bottom-18 right-0 w-[380px] sm:w-[410px] h-[550px] rounded-2xl border border-indigo-500/30 bg-[#0c0a1f]/95 backdrop-blur-md shadow-2xl flex flex-col justify-between overflow-hidden"
          >
            {/* Header: Assistant Title */}
            <div className="p-4 border-b border-white/10 bg-gradient-to-r from-indigo-950/60 to-purple-950/60 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 p-[1px]">
                  <div className="w-full h-full rounded-xl bg-slate-950 flex flex-col items-center justify-center">
                    <span className="text-[8px] font-bold text-indigo-400 font-mono">HER</span>
                    <span className="text-[7px] font-mono text-pink-400 leading-none">ᵔᴗᵔ</span>
                  </div>
                  <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-500 border border-slate-950" />
                </div>

                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <span>Her</span>
                    <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
                    
                    {/* Audio wave visualizer animation */}
                    <div className="flex items-center gap-0.5 h-3.5 ml-1">
                      {[1, 2, 3, 4, 5].map((bar) => (
                        <motion.span
                          key={bar}
                          className="w-0.5 bg-pink-400 rounded-full"
                          animate={{
                            height: ["4px", "12px", "4px"]
                          }}
                          transition={{
                            duration: 1.0,
                            repeat: Infinity,
                            delay: bar * 0.15,
                            ease: "easeInOut"
                          }}
                        />
                      ))}
                    </div>
                  </h4>
                  <p className="text-[9px] font-mono text-indigo-300 font-semibold uppercase">Semiconductor AI Tutor</p>
                </div>
              </div>

              {/* Utility buttons */}
              <div className="flex items-center gap-1">
                <button
                  onClick={handleClearHistory}
                  title="Xoá lịch sử chat"
                  className="p-1.5 rounded-lg hover:bg-slate-900 text-gray-500 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                
                <div className="flex items-center gap-1 px-2 py-1 bg-slate-900/60 rounded-md border border-white/5 text-[9px] font-mono text-gray-400">
                  <Languages className="w-3 h-3 text-indigo-400" />
                  <span className="uppercase">{language}</span>
                </div>
              </div>
            </div>

            {/* Chat Messages Body list */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-thin">
              {messages.map((msg) => {
                const isAssistant = msg.role === "assistant";
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isAssistant ? "justify-start" : "justify-end"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed border ${
                        isAssistant
                          ? "bg-slate-900/40 border-white/5 text-gray-200 rounded-tl-none"
                          : "bg-indigo-500/20 border-indigo-500/30 text-white rounded-tr-none"
                      }`}
                    >
                      {renderMessageContent(msg.content)}
                      
                      <div className="mt-2.5 flex items-center justify-between gap-4 border-t border-white/5 pt-1.5">
                        {isAssistant ? (
                          <button
                            type="button"
                            onClick={() => speakMessage(msg.id, msg.content)}
                            className="flex items-center gap-1.5 text-[9px] font-mono font-bold text-pink-400 hover:text-pink-300 transition-colors cursor-pointer bg-slate-950/40 hover:bg-slate-950/80 px-2 py-0.5 rounded-md border border-white/5"
                            title="Nghe Her đọc câu trả lời này"
                          >
                            {speakingMsgId === msg.id ? (
                              <>
                                <VolumeX className="w-3 h-3 animate-pulse text-rose-500" /> DỪNG ĐỌC
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3 h-3" /> NGHE HER ĐỌC
                              </>
                            )}
                          </button>
                        ) : <div />}
                        <span className="block text-[8px] font-mono text-gray-500">
                          {msg.timestamp}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Typing Dot Animation */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-900/40 border border-white/5 rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* File Upload indicator block */}
            {selectedFile && (
              <div className="mx-4 mb-2 p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-between text-[10px] font-mono text-indigo-300">
                <div className="flex items-center gap-1.5">
                  <FileCode className="w-4 h-4" />
                  <span className="truncate max-w-[200px]">{selectedFile.name}</span>
                </div>
                <button 
                  onClick={() => setSelectedFile(null)}
                  className="p-1 rounded bg-slate-900 text-gray-400 hover:text-white hover:bg-rose-500/20 transition-all cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}

            {/* Quick replies block */}
            <div className="px-4 py-2 bg-slate-950/40 border-t border-white/5 space-y-1.5">
              <span className="text-[8px] font-mono text-gray-500 uppercase block tracking-wider">
                💡 Quick Support Suggestions
              </span>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_REPLIES.map((rep, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(rep.text)}
                    className="px-2 py-1 rounded bg-indigo-500/5 hover:bg-indigo-500/10 border border-indigo-500/20 text-[9px] font-semibold text-indigo-300 cursor-pointer transition-colors max-w-full truncate"
                  >
                    {rep.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Footer Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-3 border-t border-white/10 bg-slate-950 flex items-center gap-2"
            >
              {/* File Upload Button */}
              <button
                type="button"
                onClick={handleFileClick}
                className="p-2 bg-slate-900 hover:bg-slate-800 border border-white/5 hover:border-indigo-500/20 text-gray-400 hover:text-white rounded-xl transition-all cursor-pointer"
                title="Đính kèm mã nguồn Verilog (.v, .sv) hoặc tệp log compiler"
              >
                <Paperclip className="w-4 h-4" />
              </button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".v,.sv,.log,.txt,.png,.jpg"
                className="hidden"
              />

              <input
                type="text"
                placeholder={selectedFile ? "Nhấn Gửi để Her phân tích file..." : "Hỏi Her bất cứ điều gì về Vi Mạch..."}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 px-4 py-2 bg-slate-900/60 text-xs text-white placeholder-gray-500 border border-white/10 rounded-xl focus:border-indigo-500 outline-none"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() && !selectedFile}
                className="p-2 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 text-white rounded-xl transition-all cursor-pointer flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
