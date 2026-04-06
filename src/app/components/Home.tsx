import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import Slider from "react-slick";
import { motion, useInView } from "motion/react";
import { Heart, Users, TrendingUp, Target, BookOpen, Home as HomeIcon } from "lucide-react";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Counter animation component
function AnimatedCounter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [end, duration, isInView]);

  return <div ref={ref}>{count.toLocaleString()}</div>;
}

export default function Home() {
  const heroImages = [
    {
      url: "https://images.unsplash.com/photo-1769201153045-98827f62996b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMGVkdWNhdGlvbiUyMGhhcHB5JTIwc3R1ZGVudHN8ZW58MXx8fHwxNzc1NDcwOTcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "아이들의 내일이",
      subtitle: "한국의 미래가 됩니다",
    },
    {
      url: "https://images.unsplash.com/photo-1653566031304-2bae3d104a11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdWx0aWN1bHR1cmFsJTIwY2hpbGRyZW4lMjBsZWFybmluZ3xlbnwxfHx8fDE3NzU0NzA5NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "함께 배우고",
      subtitle: "함께 성장합니다",
    },
    {
      url: "https://images.unsplash.com/photo-1758270704524-596810e891b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBjbGFzc3Jvb218ZW58MXx8fHwxNzc1NDQ0ODE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "모두가 함께하는",
      subtitle: "더 나은 세상",
    },
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    fade: true,
    arrows: false,
  };

  const impactData = {
    totalDonation: 523450000,
    beneficiaries: 1247,
    volunteers: 342,
    goalProgress: 68,
  };

  const values = [
    {
      icon: Users,
      title: "포용 (Inclusion)",
      description: "모든 이주배경 청소년이 차별 없이 동등한 기회를 얻을 수 있도록 합니다",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: TrendingUp,
      title: "성장 (Growth)",
      description: "교육과 멘토링을 통해 청소년들의 잠재력을 최대한 발휘할 수 있도록 돕습니다",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: Target,
      title: "자립 (Self-reliance)",
      description: "스스로 꿈을 이루고 사회의 당당한 구성원으로 자리잡을 수 있도록 지원합니다",
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] overflow-hidden">
        <Slider {...sliderSettings}>
          {heroImages.map((image, index) => (
            <div key={index} className="relative h-[600px] md:h-[700px]">
              <div className="absolute inset-0">
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
              </div>
              <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-4">
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-4xl md:text-6xl font-bold mb-4"
                >
                  {image.title}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-xl md:text-3xl mb-8"
                >
                  {image.subtitle}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <Button
                    asChild
                    size="lg"
                    className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-full px-8 py-6 text-lg shadow-2xl"
                  >
                    <Link to="/donate">지금 바로 후원하기</Link>
                  </Button>
                </motion.div>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      {/* Impact Dashboard */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              이만큼의 마음이 모였습니다
            </h2>
            <p className="text-gray-600 text-lg">
              여러분의 따뜻한 후원이 아이들의 미래를 밝힙니다
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Total Donation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-xl">
                  <Heart className="w-6 h-6 text-white fill-white" />
                </div>
                <h3 className="text-gray-600">누적 후원금</h3>
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-2">
                <AnimatedCounter end={impactData.totalDonation} />원
              </p>
            </motion.div>

            {/* Beneficiaries */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-gradient-to-br from-amber-500 to-orange-500 p-3 rounded-xl">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-gray-600">수혜 청소년 수</h3>
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-2">
                <AnimatedCounter end={impactData.beneficiaries} />명
              </p>
            </motion.div>

            {/* Volunteers */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-3 rounded-xl">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-gray-600">함께한 봉사자</h3>
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-2">
                <AnimatedCounter end={impactData.volunteers} />명
              </p>
            </motion.div>
          </div>

          {/* Goal Progress */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-gray-900">
                2026년 목표 달성률
              </h3>
              <span className="text-3xl font-bold text-blue-600">
                {impactData.goalProgress}%
              </span>
            </div>
            <Progress value={impactData.goalProgress} className="h-4" />
            <p className="text-gray-600 mt-4">
              목표액 10억원 중 {(impactData.goalProgress / 100 * 1000000000).toLocaleString()}원 달성
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              우리의 가치
            </h2>
            <p className="text-gray-600 text-lg">
              Bridge the Gap이 추구하는 세 가지 핵심 가치입니다
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200 p-8 hover:shadow-2xl transition-all duration-300"
              >
                <div className={`bg-gradient-to-br ${value.color} p-4 rounded-xl inline-block mb-6 group-hover:scale-110 transition-transform`}>
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${value.color} transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left`} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-cyan-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            함께 만드는 변화
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl mb-8 opacity-90"
          >
            여러분의 작은 관심이 이주배경 청소년들의 큰 희망이 됩니다
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              asChild
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 rounded-full px-8 py-6 text-lg"
            >
              <Link to="/donate">후원하기</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 rounded-full px-8 py-6 text-lg"
            >
              <Link to="/story" className="text-blue-600">활동 이야기 보기</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}