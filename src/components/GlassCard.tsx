import React, { type ReactNode, type CSSProperties } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export default function GlassCard({ children, className = "", style }: GlassCardProps) {
  return (
    <div
      className={`bg-white/[0.045] border border-white/10 backdrop-blur-xl rounded-[20px] ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
