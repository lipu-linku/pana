import { Word } from "@kulupu-linku/sona";
import type { APIRoute } from "astro";
import { GITHUB_TOKEN } from "astro:env/server";
import { openPullRequest } from "@/lib/pullRequest";
import { sandboxWord } from "@/lib/sandboxWord";
import { formatToml } from "@/lib/toml";

export const prerender = false;

const error = (message: string, status: number) =>
  Response.json({ error: message }, { status });

export const POST: APIRoute = async ({ request }) => {
  const form = await request.formData();
  const submittedBy = String(form.get("submitted_by") ?? "").trim();
  if (!submittedBy) return error("submitted_by: required", 400);

  const { root, tables } = sandboxWord(form);
  const result = Word.safeParse({ ...root, ...tables });
  if (!result.success) {
    const issues = result.error.issues.map(
      (issue) => `${issue.path.join(".")}: ${issue.message}`,
    );
    return error(issues.join("\n"), 400);
  }

  const word = result.data;
  if (!/^[A-Za-z]+$/.test(word.id)) return error("word: letters only", 400);

  const toml = formatToml(root, tables);
  if (!GITHUB_TOKEN) return Response.json({ dryRun: toml });

  try {
    const url = await openPullRequest({
      token: GITHUB_TOKEN,
      branch: `pana/${word.id}-${Date.now()}`,
      title: `[submission] from ${submittedBy}: ${word.word}`,
      path: `data/words/${word.id}.toml`,
      content: toml,
    });
    return Response.json({ url });
  } catch (e) {
    console.error(e);
    return error("Could not open a pull request", 502);
  }
};
