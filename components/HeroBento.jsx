"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { conference } from "@/content/conference";

export default function HeroBento() {
  return (
    <section className="pt-4 sm:pt-6 pb-6 w-full">
      <div className="w-[94%] sm:w-[90%] lg:w-[84%] max-w-[1440px] mx-auto">
        
        {/* Main Bento Hero Container */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl border border-borderBlue shadow-card overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column (5 cols): Editorial Conference Information */}
            <div className="lg:col-span-5 space-y-6 flex flex-col justify-center p-6 sm:p-10 lg:p-12">
              
              {/* Co-Branding Badge with Real Logo */}
              <div className="flex items-center gap-2.5">
                <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-white border border-borderBlue p-0.5 flex-shrink-0 shadow-sm">
                  <Image
                    src="/logo.png"
                    alt="SEISCON Logo"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="font-body font-bold text-xs uppercase tracking-wider text-primaryBlue">
                  2ND INTERNATIONAL CONFERENCE · IIT GUWAHATI
                </div>
              </div>

              {/* Massive SEISCON 2027 Typography */}
              <div className="space-y-0 select-none">
                <div className="font-oswald font-extrabold text-7xl sm:text-8xl md:text-9xl lg:text-[118px] text-primaryBlue leading-[0.88] tracking-tight">
                  SEISCON
                </div>
                <div className="font-oswald font-extrabold text-7xl sm:text-8xl md:text-9xl lg:text-[118px] text-primaryBlue leading-[0.88] tracking-tight">
                  2027
                </div>
              </div>

              {/* Subtitle */}
              <h1 className="font-display font-bold text-xl sm:text-2xl md:text-[26px] text-deepBlue uppercase tracking-tight leading-snug">
                SUSTAINABLE ELECTRONICS AND INTELLIGENT SENSING
              </h1>

              {/* Date & Location Pill Card */}
              <div className="p-3.5 sm:p-4 bg-iceBlue rounded-2xl border border-borderBlue flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] font-body text-deepBlue font-semibold">
                <div className="flex items-center gap-2">
                  <span className="text-primaryBlue text-base">📅</span>
                  <span>10–12 DECEMBER 2027</span>
                </div>
                <div className="hidden sm:block w-px h-5 bg-borderBlue" />
                <div className="flex items-center gap-2">
                  <span className="text-primaryBlue text-base">📍</span>
                  <span>IIT GUWAHATI, ASSAM, INDIA</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/call-for-papers"
                  className="inline-flex items-center justify-center font-body text-xs sm:text-sm font-semibold px-6 sm:px-7 py-3.5 bg-primaryBlue text-white hover:bg-deepBlue rounded-full shadow-button transition-all duration-200"
                >
                  CALL FOR PAPERS →
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center font-body text-xs sm:text-sm font-semibold px-6 sm:px-7 py-3.5 bg-white text-primaryBlue border-2 border-primaryBlue hover:bg-iceBlue rounded-full transition-all duration-200"
                >
                  ABOUT SEISCON →
                </Link>
              </div>

            </div>

            {/* Right Column (7 cols): Real IITG Admin Building Image */}
            <div className="lg:col-span-7 relative h-full w-full min-h-[300px] sm:min-h-[420px]">
              <Image
                src="/IITG_administrative_bldg.jpg"
                alt="IIT Guwahati Administrative Building"
                fill
                priority
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 to-transparent lg:block hidden" />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent lg:hidden block" />
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
