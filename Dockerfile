FROM mcr.microsoft.com/playwright:v1.48.2-focal

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ENV CI=1
CMD ["npm","test"]
