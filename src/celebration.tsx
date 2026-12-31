import { memo, useEffect, useState, type CSSProperties } from 'react';
import { Star } from 'lucide-react';

export const animation = { sparks: 220, radius: 47, trail: 14, glow: 2.8, shimmer: 3.8, confetti: 15, confettiMin: 12, confettiMax: 20, dust: 25, categoryDust: 14, questionDust: 7, dustSize: 3, pendulum: 1, pendulumAngle: 8, balloon: 8, balloonMax: 12, balloonAmplitude: 5, starMin: 5, starMax: 8, starAngle: 4, yearShimmer: 12, crystalShimmer: 6, backgroundCycle: 20, distantMin: 15, distantMax: 25, corePulse: 5, sparkTwinkle: 3.5, countdown: 3, drop: 3000, selection: 320 };
const style = (values: Record<string, string | number>) => values as CSSProperties;
const random = (i: number) => ((Math.sin(i * 127.1 + 311.7) * 43758.5453) % 1 + 1) % 1;

export const Firework = memo(function Firework({ seed = 0 }: { seed?: number }) {
  const layers = Array.from({ length: 5 }, () => ({ trails: '', dots: '', twinkles: '' }));
  for (let i = 0; i < animation.sparks; i++) {
    const angle = i * 2.399963 + seed;
    const radius = 5 + random(i + seed) * animation.radius;
    const start = Math.max(1, radius - 2 - random(i + 72) * animation.trail);
    const point = (distance: number) => `${(55 + Math.cos(angle) * distance).toFixed(2)} ${(55 + Math.sin(angle) * distance).toFixed(2)}`;
    const layer = layers[Math.min(4, Math.floor(5 * (1 - radius / 60) * (.6 + random(i + 99) * .4)))];
    layer.trails += `M${point(start)}L${point(radius)}`;
    layer.dots += `M${point(radius)}l.08 0`;
    if (i % 11 === 0) layer.twinkles += `M${point(radius * .75)}l.08 0`;
  }
  return <svg className="firework-art" viewBox="0 0 110 110" aria-hidden="true" style={style({ '--spark-glow': `${animation.glow}px`, '--shimmer': `${animation.shimmer + random(seed+33)*2}s`, '--spark-delay':`${-random(seed+22)*5}s`, '--core-pulse':`${animation.corePulse + random(seed+8)*2}s`, '--spark-twinkle':`${animation.sparkTwinkle}s` })}>
    <g fill="none" stroke="currentColor" strokeLinecap="round">
      {layers.map((layer,index)=><g key={index} opacity={.52 + index*.12}>
        <path d={layer.trails} strokeWidth={.55+index*.17}/>
        <path d={layer.dots} strokeWidth={.85+index*.16}/>
        <path className="spark-twinkle" d={layer.twinkles} strokeWidth={1.15} style={{animationDelay:`${-random(index+seed+14)*4}s`}}/>
      </g>)}
    </g>
    <g className="firework-core"><circle cx="55" cy="55" r="8" fill="currentColor" opacity=".38"/><circle cx="55" cy="55" r="4.6" fill="#fffdf5"/><circle cx="55" cy="55" r="2.2" fill="white"/></g>
  </svg>;
});

export function Clock({ midnight = false, grandfather = false }: { midnight?: boolean; grandfather?: boolean }) {
  return <div className={`clock ${grandfather ? 'grandfather' : 'midnight-clock'}`} aria-hidden="true">
    <div className="clock-face"><svg viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="47" fill="#080f23" stroke="#f2d17a" strokeWidth="1.5"/>
      <circle cx="50" cy="50" r="45" fill="none" stroke="#8c723f" strokeWidth=".5"/>
      {Array.from({length:60}, (_, i) => { const a = i*Math.PI/30; const r = i % 5 === 0 ? 40 : 43; return <line key={i} x1={50+Math.sin(a)*r} y1={50-Math.cos(a)*r} x2={50+Math.sin(a)*45} y2={50-Math.cos(a)*45} stroke="#e0bf68" strokeWidth={i%5===0 ? 1 : .45}/>; })}
      {Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return <text key={i} x={50 + Math.sin(a) * 33} y={53 - Math.cos(a) * 33} textAnchor="middle" fill="#f7dfa1" fontSize="8.2" fontFamily="Georgia">{['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][i]}</text>; })}
      <g className="clock-hand minute" style={{transform:`rotate(${midnight ? 0 : -6}deg)`}}><path d="M50 55V16" stroke="#f2d17a" strokeWidth="2" strokeLinecap="round"/></g>
      <g className="clock-hand hour" style={{transform:`rotate(${midnight ? 0 : -.5}deg)`}}><path d="M50 55V27" stroke="#d4af37" strokeWidth="3" strokeLinecap="round"/></g>
      {grandfather && <g className="second-hand"><path d="M50 57V13" stroke="#d4af37" strokeWidth=".65"/><circle cx="50" cy="50" r="1.5" fill="#fff4dc"/></g>}
      <circle cx="50" cy="50" r="3" fill="#f2d17a"/>
      <path d="M19 28Q35 8 62 13" fill="none" stroke="#fff7d4" strokeWidth="3" opacity=".11" strokeLinecap="round"/>
    </svg></div>
    {grandfather && <div className="pendulum-case"><div className="pendulum" style={style({ '--pendulum-speed': `${animation.pendulum}s`, '--pendulum-angle':`${animation.pendulumAngle}deg` })}><i/></div></div>}
  </div>;
}

export function BallDrop({ dropping = false, finished = false }: { dropping?: boolean; finished?: boolean }) {
  return <div className="ball-drop" aria-hidden="true" style={style({ '--drop-duration': `${animation.drop}ms`, '--crystal-speed': `${animation.crystalShimmer}s` })}>
    <svg className="tower-lattice" viewBox="0 0 120 180" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="lattice-metal"><stop stopColor="#78663e"/><stop offset=".45" stopColor="#fff3c4"/><stop offset=".65" stopColor="#bca36e"/><stop offset="1" stopColor="#624b2a"/></linearGradient></defs>
      <g fill="none" stroke="url(#lattice-metal)"><path d="M43 5L27 174M77 5L93 174M54 5L47 174M66 5L73 174" strokeWidth="3"/>
        {Array.from({length:7},(_,i)=>{const y=8+i*23;const inset=43-i*2.4;return <path key={i} d={`M${inset} ${y}H${120-inset}M${inset} ${y}L${122-inset+2.4} ${y+23}M${120-inset} ${y}L${inset-2.4} ${y+23}`} strokeWidth="1.7"/>;})}
      </g><path d="M18 174H102L108 179H12Z" fill="url(#lattice-metal)"/>
      <path d="M60 0V174" stroke="#f8e7b4" strokeWidth="1" opacity=".8"/>
    </svg>
    <div className={`crystal-track ${dropping || finished ? 'descending' : ''}`}><div className="crystal-ball">{Array.from({length:72}, (_, i) => <i key={i} style={style({ opacity: .45 + random(i) * .55, '--facet-delay': `${-random(i+31)*animation.crystalShimmer}s` })}/>)}</div></div>
  </div>;
}

function BalloonTower({ side }: { side: string }) {
  const seed = side === 'left' ? 17 : 48;
  const balloons = Array.from({length: 30}, (_, i) => {
    const level = Math.floor(i/3), small = i % 5 === 0;
    const width = (small ? 25 : 38) + random(i+seed) * 14;
    return { width, left: Math.max(0, Math.min(100-width,(i%3)*25 + (random(i+seed+20)-.5)*25)), bottom: level*8.3 + random(i+seed+90)*7, delay: -random(i+seed+13)*10, duration: animation.balloon + random(i+seed+99)*(animation.balloonMax-animation.balloon) };
  });
  return <div className={`balloon-tower ${side}`} aria-hidden="true">{balloons.map((b,i) => <i key={i} className={`balloon balloon-${(i+seed)%3} ${i%5===0 ? 'small-balloon' : ''}`} style={style({ left: `${b.left}%`, bottom: `${b.bottom}%`, '--balloon-delay': `${b.delay}s`, '--balloon-speed': `${b.duration}s`, '--balloon-amplitude':`${animation.balloonAmplitude}px`, width: `${b.width}%` })}/>)}</div>;
}

export type AnimationQuality = 'off' | 'low' | 'standard' | 'high';
export const animationQualities: AnimationQuality[] = ['off','low','standard','high'];
const qualityScale = { off:0, low:.5, standard:1, high:1.5 };

function DistantFireworks({ quality, title }: { quality: AnimationQuality; title: boolean }) {
  const positions = [[3,8],[78,9],[13,35],[85,37],[1,62],[83,65],[22,4],[65,3]];
  const count = quality === 'high' ? 8 : quality === 'standard' ? 6 : 3;
  const period = (title ? 2 : 3.5) * count;
  const colors = ['#f2d17a','#c0c0c0','#a9c8ff','#f5dca0'];
  return <div className="distant-fireworks ambient-bursts">{positions.slice(0,count).map(([x,y],i)=><div key={i} style={style({left:`${x}%`,top:`${y}%`,color:colors[i%colors.length], '--distant-period':`${period}s`, '--distant-delay':`${-i*period/count}s`, '--burst-size':`${12+random(i+40)*6}vw`, '--burst-opacity':title ? .46 : .30})}><Firework seed={i*23+2}/></div>)}</div>;
}

function Dust({ count }: { count:number }) {
  return <div className="gold-dust">{Array.from({length:count},(_,i)=><i key={i} style={style({left:`${random(i+82)*100}%`,top:`${random(i+133)*100}%`,width:`${1+random(i+62)*animation.dustSize}px`,animationDelay:`${-random(i+32)*18}s`,animationDuration:`${14+random(i+21)*8}s`})}/>)}</div>;
}

function Confetti({ count }: { count:number }) {
  return <div className="confetti">{Array.from({length:count}, (_, i) => <i key={i} style={{left: `${random(i + 12) * 100}%`, animationDelay: `${-i * .8}s`, animationDuration: `${animation.confettiMin + random(i+80)*(animation.confettiMax-animation.confettiMin)}s`}}/>)}</div>;
}

export function Scene({ clocks = false, balloons = false, quality = 'standard', ambient = 'none' }: { clocks?: boolean; balloons?: boolean; quality?: AnimationQuality; ambient?: 'none' | 'title' | 'category' }) {
  const scale=qualityScale[quality];
  const dustCount=Math.round((balloons?animation.dust:clocks?animation.categoryDust:animation.questionDust)*scale);
  return <div className="scene" aria-hidden="true" style={style({'--background-cycle':`${animation.backgroundCycle}s`})}>
    <div className="atmosphere"/>
    <div className="hanging-stars">{Array.from({length: 12}, (_, i) => <div key={i} style={style({left: `${i * 9 + 1}%`, '--hang': `${28 + i * 19 % 66}px`, '--star-size': `${10 + i * 7 % 22}px`, '--star-angle':`${animation.starAngle}deg`, animationDelay: `${-i * .43}s`, animationDuration: `${animation.starMin+random(i+44)*(animation.starMax-animation.starMin)}s`})}><Star fill="currentColor"/></div>)}</div>
    <Dust count={dustCount}/>
    {ambient !== 'none' && quality !== 'off' && <DistantFireworks quality={quality} title={ambient === 'title'}/>}
    {balloons && <><Confetti count={Math.round(animation.confetti*scale)}/><BalloonTower side="left"/><BalloonTower side="right"/></>}
    {clocks && <><div className="side-clock left"><Clock grandfather/></div><div className="side-clock right"><Clock grandfather/></div></>}
  </div>;
}

function FinaleEffects({ quality }: {quality:AnimationQuality}) {
  return <div className="scene celebrating" aria-hidden="true"><Confetti count={Math.round(45*qualityScale[quality])}/><div className="finale-fireworks">{[0,1,2,3,4].map(i => <div key={i} style={{left: `${i * 20}%`, top: `${10 + i * 17 % 50}%`, animationDelay: `${i * .13}s`}}><Firework seed={i * 9}/></div>)}</div></div>;
}

export function CelebrationHeader({ finale = false, quality = 'standard' }: { finale?: boolean; quality?: AnimationQuality }) {
  const [phase, setPhase] = useState(finale ? 0 : -1);
  useEffect(() => {
    if (!finale) return;
    if (quality === 'off' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setPhase(5); return; }
    const timers = Array.from({length: animation.countdown + 1}, (_, i) => window.setTimeout(() => setPhase(i + 1), (i + 1) * 1000));
    timers.push(window.setTimeout(() => setPhase(5), animation.countdown * 1000 + animation.drop));
    return () => timers.forEach(window.clearTimeout);
  }, [finale, quality]);
  const finished = phase === 5;
  return <div className={`celebration-header ${finished ? 'midnight' : ''}`}><Clock midnight={finished}/><div className="year-center"><BallDrop dropping={phase >= animation.countdown} finished={finished}/><div className="year" style={style({'--year-shimmer':`${animation.yearShimmer}s`})}>2027</div>{finale && !finished && <div className="countdown" role="status">{phase < animation.countdown ? animation.countdown - phase : '✦'}</div>}</div><Clock midnight={finished}/>{finished && <FinaleEffects quality={quality}/>}</div>;
}
