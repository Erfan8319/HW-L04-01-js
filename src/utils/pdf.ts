import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import type { Category, Transaction } from "../types";
import { toman, faDate, todayISO } from "./format";

// jsPDF's built-in fonts only cover Latin glyphs — they can't join Arabic-
// script letters or lay out right-to-left text, which is why Persian text
// drawn directly (via doc.text()/autoTable()) comes out as disconnected,
// unreadable characters. To get correct Persian output we instead render
// a real HTML table (same Vazirmatn font + the browser's own text
// shaping/RTL engine), rasterize it with html2canvas, and place that
// image into the PDF page by page.
export async function exportTransactionsPDF(transactions: Transaction[], categories: Category[]): Promise<void> {
  const container = buildExportTable(transactions, categories);
  document.body.appendChild(container);

  try {
    // Make sure the Vazirmatn font is actually loaded before we rasterize,
    // otherwise the first export can capture a fallback font.
    if (typeof document !== "undefined" && "fonts" in document) {
      await document.fonts.ready;
    }

    const canvas = await html2canvas(container, {
      scale: 2,
      backgroundColor: "#ffffff",
      useCORS: true,
    });

    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 10;
    const usableWidth = pageWidth - margin * 2;
    const usableHeight = pageHeight - margin * 2;

    const pxPerMM = canvas.width / usableWidth;
    const pageHeightPx = usableHeight * pxPerMM;

    let renderedPx = 0;
    let pageIndex = 0;

    while (renderedPx < canvas.height) {
      const sliceHeightPx = Math.min(pageHeightPx, canvas.height - renderedPx);

      const pageCanvas = document.createElement("canvas");
      pageCanvas.width = canvas.width;
      pageCanvas.height = sliceHeightPx;
      const ctx = pageCanvas.getContext("2d");
      if (!ctx) break;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
      ctx.drawImage(canvas, 0, renderedPx, canvas.width, sliceHeightPx, 0, 0, canvas.width, sliceHeightPx);

      const imgData = pageCanvas.toDataURL("image/png");
      const sliceHeightMM = sliceHeightPx / pxPerMM;

      if (pageIndex > 0) doc.addPage();
      doc.addImage(imgData, "PNG", margin, margin, usableWidth, sliceHeightMM);

      renderedPx += sliceHeightPx;
      pageIndex++;
    }

    doc.save(`transactions-${todayISO()}.pdf`);
  } finally {
    document.body.removeChild(container);
  }
}

function buildExportTable(transactions: Transaction[], categories: Category[]): HTMLDivElement {
  const wrapper = document.createElement("div");
  wrapper.setAttribute("dir", "rtl");
  wrapper.style.position = "fixed";
  wrapper.style.top = "-10000px";
  wrapper.style.left = "-10000px";
  wrapper.style.width = "800px";
  wrapper.style.background = "#ffffff";
  wrapper.style.padding = "24px";
  wrapper.style.fontFamily = "Vazirmatn, sans-serif";
  wrapper.style.color = "#111827";

  const title = document.createElement("div");
  title.textContent = "گزارش تراکنش‌ها";
  title.style.fontSize = "20px";
  title.style.fontWeight = "800";
  title.style.marginBottom = "4px";
  wrapper.appendChild(title);

  const subtitle = document.createElement("div");
  subtitle.textContent = `تاریخ گزارش: ${faDate(todayISO())} — تعداد تراکنش‌ها: ${transactions.length.toLocaleString("fa-IR")}`;
  subtitle.style.fontSize = "12px";
  subtitle.style.color = "#6b7280";
  subtitle.style.marginBottom = "16px";
  wrapper.appendChild(subtitle);

  const table = document.createElement("table");
  table.style.width = "100%";
  table.style.borderCollapse = "collapse";
  table.style.fontSize = "13px";

  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  ["عنوان", "نوع", "مبلغ", "تاریخ", "دسته‌بندی"].forEach((h) => {
    const th = document.createElement("th");
    th.textContent = h;
    th.style.textAlign = "right";
    th.style.padding = "8px 10px";
    th.style.background = "#7C5CFC";
    th.style.color = "#ffffff";
    th.style.fontWeight = "700";
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  transactions.forEach((t, i) => {
    const cat = categories.find((c) => c.id === t.category);
    const tr = document.createElement("tr");
    tr.style.background = i % 2 === 0 ? "#f9fafb" : "#ffffff";

    const cells = [
      t.title,
      t.type === "income" ? "درآمد" : "هزینه",
      toman(t.amount),
      faDate(t.date),
      cat?.name || t.category,
    ];
    cells.forEach((val, ci) => {
      const td = document.createElement("td");
      td.textContent = val;
      td.style.padding = "7px 10px";
      td.style.borderBottom = "1px solid #e5e7eb";
      if (ci === 1) {
        td.style.fontWeight = "700";
        td.style.color = t.type === "income" ? "#05CD99" : "#FF6B6B";
      }
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  wrapper.appendChild(table);

  return wrapper;
}
