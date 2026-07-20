import { VideoLesson } from "../types";

// Configuration for administrator to later connect YouTube API
export const YOUTUBE_API_CONFIG = {
  apiKey: "", // Add Google YouTube Data API Key here
  playlistId: "PL-YOUR_PLAYLIST_ID_HERE", // Add Playlist ID here
  enabled: false, // Set to true to switch from mock data to real YouTube API
};

// Curated Semiconductor Lessons
const MOCK_VIDEOS: VideoLesson[] = [
  {
    id: "semicon-01",
    title: "How microchips are made - Silicon Wafer Production",
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    channel: "Global Foundry Insights",
    duration: "14:20",
    difficulty: "Beginner",
    category: "Manufacturing",
    description: "Go inside a cleanroom to witness the spectacular process of transforming sand into high-purity crystalline silicon wafers, the foundations of all modern computing.",
    youtubeUrl: "https://www.youtube.com/embed/AMU_H_7r46c"
  },
  {
    id: "semicon-02",
    title: "Introduction to VLSI & ASICs: Digital Design Flow",
    thumbnail: "https://images.unsplash.com/photo-1581092334651-ddf26d9aae9d?auto=format&fit=crop&w=800&q=80",
    channel: "Silicon Silicon",
    duration: "21:45",
    difficulty: "Beginner",
    category: "RTL Design",
    description: "An overview of Very Large Scale Integration (VLSI) flow, covering the transition from register-transfer level (RTL) definitions down to physical layouts on wafers.",
    youtubeUrl: "https://www.youtube.com/embed/9SnxK6_YIsU"
  },
  {
    id: "semicon-03",
    title: "Deep Dive into SystemVerilog OOP Concepts",
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    channel: "Verilog Masterclass",
    duration: "32:10",
    difficulty: "Intermediate",
    category: "Verification",
    description: "Unlock class parameters, inheritance, polymorphism, and virtual interfaces in SystemVerilog. Build robust simulation objects for your testbenches.",
    youtubeUrl: "https://www.youtube.com/embed/0G6LIsg7gT0"
  },
  {
    id: "semicon-04",
    title: "Understanding UVM Testbench Architecture",
    thumbnail: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    channel: "Advanced Verification",
    duration: "45:00",
    difficulty: "Advanced",
    category: "Verification",
    description: "Step-by-step breakdown of the Universal Verification Methodology (UVM) topology: agents, sequencers, drivers, monitors, and scoreboards.",
    youtubeUrl: "https://www.youtube.com/embed/8I8V9D2Kj40"
  },
  {
    id: "semicon-05",
    title: "What is GAAFET? 3nm & 2nm Transistor Architectures",
    thumbnail: "https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?auto=format&fit=crop&w=800&q=80",
    channel: "Future Chip Tech",
    duration: "18:35",
    difficulty: "Intermediate",
    category: "Advanced Technology",
    description: "Explore the evolution from planar MOSFETs to FinFETs, and finally Gate-All-Around (GAA) nanosheets that power 3nm and 2nm silicon nodes.",
    youtubeUrl: "https://www.youtube.com/embed/Q5Ksc739bW0"
  },
  {
    id: "semicon-06",
    title: "FPGA Design Flow & Vivado Tool Suite Tutorial",
    thumbnail: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80",
    channel: "FPGA Academy",
    duration: "28:50",
    difficulty: "Intermediate",
    category: "FPGA Prototyping",
    description: "Complete guide to logic synthesis, behavioral simulation, pin assignment, and bitstream generation using AMD-Xilinx Vivado suite.",
    youtubeUrl: "https://www.youtube.com/embed/K8qY_T9rYis"
  },
  {
    id: "semicon-07",
    title: "Introduction to Physical Design: Placement & CTS",
    thumbnail: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
    channel: "EDA Automation Hub",
    duration: "25:15",
    difficulty: "Advanced",
    category: "Physical Design",
    description: "Deep dive into clock tree synthesis (CTS) and critical timing constraints in modern placement algorithms to eliminate setup and hold violations.",
    youtubeUrl: "https://www.youtube.com/embed/D3vV8Yd_I7g"
  },
  {
    id: "semicon-08",
    title: "Chiplet Packaging & High Bandwidth Memory (HBM3)",
    thumbnail: "https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&w=800&q=80",
    channel: "Advanced Packaging Group",
    duration: "16:40",
    difficulty: "Advanced",
    category: "Advanced Technology",
    description: "Learn how heterogeneous integration via high-speed silicon interposers and TSVs bypasses reticle limit constraints, creating mega multi-chip systems.",
    youtubeUrl: "https://www.youtube.com/embed/lA0gE1X-Vf0"
  },
  {
    id: "semicon-09",
    title: "Linux Environment Mastery for EDA Tool Operations",
    thumbnail: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=800&q=80",
    channel: "Linux IC Pro",
    duration: "19:15",
    difficulty: "Beginner",
    category: "Infrastructure",
    description: "Learn essential terminal setups, alias setups, and standard shell automation crucial for running industry-standard Synopsis, Cadence, and Siemens EDA tools.",
    youtubeUrl: "https://www.youtube.com/embed/m_uXgK2F7uE"
  }
];

export interface FetchVideosParams {
  category: string;
  difficulty: string;
  search: string;
  page: number;
  limit: number;
}

export const fetchVideoLessons = async (params: FetchVideosParams): Promise<{
  videos: VideoLesson[];
  hasMore: boolean;
  total: number;
}> => {
  // If YouTube Integration is enabled and API key exists, we can fetch real YouTube playlist data
  if (YOUTUBE_API_CONFIG.enabled && YOUTUBE_API_CONFIG.apiKey) {
    try {
      const url = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=${params.limit}&playlistId=${YOUTUBE_API_CONFIG.playlistId}&key=${YOUTUBE_API_CONFIG.apiKey}`;
      const res = await fetch(url);
      const data = await res.json();
      
      if (data.items) {
        // Map YouTube response to VideoLesson type
        const youtubeVideos: VideoLesson[] = data.items.map((item: any, index: number) => {
          const videoId = item.snippet.resourceId.videoId;
          return {
            id: `yt-${videoId}`,
            title: item.snippet.title,
            thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.medium?.url,
            channel: item.snippet.channelTitle || "YouTube Channel",
            duration: "YouTube",
            difficulty: index % 3 === 0 ? "Beginner" : index % 3 === 1 ? "Intermediate" : "Advanced",
            category: "General",
            description: item.snippet.description,
            youtubeUrl: `https://www.youtube.com/embed/${videoId}`
          };
        });

        // Filter based on client parameters
        let filtered = youtubeVideos;
        if (params.search) {
          const s = params.search.toLowerCase();
          filtered = filtered.filter(v => v.title.toLowerCase().includes(s) || v.description.toLowerCase().includes(s));
        }

        const startIndex = (params.page - 1) * params.limit;
        const endIndex = startIndex + params.limit;
        const paginated = filtered.slice(startIndex, endIndex);

        return {
          videos: paginated,
          hasMore: endIndex < filtered.length,
          total: filtered.length
        };
      }
    } catch (err) {
      console.error("Failed to fetch real YouTube API data, falling back to cached silicon lessons:", err);
    }
  }

  // Default elegant mock data filter & pagination
  return new Promise((resolve) => {
    // Simulate real network response latency
    setTimeout(() => {
      let filtered = [...MOCK_VIDEOS];

      // Filter by category
      if (params.category && params.category !== "All") {
        filtered = filtered.filter(
          v => v.category.toLowerCase() === params.category.toLowerCase()
        );
      }

      // Filter by difficulty or Popular / Newest
      if (params.difficulty && params.difficulty !== "All") {
        if (params.difficulty === "Popular") {
          // Curate some popular ones
          filtered = filtered.filter(v => v.id === "semicon-01" || v.id === "semicon-04" || v.id === "semicon-05" || v.id === "semicon-08");
        } else if (params.difficulty === "Newest") {
          // Newest items
          filtered = filtered.filter(v => v.id === "semicon-07" || v.id === "semicon-08" || v.id === "semicon-09" || v.id === "semicon-02");
        } else {
          filtered = filtered.filter(
            v => v.difficulty.toLowerCase() === params.difficulty.toLowerCase()
          );
        }
      }

      // Filter by search query
      if (params.search) {
        const query = params.search.toLowerCase();
        filtered = filtered.filter(
          v =>
            v.title.toLowerCase().includes(query) ||
            v.description.toLowerCase().includes(query) ||
            v.category.toLowerCase().includes(query) ||
            v.channel.toLowerCase().includes(query)
        );
      }

      // Paginate
      const startIndex = (params.page - 1) * params.limit;
      const endIndex = startIndex + params.limit;
      const paginatedVideos = filtered.slice(startIndex, endIndex);

      resolve({
        videos: paginatedVideos,
        hasMore: endIndex < filtered.length,
        total: filtered.length
      });
    }, 400); // realistic latency
  });
};
