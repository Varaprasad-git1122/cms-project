import type { Block } from "@/types/content";
import NestedList from "./NestedList";
import Equation from "./Equation";

const calloutStyles: Record<string, string> = {
  info: "bg-blue-50 border-blue-300 text-blue-900",
  warning: "bg-amber-50 border-amber-300 text-amber-900",
  success: "bg-emerald-50 border-emerald-300 text-emerald-900",
  danger: "bg-red-50 border-red-300 text-red-900",
};

export default function BlockRenderer({ block }: { block: Block }) {
  switch (block.type) {
    case "heading": {
      const level = block.data.level;
      const cls =
        level === 1 ? "text-4xl font-bold mt-8 mb-3" :
        level === 2 ? "text-2xl font-semibold mt-8 mb-3" :
        level === 3 ? "text-xl font-semibold mt-8 mb-3" :
        "text-lg font-semibold mt-8 mb-3";
      if (level === 1) return <h1 className={cls}>{block.data.text}</h1>;
      if (level === 2) return <h2 className={cls}>{block.data.text}</h2>;
      if (level === 3) return <h3 className={cls}>{block.data.text}</h3>;
      return <h4 className={cls}>{block.data.text}</h4>;
    }

    case "paragraph":
      return <div className="mb-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: block.data.html }} />;

    case "list":
      return (
        <div className="mb-4">
          <NestedList items={block.data.items} style={block.data.style} />
        </div>
      );

    case "table":
      return (
        <div className="mb-6 overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                {block.data.headers.map((h, i) => (
                  <th key={i} className="border border-gray-200 px-3 py-2 text-left font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.data.rows.map((row, ri) => (
                <tr key={ri} className={ri % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="border border-gray-200 px-3 py-2">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "equation":
      return (
        <div className="mb-6">
          <Equation latex={block.data.latex} displayMode={block.data.displayMode} />
          {block.data.caption && <p className="text-center text-sm text-gray-500 mt-1">{block.data.caption}</p>}
        </div>
      );

    case "callout":
      return (
        <div
          className={`border-l-4 rounded-r-md p-4 mb-4 ${calloutStyles[block.data.tone]}`}
          dangerouslySetInnerHTML={{ __html: block.data.html }}
        />
      );

    case "divider":
      return <hr className="my-8 border-gray-200" />;

    default:
      return null;
  }
}