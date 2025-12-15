# base image
FROM node:18-alpine

# working dir
WORKDIR /app

# install curl for health check
RUN apk --no-cache add curl

# copy all packages
COPY package*.json ./

# install npm
RUN npm install

# copy code
COPY . .

# set env variables
ENV PORT=3000

# expose port
EXPOSE 3000

# health check curl command
HEALTHCHECK --interval=10s --timeout=3s \ 
  CMD curl -f http://localhost:3000/ || exit 1

# run the program
CMD ["node", "index.js"]


