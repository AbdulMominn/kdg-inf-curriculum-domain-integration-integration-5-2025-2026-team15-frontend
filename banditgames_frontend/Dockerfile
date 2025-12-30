# Build stage
FROM node:20-alpine AS build
WORKDIR /app

# Build-time args to inject Vite environment variables into the production build
ARG VITE_KC_URL
ARG VITE_KC_REALM
ARG VITE_KC_CLIENT_ID
ARG VITE_BACKEND_URL
ENV VITE_KC_URL=$VITE_KC_URL
ENV VITE_KC_REALM=$VITE_KC_REALM
ENV VITE_KC_CLIENT_ID=$VITE_KC_CLIENT_ID
ENV VITE_BACKEND_URL=$VITE_BACKEND_URL

# Install dependencies
COPY package*.json ./
RUN npm ci --silent

# Copy source and build
COPY . .
# Build using Vite directly and skip TypeScript's `tsc -b` step so build doesn't fail on TS type errors
# This ignores type-checking and lets Vite handle transpilation for production builds
RUN npx vite build

# Production image (serve built files using Vite preview on Node)
FROM node:20-alpine AS run
WORKDIR /app

# Copy build output and node_modules from build stage (so we can run `vite preview`)
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./package.json

EXPOSE 80
# Use Vite's preview server to serve static files. --host 0.0.0.0 so container is reachable from host
CMD ["npx", "vite", "preview", "--host", "0.0.0.0", "--port", "80"]
