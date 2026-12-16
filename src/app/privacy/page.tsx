import type { Metadata } from "next";

import { LegalPage, List, Section, TextLink } from "@/components/legal";
import { getPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = getPageMetadata({
  title: "Privacy Policy",
  description: site.privacyDescription,
  path: "/privacy",
});

// TODO: needs a legal review before launch.
export default function PrivacyPolicy() {
  return (
    <LegalPage>
      <h1 className="mb-3 font-display text-4xl tracking-tight text-ink sm:text-5xl">
        Privacy Policy for {site.name}
      </h1>
      <p className="mb-10 text-sm text-ink-500">Last updated: December 16, 2026</p>

      <p className="mb-10 leading-relaxed text-ink-800">
        <strong>{site.name}</strong> helps you turn your photos into posts,
        stories and carousels. This policy explains what the app stores, what
        it sends over the internet, and what control you have. The short
        version: there is no account, no ads and no analytics, and your
        photos and designs stay on your iPhone.
      </p>

      <Section title="1. What stays on your iPhone">
        <List
          items={[
            "Your projects: the photos and videos you put in them, your texts and every design choice",
            "Templates you save yourself, and fonts you upload",
            "App settings",
          ]}
        />
        <p className="mt-4 leading-relaxed text-ink-800">
          All of this is saved inside the app on your device. {site.company}{" "}
          has no copy of it and cannot see it. Deleting a project, or the app,
          deletes it.
        </p>
      </Section>

      <Section title="2. Permissions the app asks for">
        <List
          items={[
            <>
              <strong>Photos</strong>: to show your library so you can pick
              photos and videos for a design, and to save finished designs to
              Photos.
            </>,
            <>
              <strong>Camera and microphone</strong>: only if you choose to
              take a photo or record a video from inside the app.
            </>,
            <>
              <strong>Local network</strong>: used only to try new templates
              from a computer on the same Wi-Fi while they are being made.
            </>,
          ]}
        />
        <p className="mt-4 leading-relaxed text-ink-800">
          You can change any of these in the iPhone&apos;s Settings app at any
          time.
        </p>
      </Section>

      <Section title="3. What goes over the internet">
        <List
          items={[
            <>
              <strong>New templates</strong>: the app downloads the template
              catalogue from our templates server. The request contains no
              photos, designs or personal details. Like any web server, it
              sees the request&apos;s IP address.
            </>,
            <>
              <strong>Fonts</strong>: fonts are loaded from Google Fonts, which
              sees the request&apos;s IP address. See{" "}
              <TextLink href="https://policies.google.com/privacy">Google&apos;s Privacy Policy</TextLink>.
            </>,
            <>
              <strong>Links you paste</strong>: if you paste a link (for
              example a restaurant&apos;s website) to fill in a place&apos;s name
              and address, the app opens that page to read it.
            </>,
            <>
              <strong>Sharing</strong>: when you use Share, the design goes
              only to the app or person you pick.
            </>,
          ]}
        />
        <p className="mt-4 leading-relaxed text-ink-800">
          Your photos and designs are never uploaded to {site.company}.
        </p>
      </Section>

      <Section title="4. No tracking">
        <List
          items={[
            "No account, sign-up or login",
            "No ads",
            "No analytics, crash reporting or tracking SDKs",
            "No selling or sharing of personal data",
          ]}
        />
      </Section>

      <Section title="5. Children">
        <p className="leading-relaxed text-ink-800">
          {site.name} does not knowingly collect personal information from
          anyone, including children.
        </p>
      </Section>

      <Section title="6. Changes">
        <p className="leading-relaxed text-ink-800">
          If this policy changes, the new version will be posted on this page
          with a new date.
        </p>
      </Section>

      <Section title="7. Contact">
        <p className="leading-relaxed text-ink-800">
          Questions? Email{" "}
          <TextLink href={`mailto:${site.supportEmail}`}>{site.supportEmail}</TextLink>.
        </p>
      </Section>
    </LegalPage>
  );
}
