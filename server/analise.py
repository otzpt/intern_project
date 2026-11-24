from statistics import linear_regression, median, pstdev

JANELA_PRESO = 5
JANELA = 60  # 5 minutos a 1 leitura de 5 em 5 s; a deriva so se ve com janelas assim

# Limites medidos com tests/simulador.py (300 janelas por modo). O sensor real
# pode ter outro ruido: se houver falsos alarmes, e aqui que se calibra.
LIMITE_PICO = 6        # graus de afastamento da mediana; pico >= 10.9, ruido <= 3.8
LIMITE_DERIVA = 0.03   # pontos de humidade por leitura; deriva 0.040 a 0.059, ruido ate 0.021
LIMITE_RUIDO = 0.4     # desvio padrao da temperatura; ruido >= 0.60, normal <= 0.254

# Limites do ambiente (sala interior). Sao uma escolha minha, nao medidas: ajustar a sala real.
PERIGO_TEMP = (5, 35)    # fora disto (<= ou >=) e perigo
PERIGO_HUM = (15, 90)
FRIO = 16
QUENTE = 28
SECO = 30
HUMIDO = 70


def classificar(temperatura, humidade):
    """Estado do ambiente a partir de uma temperatura e humidade (por exemplo a media de 15 min)."""
    if (temperatura <= PERIGO_TEMP[0] or temperatura >= PERIGO_TEMP[1]
            or humidade <= PERIGO_HUM[0] or humidade >= PERIGO_HUM[1]):
        return "perigo"
    if temperatura >= QUENTE:
        return "quente"
    if temperatura <= FRIO:
        return "frio"
    if humidade >= HUMIDO:
        return "humido"
    if humidade <= SECO:
        return "seco"
    return "normal"


def analise(leituras):
    """leituras: lista de (temperatura, humidade), da mais antiga para a mais recente."""
    if len(leituras) < JANELA_PRESO:
        return "sem dados"

    ultimas = leituras[-JANELA_PRESO:]
    temps = {t for t, _ in ultimas}
    hums = {h for _, h in ultimas}
    if len(temps) == 1 and len(hums) == 1:
        return "preso"

    if len(leituras) < JANELA:
        return "sem dados"

    janela = leituras[-JANELA:]
    temps = [t for t, _ in janela]
    hums = [h for _, h in janela]

    # a ordem importa: um pico estraga a inclinacao e o desvio padrao, por isso sai primeiro
    mediana = median(temps)
    if max(abs(t - mediana) for t in temps) > LIMITE_PICO:
        return "pico"

    if abs(linear_regression(range(JANELA), hums).slope) > LIMITE_DERIVA:
        return "deriva"

    if pstdev(temps) > LIMITE_RUIDO:
        return "ruido"

    return "normal"
