/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Extracts all text content page-by-page from an uploaded PDF file.
 *
 * Notes:
 * - pdfjs-dist must be loaded client-side only.
 * - Keep this file free of top-level imports of pdfjs-dist.
 */

export async function extractTextFromPdf(file: File): Promise<string> {
  // Prevent execution during SSR/build
  if (typeof window === "undefined") {
    throw new Error("PDF processing is only available in the browser.");
  }

  // pdfjs-dist dynamic import: use the legacy entry for Next/Turbopack compatibility
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf");

  // Configure worker (Vercel-safe: uses public CDN worker)
  const pdfjsVersion = (pdfjs as any).version || "3.11.174";
  (pdfjs as any).GlobalWorkerOptions.workerSrc =
    `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsVersion}/pdf.worker.min.js`;

  try {
    const arrayBuffer = await file.arrayBuffer();

    const loadingTask = (pdfjs as any).getDocument({
      data: arrayBuffer,
    });

    const pdf = await loadingTask.promise;

    let extractedText = "";

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);

      const textContent = await page.getTextContent();

      const pageText = (textContent.items as any[])
        .map((item) => {
          if (item && typeof item.str === "string") return item.str;
          return "";
        })
        .join(" ");

      extractedText += pageText + " ";
    }

    const cleanedText = extractedText.replace(/\s+/g, " ").trim();

    if (!cleanedText) {
      throw new Error(
        "This PDF seems to be scanned or contains no readable text layers."
      );
    }

    return cleanedText;
  } catch (error: unknown) {
    console.error("PDF Extraction Error:", error);

    const message =
      error instanceof Error
        ? error.message
        : "Failed to extract text from PDF. The file may be corrupt, scanned, or password protected.";

    throw new Error(message);
  }
}

