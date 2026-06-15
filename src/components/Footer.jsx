import { MapPin, Phone, Mail, Send } from 'lucide-react';
import logoImg from '../assets/logo.png';

// Custom SVG social icons (lucide-react doesn't export brand icons)
const InstagramIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);
const FacebookIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
);
const TwitterIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
);
const YoutubeIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12z" /></svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-full flex items-center justify-center">
                <img src={logoImg} alt="Getklin Logo" className="w-10 h-10 object-contain" />
              </div>
              <span className="font-extrabold text-xl">
                Getklin <span className="font-medium opacity-80">Laundry Express</span>
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm">
              Layanan laundry express terpercaya dengan kualitas premium. Bersih, wangi, dan tepat waktu.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[InstagramIcon, FacebookIcon, TwitterIcon, YoutubeIcon].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigasi */}
          <div>
            <h4 className="font-bold mb-4 text-white/90">Navigasi</h4>
            <ul className="space-y-3">
              {[
                { label: 'Beranda', href: '#beranda' },
                { label: 'Layanan', href: '#layanan' },
                { label: 'Harga', href: '#harga' },
                { label: 'Testimoni', href: '#testimoni' },
                { label: 'Kontak', href: '#kontak' },
              ].map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="text-white/50 text-sm hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Layanan */}
          <div>
            <h4 className="font-bold mb-4 text-white/90">Layanan</h4>
            <ul className="space-y-3">
              {['Laundry Kiloan', 'Laundry Setoan', 'Premium Care', 'Bed Cover & Karpet', 'Cuci Gordyn', 'Setrika Express'].map((s, i) => (
                <li key={i}>
                  <span className="text-white/50 text-sm">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bantuan & Newsletter */}
          <div>
            <h4 className="font-bold mb-4 text-white/90">Bantuan</h4>
            <ul className="space-y-3 mb-6">
              {['FAQ', 'Syarat & Ketentuan', 'Kebijakan Privasi'].map((s, i) => (
                <li key={i}>
                  <a href="#" className="text-white/50 text-sm hover:text-white transition-colors duration-300">
                    {s}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="font-bold mb-3 text-white/90 text-sm">Newsletter:</h4>
            <p className="text-white/50 text-xs mb-3">Dapatkan info promo dan tips perawatan pakaian.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email Anda"
                className="flex-1 px-4 py-2.5 bg-white/10 rounded-xl text-sm text-white placeholder-white/40 border border-white/10 focus:border-white/30 focus:outline-none transition-colors"
              />
              <button className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors shrink-0">
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {currentYear} Getklin Laundry Express. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/40 text-xs hover:text-white transition-colors">Syarat & Ketentuan</a>
            <a href="#" className="text-white/40 text-xs hover:text-white transition-colors">Kebijakan Privasi</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
