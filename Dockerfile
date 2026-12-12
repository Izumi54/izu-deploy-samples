FROM node:20-alpine

WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
COPY src ./src
COPY test.sh ./test.sh
RUN chmod +x test.sh

ENV PORT=3000
EXPOSE 3000

CMD ["node", "src/app.js"]
