/**
 * Triggers the browser's native print dialog configured specifically
 * for clean, margin-free A4 resume exports.
 */
export const exportToPDF = () => {
  try {
    // Optional: You can perform any pre-print formatting or analytics here
    window.print();
  } catch (error) {
    console.error("Failed to export PDF:", error);
    alert("Kuch ghalti ho gayi. Barah-e-karam dobara koshish karein.");
  }
};