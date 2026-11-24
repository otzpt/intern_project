# intern_project

Um monitor simples de sensores de carro para o meu estágio: um Arduino lê os sensores, um pequeno servidor FastAPI guarda as leituras e mostra-as numa página web.

O objetivo é temperatura, humidade, CO2 e gás. Por agora só funcionam a temperatura e a humidade.

## Funcionalidades

- **Temperatura e humidade**: DHT22 no pino 2, lido de 5 em 5 s por `arduino/main/main.ino`
- **Página ao vivo**: `/live` tem uma barra lateral com quatro secções. *Ao vivo* mostra a leitura atual comparada com a média de 15 min e gráficos. *Estatísticas* mostra mínimo, média e máximo e as médias por blocos, para 15 min, 1 h, 6 h, 24 h ou 7 dias. *Dia* mostra qualquer um dos últimos 7 dias em separado. *Sistema* mostra o estado do servidor e do Arduino. Tem um botão de modo escuro que fica guardado
- **Histórico**: cada leitura válida é guardada em SQLite (`reads.db`, criada no arranque), por isso a média sobrevive a um reinício do servidor. As leituras com mais de 7 dias são apagadas
- **Volta a ligar sozinho**: se desligares o Arduino a página mostra um erro, e se o voltares a ligar recupera sem reiniciar
- **Rotas**: `/` última leitura em JSON (503 em caso de erro), `/media` média dos últimos 15 min (404 se não houver leituras), `/historico` as últimas N leituras, `/medias` médias em blocos de N minutos, `/estatisticas` estado do ambiente (quente, frio, húmido, seco, perigo ou normal), `/resumo` mínimo, média e máximo (últimos N minutos ou um período fixo), `/estado` quantas leituras há guardadas e em que estado está o Arduino, `/live` a página

## Como correr

Precisas de um Arduino com o sketch de `arduino/main/main.ino` e um DHT22 no pino 2, ligado por USB. A porta série vem da variável de ambiente `PORTA_SERIE` (por defeito `/dev/ttyACM0`), por exemplo `PORTA_SERIE=/dev/ttyUSB0 uvicorn server.main:app`.

```bash
git clone "https://github.com/otzpt/intern_project" && cd intern_project
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn server.main:app
```

Depois abre `http://127.0.0.1:8000/live`.

Em alternativa, o script `sensor` trata da `.venv` e do `uvicorn` por ti:

```bash
./sensor setup                      # so a primeira vez: cria a .venv e instala as dependencias
./sensor start                      # arranca o servidor
./sensor start --porta /dev/ttyUSB0 # com outra porta serie
./sensor status                     # mostra a ultima leitura ou o erro
```

## Testes

```bash
.venv/bin/python -m unittest -v
```

Inclui os testes das rotas (`tests/test_rotas.py`), que usam uma base de dados temporária e não precisam do servidor nem do Arduino. Com o servidor ligado, `tests/smoke_rotas.py` testa as rotas por HTTP.

## Simulador do Arduino

Para ensaiar sem hardware, `tests/simulador.py` cria uma porta série virtual e escreve nela uma leitura aleatória de 5 em 5 s (1 em 10 é `Erro a ler o DHT`). Corre-o, copia o caminho que imprime (`/dev/pts/N`) e arranca o servidor com ele:

```bash
.venv/bin/python tests/simulador.py
./sensor start --porta /dev/pts/N    # noutro terminal
```

As leituras ficam na `reads.db` como as reais. Se parares o simulador, o servidor mostra `Arduino desligado`.

## Protótipo do launcher em raylib

`launcher/prototype_2/` precisa do `raygui.h`, que não está no Git (código de terceiros, 300 KB). Descarrega-o de https://github.com/raysan5/raygui e põe-no nessa pasta. O ficheiro usado aqui é a versão 5.1-dev, por isso uma release mais antiga pode não compilar. O raylib é procurado em `~/libs/raylib/src` (ver o `Makefile`).

## Limitações

Por agora só temperatura e humidade, o CO2 e o gás ainda não estão feitos.

Não há autenticação. Por defeito o servidor só ouve em `127.0.0.1` (só este computador). Se o arrancares com `--host 0.0.0.0`, qualquer pessoa na rede pode ler os dados, por isso não o faças sem pôr autenticação primeiro.

## Documentação

- [API e base de dados](docs/api.md)
- [Hardware e protocolo série](docs/hardware.md)
- [Roadmap](docs/roadmap.md)
- [Código de conduta](CODE_OF_CONDUCT.md)

## Licença

[MIT](LICENSE)
