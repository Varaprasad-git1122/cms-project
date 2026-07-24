export type ListItem = {
  text: string;
  children: ListItem[];
};

export type Block =
  | { id: string; type: "heading"; data: { level: 1 | 2 | 3 | 4; text: string } }
  | { id: string; type: "paragraph"; data: { html: string } }
  | { id: string; type: "list"; data: { style: "bullet" | "numbered"; items: ListItem[] } }
  | { id: string; type: "table"; data: { headers: string[]; rows: string[][] } }
  | { id: string; type: "equation"; data: { latex: string; displayMode: boolean; caption?: string } }
  | { id: string; type: "callout"; data: { tone: "info" | "warning" | "success" | "danger"; html: string } }
  | { id: string; type: "divider"; data: Record<string, never> };

export interface Section {
  id: string;
  title?: string | null;
  order: number;
  blocks: Block[];
}

export interface Page {
  id: string;
  slug: string;
  title: string;
  description?: string | null;
  navLabel?: string | null;
  navOrder: number;
  isPublished: boolean;
  sections?: Section[];
}

export interface NavPage {
  id: string;
  slug: string;
  title: string;
  navLabel?: string | null;
  navOrder: number;
}