import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CheckCircleIcon, LockIcon } from "@/components/ui/Icons";
import { APPLICATION_STEP_IDS, getScreenById } from "@/data/keigap";

/**
 * Supporting sidebar for the About you step: the remaining application
 * steps, where answers are stored, and what approval unlocks.
 */
export function AboutYouSidebar() {
  const remainingSteps = APPLICATION_STEP_IDS.filter(
    (id) => id !== "application"
  ).map((id) => getScreenById(id));

  return (
    <aside className="space-y-4">
      <Card padding="md">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand">
          After this step
        </p>
        <ol className="mt-3 space-y-3">
          {remainingSteps.map((step, index) => (
            <li key={step.id} className="flex gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[11px] font-semibold text-brand">
                {index + 2}
              </span>
              <span>
                <span className="block text-sm font-medium text-foreground">
                  {step.name}
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                  {step.description}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </Card>

      <Card padding="md" className="bg-surface-subtle/65">
        <div className="flex items-start gap-2.5">
          <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
          <p className="text-sm leading-relaxed text-muted">
            <span className="font-medium text-foreground">
              Saved on this device.
            </span>{" "}
            In this prototype your answers stay in your browser and are not
            sent anywhere.
          </p>
        </div>
      </Card>

      <Card padding="md">
        <div className="flex items-start gap-2.5">
          <LockIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
          <div>
            <p className="text-sm leading-relaxed text-muted">
              Resources, Scholarships, Community and member contact unlock
              after approval.
            </p>
            <ButtonLink
              href="/member-gate"
              variant="ghost"
              size="sm"
              className="mt-1 px-0 text-brand hover:bg-transparent hover:text-brand-hover"
            >
              How membership works
            </ButtonLink>
          </div>
        </div>
      </Card>
    </aside>
  );
}
