'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';

/* ------------------------------------------------------------------ */
/*  Invitation data — Rahma & Omar, as already published in this repo  */
/* ------------------------------------------------------------------ */
const INVITE = {
  bride: { ar: 'رحمة', en: 'Rahma' },
  groom: { ar: 'عمر', en: 'Omar' },
  targetISO: '2027-01-22T19:00:00+02:00',
  dateShort: '22 January 2027',
  dateLong: 'Friday, 22 January 2027',
  dateNums: '22 . 01 . 2027',
  time: '7:00 PM',
  verse: '﴿ وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ﴾',
  verseRef: 'Qur’an, Ar-Rum 30:21',
  verseEn: '“And He placed between you affection and mercy.”',
  verseEnRef: 'Sahih International',
  bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  welcome:
    'With hearts full of joy, and with gratitude for all that God has given us, we would love for you to share the night we become husband and wife.',
  honor:
    'Your presence is what makes our happiness complete, and a prayer from the heart is the dearest gift you could send us on our way.',
  venueName: 'Rivera & lereve wedding hall',
  venueSub: 'Ismailia, Egypt',
  venueAddress: 'El Balajat Road, Ismailia, Egypt',
  mapUrl: 'https://maps.google.com/?q=Riviera+Hall+Ismailia+Egypt',
  mapEmbed:
    'https://maps.google.com/maps?q=Riviera+Hall+Ismailia+Egypt&t=&z=14&ie=UTF8&iwloc=&output=embed',
  closingHeading: 'Come share our joy',
  closingLine: 'Your presence is what makes the celebration whole.',
  blessing: 'بارك الله لهما وبارك عليهما وجمع بينهما في خير',
  credit: 'Made with love, so the night stays with you.',
};

const MUSIC = { src: '/assets/thousand-years.mp3', volume: 0.4 };

/* ------------------------------------------------------------------ */
/*  Styles                                                             */
/* ------------------------------------------------------------------ */
const CSS = `
:root{
  --burgundy:#14332f;--wine:#1e4a45;--deep:#05222a;--cream:#f2f0e8;--ivory:#fbfaf4;
  --gold:#b8894e;--gold-soft:#d3a86a;--ink:#2b3a38;--canvas:#eef0ea;--red:#a61415;
  --shadow:0 20px 65px #08282a1a;
}
html{scroll-snap-type:none!important;height:auto!important;background:var(--canvas)!important;color:var(--ink)}
body{background:var(--canvas)!important;color:var(--ink);font-family:'Amiri',serif;-webkit-font-smoothing:antialiased}
.site{position:relative;width:100%;max-width:690px;margin:0 auto;overflow:hidden;background:var(--canvas);box-shadow:0 0 80px #79524420;isolation:isolate}
.site *,.site *::before,.site *::after{box-sizing:border-box}
.site img{max-width:100%}
.glitter{background-color:var(--canvas);background-image:
 radial-gradient(circle at 9% 7%,#ffffffd6 0 1px,transparent 2px),
 radial-gradient(circle at 79% 15%,#fff8edb6 0 1.5px,transparent 2px),
 radial-gradient(circle at 28% 39%,#fff8eddc 0 1px,transparent 3px),
 radial-gradient(circle at 71% 67%,#fff3dea8 0 1.4px,transparent 3px),
 radial-gradient(circle at 42% 83%,#ffffff80 0 1px,transparent 2px);
 background-size:94px 107px,175px 199px,143px 169px,224px 193px,147px 201px}
/* ---------- opening envelope ---------- */
.opening{position:fixed;inset:0;z-index:1000;background:#faf6ee;overflow:hidden;isolation:isolate;
 transition:background-color .3s ease}
.opening__env{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.opening__paper{position:absolute;inset:0;background:radial-gradient(circle at 50% 34%,#fffdf9,#f9f4e9 76%);
 transition:opacity .25s ease}
.opening__side{position:absolute;top:-2%;height:104%;width:54%;z-index:2;
 filter:drop-shadow(1px 0 2px #8075662b);
 transition:transform 1.65s cubic-bezier(.65,.03,.29,.99) .2s}
.opening__side--left{left:-1%;background:linear-gradient(124deg,#efe9e0 0%,#fdf9f1 53%,#f0eade 100%);
 clip-path:polygon(0 0,100% 50%,0 100%)}
.opening__side--right{right:-1%;background:linear-gradient(236deg,#efe9e0 0%,#fdf9f1 53%,#f0eade 100%);
 clip-path:polygon(100% 0,0 50%,100% 100%)}
.opening__bottom{position:absolute;z-index:3;left:0;top:49.25%;width:100%;height:51.5%;
 background:linear-gradient(180deg,#fbf7ef 0%,#f6f0e4 100%);
 clip-path:polygon(0 100%,50% 8%,100% 100%);
 filter:drop-shadow(0 -1px 2px #76695236);
 transition:transform 1.7s cubic-bezier(.63,.04,.24,.99) .3s}
.opening__top{position:absolute;z-index:4;left:0;top:-.75%;width:100%;height:51.5%;
 background:linear-gradient(180deg,#fffdf8 0%,#f7f2e6 100%);
 clip-path:polygon(0 0,100% 0,50% 92%);
 filter:drop-shadow(0 3px 3px #786b6220);
 transition:transform 1.7s cubic-bezier(.66,.02,.28,.99) .08s}
.opening__lace{position:absolute;z-index:5;left:50%;top:7%;transform:translateX(-50%);width:min(46%,230px);opacity:.42}
.opening__seal{position:absolute;z-index:7;left:50%;top:50%;width:clamp(92px,19.5vw,166px);height:auto;
 transform:translate(-50%,-50%);filter:drop-shadow(0 2px 4px #745b4066);
 animation:seal-breathe 4.5s ease-in-out infinite;
 transition:transform 1.7s cubic-bezier(.66,.02,.28,.99) .08s,opacity .8s ease .45s}
@keyframes seal-breathe{50%{transform:translate(-50%,-50%) scale(1.035)}}
.opening__label{position:absolute;z-index:8;left:50%;top:63%;transform:translateX(-50%);
 width:fit-content;max-width:90%;padding:8px 13px;border:0;background:transparent;white-space:nowrap;
 font:600 clamp(18px,2.6vw,23px)/1.6 'Amiri',serif;color:#907040;text-shadow:0 1px 3px #fff7ef;
 text-align:center;cursor:pointer;transition:opacity .45s ease}
.opening__ornament{position:absolute;z-index:8;left:50%;top:70.5%;width:104px;transform:translateX(-50%);
 color:#b58f5b;opacity:.72;transition:opacity .45s ease}
.opening__hit{position:absolute;z-index:10;left:50%;top:50%;transform:translate(-50%,-50%);
 width:clamp(100px,22vw,184px);height:clamp(100px,22vw,184px);border:0;border-radius:50%;
 background:transparent;cursor:pointer}
.opening__hit:focus-visible,.opening__label:focus-visible{outline:3px solid #8a6370;outline-offset:5px}
.opening.is-opening{background:transparent;pointer-events:none}
.opening.is-opening .opening__paper{opacity:0}
.opening.is-opening .opening__top{transform:translateY(-125%)}
.opening.is-opening .opening__seal{transform:translate(-50%,-50%) translateY(-125vh);opacity:0;animation:none}
.opening.is-opening .opening__bottom{transform:translateY(130%)}
.opening.is-opening .opening__side--left{transform:translateX(-110%)}
.opening.is-opening .opening__side--right{transform:translateX(110%)}
.opening.is-opening .opening__label,.opening.is-opening .opening__ornament,.opening.is-opening .opening__lace{opacity:0}
/* ---------- audio ---------- */
.audio-control{position:fixed;left:max(18px,env(safe-area-inset-left));bottom:max(16px,env(safe-area-inset-bottom));
 z-index:900;background:none;border:0;padding:6px 2px;cursor:pointer;text-align:center;
 font-family:'Cairo',sans-serif;font-size:12.5px;line-height:1.2;letter-spacing:.01em;
 color:var(--gold);opacity:.82;transition:opacity .25s ease}
.audio-control:hover,.audio-control:focus-visible{opacity:1}
.audio-control:focus-visible{outline:2px solid var(--gold);outline-offset:5px;border-radius:5px}
.audio-control span{display:block}
.audio-control i{display:block;width:20px;height:1px;margin:6px auto 0;background:currentColor;
 opacity:.5;font-style:normal}
.audio-control.is-paused i{opacity:.22}
`;
const CSS2 = `
/* ---------- hero ---------- */
.hero{position:relative;min-height:clamp(660px,94vh,900px);display:flex;flex-direction:column;
 align-items:center;justify-content:flex-end;text-align:center;overflow:hidden;
 background:radial-gradient(120% 90% at 50% 0%,#1a4340 0%,#14332f 45%,#05222a 100%);
 padding:0 24px 104px;color:#f6e3c6}
.hero__media{position:absolute;top:0;left:0;width:100%;height:64%;overflow:hidden;
 -webkit-mask-image:linear-gradient(to bottom,#000 0%,#000 66%,rgba(0,0,0,.35) 88%,transparent 100%);
 mask-image:linear-gradient(to bottom,#000 0%,#000 66%,rgba(0,0,0,.35) 88%,transparent 100%)}
.hero__media img{display:block;width:100%;height:100%;object-fit:cover;
 object-position:center 46%}
.hero__shade{position:absolute;inset:0;pointer-events:none;
 background:linear-gradient(180deg,#05222ab3 0%,#05222a00 26%,#05222a00 46%,#05222ad9 74%,#05222a 88%)}
.hero__words{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center}
.hero__glow{position:absolute;inset:auto 0 -30% 0;height:70%;
 background:radial-gradient(60% 60% at 50% 100%,#c79a5d40,transparent 70%);pointer-events:none}
.hero__speck{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.hero__speck i{position:absolute;width:3px;height:3px;border-radius:50%;background:#f3d9a8;
 opacity:.55;animation:drift linear infinite}
@keyframes drift{0%{transform:translateY(0) scale(1);opacity:0}
 15%{opacity:.7}85%{opacity:.5}100%{transform:translateY(-120px) scale(.6);opacity:0}}
.hero__eyebrow{position:relative;margin:0 0 6px;font-family:'Aref Ruqaa',serif;
 font-size:clamp(22px,5vw,32px);color:#e6c68f;letter-spacing:.01em}
.hero__names{position:relative;margin:0;display:flex;align-items:center;justify-content:center;gap:.2em;
 font-family:'Cormorant Garamond',serif;font-weight:600;line-height:1.15;letter-spacing:.01em;
 font-size:clamp(44px,12.4vw,76px);color:#fbeed8;text-shadow:0 2px 18px #2b0a14}
.hero__names em{font-family:'Cormorant Garamond',serif;font-style:normal;font-weight:500;
 color:#d8ab6b;font-size:.62em;transform:translateY(-.06em)}
.hero__latin{position:relative;margin:2px 0 0;font-family:'Great Vibes',cursive;
 font-size:clamp(30px,8.4vw,46px);color:#e3bd83;direction:ltr}
.hero__rule{position:relative;display:flex;align-items:center;justify-content:center;gap:10px;
 margin:20px auto 14px;width:min(62%,260px);color:#c69a63}
.hero__rule::before,.hero__rule::after{content:'';height:1px;flex:1;
 background:linear-gradient(90deg,transparent,#c69a63,transparent)}
.hero__rule svg{width:22px;height:22px;opacity:.85}
.hero__nums{font-family:'Cormorant Garamond',serif;letter-spacing:.34em;font-size:clamp(15px,3.2vw,19px);
 color:#e6c68f;margin:-6px 0 0;opacity:.9;direction:ltr}
.hero__date{position:relative;margin:0;font-family:'Amiri',serif;font-size:clamp(20px,4.6vw,27px);
 color:#f2ddbc}
.hero__scroll{position:absolute;left:0;right:0;bottom:22px;font-size:15px;color:#f3dcbb;
 font-family:'Amiri',serif;opacity:.85}
.hero__scroll span{display:block;font-size:26px;line-height:1;animation:down 2.3s infinite}
@keyframes down{50%{transform:translateY(7px)}}
.hero__in{opacity:0;transform:translateY(16px);filter:blur(6px);
 transition:opacity 1.1s ease,transform 1.1s cubic-bezier(.22,.61,.36,1),filter 1.1s ease}
.is-ready .hero__in{opacity:1;transform:none;filter:none}
.is-ready .hero__in.d1{transition-delay:.12s}
.is-ready .hero__in.d2{transition-delay:.3s}
.is-ready .hero__in.d3{transition-delay:.5s}
.is-ready .hero__in.d4{transition-delay:.7s}
.is-ready .hero__in.d5{transition-delay:.9s}
/* ---------- shared section pieces ---------- */
.section-title{font-family:'Aref Ruqaa',serif;text-align:center;color:var(--burgundy);
 font-size:clamp(30px,7vw,44px);line-height:1.55;font-weight:700;margin:0}
.section-divider{display:block;width:158px;max-width:55%;height:auto;margin:6px auto 0;opacity:.9}
.ceremony{padding:30px 18px 12px}
.arch{position:relative;max-width:560px;margin:0 auto;padding:clamp(72px,16vw,96px) clamp(18px,6vw,42px) clamp(30px,6vw,42px);
 background:linear-gradient(180deg,#fffaf0 0%,#fdf3e2 60%,#fbeedb 100%);
 border:1px solid #d5b285;border-radius:46% 46% 20px 20px / 19% 19% 20px 20px;
 box-shadow:var(--shadow)}
.arch::before{content:'';position:absolute;inset:11px;pointer-events:none;
 border:1px solid #d9bd96;border-radius:46% 46% 14px 14px / 18% 18% 14px 14px;opacity:.75}
.arch::after{content:'';position:absolute;inset:0;pointer-events:none;border-radius:inherit;
 background:radial-gradient(circle at 50% 12%,#fff9ee99,transparent 60%)}
.arch__finial{position:absolute;top:-16px;left:50%;transform:translateX(-50%);width:34px;height:34px;
 color:#b58f5b;background:var(--canvas);padding:2px;z-index:2}
.arch__inside{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;
 text-align:center;gap:clamp(7px,1.6vw,14px)}
.arch__bismillah{font-family:'Amiri',serif;font-size:clamp(19px,4.4vw,26px);color:#8d6a41;margin:0}
.arch__verse{font-family:'Amiri',serif;color:var(--gold);font-size:clamp(17px,3.6vw,23px);margin:0;line-height:1.9}
.arch__verse-en{font-family:'Cormorant Garamond',serif;font-style:italic;color:#8a6b41;
 font-size:clamp(13px,2.9vw,16px);line-height:1.6;margin:6px 0 0}
.arch__verse-en span{display:block;font-style:normal;font-size:11px;letter-spacing:.12em;
 text-transform:uppercase;color:#b09a78;margin-top:2px}
.arch__ornament{width:30px;opacity:.8;margin:2px auto;color:#b58f5b}
.arch__names{font-family:'Cormorant Garamond',serif;font-size:clamp(30px,8vw,46px);font-weight:600;
 line-height:1.25;margin:0;color:var(--burgundy);white-space:nowrap}
.arch__names em{font-family:'Cormorant Garamond',serif;font-style:normal;color:var(--gold);
 font-size:.9em;margin:0 6px}
.arch__copy{font-family:'Amiri',serif;font-size:clamp(17px,4vw,22px);line-height:1.95;color:#513e38;margin:0}
.arch__nums{font-family:'Cormorant Garamond',serif;letter-spacing:.3em;font-size:15px;
 color:#a9814f;direction:ltr;display:inline-block;margin:4px 0 2px}
.arch__copy--last{margin-top:4px}
.arch__copy strong{font-weight:700;color:var(--burgundy)}
.arch__divider{width:min(70%,270px);margin-top:8px;color:#b58f5b;opacity:.9}
/* ---------- countdown ---------- */
.countdown-section{text-align:center;padding:64px 20px 74px}
.countdown{margin-top:26px;display:flex;align-items:flex-start;justify-content:center;
 gap:clamp(4px,1.4vw,15px);direction:ltr}
.countdown__item{min-width:60px;flex:0 1 100px;display:flex;flex-direction:column;align-items:center;gap:8px}
.countdown__item strong{font-family:'Cormorant Garamond',serif;font-variant-numeric:lining-nums tabular-nums;
 font-weight:500;font-size:clamp(40px,8.4vw,64px);color:var(--burgundy);line-height:1;
 transition:transform .3s ease}
.countdown__item strong.tick{transform:translateY(-2px)}
.countdown__item span{font-family:'Amiri',serif;color:#976e43;font-size:clamp(16px,3.4vw,21px)}
.countdown__sep{font-family:Georgia,serif;font-size:clamp(30px,5.4vw,46px);color:#b59266;
 line-height:1.05;font-weight:400}
.countdown__note{margin:22px 0 0;color:#87664e;font-family:'Amiri',serif;font-size:17px}
.countdown__done{font-family:'Aref Ruqaa',serif;color:var(--burgundy);font-size:clamp(22px,5.4vw,30px);margin:18px 0 0}
`;
const CSS3 = `
/* ---------- venue ---------- */
.venue{text-align:center;padding:58px 20px 84px}
.venue__pin{width:44px;display:block;margin:24px auto 12px;color:#b58f5b}
.venue__name{font-family:'Aref Ruqaa',serif;font-size:clamp(30px,7.4vw,42px);color:var(--burgundy);
 font-weight:700;margin:0;line-height:1.5}
.venue__sub{font-family:'Amiri',serif;font-size:clamp(17px,4vw,21px);margin:4px 0 2px;color:#937043}
.venue__address{font-family:'Amiri',serif;font-size:clamp(16px,3.8vw,19px);margin:0;color:#624b43}
.venue__time{font-family:'Cormorant Garamond',serif;color:var(--gold);font-size:clamp(24px,5.4vw,30px);
 margin:8px 0 18px;font-weight:600}
/* ---------- hall photo band ---------- */
.hallband{position:relative;width:calc(100% + 40px);margin-inline:-20px;margin-block:26px 24px;
 overflow:hidden;background:#0d2b2c;isolation:isolate}
.hallband img{display:block;width:100%;height:clamp(300px,52vh,460px);object-fit:cover;object-position:50% 30%;
 transform:translate3d(0,var(--hall-shift,0px),0) scale(1.08);will-change:transform}
.hallband::before,.hallband::after{content:'';position:absolute;left:0;right:0;height:72px;pointer-events:none;z-index:1}
.hallband::before{top:0;background:linear-gradient(180deg,var(--canvas) 0%,#eef0ea00 100%)}
.hallband__veil{position:absolute;inset:0;z-index:1;pointer-events:none;
 background:linear-gradient(180deg,#0b2a2b4d 0%,#0b2a2b1f 45%,#0b2a2b59 100%);
 box-shadow:inset 0 0 90px #08282a55}
.hallband::after{bottom:0;background:linear-gradient(0deg,var(--canvas) 0%,#eef0ea00 100%)}
@media (prefers-reduced-motion: reduce){.hallband img{transform:none}}
.map-frame{width:min(100%,470px);height:320px;margin:0 auto 20px;border-radius:24px;
 border:2px solid #bd9966;overflow:hidden;background:#f1eee6;box-shadow:0 10px 32px #76412b25}
.map-frame iframe{border:0;width:100%;height:100%;display:block}
.venue__button{display:inline-flex;align-items:center;gap:12px;text-decoration:none;
 background:linear-gradient(160deg,#1a4340,#0a2b2b);color:#fff4e4;border:1px solid #b88f5b;
 box-shadow:0 10px 25px #12343040;padding:15px 28px;border-radius:32px;font-weight:700;
 font-family:'Cairo',sans-serif;font-size:16px;transition:transform .2s ease,box-shadow .2s ease}
.venue__button:hover{transform:translateY(-2px);box-shadow:0 14px 30px #12343050}
.venue__button svg{width:18px;height:18px;fill:#e4c08b}
/* ---------- rsvp ---------- */
.dress{padding:66px 28px 58px;text-align:center}
.dress__inner{max-width:420px;margin:0 auto}
.dress__title{font-family:'Aref Ruqaa',serif;font-weight:400;margin:0;
 font-size:clamp(17px,4.1vw,20px);color:var(--gold)}
.dress__hair{display:block;width:36px;height:1px;margin:15px auto 0;
 background:linear-gradient(90deg,transparent,var(--gold),transparent)}
.dress__line{font-family:'Amiri',serif;font-size:clamp(17px,4.1vw,20px);color:var(--ink);
 margin:0;line-height:2}
.dress__inner .dress__line:first-of-type{margin-top:26px}
.dress__line b{color:var(--burgundy);font-weight:700}
.dress__sep{display:block;width:58px;height:1px;margin:20px auto;background:var(--gold);opacity:.6}
.rsvp{padding:14px 18px 74px}
.rsvp__panel{border:1px solid #d3b18a;background:linear-gradient(180deg,#fffaf1,#fff6e9);
 border-radius:28px;padding:34px clamp(20px,5vw,44px) 36px;box-shadow:var(--shadow)}
.rsvp__panel .section-title{font-size:clamp(28px,6.6vw,40px)}
.rsvp__subtitle{font-family:'Amiri',serif;font-size:19px;text-align:center;margin:8px 0 22px;color:#937043}
.rsvp form{display:flex;flex-direction:column;gap:10px;text-align:right}
.rsvp form>label,.rsvp legend{font-family:'Amiri',serif;color:var(--burgundy);font-size:20px;font-weight:700}
.rsvp label small{font-family:'Cairo',sans-serif;color:#997b6e;font-weight:400;font-size:12px}
.rsvp input:not([type=radio]),.rsvp textarea{width:100%;border:1px solid #dcc9bb;border-radius:13px;
 background:#fffdf9;outline:0;color:#472b34;padding:13px 15px;font-family:'Cairo',sans-serif;font-size:15px;
 transition:box-shadow .2s ease,border-color .2s ease}
.rsvp input:focus,.rsvp textarea:focus{border-color:#ab7890;box-shadow:0 0 0 3px #9b546b18}
.rsvp textarea{resize:vertical;min-height:100px}
.rsvp fieldset{border:0;padding:10px 0 0;margin:0;display:grid;gap:8px}
.rsvp legend{padding:0 0 8px}
.rsvp .choice{font-family:'Cairo',sans-serif;font-size:15px;display:flex;align-items:center;gap:10px;
 border:1px solid #ead4c6;border-radius:14px;padding:12px 13px;color:#5b4440;cursor:pointer;
 transition:border-color .2s ease,background .2s ease}
.rsvp .choice:hover{border-color:#d3ae95}
.rsvp .choice.is-on{border-color:#87445c;background:#f7e9e8}
.rsvp input[type=radio]{accent-color:var(--burgundy);width:18px;height:18px;margin:0}
.rsvp__submit{background:linear-gradient(160deg,#1a4340,#0a2b2b);color:#fff;border:0;padding:15px;
 border-radius:14px;font-family:'Cairo',sans-serif;font-size:17px;font-weight:700;margin-top:14px;
 box-shadow:0 8px 22px #56203938;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:9px;
 transition:transform .2s ease,opacity .2s ease}
.rsvp__submit:hover{transform:translateY(-1px)}
.rsvp__submit:disabled{opacity:.65;cursor:wait}
.rsvp__submit svg{width:17px;height:17px;fill:#e9cfa4}
.rsvp__feedback{min-height:22px;text-align:center;margin:6px 0 0;color:var(--burgundy);
 font-family:'Cairo',sans-serif;font-weight:700;font-size:14px}
.rsvp__feedback.good{color:#386d47}
.rsvp__note{margin:8px 0 0;text-align:center;font-family:'Cairo',sans-serif;font-size:12px;
 line-height:1.8;color:#a3897c}
/* ---------- closing ---------- */
.closing{position:relative;text-align:center;overflow:hidden;padding:64px 16px 30px;
 background:linear-gradient(180deg,#fbeedb 0%,#f7e4d0 55%,#f3dcc4 100%)}
.closing__heading{position:relative;z-index:1;font-family:'Aref Ruqaa',serif;
 font-size:clamp(27px,6.4vw,38px);font-weight:700;line-height:1.8;margin:0 auto;color:var(--burgundy)}
.closing__flourish{position:relative;z-index:1;width:170px;margin:6px auto 0;color:#b58f5b;opacity:.9}
.closing__photo{position:relative;z-index:1;width:min(74%,318px);margin:10px auto 14px;padding:7px;
 background:linear-gradient(180deg,#fffaf1,#f6e3c8);border:1px solid #c8a274;
 border-radius:180px 180px 16px 16px;box-shadow:0 16px 34px #08282a2b}
.closing__photo img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;object-position:center 26%;
 border-radius:172px 172px 10px 10px}
.closing__copy{text-align:center;margin:0;padding:0;color:#764738}
.closing__copy span{display:block;font:700 clamp(24px,5.6vw,34px) 'Aref Ruqaa',serif;color:var(--burgundy)}
.closing__copy p{font-family:'Amiri',serif;font-size:18px;margin:2px 0 0;line-height:1.7}
.closing__blessing{position:relative;z-index:1;font-family:'Amiri',serif;font-size:clamp(16px,3.8vw,19px);
 color:#6d4b3f;margin:22px auto 0;max-width:430px;line-height:1.9}
.closing__brand{position:relative;z-index:2;border-top:1px solid #bd965d77;max-width:420px;
 margin:24px auto 0;padding:20px 8px 0}
.closing__brand p{font-family:'Amiri',serif;font-size:17px;color:#805b51;margin:0 0 6px}
.closing__brand strong{display:block;font-family:'Aref Ruqaa',serif;font-size:26px;color:var(--burgundy);
 font-weight:700;letter-spacing:.01em}
.closing__brand small{font-family:'Cairo',sans-serif;font-size:12px;color:#986c57;display:block;margin-top:4px}
/* ---------- reveal ---------- */
[data-reveal]{opacity:0;transform:translateY(22px);
 transition:opacity .95s ease,transform .95s cubic-bezier(.22,.61,.36,1)}
[data-reveal].is-in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){
 *,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
 [data-reveal]{opacity:1;transform:none}
}
@media(max-width:430px){
 .ceremony{padding:20px 10px 8px}
 .arch{padding:26px 16px}
 .closing__photo{width:80%}
 .map-frame{height:290px}
}
`;
/* ------------------------------------------------------------------ */
/*  Ornaments                                                          */
/* ------------------------------------------------------------------ */
const Divider: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 300 28" fill="none" aria-hidden="true">
    <path d="M6 14h94M200 14h94" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity=".75" />
    <path d="M150 4c5.5 5 11 7.6 17 9.8-6 2.2-11.5 4.8-17 9.8-5.5-5-11-7.6-17-9.8 6-2.2 11.5-4.8 17-9.8Z" fill="currentColor" opacity=".9" />
    <path d="M130 14c-4.4-4.2-9.6-6.4-15-6.6 3.2 5 8 8.2 15 8.6M170 14c4.4-4.2 9.6-6.4 15-6.6-3.2 5-8 8.2-15 8.6" fill="currentColor" opacity=".45" />
  </svg>
);

const Flower: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
    <path d="M16 3c2.6 3.4 5.8 5.2 9.6 5.6-3.8.5-7 2.2-9.6 5.6-2.6-3.4-5.8-5.1-9.6-5.6C10.2 8.2 13.4 6.4 16 3Z" opacity=".85" />
    <path d="M16 29c-2.6-3.4-5.8-5.2-9.6-5.6 3.8-.5 7-2.2 9.6-5.6 2.6 3.4 5.8 5.1 9.6 5.6-3.8.4-7 2.2-9.6 5.6Z" opacity=".6" />
    <circle cx="16" cy="16" r="1.7" opacity=".9" />
  </svg>
);

const Lace: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 300 120" fill="none" aria-hidden="true">
    <path d="M150 96c-14 0-26-8-26-18s12-18 26-18 26 8 26 18-12 18-26 18Z" stroke="#d9c8ab" strokeWidth="1.2" />
    <path d="M150 60c-8-14-24-22-40-24 6 16 20 26 40 30 20-4 34-14 40-30-16 2-32 10-40 24Z" stroke="#d9c8ab" strokeWidth="1.2" />
    <path d="M110 36c-14-10-32-12-48-8 8 14 24 22 42 22M190 36c14-10 32-12 48-8-8 14-24 22-42 22" stroke="#d9c8ab" strokeWidth="1.1" />
    <path d="M150 22v-12M138 26l-6-9M162 26l6-9" stroke="#d9c8ab" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

const Pin: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2Z" />
  </svg>
);

const Heart: React.FC = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 21s-8-4.9-8-10.4A4.8 4.8 0 0 1 12 7a4.8 4.8 0 0 1 8 3.6C20 16.1 12 21 12 21Z" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Opening envelope                                                   */
/* ------------------------------------------------------------------ */
const Opening: React.FC<{ state: 'sealed' | 'opening'; onOpen: () => void }> = ({ state, onOpen }) => (
  <div
    className={'opening' + (state === 'opening' ? ' is-opening' : '')}
    role="dialog"
    aria-modal="true"
    aria-label="Open the invitation"
  >
    <div className="opening__env" aria-hidden="true">
      <div className="opening__paper" />
      <div className="opening__side opening__side--left" />
      <div className="opening__side opening__side--right" />
      <div className="opening__bottom" />
      <div className="opening__top" />
      <Lace className="opening__lace" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="opening__seal" src="/assets/wax-seal-teal.png" alt="" width={240} height={240} />
    </div>
    <button type="button" className="opening__hit" onClick={onOpen} aria-label="Tap the seal to open the invitation" />
    <button type="button" className="opening__label" onClick={onOpen}>
      Tap to open the invitation
    </button>
    <Divider className="opening__ornament" />
  </div>
);

/* ------------------------------------------------------------------ */
/*  Countdown                                                          */
/* ------------------------------------------------------------------ */
function useCountdown(targetISO: string) {
  const remaining = useCallback(() => Math.max(0, Date.parse(targetISO) - Date.now()), [targetISO]);
  const [left, setLeft] = useState<number>(remaining);

  useEffect(() => {
    const id = window.setInterval(() => setLeft(remaining()), 1000);
    return () => window.clearInterval(id);
  }, [remaining]);

  const total = Math.floor(left / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    over: left <= 0,
  };
}

const pad = (n: number) => String(n).padStart(2, '0');

const CountdownSection: React.FC = () => {
  const c = useCountdown(INVITE.targetISO);
  return (
    <section className="countdown-section glitter" id="date" aria-labelledby="countHeading">
      <h2 id="countHeading" className="section-title" data-reveal>
        Counting down to our day
      </h2>
      <Divider className="section-divider" />
      {c.over ? (
        <p className="countdown__done">Today is the day — praise be to God</p>
      ) : (
        <div className="countdown" role="timer" aria-label="Time remaining until the wedding">
          <div className="countdown__item">
            <strong>{pad(c.days)}</strong>
            <span>days</span>
          </div>
          <b className="countdown__sep">:</b>
          <div className="countdown__item">
            <strong>{pad(c.hours)}</strong>
            <span>hours</span>
          </div>
          <b className="countdown__sep">:</b>
          <div className="countdown__item">
            <strong>{pad(c.minutes)}</strong>
            <span>minutes</span>
          </div>
          <b className="countdown__sep">:</b>
          <div className="countdown__item">
            <strong>{pad(c.seconds)}</strong>
            <span>seconds</span>
          </div>
        </div>
      )}
      <p className="countdown__note">
        {INVITE.dateLong} · {INVITE.time}
      </p>
    </section>
  );
};
/* ------------------------------------------------------------------ */
/*  Venue                                                              */
/* ------------------------------------------------------------------ */
const HallBand: React.FC = () => {
  const ref = useRef<HTMLImageElement | null>(null);
  useEffect(() => {
    const img = ref.current;
    if (!img) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const host = img.parentElement;
      if (!host) return;
      const rect = host.getBoundingClientRect();
      const viewport = window.innerHeight || 800;
      if (rect.bottom < -80 || rect.top > viewport + 80) return;
      const progress = Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - viewport / 2) / viewport));
      img.style.setProperty('--hall-shift', (progress * -18).toFixed(2) + 'px');
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <figure className="hallband">
      <img
        ref={ref}
        src="/assets/hero-couple.jpg"
        alt="Omar and Rahma"
        loading="lazy"
        decoding="async"
        width={1000}
        height={1322}
      />
      <span className="hallband__veil" aria-hidden="true" />
    </figure>
  );
};

const VenueSection: React.FC = () => (
  <section className="venue glitter" id="venue" aria-labelledby="venueTitle">
    <h2 id="venueTitle" className="section-title" data-reveal>
      The Venue
    </h2>
    <Divider className="section-divider" />
    <Pin className="venue__pin" />
    <h3 className="venue__name" data-reveal>
      {INVITE.venueName}
    </h3>
    <p className="venue__sub">{INVITE.venueSub}</p>
    <p className="venue__address">{INVITE.venueAddress}</p>
    <p className="venue__time">{INVITE.time}</p>
    <HallBand />
    <div className="map-frame" data-reveal>
      <iframe
        title="Rivera & lereve wedding hall"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src={INVITE.mapEmbed}
        allowFullScreen
      />
    </div>
    <a className="venue__button" href={INVITE.mapUrl} target="_blank" rel="noopener noreferrer">
      Open in Maps
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 17 17 7M17 7H9m8 0v8" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  </section>
);

/* ------------------------------------------------------------------ */
/*  RSVP                                                               */
/* ------------------------------------------------------------------ */
type Attendance = 'yes' | 'no' | '';
type SendState = 'idle' | 'sending' | 'done' | 'error';

const DressCodeSection: React.FC = () => (
  <section className="dress glitter" id="dress" aria-labelledby="dressTitle">
    <div className="dress__inner" data-reveal>
      <h2 id="dressTitle" className="dress__title">
        Dress Code
      </h2>
      <span className="dress__hair" aria-hidden="true" />
      <p className="dress__line" dir="ltr">
        Gentlemen: Black Suits.
      </p>
      <span className="dress__sep" aria-hidden="true" />
      <p className="dress__line" dir="ltr">
        Ladies: Evening Gowns.
      </p>
    </div>
  </section>
);

const RsvpSection: React.FC = () => {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState<Attendance>('');
  const [message, setMessage] = useState('');
  const [state, setState] = useState<SendState>('idle');
  const [feedback, setFeedback] = useState('');

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setState('error');
      setFeedback('Please write your name first');
      return;
    }
    if (!attendance) {
      setState('error');
      setFeedback('Let us know if you can come');
      return;
    }

    setState('sending');
    setFeedback('');

    const entry = {
      name: name.trim(),
      attending: attendance,
      message: message.trim(),
      guests: 1,
      submittedAt: new Date().toISOString(),
    };

    try {
      await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
      });
    } catch {
      /* the site still keeps the reply on this device */
    }

    try {
      const key = 'wedding_rsvps_local';
      const previous = localStorage.getItem(key);
      const list = previous ? (JSON.parse(previous) as unknown[]) : [];
      list.unshift(entry);
      localStorage.setItem(key, JSON.stringify(list));
    } catch {
      /* private mode: nothing more we can do */
    }

    setState('done');
    setFeedback('Your reply is in. Thank you for sharing our day 🤍');
  };

  return (
    <section className="rsvp glitter" id="rsvp" aria-labelledby="rsvpTitle">
      <div className="rsvp__panel" data-reveal>
        <h2 id="rsvpTitle" className="section-title">
          Will you join us?
        </h2>
        <Divider className="section-divider" />
        <p className="rsvp__subtitle">Our day is complete with you in it</p>
        <form onSubmit={submit} noValidate>
          <label htmlFor="guestName">Name</label>
          <input
            id="guestName"
            name="name"
            autoComplete="name"
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />

          <fieldset>
            <legend>Will you be there?</legend>
            <label className={'choice' + (attendance === 'yes' ? ' is-on' : '')}>
              <input
                type="radio"
                name="attendance"
                value="yes"
                checked={attendance === 'yes'}
                onChange={() => setAttendance('yes')}
              />
              <span>Yes, I will be there</span>
            </label>
            <label className={'choice' + (attendance === 'no' ? ' is-on' : '')}>
              <input
                type="radio"
                name="attendance"
                value="no"
                checked={attendance === 'no'}
                onChange={() => setAttendance('no')}
              />
              <span>I am sorry, I cannot make it</span>
            </label>
          </fieldset>

          <label htmlFor="guestMessage">
            A note for the couple <small>(optional)</small>
          </label>
          <textarea
            id="guestMessage"
            name="message"
            rows={4}
            maxLength={1000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write what is in your heart..."
          />

          <button type="submit" className="rsvp__submit" disabled={state === 'sending'}>
            {state === 'sending' ? 'Sending...' : 'Send reply'}
            <Heart />
          </button>
          <p className={'rsvp__feedback' + (state === 'done' ? ' good' : '')} role="status" aria-live="polite">
            {feedback}
          </p>
          <p className="rsvp__note">
            This is a preview copy of the invitation: your reply is saved on this device and does not reach the couple on its own.
          </p>
        </form>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  Closing                                                            */
/* ------------------------------------------------------------------ */
const ClosingSection: React.FC = () => (
  <section className="closing" aria-label="Closing">
    <h2 className="closing__heading" data-reveal>
      {INVITE.closingHeading}
    </h2>
    <Divider className="closing__flourish" />
    <figure className="closing__photo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/closing-couple.jpg" alt="Omar and Rahma under the rose arch" loading="lazy" />
    </figure>
    <div className="closing__copy">
      <span>
        {INVITE.groom.en} &amp; {INVITE.bride.en}
      </span>
      <p>{INVITE.closingLine}</p>
    </div>
    <p className="closing__blessing" dir="rtl" lang="ar">{INVITE.blessing}</p>
    <div className="closing__brand">
      <p>{INVITE.credit}</p>
      <strong>
        {INVITE.groom.en} &amp; {INVITE.bride.en}
      </strong>
      <small>{INVITE.dateShort}</small>
    </div>
  </section>
);
/* ------------------------------------------------------------------ */
/*  Root                                                               */
/* ------------------------------------------------------------------ */
export const App: React.FC = () => {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'open'>('sealed');
  const [playing, setPlaying] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.has('preview') || params.has('opened')) setStage('open');
  }, []);

  useEffect(() => {
    const locked = stage !== 'open';
    document.body.style.overflow = locked ? 'hidden' : '';
    document.documentElement.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [stage]);

  const openInvitation = useCallback(() => {
    setStage((current) => (current === 'sealed' ? 'opening' : current));
    const audio = audioRef.current;
    if (audio) {
      audio.volume = MUSIC.volume;
      const started = audio.play();
      if (started && typeof started.then === 'function') {
        started.then(() => setPlaying(true)).catch(() => setPlaying(false));
      }
    }
    window.setTimeout(() => setStage('open'), 1950);
  }, []);

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.volume = MUSIC.volume;
      const started = audio.play();
      if (started && typeof started.then === 'function') {
        started.then(() => setPlaying(true)).catch(() => setPlaying(false));
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (stage !== 'open') return;
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const revealInView = () => {
      const viewport = window.innerHeight || 800;
      items.forEach((el) => {
        if (el.classList.contains('is-in')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < viewport * 0.95 && rect.bottom > 0) el.classList.add('is-in');
      });
    };
    revealInView();
    const settle = window.setTimeout(revealInView, 140);
    window.addEventListener('scroll', revealInView, { passive: true });
    window.addEventListener('resize', revealInView);
    return () => {
      window.clearTimeout(settle);
      window.removeEventListener('scroll', revealInView);
      window.removeEventListener('resize', revealInView);
    };
  }, [stage]);

  return (
    <div className={'site' + (stage === 'open' ? ' is-ready' : '')}>
      <style dangerouslySetInnerHTML={{ __html: CSS + CSS2 + CSS3 }} />

      <audio ref={audioRef} src={MUSIC.src} preload="auto" loop onError={() => setAudioFailed(true)} />

      {stage !== 'open' && <Opening state={stage === 'opening' ? 'opening' : 'sealed'} onOpen={openInvitation} />}

      {stage === 'open' && !audioFailed && (
        <button
          type="button"
          className={'audio-control' + (playing ? '' : ' is-paused')}
          onClick={toggleAudio}
          aria-label={playing ? 'Pause the music' : 'Play the music'}
          title={playing ? 'Pause the music' : 'Play the music'}
        >
          <span>{playing ? 'Pause music' : 'Play music'}</span>
          <i aria-hidden="true" />
        </button>
      )}

      <main>
        {/* Hero */}
        <section className="hero" aria-label={`Wedding invitation of ${INVITE.groom.en} and ${INVITE.bride.en}`}>
          <div className="hero__glow" aria-hidden="true" />
          <div className="hero__speck" aria-hidden="true">
            {[
              [8, 18, 7, 0], [22, 62, 9, 1.4], [37, 24, 8, 2.6], [51, 78, 10, .8],
              [63, 30, 7.5, 2], [74, 66, 8.5, 3.2], [86, 22, 9.5, 1.1], [93, 74, 7, 2.4],
              [16, 84, 8, 3.6], [45, 12, 7, 1.8], [68, 88, 9, .5], [88, 52, 8, 2.9],
            ].map(([left, top, dur, delay], i) => (
              <i
                key={i}
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  animationDuration: `${dur}s`,
                  animationDelay: `${delay}s`,
                }}
              />
            ))}
          </div>
          <div className="hero__media" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero__photo" src="/assets/hero-couple.jpg" alt="" width={1139} height={1506} />
          </div>
          <div className="hero__shade" aria-hidden="true" />
          <div className="hero__words">
            <p className="hero__eyebrow hero__in d1">Wedding Invitation</p>
            <h1 className="hero__names hero__in d2">
              <span>{INVITE.groom.en}</span>
              <em>&amp;</em>
              <span>{INVITE.bride.en}</span>
            </h1>
            <div className="hero__rule hero__in d4" aria-hidden="true">
              <Flower />
            </div>
            <p className="hero__date hero__in d5">{INVITE.dateLong}</p>
            <p className="hero__nums hero__in d5">{INVITE.dateNums}</p>
          </div>
          <div className="hero__scroll hero__in d5">
            Scroll <span>⌄</span>
          </div>
        </section>

        {/* Ceremony */}
        <section className="ceremony glitter" aria-label="The invitation">
          <div className="arch" data-reveal>
            <Flower className="arch__finial" />
            <div className="arch__inside">
              <p className="arch__bismillah" dir="rtl" lang="ar">{INVITE.bismillah}</p>
              <p className="arch__verse" dir="rtl" lang="ar">{INVITE.verse}</p>
              <p className="arch__verse-en" dir="ltr">
                {INVITE.verseEn} <span>{INVITE.verseEnRef}</span>
              </p>
              <Flower className="arch__ornament" />
              <h2 className="arch__names">
                <span>{INVITE.groom.en}</span>
                <em>&amp;</em>
                <span>{INVITE.bride.en}</span>
              </h2>
              <p className="arch__copy">
                {INVITE.welcome}
                <br />
                {INVITE.honor}
              </p>
              <p className="arch__copy arch__copy--last">
                God willing
                <br />
                <strong>{INVITE.dateLong}</strong>
                <br />
                <span className="arch__nums">{INVITE.dateNums}</span>
                <br />
                at <strong>{INVITE.time}</strong>
              </p>
              <Divider className="arch__divider" />
            </div>
          </div>
        </section>

        <CountdownSection />
        <VenueSection />
        <DressCodeSection />
        <RsvpSection />
        <ClosingSection />
      </main>
    </div>
  );
};

export default App;

// v3 hero video
