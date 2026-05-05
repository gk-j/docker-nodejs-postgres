FROM node:22-bookworm-slim

WORKDIR /app

RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*


COPY package*.json ./



RUN npm install

COPY . .


RUN npx prisma migrate dev
RUN npx prisma generate

RUN npx tsc

EXPOSE 3000

CMD ["node","dist/index.js"]