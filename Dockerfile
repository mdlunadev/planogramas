FROM docker.artifactory.gcp.mercadona.com/custom/angular-nginx:1.20.2-v11
ARG BUILD_DIR=./dist
COPY ${BUILD_DIR} ${APP_DIR}
