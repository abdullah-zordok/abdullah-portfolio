'use client';

import { Children, useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { flushSync } from 'react-dom';

const CARD_MS=4000;

function stride(list: HTMLUListElement) {
  return list.children[0].getBoundingClientRect().width+parseFloat(getComputedStyle(list).columnGap);
}

export function ReviewList({ar,children}:{ar:boolean;children:ReactNode}) {
  const track=useRef<HTMLUListElement>(null);
  const drag=useRef<{x:number;dx:number;id:number}|null>(null);
  const [index,setIndex]=useState(0);
  const count=Children.count(children);
  const motion=useRef<Animation|null>(null);
  const [hovered,setHovered]=useState(false);
  const [touching,setTouching]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [keyboardFocus,setKeyboardFocus]=useState(false);
  const [visible,setVisible]=useState(false);
  const direction=ar?-1:1;

  // Reuse the players. One card waits just outside each edge.
  useLayoutEffect(()=>{
    const list=track.current!;
    const desktop=matchMedia('(min-width:820px)');
    const layout=()=>{
      Array.from(list.children).forEach((element,i)=>{
        const card=element as HTMLElement;
        const slot=(i-index+count+1)%count-1;
        card.style.order=String(slot);
        card.toggleAttribute('data-before',slot===-1);
        card.inert=slot<0 || slot>=(desktop.matches?3:1);
      });
    };
    layout();
    desktop.addEventListener('change',layout);
    return ()=>desktop.removeEventListener('change',layout);
  },[index,count]);

  useEffect(()=>{
    const list=track.current!;
    const visibility=new IntersectionObserver(entries=>{
      for(const entry of entries) {
        if(entry.intersectionRatio<0.5) (entry.target as HTMLVideoElement).pause();
      }
    },{root:list.parentElement,threshold:0.5});
    // Warm the entire loop shortly before it enters the viewport, even with motion off.
    const previews=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting) return;
      list.querySelectorAll('video[data-poster]').forEach(video=>{
        if(video instanceof HTMLVideoElement && video.dataset.poster) video.poster=video.dataset.poster;
      });
      previews.disconnect();
    },{rootMargin:'480px 0px'});
    previews.observe(list.parentElement!);
    list.querySelectorAll('video').forEach(video=>visibility.observe(video));
    return ()=>{
      motion.current?.cancel();
      visibility.disconnect();
      previews.disconnect();
    };
  },[]);

  const go=useCallback((position:number,dx=0)=>{
    const list=track.current!;
    if(drag.current) return;
    const target=(position+count)%count;
    const forward=(target-index+count)%count;
    const delta=forward>count/2?forward-count:forward;
    motion.current?.cancel();
    list.style.transform='';
    setIndex(target);
    if(Math.abs(delta)>1 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Offset the new order before paint. The wrap moves exactly one card too.
    const from=dx+delta*direction*stride(list);
    if(from) motion.current=list.animate(
      [{transform:'translateX('+from+'px)'},{transform:'translateX(0)'}],
      {duration:400,easing:'cubic-bezier(.22,.7,.22,1)'}
    );
  },[direction,count,index]);

  useEffect(()=>{
    const list=track.current!;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let inView=false;
    function schedule(){
      setVisible(inView && !document.hidden && !reduced.matches);
    }
    const observer=new IntersectionObserver(([entry])=>{
      inView=entry.isIntersecting;
      schedule();
    });
    observer.observe(list.parentElement!);
    reduced.addEventListener('change',schedule);
    document.addEventListener('visibilitychange',schedule);
    return ()=>{
      observer.disconnect();
      reduced.removeEventListener('change',schedule);
      document.removeEventListener('visibilitychange',schedule);
    };
  },[]);

  useLayoutEffect(()=>{
    if(!visible || hovered || touching || playing || keyboardFocus) return;
    const list=track.current!;
    let step=stride(list);
    const resize=new ResizeObserver(()=>{step=stride(list)});
    resize.observe(list);
    let frame=0;
    let previous=0;
    let phase=0;
    function tick(now:number){
      frame=requestAnimationFrame(tick);
      if(drag.current || motion.current?.playState==='running'){
        previous=0;
        return;
      }
      if(previous) phase+=Math.min(64,now-previous)/CARD_MS;
      previous=now;
      // Recycle at the midpoint, keeping the nearest full card ready for interaction.
      if(phase>=0.5){
        phase-=1;
        flushSync(()=>setIndex(i=>(i+1)%count));
      }
      list.style.transform='translateX('+(-phase*direction*step)+'px)';
    }
    frame=requestAnimationFrame(tick);
    return ()=>{
      cancelAnimationFrame(frame);
      resize.disconnect();
      const from=list.style.transform;
      list.style.transform='';
      if(from && !matchMedia('(prefers-reduced-motion: reduce)').matches){
        motion.current=list.animate([{transform:from},{transform:'translateX(0)'}],
          {duration:180,easing:'ease-out'});
      }
    };
  },[visible,hovered,touching,playing,keyboardFocus,count,direction]);

  function release() {
    const list=track.current!;
    const start=drag.current;
    drag.current=null;
    if(!start || !list.hasAttribute('data-dragging')) return;
    list.removeAttribute('data-dragging');
    const change=Math.abs(start.dx)>40?-direction*Math.sign(start.dx):0;
    go(index+change,start.dx);
  }

  // Scrolling a card under a stationary cursor also fires pointerenter.
  // Only an actual mouse move or press should pause the rotation.
  return <div className="review-slider" data-mouse-active={hovered}
    onPointerMove={e=>{
      if(e.pointerType==='mouse' && (e.movementX || e.movementY)) setHovered(true);
    }}
    onPointerDownCapture={e=>{if(e.pointerType==='mouse') setHovered(true)}}
    onPointerLeave={e=>{if(e.pointerType==='mouse') setHovered(false)}}
    onTouchStart={()=>setTouching(true)}
    onTouchEnd={e=>setTouching(e.touches.length>0)}
    onTouchCancel={()=>setTouching(false)}
    onFocus={e=>setKeyboardFocus(e.target.matches('button:focus-visible'))}
    onBlur={()=>setKeyboardFocus(false)}>
    <div className="review-window">
    <ul className="v8-feedback" id="review-track" ref={track} aria-labelledby="feedback-title"
      onPauseCapture={event=>{
        setPlaying(Array.from(event.currentTarget.querySelectorAll('video')).some(video=>!video.paused));
      }}
      onPlayCapture={event=>{
        setPlaying(true);
        setKeyboardFocus(false);
        for(const media of event.currentTarget.querySelectorAll('video')){
          if(media!==event.target) media.pause();
        }
      }}
      onPointerDown={event=>{
        if(!event.isPrimary||event.button!==0) return;
        // Keep the video's native seek bar and playback buttons usable.
        if(event.target instanceof HTMLVideoElement && event.clientY>event.target.getBoundingClientRect().bottom-65) return;
        drag.current={x:event.clientX,dx:0,id:event.pointerId};
      }}
      onPointerMove={event=>{
        const start=drag.current;
        if(!start||start.id!==event.pointerId) return;
        const list=event.currentTarget;
        const dx=event.clientX-start.x;
        if(!list.hasAttribute('data-dragging')){
          if(Math.abs(dx)<6) return;
          motion.current?.cancel();
          list.setPointerCapture(event.pointerId);
          list.setAttribute('data-dragging','');
        }
        const limit=stride(list);
        start.dx=Math.max(-limit,Math.min(limit,dx));
        list.style.transform='translateX('+start.dx+'px)';
      }}
      onPointerLeave={event=>{if(!event.currentTarget.hasPointerCapture(event.pointerId)) drag.current=null}}
      onPointerUp={release} onPointerCancel={release}
      onLostPointerCapture={event=>{if(event.target===event.currentTarget) release()}}
    >{children}</ul>
    </div>
    <div className="review-controls">
      <button type="button" aria-controls="review-track"
        aria-label={ar?'التقييم السابق':'Previous review'} onClick={()=>go(index-1)}>{ar?'→':'←'}</button>
      <div className="review-dots">
        {Array.from({length:count},(_,i)=><button key={i} type="button" aria-controls="review-track"
          aria-current={i===index?'true':undefined} aria-label={ar?'عرض من التقييم '+(i+1):'Show from review '+(i+1)}
          onClick={()=>go(i)}/>)}
      </div>
      <button type="button" aria-controls="review-track"
        aria-label={ar?'التقييم التالي':'Next review'} onClick={()=>go(index+1)}>{ar?'←':'→'}</button>
    </div>
  </div>;
}

export function ReviewPlayer({file,title,play,duration}:{file:string;title:string;play:string;duration:string}) {
  const ref=useRef<HTMLVideoElement>(null);
  const [started,setStarted]=useState(false);
  const src='/reviews/'+file;
  return <div className="review-player" style={{'--preview-frames':'url("'+src+'.webp")'} as CSSProperties}>
    <video ref={ref} src={src} aria-label={title} data-poster={src+'.jpg'} controls={started} playsInline preload="none"
      onEnded={()=>setStarted(false)}>
      <track kind="captions" srcLang="ar" label="العربية" src={src.replace(/\.mp4$/,'.ar.vtt')} />
      <track kind="captions" srcLang="en" label="English" src={src.replace(/\.mp4$/,'.en.vtt')} />
    </video>
    {!started && <span className="review-preview" aria-hidden="true"/>}
    {!started && <button type="button" aria-label={play+' · '+title+' · '+duration} onClick={()=>{
      const el=ref.current!;
      setStarted(true);
      el.play().then(()=>el.focus({preventScroll:true})).catch(()=>{el.controls=true});
    }}>
      <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="26" r="25" fill="white" stroke="#111318" strokeWidth="2"/>
        <path d="M21 15L38 26L21 37Z" fill="#006bce"/>
      </svg>
      <bdi dir="ltr">{duration}</bdi>
    </button>}
  </div>;
}
