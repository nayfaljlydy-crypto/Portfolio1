import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function RequestProjectSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    description: '',
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate form submission
    setTimeout(() => {
      if (formData.name && formData.email && formData.phone && formData.projectType) {
        toast.success('تم استقبال طلبك بنجاح! سنتواصل معك قريباً');
        setFormData({
          name: '',
          email: '',
          phone: '',
          projectType: '',
          description: '',
        });
      } else {
        toast.error('يرجى ملء جميع الحقول المطلوبة');
      }
      setIsLoading(false);
    }, 1000);
  };

  const projectTypes = [
    'تصميم شعار',
    'هوية بصرية',
    'موقع ويب',
    'حملة تسويقية',
    'أخرى',
  ];

  return (
    <section id="request" className="py-20 bg-gradient-to-b from-[#0D2B5F] to-[#13447C] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#41C0F0] rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#41C0F0] rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>

      <div className="container relative z-10">
        <div className="max-w-2xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              ابدأ مشروعك الآن
            </h2>
            <p className="text-lg text-blue-100">
              أخبرنا عن مشروعك وسنساعدك على تحويل أفكارك إلى واقع
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl p-8 space-y-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[#0D2B5F] mb-2">
                الاسم الكامل
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="أدخل اسمك الكامل"
                className="w-full px-4 py-3 border border-[#E5EBF0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41C0F0] transition-all duration-300"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#0D2B5F] mb-2">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="أدخل بريدك الإلكتروني"
                className="w-full px-4 py-3 border border-[#E5EBF0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41C0F0] transition-all duration-300"
                required
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-[#0D2B5F] mb-2">
                رقم الهاتف
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="أدخل رقم هاتفك"
                className="w-full px-4 py-3 border border-[#E5EBF0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41C0F0] transition-all duration-300"
                required
              />
            </div>

            {/* Project Type */}
            <div>
              <label htmlFor="projectType" className="block text-sm font-medium text-[#0D2B5F] mb-2">
                نوع المشروع
              </label>
              <select
                id="projectType"
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-[#E5EBF0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41C0F0] transition-all duration-300"
                required
              >
                <option value="">اختر نوع المشروع</option>
                {projectTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-[#0D2B5F] mb-2">
                وصف المشروع
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="أخبرنا عن مشروعك وأهدافك"
                rows={5}
                className="w-full px-4 py-3 border border-[#E5EBF0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41C0F0] transition-all duration-300 resize-none"
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#41C0F0] hover:bg-[#2BA8D8] text-white font-bold py-3 rounded-lg transition-all duration-300 hover:shadow-lg disabled:opacity-50"
            >
              {isLoading ? 'جاري الإرسال...' : 'إرسال الطلب'}
            </Button>

            {/* Contact Info */}
            <div className="pt-6 border-t border-[#E5EBF0]">
              <p className="text-center text-sm text-[#939598] mb-4">
                أو تواصل معنا مباشرة
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 text-center">
                <a href="tel:+966538798007" className="text-[#41C0F0] hover:text-[#2BA8D8] font-medium transition-colors">
                  📞 +966 53 8798 007
                </a>
                <a href="https://instagram.com/graand_ksa" target="_blank" rel="noopener noreferrer" className="text-[#41C0F0] hover:text-[#2BA8D8] font-medium transition-colors">
                  📱 @graand_ksa
                </a>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
