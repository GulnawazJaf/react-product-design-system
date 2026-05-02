import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("merges conditional class names", () => {
    expect(cn("inline-flex", false && "hidden", "items-center")).toBe(
      "inline-flex items-center"
    );
  });

  it("lets later Tailwind classes override earlier conflicting classes", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
  });
});

