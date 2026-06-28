// src/utils/html2pdfLoader.js
export async function loadHtml2Pdf() {
  if (typeof window.html2pdf !== "undefined") return window.html2pdf;

  const html2pdfModule = await import("html2pdf.js");
  const html2pdf = html2pdfModule.default;
  window.html2pdf = html2pdf; // attach to window
  return html2pdf;
}
