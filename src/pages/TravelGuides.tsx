import { type FC } from "react";
import { PageWrapper } from "../components/atomic/templates/PageWrapper";
import { GuideCard } from "../components/atomic/molecules/GuideCard";
import { GuideSignupInline } from "../components/atomic/molecules/GuideSignupInline";
import { ChatWithMeCTA } from "../components/atomic/molecules/ChatWithMeCTA";
import { H1, Spacer } from "../components/elements";
import { guides } from "../configs/guides";

// Every guide is a public page at /travel-guides/<slug>, built from
// src/content/guides/*.json. Nothing here is gated: the email form is an
// invitation to get the next one, and the guides themselves are what earns it.
export const TravelGuidesPage: FC = () => {
  return (
    <PageWrapper>
      {/* Two columns from lg up: title, intro and chat on the left, the
          email signup on the right. Stacked on smaller screens. */}
      <Spacer>
        <div className="px-5 pb-8 lg:flex lg:items-center lg:gap-10">
          <div className="min-w-0 lg:flex-1">
            <H1 heading="travel guides that scare your mom" />
            <p className="mt-4 pl-1 font-SFR text-2xl">
              {
                "From trips I've actually taken: what it cost, what's worth it, and where I'd eat. Free to read, no sign-up."
              }
            </p>
            <div className="mt-4 flex justify-end lg:justify-start">
              <ChatWithMeCTA
                contentType="travel-guides-chat-cta"
                comment="traveling soon? ask away 👉"
              />
            </div>
          </div>
          <GuideSignupInline className="mx-auto mt-8 max-w-md lg:mx-0 lg:mt-0 lg:w-[26rem] lg:max-w-none lg:shrink-0" />
        </div>
      </Spacer>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => (
          <GuideCard key={g.slug} guide={g} />
        ))}
      </div>
    </PageWrapper>
  );
};
