export const toman = (n: number): string => `${Math.round(n).toLocaleString("fa-IR")} تومان`;

export const faDate = (iso: string): string =>
  new Date(iso).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

export const faMonth = (iso: string): string =>
  new Date(iso).toLocaleDateString("fa-IR", { month: "long" });

export const todayISO = (): string => new Date().toISOString().slice(0, 10);
