import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import dynamic from "next/dynamic";
const html2pdf = dynamic(() => import("html2pdf.js"), { ssr: false });

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const generatePDFFromHTML = async () => {
  if (typeof window === "undefined") {
    // Ensure this only runs on the client-side (avoid SSR issues)
    return;
  }

  try {
    // Fetch the HTML template
    const response = await fetch("/cv-template.html");
    const htmlContent = await response.text();

    // Create a temporary element to hold the HTML content
    const element = document.createElement("div");
    element.innerHTML = htmlContent;

    // Configure PDF options
    const opt = {
      margin: 0.5,
      filename: "Karen-Davtyan-CV.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        letterRendering: true
      },
      jsPDF: {
        unit: "in",
        format: "a4",
        orientation: "portrait"
      }
    };

    // Wait until the html2pdf module is loaded on the client-side
    if (html2pdf) {
      await html2pdf().set(opt).from(element).save();
    }
  } catch (error) {
    console.error("Error generating PDF:", error);
    // Fallback: open HTML in a new tab for manual printing
    window.open("/cv-template.html", "_blank");
  }
};
