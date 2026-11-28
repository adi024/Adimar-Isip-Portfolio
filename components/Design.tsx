import { DesignGallery } from "@/components/DesignGallery";
import { Section } from "@/components/ui/Section";
import { designs } from "@/data/designs";

/** Shown only once data/designs.ts has at least one item. */
export function Design() {
  if (designs.length === 0) return null;
  return (
    <Section
      id="design"
      title="Graphic design"
      intro="Social graphics and marketing visuals made with AI-assisted tools. Design supports my automation and website work: launches, promotions and the content a workflow sends out. Select any piece to see it larger."
    >
      <DesignGallery items={designs} />
    </Section>
  );
}

export const hasDesigns = designs.length > 0;
