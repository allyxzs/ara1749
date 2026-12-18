# ARA 1749 — Planejador de Stand-Up Paddle

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1749 logo">

> Vento, maré e tamanho da prancha — saiba antes de entrar na água.

## O que faz

Planeja sessões de stand-up paddle a partir de distância, vento, maré (reponto/enchente/vazante), tamanho da prancha e peso do remador: velocidade de deslize, tempo e ritmo, paradas de descanso, água para levar, calorias estimadas, índice de condições e veredito vai / cautela / não vai com conselho para a volta. A página desenha a prancha em água calma com setas de vento proporcionais à previsão e traz checklist de entrada.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (offline, determinística)

```console
$ ./bin/ara1749 demo
SUP 8.0 km | board 10.5 ft | wind 9 km/h | tide flood
speed 4.4 km/h | time 1:49 | pace 13.7 min/km | breaks 1
water 0.9 L | est. 786 kcal | score 80/100 | verdict: go
```

## Como rodar

```console
./bin/ara1749 serve        # http://127.0.0.1:17490
./bin/ara1749 plan exemplo/sessao.json
./bin/ara1749 grafico assets/grafico.svg
make check
```

Só local: o servidor escuta em `127.0.0.1:17490`. Sem rede, sem telemetria, sem dependências — só a biblioteca padrão do Node.js (type stripping). A interface é trilíngue completa (seletor EN/PT/ES, preferência salva no navegador, inglês padrão).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1749","porta":17490}` · `GET /api/demo` · `POST /api/plan` com o JSON de exemplo.

## Testes

`make check` roda a suíte de testes (incluindo cobertura trilíngue de UI/READMEs), regenera o gráfico e compara byte a byte, e executa a demo e o comando principal no exemplo incluído.

## Privacidade

Tudo roda na sua máquina. Seus dados nunca saem de `127.0.0.1`; a única preferência guardada é o idioma da interface no localStorage.

## Limites honestos

Os dados da demo são fictícios e determinísticos. A velocidade é um modelo simples de deslize ajustado por vento e maré; o ritmo real depende de marola, correntezas, formato da prancha e técnica. O índice de condições é uma heurística — não enxerga rajadas offshore, tráfego de barcos nem maré virando contra você no meio da sessão.

⚠️ Isto é um apoio de planejamento, não substitui previsão local, tábua de marés nem regras da via navegável. Use leash e leve colete, reme contra o vento primeiro, avise sua rota a alguém e fique em terra quando a volta parecer duvidosa.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
