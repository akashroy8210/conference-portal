import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";
import { conference } from "@/content/conference";

export default function IITGFeatureBento() {
  return (
    <section id="iit-guwahati" className="py-4 pb-12 w-full">
      <div className="w-[94%] sm:w-[90%] lg:w-[84%] max-w-[1440px] mx-auto">

        {/* Deep Navy Bento Container */}
        <div className="bg-brand-navy rounded-3xl p-6 sm:p-8 lg:p-10 shadow-card text-white border border-brand-darkNavy relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">

            {/* Left Column (4 cols): Real IIT-Guwahati-1.jpg Scenic Image */}
            <div className="lg:col-span-4">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/20 shadow-md">
                <Image
                  src="/IIT-Guwahati-1.jpg"
                  alt="IIT Guwahati Scenic Green Campus"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            {/* Middle Column (6 cols): Hosted by IIT Guwahati Editorial Content */}
            <div className="lg:col-span-6 space-y-4">
              <div className="space-y-1">
                <div className="font-body font-bold text-xs uppercase tracking-wider text-sky-light">
                  HOSTED BY
                </div>

                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white uppercase tracking-tight">
                  IIT GUWAHATI
                </h2>

                <div className="w-12 h-1 bg-brand-blue rounded-full" />
              </div>

              <p className="font-body text-xs sm:text-[13px] text-sky-light/90 leading-relaxed max-w-xl">
                Indian Institute of Technology Guwahati is one of India&apos;s premier institutions for education and research, located on a sprawling campus in Guwahati, Assam.
              </p>

              <div className="pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center font-body text-xs font-semibold px-5 py-2.5 bg-transparent border border-white/40 text-white hover:bg-white/10 rounded-full transition-all duration-200"
                >
                  EXPLORE IIT GUWAHATI →
                </Link>
              </div>
            </div>

            {/* Right Column (2 cols): Official Seal Insignia Emblem Watermark */}
            <div className="hidden lg:flex lg:col-span-2 items-center justify-center">
              <div className="w-20 h-20 rounded-full border-2 border-white/25 bg-white flex items-center justify-center p-2 opacity-80">
                <Image
                  src="/logo.png"
                  alt="SEISCON 2027 Logo"
                  width={120}
                  height={120}
                  className="object-contain"
                />
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
