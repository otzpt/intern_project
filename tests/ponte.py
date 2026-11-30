# Temperatura e humidade reais do Arduino, com CO2 e gas simulados colados a cada linha.
# Imprime a porta serie falsa; o servidor arranca com PORTA_SERIE=<essa porta>.
import os
import pty

import serial

from simulador import CO2_BASE, GAS_BASE, co2, gas

PORTA = os.getenv("PORTA_ARDUINO", "/dev/ttyACM0")

master, slave = pty.openpty()
print(os.ttyname(slave), flush=True)

n = 0
# SIMPLIFICACAO: se o Arduino for desligado o programa termina; volta a arrancar-se a mao
with serial.Serial(PORTA, 9600, timeout=8) as ser:
    while True:
        linha = ser.readline().decode(errors="replace").strip()
        if not linha:
            continue

        # so as leituras (temp,hum) levam os gases; as mensagens de erro passam iguais
        if linha.count(",") == 1:
            linha += f",{co2(CO2_BASE, n):.0f},{gas(GAS_BASE, n):.0f}"
            n += 1

        os.write(master, f"{linha}\r\n".encode())
