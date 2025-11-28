import { ExportFormat } from "../types";

/**
 * Copies rich HTML to the clipboard so it can be pasted into Google Docs/Word
 * retaining formatting.
 */
export const copyRichTextToClipboard = async (elementId: string) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  const html = element.innerHTML;
  const text = element.innerText;

  try {
    const blobHtml = new Blob([html], { type: 'text/html' });
    const blobText = new Blob([text], { type: 'text/plain' });
    
    // Create a ClipboardItem with both HTML and plain text
    const data = [new ClipboardItem({ 
      'text/html': blobHtml,
      'text/plain': blobText 
    })];
    
    await navigator.clipboard.write(data);
    return true;
  } catch (err) {
    console.error('Failed to copy rich text: ', err);
    return false;
  }
};

/**
 * Copies plain text to clipboard.
 */
export const copyTextToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy text: ', err);
    return false;
  }
};

/**
 * Handles file downloads for various formats.
 */
export const downloadContent = (content: string, format: ExportFormat, elementId?: string) => {
  let mimeType = 'text/plain';
  let extension = 'txt';
  let finalContent = content;

  switch (format) {
    case ExportFormat.HTML:
      mimeType = 'text/html';
      extension = 'html';
      // Wrap in a basic body for validity
      finalContent = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Export</title></head><body>${content}</body></html>`;
      break;
    
    case ExportFormat.MD:
      mimeType = 'text/markdown';
      extension = 'md';
      break;

    case ExportFormat.DOC:
      // Trick: MIME type for Word + HTML content works for simple docs
      mimeType = 'application/msword';
      extension = 'doc';
      finalContent = `
        <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
        <head><meta charset='utf-8'><title>Export</title></head><body>${content}</body></html>
      `;
      break;

    case ExportFormat.PDF:
      // For PDF, we trigger the browser print dialog targeting the specific area
      // defined in our print CSS in index.html
      if (elementId) {
        // We rely on the @media print CSS rules which hide everything except #print-area
        // We temporarily assign the ID to the target or ensure the target has it
        window.print();
      }
      return; // Return early as we don't trigger a blob download
  }

  const blob = new Blob([finalContent], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `document-export.${extension}`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
