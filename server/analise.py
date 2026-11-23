JANELA_PRESO = 5


def analise(leituras):
    """leituras: lista de (temperatura, humidade), da mais antiga para a mais recente."""
    if len(leituras) < JANELA_PRESO:
        return "sem dados"

    ultimas = leituras[-JANELA_PRESO:]
    temps = {t for t, _ in ultimas}
    hums = {h for _, h in ultimas}

    if len(temps) == 1 and len(hums) == 1:
        return "preso"

    return "normal"  # por agora; pico, deriva e ruido vem a seguir
