import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { signInAsDemo } from "@/app/actions/auth";
import { SubmitButton } from "@/components/submit-button";
import { buttonClass } from "@/components/ui";
import { getOptionalUser } from "@/lib/auth";
import { features } from "@/lib/env";
import { safeNextPath } from "@/lib/safe-redirect";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to Lumen, or look around with a demo account.",
  alternates: { canonical: "/sign-in" },
  robots: { index: false, follow: true },
};

const ERRORS: Record<string, string> = {
  "github-disabled": "GitHub sign-in is not set up on this deployment. Use the demo account instead.",
  "oauth-state": "That sign-in link expired or was already used. Please try again.",
  "oauth-token": "GitHub did not accept the sign-in. Please try again.",
  "oauth-profile": "Lumen could not read your GitHub profile. Please try again.",
};

export default function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  return (
    <div className="flex-1 bg-hero text-hero-text">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-24 md:grid-cols-2">
        <div>
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">Sign in to Lumen</h1>
          <p className="mt-5 max-w-sm text-lg">
            {features.github
              ? "Use GitHub, or look around with a demo account."
              : "The demo account needs no email or password."}
          </p>
        </div>
        <div className="rounded-3xl bg-surface p-6 text-text sm:p-10">
        <Suspense fallback={<SignInPlaceholder />}>
          <SignInWithParams searchParams={searchParams} />
        </Suspense>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            Each visitor gets their own demo account. It&apos;s gone when you sign out, and no card is ever charged.
          </p>
        </div>
      </div>
    </div>
  );
}

/** Looks like the form but can't be clicked: until the URL is read, it would send people to the wrong page. */
function SignInPlaceholder() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-3">
      {features.github ? <span className={buttonClass("secondary", "w-full")}>Continue with GitHub</span> : null}
      <span className={buttonClass("primary", "w-full")}>Continue with the demo account</span>
    </div>
  );
}

async function SignInWithParams({ searchParams }: Pick<PageProps<"/sign-in">, "searchParams">) {
  const params = await searchParams;
  const error = typeof params.error === "string" ? ERRORS[params.error] : undefined;
  const next = safeNextPath(params.next);
  // Already signed in: carry on, instead of swapping the session for a new demo account.
  if (!error && (await getOptionalUser())) redirect(next);
  return <SignInOptions next={next} error={error} />;
}

function SignInOptions({ next, error }: { next: string; error?: string }) {
  return (
    <div className="flex flex-col gap-3">
      {error ? (
        <p role="alert" className="rounded-2xl bg-danger-soft px-4 py-3 text-sm text-danger">
          {error}
        </p>
      ) : null}
      {features.github ? (
        <a href={`/api/auth/github?next=${encodeURIComponent(next)}`} className={buttonClass("secondary", "w-full")}>
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-5">
            <path
              fill="currentColor"
              d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
            />
          </svg>
          Continue with GitHub
        </a>
      ) : null}
      <form action={signInAsDemo}>
        <input type="hidden" name="next" value={next} />
        <SubmitButton className="w-full" pendingText="Signing in…">
          Continue with the demo account
        </SubmitButton>
      </form>
    </div>
  );
}
