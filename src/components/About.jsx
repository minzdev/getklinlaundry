import { Target, Eye, Users, ThumbsUp, Timer, Award } from 'lucide-react';

const stats = [
  { value: '500+', label: 'Pelanggan Setia' },
  { value: '10K+', label: 'Cucian Bulanan' },
  { value: '98%', label: 'Kepuasan Pelanggan' },
  { value: '5+', label: 'Tahun Pengalaman' },
];

export default function About() {
  return (
    <section id="tentang" className="relative py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image / Visual */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-primary-100 to-accent-100 rounded-3xl overflow-hidden aspect-[4/3]">
              {/* Laundry shop illustration */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  {/* Building SVG illustration */}
                  <svg viewBox="0 0 300 220" className="w-full max-w-sm mx-auto drop-shadow-md">
                    {/* Building */}
                    <rect x="50" y="50" width="200" height="150" rx="8" fill="white" stroke="#dbeafe" strokeWidth="2"/>
                    {/* Roof */}
                    <path d="M40 55 L150 10 L260 55" fill="#1a56db" opacity="0.9" strokeLinejoin="round"/>
                    {/* Sign */}
                    <rect x="100" y="60" width="100" height="25" rx="4" fill="#1a56db"/>
                    <text x="150" y="77" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">GETKLIN</text>
                    {/* Windows */}
                    <rect x="70" y="95" width="35" height="40" rx="4" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.5"/>
                    <rect x="120" y="95" width="35" height="40" rx="4" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.5"/>
                    {/* Door */}
                    <rect x="175" y="100" width="50" height="100" rx="6" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.5"/>
                    <circle cx="218" cy="155" r="3" fill="#1a56db"/>
                    {/* Washing machines in window */}
                    <circle cx="87" cy="115" r="12" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1"/>
                    <circle cx="87" cy="115" r="7" fill="#bfdbfe">
                      <animateTransform attributeName="transform" type="rotate" values="0 87 115;360 87 115" dur="4s" repeatCount="indefinite"/>
                    </circle>
                    <circle cx="137" cy="115" r="12" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1"/>
                    <circle cx="137" cy="115" r="7" fill="#bfdbfe">
                      <animateTransform attributeName="transform" type="rotate" values="0 137 115;360 137 115" dur="3.5s" repeatCount="indefinite"/>
                    </circle>
                    {/* Ground */}
                    <rect x="0" y="198" width="300" height="22" fill="#e0f2fe" rx="4"/>
                  </svg>
                </div>
              </div>

              {/* Getklin brand badge */}
              <div className="absolute bottom-4 right-4 bg-primary-500 text-white px-4 py-2 rounded-xl shadow-lg">
                <p className="text-sm font-extrabold">Getklin</p>
                <p className="text-[10px] opacity-80">Laundry Express</p>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <span className="inline-block px-4 py-1.5 text-primary-600 text-sm font-semibold bg-primary-50 rounded-full mb-4">
              Tentang Kami
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6">
              Tentang Kami
            </h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              Getklin Laundry Express hadir untuk memberikan solusi laundry terbaik dengan kualitas premium dan harga terjangkau.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Kami siap dan siap melayani bersih hingga sangat bersih lagi dengan menggunakan teknologi ACR (Advanced Clean & Rinse) terkini, deterjen premium, dan tim profesional yang berpengalaman. Kami siap memberikan layanan laundry yang tidak hanya bersih tetapi juga terjaga kualitasnya.
            </p>

            {/* Vision & Mission */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100 card-shadow">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center shrink-0">
                  <Eye className="w-5 h-5 text-primary-500" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">Visi</h3>
                  <p className="text-gray-500 text-sm">Menjadi layanan laundry express terbaik dan terpercaya di Indonesia.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100 card-shadow">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5 text-primary-500" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">Misi</h3>
                  <p className="text-gray-500 text-sm">Memberikan layanan laundry berkualitas tinggi dengan harga terjangkau dan pelayanan ramah.</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className="text-center p-4 bg-white rounded-xl border border-gray-100 card-shadow hover:shadow-lg transition-shadow duration-300">
                  <div className="text-2xl md:text-3xl font-extrabold text-primary-500 mb-1">{stat.value}</div>
                  <div className="text-xs text-gray-500 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
