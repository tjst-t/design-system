PID_FILE := /tmp/design-system-dev.pid
LOG_FILE := /tmp/design-system-dev.log
PORTMAN_ENV := /tmp/design-system-portman.env

.PHONY: serve stop

serve: node_modules
	@if [ -f $(PID_FILE) ]; then \
	  OLD_PID=$$(cat $(PID_FILE)); \
	  if kill -0 $$OLD_PID 2>/dev/null; then \
	    echo "==> Killing previous process (PID: $$OLD_PID)..."; \
	    kill $$OLD_PID; \
	    for i in $$(seq 1 50); do kill -0 $$OLD_PID 2>/dev/null || break; sleep 0.1; done; \
	    kill -0 $$OLD_PID 2>/dev/null && kill -9 $$OLD_PID 2>/dev/null || true; \
	  fi; \
	  rm -f $(PID_FILE); \
	fi
	@portman env --name frontend --expose --output $(PORTMAN_ENV)
	@. $(PORTMAN_ENV) && \
	  echo "==> Starting dev server on port $$FRONTEND_PORT (log: $(LOG_FILE))" && \
	  nohup npx vite --host 0.0.0.0 --port $$FRONTEND_PORT --strict-port > $(LOG_FILE) 2>&1 & \
	  echo $$! > $(PID_FILE) && \
	  echo "    PID: $$(cat $(PID_FILE))"

stop:
	@if [ -f $(PID_FILE) ]; then \
	  PID=$$(cat $(PID_FILE)); \
	  if kill -0 $$PID 2>/dev/null; then \
	    echo "==> Stopping server (PID: $$PID)..."; \
	    kill $$PID; \
	  else \
	    echo "==> Process $$PID not running"; \
	  fi; \
	  rm -f $(PID_FILE); \
	else \
	  echo "==> No PID file found"; \
	fi

node_modules: package.json
	npm install
	@touch node_modules
