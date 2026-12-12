FROM golang:alpine AS build
WORKDIR /src
COPY go.mod ./
COPY main.go ./
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /appserver .

FROM scratch
COPY --from=build /appserver /appserver
EXPOSE 3000
ENTRYPOINT ["/appserver"]
