import { useState } from "react";
import { motion } from "motion/react";
import { 
  Heart, 
  Download, 
  Calendar, 
  TrendingUp, 
  Award,
  Mail,
  Phone,
  MapPin
} from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

export default function MyPage() {
  const [user] = useState({
    name: "김민수",
    email: "minsu.kim@example.com",
    phone: "010-1234-5678",
    address: "서울시 강남구",
    joinDate: "2024.01.15",
    totalDonation: 450000,
    monthlyDonation: 30000,
    donationMonths: 15,
  });

  const donationHistory = [
    { date: "2026.03", amount: 30000, type: "정기" },
    { date: "2026.02", amount: 30000, type: "정기" },
    { date: "2026.01", amount: 50000, type: "일시" },
    { date: "2025.12", amount: 30000, type: "정기" },
    { date: "2025.11", amount: 30000, type: "정기" },
    { date: "2025.10", amount: 100000, type: "일시" },
  ];

  const monthlyTrend = [
    { month: "10월", amount: 100000 },
    { month: "11월", amount: 30000 },
    { month: "12월", amount: 30000 },
    { month: "1월", amount: 50000 },
    { month: "2월", amount: 30000 },
    { month: "3월", amount: 30000 },
  ];

  const badges = [
    { 
      title: "첫 후원", 
      description: "첫 후원을 완료했습니다",
      icon: "🎉",
      earned: true 
    },
    { 
      title: "6개월 후원", 
      description: "6개월 이상 후원했습니다",
      icon: "⭐",
      earned: true 
    },
    { 
      title: "1년 후원", 
      description: "1년 이상 후원했습니다",
      icon: "🏆",
      earned: true 
    },
    { 
      title: "누적 50만원", 
      description: "누적 50만원 이상 후원",
      icon: "💎",
      earned: false 
    },
  ];

  const impactStories = [
    {
      title: "민지의 성장 스토리",
      date: "2026.02.20",
      description: "여러분의 후원으로 민지가 수학 성적을 30점 올렸습니다",
      image: "https://images.unsplash.com/photo-1769201153045-98827f62996b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMGVkdWNhdGlvbiUyMGhhcHB5JTIwc3R1ZGVudHN8ZW58MXx8fHwxNzc1NDcwOTcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "교재 지원 사업",
      date: "2026.01.15",
      description: "50명의 학생들이 새 교재를 받았습니다",
      image: "https://images.unsplash.com/photo-1760267973986-5370a55550f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwc3R1ZHlpbmclMjBib29rc3xlbnwxfHx8fDE3NzU0NzA5NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  const handleDownloadReceipt = () => {
    // Mock receipt download
    alert("기부금 영수증이 다운로드됩니다");
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-cyan-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            마이페이지
          </h1>
          <p className="text-gray-600 text-lg">
            {user.name}님의 따뜻한 나눔 현황입니다
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="p-6 bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-white/20 p-3 rounded-xl">
                  <Heart className="w-6 h-6 fill-white" />
                </div>
                <h3 className="text-lg opacity-90">누적 후원금</h3>
              </div>
              <p className="text-4xl font-bold">
                {user.totalDonation.toLocaleString()}원
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-6 bg-gradient-to-br from-amber-500 to-orange-500 text-white">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-white/20 p-3 rounded-xl">
                  <Calendar className="w-6 h-6" />
                </div>
                <h3 className="text-lg opacity-90">후원 기간</h3>
              </div>
              <p className="text-4xl font-bold">{user.donationMonths}개월</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="p-6 bg-gradient-to-br from-green-500 to-emerald-500 text-white">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-white/20 p-3 rounded-xl">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-lg opacity-90">월 정기 후원</h3>
              </div>
              <p className="text-4xl font-bold">
                {user.monthlyDonation.toLocaleString()}원
              </p>
            </Card>
          </motion.div>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">개요</TabsTrigger>
            <TabsTrigger value="history">후원 내역</TabsTrigger>
            <TabsTrigger value="impact">나의 영향</TabsTrigger>
            <TabsTrigger value="profile">프로필</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Monthly Trend */}
              <Card className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  월별 후원 추이
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={monthlyTrend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="amount" 
                      stroke="#3B82F6" 
                      strokeWidth={2}
                      dot={{ fill: "#3B82F6", r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              {/* Badges */}
              <Card className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Award className="w-6 h-6 text-amber-500" />
                  나의 뱃지
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {badges.map((badge, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border-2 text-center transition-all ${
                        badge.earned
                          ? "border-amber-400 bg-amber-50"
                          : "border-gray-200 bg-gray-50 opacity-50"
                      }`}
                    >
                      <div className="text-4xl mb-2">{badge.icon}</div>
                      <h4 className="font-bold text-sm text-gray-900 mb-1">
                        {badge.title}
                      </h4>
                      <p className="text-xs text-gray-600">
                        {badge.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Impact Stories */}
            <Card className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                나의 후원으로 바뀐 변화
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {impactStories.map((story, index) => (
                  <div
                    key={index}
                    className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                  >
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <p className="text-sm text-gray-500 mb-1">{story.date}</p>
                      <h4 className="font-bold text-gray-900 mb-2">
                        {story.title}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {story.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">후원 내역</h3>
                <Button
                  variant="outline"
                  onClick={handleDownloadReceipt}
                  className="gap-2"
                >
                  <Download className="w-4 h-4" />
                  영수증 다운로드
                </Button>
              </div>
              <div className="space-y-3">
                {donationHistory.map((donation, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-blue-100 p-3 rounded-lg">
                        <Heart className="w-5 h-5 text-blue-600 fill-blue-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">
                          {donation.date}
                        </p>
                        <Badge variant="secondary">{donation.type}</Badge>
                      </div>
                    </div>
                    <p className="text-xl font-bold text-gray-900">
                      {donation.amount.toLocaleString()}원
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Impact Tab */}
          <TabsContent value="impact" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                나의 후원 임팩트
              </h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <p className="text-gray-700">교육 지원 기여도</p>
                    <p className="font-bold text-blue-600">75%</p>
                  </div>
                  <Progress value={75} className="h-3" />
                  <p className="text-sm text-gray-600 mt-2">
                    3명의 청소년이 교재를 지원받았습니다
                  </p>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <p className="text-gray-700">멘토링 프로그램 기여도</p>
                    <p className="font-bold text-amber-600">50%</p>
                  </div>
                  <Progress value={50} className="h-3" />
                  <p className="text-sm text-gray-600 mt-2">
                    1회의 멘토링 세션을 지원했습니다
                  </p>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <p className="text-gray-700">문화체험 기여도</p>
                    <p className="font-bold text-green-600">60%</p>
                  </div>
                  <Progress value={60} className="h-3" />
                  <p className="text-sm text-gray-600 mt-2">
                    2명의 청소년이 문화체험에 참여했습니다
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                감사 메시지
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {user.name}님의 따뜻한 마음 덕분에 이주배경청소년들이 더 나은 교육 환경에서 
                성장하고 있습니다. 지난 {user.donationMonths}개월 동안 {user.totalDonation.toLocaleString()}원의 
                후원으로 많은 아이들에게 희망을 전달해주셨습니다. 진심으로 감사드립니다.
              </p>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                회원 정보
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
                  <Mail className="w-5 h-5 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">이메일</p>
                    <p className="font-semibold text-gray-900">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
                  <Phone className="w-5 h-5 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">전화번호</p>
                    <p className="font-semibold text-gray-900">{user.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
                  <MapPin className="w-5 h-5 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">주소</p>
                    <p className="font-semibold text-gray-900">{user.address}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
                  <Calendar className="w-5 h-5 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">가입일</p>
                    <p className="font-semibold text-gray-900">{user.joinDate}</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t">
                <Button variant="outline" className="w-full">
                  정보 수정
                </Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
