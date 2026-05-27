FROM node:18-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install
COPY . .
ARG VITE_EMPLOYEE_API=http://localhost:8081
ARG VITE_ATTENDANCE_API=http://localhost:8082
ARG VITE_PAYSLIP_API=http://localhost:8083
ENV VITE_EMPLOYEE_API=$VITE_EMPLOYEE_API
ENV VITE_ATTENDANCE_API=$VITE_ATTENDANCE_API
ENV VITE_PAYSLIP_API=$VITE_PAYSLIP_API
RUN npm run build

FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
