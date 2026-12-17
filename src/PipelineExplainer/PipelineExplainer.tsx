import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';

const sky = '#8ed8f5';
const green = '#79c94d';
const dark = '#26344a';

const Caption: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{position:'absolute',bottom:150,left:35,right:35,textAlign:'center',fontFamily:'Arial, sans-serif',fontSize:48,fontWeight:900,color:'white',letterSpacing:-1,lineHeight:1.12,textShadow:'-3px -3px 0 #26344a,3px -3px 0 #26344a,-3px 3px 0 #26344a,3px 3px 0 #26344a,0 6px 0 #26344a'}}>{children}</div>
);

const Background: React.FC<{night?: boolean}> = ({night=false}) => (
  <>
    <rect width="360" height="640" fill={night?'#d8bd88':sky}/>
    {!night && <><circle cx="292" cy="90" r="43" fill="#ffe77a"/><path d="M30 125 Q48 92 80 119 Q110 85 137 122 Q160 143 128 150 H48 Q20 149 30 125" fill="white" opacity=".9"/></>}
    <path d="M0 285 Q95 220 180 280 Q270 215 360 275 V640 H0Z" fill={night?'#c69b60':'#a3dc75'}/>
    <path d="M0 355 Q90 315 180 350 Q270 310 360 350 V640 H0Z" fill={night?'#b58b55':green}/>
    {Array.from({length:26}).map((_,i)=><circle key={i} cx={(i*53)%360} cy={380+(i*31)%240} r="2.5" fill={night?'#80613c':'#5eaa43'} opacity=".7"/>)}
  </>
);

const Factory: React.FC<{x?:number,y?:number,scale?:number}> = ({x=245,y=220,scale=1}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect x="0" y="45" width="85" height="55" fill="#d77c45" stroke={dark} strokeWidth="3"/>
    <path d="M0 45 L22 30 L22 45 L43 30 L43 45 L65 30 L85 45" fill="#e69b57" stroke={dark} strokeWidth="3"/>
    <rect x="12" y="-5" width="13" height="50" fill="#a65a42" stroke={dark} strokeWidth="3"/><rect x="57" y="8" width="13" height="37" fill="#a65a42" stroke={dark} strokeWidth="3"/>
    <path d="M17 -8 Q3 -25 20 -37 Q8 -52 27 -61" fill="none" stroke="#fff" strokeWidth="7" opacity=".7"/>
    <rect x="12" y="63" width="15" height="19" fill="#ffe6a3"/><rect x="42" y="63" width="15" height="19" fill="#ffe6a3"/>
  </g>
);

const Worker: React.FC<{x:number,y:number,scale?:number,arm?:number}> = ({x,y,scale=1,arm=0}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle cx="0" cy="0" r="25" fill="#ffe0bd" stroke={dark} strokeWidth="3"/>
    <path d="M-25 -4 Q-18 -39 10 -27 Q29 -20 25 -4 L-25 -4" fill="#202a39"/>
    <circle cx="-8" cy="0" r="3.5" fill={dark}/><circle cx="9" cy="0" r="3.5" fill={dark}/><path d="M-8 12 Q0 20 9 12" fill="none" stroke={dark} strokeWidth="3" strokeLinecap="round"/>
    <path d="M-19 27 L-27 90 L27 90 L19 27Z" fill="#f4b83f" stroke={dark} strokeWidth="3"/>
    <path d={`M-18 43 L-42 ${57+arm}`} stroke={dark} strokeWidth="8" strokeLinecap="round"/><path d={`M18 43 L42 ${57-arm}`} stroke={dark} strokeWidth="8" strokeLinecap="round"/>
    <path d="M-12 90 L-16 125 M12 90 L16 125" stroke={dark} strokeWidth="8" strokeLinecap="round"/><path d="M-27 127 H-9 M9 127 H27" stroke={dark} strokeWidth="9" strokeLinecap="round"/>
  </g>
);

const Pipe: React.FC<{path:string, hot?:boolean, width?:number}> = ({path,hot=false,width=17}) => (
  <g><path d={path} fill="none" stroke="#526477" strokeWidth={width+7} strokeLinecap="round" strokeLinejoin="round"/><path d={path} fill="none" stroke={hot?'#e7a0a0':'#dce8ef'} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"/><path d={path} fill="none" stroke="white" strokeWidth="3" opacity=".8" strokeLinecap="round"/></g>
);

const SceneIntro: React.FC = () => {
 const f=useCurrentFrame(); const {fps}=useVideoConfig(); const pop=spring({frame:f, fps, config:{damping:12}});
 return <AbsoluteFill><svg viewBox="0 0 360 640" width="100%" height="100%"><Background/><Factory/><Pipe path="M0 485 L360 485"/><Worker x={105} y={350+Math.sin(f/8)*3} scale={1.05} arm={Math.sin(f/8)*12}/></svg><div style={{position:'absolute',top:70,left:20,right:20,textAlign:'center',font:'900 39px Arial',color:'#fff',textShadow:'3px 4px #26344a',transform:`scale(${pop})`}}>WHY STRAIGHT<br/>PIPELINES DON'T WORK</div><Caption>It seems simple: just connect the factory!</Caption></AbsoluteFill>
};

const SceneStraight: React.FC = () => {
 const f=useCurrentFrame(); const heat=interpolate(f,[0,70],[0,1],{extrapolateRight:'clamp'});
 return <AbsoluteFill><svg viewBox="0 0 360 640" width="100%" height="100%"><Background/><Factory x={245} y={210}/><Pipe path="M20 470 L340 470" hot={heat>.4}/>{[0,1,2,3,4].map(i=><g key={i} opacity={heat}><path d={`M${55+i*60} 430 l-8 -22 m8 22 l8 -22`} stroke="#e75c4c" strokeWidth="4" fill="none"/></g>)}<Worker x={75} y={350}/><text x="180" y="535" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#fff" stroke={dark} strokeWidth="4" paintOrder="stroke">HOT PIPE = EXPANSION</text></svg><Caption>When it heats up, the metal expands.</Caption></AbsoluteFill>
};

const SceneZigzag: React.FC = () => {
 const f=useCurrentFrame(); const wiggle=Math.sin(f/9)*5;
 return <AbsoluteFill><svg viewBox="0 0 360 640" width="100%" height="100%"><Background/><Factory x={250} y={205}/><Pipe path={`M5 470 L80 470 Q100 ${470-85-wiggle} 130 385 Q160 300 190 385 Q220 470 250 470 L355 470`} width={18}/>{[75,130,190,250].map((x,i)=><g key={i}><circle cx={x} cy={470-(i===1||i===2?80:0)} r="5" fill="#e75c4c"/></g>)}<Worker x={75} y={335} arm={wiggle}/></svg><Caption>A zigzag gives the pipe room to move.</Caption></AbsoluteFill>
};

const SceneFarm: React.FC = () => {
 const f=useCurrentFrame(); const x=interpolate(f,[0,150],[390,-80],{extrapolateRight:'clamp'});
 return <AbsoluteFill><svg viewBox="0 0 360 640" width="100%" height="100%"><Background/><Factory x={255} y={215}/><Pipe path="M0 475 L95 475 Q125 475 145 435 L180 390 L220 435 Q240 475 270 475 L360 475"/><g transform={`translate(${x} 430)`}><ellipse cx="0" cy="0" rx="34" ry="22" fill="#fff" stroke={dark} strokeWidth="3"/><circle cx="28" cy="-17" r="17" fill="#fff" stroke={dark} strokeWidth="3"/><path d="M16 -28 l-8 -12 16 7 M37 -29 l12 -9 -4 17" fill="#fff" stroke={dark} strokeWidth="3"/><ellipse cx="-12" cy="-5" rx="12" ry="8" fill="#26344a"/><circle cx="34" cy="-19" r="2.5" fill={dark}/><path d="M-20 17 v25 M14 17 v25" stroke={dark} strokeWidth="5"/></g><Worker x={75} y={340}/></svg><Caption>Flexible bends help protect the pipeline.</Caption></AbsoluteFill>
};

const SceneBurst: React.FC = () => {
 const f=useCurrentFrame(); const s=spring({frame:f,fps:30,config:{damping:9}});
 return <AbsoluteFill><svg viewBox="0 0 360 640" width="100%" height="100%"><Background/><Factory x={245} y={215}/><Pipe path="M0 475 L100 475 L180 475 L260 475 L360 475" hot/><path d="M180 420 L190 445 L220 430 L210 460 L245 465 L215 485 L230 515 L195 500 L180 530 L165 500 L130 510 L145 480 L115 460 L150 450 L145 420 L175 440Z" fill="#f5a623" stroke="#9c3d32" strokeWidth="5" transform={`translate(180 475) scale(${s}) translate(-180 -475)`}/><Worker x={75} y={340}/><text x="180" y="180" textAnchor="middle" fontSize="48" fontWeight="900" fill="#fff" stroke="#26344a" strokeWidth="6" paintOrder="stroke">BURST!</text></svg><Caption>Without room to expand, stress builds up!</Caption></AbsoluteFill>
};

export const PipelineExplainer: React.FC = () => (
 <AbsoluteFill style={{backgroundColor:'#8ed8f5',fontFamily:'Arial, sans-serif'}}>
  <Sequence from={0} durationInFrames={360}><SceneIntro/></Sequence>
  <Sequence from={360} durationInFrames={420}><SceneStraight/></Sequence>
  <Sequence from={780} durationInFrames={420}><SceneZigzag/></Sequence>
  <Sequence from={1200} durationInFrames={360}><SceneFarm/></Sequence>
  <Sequence from={1560} durationInFrames={240}><SceneBurst/></Sequence>
 </AbsoluteFill>
);
