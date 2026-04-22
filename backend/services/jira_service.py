# backend/services/jira_service.py

import httpx
import os

JIRA_URL = os.getenv("JIRA_URL")
AUTH = (os.getenv("EMAIL"), os.getenv("API_TOKEN"))


def inject_date(jql, start, end):
    if start and end:
        return f"{jql} AND updated >= '{start}' AND updated <= '{end}'"
    return jql


async def run_jql(jql, start="", end=""):

    jql = inject_date(jql, start, end)

    start_at = 0
    max_results = 100
    all_issues = []

    while True:
        async with httpx.AsyncClient() as client:
            res = await client.post(
                f"{JIRA_URL}/rest/api/3/search",
                json={
                    "jql": jql,
                    "startAt": start_at,
                    "maxResults": max_results,
                    "fields": ["status", "created", "resolutiondate"]
                },
                auth=AUTH
            )

            data = res.json()
            issues = data.get("issues", [])

            all_issues.extend(issues)

            if len(issues) < max_results:
                break

            start_at += max_results

    return all_issues


async def fetch_all_queries(jql_map, start="", end=""):

    results = {}

    for key, jql in jql_map.items():
        results[key] = await run_jql(jql, start, end)

    return results