"use client";

import type { Block, ListItem } from "@/types/content";
import Equation from "@/components/blocks/Equation";

export default function BlockEditor({
  block,
  onChange,
  onDelete,
}: {
  block: Block;
  onChange: (block: Block) => void;
  onDelete: () => void;
}) {
  return (
    <div className="border rounded-md p-3 mb-3 bg-white relative group">
      <button
        onClick={onDelete}
        className="absolute top-2 right-2 text-xs text-red-400 opacity-0 group-hover:opacity-100"
      >
        ✕ remove
      </button>
      <p className="text-xs text-gray-400 mb-2 uppercase">{block.type}</p>

      {block.type === "heading" && (
        <div className="flex gap-2">
          <select
            value={block.data.level}
            onChange={(e) => onChange({ ...block, data: { ...block.data, level: Number(e.target.value) as 1 | 2 | 3 | 4 } })}
            className="border rounded px-2 text-sm"
          >
            <option value={1}>H1</option>
            <option value={2}>H2</option>
            <option value={3}>H3</option>
            <option value={4}>H4</option>
          </select>
          <input
            value={block.data.text}
            onChange={(e) => onChange({ ...block, data: { ...block.data, text: e.target.value } })}
            className="flex-1 border rounded px-2 py-1 text-sm"
          />
        </div>
      )}

      {block.type === "paragraph" && (
        <textarea
          value={block.data.html}
          onChange={(e) => onChange({ ...block, data: { html: e.target.value } })}
          rows={3}
          className="w-full border rounded px-2 py-1 text-sm font-mono"
          placeholder="<p>HTML content, e.g. <strong>bold</strong></p>"
        />
      )}

      {block.type === "callout" && (
        <div className="space-y-2">
          <select
            value={block.data.tone}
            onChange={(e) => onChange({ ...block, data: { ...block.data, tone: e.target.value as any } })}
            className="border rounded px-2 py-1 text-sm"
          >
            <option value="info">Info</option>
            <option value="warning">Warning</option>
            <option value="success">Success</option>
            <option value="danger">Danger</option>
          </select>
          <textarea
            value={block.data.html}
            onChange={(e) => onChange({ ...block, data: { ...block.data, html: e.target.value } })}
            rows={2}
            className="w-full border rounded px-2 py-1 text-sm font-mono"
          />
        </div>
      )}

      {block.type === "list" && (
        <ListEditor
          items={block.data.items}
          style={block.data.style}
          onChangeItems={(items) => onChange({ ...block, data: { ...block.data, items } })}
          onChangeStyle={(style) => onChange({ ...block, data: { ...block.data, style } })}
        />
      )}

      {block.type === "table" && (
        <TableEditor
          headers={block.data.headers}
          rows={block.data.rows}
          onChange={(data) => onChange({ ...block, data })}
        />
      )}

      {block.type === "equation" && (
        <div className="space-y-2">
          <input
            value={block.data.latex}
            onChange={(e) => onChange({ ...block, data: { ...block.data, latex: e.target.value } })}
            placeholder="LaTeX, e.g. x^2 + y^2 = z^2"
            className="w-full border rounded px-2 py-1 text-sm font-mono"
          />
          <input
            value={block.data.caption || ""}
            onChange={(e) => onChange({ ...block, data: { ...block.data, caption: e.target.value } })}
            placeholder="Caption (optional)"
            className="w-full border rounded px-2 py-1 text-sm"
          />
          <div className="bg-gray-50 border rounded p-3">
            {block.data.latex && <Equation latex={block.data.latex} displayMode={block.data.displayMode} />}
          </div>
        </div>
      )}

      {block.type === "divider" && <hr className="my-2" />}
    </div>
  );
}

function ListEditor({
  items,
  style,
  onChangeItems,
  onChangeStyle,
}: {
  items: ListItem[];
  style: "bullet" | "numbered";
  onChangeItems: (items: ListItem[]) => void;
  onChangeStyle: (style: "bullet" | "numbered") => void;
}) {
  function update(idx: number, text: string) {
    onChangeItems(items.map((it, i) => (i === idx ? { ...it, text } : it)));
  }
  function addItem() {
    onChangeItems([...items, { text: "", children: [] }]);
  }
  function removeItem(idx: number) {
    onChangeItems(items.filter((_, i) => i !== idx));
  }
  function addChild(idx: number) {
    onChangeItems(
      items.map((it, i) => (i === idx ? { ...it, children: [...it.children, { text: "", children: [] }] } : it))
    );
  }
  function updateChild(parentIdx: number, childIdx: number, text: string) {
    onChangeItems(
      items.map((it, i) =>
        i === parentIdx
          ? { ...it, children: it.children.map((c, ci) => (ci === childIdx ? { ...c, text } : c)) }
          : it
      )
    );
  }

  return (
    <div>
      <select value={style} onChange={(e) => onChangeStyle(e.target.value as any)} className="border rounded px-2 py-1 text-sm mb-2">
        <option value="bullet">Bullet</option>
        <option value="numbered">Numbered</option>
      </select>
      {items.map((item, idx) => (
        <div key={idx} className="mb-1">
          <div className="flex gap-2 items-center">
            <input value={item.text} onChange={(e) => update(idx, e.target.value)} className="flex-1 border rounded px-2 py-1 text-sm" />
            <button onClick={() => addChild(idx)} className="text-xs text-blue-600">+ nest</button>
            <button onClick={() => removeItem(idx)} className="text-xs text-red-500">✕</button>
          </div>
          {item.children.map((child, ci) => (
            <div key={ci} className="ml-6 mt-1">
              <input
                value={child.text}
                onChange={(e) => updateChild(idx, ci, e.target.value)}
                className="w-full border rounded px-2 py-1 text-sm"
              />
            </div>
          ))}
        </div>
      ))}
      <button onClick={addItem} className="text-xs text-blue-600 mt-1">+ add item</button>
    </div>
  );
}

function TableEditor({
  headers,
  rows,
  onChange,
}: {
  headers: string[];
  rows: string[][];
  onChange: (data: { headers: string[]; rows: string[][] }) => void;
}) {
  function updateHeader(i: number, v: string) {
    const next = [...headers];
    next[i] = v;
    onChange({ headers: next, rows });
  }
  function updateCell(ri: number, ci: number, v: string) {
    onChange({ headers, rows: rows.map((row, r) => (r === ri ? row.map((c, cI) => (cI === ci ? v : c)) : row)) });
  }
  function addCol() {
    onChange({ headers: [...headers, `Col ${headers.length + 1}`], rows: rows.map((r) => [...r, ""]) });
  }
  function addRow() {
    onChange({ headers, rows: [...rows, headers.map(() => "")] });
  }
  function removeRow(idx: number) {
    onChange({ headers, rows: rows.filter((_, i) => i !== idx) });
  }

  return (
    <div className="overflow-x-auto">
      <table className="text-sm border">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="border p-1">
                <input value={h} onChange={(e) => updateHeader(i, e.target.value)} className="w-24 text-xs px-1" />
              </th>
            ))}
            <th><button onClick={addCol} className="text-xs text-blue-600 px-2">+col</button></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td key={ci} className="border p-1">
                  <input value={cell} onChange={(e) => updateCell(ri, ci, e.target.value)} className="w-24 text-xs px-1" />
                </td>
              ))}
              <td><button onClick={() => removeRow(ri)} className="text-xs text-red-500 px-2">✕row</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={addRow} className="text-xs text-blue-600 mt-1">+ add row</button>
    </div>
  );
}