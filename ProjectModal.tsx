import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: {
    id: number;
    title: string;
    category: string;
    description: string;
    images: string[];
    details?: string;
  };
}

export default function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!isOpen) return null;

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? project.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === project.images.length - 1 ? 0 : prev + 1
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowLeft') handlePrevImage();
    if (e.key === 'ArrowRight') handleNextImage();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-75 z-40 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
        onKeyDown={handleKeyDown}
        role="dialog"
        aria-modal="true"
      >
        <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full my-8 animate-fadeInUp">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-3xl font-bold text-[#0D2B5F]">{project.title}</h2>
              <p className="text-sm text-[#41C0F0] font-medium mt-1">{project.category}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-300"
              aria-label="إغلاق"
            >
              <X size={28} className="text-[#0D2B5F]" />
            </button>
          </div>

          {/* Image Viewer */}
          <div className="relative bg-gray-900 aspect-video flex items-center justify-center overflow-hidden">
            <img
              src={project.images[currentImageIndex]}
              alt={`${project.title} - صورة ${currentImageIndex + 1}`}
              className="w-full h-full object-contain"
            />

            {/* Navigation Buttons */}
            {project.images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-[#0D2B5F] p-3 rounded-full transition-all duration-300 z-10"
                  aria-label="الصورة السابقة"
                >
                  <ChevronRight size={24} />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-[#0D2B5F] p-3 rounded-full transition-all duration-300 z-10"
                  aria-label="الصورة التالية"
                >
                  <ChevronLeft size={24} />
                </button>
              </>
            )}

            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-60 text-white px-4 py-2 rounded-full text-sm font-medium">
              {currentImageIndex + 1} / {project.images.length}
            </div>
          </div>

          {/* Thumbnails */}
          {project.images.length > 1 && (
            <div className="flex gap-3 p-6 bg-gray-50 overflow-x-auto">
              {project.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                    index === currentImageIndex
                      ? 'border-[#41C0F0] shadow-lg'
                      : 'border-gray-300 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={image}
                    alt={`صورة ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Project Details */}
          <div className="p-6 border-t border-gray-200">
            <h3 className="text-xl font-bold text-[#0D2B5F] mb-3">تفاصيل المشروع</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              {project.description}
            </p>
            {project.details && (
              <div className="bg-[#F5FBFF] rounded-lg p-4 text-sm text-gray-700 leading-relaxed">
                {project.details}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium rounded-lg transition-colors duration-300"
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>

      <style>{`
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

        .animate-fadeInUp {
          animation: fadeInUp 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
