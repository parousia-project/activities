import { describe, expect, test } from "bun:test";
import { checkMetadata, type Metadata } from "./metadata";

const valid: Metadata = {
  apiVersion: 1,
  id: "site",
  name: "Site",
  description: "A site.",
  version: "1.0.0",
  authors: [{ name: "Test" }],
  matches: ["https://site.example/*"],
  data: ["media"],
  players: ["site-player", "other:player"],
};

describe("players in metadata.json", () => {
  test("name the iframe players an Activity with media hears", () => {
    expect(checkMetadata(valid, "Site")).toEqual([]);
  });

  test("are 1 to 4 different sources", () => {
    for (const players of [[], ["a", "a"], ["a", "b", "c", "d", "e"], ["bad source"], [5], "a"]) {
      expect(checkMetadata({ ...valid, players }, "Site")).toEqual([
        "players must list 1 to 4 different player sources (letters, digits, : . _ -)",
      ]);
    }
  });

  test("need the media page data", () => {
    expect(checkMetadata({ ...valid, data: ["thumbnails"] }, "Site")).toEqual([
      "players are for the media page data: data must list media",
    ]);
    expect(checkMetadata({ ...valid, data: undefined }, "Site")).toEqual([
      "players are for the media page data: data must list media",
    ]);
  });
});
