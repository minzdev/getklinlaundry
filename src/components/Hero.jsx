import { ArrowRight, Sparkles, ShieldCheck, Clock, Award, Star, Users, Truck } from 'lucide-react';
import heroImg from '../assets/hero.png';

export default function Hero() {
  return (
    <section id="beranda" className="relative min-h-screen overflow-hidden">
      {/* ===== BACKGROUND LAYERS ===== */}
      {/* Full-bleed hero image with overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Getklin Laundry Express - Layanan laundry premium"
          className="w-full h-full object-cover"
        />
        {/* Multi-layer gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/90 via-[#0a1628]/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/60 via-transparent to-[#0a1628]/30" />
        {/* Accent color wash */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/40 via-transparent to-accent-500/10" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-32 left-[15%] w-80 h-80 bg-primary-500/15 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-20 right-[20%] w-64 h-64 bg-accent-400/10 rounded-full blur-[100px] animate-float-delay" />

      {/* Subtle dot grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* ===== MAIN CONTENT ===== */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 md:pt-36 md:pb-24 min-h-screen flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* ===== LEFT CONTENT - 7 cols ===== */}
          <div className="lg:col-span-7 animate-slide-up">
            {/* Top badge */}
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-white/10 backdrop-blur-md text-white rounded-full mb-8 border border-white/15 hero-badge-glow">
              <div className="w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center">
                <Award className="w-3 h-3 text-yellow-900" />
              </div>
              <span className="text-sm font-semibold tracking-wide">#1 Laundry Express Terpercaya</span>
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            </div>

            {/* Main heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-extrabold text-white leading-[1.08] mb-7 tracking-tight">
              Laundry Bersih,
              <br />
              <span className="hero-text-gradient">Hidup Lebih Ringan</span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-white/65 max-w-xl mb-10 leading-relaxed font-light">
              Layanan laundry cepat, bersih, dan wangi dengan perawatan terbaik untuk pakaian kesayangan Anda. Gratis antar-jemput!
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-3 mb-10">
              {[
                { icon: Sparkles, label: 'ACR Teknologi' },
                { icon: ShieldCheck, label: 'Anti Bau & Apek' },
                { icon: Clock, label: 'Tepat Waktu' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/8 backdrop-blur-sm rounded-full text-sm font-medium text-white/90 border border-white/10 hover:bg-white/15 hover:border-white/25 transition-all duration-300 cursor-default"
                >
                  <item.icon className="w-4 h-4 text-primary-300" />
                  {item.label}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                id="hero-cta-order"
                className="group inline-flex items-center gap-2.5 px-8 py-4 bg-white text-primary-700 font-bold rounded-full hover:shadow-2xl hover:shadow-white/20 transform hover:scale-[1.03] transition-all duration-300"
              >
                Pesan Sekarang
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <a
                href="#harga"
                id="hero-cta-price"
                className="inline-flex items-center gap-2 px-8 py-4 text-white font-semibold rounded-full border-2 border-white/25 hover:bg-white/10 hover:border-white/50 transition-all duration-300"
              >
                Lihat Harga
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-5">
              {/* Avatar stack */}
              <div className="flex -space-x-3">
                {['😊', '👨', '👩', '🧑'].map((emoji, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-sm border-2 border-[#0a1628] shadow-lg"
                  >
                    {emoji}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-white/80 text-sm font-semibold ml-1">4.9</span>
                </div>
                <p className="text-white/50 text-sm">10,000+ pelanggan puas</p>
              </div>
            </div>
          </div>

          {/* ===== RIGHT SIDE - Floating stat cards ===== */}
          <div className="lg:col-span-5 hidden lg:flex flex-col items-end gap-5 pt-8">
            {/* Stat card 1 */}
            <div
              className="hero-glass-card rounded-2xl p-6 w-72 animate-float"
              style={{ animationDelay: '0s' }}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-white">10K+</p>
                  <p className="text-white/50 text-sm font-medium">Pelanggan Aktif</p>
                </div>
              </div>
            </div>

            {/* Stat card 2 */}
            <div
              className="hero-glass-card rounded-2xl p-6 w-64 mr-12 animate-float"
              style={{ animationDelay: '1s' }}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
                  <Truck className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-white">Gratis</p>
                  <p className="text-white/50 text-sm font-medium">Antar Jemput</p>
                </div>
              </div>
            </div>

            {/* Stat card 3 */}
            <div
              className="hero-glass-card rounded-2xl p-6 w-72 animate-float"
              style={{ animationDelay: '2s' }}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-yellow-500/30">
                  <Award className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-white">4.9 / 5</p>
                  <p className="text-white/50 text-sm font-medium">Rating Pelanggan</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== BOTTOM FEATURE BAR ===== */}
        <div className="mt-16 lg:mt-20">
          <div className="hero-glass-card rounded-2xl p-6 md:p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {[
                { icon: '🛡️', title: 'Perlindungan Aman', desc: 'Pakaian Anda aman & terjamin' },
                { icon: '⭐', title: 'Kualitas Terjamin', desc: 'Bersih, wangi, dan rapi' },
                { icon: '🏆', title: 'Award Winning', desc: 'Layanan terbaik & terpercaya' },
                { icon: '🌿', title: 'Ramah Lingkungan', desc: 'Aman untuk pakaian & bumi' },
              ].map((feat, i) => (
                <div key={i} className="flex items-start gap-3.5 group cursor-default">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-lg shrink-0 group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300 border border-white/10">
                    {feat.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">{feat.title}</h3>
                    <p className="text-xs text-white/50 mt-0.5 leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent z-10" />
    </section>
  );
}
