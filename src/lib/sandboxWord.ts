const list = (value: string) =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const era = (date: string) =>
  date < "2014-05" ? "pre-pu" : date < "2021-07" ? "post-pu" : "post-ku";

export function sandboxWord(form: FormData) {
  const get = (name: string) =>
    String(form.get(name) ?? "")
      .replaceAll("\r\n", "\n")
      .trim();
  const word = get("word");

  // same order as sona tomls
  const root = {
    id: word,
    author_verbatim: get("author_verbatim"),
    author_source: get("author_source"),
    book: "none",
    coined_era: era(get("creation_date")),
    creation_date: get("creation_date"),
    author: list(get("author")),
    see_also: list(get("see_also")),
    source_language: get("source_language"),
    usage_category: "sandbox",
    word,
    deprecated: false,
    audio: [],
    glyph_ids: [],
  };
  const tables = {
    representations: { ligatures: [] },
    usage: {},
    resources: {},
    translations: {
      commentary: get("commentary"),
      definition: get("definition"),
      etymology: get("etymology"),
    },
  };
  return { root, tables };
}
