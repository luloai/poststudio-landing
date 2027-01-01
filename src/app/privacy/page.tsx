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
      <p className="mb-10 text-sm text-ink-500">Last updated: January 1, 2027</p>

      <p className="mb-10 leading-relaxed text-ink-800">
        {site.company} provides {site.name} for Android, iPhone and iPad.
        You can edit photos and videos without an account or ads. The app
        processes your designs locally and does not upload them to us.
        The Android cutout tool uses Google ML Kit, which sends technical
        metrics to Google, not your images.
      </p>

      <Section title="1. What stays on your device">
        <List
          items={[
            "Your projects: the photos and videos you put in them, your texts and every design choice",
            "Templates you save yourself, and fonts you upload",
            "App settings",
          ]}
        />
        <p className="mt-4 leading-relaxed text-ink-800">
          Delete projects in the app or uninstall it to remove its private
          local data, including cached files. On Android you can also clear
          app storage in Settings. Original media, exported files and copies
          shared with others are separate. Depending on your device settings,
          system backups or photo sync may keep copies. Manage these through
          your backup or photo provider.
        </p>
      </Section>

      <Section title="2. Permissions the app asks for">
        <List
          items={[
            <>
              <strong>Android photos and videos</strong>: the in-app gallery
              requests library access so you can browse and select media.
              You can limit access to selected items on supported devices
              or use the system picker without granting full access. Older
              Android versions use storage permissions to read media and,
              on Android 9 and earlier, save exports.
            </>,
            <>
              <strong>iPhone and iPad photos</strong>: to choose photos and
              videos and save your designs to Photos.
            </>,
            <>
              <strong>Camera and microphone (iOS/iPadOS)</strong>: only if you choose to
              take a photo or record a video from inside the app.
            </>,
            <>
              <strong>Local network (iOS/iPadOS)</strong>: used only to try new templates
              from a computer on the same Wi-Fi while they are being made.
            </>,
          ]}
        />
        <p className="mt-4 leading-relaxed text-ink-800">
          You can change any of these in your device settings at any time.
        </p>
      </Section>

      <Section title="3. What goes over the internet">
        <List
          items={[
            <>
              <strong>New templates</strong>: the app downloads the template
              catalogue and template files over HTTPS. The server receives
              your IP address, the resources requested and, if configured,
              a template preview code. It does not receive your projects.
            </>,
            <>
              <strong>Fonts</strong>: Google Fonts receives your IP address
              and browser information when the editor requests fonts.
            </>,
            <>
              <strong>Android cutouts</strong>: Google Play services may
              download a model. Google ML Kit processes images on the device
              and does not send the images or resulting cutouts to Google.
              It sends device and app information, device or installation
              identifiers, feature events, image format and dimensions,
              input and output sizes, timings and error codes over HTTPS
              for diagnostics and usage analytics. Google uses these metrics
              to maintain and improve its APIs and detect abuse. See{" "}
              <TextLink href="https://developers.google.com/ml-kit/android-data-disclosure">ML Kit data disclosures</TextLink>
              {" "}and{" "}
              <TextLink href="https://policies.google.com/privacy">Google’s Privacy Policy</TextLink>
              {" "}for details about processing and retention.
            </>,
            <>
              <strong>Sharing</strong>: when you use Share, the design goes
              only to the app or person you pick.
            </>,
          ]}
        />
        <p className="mt-4 leading-relaxed text-ink-800">
          This website uses Umami to measure page visits. That website
          analytics script is separate from the app.
        </p>
      </Section>

      <Section title="4. Support and privacy requests">
        <p className="leading-relaxed text-ink-800">
          We do not sell personal data. If you email us, we receive your
          address and anything you include so we can respond. To ask about
          retention or request deletion of information we hold, contact us
          below. We cannot access or delete projects stored on your device.
        </p>
      </Section>

      <Section title="5. Children">
        <p className="leading-relaxed text-ink-800">
          If you believe a child has
          sent us personal information, please contact us below.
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
          Sara Ortiz Drada and Yesid López are the data controllers for PostStudio. For privacy questions or deletion requests, email{" "}
          <TextLink href={`mailto:${site.supportEmail}`}>{site.supportEmail}</TextLink>.
        </p>
      </Section>
    </LegalPage>
  );
}
