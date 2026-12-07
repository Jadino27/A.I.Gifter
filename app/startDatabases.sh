#!/bin/bash

# Define MongoDB data directory
DATA_DIR="/data/db"

# Check if MongoDB data directory exists
if [ ! -d "$DATA_DIR" ]; then
    echo "Data directory $DATA_DIR does not exist. Creating it..."
    sudo mkdir -p "$DATA_DIR"
    # Set permissions if needed. This might require sudo depending on the directory ownership
    sudo chown `id -un` "$DATA_DIR"
fi

# Start MongoDB with default parameters
echo "Starting MongoDB..."
mongod &
mongodb-compass &
# npm run dev 