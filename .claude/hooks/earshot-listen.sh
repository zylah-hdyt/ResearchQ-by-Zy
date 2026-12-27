#!/bin/bash
# Run on demand (not at session start: needs about 9 GB and a few minutes). Adds earshot's listening models.
python3 -m pip install -q "earshot[listen,measure] @ git+https://github.com/Leonxlnx/earshot@613c86743cc912c1dbbbf7a8c54ac472184b5b05" && earshot doctor --fetch
