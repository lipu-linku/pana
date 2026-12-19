import { Octokit } from "@octokit/rest";

const repo = { owner: "lipu-linku", repo: "sona" };

interface PullRequest {
  token: string;
  branch: string;
  title: string;
  path: string;
  content: string;
}

export async function openPullRequest(pr: PullRequest) {
  const octokit = new Octokit({ auth: pr.token });

  const { data: main } = await octokit.git.getRef({
    ...repo,
    ref: "heads/main",
  });

  await octokit.git.createRef({
    ...repo,
    ref: `refs/heads/${pr.branch}`,
    sha: main.object.sha,
  });

  await octokit.repos.createOrUpdateFileContents({
    ...repo,
    path: pr.path,
    message: pr.title,
    content: Buffer.from(pr.content).toString("base64"),
    branch: pr.branch,
  });

  const { data } = await octokit.pulls.create({
    ...repo,
    title: pr.title,
    head: pr.branch,
    base: "main",
    body:
      "Automatically generated from submission form.\n\n```\n" +
      pr.content +
      "\n```",
  });

  return data.html_url;
}
