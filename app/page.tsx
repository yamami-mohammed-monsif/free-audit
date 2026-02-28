"use client";

import { useState } from "react";
import Notification from "@/components/UI/Notification";
import LoadingSpinner from "@/components/UI/LoadingSpinner";

interface NotificationState {
  message: string;
  type: "success" | "error";
  isVisible: boolean;
}

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    url: "",
    description: "",
  });
  const [notification, setNotification] = useState<NotificationState | null>(
    null,
  );

  const showNotification = (message: string, type: "success" | "error") => {
    setNotification({ message, type, isVisible: true });
    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      if (
        !formData.name.trim() ||
        !formData.email.trim() ||
        !formData.url.trim() ||
        !formData.description.trim()
      ) {
        showNotification(
          "Please fill in all fields before submitting.",
          "error",
        );
        setIsSubmitting(false);
        return;
      }

      const isValidEmail = (email: string) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!isValidEmail(formData.email)) {
        showNotification("Please enter a valid email address.", "error");
        setIsSubmitting(false);
        return;
      }

      const normalizeUrl = (url: string) =>
        !/^https?:\/\//i.test(url) ? `https://${url}` : url;

      const isValidUrl = (url: string) => {
        try {
          new URL(url);
          return true;
        } catch {
          return false;
        }
      };

      const normalizedUrl = normalizeUrl(formData.url);
      if (!isValidUrl(normalizedUrl)) {
        showNotification("Please enter a valid URL", "error");
        setIsSubmitting(false);
        return;
      }
      setFormData((prev) => ({ ...prev, url: normalizedUrl }));

      const formDataToSubmit = new FormData();
      formDataToSubmit.append("name", formData.name);
      formDataToSubmit.append("email", formData.email);
      formDataToSubmit.append("url", formData.url);
      formDataToSubmit.append("description", formData.description);
      formDataToSubmit.append(
        "access_key",
        process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "",
      );

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataToSubmit,
      });

      const data = await response.json();

      if (data.success) {
        showNotification(
          "Message sent successfully! We'll get back to you soon.",
          "success",
        );
        setFormData({ name: "", email: "", url: "", description: "" });
      } else {
        showNotification(
          data.message || "Failed to send message. Please try again.",
          "error",
        );
      }
    } catch (error) {
      console.error("Form submission error:", error);
      showNotification(
        "An error occurred while submitting the form. Please try again later.",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="w-full min-h-[100vh]"
      style={{
        background:
          "linear-gradient(160deg, #cbd6f6 0%, #cbd6f6 40%, #f5f5f5 100%)",
      }}
    >
      {/* Hero section */}
      <div className="text-center pt-14 pb-2 px-4">
        {/* Eyebrow label */}
        <span
          className="inline-block text-xs font-semibold tracking-widest uppercase mb-4 px-3 py-1 rounded-full"
          style={{
            background: "rgba(74,111,212,0.12)",
            color: "#4a6fd4",
            letterSpacing: "0.13em",
          }}
        >
          Free Consultation
        </span>

        <h1
          className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-5 leading-tight"
          style={{
            fontFamily: "'Lora', serif",
            color: "#1a2340",
          }}
        >
          Get Your Free <span style={{ color: "#4a6fd4" }}>Landing Page</span>{" "}
          Audit
        </h1>

        <p
          className="text-base md:text-lg max-w-md mx-auto leading-relaxed"
          style={{ color: "#4a5568" }}
        >
          I'll review your website/landing page and tell you exactly what's
          stopping visitors from converting and how to fix it.
        </p>
      </div>

      {/* Form card */}
      <div
        className="max-w-2xl mx-auto rounded-2xl mt-10 mb-16 md:mx-auto"
        style={{
          background: "#ffffff",
          border: "1.5px solid #cbd6f6",
          boxShadow:
            "0 4px 6px -1px rgba(203,214,246,0.25), 0 20px 60px -10px rgba(74,111,212,0.10)",
          padding: "clamp(1.5rem, 5vw, 2.75rem)",
        }}
      >
        {/* Card header accent strip */}
        <div
          className="w-12 h-1 rounded-full mb-6"
          style={{ background: "#4a6fd4" }}
        />

        <h2
          className="text-xl font-semibold mb-6"
          style={{ color: "#1a2340", fontFamily: "'Lora', serif" }}
        >
          Tell us about your page
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Name */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="text-sm font-medium"
                style={{ color: "#1a2340" }}
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
                autoComplete="name"
                aria-label="your name"
                aria-required="true"
                style={{
                  background: "#f5f5f5",
                  border: "1.5px solid #cbd6f6",
                  borderRadius: "10px",
                  height: "44px",
                  padding: "0 14px",
                  fontSize: "0.9rem",
                  color: "#1a2340",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                  width: "100%",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#4a6fd4";
                  e.target.style.boxShadow = "0 0 0 3px rgba(74,111,212,0.15)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#cbd6f6";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-sm font-medium"
                style={{ color: "#1a2340" }}
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Your email"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
                aria-label="your email"
                aria-required="true"
                style={{
                  background: "#f5f5f5",
                  border: "1.5px solid #cbd6f6",
                  borderRadius: "10px",
                  height: "44px",
                  padding: "0 14px",
                  fontSize: "0.9rem",
                  color: "#1a2340",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                  width: "100%",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#4a6fd4";
                  e.target.style.boxShadow = "0 0 0 3px rgba(74,111,212,0.15)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#cbd6f6";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>
          </div>

          {/* URL */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="url"
              className="text-sm font-medium"
              style={{ color: "#1a2340" }}
            >
              Website URL
            </label>
            <input
              type="url"
              id="url"
              name="url"
              placeholder="https://yourwebsite.com"
              value={formData.url}
              onChange={handleChange}
              required
              autoComplete="url"
              aria-label="your website url"
              aria-required="true"
              style={{
                background: "#f5f5f5",
                border: "1.5px solid #cbd6f6",
                borderRadius: "10px",
                height: "44px",
                padding: "0 14px",
                fontSize: "0.9rem",
                color: "#1a2340",
                transition: "border-color 0.2s, box-shadow 0.2s",
                outline: "none",
                width: "100%",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#4a6fd4";
                e.target.style.boxShadow = "0 0 0 3px rgba(74,111,212,0.15)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#cbd6f6";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="description"
              className="text-sm font-medium"
              style={{ color: "#1a2340" }}
            >
              Description{" "}
              <span style={{ color: "#8a9cc0", fontWeight: 400 }}>
                (Optional)
              </span>
            </label>
            <textarea
              id="description"
              name="description"
              placeholder="Briefly describe your goals or what you'd like improved."
              value={formData.description}
              onChange={handleChange}
              rows={4}
              aria-label="brief description of your problem or what you want to achieve"
              aria-required="false"
              style={{
                background: "#f5f5f5",
                border: "1.5px solid #cbd6f6",
                borderRadius: "10px",
                padding: "12px 14px",
                fontSize: "0.9rem",
                color: "#1a2340",
                resize: "none",
                transition: "border-color 0.2s, box-shadow 0.2s",
                outline: "none",
                width: "100%",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#4a6fd4";
                e.target.style.boxShadow = "0 0 0 3px rgba(74,111,212,0.15)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#cbd6f6";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                background: isSubmitting
                  ? "#8a9cc0"
                  : "linear-gradient(135deg, #4a6fd4 0%, #3a5bbf 100%)",
                color: "#ffffff",
                borderRadius: "10px",
                width: "100%",
                padding: "13px 24px",
                fontSize: "0.95rem",
                fontWeight: 600,
                letterSpacing: "0.02em",
                cursor: isSubmitting ? "not-allowed" : "pointer",
                border: "none",
                transition: "opacity 0.2s, transform 0.15s, box-shadow 0.2s",
                boxShadow: isSubmitting
                  ? "none"
                  : "0 4px 14px rgba(74,111,212,0.35)",
              }}
              onMouseEnter={(e) => {
                if (!isSubmitting) {
                  (e.target as HTMLButtonElement).style.opacity = "0.92";
                  (e.target as HTMLButtonElement).style.transform =
                    "translateY(-1px)";
                }
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLButtonElement).style.opacity = "1";
                (e.target as HTMLButtonElement).style.transform =
                  "translateY(0)";
              }}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <LoadingSpinner size="md" /> Sending…
                </span>
              ) : (
                "Send Me My Free Audit →"
              )}
            </button>
          </div>
        </form>

        {/* Trust line */}
        <p className="text-xs text-center mt-5" style={{ color: "#8a9cc0" }}>
          No spam. No strings attached. Results delivered within 48 hours.
        </p>
      </div>

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          isVisible={notification.isVisible}
        />
      )}
    </div>
  );
}
