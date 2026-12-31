"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Link2, Play } from "lucide-react";
import { ArchiveVideoItem } from "@/data/subpagesData";
import { PartnersSection } from "./GalleriesAndPartnersSections";
import { useLanguage } from "./LanguageContext";

interface VideoDetailClientProps {
  video: ArchiveVideoItem;
}

export function VideoDetailClient({ video }: VideoDetailClientProps) {
  const { pick } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [playing, setPlaying] = useState(false);

  const shareUrl =
    typeof window !== "undefined"
      ? window.location.href
      : `https://javanica-coffee.vercel.app/videos/${video.slug}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="bg-white">
      {/* Editorial Centered 8-Column Video Detail matching worldclimbing.com */}
      <article className="py-10 lg:py-16">
        <div className="wc-container">
          <div className="max-w-[900px] mx-auto">
            <Link
              href="/videos/index"
              className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-[#555e58] hover:text-[#bd4800] transition-colors mb-5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{pick("KEMBALI KE VIDEO", "BACK TO VIDEOS")}</span>
            </Link>

            {/* Bold Editorial Title */}
            <h1 className="text-[30px] sm:text-[42px] lg:text-[52px] font-bold leading-[112%] text-[#171513] mb-6">
              {video.title}
            </h1>

            {/* Date (left) + 4 Circular Outlined Share Icons (right) */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <time className="text-[13px] lg:text-[15px] font-bold uppercase tracking-[0.1em] text-[#555e58]">
                {video.date}
              </time>

              <div className="flex items-center gap-2.5">
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share to Facebook"
                  className="w-9 h-9 rounded-full border border-[#d6cfc3] hover:border-[#bd4800] text-[#555e58] hover:text-[#bd4800] flex items-center justify-center transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                    <path d="M13.5 21v-8.2h2.7l.4-3.2h-3.1V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3Z" />
                  </svg>
                </a>

                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(video.title)}&url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share to X"
                  className="w-9 h-9 rounded-full border border-[#d6cfc3] hover:border-[#bd4800] text-[#555e58] hover:text-[#bd4800] flex items-center justify-center transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`${video.title} — ${shareUrl}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share to WhatsApp"
                  className="w-9 h-9 rounded-full border border-[#d6cfc3] hover:border-[#bd4800] text-[#555e58] hover:text-[#bd4800] flex items-center justify-center transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="currentColor">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Z" />
                    <path d="M16.56 14.08c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.79.97-.14.16-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.17.21-.58.21-1.07.14-1.17-.06-.11-.23-.17-.47-.29Z" />
                  </svg>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy link"
                  className="w-9 h-9 rounded-full border border-[#d6cfc3] hover:border-[#bd4800] text-[#555e58] hover:text-[#bd4800] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-[#3f6b47]" /> : <Link2 className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* 16:9 Video Player Stage */}
            <div className="relative w-full aspect-video bg-[#2c4330] overflow-hidden">
              {video.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${video.youtubeId}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="group relative w-full h-full block text-left cursor-pointer"
                >
                  <img
                    src={video.image}
                    alt={video.title}
                    className={`w-full h-full object-cover transition-all duration-500 ${
                      playing ? "opacity-35 scale-105" : "opacity-80 group-hover:scale-[1.02]"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col items-center justify-center p-6 text-center text-white">
                    <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#bd4800] group-hover:scale-105 text-white flex items-center justify-center shadow-xl transition-transform">
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
                    </span>
                    <span className="mt-4 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.14em] text-[#ebe0be]">
                      {video.category} · {video.duration}
                    </span>
                    {playing && (
                      <p className="mt-2 text-[13px] sm:text-[14px] text-white/90 max-w-md">
                        {pick(
                          "Slot embed YouTube / Instagram Reel Javanica siap dihubungkan ke ID video asli client.",
                          "YouTube / Instagram Reel embed slot ready to connect with official Javanica video ID."
                        )}
                      </p>
                    )}
                  </div>
                </button>
              )}
            </div>

            {/* Signature -12deg Skewed Accent Bar + Bold Uppercase Caption (matches reference) */}
            <div className="mt-5 flex items-start gap-3">
              <span
                className="w-[6px] h-[30px] -skew-x-12 bg-[#bd4800] shrink-0 mt-0.5 ml-0.5"
                aria-hidden="true"
              />
              <p className="text-[13px] sm:text-[15px] font-bold uppercase leading-[155%] tracking-[0.04em] text-[#6d7670]">
                {video.summary}
              </p>
            </div>
          </div>
        </div>
      </article>

      <PartnersSection />
    </div>
  );
}
