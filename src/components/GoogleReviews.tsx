import Script from "next/script";
import { GOOGLE_REVIEWS } from "@/content/reviews";
import { ReviewScroller } from "@/components/ReviewScroller";
import { SITE } from "@/lib/site";

/**
 * Google Business Profile reviews section.
 *
 * Shows the reviews currently on the Crawlguard Google profile. A widget can
 * replace them later through the env vars in .env.example.
 *
 * Don't add AggregateRating schema for your own reviews; Google ignores self-serving review markup.
 */
export function GoogleReviews() {
  const { elfsightId, iframeUrl, profileUrl, writeReviewUrl } = SITE.reviews;
  const reviewButtons = (
    <>
      {profileUrl && (
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg border border-brand-600 px-5 py-2.5 text-center text-sm font-semibold leading-none text-brand-700 transition hover:bg-brand-50 max-md:w-full"
        >
          Read all reviews on Google
        </a>
      )}
      {writeReviewUrl && (
        <a
          href={writeReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-brand-900 px-5 py-2.5 text-center text-sm font-semibold leading-none text-white transition hover:bg-brand-800 max-md:w-full"
        >
          Leave a review
        </a>
      )}
    </>
  );

  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="relative scroll-mt-20 bg-mist">
      <div className="container-x pt-8 pb-6 max-md:pt-3">
        <div className="flex flex-wrap items-end justify-between gap-4 max-md:flex-col max-md:items-center max-md:text-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-signal-dark">
              Google reviews
            </p>
            <h2 id="reviews-heading" className="mt-2 text-2xl font-bold text-brand-900 md:text-3xl">
              What homeowners say about CrawlGuard
            </h2>
          </div>
          <div className="hidden flex-wrap gap-3 md:flex">{reviewButtons}</div>
        </div>

        <div className="mt-8 max-md:mt-5">
          {elfsightId ? (
            <>
              <Script src="https://static.elfsight.com/platform/platform.js" strategy="lazyOnload" />
              <div className={`elfsight-app-${elfsightId}`} data-elfsight-app-lazy />
            </>
          ) : iframeUrl ? (
            <iframe
              src={iframeUrl}
              title="CrawlGuard Google reviews"
              loading="lazy"
              className="h-[28rem] w-full rounded-2xl border-0 bg-white"
            />
          ) : (
            <ReviewScroller>
              {GOOGLE_REVIEWS.map((review) => (
                <li
                  key={review.name}
                  className="rounded-2xl bg-white p-6 text-left shadow-sm max-md:w-[calc(100%-1.75rem)] max-md:shrink-0 max-md:snap-start max-md:text-center"
                >
                  <p className="text-signal" aria-label={`${review.rating} stars`}>
                    {"★".repeat(review.rating)}
                  </p>
                  <blockquote className="mt-3 text-lg leading-relaxed text-brand-800/95">
                    {review.text}
                  </blockquote>
                  <p className="mt-4 text-sm font-semibold text-brand-900">{review.name}</p>
                  <p className="text-sm text-brand-800/70">Google review · {review.when}</p>
                </li>
              ))}
            </ReviewScroller>
          )}
        </div>

        <div className="mt-5 flex flex-col items-stretch gap-3 md:hidden">{reviewButtons}</div>
      </div>
    </section>
  );
}
