import React from "react";

export default function FieldLabel({ text }: { text: string }) {
  return <div className="text-xs text-muted font-semibold mb-1.5">{text}</div>;
}
