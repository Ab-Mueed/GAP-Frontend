import type { Metadata } from "next";
import { MemberSpaceGate } from "@/components/membership/MemberSpaceGate";
import { ResourcesGlimpse } from "@/components/resources/ResourcesGlimpse";
import { ResourcesWorkspace } from "@/components/resources/ResourcesWorkspace";
import { Container } from "@/components/ui/Container";
import { getScreenById } from "@/data/keigap";

const resourcesScreen = getScreenById("resources");

export const metadata: Metadata = {
  title: resourcesScreen.name,
  description: resourcesScreen.description,
};

export default function ResourcesPage() {
  return (
    <section className="pt-10 pb-16 sm:pt-12 sm:pb-20">
      <Container>
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            A head start for our permanent members
          </p>
          <h1 className="mt-2.5 font-serif text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
            {resourcesScreen.title}
          </h1>
          <p className="mt-3.5 text-sm leading-relaxed text-muted sm:text-base">
            {resourcesScreen.description}
          </p>
        </div>

        <div className="mt-8">
          <MemberSpaceGate
            spaceName={resourcesScreen.name}
            preview={<ResourcesGlimpse />}
          >
            <ResourcesWorkspace />
          </MemberSpaceGate>
        </div>
      </Container>
    </section>
  );
}
