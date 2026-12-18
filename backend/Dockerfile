FROM node:22

COPY package.json package.json
COPY package-lock.json package-lock.json

RUN npm install

COPY index.js index.js
COPY seed.js seed.js
COPY controller controller
COPY middlewear middlewear
COPY models models
COPY routes routes

ENTRYPOINT ["node", "index.js"]