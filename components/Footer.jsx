import Image from "next/image";
import Link from "next/link";
import { conference } from "@/content/conference";

export default function Footer() {
  return (
    <footer id="footer" className="bg-brand-footerNavy text-white border-t border-navy w-full mt-auto">
      <div className="w-[94%] sm:w-[90%] lg:w-[84%] max-w-[1440px] mx-auto py-12 md:py-16">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1 (4 cols): Conference Identity with Real Logo */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white p-1 flex-shrink-0 border border-white/20 shadow-sm">
                <Image
                  src="/logo.png"
                  alt="SEISCON 2027 Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="space-y-0.5">
                <div className="font-oswald font-bold text-2xl sm:text-3xl text-white tracking-tight leading-none">
                  SEISCON 2027
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-skyBlue font-bold block">
                  IIT GUWAHATI
                </span>
              </div>
            </div>

            <p className="font-body text-xs text-skyBlue/85 leading-relaxed max-w-sm pt-1">
              2nd International Conference on Sustainable Electronics and Intelligent Sensing
            </p>

            <div className="space-y-1.5 font-body text-xs text-skyBlue/70 pt-2">
              <div className="flex items-center gap-2">
                <span>📅</span>
                <span>10–12 December 2027</span>
              </div>
              <div className="flex items-center gap-2">
                <span>📍</span>
                <span>IIT Guwahati, Assam, India</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-xs text-skyBlue hover:bg-primaryBlue hover:text-white transition-colors" aria-label="LinkedIn">
                in
              </a>
              <a href="#" className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-xs text-skyBlue hover:bg-primaryBlue hover:text-white transition-colors" aria-label="X Twitter">
                𝕏
              </a>
              <a href="#" className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-xs text-skyBlue hover:bg-primaryBlue hover:text-white transition-colors" aria-label="Email">
                ✉
              </a>
            </div>
          </div>

          {/* Col 2 (3 cols): Conference Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white">
              CONFERENCE
            </h3>
            <ul className="space-y-1.5 text-xs font-body text-skyBlue/75">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/call-for-papers" className="hover:text-white transition-colors">Call for Papers</Link></li>
              <li><Link href="/important-dates" className="hover:text-white transition-colors">Important Dates</Link></li>
              <li><Link href="/speakers" className="hover:text-white transition-colors">Speakers</Link></li>
              <li><Link href="/schedule" className="hover:text-white transition-colors">Schedule</Link></li>
              <li><Link href="/workshops" className="hover:text-white transition-colors">Workshops</Link></li>
              <li><Link href="/workshops-and-tutorials" className="hover:text-white transition-colors">Workshops & Tutorials</Link></li>
              <li><Link href="/registration" className="hover:text-white transition-colors">Registration</Link></li>
              <li><Link href="/accommodation" className="hover:text-white transition-colors">Accommodation</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Col 3 (2.5 cols): IIT Guwahati Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white">
              IIT GUWAHATI
            </h3>
            <ul className="space-y-1.5 text-xs font-body text-skyBlue/75">
              <li><a href={conference.organizer.url} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">About the Institute</a></li>
              <li><a href={conference.organizer.url} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Academics</a></li>
              <li><a href={conference.organizer.url} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Research</a></li>
              <li><a href={conference.organizer.url} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Departments</a></li>
              <li><a href={conference.organizer.url} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Campus Life</a></li>
              <li><a href={conference.organizer.url} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">News & Events</a></li>
            </ul>
          </div>

          {/* Col 4 (2.5 cols): Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white">
              CONTACT
            </h3>
            <div className="space-y-2 text-xs font-body text-skyBlue/75">
              <div className="flex items-start gap-2">
                <span className="text-skyBlue">✉</span>
                <span>(To be announced)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-skyBlue">📞</span>
                <span>(To be announced)</span>
              </div>
              <div className="flex items-start gap-2 pt-1">
                <span className="text-skyBlue">📍</span>
                <span>Indian Institute of Technology Guwahati, Guwahati, Assam 781039, India</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 text-center text-xs font-body text-skyBlue/50">
          © 2027 SEISCON 2027 | Indian Institute of Technology Guwahati | All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}
