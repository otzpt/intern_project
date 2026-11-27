from simulador import CO2_BASE, GAS_BASE, co2, gas


def co2_reads(base, n):
    co2_read = co2(base, n)

    if co2_read >= (base + 50):
        return 0
    else:
        return -1

def gas_reads(base, n):
    gas_read = gas(base, n)

    if gas_read >= (base + 50):
        return 0 # is_pico = true
    else:
        return -1 # it aint pico


if __name__ == "__main__":
    n_co2 = 0
    n_gas = 0
    n = 0

    while True:
        if n != 30:
            is_pico_co2 = co2_reads(CO2_BASE, n)
            is_pico_gas = gas_reads(GAS_BASE, n)

            if is_pico_co2 == 0:
                n_co2 += 1
            elif is_pico_co2 == -1:
                print("nao e pico")

            if is_pico_gas == 0:
                n_gas += 1
            elif is_pico_gas == -1:
                print("nao e pico")

            n += 1
        else:
            break
    print(f"{n_co2} ; {n_gas}")
