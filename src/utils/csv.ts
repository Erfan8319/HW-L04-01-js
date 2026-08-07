import type { Category, Transaction, TransactionType } from "../types";

const HEADERS = ["title", "amount", "type", "date", "category"] as const;

function escapeCsvCell(value: string): string {
  if (/[",\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

// Exports using the category *id* (stable, unambiguous on re-import)
// rather than its display name.
export function transactionsToCSV(transactions: Transaction[]): string {
  const rows = transactions.map((t) =>
    [t.title, String(t.amount), t.type, t.date, t.category].map(escapeCsvCell).join(",")
  );
  return [HEADERS.join(","), ...rows].join("\n");
}

export function downloadTextFile(filename: string, content: string, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// Minimal CSV line parser: handles quoted fields with escaped quotes and
// embedded commas, which covers everything transactionsToCSV can produce
// as well as typical spreadsheet-exported CSVs.
function parseCsvLine(line: string): string[] {
  const cells: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        current += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      cells.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  cells.push(current);
  return cells;
}

export interface ParsedTransactionRow {
  title: string;
  amount: number;
  type: TransactionType;
  date: string;
  category: string;
}

export interface ImportResult {
  rows: ParsedTransactionRow[];
  errors: string[];
}

// Parses CSV text (title,amount,type,date,category) into transaction-like
// rows. Category values are matched against known category ids first,
// then against display names, falling back to "other".
export function parseTransactionsCSV(text: string, categories: Category[]): ImportResult {
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return { rows: [], errors: ["فایل خالی است."] };

  const header = parseCsvLine(lines[0]).map((h) => h.trim().toLowerCase());
  const idx = {
    title: header.indexOf("title"),
    amount: header.indexOf("amount"),
    type: header.indexOf("type"),
    date: header.indexOf("date"),
    category: header.indexOf("category"),
  };
  const hasHeader = idx.title !== -1 && idx.amount !== -1 && idx.type !== -1;
  const dataLines = hasHeader ? lines.slice(1) : lines;
  const columns = hasHeader ? idx : { title: 0, amount: 1, type: 2, date: 3, category: 4 };

  const rows: ParsedTransactionRow[] = [];
  const errors: string[] = [];

  dataLines.forEach((line, i) => {
    const cells = parseCsvLine(line);
    const title = (cells[columns.title] || "").trim();
    const amount = Number(cells[columns.amount]);
    const rawType = (cells[columns.type] || "").trim().toLowerCase();
    const date = (cells[columns.date] || "").trim() || new Date().toISOString().slice(0, 10);
    const rawCategory = (cells[columns.category] || "").trim();

    if (!title || !Number.isFinite(amount) || amount <= 0) {
      errors.push(`ردیف ${i + 1}: عنوان یا مبلغ نامعتبر است.`);
      return;
    }
    const type: TransactionType = rawType === "income" ? "income" : "expense";

    const byId = categories.find((c) => c.id === rawCategory);
    const byName = categories.find((c) => c.name === rawCategory);
    const category = byId?.id || byName?.id || "other";

    rows.push({ title, amount, type, date, category });
  });

  return { rows, errors };
}
