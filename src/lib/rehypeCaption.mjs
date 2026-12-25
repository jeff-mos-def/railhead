/**
 * Gives images a visible caption. In ![alt text](/img/photo.jpg "Caption"), the
 * quoted part becomes a <figcaption> under the image instead of a hover tooltip.
 * It applies to images on a line of their own. Images without one are left alone.
 */
const isBlank = (node) => node.type === "text" && !node.value.trim();

const captionedImage = (node) => {
  if (node.tagName !== "p") return undefined;
  const content = node.children.filter((child) => !isBlank(child));
  const [image] = content;
  return content.length === 1 && image.tagName === "img" && image.properties?.title
    ? image
    : undefined;
};

export default function rehypeCaption() {
  const addCaptions = (parent) => {
    parent.children = parent.children.map((node) => {
      const image = captionedImage(node);
      if (!image) {
        if (node.children) addCaptions(node);
        return node;
      }
      const { title, ...properties } = image.properties;
      return {
        type: "element",
        tagName: "figure",
        properties: {},
        children: [
          { ...image, properties },
          {
            type: "element",
            tagName: "figcaption",
            properties: {},
            children: [{ type: "text", value: title }],
          },
        ],
      };
    });
  };
  return (tree) => addCaptions(tree);
}
