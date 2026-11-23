import random
import unittest

from server.analise import analise
from tests.simulador import MODOS


def gerar(modo, quantas):
    return [tuple(round(v, 1) for v in MODOS[modo](22.0, 60.0, n)) for n in range(quantas)]


class TestAnalise(unittest.TestCase):
    def setUp(self):
        random.seed(42)

    def test_preso(self):
        self.assertEqual(analise(gerar("preso", 5)), "preso")

    def test_normal_nao_e_preso(self):
        self.assertNotEqual(analise(gerar("normal", 20)), "preso")

    def test_poucas_leituras(self):
        self.assertEqual(analise(gerar("preso", 4)), "sem dados")

    def test_deixa_de_estar_preso(self):
        leituras = gerar("preso", 5) + [(23.0, 60.0)]
        self.assertNotEqual(analise(leituras), "preso")


if __name__ == "__main__":
    unittest.main()
