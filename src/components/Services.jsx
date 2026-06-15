import { Shirt, Wind, Sparkles, BedDouble, Scissors, ShoppingBag, Brush, Zap } from 'lucide-react';

const services = [
  {
    icon: Shirt,
    title: 'Laundry Kiloan',
    desc: 'Cuci bersih harian kini lebih praktis dengan layanan kiloan kami.',
    color: 'bg-blue-50',
    iconColor: 'text-blue-500',
  },
  {
    icon: Wind,
    title: 'Laundry Setoan',
    desc: 'Perawatan khusus untuk pakaian berbahan halus & delicate.',
    color: 'bg-indigo-50',
    iconColor: 'text-indigo-500',
  },
  {
    icon: Sparkles,
    title: 'Premium Care',
    desc: 'Perawatan premium, bahan kayu khusus untuk pakaian eksklusif.',
    color: 'bg-purple-50',
    iconColor: 'text-purple-500',
  },
  {
    icon: BedDouble,
    title: 'Bed Cover & Karpet',
    desc: 'Khusus pencucian untuk bed cover, karpet, dan selimut.',
    color: 'bg-teal-50',
    iconColor: 'text-teal-500',
  },
  {
    icon: Scissors,
    title: 'Boneka & Mainan',
    desc: 'Cuci bersih boneka dan mainan anak dengan aman.',
    color: 'bg-pink-50',
    iconColor: 'text-pink-500',
  },
  {
    icon: ShoppingBag,
    title: 'Sepatu & Tas',
    desc: 'Perawatan khusus untuk sepatu, sneakers, dan tas branded.',
    color: 'bg-orange-50',
    iconColor: 'text-orange-500',
  },
  {
    icon: Brush,
    title: 'Cuci Gordyn',
    desc: 'Layanan cuci gorden dan tirai dengan hasil bersih maksimal.',
    color: 'bg-emerald-50',
    iconColor: 'text-emerald-500',
  },
  {
    icon: Zap,
    title: 'Setrika Express',
    desc: 'Layanan setrika cepat untuk kebutuhan mendadak Anda.',
    color: 'bg-amber-50',
    iconColor: 'text-amber-500',
  },
];

export default function Services() {
  return (
    <section id="layanan" className="relative py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 text-primary-600 text-sm font-semibold bg-primary-50 rounded-full mb-4">
            Layanan Kami
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Layanan Kami
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Solusi laundry lengkap untuk semua kebutuhan Anda.
          </p>
        </div>

        {/* Services Grid - Top row (4 main) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-5">
          {services.slice(0, 4).map((service, index) => (
            <div
              key={index}
              id={`service-card-${index}`}
              className="group relative bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-xl hover:border-primary-200 hover:-translate-y-1 transition-all duration-400 cursor-pointer"
            >
              {/* Image placeholder - icon area */}
              <div className={`w-full aspect-[4/3] ${service.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-[1.02] transition-transform duration-300`}>
                <service.icon className={`w-12 h-12 ${service.iconColor} opacity-80`} />
              </div>

              <h3 className="text-sm font-bold text-primary-600 mb-1">{service.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>

        {/* Services Grid - Bottom row (4 more) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">
          {services.slice(4).map((service, index) => (
            <div
              key={index + 4}
              id={`service-card-${index + 4}`}
              className="group relative bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-xl hover:border-primary-200 hover:-translate-y-1 transition-all duration-400 cursor-pointer"
            >
              <div className={`w-full aspect-[4/3] ${service.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-[1.02] transition-transform duration-300`}>
                <service.icon className={`w-12 h-12 ${service.iconColor} opacity-80`} />
              </div>

              <h3 className="text-sm font-bold text-primary-600 mb-1">{service.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center">
          <a
            href="#harga"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary-500 text-white font-semibold rounded-full hover:bg-primary-600 hover:shadow-lg hover:shadow-primary-500/25 transform hover:scale-105 transition-all duration-300"
          >
            Lihat Semua Layanan
          </a>
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
              Butuh Layanan Khusus?<br />
              <span className="text-primary-200">Kami Siap Membantu Anda</span>
            </h3>
          </div>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-primary-600 font-bold rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300 shrink-0"
          >
            Hubungi Kami
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
