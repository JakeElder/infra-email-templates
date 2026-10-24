# The catalog image is the react-email preview server (Next.js) built from
# the templates. The build needs bun for the root's bun.lock AND npm for the
# CLI's inner .react-email install - node:22-slim + global bun covers both.
FROM node:22-slim AS build
RUN npm install -g bun@1.4.3
WORKDIR /src
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY tsconfig.json tsconfig.build.json ./
COPY src ./src

# email build scaffolds .react-email, then its Next build fails: the pinned
# framer-motion 12.23.22 imports activeAnimations, removed from motion-dom
# after 12.23.x. Pin the motion pair to framer-motion's contemporaries, then
# run the inner build directly.
ENV CI=1
RUN bunx email build --dir src/templates || true
RUN test -f .react-email/package.json
WORKDIR /src/.react-email
# standalone: next traces only the runtime-reachable modules into
# .next/standalone - the full node_modules (swc binaries et al) stay behind.
RUN sed -i "s|^module.exports = {|module.exports = {\n  output: 'standalone',|" next.config.js
RUN npm install motion-dom@12.23.21 motion-utils@12.23.28 && npm run build

# Runtime is the standalone server plus the SSG'd pages. Preview pages are
# prerendered at build time, so the templates dir is not needed at runtime.
# standalone mirrors the project layout: the app nests at .react-email/ (its
# Next root) and expects its static assets back under .react-email/.next.
# HOSTNAME: the standalone server binds loopback by default.
FROM node:22-slim
WORKDIR /app
COPY --from=build --chown=node:node /src/.react-email/.next/standalone ./
COPY --from=build --chown=node:node /src/.react-email/.next/static ./.react-email/.next/static
WORKDIR /app/.react-email
USER node
EXPOSE 3000
ENV HOSTNAME=0.0.0.0 PORT=3000
CMD ["node", "server.js"]
