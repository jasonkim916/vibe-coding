import { useState } from "react";
import { motion } from "motion/react";
import { X, Calendar, Tag } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "./ui/dialog";
import { Badge } from "./ui/badge";

interface StoryPost {
  id: number;
  title: string;
  date: string;
  image: string;
  description: string;
  fullContent: string;
  tags: string[];
  images: string[];
}

export default function Story() {
  const [selectedPost, setSelectedPost] = useState<StoryPost | null>(null);
  const [filter, setFilter] = useState<string>("all");

  const stories: StoryPost[] = [
    {
      id: 1,
      title: "멘토링 프로그램 성공 스토리",
      date: "2026.03.15",
      image: "https://images.unsplash.com/photo-1632932693914-89b90ae3d16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2x1bnRlZXIlMjB0ZWFjaGluZyUyMGNoaWxkcmVufGVufDF8fHx8MTc3NTQ2MzUwOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "대학생 멘토와 함께한 6개월, 수학 성적이 30점 향상되었습니다",
      fullContent: "베트남 출신 이주배경청소년 민지(가명)는 수학에 어려움을 겪고 있었습니다. 하지만 대학생 멘토와의 꾸준한 1:1 멘토링을 통해 6개월 만에 수학 성적이 30점이나 향상되었습니다. 민지는 이제 수학 선생님이 되는 것이 꿈이라고 합니다.",
      tags: ["멘토링", "교육지원"],
      images: [
        "https://images.unsplash.com/photo-1632932693914-89b90ae3d16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2x1bnRlZXIlMjB0ZWFjaGluZyUyMGNoaWxkcmVufGVufDF8fHx8MTc3NTQ2MzUwOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        "https://images.unsplash.com/photo-1769201153045-98827f62996b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMGVkdWNhdGlvbiUyMGhhcHB5JTIwc3R1ZGVudHN8ZW58MXx8fHwxNzc1NDcwOTcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      ],
    },
    {
      id: 2,
      title: "문화체험 프로그램 - 국립중앙박물관 방문",
      date: "2026.03.10",
      image: "https://images.unsplash.com/photo-1769673310924-a4009022b790?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGN1bHR1cmFsJTIwYWN0aXZpdHl8ZW58MXx8fHwxNzc1NDcwOTcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "20명의 청소년들과 함께한 한국 문화 탐방",
      fullContent: "이주배경청소년 20명이 국립중앙박물관을 방문하여 한국의 역사와 문화를 체험했습니다. 많은 청소년들이 처음으로 박물관을 방문한 이번 프로그램을 통해 한국 문화에 대한 이해와 자부심을 높일 수 있었습니다.",
      tags: ["문화체험"],
      images: [
        "https://images.unsplash.com/photo-1769673310924-a4009022b790?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGN1bHR1cmFsJTIwYWN0aXZpdHl8ZW58MXx8fHwxNzc1NDcwOTcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      ],
    },
    {
      id: 3,
      title: "교재 지원 사업",
      date: "2026.03.05",
      image: "https://images.unsplash.com/photo-1760267973986-5370a55550f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwc3R1ZHlpbmclMjBib29rc3xlbnwxfHx8fDE3NzU0NzA5NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "50명의 학생들에게 학습 교재를 전달했습니다",
      fullContent: "경제적 어려움으로 학습 교재를 구입하지 못했던 50명의 이주배경청소년들에게 필요한 교재를 지원했습니다. 여러분의 후원으로 아이들이 학업에 집중할 수 있는 환경을 만들어주셨습니다.",
      tags: ["교육지원"],
      images: [
        "https://images.unsplash.com/photo-1760267973986-5370a55550f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwc3R1ZHlpbmclMjBib29rc3xlbnwxfHx8fDE3NzU0NzA5NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      ],
    },
    {
      id: 4,
      title: "다문화 가정 긴급 생활비 지원",
      date: "2026.02.28",
      image: "https://images.unsplash.com/photo-1653566031304-2bae3d104a11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdWx0aWN1bHR1cmFsJTIwY2hpbGRyZW4lMjBsZWFybmluZ3xlbnwxfHx8fDE3NzU0NzA5NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "갑작스러운 어려움에 처한 가정에 긴급 지원",
      fullContent: "갑작스러운 가정 사정으로 경제적 어려움에 처한 10가구에 긴급 생활비를 지원했습니다. 신속한 지원으로 가정이 안정을 되찾고 아이들이 학업을 계속할 수 있게 되었습니다.",
      tags: ["긴급구호"],
      images: [
        "https://images.unsplash.com/photo-1653566031304-2bae3d104a11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdWx0aWN1bHR1cmFsJTIwY2hpbGRyZW4lMjBsZWFybmluZ3xlbnwxfHx8fDE3NzU0NzA5NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      ],
    },
    {
      id: 5,
      title: "진로 탐색 워크숍",
      date: "2026.02.20",
      image: "https://images.unsplash.com/photo-1758270704524-596810e891b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBjbGFzc3Jvb218ZW58MXx8fHwxNzc1NDQ0ODE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "30명의 청소년과 함께한 진로 설계 프로그램",
      fullContent: "다양한 직업을 가진 멘토들과의 만남을 통해 30명의 이주배경청소년들이 자신의 미래를 설계할 수 있는 기회를 가졌습니다. 꿈을 향한 구체적인 계획을 세우는 소중한 시간이었습니다.",
      tags: ["멘토링", "교육지원"],
      images: [
        "https://images.unsplash.com/photo-1758270704524-596810e891b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBjbGFzc3Jvb218ZW58MXx8fHwxNzc1NDQ0ODE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      ],
    },
    {
      id: 6,
      title: "여름 캠프 2025",
      date: "2026.02.15",
      image: "https://images.unsplash.com/photo-1769201153045-98827f62996b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMGVkdWNhdGlvbiUyMGhhcHB5JTIwc3R1ZGVudHN8ZW58MXx8fHwxNzc1NDcwOTcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "2박 3일 동안 함께한 추억의 시간",
      fullContent: "60명의 이주배경청소년들이 참여한 여름 캠프에서 팀워크, 리더십, 그리고 우정을 배웠습니다. 다양한 문화적 배경을 가진 친구들과 함께 소중한 추억을 만들었습니다.",
      tags: ["문화체험"],
      images: [
        "https://images.unsplash.com/photo-1769201153045-98827f62996b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMGVkdWNhdGlvbiUyMGhhcHB5JTIwc3R1ZGVudHN8ZW58MXx8fHwxNzc1NDcwOTcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      ],
    },
  ];

  const tags = ["교육지원", "문화체험", "멘토링", "긴급구호"];

  const filteredStories = filter === "all" 
    ? stories 
    : stories.filter(story => story.tags.includes(filter));

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            활동 이야기
          </h1>
          <p className="text-gray-600 text-lg">
            Bridge the Gap의 따뜻한 변화를 확인하세요
          </p>
        </div>

        {/* Filter Tags */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setFilter("all")}
            className={`px-6 py-2 rounded-full transition-all ${
              filter === "all"
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            전체
          </button>
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`px-6 py-2 rounded-full transition-all ${
                filter === tag
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-white text-gray-600 hover:bg-gray-100"
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              onClick={() => setSelectedPost(story)}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all cursor-pointer group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex flex-wrap gap-2 mb-2">
                    {story.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-white/90 text-gray-900"
                      >
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                  <Calendar className="w-4 h-4" />
                  {story.date}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {story.title}
                </h3>
                <p className="text-gray-600 line-clamp-2">
                  {story.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <Dialog open={!!selectedPost} onOpenChange={() => setSelectedPost(null)}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            {selectedPost && (
              <div>
                <DialogTitle className="text-2xl font-bold mb-4">
                  {selectedPost.title}
                </DialogTitle>
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                  <Calendar className="w-4 h-4" />
                  {selectedPost.date}
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedPost.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      #{tag}
                    </Badge>
                  ))}
                </div>
                <div className="space-y-4 mb-6">
                  {selectedPost.images.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`${selectedPost.title} ${idx + 1}`}
                      className="w-full rounded-lg"
                    />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {selectedPost.fullContent}
                </p>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
