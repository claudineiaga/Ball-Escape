# Will the ball escape? · A bolinha consegue escapar?

![Preview](preview.jpg)

**EN** · A tiny physics simulation in pure JavaScript (canvas + Web Audio), no libraries.
Every ball that escapes the spinning ring becomes **two**. What happens when there are 100 inside?

**PT** · Uma simulação de física em JavaScript puro (canvas + Web Audio), sem nenhuma biblioteca.
Toda bolinha que escapa do anel giratório vira **duas**. O que acontece quando chegam a 100 lá dentro?

---

## English

### How it works
- A ball bounces inside a ring that spins and has a gap (gravity + reflection on the ring's normal).
- If the ball hits the ring right at the gap, it escapes, and **two new balls** appear at the center.
- Every bounce plays a note from a musical scale; every escape plays a "pop".
- At **100 balls** inside, the ring explodes.

### Run it
Open `index.html` in any modern browser. **Click the screen to turn the sound on** (browsers only allow audio after a click).

### Tweak it
All in `script.js`:
| What | Where |
|---|---|
| Gap size | `GAP = 1` |
| Ring speed | `angle += 0.035` |
| Gravity | `b.vy += 0.3` |
| Ball speed | `9 * Math.cos(a)` / `9 * Math.sin(a)` |
| Balls needed to explode | `inside >= 100` |

---

## Português

### Como funciona
- Uma bolinha quica dentro de um anel que gira e tem uma abertura (gravidade + reflexão na normal do anel).
- Se a bolinha bate no anel bem na abertura, ela escapa, e **duas bolinhas novas** surgem no centro.
- Cada batida toca uma nota de uma escala musical; cada fuga toca um "plim".
- Com **100 bolinhas** lá dentro, o anel explode.

### Como rodar
Abra o `index.html` em qualquer navegador atual. **Clique na tela para ligar o som** (os navegadores só liberam áudio depois de um clique).

A versão com os comentários do código em português está na pasta [`pt-br/`](pt-br/).

### Como mexer
Tudo no `script.js`:
| O quê | Onde |
|---|---|
| Tamanho da saída | `GAP = 1` |
| Velocidade do anel | `angle += 0.035` |
| Gravidade | `b.vy += 0.3` |
| Velocidade das bolinhas | `9 * Math.cos(a)` / `9 * Math.sin(a)` |
| Bolinhas para explodir | `inside >= 100` |

---

## License · Licença
MIT. See [LICENSE](LICENSE).
