# دليل تصميم معرض الأعمال (Portfolio) مع نظام Modal

## مقدمة

هذا الدليل يشرح الطريقة والآلية المستخدمة في تصميم معرض الأعمال لموقع وكالة جراند، والذي يمكنك استخدامه كنموذج في مشاريع أخرى.

---

## 1. البنية الأساسية للمشروع

### 1.1 هيكل البيانات (Data Structure)

كل مشروع في معرض الأعمال يحتوي على:

```typescript
interface Project {
  id: number;                    // معرّف فريد للمشروع
  title: string;                 // عنوان المشروع
  category: string;              // التصنيف (مثل: هويات بصرية، تصميم جرافيك)
  description: string;           // وصف قصير للمشروع
  images: string[];              // مصفوفة الصور (URLs)
  details?: string;              // وصف تفصيلي اختياري
  coverImage: string;            // صورة الغلاف (الصورة الأولى المعروضة)
}
```

### 1.2 مثال عملي

```typescript
const projects: Project[] = [
  {
    id: 1,
    title: 'جمعية ملاذ',
    category: 'الهويات البصرية',
    description: 'هوية بصرية متكاملة لجمعية ملاذ الخيرية',
    images: [
      '/images/page-1.png',  // الصورة الأولى (الأهم)
      '/images/page-2.png',  // الصورة الثانية
      '/images/page-3.png',  // وهكذا...
      '/images/page-4.png',
    ],
    details: 'تم تطوير هوية بصرية شاملة...',
    coverImage: '/images/-1.png', // صورة الغلاف
  },
];
```

---

## 2. مكونات النظام (Components)

### 2.1 مكون قسم معرض الأعمال (VisualIdentitiesSection.tsx)

**الوظيفة الأساسية:**

- عرض قائمة المشاريع في شبكة (Grid)

- كل مشروع يعرض كبطاقة (Card)

- عند الضغط على أي بطاقة، يفتح Modal

**المميزات:**

- تصميم متجاوب (Responsive)

- تأثيرات Hover جميلة

- عرض عدد الصور في كل مشروع

- أزرار CTA (Call To Action)

---

## 3. خطوات التطبيق العملي

### الخطوة 1: إضافة الصور

```bash
# ضع الصور في مجلد public/images
/client/public/images/
├── project-1-img-1.png
├── project-1-img-2.png
├── project-1-img-3.png
└── ...
```

### الخطوة 2: إنشاء بيانات المشاريع

```typescript
// في ملف منفصل مثل: data/projects.ts
export const projects = [
  {
    id: 1,
    title: 'اسم المشروع',
    category: 'التصنيف',
    description: 'وصف قصير',
    images: [
      '/images/project-1-img-1.png',
      '/images/project-1-img-2.png',
      '/images/project-1-img-3.png',
    ],
    coverImage: '/images/project-1-img-1.png',
    details: 'وصف تفصيلي...',
  },
];
```

### الخطوة 3: استخدام المكونات

```typescript
// في صفحتك الرئيسية
import VisualIdentitiesSection from '@/components/VisualIdentitiesSection';

export default function Home() {
  return (
    <div>
      <VisualIdentitiesSection />
    </div>
  );
}
```

---

## 4. التخصيص والتعديل

### 4.1 تغيير الألوان

```typescript
// غير هذه الألوان حسب هوية موقعك
const colors = {
  primary: '#0D2B5F',      // اللون الأساسي
  accent: '#41C0F0',       // اللون المميز
  light: '#F5FBFF',        // الخلفية الفاتحة
  gray: '#939598',         // اللون الرمادي
};
```

### 4.2 تغيير عدد الأعمدة

```typescript
// في VisualIdentitiesSection.tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {/* 
    grid-cols-1: عمود واحد على الهاتف
    md:grid-cols-2: عمودان على الأجهزة المتوسطة
    lg:grid-cols-3: ثلاثة أعمدة على الأجهزة الكبيرة
  */}
</div>
```

---

## 5. أفضل الممارسات

### 5.1 ترتيب الصور

- **الصورة الأولى (Cover)**: يجب أن تكون الأهم والأكثر جاذبية

- **الصور التالية**: مرتبة من الأهم إلى الأقل أهمية

- **الترتيب يؤثر على تجربة المستخدم**

### 5.2 جودة الصور

- استخدم صور بجودة عالية (300 DPI للطباعة، 72 DPI للويب)

- حجم الصورة المثالي: 1920×1080 أو أكبر

- اضغط الصور لتقليل حجم الملف

### 5.3 الأداء

```typescript
// استخدم lazy loading للصور
<img
  src={project.coverImage}
  alt={project.title}
  loading="lazy"
/>
```

### 5.4 الوصولية (Accessibility)

```typescript
// أضف نصوص بديلة دائماً
<img
  src={image}
  alt={`${project.title} - صورة ${index + 1}`}
/>
```

---

## 6. مثال متقدم: إضافة تصفية وبحث

```typescript
import { useState, useMemo } from 'react';

export default function AdvancedPortfolio() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesCategory = selectedCategory === 'all' || 
                            project.category === selectedCategory;
      const matchesSearch = project.title.includes(searchTerm) ||
                          project.description.includes(searchTerm);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  return (
    <section>
      {/* شريط البحث والتصفية */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="ابحث عن مشروع..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg"
        />
      </div>

      {/* عرض المشاريع المصفاة */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map(project => (
          // ... عرض البطاقة
        ))}
      </div>
    </section>
  );
}
```

---

## 7. الملفات المطلوبة

```
project-root/
├── client/
│   ├── public/
│   │   └── images/
│   │       ├── project-1-img-1.png
│   │       ├── project-1-img-2.png
│   │       └── ...
│   └── src/
│       ├── components/
│       │   ├── VisualIdentitiesSection.tsx
│       │   └── ProjectModal.tsx
│       └── pages/
│           └── Home.tsx
└── PORTFOLIO_GUIDE.md (هذا الملف)
```

---

## 8. نصائح إضافية

### 8.1 إضافة حركات سلسة

```typescript
// استخدم Tailwind CSS transitions
className="transition-all duration-300"
className="transition-transform duration-300 hover:scale-110"
```

### 8.2 دعم الجوال

- تأكد من أن الصور تظهر بشكل صحيح على الهاتف

- استخدم `object-contain` أو `object-cover` حسب الحاجة

- اختبر على أجهزة مختلفة

---

## الخلاصة

هذا النظام يوفر: ✅ عرض احترافي للمشاريع ✅ تجربة مستخدم سلسة ✅ سهولة الإضافة والتعديل ✅ أداء عالي ✅ دعم الأجهزة المختلفة ✅ قابلية التخصيص

يمكنك استخدام هذا الدليل كنموذج في أي مشروع ويب آخر! 🎉

