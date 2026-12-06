import { describe, expect, it } from "vitest";
import { locationMatches } from "../src/matching/location-match.js";
import { Job } from "../src/types/domain.js";
import { matchesUsState } from "../src/utils/us-states.js";

function makeJob(location: string): Job {
  return {
    id: "job_1",
    companyId: "comp_1",
    careerPageId: "page_1",
    title: "Software Engineer",
    seniorityLevel: "mid",
    techCategory: "backend_systems",
    isTechRole: true,
    employmentType: "full-time",
    applyType: "url",
    applyTarget: "https://example.com/jobs/1",
    location,
    isMidwest: false,
    isRemote: false,
    remoteScope: "us",
    skills: [],
    status: "open",
    contentHash: "hash_1",
    firstSeenAt: 1,
    lastSeenAt: 1,
  };
}

describe("matchesUsState explicit state qualifiers (#101)", () => {
  it("does not match another state's majorCities when city has an explicit state qualifier", () => {
    expect(matchesUsState("Springfield, Illinois", "MO")).toBe(false);
    expect(matchesUsState("Springfield, IL", "MO")).toBe(false);
    expect(matchesUsState("Springfield IL", "MO")).toBe(false);
    expect(matchesUsState("Springfield (IL)", "MO")).toBe(false);
    expect(matchesUsState("Portland, ME", "OR")).toBe(false);
    expect(matchesUsState("Columbus, Georgia", "OH")).toBe(false);
    expect(matchesUsState("Kansas City, KS", "MO")).toBe(false);
    expect(matchesUsState("Newark, New Jersey", "DE")).toBe(false);
    expect(locationMatches(makeJob("Springfield, Illinois"), ["Springfield, MO"])).toBe(false);
  });

  it("still matches the qualified state, unqualified city mentions, and multi-location strings", () => {
    expect(matchesUsState("Springfield, Illinois", "IL")).toBe(true);
    expect(matchesUsState("Springfield, MO", "MO")).toBe(true);
    expect(matchesUsState("Springfield", "MO")).toBe(true);
    expect(matchesUsState("Springfield, IL / St. Louis", "MO")).toBe(true);
    expect(matchesUsState("Portland, ME / Seattle", "WA")).toBe(true);
    expect(locationMatches(makeJob("Springfield, IL / Springfield, MO"), ["Springfield, MO"])).toBe(true);
  });
});
