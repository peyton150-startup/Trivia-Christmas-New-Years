FROM mcr.microsoft.com/playwright:v1.51.1-noble AS ci
WORKDIR /app
COPY package*.json ./
RUN npm ci --legacy-peer-deps \
    && npx playwright install --only-shell chromium
COPY . .
ENV CI=true
CMD ["npm", "run", "ci"]
