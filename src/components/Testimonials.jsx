import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const reviews = [
  {
    name: 'Rina Pratiwi',
    text: '"Laundry nya bersih, wangi, dan rapi sekali. Prosesnya cepat tidak sampai 2 hari sudah selesai. Recommended banget!"',
    rating: 5,
    avatar: 'RP',
  },
  {
    name: 'Dewi Lestari',
    text: '"Sudah langganan setahun lebih. Pakaian premium atas kerja bener-bener dirawat. Layanan terbaik dari Getklin Laundry Express!"',
    avatar: 'DL',
    rating: 5,
  },
  {
    name: 'Rizky Maulana',
    text: '"Service antar jemput gratis! Sangat membantu saya yang sibuk kerja. Tinggal chat, cucian dijemput dan diantar bersih."',
    avatar: 'RM',
    rating: 5,
  },
];

const avatarColors = [
  'from-blue-400 to-blue-600',
  'from-purple-400 to-purple-600',
  'from-teal-400 to-teal-600',
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="testimoni" className="relative py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 text-primary-600 text-sm font-semibold bg-primary-50 rounded-full mb-4">
            Testimoni
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Testimoni
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Apa kata pelanggan kami
          </p>
        </div>

        {/* Star rating display */}
        <div className="flex items-center justify-center gap-1 mb-10">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
          ))}
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.map((review, index) => (
            <div
              key={index}
              id={`testimonial-card-${index}`}
              className="bg-white rounded-2xl p-8 border border-gray-100 card-shadow hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-200'
                    }`}
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
                {review.text}
              </p>

              {/* Divider */}
              <div className="h-px bg-gray-100 mb-5" />

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 bg-gradient-to-br ${avatarColors[index]} rounded-full flex items-center justify-center`}>
                  <span className="text-white text-xs font-bold">{review.avatar}</span>
                </div>
                <div>
                  <div className="text-gray-900 text-sm font-bold">— {review.name}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation dots */}
        <div className="flex items-center justify-center gap-2 mt-10">
          {[0, 1, 2, 3, 4].map((i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === activeIndex ? 'bg-primary-500 w-8' : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
