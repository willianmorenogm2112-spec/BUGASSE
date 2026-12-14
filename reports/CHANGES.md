# Alterações — episódio chiclete

- Criado branch isolado `episode/chiclete-7-anos-20261213`, a partir de `daf71e1`; o clone de origem permanece intocado.
- Integrados WAV real Gemini TTS e quatro fundos gerados no Google AI Studio/Nano Banana 3; prompts/modelo e origem em `public/episodes/chiclete/assets.json`.
- Criada composição Remotion e página de exportação; Player e MP4 usam o mesmo componente.
- Corrigida a escala de entrada do Bugi que chegava a zero no primeiro quadro e a cada 54 quadros (~1,8 s), fazendo o personagem desaparecer. Ajustados props, Lua vetorial e legenda final para corresponder à narração.
- Render final em `out/chiclete-7-anos-final.mp4`; gates técnicos passaram (detalhes em `RENDER-QA.md`).
- Limitações visuais e sonoras continuam documentadas: colisão de estilos entre personagem e fundos, Vovó pequena em planos, sem SFX/música/ducking e sem aprovação artística.
- Rollback: remover os arquivos de episódio adicionados neste branch ou descartar o branch. Nenhuma migração foi aplicada ao clone original.
