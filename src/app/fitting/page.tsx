import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "골프피팅샵 관리 프로그램 | 주식회사 인스로드",
  description:
    "고객 피팅 기록부터 예약·매출까지 골프피팅샵이 필요한 운영 업무를 하나의 화면으로. 손으로 적던 노트와 달력을 디지털로.",
  openGraph: {
    title: "골프피팅샵 관리 프로그램 — 피팅 노트와 장부를 한 화면으로",
    description:
      "고객·피팅 세션·예약·매출을 한 화면에서 관리하는 피팅샵 운영 프로그램.",
    type: "website",
    locale: "ko_KR",
  },
};

const APP_URL = "https://fitting.lording.co.kr";
const MAIL = "limbus2021@naver.com";
const TEL = "070-8064-1478";

const PROBLEMS = [
  "종이 노트에 적은 고객 피팅 기록을 다시 찾기 어렵습니다.",
  "예약 전화를 받으면서 종이 달력에 수기로 메모합니다.",
  "매출 집계가 월말마다 번거롭고 오차가 생깁니다.",
  "재방문 고객에게 이전 피팅 이력을 다시 묻게 됩니다.",
];

const FEATURES: { tag: string; title: string; items: [string, string][] }[] = [
  {
    tag: "01",
    title: "고객 관리",
    items: [
      [
        "고객 프로필·연락처",
        "이름·연락처·방문 횟수를 한곳에서 관리합니다.",
      ],
      [
        "피팅 이력 누적",
        "방문할 때마다 쌓인 피팅 기록이 고객 카드에서 바로 보입니다.",
      ],
    ],
  },
  {
    tag: "02",
    title: "피팅 세션 기록",
    items: [
      [
        "세션별 기록",
        "방문 날짜·피팅 내용·측정값·사용한 제품을 세션 단위로 기록합니다.",
      ],
      [
        "결과 노트",
        "피팅 결과와 다음 방문 시 참고할 메모를 자유롭게 남깁니다.",
      ],
    ],
  },
  {
    tag: "03",
    title: "예약 관리",
    items: [
      [
        "스케줄 확인",
        "오늘·이번 주 예약을 한 화면에서 보고, 신규 예약을 바로 등록합니다.",
      ],
      [
        "예약 변경·확정",
        "고객별 예약 상태를 바꾸고 메모를 남깁니다.",
      ],
    ],
  },
  {
    tag: "04",
    title: "매출 관리",
    items: [
      [
        "피팅·판매 집계",
        "피팅 요금과 매장에서 판매된 상품 매출을 함께 집계합니다.",
      ],
      [
        "기간별 리포트",
        "일·월·기간 단위로 매출 현황을 한눈에 봅니다.",
      ],
    ],
  },
];

const STEPS: [string, string][] = [
  [
    "고객 등록",
    "방문 고객의 기본 정보와 연락처를 한 번 등록합니다.",
  ],
  [
    "예약 잡기",
    "일정 표에서 바로 예약을 잡고, 고객 카드에 자동으로 연결됩니다.",
  ],
  [
    "피팅 세션 기록",
    "방문 당일 피팅 측정값과 결과·제품을 그대로 기록합니다.",
  ],
  [
    "매출 집계",
    "피팅과 판매가 자동으로 합산되어 매출 리포트에 반영됩니다.",
  ],
];

export default function FittingPage() {
  return (
    <>
      <header className="site-header scrolled">
        <div className="wrap nav">
          <Link
            href="/"
            className="brand"
            aria-label="주식회사 인스로드 홈으로"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/insroadlogo.png" alt="INSROAD" />
            <span className="brand-co">주식회사 인스로드</span>
          </Link>
          <div className="sw-nav">
            <Link href="/#products" className="sw-back">
              ← 전체 제품
            </Link>
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-cta sw-cta"
            >
              바로 써보기
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="hero sw-hero" id="top">
        <div className="hero-bg" />
        <div className="grid-lines" />
        <div className="wrap hero-inner">
          <span className="eyebrow">Fitting Shop Manager · 피팅샵 운영 통합 · 파일럿 운영 중</span>
          <h1 className="sw-h1">
            <span className="line">
              <span>피팅 노트와 예약 장부를,</span>
            </span>
            <span className="line">
              <span>
                <em>한 화면</em>으로
              </span>
            </span>
          </h1>
          <p className="lead">
            고객 피팅 기록부터 예약·매출까지 골프피팅샵이 필요한 운영
            업무를 하나의 화면으로 묶었습니다. 손으로 적던 노트와 달력을
            디지털로 정리하고 재방문을 놓치지 않습니다.
          </p>
          <div className="hero-actions">
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              바로 써보기 →
            </a>
            <a href="#features" className="btn btn-ghost">
              기능 살펴보기
            </a>
          </div>
        </div>
      </section>

      {/* PROBLEMS */}
      <section className="about sec-pad">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-tag">Problems</span>
            <h2>이런 피팅샵에 맞습니다</h2>
          </div>
          <ul className="sw-problems">
            {PROBLEMS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* FEATURES */}
      <section className="sec-pad" id="features">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-tag">Features</span>
            <h2>주요 기능</h2>
            <p>고객·피팅·예약·매출 네 영역이 한곳에서 연결됩니다.</p>
          </div>
          <div className="products-grid">
            {FEATURES.map((g) => (
              <div className="pcard" key={g.title}>
                <div className="sw-num">{g.tag}</div>
                <h3>{g.title}</h3>
                <dl className="sw-list">
                  {g.items.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="values sec-pad">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-tag">How to Use</span>
            <h2>이렇게 써요</h2>
          </div>
          <ol className="sw-steps">
            {STEPS.map(([k, v], i) => (
              <li key={k}>
                <span className="sw-step-n">{i + 1}</span>
                <h4>{k}</h4>
                <p>{v}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CONTACT */}
      <section className="sec-pad" id="contact">
        <div className="wrap">
          <div className="contact-box">
            <div>
              <span className="sec-tag">Contact</span>
              <h2>
                우리 매장에
                <br />
                도입을 원하시면
              </h2>
              <p>
                피팅샵 운영 방식과 쓰시던 장부·예약 방식을 알려주시면
                환경에 맞춰 세팅해 드립니다. 현재 파일럿 기간이라 요금은
                따로 안내드립니다.
              </p>
              <a
                href={`mailto:${MAIL}?subject=${encodeURIComponent("골프피팅샵 관리 프로그램 도입 문의")}`}
                className="btn btn-primary"
              >
                이메일로 문의하기 →
              </a>
            </div>
            <div className="contact-info">
              <div className="cinfo-row">
                <div className="k">서비스</div>
                <div className="v">
                  <a
                    href={APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    fitting.lording.co.kr
                  </a>
                </div>
              </div>
              <div className="cinfo-row">
                <div className="k">형태</div>
                <div className="v">웹 서비스 (PC·모바일 브라우저)</div>
              </div>
              <div className="cinfo-row">
                <div className="k">상태</div>
                <div className="v">파일럿 운영 중 · 추후 유료 전환 예정</div>
              </div>
              <div className="cinfo-row">
                <div className="k">이메일</div>
                <div className="v">
                  <a href={`mailto:${MAIL}`}>{MAIL}</a>
                </div>
              </div>
              <div className="cinfo-row">
                <div className="k">전화</div>
                <div className="v">
                  <a href={`tel:+82-${TEL.slice(1)}`}>{TEL}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="wrap">
          <div className="foot-bottom">
            <div>© 2026 InsRoad Co., Ltd. All rights reserved.</div>
            <Link href="/">인스로드 홈으로 →</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
