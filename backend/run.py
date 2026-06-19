import logging
import sys

from app import create_app

logging.basicConfig(level=logging.INFO, format="%(levelname)s:%(name)s:%(message)s")

try:
    app = create_app()
except RuntimeError as exc:
    logging.getLogger("agriai.startup").error("%s", exc)
    sys.exit(1)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
