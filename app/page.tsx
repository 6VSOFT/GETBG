"use client";

import { useMemo, useState } from "react";

const FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=61588438970128";
const WHATSAPP_NUMBER = "601110768852";

const timeSlots = ["14:00", "17:00", "20:00"];
const interests = ["轻松派对", "策略烧脑", "阵营推理", "亲子同乐"];

export default function Home() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("20:00");
  const [guests, setGuests] = useState(4);
  const [interest, setInterest] = useState("轻松派对");
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const minDate = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const requestText = `你好，我想预约到店玩桌游！
日期：${date || "待确认"}
时间：${time}
人数：${guests} 位
偏好：${interest}
称呼：${name || "未填写"}${notes ? `\n备注：${notes}` : ""}`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    requestText,
  )}`;

  function submitBooking(event: React.FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    setCopied(false);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setTimeout(() => {
      document.getElementById("booking-result")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 60);
  }

  async function copyRequest() {
    await navigator.clipboard.writeText(requestText);
    setCopied(true);
  }

  return (
    <main>
      <nav className="nav shell" aria-label="主导航">
        <a className="brand" href="#top" aria-label="GET BOARD GAME 首页">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>
            <strong>GET!</strong>
            <small>BOARDGAME</small>
          </span>
        </a>
        <div className="nav-links">
          <a href="#how">怎么玩</a>
          <a href="#games">游戏偏好</a>
          <a className="nav-cta" href="#book">
            立即预约
          </a>
        </div>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span />
            今晚，别只滑手机
          </div>
          <h1>
            把朋友叫齐，
            <br />
            <em>开一局。</em>
          </h1>
          <p>
            新手也能马上上桌。告诉我们人数和喜好，店家帮你留位、选游戏，
            轻松开始一场好玩的桌游聚会。
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#book">
              预约一桌 <span>↗</span>
            </a>
            <a className="text-link" href={FACEBOOK_URL} target="_blank" rel="noreferrer">
              浏览 Facebook 专页 <span>→</span>
            </a>
          </div>
          <div className="social-proof">
            <div className="faces" aria-hidden="true">
              <span>😎</span><span>🧠</span><span>🥳</span><span>🎲</span>
            </div>
            <p><strong>新手友好</strong><br />不会玩？我们教你。</p>
          </div>
        </div>

        <div className="hero-art" aria-label="GET BOARDGAME 品牌与立体桌游组件">
          <div className="css-brand-lockup" aria-hidden="true">
            <strong>GET!</strong>
            <span>BOARDGAME</span>
            <i>◆</i>
          </div>
          <div className="board-platform" aria-hidden="true">
            <i /><i /><i /><i /><i /><i />
          </div>
          <div className="iso-cube cube-one" aria-hidden="true"><i /><i /><i /></div>
          <div className="iso-cube cube-two" aria-hidden="true"><i /><i /><i /></div>
          <div className="floating-die" aria-hidden="true">
            <i /><i /><i /><i />
          </div>
          <div className="floating-pawn" aria-hidden="true"><i /></div>
        </div>
      </section>

      <section className="ticker" aria-label="桌游体验特色">
        <div>
          <span>轻松组局</span><b>✦</b><span>新手教学</span><b>✦</b>
          <span>精选桌游</span><b>✦</b><span>朋友聚会</span><b>✦</b>
          <span>轻松组局</span><b>✦</b><span>新手教学</span>
        </div>
      </section>

      <section className="experience shell" id="how">
        <div className="section-heading">
          <span className="section-number">01</span>
          <div>
            <p className="kicker">JUST SHOW UP</p>
            <h2>你带朋友，<br /><em>我们搞定游戏。</em></h2>
          </div>
          <p className="section-intro">
            不用研究规则，不用纠结选什么。预约后告诉我们你的偏好，
            到店就能开玩。
          </p>
        </div>
        <div className="steps">
          <article>
            <span>01</span>
            <div className="step-icon calendar-icon"><i /><i /><i /></div>
            <h3>选个时间</h3>
            <p>填写日期、时段和人数，只需一分钟。</p>
          </article>
          <article>
            <span>02</span>
            <div className="step-icon cards-icon"><i /><i /></div>
            <h3>告诉我们喜好</h3>
            <p>派对、策略、推理或亲子，总有适合的一局。</p>
          </article>
          <article>
            <span>03</span>
            <div className="step-icon trophy-icon">★</div>
            <h3>到店开玩</h3>
            <p>店员协助选游戏、讲规则，你只管享受。</p>
          </article>
        </div>
      </section>

      <section className="game-moods" id="games">
        <div className="shell">
          <div className="moods-copy">
            <p className="kicker light">PICK YOUR VIBE</p>
            <h2>今天想玩<br /><em>哪一种快乐？</em></h2>
            <p>不需要知道游戏名字。选一个气氛，我们帮你配对。</p>
          </div>
          <div className="mood-grid">
            {[
              ["派对热场", "笑声大、规则少、马上熟", "15–45 MIN", "yellow"],
              ["策略烧脑", "精算每一步，赢得漂亮", "60–120 MIN", "blue"],
              ["阵营推理", "说服、怀疑，直到真相揭晓", "30–90 MIN", "pink"],
              ["亲子同乐", "大小朋友都能一起投入", "20–60 MIN", "mint"],
            ].map(([title, copy, duration, color], index) => (
              <article className={`mood-card ${color}`} key={title}>
                <span className="mood-index">0{index + 1}</span>
                <div className="mood-symbol">{["☺", "♟", "?", "✦"][index]}</div>
                <h3>{title}</h3>
                <p>{copy}</p>
                <small>{duration}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="booking shell" id="book">
        <div className="booking-copy">
          <p className="kicker">SAVE YOUR SEAT</p>
          <h2>下一局，<br /><em>等你上桌。</em></h2>
          <p>
            送出预约需求后，网站会自动打开 WhatsApp，并把完整预约信息传给店家。
            店家确认后，座位就为你留好。
          </p>
          <div className="booking-note">
            <span>!</span>
            <p><strong>预约说明</strong><br />实际时段与座位以店家回复确认为准。</p>
          </div>
        </div>

        <form className="booking-form" onSubmit={submitBooking}>
          <div className="form-top">
            <span>预约需求</span>
            <small>STEP 1 / 2</small>
          </div>
          <label>
            选择日期
            <input
              type="date"
              min={minDate}
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
            />
          </label>
          <fieldset>
            <legend>选择时段</legend>
            <div className="choice-row">
              {timeSlots.map((slot) => (
                <button
                  type="button"
                  className={time === slot ? "selected" : ""}
                  onClick={() => setTime(slot)}
                  key={slot}
                >
                  {slot}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>人数</legend>
            <div className="counter">
              <button type="button" onClick={() => setGuests(Math.max(2, guests - 1))} aria-label="减少人数">−</button>
              <strong>{guests} <small>位</small></strong>
              <button type="button" onClick={() => setGuests(Math.min(12, guests + 1))} aria-label="增加人数">＋</button>
            </div>
          </fieldset>
          <fieldset>
            <legend>游戏偏好</legend>
            <div className="interest-grid">
              {interests.map((item) => (
                <button
                  type="button"
                  className={interest === item ? "selected" : ""}
                  onClick={() => setInterest(item)}
                  key={item}
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>
          <label>
            怎么称呼你
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="你的名字"
              required
            />
          </label>
          <label>
            备注 <small>选填</small>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="例如：有两位完全没玩过桌游"
              rows={3}
            />
          </label>
          <button className="submit-button" type="submit">
            WhatsApp 发送预约 <span>→</span>
          </button>
        </form>

        {submitted && (
          <div className="booking-result" id="booking-result" role="status">
            <div>
              <span className="result-check">✓</span>
              <div>
                <p className="kicker">STEP 2 / 2</p>
                <h3>预约信息已准备好</h3>
                <p>WhatsApp 已打开；发送信息后，等待店家确认即可。</p>
              </div>
            </div>
            <pre>{requestText}</pre>
            <div className="result-actions">
              <button type="button" onClick={copyRequest}>
                {copied ? "已复制 ✓" : "复制预约信息"}
              </button>
              <a href={whatsappUrl} target="_blank" rel="noreferrer">
                再次打开 WhatsApp <span>↗</span>
              </a>
            </div>
          </div>
        )}
      </section>

      <footer>
        <div className="shell footer-top">
          <div>
            <p className="kicker light">YOUR TURN</p>
            <h2>少一点萤幕，<br /><em>多一点真实笑声。</em></h2>
          </div>
          <a className="footer-cta" href="#book">预约开局 <span>↗</span></a>
        </div>
        <div className="shell footer-bottom">
          <a className="brand brand-light" href="#top">
            <span className="brand-mark"><i /><i /><i /></span>
            <span><strong>GET!</strong><small>BOARDGAME</small></span>
          </a>
          <p>桌游 · 朋友 · 好时光</p>
          <a href={FACEBOOK_URL} target="_blank" rel="noreferrer">Facebook ↗</a>
        </div>
      </footer>
    </main>
  );
}
