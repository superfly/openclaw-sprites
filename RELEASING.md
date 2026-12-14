# Releasing

`openclaw-sprites` is published to npm as
[`@flydotio/openclaw-sprites`](https://www.npmjs.com/package/@flydotio/openclaw-sprites)
and listed on [ClawHub](https://clawhub.ai) under the `flydotio` publisher.
OpenClaw installs it from npm:

```bash
openclaw plugins install npm:@flydotio/openclaw-sprites
```

`.github/workflows/publish.yml` publishes to npm when a GitHub release is
published. It authenticates with npm trusted publishing (OIDC), so there is no
npm token in this repository. Do not add an `NPM_TOKEN` secret.

## First release

Trusted publishing can only be configured on a package that already exists, so
the first version is published by hand.

### npm

1. From a clean, reviewed `main` checkout, run `npm ci`, `npm test` and
   `npm run build`.
2. As a member of the `flydotio` npm organization, run
   `npm publish --access public`.
3. In the npm package settings for `@flydotio/openclaw-sprites`, add a GitHub
   Actions trusted publisher: organization `superfly`, repository
   `openclaw-sprites`, workflow filename `publish.yml`.
4. Under publishing access, require two-factor authentication and disallow
   tokens, so only the trusted publisher can release.

### ClawHub

ClawHub requires the package scope to match the publisher it is published
under, so the publisher handle must be `flydotio`.

1. `clawhub login`
2. If the `flydotio` publisher does not exist yet:
   `clawhub publisher create flydotio --display-name "Fly.io"`
3. `npm pack`, then
   `clawhub package validate .` and
   `clawhub package publish ./flydotio-openclaw-sprites-<version>.tgz --family code-plugin --owner flydotio --dry-run`.
4. Run the same publish command without `--dry-run` and with `--wait`. The
   release stays out of ClawHub search until its security checks pass.
5. Optionally, let CI publish later versions:
   `clawhub package trusted-publisher set @flydotio/openclaw-sprites --repository superfly/openclaw-sprites --workflow-filename publish.yml`.
   This also needs a ClawHub publish step in the workflow.

New ClawHub publishers are not marked official by default. Request
verification from ClawHub so the listing reads as first party.

## Later releases

1. Update `version` in `package.json` and `package-lock.json`, and update
   `openclaw.build.openclawVersion` if the `openclaw` dev dependency changed.
2. Open and merge a pull request after CI passes.
3. Publish a GitHub release whose tag is exactly `v<package-version>`. The
   workflow rejects any other tag, runs the tests and publishes to npm.
4. Publish the same version to ClawHub (step 3 and 4 above) until a ClawHub
   step is added to the workflow.
