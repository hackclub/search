FROM oven/bun:alpine
WORKDIR /app
COPY index.ts ./

USER bun
EXPOSE 3000
CMD ["bun", "index.ts"]
