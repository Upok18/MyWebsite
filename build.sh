#!/bin/bash

DATE=$(date -u +"%Y-%m-%dT%H:%M:%SZ")

echo "{\"updatedAt\":\"$DATE\"}" > last-updated.json