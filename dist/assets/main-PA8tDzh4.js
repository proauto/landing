const A="modulepreload",L=function(e,t){return new URL(e,t).href},b={},T=function(t,s,o){let n=Promise.resolve();if(s&&s.length>0){let f=function(l){return Promise.all(l.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),r=document.querySelector("meta[property=csp-nonce]"),c=r?.nonce||r?.getAttribute("nonce");n=f(s.map(l=>{if(l=L(l,o),l in b)return;b[l]=!0;const d=l.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let v=a.length-1;v>=0;v--){const g=a[v];if(g.href===l&&(!d||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${h}`))return;const p=document.createElement("link");if(p.rel=d?"stylesheet":A,d||(p.as="script"),p.crossOrigin="",p.href=l,c&&p.setAttribute("nonce",c),document.head.appendChild(p),d)return new Promise((v,g)=>{p.addEventListener("load",v),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(a){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=a,window.dispatchEvent(r),!r.defaultPrevented)throw a}return n.then(a=>{for(const r of a||[])r.status==="rejected"&&i(r.reason);return t().catch(i)})};function y(){const t=(window.location.pathname.split("/").pop()||"index.html").replace(".html",""),s=document.querySelectorAll(".nav-item"),o=document.querySelector(".nav-indicator"),n=document.querySelector(".main-header");if(!o||!n)return;function i(){s.forEach(r=>{const c=r.getAttribute("data-page");c===t||t==="index"&&!c?r.classList.add("current-page"):r.classList.remove("current-page")}),a()}function a(r){const c=r||document.querySelector(".nav-item.current-page");if(c&&o){const f=c.getBoundingClientRect(),l=n.getBoundingClientRect(),d=f.left-l.left;o.style.left=`${d}px`,o.style.width=`${f.width}px`,o.classList.add("active")}else c||o.classList.remove("active")}i(),window.addEventListener("resize",()=>a()),s.forEach(r=>{r.addEventListener("mouseenter",function(){a(this)})}),n.addEventListener("mouseleave",function(){a()}),s.forEach(r=>{r.hasAttribute("data-path")||r.addEventListener("click",function(c){c.preventDefault();const f=this.getAttribute("href");this.classList.add("clicked"),setTimeout(()=>{window.location.href=f},150)})})}function w(){if(!document.querySelector("#animation-keyframes")){const s=document.createElement("style");s.id="animation-keyframes",s.textContent=`
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(40px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes bounce {
                0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
                40% { transform: translateY(-10px); }
                60% { transform: translateY(-5px); }
            }
            
            @keyframes ripple {
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
            
            .animate-fade-in-up {
                opacity: 0;
                transition: opacity 0.8s ease, transform 0.8s ease;
                transform: translateY(40px);
            }
            
            .animate-fade-in-up.animated {
                opacity: 1;
                transform: translateY(0);
            }
            
            .animate-fade-in {
                opacity: 0;
                transition: opacity 0.8s ease;
            }
            
            .animate-fade-in.animated {
                opacity: 1;
            }
            
            .work-card:hover .card-icon {
                animation: bounce 0.6s ease;
            }
        `,document.head.appendChild(s)}const e={threshold:.1,rootMargin:"0px 0px -50px 0px"},t=new IntersectionObserver(function(s){s.forEach(o=>{if(o.isIntersecting){const n=o.target.getAttribute("data-delay")||0;setTimeout(()=>{o.target.classList.add("animated")},n),t.unobserve(o.target)}})},e);q(t)}function q(e){const t=window.location.pathname.split("/").pop()||"index.html";t==="brand.html"?P(e):(t==="index.html"||t==="")&&C(e);const s=document.querySelector(".footer-content");s&&(s.classList.add("animate-fade-in"),s.setAttribute("data-delay","100"),e.observe(s))}function P(e){[{selector:".brand-title",delay:100},{selector:".brand-subtitle",delay:200},{selector:".brand-divider",delay:600},{selector:".brand-question",delay:700},{selector:".work-title",delay:100},{selector:".work-cards-container",delay:200}].forEach(({selector:o,delay:n})=>{const i=document.querySelector(o);i&&(i.classList.add("animate-fade-in"),i.setAttribute("data-delay",n.toString()),e.observe(i))}),document.querySelectorAll(".brand-circle").forEach((o,n)=>{o.classList.add("animate-fade-in"),o.setAttribute("data-delay",(300+n*100).toString()),e.observe(o)})}function C(e){[{selector:".middle-image",delay:100},{selector:".service-main-text",delay:200},{selector:".service-description-text",delay:300}].forEach(({selector:a,delay:r})=>{const c=document.querySelector(a);c&&(c.classList.add("animate-fade-in"),c.setAttribute("data-delay",r.toString()),e.observe(c))}),document.querySelectorAll(".work-card").forEach((a,r)=>{a.classList.add("animate-fade-in-up"),a.setAttribute("data-delay",(100+r*150).toString()),e.observe(a)});const o=document.querySelector(".mission-content");o&&(o.classList.add("animate-fade-in-up"),o.setAttribute("data-delay","100"),e.observe(o)),document.querySelectorAll(".team-member").forEach((a,r)=>{a.classList.add("animate-fade-in-up"),a.setAttribute("data-delay",(100+r*200).toString()),e.observe(a)});const i=document.querySelector(".contact-content");i&&(i.classList.add("animate-fade-in-up"),i.setAttribute("data-delay","100"),e.observe(i))}class m{static show(t,s="success",o=5e3){const n=document.querySelector(".toast");n&&n.remove();const i=document.createElement("div");i.className=`toast toast-${s}`;const a={success:"✅",error:"❌",warning:"⚠️",info:"ℹ️"};return i.innerHTML=`
            <div class="toast-content">
                <div class="toast-icon">${a[s]||a.success}</div>
                <div class="toast-message">${t}</div>
                <button class="toast-close" onclick="this.parentElement.parentElement.remove()">✕</button>
            </div>
        `,this.applyStyles(i),document.body.appendChild(i),setTimeout(()=>i.classList.add("toast-show"),10),setTimeout(()=>{i.parentElement&&(i.classList.add("toast-hide"),setTimeout(()=>i.remove(),300))},o),i}static applyStyles(t){Object.assign(t.style,{position:"fixed",top:"20px",right:"20px",zIndex:"10000",minWidth:"320px",maxWidth:"500px",backgroundColor:"#fff",borderRadius:"12px",boxShadow:"0 10px 30px rgba(0, 0, 0, 0.2)",transform:"translateX(100%)",transition:"all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",fontFamily:'"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',fontSize:"14px",border:"1px solid #e1e5e9"});const s=t.querySelector(".toast-content");Object.assign(s.style,{display:"flex",alignItems:"flex-start",padding:"16px",gap:"12px"});const o=t.querySelector(".toast-icon");Object.assign(o.style,{fontSize:"20px",flexShrink:"0",marginTop:"2px"});const n=t.querySelector(".toast-message");Object.assign(n.style,{flex:"1",lineHeight:"1.5",color:"#333",wordBreak:"keep-all"});const i=t.querySelector(".toast-close");Object.assign(i.style,{background:"none",border:"none",fontSize:"18px",color:"#999",cursor:"pointer",padding:"0",width:"24px",height:"24px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"50%",transition:"all 0.2s ease"}),t.classList.contains("toast-success")?(t.style.borderLeft="4px solid #28a745",o.style.color="#28a745"):t.classList.contains("toast-error")&&(t.style.borderLeft="4px solid #dc3545",o.style.color="#dc3545"),i.addEventListener("mouseenter",()=>{i.style.backgroundColor="#f0f0f0",i.style.color="#333"}),i.addEventListener("mouseleave",()=>{i.style.backgroundColor="transparent",i.style.color="#999"})}static success(t,s){return this.show(t,"success",s)}static error(t,s){return this.show(t,"error",s)}}const x=document.createElement("style");x.textContent=`
    .toast-show {
        transform: translateX(0) !important;
    }
    
    .toast-hide {
        transform: translateX(100%) !important;
        opacity: 0 !important;
    }
    
    @media (max-width: 768px) {
        .toast {
            left: 20px !important;
            right: 20px !important;
            min-width: auto !important;
            max-width: none !important;
        }
    }
`;document.head.querySelector("style[data-toast-styles]")||(x.setAttribute("data-toast-styles","true"),document.head.appendChild(x));const I=["바보","멍청이","씨발","개새끼","존나"];function k(){const e=document.querySelector(".contact-form");if(!e)return;e.addEventListener("submit",R);const t=e.querySelector(".submit-button");t&&t.addEventListener("click",F)}async function R(e){e.preventDefault();const t=_(this);if(t.website){console.warn("Bot detected via honeypot field.");return}if(!z(t))return;const s=this.querySelector(".submit-button"),o=s.textContent;S(s,!0);try{const n=await fetch("https://formspree.io/f/xvzqqkao",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({name:t.name,email:t.email,company:t.company,phone:t.phone,proposal:t.proposal})});if(n.ok)m.success(`제안이 성공적으로 전달되었습니다.

추가 문의사항은 dev@previtlab.com으로 연락 부탁드립니다.`,7e3),this.reset();else{const i=await n.json();m.error(i.error||"전송 중 오류가 발생했습니다.")}}catch(n){console.error("Form submission error:",n),m.error("전송 중 오류가 발생했습니다. 다시 시도해주세요.")}finally{S(s,!1,o)}}function _(e){const t=e.querySelectorAll("input, textarea"),s={};return t.forEach(o=>{const n=o.getAttribute("name"),i=o.placeholder;n==="website"?s.website=o.value:i&&(s[i]=o.value.trim())}),{website:s.website||"",name:s.이름||"",email:s.이메일||"",company:s.회사명||"",phone:s.연락처||"",proposal:s["제안 사항"]||""}}function z(e){if(!e.name||!e.email||!e.proposal)return m.error("이름, 이메일, 제안 사항은 필수 항목입니다."),!1;const t=`${e.name} ${e.company} ${e.proposal}`.toLowerCase();return I.some(n=>t.includes(n))?(m.error("부적절한 표현이 포함되어 있어 전송할 수 없습니다."),!1):/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(e.email)?e.phone&&!/^[0-9-]{9,13}$/.test(e.phone.replace(/\s/g,""))?(m.error("올바른 연락처 형식을 입력해주세요. (숫자와 - 사용)"),!1):!0:(m.error("올바른 이메일 형식이 아닙니다."),!1)}function S(e,t,s="제안 보내기"){t?(e.textContent="전송 중...",e.disabled=!0):e.textContent=s}function F(e){const t=e.currentTarget,s=document.createElement("span"),o=t.getBoundingClientRect(),n=Math.max(o.width,o.height),i=e.clientX-o.left-n/2,a=e.clientY-o.top-n/2;s.style.cssText=`
        width: ${n}px;
        height: ${n}px;
        left: ${i}px;
        top: ${a}px;
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    `,t.style.position="relative",t.style.overflow="hidden",t.appendChild(s),setTimeout(()=>{s.remove()},600)}function E(){const e=window.location.pathname.split("/").pop()||"index.html";if(e!=="index.html"&&e!=="")return;const t={logoImage:document.querySelector(".logo-image"),logo:document.querySelector(".logo"),mainCopy:document.querySelector(".main-copy"),subCopy:document.querySelector(".sub-copy")};O(t),j()}function O({logoImage:e,logo:t,mainCopy:s,subCopy:o}){if(e&&(e.style.cssText=`
            opacity: 0;
            transform: translateY(-20px);
            transition: opacity 1s ease, transform 1s ease;
        `,setTimeout(()=>{e.style.opacity="1",e.style.transform="translateY(0)"},200)),t){const n=t.querySelector(".logo-pre"),i=t.querySelector(".logo-vit");n&&(n.style.cssText=`
                opacity: 0;
                transform: translateX(-20px);
                transition: opacity 1s ease, transform 1s ease;
            `,setTimeout(()=>{n.style.opacity="1",n.style.transform="translateX(0)"},400)),i&&(i.style.cssText=`
                opacity: 0;
                transform: translateX(20px);
                transition: opacity 1s ease, transform 1s ease;
            `,setTimeout(()=>{i.style.opacity="1",i.style.transform="translateX(0)"},500))}s&&(s.style.cssText=`
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 1s ease, transform 1s ease;
        `,setTimeout(()=>{s.style.opacity="1",s.style.transform="translateY(0)"},700)),o&&(o.style.cssText=`
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 1s ease, transform 1s ease;
        `,setTimeout(()=>{o.style.opacity="1",o.style.transform="translateY(0)"},900))}function j(){document.querySelectorAll('a[href^="#"]').forEach(e=>{e.addEventListener("click",function(t){t.preventDefault();const s=document.querySelector(this.getAttribute("href"));s&&s.scrollIntoView({behavior:"smooth",block:"start"})})})}function $(){return`
        <!-- Hero Section -->
        <section id="hero" class="hero-section">
            <video class="hero-video" autoplay muted loop playsinline>
                <source src="/assets/히어로영상.mp4" type="video/mp4">
            </video>
            <div class="hero-overlay"></div>
            <div class="hero-content">
                <img src="/assets/로고.png" alt="PreVIT 로고" class="logo-image">
                <div class="logo">
                    <span class="logo-pre">Pre</span><span class="logo-vit">VIT</span>
                </div>
                <h1 class="main-copy">아이디어로만 끝났던 일, 프레빗이 서비스로 만듭니다.</h1>
                <p class="sub-copy">작고 사소하지만 꼭 필요했던 생각을 우리는 AI로 빠르게 구현합니다.</p>
            </div>
        </section>

        <!-- Service Introduction Section -->
        <section id="service-intro" class="service-intro-section">
            <img src="/assets/중간이미지.png" alt="중간 이미지" class="middle-image">
            <h2 class="service-main-text">작지만 <span class="highlight-blue">분명한 필요</span>를 기술로 해결하는 팀입니다.</h2>
            <div class="service-description-text">
                <p>당신이 한 번쯤 생각했지만 <span class="bold-text">잊고 지나간 불편함,</span></p>
                <p>우리는 그런 것들을 직접 만들고 실험합니다.</p>
            </div>
        </section>

        <!-- How We Work Section -->
        <section id="how-we-work" class="how-we-work-section">
            <div class="container">
                <h2 class="section-title">HOW WE WORK</h2>
                <div class="work-cards">
                    <div class="work-card work-card-gray">
                        <div class="card-icon">
                            <img src="/assets/생활밀착형.png" alt="생활밀착형">
                        </div>
                        <h3>생활 밀착형</h3>
                        <p>일상에서 느끼는<br>문제 해결</p>
                    </div>
                    <div class="work-card work-card-blue">
                        <div class="card-icon">
                            <img src="/assets/빠른실행.png" alt="빠른실행">
                        </div>
                        <h3>빠른 실행</h3>
                        <p>아이디어에서<br>결과까지 한번에</p>
                    </div>
                    <div class="work-card work-card-dark">
                        <div class="card-icon">
                            <img src="/assets/접근성.png" alt="접근성">
                        </div>
                        <h3>접근성</h3>
                        <p>누구나 쉽게<br>쓸 수 있는 도구</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Mission Section -->
        <section id="mission" class="mission-section">
            <div class="container">
                <div class="mission-content">
                    <h2>우리는 '기술이 멋져야 한다'고 생각하지 않습니다.</h2>
                    <p class="mission-sub">멋진 건, 기술을 몰라도 그걸 쓸 수 있게 만드는 일입니다.</p>
                    <div class="mission-divider"></div>
                    <p class="mission-additional">AI가 당연하게 여겨지는 세상, 그 시작은 아주 사소한 서비스일지도 모릅니다.</p>
                </div>
            </div>
        </section>

        <!-- Team Section -->
        <section id="team" class="team-section">
            <div class="container">
                <h2 class="section-title">WHO WE ARE</h2>
                <div class="team-members">                
                    <div class="team-member">
                        <div class="member-photo">
                            <img src="/assets/민아.png" alt="서민아 CEO">
                        </div>
                        <h3>MINA <span class="role-highlight">CEO</span></h3>
                        <div class="role-tags">                        
                            <span class="role-tag">디자인</span>
                            <span class="role-tag">마케팅</span>
                            <span class="role-tag">기획</span>
                        </div>
                    </div>
                    <div class="team-member">
                        <div class="member-photo">
                            <img src="/assets/홍규.png" alt="이홍규 CTO">
                        </div>
                        <h3>HARRY <span class="role-highlight">CTO</span></h3>
                        <div class="role-tags">
                            <span class="role-tag">개발</span>
                            <span class="role-tag">비지니스</span>
                            <span class="role-tag">기획</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `}function B(){return`
        <!-- First Section -->
        <section class="brand-first-section">
            <h1 class="brand-title">PreVIT LAB</h1>
            <p class="brand-subtitle">Prepare Your Vision with IT</p>
            
            <div class="brand-circles">
                <div class="brand-circle">
                    <span><span class="highlight">Pre</span>Pare</span>
                </div>
                <div class="brand-circle">
                    <span><span class="highlight">Vi</span>sion</span>
                </div>
                <div class="brand-circle">
                    <span class="highlight">IT</span>
                </div>
            </div>
            
            <div class="brand-divider"></div>
            
            <div class="brand-question">당신은 어떤 미래를 준비하고 있나요?</div>
            <div class="brand-answer">프레빗랩은 기술을 통해 비전을 구체화합니다.</div>
        </section>

        <!-- Second Section -->
        <section class="brand-second-section">
            <h2 class="work-title">우리가 일하는 방식</h2>
            
            <div class="work-cards-container">
                <div class="work-box">
                    <div class="work-box-title">빠른 실행</div>
                    <div class="work-box-text">좋은 아이디어는 많지만, 직접 해보는 용기는 드뭅니다.</div>
                    <div class="work-box-text">작더라도 직접 실험해보는 것을 가장 중요하게 생각합니다.</div>
                </div>
                
                <div class="work-box">
                    <div class="work-box-title">명확한 목적</div>
                    <div class="work-box-text">기술은 수단일 뿐입니다.</div>
                    <div class="work-box-text">우리가 왜 이것을 하는지, 무엇을 바꾸고 싶은지를 먼저 정의합니다.</div>
                </div>
                
                <div class="work-box">
                    <div class="work-box-title">효율 극대화</div>
                    <div class="work-box-text">복잡함은 줄이고, 간단하고 명확하게 일합니다.</div>
                    <div class="work-box-text">불필요한 절차보다는 결과를 만드는 데 집중합니다.</div>
                </div>
            </div>
        </section>
    `}function Y(){return`
        <style>
            .product-main-section {
                height: auto;
                background: #EDF2FB;
                position: relative;
                padding: 48px 0 80px 0;
            }
            
            .product-container {
                width: 1280px;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 48px;
                margin: 0 auto;
                position: relative;
            }
            
            .product-box {
                width: 850px;
                height: 617px;
                background: #FFFFFF;
                border-radius: 24px;
                position: relative;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
                overflow: hidden;
            }
            
            .product-box-bg {
                width: 100%;
                height: auto;
                object-fit: contain;
                object-position: top;
                position: absolute;
                top: 0;
                left: 0;
                z-index: 1;
            }
            
            .product-content {
                position: relative;
                z-index: 2;
                width: 100%;
                height: 100%;
            }
            
            .product-title {
                position: absolute;
                top: 231px;
                left: 50%;
                transform: translateX(-50%);
                font-family: 'Montserrat', sans-serif;
                font-weight: 700;
                font-size: 27px;
                color: #0D0E78;
                text-align: center;
                white-space: nowrap;
            }
            
            .product-subtitle {
                position: absolute;
                top: 292px;
                left: 50%;
                transform: translateX(-50%);
                font-family: 'Noto Sans KR', sans-serif;
                font-weight: 500;
                font-size: 24px;
                color: #000000;
                text-align: center;
                white-space: nowrap;
            }
            
            .product-description {
                position: absolute;
                top: 357px;
                left: 50%;
                transform: translateX(-50%);
                font-family: 'Noto Sans KR', sans-serif;
                font-weight: 400;
                font-size: 17px;
                color: #000000;
                text-align: center;
                line-height: 1.5;
                width: 90%;
            }
            
            .product-buttons {
                position: absolute;
                top: 466px;
                left: 50%;
                transform: translateX(-50%);
                display: flex;
                gap: 27px;
                align-items: center;
            }
            
            .product-button {
                width: 58px;
                height: 58px;
                border-radius: 50%;
                background: #FFFFFF;
                border: 2px solid #E5E5E5;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.3s ease;
                text-decoration: none;
            }
            
            .product-button:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
                border-color: #0D0E78;
            }
            
            .product-button img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                border-radius: 50%;
            }
            
            /* Mobile Responsive */
            @media (max-width: 1024px) {
                .product-main-section {
                    height: auto;
                    min-height: 100vh;
                    padding: 48px 0 60px 0;
                }
                
                .product-container {
                    width: 90%;
                    max-width: 800px;
                    padding: 20px;
                    position: relative;
                    top: auto;
                    left: auto;
                    transform: none;
                    margin: 0 auto;
                }
                
                .product-box {
                    width: 100%;
                    height: auto;
                    min-height: 500px;
                }
                
                .product-title {
                    top: 200px;
                    font-size: 24px;
                }
                
                .product-subtitle {
                    top: 250px;
                    font-size: 20px;
                }
                
                .product-description {
                    top: 300px;
                    font-size: 14px;
                    padding: 0 20px;
                }
                
                .product-buttons {
                    top: 420px;
                    gap: 20px;
                }
                
                .product-button {
                    width: 50px;
                    height: 50px;
                }
            }
            
            @media (max-width: 768px) {
                .product-main-section {
                    height: auto;
                    min-height: 100vh;
                    padding: 20px 0 60px 0;
                }
                
                .product-container {
                    width: 95%;
                    gap: 30px;
                    position: relative;
                    top: auto;
                    left: auto;
                    transform: none;
                    margin: 0 auto;
                }
                
                .product-box {
                    min-height: 400px;
                    margin: 0 auto;
                }
                
                .product-title {
                    top: 150px;
                    font-size: 20px;
                }
                
                .product-subtitle {
                    top: 185px;
                    font-size: 16px;
                    white-space: normal;
                    padding: 0 15px;
                }
                
                .product-description {
                    top: 230px;
                    font-size: 12px;
                    padding: 0 15px;
                    line-height: 1.4;
                }
                
                .product-buttons {
                    top: 320px;
                    gap: 15px;
                }
                
                .product-button {
                    width: 40px;
                    height: 40px;
                }
            }
            
            @media (max-width: 480px) {
                .product-container {
                    width: 100%;
                    padding: 10px;
                    gap: 20px;
                    position: relative;
                    top: auto;
                    left: auto;
                    transform: none;
                    margin: 0 auto;
                }
                
                .product-box {
                    min-height: 350px;
                }
                
                .product-title {
                    top: 120px;
                    font-size: 18px;
                }
                
                .product-subtitle {
                    top: 150px;
                    font-size: 14px;
                    padding: 0 10px;
                }
                
                .product-description {
                    top: 190px;
                    font-size: 11px;
                    padding: 0 10px;
                }
                
                .product-buttons {
                    top: 280px;
                    gap: 12px;
                }
                
                .product-button {
                    width: 35px;
                    height: 35px;
                }
            }
        </style>

        <!-- Product Section -->
        <section class="product-main-section">
            <div class="product-container">
                

                <div class="product-box" id="moket-box">
                    <img src="/assets/service_moket.png" alt="Moket Service" class="product-box-bg" onerror="this.onerror=null; this.src='/assets/service_rrobot.png';">
                    <div class="product-content">
                        <div class="product-title">Moket</div>
                        <div class="product-subtitle">[내 업무에 맞는 AI 도구 찾기 : 모켓 Moket]</div>
                        <div class="product-description">
                            직업·업무별로 맞는 AI 도구를 골라주는 한국형 AI 도구 디렉토리입니다.<br>
                            실제 작동 여부와 신뢰도를 검증해 추천하고, 직업별 AI 영향도까지 비교해 드려요.<br>
                            복잡한 AI 탐색은 끝, 내게 필요한 도구만 빠르게 찾아보세요.
                        </div>
                        <div class="product-buttons">
                            <a href="https://www.moket.kr/" target="_blank" class="product-button">
                                <img src="/assets/product_internet.png" alt="Internet" onerror="this.onerror=null; this.src='/assets/service_rrobot.png';">
                            </a>
                        </div>
                    </div>
                </div>
                <div class="product-box" id="taxaitest-box">
                    <img src="/assets/service_taxaitest.png" alt="세무 AI 테스트" class="product-box-bg" style="aspect-ratio:1280/316;object-fit:cover;object-position:center 27%">
                    <div class="product-content">
                        <div class="product-title">세무 AI 테스트</div>
                        <div class="product-subtitle">[AI와 함께 상속세 사건을 풀어 보는 세무능력 테스트]</div>
                        <div class="product-description">
                            의뢰인과 1:1 대화로 시작하고, 대화가 진행되면 관련 인물이 대화방에 들어옵니다.<br>
                            인물은 구체적으로 물어야 답합니다. 서류 이름·항목을 짚어 물으세요.<br>
                            15분 안에 상속세와 상속인별 납부액을 계산하세요.
                        </div>
                        <div class="product-buttons">
                            <a href="https://taxaitest.previtlab.com/?utm_source=brand-site&amp;utm_medium=referral" target="_blank" rel="noopener noreferrer" class="product-button" aria-label="세무 AI 테스트 열기">
                                <img src="/assets/product_internet.png" alt="Internet">
                            </a>
                        </div>
                    </div>
                </div>
                <div class="product-box" id="kongkong-box">
                    <img src="/assets/service_kongkong.webp" alt="콩콩파킹" class="product-box-bg" style="aspect-ratio:1280/316;object-fit:cover;object-position:center">
                    <div class="product-content">
                        <div class="product-title">콩콩파킹</div>
                        <div class="product-subtitle">[핸들을 돌려 주차하는 주차 연습 게임 : 콩콩파킹]</div>
                        <div class="product-description">
                            핸들과 기어, 페달로 차를 몰아 주차 칸에 넣는 모바일 주차 게임이에요.<br>
                            운전 연습장부터 시장 골목, 학교 앞, 주차 타워까지 여러 길에서 연습할 수 있어요.<br>
                            부딪혀도 괜찮아요, 몇 번이든 다시 해 보세요.
                        </div>
                        <div class="product-buttons">
                            <a href="https://www.moket.kr/kongkong?utm_source=brand-site&amp;utm_medium=referral" target="_blank" rel="noopener noreferrer" class="product-button" aria-label="콩콩파킹 소개 페이지">
                                <img src="/assets/product_internet.png" alt="Internet">
                            </a>
                            <a href="https://play.google.com/store/apps/details?id=com.congcongparking.app&amp;referrer=utm_source%3Dbrand-site%26utm_medium%3Dreferral" target="_blank" rel="noopener noreferrer" class="product-button" aria-label="Google Play에서 콩콩파킹 받기">
                                <img src="/assets/product_google.png" alt="Google Play">
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `}let u;document.addEventListener("DOMContentLoaded",function(){console.log("DOM loaded, initializing SPA"),T(async()=>{const{default:e}=await import("./router-CEFprUbb.js");return{default:e}},[],import.meta.url).then(({default:e})=>{u=new e,u.addRoute("/",$),u.addRoute("/brand",B),u.addRoute("/product",Y),console.log("Routes registered:",Array.from(u.routes.keys())),u.onRender=t=>{console.log("Route rendered:",t),y(),w(),k(),E()},u.init(),window.router=u}),y(),w(),k(),E(),document.body.style.opacity="0",document.body.style.transition="opacity 0.5s ease",setTimeout(()=>{document.body.style.opacity="1"},100),console.log("PreVIT SPA loaded successfully")});
