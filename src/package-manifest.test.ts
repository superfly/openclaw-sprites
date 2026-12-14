import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

type Manifest = {
  name: string;
  version: string;
  publishConfig?: { access?: string };
  devDependencies: Record<string, string>;
  openclaw: {
    install: { npmSpec: string };
    compat: { pluginApi: string };
    build?: { openclawVersion?: string };
  };
};

const manifest = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as Manifest;

describe("package manifest", () => {
  it("publishes publicly under the Fly.io npm scope", () => {
    expect(manifest.name).toBe("@flydotio/openclaw-sprites");
    expect(manifest.publishConfig?.access).toBe("public");
  });

  it("points OpenClaw installs at the published package", () => {
    expect(manifest.openclaw.install.npmSpec).toBe(manifest.name);
  });

  it("declares the build metadata ClawHub requires", () => {
    expect(manifest.openclaw.compat.pluginApi).toBeTruthy();
    expect(manifest.openclaw.build?.openclawVersion).toBe(manifest.devDependencies.openclaw);
  });
});
