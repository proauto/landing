// Product page component  
export function ProductComponent() {
    return `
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
    `;
}