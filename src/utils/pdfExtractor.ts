/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Extracts all text content page-by-page from an uploaded PDF file in the browser.
 * Cleans duplicate whitespaces and normalizes the text layout.
 * Runs completely client-side.
 */
export async function extractTextFromPdf(file: File): Promise<string> {
  // Guard to ensure PDF.js never executes or imports during SSR/prerender
  if (typeof window === "undefined") {
    throw new Error("PDF text extraction is only supported on the client-side.");
  }

  try {
    // Dynamically load pdfjs-dist only inside the client-side browser context
    const pdfjs = await import("pdfjs-dist");
    
    // Set version-matched worker CDN path for client-side processing
    const pdfjsVersion = pdfjs.version || '3.11.174';
    pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsVersion}/pdf.worker.min.js`;

    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjs.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    
    let extractedText = '';
    
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      
      const pageText = textContent.items
        .map((item: any) => {
          if (item && typeof item.str === 'string') {
            return item.str;
          }
          return '';
        })
        .join(' ');
        
      extractedText += pageText + ' \n';
    }
    
    // Clean and normalize text: replace all whitespace variants with a single space
    const cleanedText = extractedText
      .replace(/\s+/g, ' ')
      .trim();
      
    if (!cleanedText) {
      throw new Error("This PDF seems to be scanned or contains no readable text layers.");
    }
    
    return cleanedText;
  } catch (error: unknown) {
    console.error("PDF Extraction Error:", error);
    const msg = error instanceof Error ? error.message : "Failed to extract text from PDF. The file may be corrupt or secured.";
    throw new Error(msg);
  }
}
