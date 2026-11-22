# infra-email-templates

react-email templates for first-party apps, published to the Gitea npm registry as
`@infra/email-templates`. Consumers render at request time and POST the html
to infra-mail-producer (ADR 0015 layers 1 and 6); the mailer never renders.

```
bun install
bun run emails    # react-email dev preview
bun test
```

The deployed catalog (ns mail, ClusterIP + port-forward) is the production
build of that same preview server:

```
kubectl port-forward -n mail svc/infra-email-templates-svc 3000:80
```

CI on `develop`: verify -> `<next>-dev.<sha>` npm prerelease under the `dev`
dist-tag. Use the local `bun run emails` server for prerelease previews; no
catalog image or deployment is produced. The prerelease package version is not
committed and no git tag is created. CI on `main`: verify -> `svu` stable
version -> parallel npm latest + catalog image -> release commit/tag/chart
bump. Docker builds of consumers fetch the package with a read-scoped token
(BuildKit secret, `NPM_GITEA_READ_TOKEN`).
