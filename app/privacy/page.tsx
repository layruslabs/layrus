import type { Metadata } from "next";
import { PageHeader, Prose } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What this website stores, what it does not, and how to ask us to delete anything we hold.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy" />

      <Prose>
        <p>
          This page describes what this website actually does with your data,
          rather than a template covering everything a website could do. It
          has not yet been reviewed by a lawyer, and it should be before you
          rely on it.
        </p>

        <h2>What this site stores</h2>
        <p>
          For ordinary visitors, one thing: whether you have chosen the light or
          the dark theme. That preference is kept in your own browser&rsquo;s
          local storage and is never sent to us. Clearing your browser data
          removes it. The private brand studio adds one session cookie after
          sign-in, described below.
        </p>

        <h2>The brand studio</h2>
        <p>
          The private brand asset library at <code>/studio</code> is for Layrus
          Labs use. After a correct password, it sets one HttpOnly session
          cookie that keeps the studio open for two hours. The cookie contains
          no personal data and is not used for analytics or advertising. It is
          cleared when you sign out, or when the studio password changes.
        </p>

        <h2>What this site does not do</h2>
        <ul>
          <li>It sets no advertising or analytics cookies.</li>
          <li>It runs no analytics and no advertising or tracking scripts.</li>
          <li>It loads nothing from third-party advertising networks.</li>
          <li>It does not build a profile of you or your visit.</li>
        </ul>

        <h2>The assistant on this site</h2>
        <p>
          The chat assistant is called Lyra. It is AI, not a person, and it
          says so if you ask. What you type into it is sent to DeepSeek, which
          provides the model that writes the reply, under their API terms.
        </p>
        <p>
          Before your first message, the assistant asks whether to save the
          conversation. If you choose a one-off chat, it is stored against a
          random id with nothing linking it to you. If you choose to save it,
          you give a name and email address, which we keep with the
          conversation so a person can pick it up and so it can be resumed in
          the same browser. That browser also keeps a random id in local
          storage; clearing your site data removes it and the chat simply stops
          being resumable. Ask us to delete what we hold and we will.
        </p>
        <p>
          Please do not type anything into it that you would not put in an
          email. If you want a conversation that is not stored, write to us
          instead.
        </p>

        <h2>When you contact us</h2>
        <p>
          Whatever you send us — by the enquiry form or by email — is used to
          reply to you and to do the work you asked about. We do not sell it
          and we do not pass it to anyone else for marketing.
        </p>

        <h2>Hosting</h2>
        <p>
          Like any website, ours is served by a hosting provider that may keep
          standard access logs — IP address, time, page requested — for
          security and to keep the site running. Those logs are not used to
          identify visitors.
        </p>

        <h2>Your requests</h2>
        <p>
          You can ask us what we hold about you, ask us to correct it, or ask
          us to delete it. Write to{" "}
          <a href="mailto:hello@layrus.com">hello@layrus.com</a> and we will
          respond.
        </p>

        <h2>Changes</h2>
        <p>
          If this policy changes, the date on this page changes with it. It was
          last reviewed when the page was published.
        </p>
      </Prose>
    </>
  );
}
