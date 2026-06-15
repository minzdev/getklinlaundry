import { Shield, Award, Leaf, Zap, Check, Play } from 'lucide-react';

const features = [
  'Teknologi modern dengan hasil maksimal',
  'Detergen premium, aman untuk semua jenis kain',
  'Tim profesional dan berpengalaman',
  'Proses higienis dan ramah lingkungan',
];

export default function WhyChoose() {
  return (
    <section id="keunggulan" className="relative py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 text-primary-600 text-sm font-semibold bg-primary-50 rounded-full mb-4">
            Keunggulan
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Mengapa Memilih<br />Getklin Laundry Express?
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Kami berkomitmen memberikan layanan terbaik dengan standar premium di setiap prosesnya.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div>
            {/* Feature checklist */}
            <div className="space-y-4 mb-8">
              {features.map((feat, i) => (
                <div key={i} className="flex items-center gap-3 group">
                  <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">{feat}</span>
                </div>
              ))}
            </div>

            <a
              href="#layanan"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary-50 text-primary-600 font-semibold rounded-full hover:bg-primary-100 transition-all duration-300"
            >
              Lihat Proses Kami
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </a>
          </div>

          {/* Right - Video/Image placeholder */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-primary-100 to-accent-100 rounded-3xl overflow-hidden aspect-video">
              {/* Placeholder for video/image */}
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Laundry process visual */}
                <svg viewBox="0 0 320 180" className="w-full h-full">
                  {/* Background */}
                  <rect width="320" height="180" fill="url(#laundryGrad)" rx="0"/>
                  <defs>
                    <linearGradient id="laundryGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#dbeafe"/>
                      <stop offset="100%" stopColor="#e0f2fe"/>
                    </linearGradient>
                  </defs>
                  {/* Clothes rack */}
                  <line x1="80" y1="30" x2="240" y2="30" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round"/>
                  <line x1="80" y1="30" x2="80" y2="20" stroke="#93c5fd" strokeWidth="3"/>
                  <line x1="240" y1="30" x2="240" y2="20" stroke="#93c5fd" strokeWidth="3"/>
                  {/* Hanging clothes */}
                  <path d="M100 30 L95 70 L115 70 L110 30" fill="#bfdbfe" stroke="#93c5fd" strokeWidth="1"/>
                  <path d="M130 30 L125 65 L145 65 L140 30" fill="#c7d2fe" stroke="#a5b4fc" strokeWidth="1"/>
                  <path d="M165 30 L160 75 L180 75 L175 30" fill="#ddd6fe" stroke="#c4b5fd" strokeWidth="1"/>
                  <path d="M200 30 L195 60 L215 60 L210 30" fill="#fbcfe8" stroke="#f9a8d4" strokeWidth="1"/>
                  {/* Washing machine */}
                  <rect x="110" y="90" width="100" height="80" rx="8" fill="white" stroke="#e5e7eb" strokeWidth="2"/>
                  <circle cx="160" cy="135" r="28" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="2"/>
                  <circle cx="160" cy="135" r="20" fill="#dbeafe">
                    <animateTransform attributeName="transform" type="rotate" values="0 160 135;360 160 135" dur="3s" repeatCount="indefinite"/>
                  </circle>
                  {/* Bubbles */}
                  <circle cx="130" cy="100" r="5" fill="white" opacity="0.7">
                    <animate attributeName="cy" values="100;85;100" dur="2s" repeatCount="indefinite"/>
                  </circle>
                  <circle cx="190" cy="95" r="4" fill="white" opacity="0.5">
                    <animate attributeName="cy" values="95;80;95" dur="2.5s" repeatCount="indefinite"/>
                  </circle>
                  <circle cx="155" cy="88" r="3" fill="white" opacity="0.6">
                    <animate attributeName="cy" values="88;75;88" dur="1.8s" repeatCount="indefinite"/>
                  </circle>
                </svg>
              </div>

              {/* Play button overlay */}
              <button className="absolute inset-0 flex items-center justify-center group/play">
                <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center shadow-xl shadow-primary-500/30 group-hover/play:scale-110 group-hover/play:shadow-2xl transition-all duration-300">
                  <Play className="w-6 h-6 text-white ml-1" fill="white" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
