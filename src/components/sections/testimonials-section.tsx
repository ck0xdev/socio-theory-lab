"use client";

import type { RefObject } from "react";
import { REVIEWS, type ReviewItem } from "@/data/site-content";

type TestimonialsSectionProps = {
  quotesSliderRef: RefObject<HTMLDivElement | null>;
  reviewDialogRef: RefObject<HTMLDialogElement | null>;
  activeReviewDot: number;
  activeReview: ReviewItem;
  onOpenReview: (review: ReviewItem) => void;
  onSelectDot: (idx: number) => void;
};

export function TestimonialsSection({
  quotesSliderRef,
  reviewDialogRef,
  activeReviewDot,
  activeReview,
  onOpenReview,
  onSelectDot,
}: TestimonialsSectionProps) {
  return (
    <>
      <section id="testimonials" className="grain">
        <div className="wrap">
          <div className="section-head">
            <h2>Trusted by growing brands</h2>
            <p className="subtle">
              Client perspectives across finance, healthcare, hospitality, fashion, and
              sports.
            </p>
            <div className="rule" data-rule="" />
          </div>
          <div
            ref={quotesSliderRef}
            className="quotes-slider"
            id="quotesSlider"
            aria-label="Client reviews"
            data-reveal=""
          >
            {REVIEWS.map((review) => (
              <button
                key={review.author}
                className="quote-item"
                type="button"
                onClick={() => onOpenReview(review)}
              >
                <div className="quote-top">
                  <span className="quote-chip" aria-hidden="true">
                    {review.chip}
                  </span>
                  <h3>{review.author}</h3>
                </div>
                <span className="quote-mark" aria-hidden="true">
                  “
                </span>
                <p className="quote">{review.excerpt}</p>
                <span className="quote-more">Read full review →</span>
              </button>
            ))}
            {REVIEWS.map((review) => (
              <button
                key={`dup-${review.author}`}
                className="quote-item"
                type="button"
                aria-hidden="true"
                tabIndex={-1}
                onClick={() => onOpenReview(review)}
              >
                <div className="quote-top">
                  <span className="quote-chip" aria-hidden="true">
                    {review.chip}
                  </span>
                  <h3>{review.author}</h3>
                </div>
                <span className="quote-mark" aria-hidden="true">
                  “
                </span>
                <p className="quote">{review.excerpt}</p>
                <span className="quote-more">Read full review →</span>
              </button>
            ))}
          </div>
          <div
            className="slider-dots"
            id="reviewDots"
            role="tablist"
            aria-label="Review slides"
          >
            {REVIEWS.map((review, idx) => (
              <button
                key={review.author}
                type="button"
                className="slider-dot"
                role="tab"
                aria-label={`Show review ${idx + 1}`}
                aria-selected={activeReviewDot === idx}
                onClick={() => onSelectDot(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      <dialog
        ref={reviewDialogRef}
        className="review-dialog"
        id="reviewDialog"
        aria-labelledby="reviewDialogAuthor"
        onClick={(e) => {
          if (e.target === reviewDialogRef.current) {
            reviewDialogRef.current.close();
          }
        }}
      >
        <div className="quote-top">
          <span className="quote-chip" id="reviewDialogChip" aria-hidden="true">
            {activeReview.chip}
          </span>
          <h3 id="reviewDialogAuthor">{activeReview.author}</h3>
        </div>
        <span className="quote-mark" aria-hidden="true">
          “
        </span>
        <p className="review-dialog-quote" id="reviewDialogText">
          {activeReview.fullQuote}
        </p>
        <form method="dialog">
          <button className="review-close" type="submit">
            Close
          </button>
        </form>
      </dialog>
    </>
  );
}
