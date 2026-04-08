.PHONY: setup dev test lint

setup:
	npm install
	@echo "DevCard setup complete. Run: make dev"

dev:
	npm run dev

test:
	npm test

lint:
	npm run lint
