SHELL := /bin/bash

PL := packages/pipeline/python
PLRS := packages/pipeline/rust

.PHONY: help install lint test build clean

help: ## Show this help
	@grep -E '^[a-zA-Z0-9_-]+:.*## ' $(MAKEFILE_LIST) | \
		awk -F'## ' '{name=$$1; sub(/: *$$/,"",name); printf "  %-14s %s\n", name, $$2}'

install: ## Install all dependencies (pnpm workspace + uv sync)
	pnpm install
	cd $(PL) && uv sync --extra dev

lint: ## Lint landing (eslint) + python (ruff) + rust (clippy/fmt)
	cd packages/landing && pnpm lint
	cd $(PLRS) && cargo clippy --all-targets -- -D warnings && cargo fmt --check
	cd $(PL) && uv run ruff check src tests

test: ## Run all test suites
	cd packages/landing && pnpm test
	cd $(PLRS) && cargo test
	cd $(PL) && uv run pytest -q

build: ## Build the landing static export
	cd packages/landing && pnpm build

clean: ## Remove build artifacts
	rm -rf packages/landing/.next packages/landing/out
	find . -type d -name __pycache__ -prune -exec rm -rf {} +
	find . -type d -name .pytest_cache -prune -exec rm -rf {} +
