import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#F5FBFF] to-white">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-[#41C0F0] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-[#0D2B5F] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4 animate-fadeInUp">
              <h1 className="text-5xl md:text-6xl font-bold text-[#0D2B5F] leading-tight">
                أهلاً وسهلاً<br />
                في جراند
              </h1>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                className="bg-[#41C0F0] hover:bg-[#2BA8D8] text-white rounded-full px-8 py-6 text-base font-medium transition-all duration-300 hover:shadow-lg"
                onClick={() => document.getElementById('request')?.scrollIntoView({ behavior: 'smooth' })}
              >
                ابدأ مشروعك الآن
              </Button>
              <Button 
                variant="outline" 
                className="border-[#0D2B5F] text-[#0D2B5F] rounded-full px-8 py-6 text-base font-medium hover:bg-[#F5FBFF]"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                اكتشف خدماتنا
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative hidden md:flex items-center justify-center">
            <img 
              src="/images/image4.png" 
              alt="شعار جراند" 
              className="w-full h-auto drop-shadow-2xl animate-float max-w-md"
            />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="text-[#41C0F0]" size={24} />
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }
      `}</style>
    </section>
  );
}
