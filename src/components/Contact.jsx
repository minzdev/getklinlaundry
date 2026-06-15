import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="kontak" className="relative py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 text-primary-600 text-sm font-semibold bg-primary-50 rounded-full mb-4">
            Kontak
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Kontak Kami
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left - Map */}
          <div className="rounded-3xl overflow-hidden border border-gray-200 shadow-lg h-[400px] lg:h-auto">
            <iframe
              title="Lokasi Getklin Laundry Express"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.0!2d106.83!3d-6.22!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTMnMTIuMCJTIDEwNsKwNDknNDguMCJF!5e0!3m2!1sid!2sid!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Right - Contact Info */}
          <div className="space-y-5">
            {/* WhatsApp */}
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 card-shadow hover:shadow-lg hover:border-primary-200 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-green-100 transition-colors">
                <Phone className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="text-gray-900 font-bold mb-0.5">WhatsApp</h3>
                <p className="text-primary-500 font-semibold">0812-3456-7890</p>
              </div>
            </a>

            {/* Telegram */}
            <a
              href="#"
              className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 card-shadow hover:shadow-lg hover:border-primary-200 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                <Send className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <h3 className="text-gray-900 font-bold mb-0.5">Telegram</h3>
                <p className="text-primary-500 font-semibold">@getklin_laundry</p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:info@getklin.com"
              className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 card-shadow hover:shadow-lg hover:border-primary-200 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-purple-100 transition-colors">
                <Mail className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <h3 className="text-gray-900 font-bold mb-0.5">Email</h3>
                <p className="text-primary-500 font-semibold">info@getklin.com</p>
              </div>
            </a>

            {/* Address */}
            <div className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 card-shadow">
              <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <h3 className="text-gray-900 font-bold mb-0.5">Alamat</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Jl. Ampiungan No. 123, Jakarta Selatan
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-4 bg-primary-500 text-white font-bold rounded-2xl hover:bg-primary-600 hover:shadow-lg hover:shadow-primary-500/25 transform hover:scale-[1.02] transition-all duration-300"
            >
              Kirim Pesan
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
