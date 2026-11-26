# Le as linhas que o Arduino envia. Fica fora do main.py para se poder testar.
import math


class ErroSensor(ValueError):
    """O Arduino diz que o DHT falhou a ler."""


def parse_linha(linha):
    """'21.90,39.70' -> (21.9, 39.7). Com CO2 e gas (so o simulador, por agora) sao 4 valores.
    Levanta ValueError caso a linha seja invalida."""
    # o Arduino escreve isto quando o DHT falha
    if linha.startswith("Erro a ler"):
        raise ErroSensor(linha)

    # float levanta ValueError se um campo nao for um numero
    valores = tuple(float(v) for v in linha.split(","))
    if len(valores) not in (2, 4):
        raise ValueError(f"numero de campos errado: {linha!r}")

    # nan e inf sao floats validos em Python mas nao servem como leitura
    if not all(math.isfinite(v) for v in valores):
        raise ValueError(f"valor nao finito: {linha!r}")

    return valores
