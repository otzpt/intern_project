import random
import unittest

from server.analise import analise, classificar
from tests.simulador import MODOS


def gerar(modo, quantas):
    return [tuple(round(v, 1) for v in MODOS[modo](22.0, 60.0, n)) for n in range(quantas)]


class TestAnalise(unittest.TestCase):
    def setUp(self):
        random.seed(42)

    def test_preso(self):
        self.assertEqual(analise(gerar("preso", 5)), "preso")

    def test_normal(self):
        self.assertEqual(analise(gerar("normal", 60)), "normal")

    def test_ruido(self):
        self.assertEqual(analise(gerar("ruido", 60)), "ruido")

    def test_pico(self):
        self.assertEqual(analise(gerar("pico", 60)), "pico")

    def test_deriva(self):
        self.assertEqual(analise(gerar("deriva", 60)), "deriva")

    def test_poucas_leituras(self):
        self.assertEqual(analise(gerar("preso", 4)), "sem dados")

    def test_so_o_preso_se_decide_com_menos_de_60(self):
        self.assertEqual(analise(gerar("pico", 20)), "sem dados")

    def test_deixa_de_estar_preso(self):
        leituras = gerar("preso", 5) + [(23.0, 60.0)]
        self.assertNotEqual(analise(leituras), "preso")

    def test_varias_sementes(self):
        # os limites tem margem curta em alguns modos: confirma que nao dependem da semente 42
        for semente in range(50):
            random.seed(semente)
            for modo in ("preso", "normal", "ruido", "pico", "deriva"):
                with self.subTest(semente=semente, modo=modo):
                    self.assertEqual(analise(gerar(modo, 60)), modo)


class TestClassificar(unittest.TestCase):
    def test_estados(self):
        casos = [
            ((22, 50), "normal"),
            ((30, 50), "quente"),
            ((12, 50), "frio"),
            ((22, 80), "humido"),
            ((22, 20), "seco"),
            ((40, 50), "perigo"),
            ((3, 50), "perigo"),
            ((22, 95), "perigo"),
            ((22, 10), "perigo"),
            ((30, 95), "perigo"),  # perigo ganha a quente e a humido
        ]
        for (t, h), esperado in casos:
            with self.subTest(t=t, h=h):
                self.assertEqual(classificar(t, h), esperado)

    def test_o_valor_do_simulador_e_normal(self):
        self.assertEqual(classificar(22.0, 60.0), "normal")


if __name__ == "__main__":
    unittest.main()
