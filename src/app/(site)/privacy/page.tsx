import type { Metadata } from "next";
import Link from "next/link";

import { siteConfig } from "@/lib/site";

// NOTE: This is a general-purpose privacy policy template tailored to the
// myRP.build marketing website. It is not legal advice — have counsel review
// before relying on it.

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How the myRP.build website handles your information — what we collect, what we don't, and your privacy rights. This policy covers the website only; the desktop app has its own terms.",
  robots: { index: true },
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="mb-2 text-3xl font-bold tracking-tight">Privacy Policy</h1>
      <p className="text-sm text-muted-foreground">Last updated: June 8, 2026</p>

      <p className="mt-8 leading-7 text-muted-foreground mb-4">
        This policy explains how the <strong>{siteConfig.name}</strong> website
        (the &ldquo;Site&rdquo;) handles information. {siteConfig.name} is a
        product of Otaku Solutions, based in California, USA. We&rsquo;ve tried to
        keep this in plain English.
      </p>
      <p className="leading-7 text-muted-foreground mb-4">
        Important: this policy is about the <strong>website</strong> only. The{" "}
        {siteConfig.name} desktop app — where accounts, billing, and resource
        generation actually happen — is governed by its own separate terms and
        privacy notice inside the app.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold">What we collect</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        The Site is a static marketing site. We collect very little:
      </p>
      <ul className="ml-6 list-disc space-y-2 text-muted-foreground mb-4">
        <li>
          <strong>Newsletter email.</strong> If you choose to subscribe, we
          collect the email address you submit so we can send you updates. That
          email is handled by a third-party email provider (see Third parties
          below).
        </li>
        <li>
          <strong>Anonymous usage analytics.</strong> We use privacy-friendly,
          cookieless analytics to understand aggregate traffic — things like
          which pages are visited and rough performance metrics. This data is
          aggregate and is not used to identify you personally.
        </li>
      </ul>

      <h2 className="mt-10 mb-3 text-xl font-semibold">What we don&rsquo;t collect</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        To be clear about what the Site does <em>not</em> do:
      </p>
      <ul className="ml-6 list-disc space-y-2 text-muted-foreground mb-4">
        <li>No accounts or sign-in on the website.</li>
        <li>No payment or billing on the website — subscriptions are handled inside the app.</li>
        <li>No first-party backend storing your personal data from the Site.</li>
        <li>No selling of your personal information.</li>
      </ul>

      <h2 className="mt-10 mb-3 text-xl font-semibold">Third parties</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        A few services help us run the Site. Each has its own privacy practices:
      </p>
      <ul className="ml-6 list-disc space-y-2 text-muted-foreground mb-4">
        <li>
          <strong>Vercel</strong> — hosts the Site and provides the cookieless
          Analytics and Speed Insights described above.
        </li>
        <li>
          <strong>Our email provider</strong> — receives and stores newsletter
          email addresses so we can send updates. (We&rsquo;ll name the provider
          here once finalized.)
        </li>
        <li>
          <strong>External destinations you click out to</strong> — such as
          GitHub (downloads), Discord, YouTube, and X. Once you leave the Site,
          those services&rsquo; own privacy policies apply.
        </li>
      </ul>

      <h2 className="mt-10 mb-3 text-xl font-semibold">Cookies</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        Our analytics is <strong>cookieless</strong> — it does not set tracking
        cookies on the Site. If you subscribe to the newsletter, our email
        provider may set its own cookies as part of handling the form
        submission; that&rsquo;s governed by their policy.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold">Your rights (California — CCPA/CPRA)</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        Because Otaku Solutions is based in California, we extend the following
        rights under the California Consumer Privacy Act (CCPA) and California
        Privacy Rights Act (CPRA):
      </p>
      <ul className="ml-6 list-disc space-y-2 text-muted-foreground mb-4">
        <li>The right to know and access the personal information we hold about you.</li>
        <li>The right to request deletion of that information.</li>
        <li>The right to opt out of any sale or sharing of personal information (note: we do not sell your information).</li>
        <li>The right not to be discriminated against for exercising these rights.</li>
      </ul>
      <p className="leading-7 text-muted-foreground mb-4">
        In practice, the main personal data the Site holds is a newsletter email
        you chose to give us. To exercise any of these rights, email us at{" "}
        <a
          href="mailto:admin@otakusolutions.io"
          className="text-primary underline-offset-4 hover:underline"
        >
          admin@otakusolutions.io
        </a>
        . You can also unsubscribe from any newsletter email using the link in
        that email.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold">Children</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        The Site is not directed to children under 13 (or under 16 where a higher
        age applies). We do not knowingly collect personal information from
        children. If you believe a child has provided us information, contact us
        and we&rsquo;ll delete it.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold">Changes to this policy</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        We may update this policy from time to time. When we do, we&rsquo;ll
        revise the &ldquo;Last updated&rdquo; date above. Material changes will be
        reflected here on this page.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold">Contact</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        Questions about this policy? Email{" "}
        <a
          href="mailto:admin@otakusolutions.io"
          className="text-primary underline-offset-4 hover:underline"
        >
          admin@otakusolutions.io
        </a>
        . See also our{" "}
        <Link
          href="/terms"
          className="text-primary underline-offset-4 hover:underline"
        >
          Terms of Service
        </Link>
        .
      </p>
    </div>
  );
}
