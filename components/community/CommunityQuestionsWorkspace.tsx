"use client";

import { useMemo, useState, type FormEvent } from "react";
import { CommunityThreadCard } from "@/components/community/CommunityThreadCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ChipSelect } from "@/components/ui/ChipSelect";
import { Dialog } from "@/components/ui/Dialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { FilterToolbar } from "@/components/ui/FilterToolbar";
import {
  FormField,
  SelectInput,
  TextareaInput,
  TextInput,
} from "@/components/ui/FormField";
import { ArrowRightIcon, UsersIcon } from "@/components/ui/Icons";
import { SegmentedTabs, type TabOption } from "@/components/ui/SegmentedTabs";
import {
  COMMUNITY_TOPICS,
  DEGREE_OPTIONS,
  FIELD_LABELS,
  getScreenById,
} from "@/data/keigap";
import { addCommunityThread, useCommunityThreads } from "@/lib/community";
import { useSampleSession } from "@/lib/session";
import type { CommunityTopic, DegreeLevel } from "@/types/keigap";

type TopicFilter = "all" | CommunityTopic;
type DegreeFilter = "all" | DegreeLevel;

/**
 * Interactive Community Q&A workspace for /community reusing FilterToolbar,
 * SegmentedTabs, Dialog, FormField, CommunityThreadCard, and EmptyState.
 */
export function CommunityQuestionsWorkspace() {
  const communityScreen = getScreenById("community");
  const session = useSampleSession();
  const threads = useCommunityThreads();

  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<TopicFilter>("all");
  const [degree, setDegree] = useState<DegreeFilter>("all");

  const [askOpen, setAskOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [questionTopic, setQuestionTopic] =
    useState<CommunityTopic>("Shortlisting");
  const [questionDegree, setQuestionDegree] = useState<DegreeLevel>("Master’s");
  const [country, setCountry] = useState("");
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState<{
    title?: string;
    country?: string;
    body?: string;
  }>({});

  const topicOptions: TabOption<TopicFilter>[] = useMemo(
    () => [
      { value: "all", label: "All topics", count: threads.length },
      ...COMMUNITY_TOPICS.map((item) => ({
        value: item,
        label: item,
        count: threads.filter((t) => t.topic === item).length,
      })),
    ],
    [threads]
  );

  const filteredThreads = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return threads.filter((thread) => {
      if (topic !== "all" && thread.topic !== topic) return false;
      if (degree !== "all" && thread.degree !== degree) return false;
      if (!normalized) return true;

      return (
        thread.title.toLowerCase().includes(normalized) ||
        thread.body.toLowerCase().includes(normalized) ||
        thread.country.toLowerCase().includes(normalized) ||
        thread.topic.toLowerCase().includes(normalized)
      );
    });
  }, [threads, query, topic, degree]);

  const hasActiveFilters =
    query.trim() !== "" || topic !== "all" || degree !== "all";

  function handleResetFilters() {
    setQuery("");
    setTopic("all");
    setDegree("all");
  }

  function handleOpenAsk() {
    setErrors({});
    setAskOpen(true);
  }

  function handleAskSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (!title.trim()) nextErrors.title = "Add a clear question title.";
    if (!country.trim()) nextErrors.country = "Enter a target country.";
    if (body.trim().length < 15) {
      nextErrors.body = "Add enough context (at least 15 characters).";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    addCommunityThread({
      title: title.trim(),
      topic: questionTopic,
      country: country.trim(),
      degree: questionDegree,
      author: session?.name ?? "Permanent member",
      body: body.trim(),
    });

    setTitle("");
    setCountry("");
    setBody("");
    setErrors({});
    setAskOpen(false);
  }

  return (
    <div className="space-y-8">
      <FilterToolbar
        searchId="community-search-input"
        searchValue={query}
        onSearchChange={setQuery}
        searchPlaceholder="Search discussions by question, country, or topic..."
        searchAriaLabel="Search community questions"
        selectControls={
          <div className="lg:col-span-6">
            <label htmlFor="community-degree-filter" className="sr-only">
              {FIELD_LABELS.degree}
            </label>
            <SelectInput
              id="community-degree-filter"
              value={degree}
              onChange={(event) =>
                setDegree(event.target.value as DegreeFilter)
              }
            >
              <option value="all">All degree levels</option>
              {DEGREE_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </SelectInput>
          </div>
        }
        tabs={
          <SegmentedTabs
            ariaLabel="Filter community questions by topic"
            options={topicOptions}
            value={topic}
            onChange={setTopic}
          />
        }
        actions={
          <>
            {hasActiveFilters ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleResetFilters}
              >
                Reset filters
              </Button>
            ) : null}
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={handleOpenAsk}
            >
              <span>{communityScreen.cta}</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Button>
          </>
        }
        resultCount={filteredThreads.length}
        totalCount={threads.length}
        resultLabel="community discussions"
        statusBadge="Keep private identifiers out of discussions"
      />

      {filteredThreads.length > 0 ? (
        <div className="space-y-5">
          {filteredThreads.map((thread) => (
            <CommunityThreadCard key={thread.id} thread={thread} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<UsersIcon className="h-5 w-5" />}
          title="No questions match those filters"
          description="Try resetting your filters or start a new discussion with the community."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Button
                type="button"
                variant="secondary"
                onClick={handleResetFilters}
              >
                Show all questions
              </Button>
              <Button type="button" variant="primary" onClick={handleOpenAsk}>
                {communityScreen.cta}
              </Button>
            </div>
          }
        />
      )}

      {askOpen ? (
        <Dialog
          open
          onClose={() => setAskOpen(false)}
          size="lg"
          eyebrow={<Badge variant="brand">{communityScreen.name}</Badge>}
          title={communityScreen.cta}
          description="Ask clearly and keep private phone numbers, addresses, or IDs out of your post."
          footer={
            <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-between">
              <Button
                type="button"
                variant="ghost"
                size="md"
                onClick={() => setAskOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                form="ask-question-form"
                variant="primary"
                size="md"
              >
                <span>Post question</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
            </div>
          }
        >
          <form
            id="ask-question-form"
            onSubmit={handleAskSubmit}
            noValidate
            className="space-y-4"
          >
            <FormField
              id="question-title"
              label="Question title"
              required
              error={errors.title}
            >
              <TextInput
                id="question-title"
                value={title}
                hasError={Boolean(errors.title)}
                placeholder="e.g. How to prepare transcripts for German universities?"
                onChange={(event) => {
                  setTitle(event.target.value);
                  setErrors((prev) => ({ ...prev, title: undefined }));
                }}
              />
            </FormField>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField id="question-topic" label="Topic">
                <SelectInput
                  id="question-topic"
                  value={questionTopic}
                  onChange={(event) =>
                    setQuestionTopic(event.target.value as CommunityTopic)
                  }
                >
                  {COMMUNITY_TOPICS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </SelectInput>
              </FormField>

              <FormField
                id="question-country"
                label={FIELD_LABELS.country}
                required
                error={errors.country}
              >
                <TextInput
                  id="question-country"
                  value={country}
                  hasError={Boolean(errors.country)}
                  placeholder="e.g. Germany, Canada"
                  onChange={(event) => {
                    setCountry(event.target.value);
                    setErrors((prev) => ({ ...prev, country: undefined }));
                  }}
                />
              </FormField>
            </div>

            <FormField id="question-degree" label={FIELD_LABELS.degree}>
              <ChipSelect
                ariaLabel={FIELD_LABELS.degree}
                options={DEGREE_OPTIONS}
                value={questionDegree}
                onChange={setQuestionDegree}
              />
            </FormField>

            <FormField
              id="question-body"
              label="Question details"
              required
              error={errors.body}
            >
              <TextareaInput
                id="question-body"
                rows={4}
                value={body}
                hasError={Boolean(errors.body)}
                placeholder="Share what you have checked so far and where you would appreciate guidance..."
                onChange={(event) => {
                  setBody(event.target.value);
                  setErrors((prev) => ({ ...prev, body: undefined }));
                }}
              />
            </FormField>
          </form>
        </Dialog>
      ) : null}
    </div>
  );
}
