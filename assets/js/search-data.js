// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "HOME",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-home",
          title: "HOME",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/";
          },
        },{id: "nav-publications",
          title: "PUBLICATIONS",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "PROJECTS",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Updated December 15, 2026.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "TEACHING",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-people",
          title: "PEOPLE",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-gallery",
          title: "GALLERY",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/gallery/";
          },
        },{id: "news-dolab-officially-opened",
          title: 'DOLab Officially Opened',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_dolab_opening/";
            },},{id: "news-홍진영-학생-2026-산업공학회-춘계공동학술대회-발표",
          title: '홍진영 학생, 2026 산업공학회 춘계공동학술대회 발표',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_industrial_engineering_conference_2026/";
            },},{id: "news-2026년-국가연구실-2-0-사업-선정",
          title: '2026년 국가연구실 2.0 사업 선정',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_national_research_lab_2026/";
            },},{id: "news-헬스케어제품-멀티모달형-ai-플랫폼-기반구축-사업-선정",
          title: '헬스케어제품 멀티모달형 AI 플랫폼 기반구축 사업 선정',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_healthcare_multimodal_ai_2026/";
            },},{id: "news-ieee-case-2026-연구-발표",
          title: 'IEEE CASE 2026 연구 발표',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_ieee_case_2026/";
            },},{id: "news-ai-원전제조-혁신연구센터-산학연계-공동연구-착수",
          title: 'AI-원전제조 혁신연구센터 산학연계 공동연구 착수',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_nuclear_manufacturing_research_2026/";
            },},{id: "news-방산-ax-혁신인재-학습설계-토크콘서트-참여",
          title: '방산 AX 혁신인재 학습설계 토크콘서트 참여',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_dax_talk_concert_2026/";
            },},{id: "news-guest-editors-for-a-special-issue-of-mathematics",
          title: 'Guest Editors for a Special Issue of Mathematics',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_mathematics_special_issue/";
            },},{id: "news-해군교육사령부-국방과학연구소-통합세미나-발표",
          title: '해군교육사령부–국방과학연구소 통합세미나 발표',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_defense_ai_seminar_2026/";
            },},{id: "news-cwnu-sw-dna-글로벌-산학-해커톤-참가",
          title: 'CWNU SW-DNA² 글로벌 산학 해커톤 참가',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_global_industry_hackathon_2026/";
            },},{id: "news-김예원-김혜빈-학생-lg전자와-함께하는-ax-해커톤-대상-수상",
          title: '김예원·김혜빈 학생, LG전자와 함께하는 AX 해커톤 대상 수상',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_lg_ax_hackathon_award_2026/";
            },},{id: "news-한화시스템-기업탐방-및-세미나-참여",
          title: '한화시스템 기업탐방 및 세미나 참여',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_hanwha_systems_visit_2026/";
            },},{id: "news-kdbc-2026-참가-및-연구-발표",
          title: 'KDBC 2026 참가 및 연구 발표',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_kdbc_2026/";
            },},{id: "news-하우진-학생이-참여한-oops-spotters-팀-제2회-apctt-국제-해커톤-ux상-수상",
          title: '하우진 학생이 참여한 ‘Oops Spotters’ 팀, 제2회 APCTT 국제 해커톤 UX상 수상',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_apctt_hackathon_award_2026/";
            },},{id: "projects-",
          title: '',
          description: "첨단산업 인재양성 부트캠프사업(인공지능분야)",
          section: "Projects",},{id: "projects-",
          title: '',
          description: "암모니아 연료추진선박 벙커링 안전성 확보를 위한 지능형 퍼징-스크리버 통합 예측제어 시스템 개발",
          section: "Projects",},{id: "projects-",
          title: '',
          description: "BK21 DNA2+인공지능융합교육연구단",
          section: "Projects",},{id: "projects-",
          title: '',
          description: "BK21 DNA2+인공지능융합교육연구단",
          section: "Projects",},{id: "projects-",
          title: '',
          description: "AI 기반 디지털트윈 객체 메타데이터 자동생성 기술개발",
          section: "Projects",},{id: "projects-",
          title: '',
          description: "국립창원대학교 G-램프(LAMP)사업단_3차년도_본예산",
          section: "Projects",},{id: "projects-",
          title: '',
          description: "인간 중심 - 탄소 중립 글로벌 공급망 연구센터",
          section: "Projects",},{id: "projects-",
          title: '',
          description: "산업통상자원부 바이오산업기반구축사업",
          section: "Projects",},{id: "projects-",
          title: '',
          description: "LG전자 글로벌대학기술센터 산학연구과제 (2차년도)",
          section: "Projects",},{id: "projects-",
          title: '',
          description: "LG 키친솔루션-국립창원대학교 KAMP 교육(키친솔루션·빌트인쿠킹솔루션)",
          section: "Projects",},{id: "projects-",
          title: '',
          description: "삼성중공업 이상치 탐지 및 배원시뮬레이터 개발",
          section: "Projects",},{id: "projects-",
          title: '',
          description: "SMR² 플랫폼 국가연구소",
          section: "Projects",},{id: "projects-",
          title: '',
          description: "SW중심대학(국립창원대)",
          section: "Projects",},{id: "projects-",
          title: '',
          description: "프로세스 마이닝을 활용한 고객 사용 패턴 기반 개인화 스마트 운전 로직 개발",
          section: "Projects",},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/CV_DoheeKim.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6B%69%6D%64%6F%68%65%65@%63%68%61%6E%67%77%6F%6E.%61%63.%6B%72", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/dohee-kim-99a694305", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-8153-1422", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Dohee-Kim-6/", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=L6k7jvIAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
