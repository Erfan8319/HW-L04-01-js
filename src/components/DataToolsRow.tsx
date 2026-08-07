import React, { useRef, useState } from "react";
import { Download, Upload, FileText } from "lucide-react";
import GlassCard from "./GlassCard";
import { useExpense } from "../context/ExpenseContext";
import { transactionsToCSV, downloadTextFile, parseTransactionsCSV } from "../utils/csv";
import { exportTransactionsPDF } from "../utils/pdf";

export default function DataToolsRow() {
  const { state, dispatch } = useExpense();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string>("");
  const [isExportingPDF, setIsExportingPDF] = useState(false);

  const handleExportCSV = () => {
    const csv = transactionsToCSV(state.transactions);
    downloadTextFile(`transactions-${new Date().toISOString().slice(0, 10)}.csv`, csv, "text/csv;charset=utf-8;");
  };

  const handleExportPDF = async () => {
    setIsExportingPDF(true);
    setMessage("در حال ساخت PDF...");
    try {
      await exportTransactionsPDF(state.transactions, state.categories);
      setMessage("فایل PDF دانلود شد.");
    } catch {
      setMessage("ساخت PDF با خطا مواجه شد. دوباره تلاش کنید.");
    } finally {
      setIsExportingPDF(false);
    }
  };

  const handleImportClick = () => fileInputRef.current?.click();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const { rows, errors } = parseTransactionsCSV(text, state.categories);

    if (rows.length > 0) {
      dispatch({
        type: "IMPORT_TRANSACTIONS",
        payload: rows.map((r, i) => ({ ...r, id: `imp${Date.now()}-${i}` })),
      });
    }

    setMessage(
      errors.length > 0
        ? `${rows.length.toLocaleString("fa-IR")} تراکنش وارد شد، ${errors.length.toLocaleString("fa-IR")} ردیف نامعتبر بود.`
        : `${rows.length.toLocaleString("fa-IR")} تراکنش با موفقیت وارد شد.`
    );
    e.target.value = "";
  };

  return (
    <GlassCard className="p-5">
      <div className="text-[15px] font-extrabold text-ink mb-3.5">ورودی و خروجی داده‌ها</div>
      <div className="flex flex-wrap gap-2.5">
        <button
          onClick={handleExportCSV}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/10 text-xs font-bold text-ink hover:border-primary/50 transition-colors"
        >
          <Download size={14} /> خروجی CSV
        </button>
        <button
          onClick={handleExportPDF}
          disabled={isExportingPDF}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/10 text-xs font-bold text-ink hover:border-primary/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FileText size={14} /> {isExportingPDF ? "در حال ساخت..." : "خروجی PDF"}
        </button>
        <button
          onClick={handleImportClick}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/10 text-xs font-bold text-ink hover:border-primary/50 transition-colors"
        >
          <Upload size={14} /> ورودی CSV
        </button>
        <input ref={fileInputRef} type="file" accept=".csv,text/csv" onChange={handleFileChange} hidden />
      </div>
      {message && <div className="text-xs text-muted mt-3">{message}</div>}
    </GlassCard>
  );
}
