/**
 * Posts end with a "- Jeff" line, which Markdown reads as a one-item bullet list.
 * This turns that list back into a plain sign-off line. Real lists are left alone.
 */
const textOf = (node) =>
  node.type === "text" ? node.value : (node.children ?? []).map(textOf).join("");

export default function rehypeSignOff() {
  return (tree) => {
    tree.children = tree.children.map((node) => {
      if (node.type !== "element" || node.tagName !== "ul") return node;
      const items = node.children.filter((child) => child.type === "element");
      if (items.length !== 1 || textOf(items[0]).trim() !== "Jeff") return node;
      return {
        type: "element",
        tagName: "p",
        properties: {},
        children: [{ type: "text", value: "— Jeff" }],
      };
    });
  };
}
