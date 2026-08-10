import { Toaster } from "react-hot-toast";
import { TOAST_DURATION_MS } from "@/constants";

export function ToasterProvider() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        duration: TOAST_DURATION_MS,
        style: {
          background: "#21262D",
          color: "#F0F6FC",
          border: "1px solid #30363D",
          fontSize: "13px",
          borderRadius: "8px",
        },
        success: {
          iconTheme: { primary: "#238636", secondary: "#F0F6FC" },
        },
        error: {
          iconTheme: { primary: "#DA3633", secondary: "#F0F6FC" },
        },
      }}
    />
  );
}
