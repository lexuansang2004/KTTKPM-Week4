# Stage 1: build app
FROM golang:1.22-alpine AS builder

WORKDIR /app

# copy toàn bộ source
COPY . .

# init module nếu chưa có
RUN go mod init bai5 || true
RUN go mod tidy

# build binary
RUN go build -o app

# Stage 2: chạy nhẹ hơn
FROM alpine:latest

WORKDIR /root/

# copy file đã build từ stage 1
COPY --from=builder /app/app .

EXPOSE 8085

CMD ["./app"]