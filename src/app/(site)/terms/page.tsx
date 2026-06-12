import type { Metadata } from "next";
import Link from "next/link";

import { siteConfig } from "@/lib/site";

// NOTE: This is a general-purpose terms-of-service template tailored to the
// myRP.build marketing website. It is not legal advice — have counsel review
// before relying on it.

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms for using the myRP.build website. These cover the website only; the desktop app has its own separate terms and EULA.",
  robots: { index: true },
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="mb-2 text-3xl font-bold tracking-tight">Terms of Service</h1>
      <p className="text-sm text-muted-foreground">Last updated: June 8, 2026</p>

      <p className="mt-8 leading-7 text-muted-foreground mb-4">
        These terms cover your use of the <strong>{siteConfig.name}</strong>{" "}
        website (the &ldquo;Site&rdquo;), operated by Otaku Solutions in
        California, USA. They&rsquo;re written to be readable, not to trip you up.
      </p>
      <p className="leading-7 text-muted-foreground mb-4">
        Important: these terms are about the <strong>website</strong> only. The{" "}
        {siteConfig.name} desktop app — including accounts, subscriptions, and
        resource generation — is governed by its own separate terms and end-user
        license agreement (EULA) presented inside the app.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold">Acceptance</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        By using the Site, you agree to these terms. If you don&rsquo;t agree,
        please don&rsquo;t use the Site.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold">What this site is</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        The Site is an informational marketing front door for {siteConfig.name}.
        It describes the product, links to the download, and lets you subscribe to
        updates. It does not host your account or process payments — that all
        lives in the desktop app under the app&rsquo;s own terms.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold">License to use the site</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        We grant you a personal, non-exclusive, non-transferable, revocable
        license to access and use the Site for your own informational purposes.
        You agree not to misuse the Site — for example, by trying to disrupt it,
        scrape it abusively, reverse-engineer it, or use it to break the law.
        The Site&rsquo;s content, branding, and design remain the property of
        Otaku Solutions.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold">The software download</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        The {siteConfig.name} application available for download is provided{" "}
        <strong>&ldquo;as is&rdquo;</strong> and{" "}
        <strong>&ldquo;as available&rdquo;</strong>, and its use is governed by the
        app&rsquo;s own terms and EULA. Linking to a download from the Site is not
        a warranty about the software.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold">No warranty</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        The Site is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
        without warranties of any kind, whether express or implied, including
        implied warranties of merchantability, fitness for a particular purpose,
        and non-infringement. We don&rsquo;t guarantee the Site will be
        uninterrupted, error-free, or that any information on it is complete or
        current.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold">Limitation of liability</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        To the maximum extent permitted by law, Otaku Solutions will not be liable
        for any indirect, incidental, special, consequential, or punitive
        damages, or any loss of data, profits, or goodwill, arising from your use
        of (or inability to use) the Site. Some jurisdictions don&rsquo;t allow
        certain limitations, so some of these may not apply to you.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold">Third-party links</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        The Site links to third-party services — such as GitHub, Discord,
        YouTube, and X. We don&rsquo;t control those sites and aren&rsquo;t
        responsible for their content, policies, or practices. Visiting them is at
        your own risk and subject to their own terms.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold">Governing law</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        These terms are governed by the laws of the State of California, USA,
        without regard to its conflict-of-laws rules. Any disputes relating to the
        Site will be subject to the jurisdiction of the courts located in
        California.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold">Changes to these terms</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        We may update these terms from time to time. When we do, we&rsquo;ll
        revise the &ldquo;Last updated&rdquo; date above. Continuing to use the
        Site after changes means you accept the updated terms.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold">Contact</h2>
      <p className="leading-7 text-muted-foreground mb-4">
        Questions about these terms? Email{" "}
        <a
          href="mailto:admin@otakusolutions.io"
          className="text-primary underline-offset-4 hover:underline"
        >
          admin@otakusolutions.io
        </a>
        . See also our{" "}
        <Link
          href="/privacy"
          className="text-primary underline-offset-4 hover:underline"
        >
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}
