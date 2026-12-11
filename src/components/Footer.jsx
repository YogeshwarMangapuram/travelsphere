import { Link } from 'react-router-dom';
import { Globe, MapPin, ArrowUp, Code2, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-16 text-[#F6F4EE] select-none pb-16 md:pb-0">
      {/* Top Bar: Back to Top */}
      <button
        type="button"
        onClick={scrollToTop}
        className="w-full bg-[#194E44] hover:bg-[#1F5E52] text-white text-xs font-extrabold tracking-wide py-3.5 flex items-center justify-center gap-2 transition cursor-pointer border-t border-white/10"
      >
        <ArrowUp className="w-3.5 h-3.5 text-[#DDAA62]" />
        <span>Back to top</span>
      </button>

      {/* Main 4-Column Navigation Section */}
      <div className="bg-[#123D35] border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          {/* Column 1 */}
          <div className="space-y-3">
            <h3 className="text-white font-extrabold text-base tracking-tight">
              Explore Warangal
            </h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <Link to="/" className="hover:text-[#DDAA62] hover:underline transition">
                  30 Curated Destinations
                </Link>
              </li>
              <li>
                <Link to="/map" className="hover:text-[#DDAA62] hover:underline transition">
                  Interactive Warangal & Mulugu Map
                </Link>
              </li>
              <li>
                <Link to="/scanner" className="hover:text-[#DDAA62] hover:underline transition">
                  Monument Camera Scanner
                </Link>
              </li>
              <li>
                <Link to="/destination/warangal-fort" className="hover:text-[#DDAA62] hover:underline transition">
                  Kakatiya Heritage Circuit
                </Link>
              </li>
              <li>
                <Link to="/destination/ramappa-temple" className="hover:text-[#DDAA62] hover:underline transition">
                  UNESCO Ramappa Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="space-y-3">
            <h3 className="text-white font-extrabold text-base tracking-tight">
              Plan & Book
            </h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <Link to="/planner" className="hover:text-[#DDAA62] hover:underline transition">
                  Smart Trip & Fare Estimator
                </Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-[#DDAA62] hover:underline transition">
                  10 Verified Local Guides
                </Link>
              </li>
              <li>
                <Link to="/ai-guide" className="hover:text-[#DDAA62] hover:underline transition">
                  Bilingual AI Travel Assistant
                </Link>
              </li>
              <li>
                <Link to="/saved" className="hover:text-[#DDAA62] hover:underline transition">
                  Saved Places Shortlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="space-y-3">
            <h3 className="text-white font-extrabold text-base tracking-tight">
              Partner With TravelSphere
            </h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <Link to="/login" className="hover:text-[#DDAA62] hover:underline transition">
                  Local Guide Portal Login
                </Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-[#DDAA62] hover:underline transition">
                  Join as a Certified Heritage Guide
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-[#DDAA62] hover:underline transition">
                  Manage Live Guide Bookings
                </Link>
              </li>
              <li>
                <Link to="/planner" className="hover:text-[#DDAA62] hover:underline transition">
                  Student & Family Group Circuits
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="space-y-3">
            <h3 className="text-white font-extrabold text-base tracking-tight">
              Traveler Safety & Help
            </h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <Link to="/profile" className="hover:text-[#DDAA62] hover:underline transition">
                  Digital Tourist Pass & QR ID
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-[#DDAA62] hover:underline transition">
                  One-Tap WhatsApp Live GPS SOS
                </Link>
              </li>
              <li>
                <a href="tel:100" className="hover:text-[#DDAA62] hover:underline transition">
                  Warangal Police Helpline (100)
                </a>
              </li>
              <li>
                <a href="tel:180042546464" className="hover:text-[#DDAA62] hover:underline transition">
                  Telangana Tourism Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Middle Brand, Language & Region Strip */}
        <div className="border-t border-white/10 py-6 px-6">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl overflow-hidden bg-white p-0.5 shadow-xs">
                <img
                  src="/logo.jpg"
                  alt="TravelSphere"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-white">
                Travel<span className="text-[#DDAA62]">Sphere</span>
              </span>
            </Link>

            <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 border border-white/25 rounded-lg px-3 py-1.5 text-white/90 font-semibold">
                <Globe className="w-3.5 h-3.5 text-[#DDAA62]" />
                English · తెలుగు
              </span>
              <span className="inline-flex items-center gap-1.5 border border-white/25 rounded-lg px-3 py-1.5 text-white/90 font-semibold">
                <MapPin className="w-3.5 h-3.5 text-[#DDAA62]" />
                Warangal & Hanamkonda, India
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Dark Strip: Feature Highlights, Creators Credit & Copyright */}
      <div className="bg-[#0B2621] border-t border-white/10 py-8 px-6 text-xs">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Sub-services grid (Amazon style) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center sm:text-left">
            <div>
              <span className="font-bold text-white block">Kakatiya Archives</span>
              <span className="text-[11px] text-white/60">12th-Century Temple & Fort Records</span>
            </div>
            <div>
              <span className="font-bold text-white block">Bilingual AI Voice</span>
              <span className="text-[11px] text-white/60">English & Telugu Audio Narration</span>
            </div>
            <div>
              <span className="font-bold text-white block">Offline SOS Ready</span>
              <span className="text-[11px] text-white/60">Instant GPS & Emergency Contacts</span>
            </div>
            <div>
              <span className="font-bold text-white block">Real-Time Sync</span>
              <span className="text-[11px] text-white/60">Cross-Device Guide & Trip Cloud</span>
            </div>
          </div>

          {/* Creators / Developers Credit Pill */}
          <div className="pt-4 border-t border-white/10 flex flex-col items-center text-center space-y-2">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 bg-white/5 border border-[#DDAA62]/30 px-4 py-2 rounded-full">
              <Code2 className="w-4 h-4 text-[#DDAA62] shrink-0" />
              <span className="text-white/80 font-medium">Designed & Developed by</span>
              <span className="font-extrabold text-[#DDAA62]">Mangapuram Yogeshwar</span>
              <span className="text-white/50">&amp;</span>
              <span className="font-extrabold text-[#DDAA62]">Megaraj Sri Vagesh</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-white/65 pt-1">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#DDAA62]" /> Verified Tourism Portal
              </span>
              <span>Greater Warangal · Hanamkonda · Mulugu</span>
            </div>

            <p className="text-[11px] text-white/50">
              © 2026 TravelSphere. Created by Mangapuram Yogeshwar &amp; Megaraj Sri Vagesh. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
