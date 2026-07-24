"use client";

import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";

export default function Equation({ latex, displayMode }: { latex: string; displayMode: boolean }) {
  try {
    return displayMode ? (
      <div className="overflow-x-auto text-center">
        <BlockMath math={latex} />
      </div>
    ) : (
      <InlineMath math={latex} />
    );
  } catch {
    return <code className="text-red-600">Invalid equation: {latex}</code>;
  }
}