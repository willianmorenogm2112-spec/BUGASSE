# Auditoria do episódio — chiclete

## Executado

- Revisado o clone existente e trabalhado em worktree separado no branch `episode/chiclete-7-anos-20261213` (base `daf71e1`).
- Identificada e corrigida a escala do Bugi que zerava periodicamente. Revisados o Player e a exportação Remotion; ambos usam a mesma composição.
- Produzidos roteiro factual, narração Gemini TTS real e quatro fundos Nano Banana 3 no Google AI Studio.
- Rodados `npm run lint` (passou), `npm test` (17/17 passaram), `npm run build` (passou com avisos Vite de bundle/config), auditoria de eventos e gate Zero-Holds.
- MP4 decodificado integralmente sem erro. Evidências e limitações em `RENDER-QA.md`.

## Fatos, fontes e limites

- O roteiro diz que a base da goma não é digerida, geralmente passa pelo sistema digestivo, e que obstrução é rara e associada a grandes quantidades, especialmente em crianças com constipação.
- Fontes consultadas: [Mayo Clinic](https://www.mayoclinic.org/diseases-conditions/indigestion/expert-answers/digestive-system/faq-20058446) e [McGill University](https://www.mcgill.ca/oss/article/you-asked/what-happens-when-you-swallow-chewing-gum).
- Simplificação: “geralmente passa sem problema” não deve ser lido como garantia clínica individual; ingestão de grandes quantidades ou sintomas exigem orientação médica.
- Sem SFX/música/ducking e sem aprovação artística. Os gates determinísticos não avaliam coerência de estilo ou qualidade de atuação.
- Custos do AI Studio não foram verificados; nenhuma cobrança é afirmada.

## Evidência

- `qa/chiclete-event-map.json`, `reports/AUDIT-HOLDS.json`, `qa/chiclete-contact-final.png`, `public/episodes/chiclete/assets.json`, `out/chiclete-7-anos-final.mp4`.
