import os
import sqlite3
import tempfile
import unittest
from contextlib import closing

from fastapi.testclient import TestClient

from server import database as db
from server import main


class TestRotas(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.addCleanup(self.dir.cleanup)

        db.DB = os.path.join(self.dir.name, "teste.db")
        db.init_db()

        # a thread de leitura nao corre aqui, por isso o estado do Arduino e o que o teste puser
        guardada = main.ultima
        self.addCleanup(setattr, main, "ultima", guardada)

        # sem `with`, o TestClient nao corre o lifespan (nem a thread, nem a porta serie)
        self.client = TestClient(main.app)

    def test_estado_sem_leituras(self):
        r = self.client.get("/estado")
        self.assertEqual(r.status_code, 200)
        d = r.json()
        self.assertEqual(d["leituras"], 0)
        self.assertIsNone(d["primeira"])
        self.assertIsNone(d["ultima_leitura"])

    def test_estado_mostra_o_erro_do_arduino(self):
        main.ultima = {"erro": "Arduino desligado. A tentar de novo... "}
        r = self.client.get("/estado")
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r.json()["arduino"], "Arduino desligado. A tentar de novo... ")

    def test_raiz_com_leitura(self):
        main.ultima = {"temperatura": 22.5, "humidade": 40.1}
        r = self.client.get("/")
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r.json(), {"temperatura": 22.5, "humidade": 40.1})

    def test_raiz_com_erro_da_503(self):
        main.ultima = {"erro": "sensor DHT sem leitura valida"}
        r = self.client.get("/")
        self.assertEqual(r.status_code, 503)
        self.assertEqual(r.json()["detail"], "sensor DHT sem leitura valida")

    def test_media_sem_leituras_da_404(self):
        self.assertEqual(self.client.get("/media").status_code, 404)

    def test_media_com_leituras(self):
        db.guardar(20.0, 40.0)
        db.guardar(22.0, 50.0)
        r = self.client.get("/media")
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r.json(), {"temperatura": 21.0, "humidade": 45.0})

    def test_historico_vazio(self):
        r = self.client.get("/historico")
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r.json(), [])

    def test_historico_devolve_as_leituras_guardadas(self):
        db.guardar(20.0, 40.0)
        db.guardar(22.0, 50.0)
        r = self.client.get("/historico?n=10")
        self.assertEqual([x["temperatura"] for x in r.json()], [20.0, 22.0])

    def test_historico_n_fora_dos_limites_da_422(self):
        self.assertEqual(self.client.get("/historico?n=0").status_code, 422)
        self.assertEqual(self.client.get("/historico?n=1001").status_code, 422)

    def test_medias_passo_que_nao_divide_60_da_422(self):
        self.assertEqual(self.client.get("/medias?passo=7").status_code, 422)
        self.assertEqual(self.client.get("/medias?passo=0").status_code, 422)

    def test_resumo_sem_leituras_da_404(self):
        self.assertEqual(self.client.get("/resumo").status_code, 404)

    def test_estatisticas_sem_leituras_da_404(self):
        self.assertEqual(self.client.get("/estatisticas").status_code, 404)

    def test_estatisticas_diz_o_estado(self):
        db.guardar(30.0, 50.0)
        db.guardar(32.0, 50.0)
        r = self.client.get("/estatisticas")
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r.json(), {"temperatura": 31.0, "humidade": 50.0, "estado": "quente"})

    def test_analise_sem_leituras(self):
        r = self.client.get("/analise")
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r.json(), {"leituras": 0, "sensor": "sem dados"})

    def test_analise_sensor_preso(self):
        for _ in range(5):
            db.guardar(22.0, 60.0)
        self.assertEqual(self.client.get("/analise").json(), {"leituras": 5, "sensor": "preso"})

    def test_analise_olha_para_as_leituras_mais_recentes(self):
        for i in range(55):
            db.guardar(22.0 + i % 2 / 10, 60.0)
        for _ in range(5):
            db.guardar(25.0, 55.0)
        self.assertEqual(self.client.get("/analise").json()["sensor"], "preso")

    def test_gases_so_traz_leituras_com_sensor(self):
        db.guardar(22.0, 60.0)
        db.guardar(22.0, 60.0, 612.0, 150.0)
        dados = self.client.get("/gases").json()
        self.assertEqual([(d["co2"], d["gas"]) for d in dados], [(612.0, 150.0)])

    def test_base_de_dados_antiga_ganha_as_colunas(self):
        with closing(sqlite3.connect(db.DB)) as con:
            con.executescript(
                "DROP TABLE reads; CREATE TABLE reads (id INTEGER PRIMARY KEY, temperatura REAL NOT NULL, "
                "humidade REAL NOT NULL, hora TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);"
                "INSERT INTO reads (temperatura, humidade) VALUES (20, 50);"
            )
        db.init_db()
        db.init_db()  # correr outra vez nao pode falhar
        db.guardar(21.0, 51.0, 600.0, 150.0)
        self.assertEqual(len(db.ultimas(10)), 2)
        self.assertEqual(len(db.ultimos_gases()), 1)

    def test_rota_que_nao_existe_da_404(self):
        self.assertEqual(self.client.get("/nada").status_code, 404)


if __name__ == "__main__":
    unittest.main()
