import { DesignGallery } from "@/components/DesignGallery";
import { Section } from "@/components/ui/Section";
import { designGroups, designs } from "@/data/designs";

/** Shown only once data/designs.ts has at least one item. Each group gets its own heading and gallery. */
export function Design() {
  if (designs.length === 0) return null;
  return (
    <Section
      id="design"
      className="well"
      title="Graphic design"
      intro={`I design social media graphics and promo visuals, mostly in Canva with the help of its AI tools. Design supports my automation and website work: launches, promotions and the content a workflow sends out. Select any piece to see it larger.`}
    >
      <div className="space-y-16">
        {designGroups
          .filter((group) => group.items.length > 0)
          .map((group) => (
            <section key={group.title} aria-labelledby={`design-${slug(group.title)}`}>
              <div data-reveal="rise" className="mb-6 max-w-3xl border-b border-line pb-4">
                <h3 id={`design-${slug(group.title)}`} className="text-xl font-medium">
                  {group.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{group.intro}</p>
              </div>
              <DesignGallery items={group.items} />
            </section>
          ))}
      </div>
    </Section>
  );
}

function slug(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const hasDesigns = designs.length > 0;
