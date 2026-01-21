#!/bin/bash

echo "Starting Orchestrator..."
echo "Using diagram directory: $DIAGRAM_DIR"

cd ../orchestrator

npm run build
npm run start
