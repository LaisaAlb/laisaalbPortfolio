# Recorte do retrato

- Ferramenta: `image_gen.imagegen`, modo integrado de edição (`background-extraction`).
- Original preservado: `src/assets/images/laisaFoto1.png`.
- Resultado salvo no projeto: `public/media/laisa-cutout.png`.
- Versão servida pelo site: `public/media/laisa-cutout.webp`, reencodificada com Sharp (qualidade 88), mantendo as dimensões e a transparência, sem novas alterações na composição.
- Dimensões: 940 × 1674, PNG RGBA com transparência real (canal alfa confirmado).
- Uso: apresentação inicial e página Sobre mim, por meio de `src/components/Portrait.jsx`.
- Direção solicitada: remover o cenário e manter a pessoa; sem fundos decorativos, moldura, brilho ou animação contínua.

## Prompt utilizado

```text
Use case: background-extraction. Edit target: the attached real portrait photo of Laísa Albuquerque. Remove ONLY the environment/background (window, sky, building, interior) to make a precise photographic cutout of the same woman on a genuinely transparent alpha background, for use directly on a dark personal website. Preserve her exact identity, face, expression, curly hair and fine hair edges, skin tone and texture, body, pose, white sleeveless blouse, jewelry, original natural lighting, and all foreground details. Do not retouch, beautify, redraw, restyle or change the person. Keep the original vertical portrait framing and the original bottom crop of the torso. No new body parts, no background, no solid rectangle, no fake checkerboard, no glow, no outline, no typography, no graphic elements. Output a clean transparent PNG cutout.
```
