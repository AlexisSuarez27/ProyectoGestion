FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY src ./src
COPY public ./public
ARG REVISION=local
ENV REVISION=$REVISION
ENV PORT=3001
EXPOSE 3001
CMD ["node", "src/server.js"]
