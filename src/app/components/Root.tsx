import { Outlet, Link, useLocation } from "react-router";
import { useState } from "react";
import { Heart, Menu, X, Globe } from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Toaster } from "./ui/sonner";

export default function Root() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState("KR");
  const location = useLocation();

  const translations = {
    KR: {
      home: "홈",
      story: "활동 이야기",
      donate: "후원하기",
      mypage: "마이페이지",
    },
    EN: {
      home: "Home",
      story: "Stories",
      donate: "Donate",
      mypage: "My Page",
    },
    VN: {
      home: "Trang chủ",
      story: "Câu chuyện",
      donate: "Quyên góp",
      mypage: "Trang của tôi",
    },
    CN: {
      home: "首页",
      story: "故事",
      donate: "捐赠",
      mypage: "我的页面",
    },
  };

  const t = translations[language as keyof typeof translations];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Toaster position="top-right" />
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-blue-600 to-blue-400 p-2 rounded-lg">
                <Heart className="w-6 h-6 text-white fill-white" />
              </div>
              <span className="font-bold text-xl text-gray-900">
                Bridge the Gap
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <Link
                to="/"
                className={`transition-colors ${
                  isActive("/")
                    ? "text-blue-600 font-semibold"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                {t.home}
              </Link>
              <Link
                to="/story"
                className={`transition-colors ${
                  isActive("/story")
                    ? "text-blue-600 font-semibold"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                {t.story}
              </Link>
              <Link
                to="/donate"
                className={`transition-colors ${
                  isActive("/donate")
                    ? "text-blue-600 font-semibold"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                {t.donate}
              </Link>
              <Link
                to="/mypage"
                className={`transition-colors ${
                  isActive("/mypage")
                    ? "text-blue-600 font-semibold"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                {t.mypage}
              </Link>

              {/* Language Selector */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Globe className="w-4 h-4" />
                    {language}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => setLanguage("KR")}>
                    🇰🇷 한국어
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLanguage("EN")}>
                    🇺🇸 English
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLanguage("VN")}>
                    🇻🇳 Tiếng Việt
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLanguage("CN")}>
                    🇨🇳 中文
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                asChild
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-full px-6"
              >
                <Link to="/donate">{t.donate}</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-4">
              <Link
                to="/"
                className="block text-gray-600 hover:text-blue-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t.home}
              </Link>
              <Link
                to="/story"
                className="block text-gray-600 hover:text-blue-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t.story}
              </Link>
              <Link
                to="/donate"
                className="block text-gray-600 hover:text-blue-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t.donate}
              </Link>
              <Link
                to="/mypage"
                className="block text-gray-600 hover:text-blue-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t.mypage}
              </Link>
              <div className="pt-4 border-t">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="gap-2 w-full">
                      <Globe className="w-4 h-4" />
                      {language}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => setLanguage("KR")}>
                      🇰🇷 한국어
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLanguage("EN")}>
                      🇺🇸 English
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLanguage("VN")}>
                      🇻🇳 Tiếng Việt
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLanguage("CN")}>
                      🇨🇳 中文
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-gradient-to-br from-blue-600 to-blue-400 p-2 rounded-lg">
                  <Heart className="w-5 h-5 text-white fill-white" />
                </div>
                <span className="font-bold text-lg">Bridge the Gap</span>
              </div>
              <p className="text-gray-400 text-sm">
                이주배경청소년의 밝은 미래를 함께 만들어갑니다
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">문의</h3>
              <p className="text-gray-400 text-sm">이메일: contact@bridgethegap.kr</p>
              <p className="text-gray-400 text-sm">전화: 02-1234-5678</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">법적 고지</h3>
              <p className="text-gray-400 text-sm">
                본 플랫폼은 개인정보 보호 및 기부금 투명성을 최우선으로 합니다.
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            © 2026 Bridge the Gap. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}