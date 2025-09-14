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
    null
  );

  const showNotification = (message: string, type: "success" | "error") => {
    setNotification({ message, type, isVisible: true });
    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return; // Prevent multiple submissions
    setIsSubmitting(true);

    try {
      // Basic validation
      if (
        !formData.name.trim() ||
        !formData.email.trim() ||
        !formData.url.trim() ||
        !formData.description.trim()
      ) {
        showNotification(
          "Please fill in all fields before submitting.",
          "error"
        );
        setIsSubmitting(false);
        return;
      }

      // Email validation
      const isValidEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      };
      if (!isValidEmail(formData.email)) {
        showNotification("Please enter a valid email address.", "error");
        setIsSubmitting(false);
        return;
      }

      // URL validation
      const normalizeUrl = (url: string) => {
        // If no scheme is provided, prepend https://
        if (!/^https?:\/\//i.test(url)) {
          return `https://${url}`;
        }
        return url;
      };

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
      setFormData((prev) => ({ ...prev, url: normalizedUrl })); // store the normalized version

      // Create FormData object
      const formDataToSubmit = new FormData();
      formDataToSubmit.append("name", formData.name);
      formDataToSubmit.append("email", formData.email);
      formDataToSubmit.append("url", formData.url);
      formDataToSubmit.append("description", formData.description);
      formDataToSubmit.append(
        "access_key",
        process.env.NEXT_PUBLIC_WEB3FORMS_KEY || ""
      );

      // Send form data to web3forms
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataToSubmit,
      });

      const data = await response.json();

      if (data.success) {
        showNotification(
          "Message sent successfully! We'll get back to you soon.",
          "success"
        );
        // Reset form
        setFormData({ name: "", email: "", url: "", description: "" });
      } else {
        showNotification(
          data.message || "Failed to send message. Please try again.",
          "error"
        );
      }
    } catch (error) {
      console.error("Form submission error:", error);
      showNotification(
        "An error occurred while submitting the form. Please try again later.",
        "error"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full h-[100vh] bg-bg">
      <div className="text-center pt-10 px-4">
        <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">
          Get Your Free Landing Page Audit
        </h1>
        <p className="text-gray-300 md:text-lg max-w-lg mx-auto">
          I’ll review your landing page and tell you exactly what’s stopping
          visitors from converting and how to fix it.
        </p>
      </div>
      <div className="bg-form-bg text-white max-w-4xl mx-auto rounded-lg p-10 mt-10">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-3">
              <label htmlFor="name" className="text-sm">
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
                className="bg-bg/30 block h-10 w-full px-3 py-2 text-sm rounded-md focus:ring-1 focus:ring-offset-1 focus:ring-primary transition"
              />
            </div>
            <div className="flex flex-col gap-3">
              <label htmlFor="email" className="text-sm">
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
                className="bg-bg/30 block h-10 w-full px-3 py-2 text-sm rounded-md focus:ring-1 focus:ring-offset-1 focus:ring-primary transition"
              />
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <label htmlFor="url" className="text-sm">
              URL
            </label>
            <input
              type="url"
              id="url"
              name="url"
              placeholder="Your website URL"
              value={formData.url}
              onChange={handleChange}
              required
              autoComplete="url"
              aria-label="your website url"
              aria-required="true"
              className="bg-bg/30 block h-10 w-full px-3 py-2 text-sm rounded-md focus:ring-1 focus:ring-offset-1 focus:ring-primary transition"
            />
          </div>
          <div className="flex flex-col gap-3">
            <label htmlFor="description">Description (Optional)</label>
            <textarea
              id="description"
              name="description"
              placeholder="Write a brief description of your problem or what you want to achieve."
              value={formData.description}
              onChange={handleChange}
              rows={4}
              aria-label="brief description of your problem or what you want to achieve"
              aria-required="false"
              className="bg-bg/30 block w-full px-3 py-2 text-sm rounded-md resize-none focus:ring-1 focus:ring-offset-1 focus:ring-primary transition"
            ></textarea>
          </div>
          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-button text-white px-6 py-3 rounded-md w-full cursor-pointer hover:bg-button/70 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <LoadingSpinner size="md" /> Sending...
                </span>
              ) : (
                "Send Me My Free Audit"
              )}
            </button>
          </div>
        </form>
        {notification && (
          <Notification
            message={notification.message}
            type={notification.type}
            isVisible={notification.isVisible}
          />
        )}
      </div>
    </div>
  );
}
