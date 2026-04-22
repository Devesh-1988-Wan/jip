# backend/app/services/jql_parser.py

import pandas as pd
import json

def parse_excel_to_json(file_path, output_path):

    df = pd.read_excel(file_path)

    config = {}

    for _, row in df.iterrows():
        project = str(row["Project Type"]).strip().lower()
        metric = str(row["Metric Name"]).strip().lower()
        jql = str(row["JQL"]).strip()

        if project not in config:
            config[project] = {}

        config[project][metric] = jql

    with open(output_path, "w") as f:
        json.dump(config, f, indent=2)

    return config