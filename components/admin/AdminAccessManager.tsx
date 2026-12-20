"use client";

import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { FormField, SelectInput, TextInput } from "@/components/ui/FormField";
import { PlusIcon, ShieldCheckIcon } from "@/components/ui/Icons";
import { getScreenById } from "@/data/keigap";
import {
  addAdminAccessMember,
  removeAdminAccessMember,
  useAdminState,
} from "@/lib/admin";
import type { AdminRole } from "@/types/keigap";

const ROLE_OPTIONS: readonly AdminRole[] = ["Reviewer", "Moderator", "Owner"];

/**
 * Owner-only administrator access control workspace for /admin/access.
 */
export function AdminAccessManager() {
  const accessScreen = getScreenById("admin-access");
  const { accessList } = useAdminState();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<AdminRole>("Reviewer");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  function handleAdd(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: { name?: string; email?: string } = {};

    if (!name.trim()) nextErrors.name = "Enter administrator full name.";
    if (!email.trim() || !email.trim().includes("@")) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    addAdminAccessMember(name, email, role);
    setName("");
    setEmail("");
    setRole("Reviewer");
    setErrors({});
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="space-y-4 lg:col-span-7">
        {accessList.map((member) => {
          const isOwner = member.role === "Owner";
          return (
            <Card key={member.id} padding="md" className="rounded-2xl">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-subtle text-brand">
                    <ShieldCheckIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-semibold text-foreground">
                        {member.name}
                      </h2>
                      <Badge variant={isOwner ? "brand" : "neutral"}>
                        {member.role}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-muted">{member.email}</p>
                    <p className="mt-1 text-[11px] text-muted">
                      {member.addedLabel}
                    </p>
                  </div>
                </div>

                {!isOwner ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => removeAdminAccessMember(member.id)}
                  >
                    Revoke access
                  </Button>
                ) : (
                  <span className="text-xs font-medium text-muted">
                    Protected owner
                  </span>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      <Card padding="lg" className="rounded-2xl lg:col-span-5">
        <CardHeader>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            Team management
          </p>
          <h2 className="mt-2 font-serif text-2xl font-normal tracking-tight text-foreground">
            {accessScreen.cta}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            Grant review or moderation permissions to a trusted team member.
            Changes are saved locally in this prototype.
          </p>
        </CardHeader>

        <CardContent className="mt-5">
          <form onSubmit={handleAdd} noValidate className="space-y-4">
            <FormField
              id="admin-access-name"
              label="Full name"
              required
              error={errors.name}
            >
              <TextInput
                id="admin-access-name"
                placeholder="e.g. Sameer Khan"
                value={name}
                hasError={Boolean(errors.name)}
                onChange={(event) => {
                  setName(event.target.value);
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }}
              />
            </FormField>

            <FormField
              id="admin-access-email"
              label="Email address"
              required
              error={errors.email}
            >
              <TextInput
                id="admin-access-email"
                type="email"
                placeholder="name@keigap.org"
                value={email}
                hasError={Boolean(errors.email)}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }}
              />
            </FormField>

            <FormField id="admin-access-role" label="Permission role">
              <SelectInput
                id="admin-access-role"
                value={role}
                onChange={(event) => setRole(event.target.value as AdminRole)}
              >
                {ROLE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </SelectInput>
            </FormField>

            <Button type="submit" variant="primary" size="md" className="w-full">
              <PlusIcon className="h-4 w-4 shrink-0" />
              <span>{accessScreen.cta}</span>
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
