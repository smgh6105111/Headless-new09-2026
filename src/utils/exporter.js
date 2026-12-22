// src/lib/book-reader/utils/exporter.js
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";
import jsPDF from "jspdf";

/**
 * Generates a professionally formatted .docx file
 */
export const exportToDocx = async (selectedBlocks, chapterTitle) => {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            text: chapterTitle,
            heading: HeadingLevel.HEADING_1,
            spacing: { after: 400 },
          }),
          ...selectedBlocks.map(
            (block) =>
              new Paragraph({
                children: [
                  new TextRun({
                    text: block.text.replace(/<[^>]+>/g, ""), // Strip HTML tags for clean docx
                    size: 24, // 12pt
                  }),
                ],
                spacing: { after: 200 },
              }),
          ),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${chapterTitle.replace(/\s+/g, "_")}.docx`;
  link.click();
  URL.revokeObjectURL(url);
};

/**
 * Generates a clean, native text PDF (No snapshot/canvas clipping issues)
 * @param {Array} selectedBlocks - The array of block objects {id, text}
 * @param {string} chapterTitle - The title of the chapter
 */
export const exportToPdf = async (selectedBlocks, chapterTitle) => {
  try {
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    let yPosition = 20; // Starting Y coordinate in mm
    const pageWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm
    const margin = 20;
    const maxLineWidth = pageWidth - margin * 2;

    // Set Chapter Title
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(18);
    pdf.text(chapterTitle, margin, yPosition);
    yPosition += 15;

    // Iterate through selected blocks and print text cleanly with auto-wrapping
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(11);

    selectedBlocks.forEach((block) => {
      // Clean HTML tags out for the PDF text engine
      const cleanText = block.text.replace(/<[^>]+>/g, "");

      // splitTextToSize automatically wraps sentences to fit the page width!
      const textLines = pdf.splitTextToSize(cleanText, maxLineWidth);

      // Check if we need a new page
      if (yPosition + textLines.length * 6 > pageHeight - margin) {
        pdf.addPage();
        yPosition = margin;
      }

      pdf.text(textLines, margin, yPosition);
      yPosition += textLines.length * 6 + 8; // Line spacing between paragraphs
    });

    pdf.save(`${chapterTitle.replace(/\s+/g, "_")}.pdf`);
  } catch (error) {
    console.error("PDF Export Error:", error);
    alert("Failed to generate PDF.");
  }
};
