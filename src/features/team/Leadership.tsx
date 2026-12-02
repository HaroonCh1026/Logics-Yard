import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { TeamContent } from "@/types/team";
import { LeadershipCard } from "@/features/team/LeadershipCard";

export function Leadership({ content }: { content: TeamContent["leadership"] }) {
    return (
        <Section id="leadership" className="border-t border-white/[0.06] bg-white/[0.015]">
            <Reveal>
                <h2 className="section-heading">{content.title}</h2>
            </Reveal>

            {/* items-start so an opened card doesn't stretch its neighbours */}
            <div className="mt-14 grid items-start gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                {content.members.map((member, index) => (
                    <Reveal key={member.id} delay={(index % 4) * 0.08}>
                        <LeadershipCard member={member} />
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}