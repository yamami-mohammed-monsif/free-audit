"use client";

import {
  motion,
  AnimatePresence,
  MotionProvider,
} from "@/utils/MotionProvider";
import { CheckCircle, AlertCircle } from "lucide-react";

interface NotificationProps {
  message: string;
  type: "success" | "error";
  isVisible: boolean;
}

const Notification = ({ message, type, isVisible }: NotificationProps) => {
  const styles = {
    success: {
      background: "#ffffff",
      border: "1.5px solid #cbd6f6",
      text: "#1a2340",
      iconColor: "#4a6fd4",
      shadow: "0 8px 30px rgba(74,111,212,0.18)",
      icon: <CheckCircle className="w-5 h-5 flex-shrink-0" />,
    },
    error: {
      background: "#fff5f5",
      border: "1.5px solid #fca5a5",
      text: "#7f1d1d",
      iconColor: "#ef4444",
      shadow: "0 8px 30px rgba(239,68,68,0.15)",
      icon: <AlertCircle className="w-5 h-5 flex-shrink-0" />,
    },
  };

  const { background, border, text, iconColor, shadow, icon } = styles[type];

  return (
    <MotionProvider>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{
              position: "fixed",
              top: "1.25rem",
              right: "1.25rem",
              background,
              border,
              color: text,
              boxShadow: shadow,
              borderRadius: "12px",
              padding: "14px 18px",
              zIndex: 50,
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "0.9rem",
              maxWidth: "min(90vw, 380px)",
            }}
          >
            <span style={{ color: iconColor }}>{icon}</span>
            <p style={{ margin: 0, lineHeight: 1.4 }}>{message}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionProvider>
  );
};

export default Notification;
