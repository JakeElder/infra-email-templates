# infra-email-templates

react-email templates for 2pm apps, published to the gitea npm registry as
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

CI on main: verify -> svu version -> parallel npm publish + catalog image
-> release commit/tag/chart bump. Docker builds of consumers fetch the
package with a read-scoped token (BuildKit secret, `NPM_READ_TOKEN`).
