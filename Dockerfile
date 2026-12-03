FROM node:26-bookworm-slim

WORKDIR /app
RUN chown node:node /app
USER node

EXPOSE 3000
CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0"]
