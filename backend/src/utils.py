import json
import os
from .config import OUTPUTS_DIR

def save_json(data, filename):
    with open(os.path.join(OUTPUTS_DIR, filename), 'w') as f:
        json.dump(data, f, indent=4)

def load_json(filename):
    path = os.path.join(OUTPUTS_DIR, filename)
    if os.path.exists(path):
        with open(path, 'r') as f:
            return json.load(f)
    return None
