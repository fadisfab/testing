import { GoogleOauthGuard } from "./google-oauth.guard";

describe("JwtGuard", () => {
  it("should be defined", () => {
    expect(new GoogleOauthGuard()).toBeDefined();
  });
});
