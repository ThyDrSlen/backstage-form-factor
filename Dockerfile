FROM node:22-bookworm-slim

ENV PYTHON=/usr/bin/python3

RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    git \
    python3 \
    python3-pip \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

RUN corepack enable

COPY package.json yarn.lock .yarnrc.yml backstage.json tsconfig.json ./
COPY .yarn/ .yarn/
COPY packages/ packages/
COPY plugins/ plugins/
COPY examples/ examples/
COPY app-config.yaml app-config.production.yaml ./

RUN yarn install --immutable
RUN yarn build:all

# Required for TechDocs when using `techdocs.generator.runIn: local`
RUN python3 -m pip install --no-cache-dir mkdocs mkdocs-techdocs-core

ENV NODE_ENV=production
ENV NODE_OPTIONS="--no-node-snapshot"
ENV PORT=7007
ENV APP_BASE_URL=http://localhost:7007
ENV BACKEND_BASE_URL=http://localhost:7007

EXPOSE 7007

CMD ["node", "packages/backend", "--config", "app-config.yaml", "--config", "app-config.production.yaml"]
