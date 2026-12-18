import { type FC } from "react";
import { PageWrapper } from "../components/atomic/templates/PageWrapper";
import { GuideCard } from "../components/atomic/molecules/GuideCard";
import { GuideSignup } from "../components/atomic/molecules/GuideSignup";
import { ChatWithMeCTA } from "../components/atomic/molecules/ChatWithMeCTA";
import { H1, Spacer } from "../components/elements";
import { SpacerSummary } from "../components/atomic/atoms/SpacerSummary";
import { guides } from "../configs/guides";

// Every guide is a public page at /travel-guides/<slug>, built from
// src/content/guides/*.json. Nothing here is gated: the email form is an
// invitation to get the next one, and the guides themselves are what earns it.
export const TravelGuidesPage: FC = () => {
  return (
    <PageWrapper>
      <Spacer>
        <div className="pl-5 pr-5 flex flex-wrap items-end gap-3">
          <H1 heading="travel guides that scare your mom" />
          <div className="hidden sm:block -translate-y-3">
            <ChatWithMeCTA contentType="travel-guides-chat-cta" />
          </div>
        </div>
      </Spacer>
      <SpacerSummary>
        {
          "From trips I've actually taken: what it cost, what's worth it, and where I'd eat. Free to read, no sign-up."
        }
      </SpacerSummary>
      <div className="pr-5 pb-8 flex justify-end sm:hidden">
        <ChatWithMeCTA contentType="travel-guides-chat-cta" />
      </div>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => (
          <GuideCard key={g.slug} guide={g} />
        ))}
      </div>
      <div className="mx-auto max-w-3xl px-5">
        <GuideSignup />
      </div>
    </PageWrapper>
  );
};
