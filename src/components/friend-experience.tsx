'use client';

import { useState } from "react";
import { friend } from "@/data/friend";

export default function FriendExperience() {
  const [letterOpen, setLetterOpen] = useState(false);
  const [shareLabel, setShareLabel] = useState("Share this page");

  const share = async () => {
    const data = { title: `A little page for ${friend.name}`, text: "Someone made a little corner of the internet just for you.", url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.url);
        setShareLabel("Link copied!");
        window.setTimeout(() => setShareLabel("Share this page"), 2200);
      }
    } catch {
      setShareLabel("Share cancelled");
      window.setTimeout(() => setShareLabel("Share this page"), 2200);
    }
  };
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return <main>
    <header className="topbar">
      <a className="brand" href="#top"><span className="brand-mark">f.</span><span>little things studio</span></a>
      <span className="topbar-meta">A personal page · {friend.year}</span>
    </header>

    <section className="hero wrap" id="top">
      <div className="hero-copy">
        <p className="eyebrow"><i /> A LITTLE SOMETHING, JUST FOR YOU</p>
        <h1>Hey, <span>{friend.name}.</span><br />This page is <em>yours.</em></h1>
        <p className="hero-lede">{friend.greeting}</p>
        <button className="button button-dark" onClick={() => jump("about")}>Take a look around <b>↘</b></button>
        <p className="micro-note">Made with a little thought and a lot of good wishes.</p>
      </div>
      <div className="hero-visual" aria-label="Abstract sun and orbit illustration">
        <div className="visual-disc" /><div className="orbit orbit-a" /><div className="orbit orbit-b" />
        <div className="sun-shape">✳</div>
        <div className="floating-note note-a">keep being you</div><div className="floating-note note-b">good things ahead ↗</div>
        <div className="year-stamp">{friend.year}<small>THE NEXT CHAPTER</small></div>
        <p className="visual-caption">A fresh page,<br />full of possibility.</p>
      </div>
      <div className="hero-count"><span>01</span><i /><span>05</span></div>
    </section>

    <section className="about wrap" id="about">
      <p className="section-kicker"><span>01</span> A FEW WORDS ABOUT YOU</p>
      <div className="about-grid"><h2>There’s only<br />one <em>you.</em></h2><div><p className="about-lede">{friend.introduction}</p><p className="body-muted">This page is a small pause in the middle of everything — just to celebrate you, the moments we share, and the possibilities ahead.</p></div></div>
    </section>

    <section className="qualities"><div className="wrap">
      <div className="qualities-heading"><div><p className="section-kicker section-kicker-light"><span>02</span> THE THINGS THAT MAKE YOU, YOU</p><h2>A few things<br />worth <em>celebrating.</em></h2></div><p className="qualities-aside">A reminder to give yourself credit for the person you are becoming.</p></div>
      <div className="quality-grid">{friend.qualities.map(item => <article className="quality-card" key={item.number}><span className="quality-number">{item.number}</span><span className="quality-symbol">{item.symbol}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
    </div></section>

    <section className="memories wrap" id="memories">
      <p className="section-kicker"><span>03</span> LITTLE MOMENTS, BIG MEANING</p>
      <div className="memories-heading"><h2>The good stuff<br />is in the <em>details.</em></h2><p>Some moments deserve to be kept. These are placeholders for the real stories you want to share.</p></div>
      <div className="memory-list">{friend.memories.map(item => <article className="memory-row" key={item.number}><span className="memory-mark">{item.number}</span><div><p className="memory-label">{item.label}</p><h3>{item.title}</h3><p className="memory-description">{item.description}</p></div><span className="memory-arrow">↗</span></article>)}</div>
    </section>

    <section className="letter"><span className="letter-flower flower-left">✳</span><span className="letter-flower flower-right">♡</span>
      <div className="letter-inner"><p className="eyebrow eyebrow-center"><i /> ONE LAST THING</p><h2>A note from<br /><em>the heart.</em></h2><p className="letter-intro">Not everything needs a big occasion. Sometimes a few honest words are enough.</p>
      {!letterOpen ? <button className="button button-coral" onClick={() => setLetterOpen(true)}>Open your letter <b>↗</b></button> : <article className="letter-paper"><div className="paper-meta"><span>A NOTE FOR {friend.name.toUpperCase()}</span><span>01 / {friend.year}</span></div><p>{friend.letter}</p><p className="signature">{friend.signature}</p><button className="close-letter" onClick={() => setLetterOpen(false)}>Close letter ↑</button></article>}
      </div>
    </section>

    <section className="closing wrap"><span className="closing-star">✳</span><p className="eyebrow eyebrow-center">HERE’S TO WHAT COMES NEXT</p><h2>Make room for<br /><em>good things.</em></h2><p className="closing-copy">May {friend.year} bring you new stories, kind people, quiet confidence, and moments that feel like sunshine.</p><button className="button button-dark" onClick={share}>{shareLabel} <b>↗</b></button><p className="signoff">With good wishes, always.</p></section>

    <footer className="footer"><a className="brand" href="#top"><span className="brand-mark">f.</span><span>little things studio</span></a><span>Thoughtfully made for one person.</span><a href="#top" className="back-top">Back to top ↑</a></footer>
  </main>;
}
