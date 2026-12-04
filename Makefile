install:
	npm ci

build:
	rm -rf dist
	npm run build

start:
	make start-backend

start-backend:
	npx start-server -s ./dist

start-frontend:
	npm run dev

develop:
	make start-backend & make start-frontend

test:
	npm run --silent test

lint:
	npm run --silent lint
	npm run --silent format:check

lint-fix:
	npm run --silent lint:fix

i18n-extract:
	npx i18next-cli extract

.PHONY: install build start start-backend start-frontend develop test lint lint-fix i18n-extract
