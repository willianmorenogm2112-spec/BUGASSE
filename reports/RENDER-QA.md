# QA de render — chiclete fica 7 anos na barriga?

Data: 2026-12-13 (America/Sao_Paulo)
Branch: `episode/chiclete-7-anos-20261213`

## Resultado

- MP4 em `out/chiclete-7-anos-final.mp4`: 1080×1920, 30 fps, 27,243 s, H.264 + AAC, 16.853.048 bytes.
- Reprodução integral decodificada por FFmpeg sem erros. Mesmo componente Remotion usado no Player e na exportação.
- Áudio: Gemini TTS real, voz Charon, PCM 24 kHz mono na fonte; no MP4, AAC. Loudness integrado -13,0 LUFS, LRA 4,3 LU e true peak -0,9 dBFS. Só voz; sem música/SFX, portanto não há ducking de trilha.
- `audit_animation_holds.py`: 817 quadros; 0,00% estáticos; 0 holds ≥0,5 s; 22/22 janelas móveis aprovadas; contraste global medido 28,5%.
- `audit_event_map.py qa/chiclete-event-map.json`: 29 eventos; 0 lacunas ≥3 s; 0 janelas de 6 s com menos de 2 eventos; 0 planos >4 s; 0 poses >2 s.
- Evidência visual: `qa/chiclete-contact-final.png`. Inspeção confirma ação e continuidade; revela acabamento ainda desigual.

## Limitações observadas

- Personagem vetorial sobre fundos pintados: estilos não estão suficientemente integrados. Vovó fica pequena em planos gerais; não há elenco secundário canônico adicional.
- O SFX, música e ducking previstos no padrão máximo não foram criados. A composição usa narração real e trilha sem cama musical.
- Timestamps de legenda são aproximados por cena, não alinhamento de palavras.
- Este render passa nos gates técnicos determinísticos, mas **não recebe aprovação artística/padrão máximo**.
- AI Studio não apresentou URI persistente de cada imagem nem dados de cobrança; não declarar custo cobrado.

## Arquivos e logs

- Vídeo: `out/chiclete-7-anos-final.mp4`
- Capturas: `qa/chiclete-contact-final.png`
- Mapa: `qa/chiclete-event-map.json`
- Holds: `reports/AUDIT-HOLDS.json`
- Fonte/geração: `public/episodes/chiclete/assets.json`
- Logs de build, testes, mapa e FFmpeg registrados na execução desta tarefa; build, lint e 17 testes passaram.
