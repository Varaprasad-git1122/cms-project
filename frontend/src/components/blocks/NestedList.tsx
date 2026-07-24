import type { ListItem } from "@/types/content";

export default function NestedList({
  items,
  style,
}: {
  items: ListItem[];
  style: "bullet" | "numbered";
}) {
  const Tag = style === "numbered" ? "ol" : "ul";
  return (
    <Tag className={style === "numbered" ? "list-decimal pl-6 space-y-1" : "list-disc pl-6 space-y-1"}>
      {items.map((item, idx) => (
        <li key={idx}>
          {item.text}
          {item.children && item.children.length > 0 && (
            <div className="mt-1">
              <NestedList items={item.children} style={style} />
            </div>
          )}
        </li>
      ))}
    </Tag>
  );
}