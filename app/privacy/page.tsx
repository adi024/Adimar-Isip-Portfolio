import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${siteConfig.name} handles information sent through this website and the Google account access used by his own automation workflows.`,
  alternates: { canonical: "/privacy" },
};

const updated = "December 23, 2026";

export default function PrivacyPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-5 py-24 sm:px-8">
      <h1 className="text-4xl font-medium">Privacy policy</h1>
      <p className="mt-3 text-sm text-subtle">Last updated {updated}</p>

      <div className="mt-10 space-y-10 text-lg leading-relaxed text-muted">
        <div>
          <p>
            This website belongs to {siteConfig.name}, an AI automation specialist based in the Philippines. This page explains
            what happens to information you send me here, and how my own automation workflows use my Google account.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-medium text-fg">The contact form</h2>
          <p className="mt-3">
            When you send the contact form, I receive the details you type in: your name, email, company, project type, budget,
            timeline and message. I use them only to reply to you and to follow up on your project.
          </p>
          <p className="mt-3">
            My n8n workflow saves your inquiry to my own Google Sheet and gives it a priority score. An AI model drafts a reply,
            and I review and approve every reply myself before it is sent to you by email. Nothing is sent automatically.
          </p>
          <p className="mt-3">
            If that workflow is offline, your message is emailed to me through Resend, an email delivery service, instead.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-medium text-fg">Visitor statistics</h2>
          <p className="mt-3">
            I use Vercel Web Analytics to see how many people visit this site, which pages they open, the site they came from,
            and their country and type of device. It doesn&apos;t show me who you are.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-medium text-fg">Google account access</h2>
          <p className="mt-3">
            My self-hosted n8n workflows connect to my own Google account (Gmail, Google Sheets and Google Calendar) to read,
            sort and send my own email, log inquiries and manage my calendar. This access is used only by me, for my own
            workflows. Information received from Google APIs is not sold, shared with other people, or used for advertising.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-medium text-fg">Who else handles the data</h2>
          <p className="mt-3">
            Your information passes through the services that run these workflows: Vercel (this website), my n8n server,
            Google (Sheets and Gmail), the AI model provider that drafts replies, Telegram, where I review drafts, and Resend,
            when the backup email is used. I do not sell your information or share it with anyone else.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-medium text-fg">Deleting your information</h2>
          <p className="mt-3">
            To see or delete what you sent me, email{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-fg underline underline-offset-4">
              {siteConfig.email}
            </a>{" "}
            and I will remove it.
          </p>
        </div>
      </div>
    </section>
  );
}
