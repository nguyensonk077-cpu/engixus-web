import { COURSES_DATA } from "../components/CourseList";
import { ROADMAP_ITEMS } from "../components/RoadmapSection";
import { LABS_DATA } from "../components/LabSection";
import { SERVICES_DATA } from "../components/ServicesSection";
import { NEWS_DATA } from "../components/NewsCenter";
import { INITIAL_POSTS } from "../components/ForumSection";
import { FAQS } from "../components/TuitionSection";

export interface SearchItem {
  id: string;
  title: string;
  category: "course" | "lab" | "mentor" | "article" | "service" | "faq" | "forum" | "roadmap";
  description: string;
  targetId?: string;
  targetPage: string;
  originalId?: string; // Reference to original item ID for custom event handling
}

// Fixed list of Elite Mentors as defined in App.tsx
const MENTORS_DATA = [
  {
    id: "mentor-son",
    name: "Dr. Nguyen Minh Son",
    role: "Ex-Samsung Semiconductor Architect",
    desc: "Hơn 12 năm dẫn dắt các dự án SoC lớn tại Hàn Quốc, chuyên gia hàng đầu về vi mạch tích hợp cao."
  },
  {
    id: "mentor-kim",
    name: "Prof. Kim Jae-Hyun",
    role: "Advisory Scientist, SK Hynix",
    desc: "Giáo sư hệ thống VLSI tích hợp, chuyên gia nghiên cứu thuật toán điều khiển bộ nhớ và băng thông cao."
  },
  {
    id: "mentor-nam",
    name: "Le Hoang Nam, M.Sc.",
    role: "EDA Automation Lead at Intel Sg",
    desc: "Chuyên gia tự động hóa luồng thiết kế IC CAD và tối ưu hóa hiệu năng tổng hợp logic (Synthesis)."
  },
  {
    id: "mentor-chen",
    name: "Ms. Sophia Chen",
    role: "Ex-TSMC Lead Physical Design",
    desc: "Hơn 9 năm kinh nghiệm triển khai physical layout và ký duyệt DRC timing cho các tiến trình sub-5nm."
  }
];

export function getUnifiedSearchIndex(): SearchItem[] {
  const index: SearchItem[] = [];

  // 1. Courses
  COURSES_DATA.forEach((course) => {
    index.push({
      id: `course-${course.id}`,
      originalId: course.id,
      title: course.title,
      category: "course",
      description: `${course.category} - ${course.description} (Thời lượng: ${course.duration}, Cấp độ: ${course.difficulty})`,
      targetPage: "courses",
      targetId: "course-list-anchor"
    });
  });

  // 2. Roadmaps
  ROADMAP_ITEMS.forEach((item) => {
    index.push({
      id: `roadmap-${item.id}`,
      originalId: item.courseId, // link directly to the course details if applicable
      title: item.title,
      category: "roadmap",
      description: `${item.step}: ${item.desc} (Kỹ năng: ${item.skills.join(", ")})`,
      targetPage: "roadmap",
      targetId: ""
    });
  });

  // 3. Labs
  LABS_DATA.forEach((lab) => {
    index.push({
      id: `lab-${lab.id}`,
      title: lab.name,
      category: "lab",
      description: `${lab.desc}. Thiết bị: ${lab.equipment.join(", ")}. Phần mềm: ${lab.software.join(", ")}`,
      targetPage: "lab",
      targetId: ""
    });
  });

  // 4. Services
  SERVICES_DATA.forEach((service) => {
    index.push({
      id: `service-${service.id}`,
      title: service.name,
      category: "service",
      description: `${service.desc} (Giá: ${service.price}, Thời lượng: ${service.duration})`,
      targetPage: "services",
      targetId: ""
    });
  });

  // 5. News
  NEWS_DATA.forEach((article) => {
    index.push({
      id: `news-${article.id}`,
      originalId: article.id,
      title: article.title,
      category: "article",
      description: `${article.summary} - Thể loại: ${article.category}, tác giả: ${article.author}`,
      targetPage: "news",
      targetId: ""
    });
  });

  // 6. Forum
  INITIAL_POSTS.forEach((post) => {
    index.push({
      id: `post-${post.id}`,
      originalId: post.id,
      title: post.title,
      category: "forum",
      description: `Chủ đề: ${post.category}. ${post.body} (Đăng bởi ${post.author} - ${post.role})`,
      targetPage: "forum",
      targetId: ""
    });
  });

  // 7. FAQ
  FAQS.forEach((faq, idx) => {
    index.push({
      id: `faq-${idx}`,
      title: faq.q,
      category: "faq",
      description: faq.a,
      targetPage: "courses", // or can scroll to tuition FAQ
      targetId: "payment-anchor"
    });
  });

  // 8. Mentors
  MENTORS_DATA.forEach((mentor) => {
    index.push({
      id: `mentor-${mentor.id}`,
      title: mentor.name,
      category: "mentor",
      description: `${mentor.role} - ${mentor.desc}`,
      targetPage: "courses",
      targetId: "mentor-anchor"
    });
  });

  return index;
}
