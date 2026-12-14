import React, {useMemo, useState} from 'react';
import {Player} from '@remotion/player';
import {renderMediaOnWeb} from '@remotion/web-renderer';
import {CHICLETE_DURATION, ChicleteEpisode} from '../remotion/compositions/ChicleteEpisode';

export const ChicleteExportPage: React.FC = () => {
 const [progress,setProgress]=useState(0); const [status,setStatus]=useState('Pronto para renderizar'); const [busy,setBusy]=useState(false);
 const fps=30; const frames=Math.ceil(CHICLETE_DURATION*fps);
 const inputProps=useMemo(()=>({}),[]);
 const render=async()=>{
  setBusy(true);setProgress(0);setStatus('Renderizando a composição do Player em MP4…');
  try{
   const {getBlob}=await renderMediaOnWeb({composition:{id:'Chiclete-Mitos-da-Vo',component:ChicleteEpisode,durationInFrames:frames,fps,width:1080,height:1920,defaultProps:inputProps},inputProps,container:'mp4',videoCodec:'h264',videoBitrate:'high',onProgress:(s)=>setProgress(Math.round(s.progress*100))});
   const blob=await getBlob();const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='e-se-bugasse-chiclete-7-anos-v3.mp4';a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);setStatus(`Download iniciado (${(blob.size/1024/1024).toFixed(1)} MB).`);
  }catch(e){setStatus(`Falha no render: ${e instanceof Error?e.message:String(e)}`)}finally{setBusy(false)}
 };
 return <main style={{minHeight:'100vh',background:'#0b1722',color:'#fff7e9',fontFamily:'Arial,sans-serif',display:'grid',gridTemplateColumns:'minmax(330px,520px) 1fr',gap:32,padding:32,alignItems:'start'}}>
  <section><div style={{fontSize:14,letterSpacing:3,color:'#39c8d5',fontWeight:800}}>E SE BUGASSE? • MITOS DA VÓ</div><h1 style={{fontSize:36,margin:'12px 0'}}>Chiclete fica 7 anos na barriga?</h1><p style={{lineHeight:1.6,color:'#d7e4e7'}}>A narração Gemini TTS e os cenários gerados no Google AI Studio estão integrados nesta composição Remotion. Prévia e exportação usam o mesmo componente.</p>
  <button disabled={busy} onClick={render} style={{padding:'16px 24px',border:0,borderRadius:14,background:'#ff6b50',color:'#fff',fontSize:18,fontWeight:900,cursor:'pointer'}}>{busy?`Renderizando ${progress}%…`:'Renderizar e baixar MP4'}</button><div style={{marginTop:15,color:'#ffd166'}}>{status}</div>
  <ul style={{lineHeight:1.8,color:'#cbd8dc',paddingLeft:20}}><li>1080 × 1920 • 30 fps</li><li>Áudio real baixado do Gemini TTS</li><li>Legenda factual; timestamps seguem estimados</li></ul><p style={{fontSize:13,color:'#aab8be'}}>O download só confirma a exportação. As auditorias visuais e de movimento ainda precisam passar antes de classificar o episódio como aprovado.</p></section>
  <div style={{display:'flex',justifyContent:'center',width:'100%'}}><Player component={ChicleteEpisode} durationInFrames={frames} compositionWidth={1080} compositionHeight={1920} fps={fps} inputProps={inputProps} style={{height:'86vh',width:'48.375vh',maxWidth:'100%',borderRadius:18,overflow:'hidden'}} controls/></div>
 </main>;
};
