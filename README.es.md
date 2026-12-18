# ARA 1749 — Planificador de Stand-Up Paddle

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1749 logo">

> Viento, marea y largo de tabla — sábelo antes de entrar al agua.

## Qué hace

Planifica sesiones de stand-up paddle desde distancia, viento, marea (repunte/creciente/bajante), largo de tabla y peso del remero: velocidad de deslizamiento, tiempo y ritmo, paradas de descanso, agua para llevar, calorías estimadas, índice de condiciones y veredicto adelante / precaución / no salir con consejo para el regreso. La página dibuja la tabla en agua calma con flechas de viento según el pronóstico e incluye lista de entrada.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (offline, determinista)

```console
$ ./bin/ara1749 demo
SUP 8.0 km | board 10.5 ft | wind 9 km/h | tide flood
speed 4.4 km/h | time 1:49 | pace 13.7 min/km | breaks 1
water 0.9 L | est. 786 kcal | score 80/100 | verdict: go
```

## Cómo ejecutarlo

```console
./bin/ara1749 serve        # http://127.0.0.1:17490
./bin/ara1749 plan exemplo/sessao.json
./bin/ara1749 grafico assets/grafico.svg
make check
```

Solo local: el servidor escucha en `127.0.0.1:17490`. Sin red, sin telemetría, sin dependencias — solo la biblioteca estándar de Node.js (type stripping). La interfaz es trilingüe completa (selector EN/PT/ES, preferencia guardada en el navegador, inglés por defecto).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1749","porta":17490}` · `GET /api/demo` · `POST /api/plan` con el JSON de ejemplo.

## Pruebas

`make check` ejecuta la suite de pruebas (incluida la cobertura trilingüe de UI/README), regenera el gráfico y lo compara byte a byte, y corre la demo y el comando principal con el ejemplo incluido.

## Privacidad

Todo corre en tu máquina. Tus datos nunca salen de `127.0.0.1`; la única preferencia guardada es el idioma de la interfaz en localStorage.

## Límites honestos

Los datos de la demo son ficticios y deterministas. La velocidad es un modelo simple de deslizamiento ajustado por viento y marea; el ritmo real depende del oleaje, las corrientes, la forma de la tabla y la técnica. El índice de condiciones es una heurística: no ve rachas offshore, tráfico de botes ni una marea que gira en tu contra a mitad de sesión.

⚠️ Esto es una ayuda de planificación, no sustituye el pronóstico local, las tablas de marea ni las normas de la vía navegable. Usa leash y lleva chaleco, rema contra el viento primero, avisa tu ruta a alguien y quédate en tierra cuando el regreso parezca dudoso.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
