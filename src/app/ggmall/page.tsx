import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "공구마켓 — 매장용 소비자 공동구매 모객 프로그램 | 주식회사 인스로드",
  description:
    "마트·소매점이 소비자에게 공동구매 기회를 열어주는 매장용 프로그램. 선결제·배송 없이, 참여 신청만 받고 매장에서 직접 결제·수령합니다.",
  openGraph: {
    title: "공구마켓 — 매장 공동구매, 가장 가벼운 방식으로",
    description:
      "매장이 공구 상품을 등록하고 소비자는 참여 신청만. 결제와 수령은 매장에서 직접.",
    type: "website",
    locale: "ko_KR",
  },
};

const APP_URL = "https://ggmall.insroad.co.kr";
const MAIL = "limbus2021@naver.com";
const TEL = "070-8064-1478";

const PROBLEMS = [
  "단골 손님에게 더 좋은 가격을 제공하고 싶은데 쇼핑몰을 따로 운영하기는 부담스럽습니다.",
  "사입 수량을 미리 맞추고 싶지만 소비자들이 선결제를 꺼립니다.",
  "쇼핑몰 플랫폼의 배송·반품 처리까지 떠안기엔 매장이 감당하기 어렵습니다.",
  "공구 상품을 몇 명이나 가져갈지 사전에 파악하기 어렵습니다.",
];

const FEATURES: { tag: string; title: string; items: [string, string][] }[] = [
  {
    tag: "01",
    title: "매장이 공구 상품 등록",
    items: [
      [
        "상품·가격 등록",
        "판매할 공구 상품과 공구 가격을 매장이 직접 등록합니다.",
      ],
      [
        "마감 조건 설정",
        "공구 마감일과 목표 수량(혹은 무제한)을 매장이 자유롭게 정합니다.",
      ],
    ],
  },
  {
    tag: "02",
    title: "소비자 참여 신청",
    items: [
      [
        "참여 신청 접수",
        "소비자는 참여 신청만 하면 끝 — 가입·선결제·앱 설치가 필요하지 않습니다.",
      ],
      [
        "매장별 공구 목록",
        "각 매장이 올린 공구 상품을 한 화면에서 보고 원하는 것을 선택합니다.",
      ],
    ],
  },
  {
    tag: "03",
    title: "참여자 집계·현황",
    items: [
      [
        "실시간 신청자 수",
        "매장은 공구별 참여자 수를 실시간으로 확인하며 사입 수량을 조정합니다.",
      ],
      [
        "목표 달성 현황",
        "목표 수량이 있으면 달성률을 함께 보여 줍니다.",
      ],
    ],
  },
  {
    tag: "04",
    title: "매장에서 직접 결제·수령",
    items: [
      [
        "선결제 없음",
        "플랫폼은 참여 모객만. 결제는 소비자가 매장에 방문해 직접 진행합니다.",
      ],
      [
        "배송 없음",
        "소비자는 매장에 직접 와서 상품을 받아갑니다. 플랫폼 배송·반품이 없으니 매장의 부담도 작습니다.",
      ],
    ],
  },
];

const STEPS: [string, string][] = [
  [
    "매장이 공구 상품 등록",
    "공구 가격·마감일·목표 수량을 정해 상품을 올립니다.",
  ],
  [
    "소비자가 참여 신청",
    "매장이 공유한 링크로 들어와 참여 신청만 합니다. 선결제 없음.",
  ],
  [
    "매장이 사입 후 안내",
    "참여자 수에 맞춰 사입하고, 소비자에게 수령 안내를 보냅니다.",
  ],
  [
    "매장에서 결제·수령",
    "소비자가 매장에 방문해 직접 결제하고 상품을 받아갑니다.",
  ],
];

export default function GgmallPage() {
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
          <span className="eyebrow">GGMALL · 매장용 공동구매 모객 · 파일럿 운영 중</span>
          <h1 className="sw-h1">
            <span className="line">
              <span>매장 손님을 위한 공동구매,</span>
            </span>
            <span className="line">
              <span>
                <em>가장 가벼운 방식</em>으로
              </span>
            </span>
          </h1>
          <p className="lead">
            마트·소매점이 소비자에게 공동구매 기회를 열어주는 매장용
            프로그램입니다. 선결제·배송 없이 참여 신청만 받고, 결제와
            수령은 매장에서 직접 이뤄집니다.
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
            <h2>이런 매장에 맞습니다</h2>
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
            <p>매장이 하고, 소비자가 참여하고, 수령은 매장에서. 그게 전부입니다.</p>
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
            <span className="sec-tag">How It Works</span>
            <h2>이렇게 운영됩니다</h2>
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
                매장 규모와 자주 다루는 상품을 알려주시면 환경에 맞춰
                세팅해 드립니다. 현재 파일럿 기간이라 요금은 따로
                안내드립니다.
              </p>
              <a
                href={`mailto:${MAIL}?subject=${encodeURIComponent("공구마켓 도입 문의")}`}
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
                    ggmall.insroad.co.kr
                  </a>
                </div>
              </div>
              <div className="cinfo-row">
                <div className="k">운영 방식</div>
                <div className="v">
                  매장 모객만 담당 · 결제·수령은 매장에서 직접
                </div>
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
