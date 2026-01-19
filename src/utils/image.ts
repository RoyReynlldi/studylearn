export const svgDataUrlForLabel = (label: string, width = 160, height = 120) => {
  const bg = '#ffffff';
  const fg = '#333333';
  const svg = `
  <svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}' viewBox='0 0 ${width} ${height}'>
    <rect width='100%' height='100%' fill='${bg}' rx='16' />
    <text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-size='20' fill='${fg}' font-family='Arial, Helvetica, sans-serif'>${escapeXml(
      label
    )}</text>
  </svg>
  `;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

function escapeXml(unsafe: string) {
  return unsafe.replace(/[&<>"']/g, (c) => {
    switch (c) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      case "'":
        return '&apos;';
      default:
        return c;
    }
  });
}
