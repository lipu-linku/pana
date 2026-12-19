type Value = string | boolean | string[];
type Table = Record<string, Value>;

function formatString(value: string): string {
  const escaped = JSON.stringify(value);
  if (!/["\n]/.test(value)) return escaped;

  const onlyQuotesEscaped = escaped === `"${value.replaceAll('"', '\\"')}"`;
  if (onlyQuotesEscaped && !value.includes("'")) return `'${value}'`;

  const multiline = escaped
    .slice(1, -1)
    .replace(/\\(.)/g, (escape, char) =>
      char === "n" ? "\n" : char === '"' ? '"' : escape,
    )
    .replaceAll('"""', '""\\"');
  return `"""${multiline}"""`;
}

function formatValue(value: Value): string {
  if (Array.isArray(value)) return `[${value.map(formatString).join(", ")}]`;
  return typeof value === "string" ? formatString(value) : String(value);
}

function formatTable(table: Table) {
  return Object.entries(table).map(
    ([key, value]) => `${key} = ${formatValue(value)}`,
  );
}

export function formatToml(root: Table, tables: Record<string, Table>): string {
  const sections = [
    formatTable(root),
    ...Object.entries(tables).map(([name, table]) => [
      `[${name}]`,
      ...formatTable(table),
    ]),
  ];
  return sections.map((lines) => lines.join("\n") + "\n").join("\n");
}
