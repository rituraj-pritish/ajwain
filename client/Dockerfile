FROM node:24.18.0-slim AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack install -g pnpm@11.15.1
RUN corepack enable

COPY . /app
WORKDIR /app

FROM base AS development
RUN --mount=type=cache,id=pnpm,target=/pnpm/store CI=true pnpm install --frozen-lockfile 
CMD ["pnpm", "dev"]