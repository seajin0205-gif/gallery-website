"use client";

import { useEffect } from "react";
import { toast, Toaster } from "sonner";
import "sonner/dist/styles.css";

const INQUIRY_SENT = "Thank you! Your inquiry has been sent to our team.";
const INQUIRY_SENT_EVENT = "aura:inquiry-sent";

export function notifyInquirySent() {
  window.dispatchEvent(new Event(INQUIRY_SENT_EVENT));
}

export function InquiryToaster() {
  useEffect(() => {
    const onSent = () => toast(INQUIRY_SENT);
    window.addEventListener(INQUIRY_SENT_EVENT, onSent);
    return () => window.removeEventListener(INQUIRY_SENT_EVENT, onSent);
  }, []);

  return (
    <>
      <style>{`
        [data-sonner-toast].aura-inquiry-toast {
          height: auto !important;
          align-items: flex-start;
        }
        [data-sonner-toast].aura-inquiry-toast [data-content],
        [data-sonner-toast].aura-inquiry-toast [data-title] {
          width: 100%;
        }
      `}</style>
      <Toaster
        position="bottom-center"
        offset={{ bottom: 28 }}
        mobileOffset={{ bottom: 24, left: 16, right: 16 }}
        duration={5600}
        toastOptions={{
          className: "aura-inquiry-toast",
          style: {
            background: "#ffffff",
            color: "#1c1b19",
            border: "1px solid rgba(28, 27, 25, 0.14)",
            borderRadius: 0,
            boxShadow: "0 16px 40px -20px rgba(28, 27, 25, 0.38)",
            fontFamily: "inherit",
            fontSize: "14px",
            lineHeight: "1.5",
          },
        }}
      />
    </>
  );
}
