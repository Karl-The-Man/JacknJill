WEB_DIR=apps/web
API_DIR=apps/api

.PHONY: web-install web-dev web-build web-lint api-install api-dev seed db-up client

web-install:
	npm install --prefix $(WEB_DIR)

web-dev:
	npm run dev --prefix $(WEB_DIR)

web-build:
	npm run build --prefix $(WEB_DIR)

web-lint:
	npm run lint --prefix $(WEB_DIR)

api-install:
	python3 -m pip install -e $(API_DIR)

api-dev:
	python3 -m uvicorn app.main:app --reload --app-dir $(API_DIR)

seed:
	python3 scripts/seed_demo_data.py

db-up:
	docker compose up postgres -d

client:
	sh scripts/generate_api_client.sh
