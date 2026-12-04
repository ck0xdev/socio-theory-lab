"use client";

import type { RefObject } from "react";
import { BrandLogo } from "@/components/ui/brand-logo";

type PreloaderProps = {
  preloaderRef: RefObject<HTMLDivElement | null>;
  prePhoneRef: RefObject<HTMLDivElement | null>;
  preEnterRef: RefObject<HTMLButtonElement | null>;
  preCurtainRef: RefObject<HTMLDivElement | null>;
  ready: boolean;
  buzzing: boolean;
  hasNotif: boolean;
  leaving: boolean;
  onEnter: () => void;
};

export function Preloader({
  preloaderRef,
  prePhoneRef,
  preEnterRef,
  preCurtainRef,
  ready,
  buzzing,
  hasNotif,
  leaving,
  onEnter,
}: PreloaderProps) {
  return (
    <>
      <div
        ref={preloaderRef}
        className={`preloader${ready ? " is-ready" : ""}${
          hasNotif ? " has-notif" : ""
        }${leaving ? " is-leaving" : ""}`}
        id="preloader"
      >
        <div
          ref={prePhoneRef}
          className={`pre-phone${buzzing ? " is-buzzing" : ""}`}
          id="prePhone"
        >
          <div className="pre-notch" />
          <div className="pre-screen">
            <BrandLogo
              wrapperClassName="pre-logo"
              fallbackText="S"
              alt="Socio Theory Lab logo"
              size={84}
              priority
            />
            <div className="pre-notif" id="preNotif">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <div className="pre-notif-body">
                <strong>Socio Theory Lab</strong>
                <span>Make your brand Visible to Everyone</span>
              </div>
              <em>now</em>
            </div>
            <button
              ref={preEnterRef}
              className="pre-enter"
              id="preEnter"
              type="button"
              disabled={!hasNotif}
              onClick={onEnter}
            >
              Let&apos;s Start
            </button>
          </div>
        </div>
      </div>
      <div
        ref={preCurtainRef}
        className={`pre-curtain${leaving ? " go" : ""}`}
        id="preCurtain"
        aria-hidden="true"
      >
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
    </>
  );
}
