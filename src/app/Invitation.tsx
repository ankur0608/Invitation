"use client";

import Image from "next/image";
import { ChevronDown, ChevronLeft, ChevronRight, MapPin, Music, VolumeX, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

const chapters = [
  ["Haldi", "13 February · 10 am", "The Palace Courtyard", "Wear yellow for a morning of turmeric and laughter."],
  ["Mehndi", "13 February · 2 pm", "The Mughal Gardens", "Join us for henna, songs and stories in the garden."],
  ["Sangeet", "13 February · 7 pm", "The Grand Ballroom", "Bring your favourite steps to the dance floor."],
  ["Wedding", "14 February · 6 pm", "Rambagh Palace", "Witness our seven vows around the sacred fire."],
];
const album = ["couple-1", "couple-2", "couple-3", "mandap"];
const captions = ["Beneath the arch", "In the palace courtyard", "Hand in hand", "Our wedding mandap"];
const maps = "https://www.google.com/maps/search/?api=1&query=Rambagh+Palace+Jaipur+Rajasthan";

function Goldwork() {
  const id = useId();
  return <svg className="goldwork" viewBox="0 0 360 480" fill="none" stroke="currentColor" aria-hidden="true">
    <defs>
      <g id={id+"rosette"}>
        {Array.from({length:16},(_,i)=><path key={i} transform={`rotate(${i*22.5})`} d="M0 0Q-9-14 0-24Q9-14 0 0M0-24V-29"/>)}
        <circle r="11" fill="#842433"/><circle r="7"/><circle r="3" fill="currentColor"/>
      </g>
      <g id={id+"corner"}>
        <path d="M26 135Q26 81 62 81Q91 81 91 54Q91 26 144 26M31 108Q51 99 51 73Q51 38 92 38Q112 38 117 26M32 32Q76 31 76 60Q76 79 60 73Q52 68 61 60"/>
        <use href={"#"+id+"rosette"} transform="translate(44 44) scale(.65)"/>
        <use href={"#"+id+"rosette"} transform="translate(87 80) scale(.45)"/>
        {Array.from({length:6},(_,i)=><path key={i} fill="currentColor" transform={`translate(${32+i*10} ${99-i*11}) rotate(35)`} d="M0 0Q-9-6 -2-14Q5-6 0 0"/>)}
      </g>
    </defs>
    <rect x="14" y="14" width="332" height="452" strokeWidth="2"/>
    <rect x="19" y="19" width="322" height="442" strokeDasharray="1 4" strokeWidth="2"/>
    <rect x="24" y="24" width="312" height="432"/>
    <use href={"#"+id+"corner"}/><use href={"#"+id+"corner"} transform="translate(360) scale(-1 1)"/>
    <use href={"#"+id+"corner"} transform="translate(0 480) scale(1 -1)"/><use href={"#"+id+"corner"} transform="translate(360 480) scale(-1)"/>
    {[1,-1].map(sign=><g key={sign} transform={`translate(180 240) scale(${sign} 1)`}>
      <path strokeWidth="2" d="M0-192 Q-14-170-48-164 Q-76-158-75-133 Q-105-134-104-106 Q-133-104-127-73 V120 Q-127 136-110 136 H0"/>
      <path d="M0-181 Q-12-164-45-158 Q-71-152-69-127 Q-99-128-98-100 Q-125-99-121-73 V120 Q-121 130-110 130 H0"/>
      {Array.from({length:10},(_,i)=><use key={i} href={"#"+id+"rosette"} transform={`translate(-142 ${-83+i*19}) scale(.26)`}/>)}
      <path d="M0 178Q-34 146-65 166T-122 158Q-97 198-61 179T0 178M-64 167Q-91 130-112 152Q-96 149-91 160"/>
    </g>)}
    <use href={"#"+id+"rosette"} transform="translate(180 411) scale(1.15)"/>
    <use href={"#"+id+"rosette"} transform="translate(180 103) scale(.83)"/>
  </svg>;
}

function Countdown() {
  const [seconds,setSeconds] = useState<number>();
  useEffect(()=>{
    const update=()=>setSeconds(Math.max(0,Math.ceil((Date.parse("2027-02-14T18:00:00+05:30")-Date.now())/1000)));
    update();
    const timer=setInterval(update,1000);
    return ()=>clearInterval(timer);
  },[]);
  return seconds===0 ? <h2>Our forever has begun</h2> : <>
    <small>Counting down to</small><h2>Forever</h2>
    <div className="clock">{["Days","Hours","Minutes","Seconds"].map((unit,i)=>
      <div key={unit}>{seconds===undefined?"––":String(Math.floor(seconds/[86400,3600,60,1][i])%[Infinity,24,60,60][i]).padStart(2,"0")}<small>{unit}</small></div>)}</div>
  </>;
}

export default function Invitation(){
  const [phase,setPhase]=useState("closed");
  const [music,setMusic]=useState(false);
  const [photo,setPhoto]=useState(0);
  const dialog=useRef<HTMLDialogElement>(null);
  const sound=useRef<AudioContext|null>(null);
  const open=phase==="open";

  function toggleMusic(){
    if(!window.AudioContext)return;
    sound.current??=new AudioContext();
    if(music)void sound.current.suspend();
    else void sound.current.resume();
    setMusic(!music);
  }
  useEffect(()=>()=>{void sound.current?.close()},[]);
  useEffect(()=>{
    const ctx=sound.current;
    if(!music||!ctx)return;
    let index=0;
    function chime(){
      if(!ctx)return;
      const note=[0,7,12,14,16,14,12,7,5,9,12,16,19,16,12,9][index++%16];
      const osc=ctx.createOscillator(), gain=ctx.createGain(), t=ctx.currentTime;
      osc.frequency.value=261.63*2**(note/12);
      gain.gain.setValueAtTime(0,t);
      gain.gain.linearRampToValueAtTime(.045,t+.06);
      gain.gain.exponentialRampToValueAtTime(.0001,t+2.7);
      osc.connect(gain).connect(ctx.destination);
      osc.start();osc.stop(t+2.8);
    }
    chime();
    const timer=setInterval(chime,680);
    return ()=>clearInterval(timer);
  },[music]);
  useEffect(()=>{
    if(phase!=="opening")return;
    const timer=setTimeout(()=>setPhase("open"),2700);
    return ()=>clearTimeout(timer);
  },[phase]);
  useEffect(()=>{
    if(!open)return;
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)entry.target.classList.toggle("turned",entry.isIntersecting||entry.boundingClientRect.top<0);
    },{rootMargin:"0px 0px -22% 0px"});
    document.querySelectorAll("article").forEach(el=>observer.observe(el));
    return ()=>observer.disconnect();
  },[open]);
  function move(step:number){setPhoto(p=>(p+step+album.length)%album.length)}
  return <>
    <header className={phase}>
      <div className="sparkles" aria-hidden="true">{Array.from({length:32},(_,i)=><i key={i} style={{left:(i*37%100)+"%",top:(i*i*13%99)+"%",animationDelay:-i*.37+"s"}}/> )}</div>
      <div className="scene">
        <div className="portrait"><h1>Aarav &amp; Meera</h1></div>
        {!open&&<button className="book" disabled={phase==="opening"} onClick={()=>{
          setPhase(matchMedia("(prefers-reduced-motion: reduce)").matches?"open":"opening");
          toggleMusic();
        }}>
          <Goldwork/><small>Wedding Invitation</small><span>Aarav<em>&amp;</em>Meera</span><small>14 · 02 · 2027</small>
          <b>Tap to open</b>
        </button>}
      </div>
      {phase==="opening"&&<button className="skip" onClick={()=>setPhase("open")}>Skip</button>}
      {open&&<a className="scroll" href="#invitation">Scroll<ChevronDown/></a>}
    </header>
    <main hidden={!open}>
      <button type="button" className="music" aria-label={music?"Mute music":"Play music"} aria-pressed={music} onClick={toggleMusic}>{music?<Music/>:<VolumeX/>}</button>
      <section id="invitation">
        <div className="lamps" aria-hidden="true"><i/><i/><i/></div>
        <div className="arch">
          <div className="om">ॐ</div>
          <p lang="hi">॥ श्री गणेशाय नमः ॥</p>
          <p lang="sa">वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।<br/>निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥</p>
          <p>With Lord Ganesha’s blessings,<br/>our families invite you to the wedding of</p>
          <div className="flourish">❦</div>
          <h2>Aarav</h2>Son of Rajesh &amp; Nisha Shah
          <em>&amp;</em><h2>Meera</h2>Daughter of Vikram &amp; Kavita Mehta
          <div className="flourish">❦</div>
          <strong>Sunday, 14 February 2027</strong>
          <p>Shubh Vivah · 6 pm<br/>Rambagh Palace, Jaipur</p>
          <a className="pill" href={maps} target="_blank" rel="noopener"><MapPin size={16}/>View on map</a>
        </div>
      </section>
      <section className="events">
        <small>A story in four chapters</small><h2>Our Celebrations</h2>
        {chapters.map(([name,date,place,line],i)=><article key={name} style={{"--art":`url(/images/${name.toLowerCase()}.webp)`} as React.CSSProperties}>
          <div className="leaf"><div className="front"><Goldwork/>{["I","II","III","IV"][i]}</div>
          <Image src={`/images/${name.toLowerCase()}.webp`} alt="" fill unoptimized/></div>
          <div className="page"><small>Chapter 0{i+1}</small><h3>{name}</h3><strong>{date}</strong><p>{place}</p><div className="flourish">❦</div>{line}</div>
        </article>)}
      </section>
      <section className="gallery">
        <small>From our album</small><h2>Painted Moments</h2>
        <div>{album.map((file,i)=><button key={file} onClick={()=>{setPhoto(i);dialog.current?.showModal()}}>
          <Image src={`/images/${file}.webp`} alt={captions[i]} fill unoptimized/></button>)}</div>
        <dialog ref={dialog} aria-label="Wedding album" onKeyDown={e=>{if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1)}}>
          <button aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button>
          <button aria-label="Previous" onClick={()=>move(-1)}><ChevronLeft/></button>
          <Image src={`/images/${album[photo]}.webp`} alt={captions[photo]} fill unoptimized/>
          <button aria-label="Next" onClick={()=>move(1)}><ChevronRight/></button>
          <p aria-live="polite">{captions[photo]}</p>
        </dialog>
      </section>
      <footer><Countdown/><p>May our home always ring with laughter.</p>
        <div className="flourish">❦</div><h2>Aarav &amp; Meera</h2>
        <p>With the Shah &amp; Mehta families</p>14 February 2027 · Rambagh Palace, Jaipur
      </footer>
    </main>
  </>;
}
