import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { BugiRemotionCharacter } from '../characters/BugiRemotionCharacter';

export const CHICLETE_DURATION = 27.23;
const shots = [
  {at:0,bg:'bg-kitchen.jpg',pose:'assustando',face:'surpreso',caption:'SETE ANOS NA BARRIGA?!'},
  {at:1.7,bg:'bg-calendar-hall.jpg',pose:'reagindo_impacto',face:'panico_divertido',caption:'A VOVÓ ABRIU O CALENDÁRIO'},
  {at:3.65,bg:'bg-calendar-hall.jpg',pose:'correndo',face:'desespero',caption:'CALMA, BUGUI'},
  {at:5.6,bg:'bg-digestive-path.jpg',pose:'investigando',face:'curioso',caption:'A GOMA NÃO SE DIGERE'},
  {at:7.55,bg:'bg-digestive-path.jpg',pose:'caminhando',face:'determinado',caption:'ELA SEGUE PELO CAMINHO'},
  {at:9.5,bg:'bg-digestive-path.jpg',pose:'apontando',face:'deslumbrado',caption:'E SAI DO CORPO'},
  {at:11.5,bg:'bg-kitchen.jpg',pose:'equilibrando',face:'curioso',caption:'ENGOLIU SEM QUERER?'},
  {at:13.4,bg:'bg-kitchen.jpg',pose:'confiante_parado',face:'confiante',caption:'GERALMENTE PASSA SEM PROBLEMA'},
  {at:15.4,bg:'bg-bottleneck-metaphor.jpg',pose:'assustando',face:'surpreso',caption:'MAS TEM UMA EXCEÇÃO RARA'},
  {at:17.3,bg:'bg-bottleneck-metaphor.jpg',pose:'agachando',face:'panico_divertido',caption:'MUITO CHICLETE + PRISÃO DE VENTRE'},
  {at:19.2,bg:'bg-calendar-hall.jpg',pose:'olhando_objeto',face:'desespero',caption:'PODE TRAVAR O INTESTINO'},
  {at:21.1,bg:'bg-calendar-hall.jpg',pose:'reagindo_impacto',face:'comico',caption:'SETE ANOS? MITO!'},
  {at:23.0,bg:'bg-kitchen.jpg',pose:'correndo',face:'surpreso',caption:'A VOVÓ VAI COBRAR ALUGUEL'},
  {at:25.0,bg:'bg-kitchen.jpg',pose:'comemorando',face:'comico',caption:'COBRANÇA EM 7 ANOS'},
] as const;

const captions: Record<string,string> = {
  'SETE ANOS NA BARRIGA?!':'#FF6B50','A VOVÓ ABRIU O CALENDÁRIO':'#FFD166','CALMA, BUGUI':'#39C8D5',
  'A GOMA NÃO SE DIGERE':'#39C8D5','ELA SEGUE PELO CAMINHO':'#FFF7E9','E SAI DO CORPO':'#39C8D5',
  'ENGOLIU SEM QUERER?':'#FFD166','GERALMENTE PASSA SEM PROBLEMA':'#FFF7E9','MAS TEM UMA EXCEÇÃO RARA':'#FF6B50',
  'MUITO CHICLETE + PRISÃO DE VENTRE':'#FF6B50','PODE TRAVAR O INTESTINO':'#FFD166','SETE ANOS? MITO!':'#39C8D5',
  'A VOVÓ VAI COBRAR ALUGUEL':'#FFD166','COBRANÇA EM 7 ANOS':'#FFF7E9'
};

const Granny: React.FC<{frame:number}> = ({frame}) => {
  const bob=Math.sin(frame/5)*9, arm=Math.sin(frame/3.7)*25;
  return <svg viewBox="0 0 330 590" style={{position:'absolute',right:14,bottom:200,width:270,height:485,overflow:'visible',filter:'drop-shadow(0 18px 10px #09131c55)'}}>
    <g transform={`translate(0 ${bob})`} stroke="#122638" strokeWidth="9" strokeLinejoin="round">
      <path d="M98 245 Q165 215 234 246 L270 466 Q163 514 61 466Z" fill="#39C8D5"/>
      <path d="M105 269 Q160 283 222 267 L226 451 Q163 482 99 451Z" fill="#FFF7E9"/>
      <path d="M112 454 L100 546 L142 546 L163 468 M166 468 L184 546 L229 546 L213 454" fill="#122638"/>
      <ellipse cx="121" cy="552" rx="39" ry="15" fill="#FF6B50"/><ellipse cx="205" cy="552" rx="39" ry="15" fill="#FF6B50"/>
      <path d={`M99 278 Q48 295 56 ${353+arm}`} fill="none" stroke="#F0C6A8" strokeWidth="25"/>
      <g transform={`rotate(${arm*.42} 230 278)`}><path d="M230 278 Q280 302 277 353" fill="none" stroke="#F0C6A8" strokeWidth="25"/><circle cx="277" cy="356" r="16" fill="#F0C6A8"/><g transform={`translate(267 324) rotate(${Math.sin(frame/4)*20})`}><path d="M0 20 Q2 -5 15 -10 Q30 -5 31 20 Q16 13 0 20Z" fill="#FF6B50" stroke="#122638" strokeWidth="7"/><path d="M2 18 Q15 8 29 18" fill="none" stroke="#FFD166" strokeWidth="5"/></g></g>
      <ellipse cx="163" cy="176" rx="86" ry="94" fill="#F0C6A8"/>
      <path d="M80 164 Q73 73 157 74 Q248 73 246 161 Q223 124 197 118 Q141 143 80 164" fill="#FFF7E9"/>
      <circle cx="163" cy="87" r="30" fill="#FFF7E9"/><path d="M91 124Q163 94 235 125" fill="none" stroke="#d8dedb" strokeWidth="9"/>
      <path d="M100 146 Q126 132 149 146 M177 146 Q198 132 222 146" fill="none" stroke="#FFF7E9" strokeWidth="14"/>
      <circle cx="132" cy="174" r="18" fill="none" stroke="#122638" strokeWidth="7"/><circle cx="195" cy="174" r="18" fill="none" stroke="#122638" strokeWidth="7"/><path d="M150 174h26"/>
      <ellipse cx="132" cy="175" rx="5" ry="8" fill="#122638" stroke="none"/><ellipse cx="195" cy="175" rx="5" ry="8" fill="#122638" stroke="none"/>
      <path d="M148 210 Q164 218 180 207" fill="none" stroke="#A4504A" strokeWidth="6"/>
      <path d="M50 342 Q31 311 19 330 Q7 355 45 369" fill="#F0C6A8"/>
      <path d="M98 301 Q163 327 229 300" fill="none" stroke="#FFD166" strokeWidth="12"/>
    </g>
  </svg>;
};

const Lua: React.FC<{frame:number}> = ({frame}) => <svg viewBox="0 0 220 220" style={{position:'absolute',top:140+Math.sin(frame/8)*12,right:90,width:164,height:164,filter:'drop-shadow(0 8px 18px #12263855)',transform:`rotate(${Math.sin(frame/18)*3}deg)`}}>
 <circle cx="110" cy="110" r="93" fill="#FFD166" stroke="#122638" strokeWidth="12"/><path d="M152 23Q93 52 91 111Q88 166 151 194Q205 164 203 109Q200 53 152 23Z" fill="#FFF7E9" opacity=".85"/>
 <path d="M91 96Q102 85 113 96 M141 96Q152 85 163 96" fill="none" stroke="#122638" strokeWidth="8" strokeLinecap="round"/>
 <circle cx="104" cy="108" r="7" fill="#122638"/><circle cx="153" cy="108" r="7" fill="#122638"/><path d="M119 139Q132 148 145 137" fill="none" stroke="#122638" strokeWidth="7" strokeLinecap="round"/>
 <circle cx="157" cy="110" r="25" fill="none" stroke="#39C8D5" strokeWidth="7"/><path d="M180 128L198 148" stroke="#39C8D5" strokeWidth="7" strokeLinecap="round"/><circle cx="164" cy="103" r="5" fill="#FFF7E9"/>
</svg>;

export const ChicleteEpisode: React.FC<{audioSrc?:string}> = ({audioSrc=staticFile('episodes/chiclete/lua-charon-gemini-3.8-flash-tts.wav')}) => {
 const frame=useCurrentFrame(); const {fps}=useVideoConfig(); const sec=frame/fps;
 let index=0; for(let i=0;i<shots.length;i++){if(shots[i].at<=sec)index=i;}
 const shot=shots[index]; const local=frame-Math.round(shot.at*fps);
 const beat=Math.floor(sec*2.2); const zoom=1.07+Math.sin(frame/17)*.025 + (index%3)*.018;
 // Keep the character present in every frame; add only a small impact overshoot.
 const enter=1+0.08*Math.exp(-Math.pow((frame%54)-7,2)/28);
 const gumT=Math.max(0,Math.min(1,sec/3.5));
 const pathT=Math.max(0,Math.min(1,(sec-5.6)/5.7));
 const pinchT=Math.max(0,Math.min(1,(sec-15.4)/5.7));
 const caption=shot.caption;
 return <AbsoluteFill style={{background:'#122638',overflow:'hidden',fontFamily:'Arial,sans-serif'}}>
  <Img src={staticFile(`episodes/chiclete/${shot.bg}`)} style={{position:'absolute',width:'100%',height:'100%',objectFit:'cover',transform:`scale(${zoom}) translateX(${Math.sin(frame/13)*1.5}%)`,filter:'saturate(1.05)'}}/>
  <AbsoluteFill style={{background:'linear-gradient(180deg,#12263818 15%,#12263800 50%,#09131caa 100%)'}}/>
  <div style={{position:'absolute',top:175,left:50,fontWeight:900,fontSize:26,letterSpacing:4,color:'#FFF7E9',textShadow:'0 3px 10px #09131c'}}>MITOS DA VÓ <span style={{color:'#FFD166'}}>•</span></div>
  <Lua frame={frame}/>
  {sec<5||sec>21.5?<Granny frame={frame}/>:null}
  <div style={{position:'absolute',left:sec<5?125:245,bottom:-360,width:610,height:1085,transformOrigin:'center bottom',transform:`translateY(${Math.sin(frame/4+beat)*8}px) scale(${1.8*enter})`}}>
   <BugiRemotionCharacter pose={sec>=27?'assustando':shot.pose} expression={sec>=27?'surpreso':shot.face} frameInScene={local} fps={fps} speechIntensity={0}/>
  </div>
  {sec<3.5&&<div style={{position:'absolute',left:500+gumT*250,top:1100-330*Math.sin(Math.PI*gumT),width:65,height:42,borderRadius:'50%',background:'#FF6B50',border:'7px solid #FFF7E9',boxShadow:'0 10px 0 #122638',transform:`rotate(${frame*8}deg) scale(${1-.12*Math.sin(Math.PI*gumT)})`}}/>}
  {sec>=5.6&&sec<11.3&&<div style={{position:'absolute',left:870-610*pathT,top:520+900*pathT,width:55,height:36,borderRadius:'50%',background:'#FFD166',border:'6px solid #FF6B50',boxShadow:'0 0 25px #ffd166aa',transform:`rotate(${frame*7}deg)`}}/>}
  {sec>=15.4&&sec<21.1&&<div style={{position:'absolute',left:440+60*Math.sin(Math.PI*pinchT),top:1050+18*Math.sin(frame/2),width:58-12*Math.sin(Math.PI*pinchT),height:38+8*Math.sin(Math.PI*pinchT),borderRadius:'50%',background:'#FF6B50',border:'6px solid #FFF7E9',transform:`rotate(${frame*5}deg)`}}/>}
  <div style={{position:'absolute',top:290,left:55,right:55,textAlign:'center',fontSize:52,fontWeight:1000,lineHeight:1.08,color:captions[caption],textShadow:'0 4px #122638,4px 0 #122638,-4px 0 #122638,0 -4px #122638,0 8px 18px #0009',transform:`scale(${1+Math.sin(frame/3)*.018})`}}>{caption}</div>
  {sec>=15.4&&sec<21.1&&<div style={{position:'absolute',top:410,left:80,right:80,textAlign:'center',fontSize:30,fontWeight:900,letterSpacing:2,color:'#FFF7E9',textShadow:'0 3px 8px #000',background:'#FF6B50',padding:'12px 14px',borderRadius:18}}>OBSTRUÇÃO: RARA</div>}
  <div style={{position:'absolute',right:50,top:226,width:22,height:22,borderRadius:20,background:'#FFD166',transform:`scale(${.75+Math.abs(Math.sin(frame/3))*.6})`}}/>
  <Audio src={audioSrc} volume={1}/>
 </AbsoluteFill>;
};
