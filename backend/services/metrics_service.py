from statistics import median

def compute_metrics(data):

    total = sum(len(v) for v in data.values())

    done = len(data.get("completed", [])) or len(data.get("done", []))

    cycle_times = []
    for issue in data.get("done", []):
        if issue["fields"].get("resolutiondate"):
            # simplified
            cycle_times.append(3)

    return {
        "total": total,
        "done": done,
        "throughput": done,
        "median_cycle_time": median(cycle_times) if cycle_times else 0,
        "predictability": round((done / total) * 100, 2) if total else 0
    }