import { describe, expect, it } from "vitest";
import { repositoryPullRequestFromApi } from "./client";

describe("repositoryPullRequestFromApi", () => {
  it("preserves the live head/base relationship and merged state", () => {
    expect(
      repositoryPullRequestFromApi({
        id: 42,
        number: 17,
        title: "Route feature train",
        html_url: "https://github.com/example/repo/pull/17",
        state: "closed",
        user: { login: "conductor" },
        head: { ref: "feature/routing" },
        base: { ref: "develop" },
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-02T00:00:00Z",
        merged_at: "2026-01-02T00:00:00Z",
      }),
    ).toMatchObject({
      branch: "feature/routing",
      baseBranch: "develop",
      state: "merged",
    });
  });
});
