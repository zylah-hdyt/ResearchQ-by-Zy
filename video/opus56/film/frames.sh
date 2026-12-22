#!/bin/bash
cd "$(dirname "$0")"; echo -n 'window.FRAMES={' > frames.js; for d in footage/f/*/; do n=$(basename $d); echo -n "$n:$(ls $d | wc -l)," >> frames.js; done; echo '};' >> frames.js; cat frames.js
