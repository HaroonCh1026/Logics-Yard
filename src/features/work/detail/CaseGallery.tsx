import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { ImageAsset } from "@/types/services";
import type { WorkContent } from "@/types/work";

interface CaseGalleryProps {
    images: ImageAsset[];
    content: WorkContent["detail"];
}

export function CaseGallery({ images, content }: CaseGalleryProps) {
    if (images.length === 0) return null;

    return (
        <Section id="gallery">
            <Reveal>
                <span className="section-eyebrow">{content.galleryEyebrow}</span>
                <h2 className="section-heading">{content.galleryTitle}</h2>
            </Reveal>

            <div className="mt-14 grid gap-5 md:grid-cols-2">
                {images.map((image, index) => (
                    <Reveal key={image.url} delay={index * 0.08}>
                        <div className="overflow-hidden rounded-2xl border border-white/[0.08]">
                            {/* Plain img so no next.config image domains are needed yet */}
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={image.url}
                                alt={image.alt}
                                width={1200}
                                height={750}
                                loading="lazy"
                                className="aspect-[16/10] w-full object-cover"
                            />
                        </div>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}