import { UploadGuard } from "./upload.guard";

describe("XenditGuard", () => {
  it("should be defined", () => {
    expect(new UploadGuard()).toBeDefined();
  });
});
