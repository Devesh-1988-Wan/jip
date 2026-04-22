import requests

def ai_insight(metrics, project_type):

    prompt = f"""
    Project Type: {project_type}
    Metrics: {metrics}

    Give concise:
    - Executive Summary
    - Risks
    - Actions
    """

    res = requests.post("http://localhost:11434/api/generate", json={
        "model": "llama3",
        "prompt": prompt,
        "stream": False
    })

    return res.json()["response"]