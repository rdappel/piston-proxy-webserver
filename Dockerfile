
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY app.js ./

ENV NODE_ENV=production
# Configure via env
# ENV TARGET=http://piston:2000
# ENV CORS=*
# ENV PORT=3000

EXPOSE 3000

USER node

CMD ["node", "app.js"]
