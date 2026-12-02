"use client";

import { Play } from "lucide-react";
import { useState } from "react";
import { Section } from "@/components/layout/Section";
import type { CareersContent } from "@/types/careers";

export function VideoFeature({ content }: { content: CareersContent["video"] }) {
    const [playing, setPlaying] = useState(false);
    const canPlay = Boolean(content.videoUrl);

    return (
        <Section id="video" className="!pt-0">
            <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-white/[0.08]">
                {playing && canPlay ? (
                    <video
                        src={content.videoUrl}
                        controls
                        autoPlay
                        playsInline
                        className="aspect-video w-full bg-black"
                    />
                ) : (
                    <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={content.poster.url}
                            alt={content.poster.alt}
                            width={1100}
                            height={620}
                            loading="lazy"
                            className="aspect-video w-full object-cover"
                        />

                        <div className="absolute inset-0 flex items-center justify-center bg-[#070b14]/30">
                            {canPlay ? (
                                <button
                                    type="button"
                                    onClick={() => setPlaying(true)}
                                    aria-label={content.playLabel}
                                    className="flex size-20 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-transform duration-200 hover:scale-105 hover:bg-blue-500/30"
                                >
                                    <Play aria-hidden="true" className="ml-1 size-7 fill-current" />
                                </button>
                            ) : (
                                <span
                                    aria-hidden="true"
                                    className="flex size-20 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm"
                                >
                                    <Play className="ml-1 size-7 fill-current" />
                                </span>
                            )}
                        </div>
                    </>
                )}
            </div>
        </Section>
    );
}