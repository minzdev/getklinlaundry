import { useState } from 'react';
import { Check } from 'lucide-react';

const kiloanPlans = [
  {
    name: 'Reguler',
    price: '6.500',
    unit: '/kg',
    desc: 'Mulai dari',
    features: [
      'Cuci bersih & rapi',
      'Pewangi lembut',
      'Pengemasan standar',
      'Estimasi 2-3 hari',
    ],
    popular: false,
    color: 'border-gray-200',
    btnClass: 'bg-white text-primary-500 border-2 border-primary-500 hover:bg-primary-50',
  },
  {
    name: 'Premium',
    price: '8.500',
    unit: '/kg',
    desc: 'Mulai dari',
    badge: 'Best Seller',
    features: [
      'Cuci bersih premium',
      'Setrika rapi profesional',
      'Pewangi premium pilihan',
      'Lipat & packing rapi',
      'Estimasi 1-2 hari',
    ],
    popular: true,
    color: 'border-primary-500',
    btnClass: 'bg-primary-500 text-white hover:bg-primary-600',
  },
  {
    name: 'Express',
    price: '10.500',
    unit: '/kg',
    desc: 'Mulai dari',
    features: [
      'Proses super cepat',
      'Cuci & setrika kilat',
      'Pewangi premium',
      'Selesai dalam 3-6 jam',
      'Prioritas antrian',
    ],
    popular: false,
    color: 'border-gray-200',
    btnClass: 'bg-white text-primary-500 border-2 border-primary-500 hover:bg-primary-50',
  },
];

const satuanPlans = [
  {
    name: 'Pakaian Standar',
    price: '5.000',
    unit: '/pcs',
    desc: 'Mulai dari',
    features: [
      'Kaos / T-Shirt: Rp 5.000',
      'Kemeja / Blouse: Rp 7.000',
      'Celana Panjang / Rok: Rp 8.000',
      'Cuci & setrika rapi harum',
      'Pengemasan plastik lipat standar',
    ],
    popular: false,
    color: 'border-gray-200',
    btnClass: 'bg-white text-primary-500 border-2 border-primary-500 hover:bg-primary-50',
  },
  {
    name: 'Premium & Spesial',
    price: '25.000',
    unit: '/pcs',
    desc: 'Mulai dari',
    badge: 'Premium Care',
    features: [
      'Jas / Blazer: Rp 25.000',
      'Jaket Kulit / Suede: Rp 45.000',
      'Batik Sutra / Kebaya: Rp 30.000',
      'Gaun / Wedding Dress: Rp 50.000',
      'Penanganan khusus noda & serat kain',
    ],
    popular: true,
    color: 'border-primary-500',
    btnClass: 'bg-primary-500 text-white hover:bg-primary-600',
  },
  {
    name: 'Perlengkapan Rumah',
    price: '15.000',
    unit: '/pcs',
    desc: 'Mulai dari',
    features: [
      'Bed Cover (S/M/L): Rp 15.000 - Rp 25.000',
      'Selimut Tebal: Rp 15.000',
      'Sprei Set (S/M/L): Rp 10.000 - Rp 15.000',
      'Karpet (per m²): Rp 12.000',
      'Higienis & bebas tungau / debu',
    ],
    popular: false,
    color: 'border-gray-200',
    btnClass: 'bg-white text-primary-500 border-2 border-primary-500 hover:bg-primary-50',
  },
];

export default function Pricing() {
  const [activeTab, setActiveTab] = useState('kiloan');

  const currentPlans = activeTab === 'kiloan' ? kiloanPlans : satuanPlans;

  return (
    <section id="harga" className="relative py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 text-primary-600 text-sm font-semibold bg-primary-50 rounded-full mb-4">
            Harga
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Harga Kami
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Harga transparan, kualitas premium.
          </p>

          {/* Toggle pills */}
          <div className="inline-flex items-center gap-1 bg-white rounded-full p-1 mt-6 card-shadow border border-gray-100">
            <button
              onClick={() => setActiveTab('kiloan')}
              className={`px-6 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${
                activeTab === 'kiloan'
                  ? 'bg-primary-500 text-white shadow-md'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Kiloan
            </button>
            <button
              onClick={() => setActiveTab('satuan')}
              className={`px-6 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${
                activeTab === 'satuan'
                  ? 'bg-primary-500 text-white shadow-md'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Satuan
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {currentPlans.map((plan, index) => (
            <div
              key={`${activeTab}-${index}`}
              id={`pricing-card-${index}`}
              className={`relative bg-white rounded-3xl p-8 border-2 ${plan.color} transition-all duration-500 hover:-translate-y-2 hover:shadow-xl ${
                plan.popular ? 'popular-ring scale-[1.02]' : ''
              }`}
            >
              {/* Popular badge */}
              {plan.popular && plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 bg-primary-500 text-white text-xs font-bold rounded-full shadow-lg shadow-primary-500/25">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan name */}
              <h3 className="text-lg font-bold text-gray-900 mb-1">{plan.name}</h3>
              <p className="text-gray-400 text-sm mb-6">{plan.desc}</p>

              {/* Price */}
              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-sm text-gray-500 font-medium">Rp</span>
                  <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                  <span className="text-gray-500 text-sm font-medium">{plan.unit}</span>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-gray-100 mb-6" />

              {/* Features */}
              <ul className="space-y-3.5 mb-8">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${plan.popular ? 'bg-primary-500' : 'bg-primary-100'}`}>
                      <Check className={`w-3 h-3 ${plan.popular ? 'text-white' : 'text-primary-500'}`} />
                    </div>
                    <span className="text-gray-600">{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={`https://wa.me/6281234567890?text=Halo,%20saya%20tertarik%20dengan%20layanan%20Laundry%20${activeTab === 'kiloan' ? 'Kiloan' : 'Satuan'}%20paket%20${plan.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full py-3.5 text-center rounded-full font-semibold text-sm transition-all duration-300 hover:shadow-lg transform hover:scale-[1.02] ${plan.btnClass}`}
              >
                Pilih Paket
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
