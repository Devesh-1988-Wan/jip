import asyncio
import httpx
import os

JIRA_URL = os.getenv("JIRA_URL")
AUTH = (os.getenv("EMAIL"), os.getenv("API_TOKEN"))

async def run_jql_async(jql):
    async with httpx.AsyncClient() as client:
        res = await client.post(
            f"{JIRA_URL}/rest/api/3/search",
            json={"jql": jql, "maxResults": 100},
            auth=AUTH
        )
        return res.json().get("issues", [])


async def fetch_all_queries(jql_map):
    tasks = [run_jql_async(jql) for jql in jql_map.values()]
    results = await asyncio.gather(*tasks)

    return dict(zip(jql_map.keys(), results))