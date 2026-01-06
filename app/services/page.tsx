"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

const services = [
  {
    id: 1,
    title: "التأشيرات السياحية",
    description: "نوفر تأشيرات سياحية لعدة دول مع متابعة كاملة حتى صدور التأشيرة.",
    icon: "✈️",
    features: ["تأشيرات لدول متعددة", "معالجة سريعة", "متابعة دورية للطلب", "استشارات مجانية"],
  },
  {
    id: 2,
    title: "التأشيرات التجارية",
    description: "استخراج تأشيرات تجارية ودعوات رسمية لرجال الأعمال والشركات.",
    icon: "💼",
    features: ["تأشيرات تجارية متخصصة", "دعوات رسمية للشركات", "معاملة أولويتية", "استشارات قانونية"],
  },
  {
    id: 3,
    title: "تأشيرات العمرة",
    description: "إصدار تأشيرات العمرة وفق الأنظمة المعتمدة بإجراءات واضحة وسريعة.",
    icon: "🕌",
    features: ["تأشيرات عمرة موثوقة", "إجراءات واضحة وسريعة", "متابعة كاملة", "دعم متواصل"],
  },
  {
    id: 4,
    title: "الدعوات الرسمية والتجارية",
    description: "دعوات حكومية وتجارية للمعارض والمؤتمرات الدولية.",
    icon: "📜",
    features: ["دعوات حكومية", "دعوات تجارية للمعارض", "دعوات للمؤتمرات الدولية", "توثيق كامل"],
  },
  {
    id: 5,
    title: "تصديق الوثائق والمستندات",
    description: "تصديق الشهادات، العقود، والمستندات التجارية والشخصية في سفارات سلطنة عمان.",
    icon: "✓",
    features: ["تصديق شهادات", "توثيق العقود", "مستندات تجارية", "مستندات شخصية"],
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">خدماتنا الشاملة</h1>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            نقدم مجموعة متكاملة من خدمات التأشيرات والوثائق المتخصصة لتلبية جميع احتياجاتك
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card key={service.id} className="p-8 hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold text-primary mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                <div className="space-y-3">
                  <h4 className="font-bold text-gray-700">المميزات:</h4>
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-6 py-2 px-4 bg-primary hover:bg-primary/90 text-white rounded-lg font-bold transition-colors">
                  اطلب الآن
                </button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Service Info */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-primary">عن خدماتنا</h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-primary mb-3">التميز والاحترافية</h3>
              <p className="text-gray-700 leading-relaxed">
                جميع خدماتنا تتم من قبل فريق محترف ومتخصص يملك سنوات من الخبرة في التعامل مع السفارات والجهات الرسمية.
                نلتزم بأعلى معايير الجودة والمصداقية في تقديم الخدمة.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-primary mb-3">المرونة والسرعة</h3>
              <p className="text-gray-700 leading-relaxed">
                نفهم أن الوقت مهم، لذلك نعمل على سرعة معالجة الطلبات دون التأثير على جودة الخدمة. نقدم خيارات معالجة
                سريعة لحالات الطوارئ.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-primary mb-3">الشفافية والثقة</h3>
              <p className="text-gray-700 leading-relaxed">
                نؤمن بالشفافية التامة مع عملائنا. يتم إطلاعك على كل خطوة من خطوات معالجة طلبك، مع توضيح الإجراءات
                والتكاليف بشكل مسبق.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-primary text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">هل تحتاج إلى خدمة معينة؟</h2>
          <p className="text-lg opacity-90 mb-8">تواصل معنا الآن وسنساعدك في اختيار الخدمة المناسبة لاحتياجاتك</p>
          <a
            href="https://wa.me/967770115540"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-secondary hover:bg-orange-600 text-white rounded-lg font-bold transition-colors"
          >
            تواصل عبر واتساب
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-lg mb-4">أبو خليفة</h4>
              <p className="text-gray-400">شركة متخصصة في خدمات التأشيرات والسفر</p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">الروابط السريعة</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="/" className="hover:text-white">
                    الرئيسية
                  </a>
                </li>
                <li>
                  <a href="/services" className="hover:text-white">
                    الخدمات
                  </a>
                </li>
                <li>
                  <a href="/about" className="hover:text-white">
                    من نحن
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-white">
                    التواصل
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>الهاتف: +967 770 115 540</li>
                <li>الهاتف: +968 9093 8925</li>
                <li>البريد: info@abokhalifa.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; 2026 أبو خليفة للسفر والسياحة. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>

      {/* Fixed WhatsApp Button */}
      <a
        href="https://wa.me/967770115540"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-secondary text-white p-4 rounded-full shadow-lg hover:bg-orange-600 transition-colors z-40"
        aria-label="تواصل عبر واتساب"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.946 1.267 9.858 9.858 0 001.236 19.545c2.364 0 4.56-.895 6.201-2.37v-.001a9.851 9.851 0 001.456-15.384c-1.664-1.99-4.166-3.057-6.943-3.057z" />
        </svg>
      </a>
    </div>
  )
}
