.PHONY: help setup run dev build deploy clean

help:
	@echo "Fish It RNG Calculator - Commands"
	@echo "=================================="
	@echo "make setup       - Install all dependencies"
	@echo "make run        - Run full stack locally"
	@echo "make dev        - Start development servers"
	@echo "make build      - Build production bundles"
	@echo "make deploy     - Deploy to production"
	@echo "make clean      - Clean build artifacts"

setup:
	chmod +x scripts/setup.sh
	./scripts/setup.sh

run:
	@echo "Starting Fish It RNG Calculator..."
	@echo "Backend:  http://localhost:8000"
	@echo "Frontend: http://localhost:3000"
	@echo ""
	@tmux new-session -d -s fish-it -c . \
		"cd backend && ./run.sh" \; \
		new-window -t fish-it -c . \
		"cd frontend && npm run dev" \; \
		select-window -t fish-it:0

dev: setup run

build:
	chmod +x scripts/build.sh
	./scripts/build.sh

deploy: build
	@echo "Choose deployment target:"
	@echo "1. Vercel (Frontend)"
	@echo "2. Render (Backend)"
	@echo "3. Docker Compose (Local)"

clean:
	rm -rf frontend/.next frontend/node_modules
	rm -rf backend/venv backend/__pycache__
	find . -type d -name "__pycache__" -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete
