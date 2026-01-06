"use client"

import { Navigation } from "@/components/navigation"
import { CheckCircle, MapPin, Phone } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">من نحن</h1>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            شركة متخصصة في خدمات التأشيرات والسفر بخبرة طويلة وسجل حافل من النجاح
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              أبو خليفة للسفر والسياحة هي وكالة متخصصة في خدمات التأشيرات والسفر، تأسست لتقديم حلول موثوقة وسريعة
              للمسافرين، رجال الأعمال، والشركات. نعمل بشغف وحرفية عالية لجعل تجربة السفر والحصول على التأشيرات تجربة
              سهلة وخالية من المتاعب.
            </p>

            <h2 className="text-3xl font-bold text-primary mb-6">تخصصنا</h2>
            <div className="space-y-4 mb-12">
              {[
                "إصدار التأشيرات السياحية والتجارية",
                "استخراج الدعوات الحكومية",
                "تصديق الوثائق والمستندات",
                "متابعة الطلبات بدقة وشفافية",
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-primary mb-6">قيمنا والتزامنا</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              نلتزم بالدقة، المصداقية، وسرعة الإنجاز. نقدم استشارات واضحة للعميل قبل بدء أي إجراء، ونتابع جميع الطلبات
              بشكل دوري حتى الوصول إلى النتيجة المطلوبة. فريقنا يسعى دائماً لتقديم خدمة متميزة تتجاوز توقعات عملائنا.
            </p>

            <h2 className="text-3xl font-bold text-primary mb-6">رؤيتنا</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-12">
              أن نكون الوكالة الأولى والموثوقة في المنطقة لخدمات التأشيرات والسفر، نساعد آلاف الأشخاص كل عام على تحقيق
              أحلامهم والسفر بثقة واطمئنان.
            </p>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-primary">مكاتبنا</h2>

          <div className="grid sm:grid-cols-2 gap-8">
            {/* Yemen Locations */}
            <div>
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="w-6 h-6 text-primary" />
                  <h3 className="text-2xl font-bold text-primary">اليمن</h3>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-lg text-gray-800 mb-2">صنعاء</h4>
                    <p className="text-gray-600">شارع الرقاص – تقاطع هائل</p>
                  </div>

                  <div>
                    <h4 className="font-bold text-lg text-gray-800 mb-2">المهرة</h4>
                    <p className="text-gray-600">الغيضة – شارع المطار</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Oman Location */}
            <div>
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="w-6 h-6 text-primary" />
                  <h3 className="text-2xl font-bold text-primary">سلطنة عمان</h3>
                </div>

                <div>
                  <h4 className="font-bold text-lg text-gray-800 mb-2">مسقط</h4>
                  <p className="text-gray-600">الخوير</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-primary">معلومات التواصل</h2>

          <div className="grid sm:grid-cols-3 gap-8">
            <div className="text-center">
              <Phone className="w-10 h-10 text-secondary mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">الهاتف</h3>
              <div className="space-y-2 text-gray-600">
                <p>+967 770 115 540</p>
                <p>+967 781 115 200</p>
                <p>+968 9093 8925</p>
              </div>
            </div>

            <div className="text-center">
              <div className="w-10 h-10 mx-auto mb-4">
                <svg className="w-full h-full text-secondary" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.946 1.267 9.858 9.858 0 001.236 19.545c2.364 0 4.56-.895 6.201-2.37v-.001a9.851 9.851 0 001.456-15.384c-1.664-1.99-4.166-3.057-6.943-3.057z" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2">واتساب</h3>
              <p className="text-gray-600">+967 770 115 540</p>
            </div>

            <div className="text-center">
              <div className="w-10 h-10 mx-auto mb-4">
                <svg className="w-full h-full text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2">البريد الإلكتروني</h3>
              <p className="text-gray-600">info@abokhalifa.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-primary text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">نحن هنا لخدمتك</h2>
          <p className="text-lg opacity-90 mb-8">تواصل معنا للاستفسار عن أي خدمة أو للحصول على استشارة مجانية</p>
          <a
            href="https://wa.me/967770115540"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-secondary hover:bg-orange-600 text-white rounded-lg font-bold transition-colors"
          >
            تواصل الآن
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
