import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowUpRight, Globe2, GraduationCap, HeartHandshake, Lightbulb, Menu, X, Languages, Compass, Sparkles, Mail, Instagram, Youtube, BriefcaseBusiness, Quote } from 'lucide-react';
import './styles.css';

const nav = [
  ['ABOUT ME','about'],['EDUCATION','education'],['GLOBAL','global'],['CARE','care'],['AI & BUSINESS','business'],['MY BRANDS','brands'],['CONTACT','contact']
];

function App() {
  const [open,setOpen] = useState(false);
  const close = () => setOpen(false);
  return <div className="site-shell">
    <header className="header">
      <a className="wordmark" href="#home" onClick={close}><span className="mark">다시</span><span>새로운 시작</span></a>
      <button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="메뉴 열기">{open?<X/>:<Menu/>}</button>
      <nav className={open?'nav nav-open':'nav'}>{nav.map(([label,id])=><a key={id} href={'#'+id} onClick={close}>{label}</a>)}</nav>
      <a className="header-cta" href="#contact">함께 이야기하기 <ArrowUpRight size={15}/></a>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
        <div className="hero-inner">
          <div className="eyebrow"><span className="eyebrow-dot"/> MY NEXT CHAPTER · 2026</div>
          <h1>다시,<br/><em>새로운 시작</em><span className="hero-period">.</span></h1>
          <p className="hero-sub">나의 경험이 새로운 가능성이 되다</p>
          <p className="hero-copy">배움과 도전은 언제나 현재진행형입니다.<br/>교육과 커리어, 글로벌 소통, 돌봄과 새로운 비즈니스를 연결하며<br className="desktop-only"/> 오늘도 나만의 다음 장을 만들어 갑니다.</p>
          <div className="hero-actions"><a className="btn-primary" href="#about">나를 소개합니다 <ArrowUpRight size={17}/></a><a className="btn-text" href="#journey">나의 여정 살펴보기 <ArrowDown size={16}/></a></div>
          <div className="hero-stamp"><span>KEEP</span><strong>GROWING</strong><small>한 걸음씩, 나답게</small></div>
        </div>
        <div className="hero-bottom"><span>EDUCATION · GLOBAL · CARE · BUSINESS</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="intro section" id="about">
        <div className="section-kicker">01 / ABOUT ME</div>
        <div className="intro-grid">
          <div><h2>경험은 쌓이고,<br/><span className="blue">가능성은 넓어집니다.</span></h2></div>
          <div className="intro-text"><p className="lead">한 가지 길에 머무르기보다, 서로 다른 경험을 연결해 새로운 가치를 만드는 사람입니다.</p><p>15년 이상의 일본어 교육 경험을 바탕으로 통번역과 해외 생활, 진로·취업 상담, 돌봄, AI와 온라인 비즈니스까지 새로운 분야에 꾸준히 도전하고 있습니다.</p><p>지나온 길을 자산으로 삼아 사람과 배움, 세상을 잇는 다음 가능성을 만들어 갑니다.</p><a className="inline-link" href="#contact">반갑습니다 <ArrowUpRight size={16}/></a></div>
        </div>
        <div className="value-strip"><div><b>15<span>+</span></b><small>일본어 교육 경력</small></div><div><b>3<span>+</span></b><small>글로벌 경험 국가</small></div><div><b>∞</b><small>배움과 도전의 가능성</small></div><div className="strip-note">MY EXPERIENCE<br/>IS MY NEXT OPPORTUNITY.</div></div>
      </section>

      <section className="journey section" id="journey">
        <div className="section-kicker">02 / MY JOURNEY</div>
        <div className="section-heading"><h2>다양한 경험이<br/>하나의 방향으로</h2><p>각기 다른 경험은 따로 떨어져 있지 않습니다.<br/>서로 연결될 때 더 큰 가능성이 됩니다.</p></div>
        <div className="journey-grid">
          <article className="journey-card card-blue"><div className="card-top"><span>01</span><GraduationCap/></div><h3>배움과 교육</h3><p>가르치고 배우며 함께 성장하는 교육의 현장</p><span className="card-tag">EDUCATION</span></article>
          <article className="journey-card card-yellow"><div className="card-top"><span>02</span><Globe2/></div><h3>글로벌 소통</h3><p>언어와 문화의 차이를 이해하고 연결하는 경험</p><span className="card-tag">GLOBAL</span></article>
          <article className="journey-card card-pink"><div className="card-top"><span>03</span><HeartHandshake/></div><h3>사람과 돌봄</h3><p>삶의 전환기에 필요한 공감과 실질적인 지원</p><span className="card-tag">CARE</span></article>
          <article className="journey-card card-mint"><div className="card-top"><span>04</span><Lightbulb/></div><h3>새로운 도전</h3><p>AI와 온라인 비즈니스로 확장하는 미래의 일</p><span className="card-tag">NEXT BUSINESS</span></article>
        </div>
      </section>

      <section className="feature section" id="education">
        <div className="feature-art art-education"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="art-icon"><GraduationCap size={58}/></div><span className="art-word">LEARN<br/>& SHARE</span><span className="art-number">01</span></div>
        <div className="feature-copy"><div className="section-kicker">03 / EDUCATION</div><h2>배움의 즐거움을<br/><span className="blue">함께 나눕니다.</span></h2><p>15년 이상의 일본어 교육 경험을 통해 배움이 사람의 자신감과 선택지를 넓힌다는 것을 경험했습니다. 청소년과 학부모를 위한 진로교육에도 관심을 갖고, 각자의 가능성을 발견하도록 돕는 일을 이어갑니다.</p><ul className="detail-list"><li>일본어 교육 및 학습 지도</li><li>안산시 청소년센터 진로강사 활동</li><li>진로교육 및 진로 탐색 콘텐츠</li></ul></div>
      </section>

      <section className="feature feature-reverse section" id="global">
        <div className="feature-art art-global"><div className="globe-lines"/><div className="art-icon"><Globe2 size={58}/></div><span className="art-word">CONNECT<br/>THE WORLD</span><span className="art-number">02</span><div className="country-pills"><i>NZ</i><i>CN</i><i>SG</i><i>JP</i></div></div>
        <div className="feature-copy"><div className="section-kicker">04 / GLOBAL</div><h2>언어를 넘어<br/><span className="blue">세상을 연결합니다.</span></h2><p>뉴질랜드·중국·싱가포르 등 다양한 환경에서의 경험과 일본어 통번역·번역 경험을 바탕으로 서로 다른 문화와 사람 사이의 이해를 돕습니다. 앞으로 영어 역량과 해외 영업 분야로도 경험을 넓혀갑니다.</p><ul className="detail-list"><li>일본어 통역 및 번역</li><li>뉴질랜드·중국·싱가포르 생활 및 업무 경험</li><li>글로벌 커뮤니케이션과 해외 영업 역량 확장</li></ul></div>
      </section>

      <section className="feature section" id="care">
        <div className="feature-art art-care"><div className="heart-shape">♡</div><div className="art-icon"><HeartHandshake size={58}/></div><span className="art-word">CARE<br/>WITH HEART</span><span className="art-number">03</span></div>
        <div className="feature-copy"><div className="section-kicker">05 / CARE & CAREER</div><h2>삶의 전환기에<br/><span className="blue">곁이 되어 드립니다.</span></h2><p>진로와 취업, 전직과 은퇴 이후의 삶까지. 변화의 순간에 필요한 것은 정답을 제시하는 것보다 스스로 다음 길을 찾도록 돕는 일이라고 생각합니다. 돌봄 현장에서 배우는 공감과 책임감도 소중히 이어갑니다.</p><ul className="detail-list"><li>직업상담사 2급</li><li>전직지원상담 전문 역량</li><li>산모·신생아 돌봄 현장 경험</li></ul></div>
      </section>

      <section className="business-section" id="business">
        <div className="business-inner"><div className="section-kicker light">06 / AI & BUSINESS</div><div className="business-grid"><div><h2>호기심을 실행으로,<br/><span>아이디어를 가치로.</span></h2><p>AI와 디지털 도구를 배우고 활용하며 새로운 일의 방식을 실험합니다. 온라인 쇼핑몰과 콘텐츠, 교육 아이디어를 실제 비즈니스로 연결하는 도전을 시작합니다.</p><a className="btn-white" href="#brands">도전의 방향 보기 <ArrowUpRight size={17}/></a></div><div className="business-orbit"><div className="orbit-center"><Sparkles size={36}/><b>CREATE<br/>NEXT</b></div><span className="orbit-label label-ai">AI TOOLS</span><span className="orbit-label label-shop">E-COMMERCE</span><span className="orbit-label label-content">CONTENT</span><span className="orbit-label label-learn">LIFELONG LEARNING</span></div></div></div>
      </section>

      <section className="brands section" id="brands"><div className="section-kicker">07 / MY BRANDS</div><div className="section-heading"><h2>작은 시작을<br/>나만의 브랜드로</h2><p>관심과 경험을 구체적인 프로젝트로 발전시키며<br/>새로운 가능성을 하나씩 만들어 갑니다.</p></div><div className="brand-card"><div className="brand-symbol">잇<span>다</span></div><div className="brand-info"><span className="brand-label">ONLINE STORE · IN PREPARATION</span><h3>이따몰</h3><p>귀농·귀촌 생활에 필요한 생활 잡화부터 패션, 교육용품까지.<br/>일상에 유용한 제품과 새로운 라이프스타일을 연결하는 온라인 쇼핑몰을 준비하고 있습니다.</p><span className="coming">COMING SOON</span></div><div className="brand-sun"/></div></section>

      <section className="quote-section"><Quote size={30}/><p>새로운 시작에는<br/><strong>늦은 때가 없습니다.</strong></p><span>THE NEXT CHAPTER STARTS NOW.</span></section>

      <section className="contact section" id="contact"><div className="section-kicker">08 / CONTACT</div><div className="contact-box"><div><h2>함께 배우고,<br/><span className="blue">함께 만들어가요.</span></h2><p>교육·진로·글로벌 소통·협업 프로젝트에 관한<br/>이야기를 나누고 싶으시다면 연락해 주세요.</p></div><a className="contact-mail" href="mailto:hello@example.com"><span><Mail/></span><b>이메일로 문의하기</b><ArrowUpRight/></a><small className="contact-note">이메일 주소는 운영 시작 전 실제 연락처로 변경해 주세요.</small></div></section>
    </main>
    <footer className="footer"><a className="wordmark" href="#home"><span className="mark">다시</span><span>새로운 시작</span></a><span>나의 경험이 새로운 가능성이 되다.</span><span>© 2026 DASI, NEW BEGINNING.</span></footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>);