import * as React from "react";
import {
  Accordion,
  AccordionItem,
  Badge,
  Button,
  Callout,
  Checkbox,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  EmptyState,
  FieldLabel,
  FieldMessage,
  FilterChip,
  Input,
  Progress,
  RadioGroup,
  RadioGroupItem,
  SearchInput,
  Select,
  SettingsList,
  SettingsRow,
  SkeletonCard,
  SurfaceCard,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Toast,
} from "../react/components/ui";

const SWATCHES = [
  { label: "Canvas", token: "canvas", light: "#FFFFFF", dark: "#000000" },
  { label: "Surface", token: "surface", light: "#F5F5F5", dark: "#141414" },
  { label: "Border", token: "line", light: "#E5E5E5", dark: "#303030" },
  { label: "Muted text", token: "muted", light: "#595959", dark: "#A3A3A3" },
  { label: "Ink / Accent", token: "ink", light: "#000000", dark: "#FFFFFF" },
] as const;

const EXTRA_TOKENS = [
  { label: "Control border", light: "#828282", dark: "#828282" },
  { label: "Primary hover", light: "#292929", dark: "#D6D6D6" },
  { label: "Control radius", light: "6px", dark: "6px" },
  { label: "Card radius", light: "8px", dark: "8px" },
] as const;

const FILTER_OPTIONS = ["Production", "Healthy", "Preview", "Pinned"] as const;

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16">
      <path d="m3.5 8 3 3L12.5 5" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16">
      <circle cx="8" cy="8" r="5.5" />
      <path d="M8 5v3l2 1" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16">
      <path d="M8 2.5 14 13H2L8 2.5Zm0 4v2.5m0 1.75v.25" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16">
      <path d="M4 8h8" />
    </svg>
  );
}

export function App() {
  const [dark, setDark] = React.useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
      : false,
  );

  React.useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = dark ? "dark" : "light";
    root.classList.toggle("dark", dark);
  }, [dark]);

  // Toast state
  const [toastText, setToastText] = React.useState<string | null>(null);
  const toastTimer = React.useRef<number | null>(null);

  const showToast = React.useCallback((text: string) => {
    setToastText(text);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastText(null), 4000);
  }, []);

  const dismissToast = React.useCallback(() => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToastText(null);
  }, []);

  // Form state
  const [email, setEmail] = React.useState("");
  const [fieldState, setFieldState] = React.useState<"error" | "success" | null>(
    null,
  );
  const [fieldMessage, setFieldMessage] = React.useState(
    "Example only. Nothing is submitted.",
  );
  const emailRef = React.useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailRef.current?.validity.valid) {
      setFieldState("error");
      setFieldMessage("Error: Enter an email address like you@example.com.");
      emailRef.current?.focus();
      return;
    }
    setFieldState("success");
    setFieldMessage(
      "Success: The email address is valid. Nothing was submitted.",
    );
  };

  const handleReset = () => {
    setEmail("");
    setFieldState(null);
    setFieldMessage("Example only. Nothing is submitted.");
  };

  // Search & Note
  const [search, setSearch] = React.useState("");
  const [note, setNote] = React.useState("");

  // Filter chips
  const [activeFilters, setActiveFilters] = React.useState<string[]>([
    "Production",
    "Healthy",
  ]);

  const toggleFilter = (name: string) => {
    setActiveFilters((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name],
    );
  };

  // Progress
  const [usedUnits, setUsedUnits] = React.useState(12);

  // Dialog
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [dialogStatus, setDialogStatus] = React.useState(
    "No dialog action taken yet.",
  );

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-[var(--canvas)]">
        <div className="mx-auto flex min-h-16 w-[min(100%-var(--gutter)*2,1104px)] items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 whitespace-nowrap font-semibold">
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <rect
                x="1.5"
                y="1.5"
                width="17"
                height="17"
                rx="3"
                fill="none"
                stroke="currentColor"
              />
              <path
                d="M10 2h5.5A2.5 2.5 0 0 1 18 4.5v11a2.5 2.5 0 0 1-2.5 2.5H10Z"
                fill="currentColor"
              />
            </svg>
            <span>Monochrome DS</span>
          </div>

          <nav
            aria-label="Design system sections"
            className="hidden items-center gap-1 md:flex"
          >
            {[
              ["#palette-title", "Foundations"],
              ["#controls-title", "Controls"],
              ["#feedback-title", "Feedback"],
              ["#patterns-title", "Patterns"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="inline-flex min-h-11 items-center rounded-[var(--radius)] px-2.5 text-sm text-[var(--muted)] no-underline transition-colors duration-150 hover:bg-[var(--surface)] hover:text-[var(--ink)]"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/plain/index.html"
              className="hidden min-h-11 items-center rounded-[var(--radius)] px-2.5 text-sm text-[var(--muted)] underline underline-offset-[3px] hover:bg-[var(--surface)] hover:text-[var(--ink)] sm:inline-flex"
            >
              Plain HTML
            </a>
            <Button
              variant="outline"
              aria-pressed={dark}
              onClick={() => setDark((d) => !d)}
              className={dark ? "bg-[var(--surface)]" : undefined}
            >
              Dark mode
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-[min(100%-var(--gutter)*2,1104px)]">
        <div className="pb-12 pt-14 sm:pb-[54px] sm:pt-[66px]">
          <h1 className="text-[clamp(3.15rem,8vw,6rem)] font-bold leading-[1.02] tracking-[-0.04em]">
            Black &amp; white.
          </h1>
          <p className="mt-[18px] max-w-[52ch] text-[clamp(1rem,2vw,1.2rem)] text-[var(--muted)]">
            A reusable monochrome design system built with React, Tailwind v4,
            and shadcn conventions. Use contrast to show what matters, and words
            and shapes to show what changed.
          </p>
        </div>

        {/* Palette */}
        <section
          aria-labelledby="palette-title"
          className="scroll-mt-20"
        >
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
            <h2
              id="palette-title"
              className="text-[1.35rem] font-semibold tracking-[-0.025em]"
            >
              Palette
            </h2>
            <p className="text-sm text-[var(--muted)]">
              One scale. Five roles. No accent hue.
            </p>
          </div>

          <ul className="grid list-none grid-cols-1 border border-[var(--line)] p-0 sm:grid-cols-5">
            {SWATCHES.map((swatch, idx) => (
              <li
                key={swatch.token}
                className={[
                  "grid grid-cols-[52px_1fr] sm:block",
                  idx > 0
                    ? "border-t border-[var(--line)] sm:border-l sm:border-t-0"
                    : "",
                ].join(" ")}
              >
                <div
                  aria-hidden="true"
                  className="border-r border-[var(--line)] sm:h-[clamp(48px,7vw,86px)] sm:border-b sm:border-r-0"
                  style={{ background: `var(--${swatch.token})` }}
                />
                <div className="flex flex-wrap justify-between gap-x-3 gap-y-0.5 px-3.5 py-2.5 text-[0.8125rem]">
                  <strong>{swatch.label}</strong>
                  <code className="font-mono text-[var(--muted)]">
                    {dark ? swatch.dark : swatch.light}
                  </code>
                </div>
              </li>
            ))}
          </ul>

          <div
            aria-label="Additional tokens"
            className="flex flex-wrap gap-x-6 gap-y-2 border border-t-0 border-[var(--line)] bg-[var(--surface)] px-3.5 py-3 text-[0.8125rem]"
          >
            {EXTRA_TOKENS.map((t) => (
              <span key={t.label} className="inline-flex items-baseline gap-2">
                <strong>{t.label}</strong>
                <code className="font-mono text-[var(--muted)]">
                  {dark ? t.dark : t.light}
                </code>
              </span>
            ))}
          </div>
        </section>

        {/* Foundations */}
        <section
          aria-labelledby="foundations-title"
          className="scroll-mt-20 pt-12"
        >
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
            <h2
              id="foundations-title"
              className="text-[1.35rem] font-semibold tracking-[-0.025em]"
            >
              Typography &amp; scale
            </h2>
            <p className="text-sm text-[var(--muted)]">
              System sans for copy. Monospace with tabular figures for data.
            </p>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-[var(--line)] sm:grid-cols-2">
            <section
              aria-labelledby="type-title"
              className="min-w-0 border-b border-r border-[var(--line)] p-5 sm:p-6"
            >
              <h3 id="type-title" className="text-base font-semibold">
                Type scale
              </h3>
              <p className="mb-[18px] mt-1 text-sm text-[var(--muted)]">
                Keep line lengths readable and tighten tracking only on large
                headings.
              </p>
              <ul className="list-none border-t border-[var(--line)] p-0">
                {[
                  ["Display title", "32px / 680 / -0.035em", "text-[2rem] font-bold leading-[1.1] tracking-[-0.035em]"],
                  ["Section heading", "21.6px / 650 / -0.025em", "text-[1.35rem] font-semibold leading-tight tracking-[-0.025em]"],
                  ["Component title", "16px / 650 / 0", "text-base font-semibold leading-snug"],
                  ["Body copy stays short and direct.", "15px / 400 / 1.55", "text-[0.9375rem] leading-[1.55]"],
                  ["Secondary help and metadata.", "13px / 400 / muted", "text-[0.8125rem] text-[var(--muted)]"],
                  ["99.98% uptime · 12 of 40 seats", "14px / mono / tabular", "font-mono text-sm tabular-nums"],
                ].map(([sample, spec, cls]) => (
                  <li
                    key={spec}
                    className="grid grid-cols-1 items-baseline gap-x-4 gap-y-1 border-b border-[var(--line)] py-3 sm:grid-cols-[minmax(0,1fr)_auto]"
                  >
                    <span className={cls}>{sample}</span>
                    <code className="whitespace-nowrap font-mono text-xs text-[var(--muted)]">
                      {spec}
                    </code>
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="spacing-title"
              className="min-w-0 border-b border-r border-[var(--line)] p-5 sm:p-6"
            >
              <h3 id="spacing-title" className="text-base font-semibold">
                Spacing &amp; radii
              </h3>
              <p className="mb-[18px] mt-1 text-sm text-[var(--muted)]">
                Use a small set of steps. Keep hairlines at 1px everywhere.
              </p>
              <ul className="grid list-none gap-2.5 p-0">
                {[
                  ["4px", 8, "Tight gap"],
                  ["8px", 16, "Control gap"],
                  ["12px", 24, "Row padding"],
                  ["16px", 32, "Group gap"],
                  ["24px", 48, "Cell padding"],
                  ["48px", 96, "Section break"],
                ].map(([label, width, desc]) => (
                  <li
                    key={label}
                    className="grid grid-cols-[52px_1fr_auto] items-center gap-3 text-[0.8125rem]"
                  >
                    <code className="font-mono text-[var(--muted)]">{label}</code>
                    <div
                      aria-hidden="true"
                      className="h-2.5 rounded-[2px] bg-[var(--ink)]"
                      style={{ width }}
                    />
                    <span className="text-[var(--muted)]">{desc}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-3 border-t border-[var(--line)] pt-[18px]">
                <span className="inline-flex items-center gap-2 rounded-[var(--radius)] border border-[var(--control-line)] bg-[var(--surface)] px-3 py-2 text-[0.8125rem]">
                  Control <code className="font-mono text-[var(--muted)]">6px</code>
                </span>
                <span className="inline-flex items-center gap-2 rounded-[var(--radius-card)] border border-[var(--control-line)] bg-[var(--surface)] px-3 py-2 text-[0.8125rem]">
                  Surface <code className="font-mono text-[var(--muted)]">8px</code>
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--control-line)] bg-[var(--surface)] px-3 py-2 text-[0.8125rem]">
                  Badge <code className="font-mono text-[var(--muted)]">999px</code>
                </span>
              </div>
            </section>
          </div>
        </section>

        {/* Controls */}
        <section
          aria-labelledby="controls-title"
          className="scroll-mt-20 pt-12"
        >
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
            <h2
              id="controls-title"
              className="text-[1.35rem] font-semibold tracking-[-0.025em]"
            >
              Controls
            </h2>
            <p className="text-sm text-[var(--muted)]">
              Every interactive control keeps a 44px tap area and a clear focus
              ring.
            </p>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-[var(--line)] sm:grid-cols-2">
            {/* Text field & buttons */}
            <section
              aria-labelledby="field-title"
              className="min-w-0 border-b border-r border-[var(--line)] p-5 sm:p-6"
            >
              <h3 id="field-title" className="text-base font-semibold">
                Text field &amp; buttons
              </h3>
              <p className="mb-[18px] mt-1 text-sm text-[var(--muted)]">
                Keep labels visible. Use solid buttons for the main action,
                outlines for secondary actions, and underlined links for
                navigation.
              </p>
              <form onSubmit={handleSubmit} onReset={handleReset} noValidate>
                <FieldLabel htmlFor="example-email">Email address</FieldLabel>
                <Input
                  ref={emailRef}
                  id="example-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldState === "success" || e.target.validity.valid) {
                      setFieldState(null);
                      setFieldMessage("Example only. Nothing is submitted.");
                    }
                  }}
                  placeholder="you@example.com"
                  autoComplete="off"
                  required
                  aria-invalid={fieldState === "error" || undefined}
                  aria-describedby="field-message"
                />
                <FieldMessage
                  id="field-message"
                  state={fieldState}
                  aria-live="polite"
                >
                  {fieldMessage}
                </FieldMessage>
                <div className="mb-2 mt-4 flex flex-wrap items-center gap-2">
                  <Button type="submit" variant="primary">
                    Save example
                  </Button>
                  <Button type="reset" variant="outline">
                    Reset
                  </Button>
                  <a
                    href="#status-title"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius)] px-3 text-sm font-medium text-[var(--ink)] underline underline-offset-[3px] hover:bg-[var(--surface)]"
                  >
                    View states
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="size-4 fill-none stroke-current stroke-[1.35] [stroke-linecap:round] [stroke-linejoin:round]"
                    >
                      <path d="M8 3v10m-4-4 4 4 4-4" />
                    </svg>
                  </a>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Copy example email"
                    title="Copy example email"
                    onClick={() => {
                      const val = email.trim() || "you@example.com";
                      navigator.clipboard?.writeText(val).catch(() => {});
                      showToast(`Copied "${val}" (example).`);
                    }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="size-4 fill-none stroke-current stroke-[1.35] [stroke-linecap:round] [stroke-linejoin:round]"
                    >
                      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
                      <path d="M10.5 5.5V4A1.5 1.5 0 0 0 9 2.5H4A1.5 1.5 0 0 0 2.5 4v5A1.5 1.5 0 0 0 4 10.5h1.5" />
                    </svg>
                  </Button>
                </div>
                <Button variant="outline" disabled>
                  Unavailable
                </Button>
              </form>
            </section>

            {/* Search, select & note */}
            <section
              aria-labelledby="select-title"
              className="min-w-0 border-b border-r border-[var(--line)] p-5 sm:p-6"
            >
              <h3 id="select-title" className="text-base font-semibold">
                Search, select &amp; note
              </h3>
              <p className="mb-[18px] mt-1 text-sm text-[var(--muted)]">
                Use native controls with a single hairline border and explicit
                limits.
              </p>
              <div className="grid gap-3.5">
                <div>
                  <FieldLabel htmlFor="item-search">Search items</FieldLabel>
                  <SearchInput
                    id="item-search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onClear={() => setSearch("")}
                    placeholder="Filter by name or region"
                    autoComplete="off"
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="region-select">
                    Deployment region
                  </FieldLabel>
                  <Select id="region-select" defaultValue="eu-central">
                    <option value="eu-central">Europe (Frankfurt)</option>
                    <option value="us-east">US East (Virginia)</option>
                    <option value="us-west">US West (Oregon)</option>
                    <option value="ap-east">Asia Pacific (Tokyo)</option>
                  </Select>
                </div>
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <FieldLabel htmlFor="release-note">Release note</FieldLabel>
                    <code className="font-mono text-xs tabular-nums text-[var(--muted)]">
                      {note.length} / 160
                    </code>
                  </div>
                  <Textarea
                    id="release-note"
                    maxLength={160}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Describe what changed in this build."
                  />
                </div>
              </div>
            </section>

            {/* Checkboxes, radios & switches */}
            <section
              aria-labelledby="selection-title"
              className="min-w-0 border-b border-r border-[var(--line)] p-5 sm:p-6"
            >
              <h3 id="selection-title" className="text-base font-semibold">
                Checkboxes, radios &amp; switches
              </h3>
              <p className="mb-[18px] mt-1 text-sm text-[var(--muted)]">
                Fill checked controls with solid ink so state is unmistakable
                without color.
              </p>

              <fieldset className="m-0 border-0 p-0">
                <legend className="mb-2 text-[0.8125rem] font-semibold text-[var(--muted)]">
                  Build checks
                </legend>
                <div className="grid gap-0.5">
                  <Checkbox defaultChecked label="Run type check before deploy" />
                  <Checkbox defaultChecked label="Generate preview URL" />
                  <Checkbox label="Upload source maps" />
                </div>
              </fieldset>

              <div className="mt-[18px] border-t border-[var(--line)] pt-[18px]">
                <RadioGroup legend="Release mode">
                  <RadioGroupItem
                    name="release-mode"
                    defaultChecked
                    label="Manual approval before production"
                  />
                  <RadioGroupItem
                    name="release-mode"
                    label="Auto-promote when checks pass"
                  />
                </RadioGroup>
              </div>

              <div className="mt-[18px] border-t border-[var(--line)] pt-[18px]">
                <div className="flex min-h-11 items-center justify-between gap-4">
                  <span id="switch-cache-label" className="text-sm">
                    Reuse build cache
                  </span>
                  <Switch
                    defaultChecked
                    aria-labelledby="switch-cache-label"
                  />
                </div>
                <div className="flex min-h-11 items-center justify-between gap-4">
                  <span id="switch-lock-label" className="text-sm">
                    Protect production branch
                  </span>
                  <Switch aria-labelledby="switch-lock-label" />
                </div>
              </div>
            </section>

            {/* Status & filter chips */}
            <section
              aria-labelledby="status-title"
              className="min-w-0 border-b border-r border-[var(--line)] p-5 sm:p-6"
            >
              <h3
                id="status-title"
                tabIndex={-1}
                className="text-base font-semibold"
              >
                Status &amp; filter chips
              </h3>
              <p className="mb-[18px] mt-1 text-sm text-[var(--muted)]">
                Pair a plain-text label with a distinct icon. Invert to solid
                ink only for active filters or urgent states.
              </p>

              <div className="flex flex-wrap gap-2">
                <Badge>
                  <CheckIcon />
                  Ready
                </Badge>
                <Badge>
                  <ClockIcon />
                  Pending
                </Badge>
                <Badge variant="attention">
                  <AlertIcon />
                  Needs review
                </Badge>
                <Badge variant="subtle">
                  <MinusIcon />
                  Archived
                </Badge>
              </div>

              <div className="mt-5 border-t border-[var(--line)] pt-[18px]">
                <p className="mb-2 text-sm font-semibold">
                  Interactive filter chips
                </p>
                <div className="flex flex-wrap gap-2">
                  {FILTER_OPTIONS.map((name) => (
                    <FilterChip
                      key={name}
                      pressed={activeFilters.includes(name)}
                      onPressedChange={() => toggleFilter(name)}
                    >
                      {name}
                    </FilterChip>
                  ))}
                </div>
                <p
                  aria-live="polite"
                  className="mt-2 text-[0.8125rem] tabular-nums text-[var(--muted)]"
                >
                  {activeFilters.length === 1
                    ? "1 active filter selected."
                    : `${activeFilters.length} active filters selected.`}
                </p>
              </div>
            </section>

            {/* Tabs */}
            <section
              aria-labelledby="tabs-title"
              className="min-w-0 border-b border-r border-[var(--line)] p-5 sm:p-6"
            >
              <h3 id="tabs-title" className="text-base font-semibold">
                Tabs
              </h3>
              <p className="mb-[18px] mt-1 text-sm text-[var(--muted)]">
                Use a 2px ink underline for the active tab. Arrow keys move
                between tabs.
              </p>
              <Tabs defaultValue="overview">
                <TabsList aria-label="Deployment views">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="checks">Checks</TabsTrigger>
                  <TabsTrigger value="logs">Build logs</TabsTrigger>
                </TabsList>
                <TabsContent value="overview">
                  <p>
                    <strong>web-app · Production</strong>
                  </p>
                  <p className="mt-1.5 text-[0.8125rem] text-[var(--muted)]">
                    Deployed to Europe (Frankfurt) 4 minutes ago. Static example
                    data.
                  </p>
                </TabsContent>
                <TabsContent value="checks">
                  <p>
                    <strong>3 of 3 checks passed</strong>
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-[18px] text-[var(--muted)]">
                    <li>TypeScript build completed in 11s.</li>
                    <li>Unit tests passed with 0 failures.</li>
                    <li>Accessibility lint reported no errors.</li>
                  </ul>
                </TabsContent>
                <TabsContent value="logs">
                  <p>
                    <strong>Clean build output</strong>
                  </p>
                  <p className="mt-1.5 text-[0.8125rem] text-[var(--muted)]">
                    No warnings recorded during bundling or asset compression.
                  </p>
                </TabsContent>
              </Tabs>
            </section>

            {/* Progress & loading */}
            <section
              aria-labelledby="progress-title"
              className="min-w-0 border-b border-r border-[var(--line)] p-5 sm:p-6"
            >
              <h3 id="progress-title" className="text-base font-semibold">
                Progress &amp; loading
              </h3>
              <p className="mb-[18px] mt-1 text-sm text-[var(--muted)]">
                Show real counts in tabular mono. Keep loading placeholders
                quiet.
              </p>
              <div>
                <div className="mb-2 flex items-baseline justify-between gap-3 text-sm">
                  <strong>Monthly usage</strong>
                  <code className="font-mono text-xs tabular-nums text-[var(--muted)]">
                    {usedUnits} / 40 used
                  </code>
                </div>
                <Progress
                  value={usedUnits}
                  max={40}
                  aria-label="Monthly usage"
                />
                <div className="mb-2 mt-4 flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={usedUnits <= 0}
                    onClick={() => setUsedUnits((u) => Math.max(0, u - 4))}
                  >
                    -4 units
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={usedUnits >= 40}
                    onClick={() => setUsedUnits((u) => Math.min(40, u + 4))}
                  >
                    +4 units
                  </Button>
                </div>
              </div>
              <div className="mt-5 grid gap-2.5 border-t border-[var(--line)] pt-[18px]">
                <SkeletonCard />
                <p className="text-[0.8125rem] text-[var(--muted)]">
                  Skeleton rows use the border token with a gentle opacity
                  pulse.
                </p>
              </div>
            </section>
          </div>
        </section>

        {/* Feedback & Overlays */}
        <section
          aria-labelledby="feedback-title"
          className="scroll-mt-20 pt-12"
        >
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
            <h2
              id="feedback-title"
              className="text-[1.35rem] font-semibold tracking-[-0.025em]"
            >
              Feedback &amp; overlays
            </h2>
            <p className="text-sm text-[var(--muted)]">
              Communicate warnings, details, and confirmations without color.
            </p>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-[var(--line)] sm:grid-cols-2">
            <section
              aria-labelledby="callout-title"
              className="min-w-0 border-b border-r border-[var(--line)] p-5 sm:p-6"
            >
              <h3 id="callout-title" className="text-base font-semibold">
                Notices &amp; callouts
              </h3>
              <p className="mb-[18px] mt-1 text-sm text-[var(--muted)]">
                State what happened and what to do next. Use a stronger ink
                border for blocking errors.
              </p>
              <div className="grid gap-2.5">
                <Callout variant="note" title="Note: Read-only environment">
                  Environment variables are locked while a release is running.
                </Callout>
                <Callout variant="warning" title="Warning: Approaching quota">
                  You have used 85% of your monthly bandwidth limit.
                </Callout>
                <Callout variant="error" title="Error: Build failed">
                  Fix the missing import in src/index.ts and push again.
                </Callout>
              </div>
            </section>

            <section
              aria-labelledby="disclosure-title"
              className="min-w-0 border-b border-r border-[var(--line)] p-5 sm:p-6"
            >
              <h3 id="disclosure-title" className="text-base font-semibold">
                Disclosure
              </h3>
              <p className="mb-[18px] mt-1 text-sm text-[var(--muted)]">
                Use native details elements separated by 1px hairlines for
                secondary explanations.
              </p>
              <Accordion>
                <AccordionItem
                  title="How do I adopt this system in a project?"
                  open
                >
                  Import tailwind/theme.css for the light and dark tokens, and
                  copy the React components you need from react/components/ui/.
                </AccordionItem>
                <AccordionItem title="How does theme switching work?">
                  Toggle either the .dark class or data-theme="dark" on the root
                  html element. Every token and component updates automatically.
                </AccordionItem>
                <AccordionItem title="Can I use plain HTML and CSS instead?">
                  Yes. tokens.css and components.css work with zero framework
                  dependencies, and the plain specimen is live at /plain/index.html.
                </AccordionItem>
              </Accordion>
            </section>

            <section
              aria-labelledby="overlays-title"
              className="min-w-0 border-b border-r border-[var(--line)] p-5 sm:p-6"
            >
              <h3 id="overlays-title" className="text-base font-semibold">
                Dialog &amp; toast
              </h3>
              <p className="mb-[18px] mt-1 text-sm text-[var(--muted)]">
                Reserve modals for real decisions. Use inverted ink toasts for
                short confirmations.
              </p>
              <div className="mb-2 mt-4 flex flex-wrap gap-2">
                <Button
                  variant="primary"
                  onClick={() => setDialogOpen(true)}
                >
                  Open confirmation dialog
                </Button>
                <Button
                  variant="outline"
                  onClick={() =>
                    showToast("Changes saved. Example notice only.")
                  }
                >
                  Show toast notice
                </Button>
              </div>
              <p
                aria-live="polite"
                className="mt-1.5 text-[0.8125rem] text-[var(--muted)]"
              >
                {dialogStatus}
              </p>
            </section>

            <section
              aria-labelledby="empty-title"
              className="min-w-0 border-b border-r border-[var(--line)] p-5 sm:p-6"
            >
              <h3 id="empty-title" className="text-base font-semibold">
                Empty state
              </h3>
              <p className="mb-[18px] mt-1 text-sm text-[var(--muted)]">
                Use a 1px dashed control border with one clear next action.
              </p>
              <EmptyState
                title="No items match these filters"
                description="Clear your active filters or adjust your search query to see available records."
                action={
                  <Button
                    variant="outline"
                    onClick={() => {
                      setActiveFilters([]);
                      showToast("Example filters cleared.");
                    }}
                  >
                    Clear filters
                  </Button>
                }
              />
            </section>
          </div>
        </section>

        {/* Patterns */}
        <section
          aria-labelledby="patterns-title"
          className="scroll-mt-20 pb-14 pt-12"
        >
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
            <h2
              id="patterns-title"
              className="text-[1.35rem] font-semibold tracking-[-0.025em]"
            >
              Patterns
            </h2>
            <p className="text-sm text-[var(--muted)]">
              Composed application views built from the same five-step scale.
              Example data only.
            </p>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-[var(--line)] sm:grid-cols-2">
            <section
              aria-labelledby="table-title"
              className="min-w-0 border-b border-r border-[var(--line)] p-5 sm:col-span-2 sm:p-6"
            >
              <h3 id="table-title" className="text-base font-semibold">
                Data table
              </h3>
              <p className="mb-[18px] mt-1 text-sm text-[var(--muted)]">
                Hairline rows, tabular mono metrics, and plain status labels.
              </p>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Service</TableHead>
                    <TableHead>Region</TableHead>
                    <TableHead>Latency</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>
                      <span className="block font-semibold">api-gateway</span>
                      <span className="text-[0.8125rem] text-[var(--muted)]">
                        main · 4m ago
                      </span>
                    </TableCell>
                    <TableCell>Frankfurt</TableCell>
                    <TableCell className="font-mono font-semibold tabular-nums">
                      42ms
                    </TableCell>
                    <TableCell>
                      <Badge>
                        <CheckIcon />
                        Ready
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-transparent hover:border-[var(--ink)] hover:bg-[var(--canvas)]"
                        onClick={() =>
                          showToast("Opened details for api-gateway.")
                        }
                      >
                        Inspect
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>
                      <span className="block font-semibold">worker-queue</span>
                      <span className="text-[0.8125rem] text-[var(--muted)]">
                        release/2.4 · 18m ago
                      </span>
                    </TableCell>
                    <TableCell>Virginia</TableCell>
                    <TableCell className="font-mono font-semibold tabular-nums">
                      68ms
                    </TableCell>
                    <TableCell>
                      <Badge>
                        <ClockIcon />
                        Pending
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-transparent hover:border-[var(--ink)] hover:bg-[var(--canvas)]"
                        onClick={() =>
                          showToast("Viewing queue logs for worker-queue.")
                        }
                      >
                        View logs
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>
                      <span className="block font-semibold">docs-site</span>
                      <span className="text-[0.8125rem] text-[var(--muted)]">
                        pr/108 · 1h ago
                      </span>
                    </TableCell>
                    <TableCell>Tokyo</TableCell>
                    <TableCell className="font-mono font-semibold tabular-nums">
                      115ms
                    </TableCell>
                    <TableCell>
                      <Badge variant="attention">
                        <AlertIcon />
                        Needs review
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-transparent hover:border-[var(--ink)] hover:bg-[var(--canvas)]"
                        onClick={() =>
                          showToast("Opened review checklist for docs-site.")
                        }
                      >
                        Review
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </section>

            <section
              aria-labelledby="settings-title"
              className="min-w-0 border-b border-r border-[var(--line)] p-5 sm:p-6"
            >
              <h3 id="settings-title" className="text-base font-semibold">
                Settings rows
              </h3>
              <p className="mb-[18px] mt-1 text-sm text-[var(--muted)]">
                Flat hairline rows with label and help on the left, and the
                control on the right.
              </p>
              <SettingsList>
                <SettingsRow
                  htmlFor="retention-select"
                  label="Log retention"
                  description="How long build and request logs remain searchable."
                  control={
                    <Select id="retention-select" defaultValue="30">
                      <option value="7">7 days</option>
                      <option value="30">30 days</option>
                      <option value="90">90 days</option>
                    </Select>
                  }
                />
                <SettingsRow
                  inline
                  label="Weekly digest"
                  description="Send one short summary email every Monday morning."
                  control={
                    <Switch
                      defaultChecked
                      aria-label="Weekly digest"
                    />
                  }
                />
              </SettingsList>
            </section>

            <section
              aria-labelledby="surface-title"
              className="min-w-0 border-b border-r border-[var(--line)] p-5 sm:p-6"
            >
              <h3 id="surface-title" className="text-base font-semibold">
                Surface
              </h3>
              <p className="mb-[18px] mt-1 text-sm text-[var(--muted)]">
                Use one tonal step and a hairline to group content. No shadow
                needed.
              </p>
              <SurfaceCard>
                <div>
                  <strong>web-app</strong>
                  <p className="text-[0.8125rem] text-[var(--muted)]">
                    Production · Frankfurt
                  </p>
                </div>
                <Badge>
                  <CheckIcon />
                  Ready
                </Badge>
              </SurfaceCard>
            </section>
          </div>
        </section>
      </main>

      <Dialog
        open={dialogOpen}
        onOpenChange={(next) => {
          setDialogOpen(next);
          if (!next) setDialogStatus("Dialog closed. No changes made.");
        }}
        aria-labelledby="dialog-title"
      >
        <DialogHeader
          onClose={() => {
            setDialogOpen(false);
            setDialogStatus("Dialog closed. No changes made.");
          }}
        >
          <DialogTitle id="dialog-title">
            Promote build to production?
          </DialogTitle>
        </DialogHeader>
        <DialogBody>
          This promotes <strong>api-gateway</strong> (example data) to live
          traffic. No real deployment is triggered here.
        </DialogBody>
        <DialogFooter>
          <Button
            variant="outline"
            className="bg-transparent hover:bg-[var(--line)]"
            onClick={() => {
              setDialogOpen(false);
              setDialogStatus("Dialog cancelled. No changes made.");
            }}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              setDialogOpen(false);
              setDialogStatus("Example build promoted. Nothing was deployed.");
              showToast("Example build promoted.");
            }}
          >
            Promote build
          </Button>
        </DialogFooter>
      </Dialog>

      <Toast open={toastText !== null} onDismiss={dismissToast}>
        {toastText}
      </Toast>

      <footer className="mx-auto flex w-[min(100%-var(--gutter)*2,1104px)] flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-[var(--line)] pb-6 pt-4 text-[0.8125rem] text-[var(--muted)]">
        <span>Monochrome DS · vercel-ds</span>
        <a
          href="https://vercel.com/design.md"
          className="inline-flex min-h-11 items-center underline underline-offset-[3px]"
        >
          Vercel design reference
        </a>
      </footer>
    </div>
  );
}
