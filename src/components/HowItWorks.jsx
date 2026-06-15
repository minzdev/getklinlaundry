import { ClipboardList, Truck, WashingMachine, PackageCheck } from 'lucide-react';

const steps = [
  {
    number: '1',
    icon: ClipboardList,
    title: 'Pesan Layanan',
    desc: 'Pilih layanan dan jadwal jemput melalui WhatsApp atau Website.',
    color: 'bg-blue-500',
    lightColor: 'bg-blue-50',
  },
  {
    number: '2',
    icon: Truck,
    title: 'Jemput Cucian',
    desc: 'Tim kami akan menjemput cucian Anda secara gratis.',
    color: 'bg-indigo-500',
    lightColor: 'bg-indigo-50',
  },
  {
    number: '3',
    icon: WashingMachine,
    title: 'Proses Laundry',
    desc: 'Cucian diproses dengan standar terbaik secara teliti.',
    color: 'bg-purple-500',
    lightColor: 'bg-purple-50',
  },
  {
    number: '4',
    icon: PackageCheck,
    title: 'Antar Kembali',
    desc: 'Cucian bersih, wangi, dan rapi diantar kembali ke rumah.',
    color: 'bg-teal-500',
    lightColor: 'bg-teal-50',
  },
];

export default function HowItWorks() {
  return (
    <section id="cara-kerja" className="relative py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 text-primary-600 text-sm font-semibold bg-primary-50 rounded-full mb-4">
            Cara Kerja
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Cara Mudah<br />Menggunakan Layanan Kami
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-200 via-indigo-200 via-purple-200 to-teal-200" />

          {steps.map((step, index) => (
            <div key={index} className="relative text-center group">
              {/* Step number circle */}
              <div className="relative inline-flex items-center justify-center mb-6">
                <div className={`w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 z-10`}>
                  <step.icon className="w-7 h-7 text-white" />
                </div>
                {/* Number badge */}
                <div className="absolute -top-2 -right-2 w-7 h-7 bg-white border-2 border-gray-100 rounded-full flex items-center justify-center z-20 shadow-sm">
                  <span className="text-xs font-bold text-gray-700">{step.number}</span>
                </div>
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed max-w-[220px] mx-auto">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
