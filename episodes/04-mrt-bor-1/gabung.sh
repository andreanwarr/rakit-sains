#!/bin/sh
# scenes.js = rig.js (bersama) + adegan.js
cd "$(dirname "$0")" && cat rig.js adegan.js > scenes.js
