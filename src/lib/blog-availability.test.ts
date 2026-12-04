import { describe, expect, it } from "vitest";
import { redirectDisabledBlog } from "./blog-availability";

describe("disabled blog", () => {
  it("temporarily redirects blog visitors to the homepage", () => {
    try {
      redirectDisabledBlog();
      throw new Error("Blog access was not redirected");
    } catch (result) {
      expect(result).toMatchObject({ options: { to: "/", replace: true, statusCode: 302 } });
    }
  });
});