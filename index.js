$(document).ready(function(){

    gsap.registerPlugin(ScrollTrigger);

    //////////////////////////////////////////////////////
    // 0. 모바일 높이(--vh) 설정 (추가됨)
    //////////////////////////////////////////////////////
    function setScreenSize() {
        // 브라우저의 실제 내부 높이의 1%를 계산
        let vh = window.innerHeight * 0.01;
        // :root(html) 요소에 --vh 변수 값을 세팅
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }

    // 초기 실행
    setScreenSize();

    // 창 크기 변경 시 다시 실행 (디바이스 회전 및 주소창 변화 대응)
    $(window).on('resize', function() {
        setScreenSize();
    });



    //////////////////////////////////////////////////////
    // 1. 헤더
    //////////////////////////////////////////////////////
    let lastScrollTop = 0;
    const delta = 5; // 최소 스크롤 단위 (너무 예민하지 않게)

    $(window).on("scroll", function() {
        let st = $(this).scrollTop();

        // 1. 아주 상단(150px 미만)일 때는 항상 보이기
        if (st <= 150) {
            $("header").removeClass("hide");
            return;
        }

        // 2. 스크롤 방향 감지
        if (Math.abs(lastScrollTop - st) <= delta) return;

        if (st > lastScrollTop) {
            // 내려가는 중 -> 숨김
            $("header").addClass("hide");
        } else {
            // 올라오는 중 -> 보여줌
            $("header").removeClass("hide");
        }

        lastScrollTop = st;
    });

///////////// 2차 노출 햄버거 버튼
    $(".utility-btn").click(function(){
        const isOpen = $(".utility").hasClass("active");

        if (isOpen) {
            // 🔥 닫힐 때 초기화
            $(".utility-sub-menu").hide();
            $(".utility-gnb-list > li").removeClass("on");
        }

        $(".utility").toggleClass("active");
        $("body").toggleClass("menu-open");
    });

///////////// 2차 노출 내용
        // 메인 메뉴(a태그)를 클릭했을 때
        $('.utility-gnb-list > li > a').on('click', function(e) {
            // 부모인 li를 찾음
            const $parentLi = $(this).parent('li');
            // 해당 메뉴 아래의 서브메뉴
            const $subMenu = $(this).next('.utility-sub-menu');

            // 서브메뉴가 있는 경우에만 동작 (링크 이동 방지)
            if ($subMenu.length > 0) {
                e.preventDefault(); // 클릭 시 페이지 이동(href="#") 방지

                // 1. 클릭한 메뉴가 이미 열려있는지 확인
                if ($parentLi.hasClass('on')) {
                    // 이미 열려있다면 닫기
                    $subMenu.hide();
                    $parentLi.removeClass('on');
                } else {
                    // 2. 다른 열려있는 모든 서브메뉴 닫기
                    $('.utility-sub-menu').hide();
                    $('.utility-gnb-list > li').removeClass('on');

                    // 3. 클릭한 메뉴의 서브메뉴만 열기
                    $subMenu.show();
                    $parentLi.addClass('on');
                }
            }
        });



    //////////////////////////////////////////////////////
    // 2. 메인 비주얼
    //////////////////////////////////////////////////////
    $(".hero-visual").css({
        transform: "scale(1)",
        backgroundPosition: "bottom",
        marginTop: "55px"
    });

    setTimeout(() => {
        $(".hero-headline").css({
            transition: "transform 0.5s cubic-bezier(0.52, 0.62, 0.35, 1.06)",
            transform: "translateY(0)"
        });
    }, 100);

    setTimeout(() => {
        $(".hero-title .line-wrapper span i").css({
            transition: "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease",
            transform: "translateY(0)"
        });
    }, 700);



    //////////////////////////////////////////////////////
    // 3. 언어 선택
    //////////////////////////////////////////////////////
    $(".lang-btn").click(function(e){
        e.stopPropagation();
        $(".family-list").hide();
        $(".language-list").toggle();
    });
    $(".lang-btn, .language-list").click(function(e){
        e.stopPropagation();
    });
    $(".gnb").mouseenter(function(){
        $(".language-list").hide();
    });
    $(document).click(function(){
        $(".language-list").hide();
    });
    $(window).on("scroll", function() {
        $(".language-list").hide();
    });



    //////////////////////////////////////////////////////
    // 4. 프로젝트 (timeline)
    //////////////////////////////////////////////////////

    const mm = gsap.matchMedia();

//////////////////////////////////////
    // PC (769px 이상)
//////////////////////////////////////
    mm.add("(min-width: 769px)", () => {

        const projectTl = gsap.timeline({
            scrollTrigger: {
                trigger: ".project",
                start: "top 80%",
                once: true
            }
        });

        projectTl.to(".project .section-title", {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out"
        })
        .add(() => startProjectAnimation(), "-=0.3");


        function startProjectAnimation(){
            gsap.utils.toArray(".project-item").forEach((item, i) => {

                const mask = item.querySelector(".mask");
                const imgWrap = item.querySelector(".img-wrap");
                const text = item.querySelector(".project-content");

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: item,
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    },
                    onComplete: () => item.style.pointerEvents = "auto",
                    onReverseComplete: () => item.style.pointerEvents = "none"
                });

                tl.set(mask, { transformOrigin: "bottom" })
                .to(mask, {
                    scaleY: 1,
                    duration: 0.2,
                    ease: "power3.inOut"
                })
                .to([imgWrap, text], {
                    opacity: 1,
                    duration: 0.05
                }, 0.2)
                .set(mask, { transformOrigin: i % 2 === 0 ? "left" : "right" })
                .to(mask, {
                    scaleX: 0,
                    duration: 0.5,
                    ease: "power3.inOut"
                })
                .fromTo(text,
                    { x: i % 2 === 0 ? -70 : 70 },
                    { x: 0, duration: 0.9, ease: "power2.out" },
                    "-=0.8"
                );
            });
        }

    });

//////////////////////////////////////
    // 모바일 (768px 이하)
//////////////////////////////////////
    mm.add("(max-width: 768px)", () => {

        // 타이틀
        gsap.to(".project .section-title", {
            scrollTrigger: {
                trigger: ".project",
                start: "top 80%",
                once: true
            },
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out"
        });

        // 리스트 (li 하나씩 등장)
        gsap.utils.toArray(".project-item").forEach((item) => {
            gsap.to(item, {
                scrollTrigger: {
                    trigger: item,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                },
                y: 0,
                opacity: 1,
                duration: 0.6,
                ease: "power3.out"
            });
        });

    });



    //////////////////////////////////////////////////////
    // 5. 전시 섹션 (timeline)
    //////////////////////////////////////////////////////
    const mm2 = gsap.matchMedia();

//////////////////////////////////////
    // PC (769px 이상)
//////////////////////////////////////
    mm2.add("(min-width: 769px)", () => {

        const exhibitionTl = gsap.timeline({
            scrollTrigger: {
                trigger: ".exhibition",
                start: "top 80%",
                toggleActions: "play reverse play reverse"
            }
        });

        exhibitionTl
        .fromTo(".exhibition-header",
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }
        )
        .fromTo(".exhibition-item",
            { y: 30, opacity: 0 },
            { 
                y: 0, 
                opacity: 1, 
                duration: 0.5, 
                ease: "power3.out"
            },
            "-=0.2"
        );

    });

//////////////////////////////////////
    // 모바일 (768px 이하)
//////////////////////////////////////
    mm2.add("(max-width: 768px)", () => {

        // 헤더
        gsap.fromTo(".exhibition-header",
            { y: 60, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.5,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".exhibition",
                    start: "top 80%",
                }
            }
        );

        // 👉 li 하나씩
        gsap.utils.toArray(".exhibition-item").forEach((item) => {
            gsap.fromTo(item,
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: item,
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });

    });



    //////////////////////////////////////////////////////
    // 6. 뉴스 섹션
    //////////////////////////////////////////////////////
    let newsSwipers = [];

    // 1. Swiper 초기화
    function initSwiper() {
        $(".news-panel").each(function (index, element) {
            newsSwipers[index] = new Swiper(element, {
                slidesPerView: 1,
                spaceBetween: 20,
                pagination: {
                    el: $(element).find(".swiper-pagination")[0],
                    clickable: true,
                },
                breakpoints: {
                    769: {
                        allowTouchMove: false,
                        slidesPerView: 3,
                        spaceBetween: 42,
                    }
                }
            });
        });
    }

    initSwiper();

    // [중요] 초기 상태 강제 설정 (보였다가 사라지는 현상 방지)
    // 페이지 로드 직후 모든 뉴스 아이템을 애니메이션 준비 상태로 숨깁니다.
    gsap.set(".news-top, .news-tab ul, .news-item", { 
        y: 60, 
        opacity: 0 
    });

    // 2. 탭 클릭 이벤트
    $(".news-tab button").click(function () {
        const tabId = $(this).data("tab");
        const $currentPanel = $("#" + tabId);

        if ($(this).hasClass("active")) return;

        $(".news-tab button").removeClass("active").attr("aria-selected", "false");
        $(this).addClass("active").attr("aria-selected", "true");

        $(".news-panel").removeClass("active").hide();
        $currentPanel.addClass("active").show();

        // Swiper 레이아웃 재계산
        newsSwipers.forEach(swiper => swiper.update());

        // 탭 전환 시 애니메이션 (이미 보여진 상태여도 다시 슥 올라옴)
        gsap.fromTo($currentPanel.find(".news-item"), 
            { y: 60, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }
        );
    });

    // 3. 스크롤 트리거 (뉴스 섹션 전체 등장)
    const newsST = gsap.timeline({
        scrollTrigger: {
            trigger: ".news",
            start: "top 80%",
            toggleActions: "play none none reverse", // 한 번 재생 후 상태 유지
            once: true // 중요: 한 번만 실행되도록 확실히 고정
        }
    });

    newsST
        .to(".news-top", { y: 0, opacity: 1, duration: 0.6 })
        .to(".news-tab ul", { y: 0, opacity: 1, duration: 0.6 }, "-=0.4")
        .to(".news-panel .news-item", {
            y: 0, 
            opacity: 1, 
            duration: 0.6,
        }, "-=0.4");



    //////////////////////////////////////////////////////
    // 7. 패밀리 사이트
    //////////////////////////////////////////////////////
    $(".family-site").click(function(e){
        // 1. 이벤트 버블링 방지
        e.stopPropagation();

        const $list = $(this).find(".family-list");
        const isVisible = $list.is(":visible");

        // 다른 열려있는 family-list가 있다면 모두 숨기기
        $(".family-list").not($list).hide();
        // 패밀리 사이트 열 때 언어 선택 리스트 닫기
        $(".language-list").hide();

        if (isVisible) {
            $list.hide();
        } else {
            // 2. 위치 계산 로직
            $list.css({ display: "block", visibility: "hidden" });
            const listHeight = $list.outerHeight();
            $list.css({ display: "none", visibility: "visible" });

            const btnTop = $(this).offset().top;
            const scrollTop = $(window).scrollTop();
            const windowHeight = $(window).height();

            if(btnTop > scrollTop + windowHeight - listHeight){
                $list.addClass("up");
            } else {
                $list.removeClass("up");
            }

            $list.show();
        }
    });

    // 3. 바깥 영역 클릭 시 메뉴 닫기
    $(document).click(function(){
        $(".family-list").hide();
    });

    // 4. 화면 스크롤 시 메뉴 닫기
    $(window).on("scroll", function() {
        // 열려있는 모든 패밀리 사이트 리스트를 즉시 숨깁니다.
        $(".family-list").hide();
    });



    //////////////////////////////////////////////////////
    // 8. 탑 버튼
    //////////////////////////////////////////////////////
    $(window).on("scroll", function(){
        if($(this).scrollTop() > 900){
            $("#top-btn").fadeIn();
        }else{
            $("#top-btn").fadeOut();
        }
    });

    $("#top-btn").click(function () {
        $("html, body").animate({
            scrollTop: 0
        }, 600);
    });

});