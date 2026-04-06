import { useState } from "react";
import { motion } from "motion/react";
import { Check, Heart, CreditCard, Smartphone } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Card } from "./ui/card";
import { toast } from "sonner";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";

export default function Donate() {
  const [step, setStep] = useState(1);
  const [donationType, setDonationType] = useState<"monthly" | "onetime">("monthly");
  const [amount, setAmount] = useState(30000);
  const [customAmount, setCustomAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");

  const presetAmounts = [10000, 30000, 50000, 100000];

  const transparencyData = [
    { name: "교육비", value: 60, color: "#3B82F6" },
    { name: "생활비", value: 20, color: "#F59E0B" },
    { name: "운영비", value: 20, color: "#10B981" },
  ];

  const handleSubmit = () => {
    if (!paymentMethod) {
      toast.error("결제 방법을 선택해주세요");
      return;
    }
    
    toast.success("후원이 완료되었습니다!", {
      description: `${amount.toLocaleString()}원이 성공적으로 후원되었습니다.`,
    });
    
    // Reset form
    setStep(1);
    setDonationType("monthly");
    setAmount(30000);
    setCustomAmount("");
    setPaymentMethod("");
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                후원 유형을 선택해주세요
              </h2>
              <p className="text-gray-600">
                정기 후원은 지속적인 지원을 가능하게 합니다
              </p>
            </div>

            <RadioGroup
              value={donationType}
              onValueChange={(value) => setDonationType(value as "monthly" | "onetime")}
            >
              <Card
                className={`p-6 cursor-pointer transition-all ${
                  donationType === "monthly"
                    ? "border-blue-600 border-2 bg-blue-50"
                    : "border-gray-200 hover:border-blue-300"
                }`}
                onClick={() => setDonationType("monthly")}
              >
                <div className="flex items-start gap-4">
                  <RadioGroupItem value="monthly" id="monthly" />
                  <div className="flex-1">
                    <Label htmlFor="monthly" className="text-lg font-semibold cursor-pointer">
                      정기 후원
                    </Label>
                    <p className="text-gray-600 mt-1">
                      매월 자동으로 후원되어 지속적인 도움을 드릴 수 있습니다
                    </p>
                    <div className="mt-3 bg-blue-100 text-blue-800 px-3 py-1 rounded-full inline-block text-sm">
                      추천
                    </div>
                  </div>
                </div>
              </Card>

              <Card
                className={`p-6 cursor-pointer transition-all ${
                  donationType === "onetime"
                    ? "border-blue-600 border-2 bg-blue-50"
                    : "border-gray-200 hover:border-blue-300"
                }`}
                onClick={() => setDonationType("onetime")}
              >
                <div className="flex items-start gap-4">
                  <RadioGroupItem value="onetime" id="onetime" />
                  <div className="flex-1">
                    <Label htmlFor="onetime" className="text-lg font-semibold cursor-pointer">
                      일시 후원
                    </Label>
                    <p className="text-gray-600 mt-1">
                      한 번의 후원으로 즉시 도움을 드릴 수 있습니다
                    </p>
                  </div>
                </div>
              </Card>
            </RadioGroup>

            <Button
              onClick={() => setStep(2)}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-6 text-lg rounded-full"
            >
              다음 단계로
            </Button>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                후원 금액을 선택해주세요
              </h2>
              <p className="text-gray-600">
                여러분의 마음이 아이들의 미래를 밝힙니다
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {presetAmounts.map((preset) => (
                <Card
                  key={preset}
                  className={`p-6 cursor-pointer transition-all text-center ${
                    amount === preset && !customAmount
                      ? "border-blue-600 border-2 bg-blue-50"
                      : "border-gray-200 hover:border-blue-300"
                  }`}
                  onClick={() => {
                    setAmount(preset);
                    setCustomAmount("");
                  }}
                >
                  <div className="text-2xl font-bold text-gray-900 mb-2">
                    {preset.toLocaleString()}원
                  </div>
                  <div className="text-sm text-gray-600">
                    {preset === 10000 && "기본 교재 1권"}
                    {preset === 30000 && "한 달 교재비"}
                    {preset === 50000 && "멘토링 1회"}
                    {preset === 100000 && "문화체험 1회"}
                  </div>
                </Card>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <p className="text-amber-800 text-sm">
                💡 <strong>3만원이면</strong> 한 명의 청소년에게 한 달치 교재를 선물할 수 있습니다
              </p>
            </div>

            <div>
              <Label htmlFor="custom-amount">직접 입력</Label>
              <Input
                id="custom-amount"
                type="number"
                placeholder="원하는 금액을 입력하세요"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  setAmount(parseInt(e.target.value) || 0);
                }}
                className="mt-2"
              />
            </div>

            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                className="flex-1 py-6 text-lg rounded-full"
              >
                이전
              </Button>
              <Button
                onClick={() => setStep(3)}
                disabled={amount <= 0}
                className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-6 text-lg rounded-full"
              >
                다음 단계로
              </Button>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                결제 방법을 선택해주세요
              </h2>
              <p className="text-gray-600">
                안전하고 편리한 간편 결제를 지원합니다
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-600">후원 유형</p>
                  <p className="text-xl font-bold text-gray-900">
                    {donationType === "monthly" ? "정기 후원" : "일시 후원"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-gray-600">후원 금액</p>
                  <p className="text-3xl font-bold text-blue-600">
                    {amount.toLocaleString()}원
                  </p>
                </div>
              </div>
            </div>

            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <Card
                className={`p-4 cursor-pointer transition-all ${
                  paymentMethod === "kakao"
                    ? "border-yellow-400 border-2 bg-yellow-50"
                    : "border-gray-200 hover:border-yellow-300"
                }`}
                onClick={() => setPaymentMethod("kakao")}
              >
                <div className="flex items-center gap-4">
                  <RadioGroupItem value="kakao" id="kakao" />
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-12 h-12 bg-yellow-400 rounded-lg flex items-center justify-center">
                      <Smartphone className="w-6 h-6 text-gray-900" />
                    </div>
                    <Label htmlFor="kakao" className="text-lg font-semibold cursor-pointer">
                      카카오페이
                    </Label>
                  </div>
                </div>
              </Card>

              <Card
                className={`p-4 cursor-pointer transition-all ${
                  paymentMethod === "naver"
                    ? "border-green-500 border-2 bg-green-50"
                    : "border-gray-200 hover:border-green-300"
                }`}
                onClick={() => setPaymentMethod("naver")}
              >
                <div className="flex items-center gap-4">
                  <RadioGroupItem value="naver" id="naver" />
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                      <Smartphone className="w-6 h-6 text-white" />
                    </div>
                    <Label htmlFor="naver" className="text-lg font-semibold cursor-pointer">
                      네이버페이
                    </Label>
                  </div>
                </div>
              </Card>

              <Card
                className={`p-4 cursor-pointer transition-all ${
                  paymentMethod === "toss"
                    ? "border-blue-500 border-2 bg-blue-50"
                    : "border-gray-200 hover:border-blue-300"
                }`}
                onClick={() => setPaymentMethod("toss")}
              >
                <div className="flex items-center gap-4">
                  <RadioGroupItem value="toss" id="toss" />
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                      <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <Label htmlFor="toss" className="text-lg font-semibold cursor-pointer">
                      토스페이
                    </Label>
                  </div>
                </div>
              </Card>

              <Card
                className={`p-4 cursor-pointer transition-all ${
                  paymentMethod === "card"
                    ? "border-purple-500 border-2 bg-purple-50"
                    : "border-gray-200 hover:border-purple-300"
                }`}
                onClick={() => setPaymentMethod("card")}
              >
                <div className="flex items-center gap-4">
                  <RadioGroupItem value="card" id="card" />
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                      <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <Label htmlFor="card" className="text-lg font-semibold cursor-pointer">
                      신용/체크카드
                    </Label>
                  </div>
                </div>
              </Card>
            </RadioGroup>

            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => setStep(2)}
                className="flex-1 py-6 text-lg rounded-full"
              >
                이전
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!paymentMethod}
                className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white py-6 text-lg rounded-full"
              >
                <Heart className="w-5 h-5 mr-2 fill-white" />
                후원하기
              </Button>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-cyan-50 min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            후원하기
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg"
          >
            여러분의 후원이 아이들의 꿈을 현실로 만듭니다
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            {/* Step Indicator */}
            <div className="flex items-center justify-center mb-8">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      s <= step
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-400"
                    }`}
                  >
                    {s < step ? <Check className="w-5 h-5" /> : s}
                  </div>
                  {s < 3 && (
                    <div
                      className={`w-16 h-1 mx-2 transition-all ${
                        s < step ? "bg-blue-600" : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Form Card */}
            <Card className="p-8 shadow-xl">
              {renderStep()}
            </Card>
          </div>

          {/* Sidebar - Transparency */}
          <div className="space-y-6">
            <Card className="p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                투명한 후원금 사용
              </h3>
              <p className="text-gray-600 text-sm mb-6">
                후원금이 실제로 어디에 사용되는지 확인하세요
              </p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={transparencyData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name} ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {transparencyData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                후원 혜택
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>연말정산 기부금 영수증 발급</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>정기 활동 보고서 발송</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>후원자 마이페이지 제공</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>연간 감사 이벤트 초대</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
