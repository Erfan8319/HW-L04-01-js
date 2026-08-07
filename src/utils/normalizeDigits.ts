// Lets search work whether the user types Latin (0-9), Persian (۰-۹),
// or Arabic-indic (٠-٩) digits.
export function toLatinDigits(input: string | number): string {
  return String(input).replace(/[\u06F0-\u06F9\u0660-\u0669]/g, (ch) => {
    const code = ch.charCodeAt(0);
    if (code >= 0x06f0 && code <= 0x06f9) return String(code - 0x06f0);
    if (code >= 0x0660 && code <= 0x0669) return String(code - 0x0660);
    return ch;
  });
}
