def compute_rag(metrics):

    if metrics["predictability"] < 70:
        return "RED"

    if metrics["predictability"] < 85:
        return "AMBER"

    return "GREEN"