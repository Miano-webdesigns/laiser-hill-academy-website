export const CHRISTMAS_CSS = `:root {
  --xmas-crimson: #c0233a;
  --xmas-crimson-dark: #98182c;
  --xmas-gold: #d4a537;
  --xmas-pine: #bfd8de;
  --xmas-pine-deep: #8fb3bd;
  --xmas-snow: #f4f2ef;
  --xmas-grey: #555555;
}

/* Greeting banner */
.xmas-banner {
  position: relative;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 10px 48px 10px 16px;
  background: var(--xmas-crimson);
  color: #ffffff;
}

.xmas-banner-inner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  max-width: 1280px;
}

.xmas-banner p {
  max-width: 1040px;
  margin: 0;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.45;
  letter-spacing: 0.01em;
  text-align: center;
  text-wrap: balance;
}

.xmas-banner-star {
  flex: 0 0 auto;
  color: var(--xmas-gold);
  fill: var(--xmas-gold);
}

.xmas-banner-close {
  position: absolute;
  top: 50%;
  right: 10px;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 1px solid rgb(255 255 255 / 0.4);
  border-radius: 50%;
  background: transparent;
  color: #ffffff;
  transform: translateY(-50%);
  transition: background-color 160ms ease;
}

.xmas-banner-close:hover {
  background: rgb(255 255 255 / 0.16);
}

.xmas-banner-close:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 2px;
}

/* Snowfall and toggle */
.xmas-snow {
  position: fixed;
  inset: 0;
  z-index: 12;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.xmas-snow-toggle {
  position: fixed;
  bottom: 16px;
  left: 16px;
  z-index: 60;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 32px;
  padding: 7px 11px;
  border: 1px solid rgb(191 216 222 / 0.95);
  border-radius: 999px;
  background: rgb(244 242 239 / 0.94);
  box-shadow: 0 4px 14px rgb(30 55 66 / 0.12);
  color: var(--xmas-grey);
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.01em;
  backdrop-filter: blur(8px);
  transition: background-color 160ms ease, border-color 160ms ease;
}

.xmas-snow-toggle:hover:not(:disabled) {
  border-color: var(--xmas-pine-deep);
  background: #ffffff;
}

.xmas-snow-toggle:focus-visible {
  outline: 2px solid var(--xmas-crimson);
  outline-offset: 2px;
}

.xmas-snow-toggle:disabled {
  cursor: default;
  opacity: 0.72;
}

/* Tiny gold star beside the header crest */
html.christmas-mode .brand {
  position: relative;
}

html.christmas-mode .brand::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 47px;
  width: 13px;
  height: 13px;
  background: linear-gradient(135deg, #f0c75e, var(--xmas-gold) 62%, #b6831d);
  clip-path: polygon(50% 0%, 61% 34%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 34%);
  filter: drop-shadow(0 1px 1px rgb(84 56 12 / 0.28));
  pointer-events: none;
  transform: translateY(-34px) rotate(-12deg);
}

/* Homepage greeting card */
.xmas-card-section {
  position: relative;
  overflow: hidden;
  padding: clamp(42px, 5.5vw, 72px) 18px;
  background: var(--xmas-snow);
  border-top: 1px solid rgb(191 216 222 / 0.55);
  border-bottom: 1px solid rgb(191 216 222 / 0.55);
}

.xmas-card {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 1000px;
  min-height: clamp(460px, 62vw, 660px);
  margin: 0 auto;
  overflow: hidden;
  isolation: isolate;
  border: 1px solid rgb(191 216 222 / 0.95);
  border-radius: clamp(22px, 3vw, 34px);
  background:
    radial-gradient(circle at 50% 0%, rgb(255 255 255 / 0.95) 0%, rgb(255 255 255 / 0) 44%),
    linear-gradient(145deg, #fbfaf8 0%, var(--xmas-snow) 48%, #edf4f5 100%);
  box-shadow:
    0 32px 80px rgb(28 52 64 / 0.13),
    0 4px 18px rgb(28 52 64 / 0.06);
}

.xmas-card::before {
  content: '';
  position: absolute;
  inset: clamp(10px, 1.5vw, 18px);
  z-index: 5;
  border: 1px solid rgb(212 165 55 / 0.3);
  border-radius: clamp(14px, 2.2vw, 24px);
  pointer-events: none;
}

.xmas-card::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  background-image:
    radial-gradient(circle, rgb(191 216 222 / 0.65) 1.1px, transparent 1.6px),
    radial-gradient(circle, rgb(255 255 255 / 0.95) 1.4px, transparent 2px);
  background-position: 0 0, 22px 18px;
  background-size: 44px 44px, 70px 70px;
  opacity: 0.38;
  pointer-events: none;
}

.xmas-card-decor {
  position: absolute;
  inset: 0;
  z-index: 2;
  overflow: hidden;
  pointer-events: none;
}

.xmas-card-content {
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 700px;
  padding: clamp(58px, 8vw, 92px) clamp(24px, 7vw, 90px) clamp(78px, 9vw, 104px);
  text-align: center;
}

.xmas-crest {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
  width: clamp(98px, 13vw, 154px);
  aspect-ratio: 1;
  padding: clamp(12px, 1.7vw, 18px);
  border-radius: 50%;
  background: #ffffff;
  box-shadow:
    0 12px 30px rgb(35 64 78 / 0.18),
    inset 0 0 0 1px rgb(191 216 222 / 0.9);
}

.xmas-crest img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.xmas-school {
  margin: clamp(18px, 2.5vw, 26px) 0 0;
  color: var(--xmas-crimson);
  font-family: var(--font-poppins), var(--font-sans);
  font-size: clamp(1.05rem, 3vw, 2rem);
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: clamp(0.06em, 0.28vw, 0.13em);
  text-transform: uppercase;
  text-wrap: balance;
}

.xmas-wishing,
.xmas-newyear {
  margin: clamp(18px, 2.4vw, 28px) 0 0;
  padding-left: clamp(0.18em, 0.56vw, 0.4em);
  color: var(--xmas-grey);
  font-family: var(--font-sans);
  font-size: clamp(0.68rem, 1.45vw, 0.98rem);
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: clamp(0.18em, 0.56vw, 0.4em);
  text-transform: uppercase;
  text-wrap: balance;
}

.xmas-newyear {
  margin-top: clamp(2px, 0.8vw, 10px);
}

.xmas-script {
  margin: clamp(10px, 1.5vw, 20px) 0 0;
  color: var(--xmas-crimson);
  font-family: var(--font-great-vibes), cursive;
  font-size: clamp(3.8rem, 14vw, 9.3rem);
  font-weight: 400;
  line-height: 0.9;
  letter-spacing: -0.01em;
}

.xmas-year {
  margin: clamp(12px, 1.8vw, 22px) 0 0;
  padding-left: clamp(0.26em, 0.86vw, 0.46em);
  color: var(--xmas-crimson);
  font-family: var(--font-poppins), var(--font-sans);
  font-size: clamp(1.65rem, 4.6vw, 3.1rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: clamp(0.26em, 0.86vw, 0.46em);
  text-indent: 0;
}

/* Card decorations */
.xmas-pine {
  position: absolute;
  width: clamp(124px, 33vw, 330px);
  height: auto;
}

.xmas-pine--tl {
  top: -12px;
  left: -16px;
}

.xmas-pine--tr {
  top: -12px;
  right: -16px;
  transform: scaleX(-1);
}

.xmas-pine--bl {
  bottom: -12px;
  left: -16px;
  transform: scaleY(-1);
}

.xmas-pine--br {
  right: -16px;
  bottom: -12px;
  transform: scale(-1, -1);
}

.xmas-bauble {
  position: absolute;
  height: auto;
}

.xmas-bauble--red {
  top: clamp(18px, 3vw, 36px);
  right: clamp(30px, 6vw, 74px);
  width: clamp(46px, 6.6vw, 86px);
  filter: drop-shadow(0 8px 10px rgb(36 59 70 / 0.18));
  transform: rotate(6deg);
}

.xmas-bauble--silver {
  right: clamp(78px, 12vw, 150px);
  bottom: clamp(30px, 4.4vw, 56px);
  width: clamp(38px, 5.4vw, 70px);
  filter: drop-shadow(0 7px 9px rgb(36 59 70 / 0.16));
  transform: rotate(-7deg);
}

.xmas-poinsettia {
  position: absolute;
  bottom: clamp(12px, 2.4vw, 26px);
  left: clamp(14px, 3.2vw, 40px);
  width: clamp(68px, 10vw, 130px);
  height: auto;
  filter: drop-shadow(0 8px 10px rgb(36 59 70 / 0.15));
  transform: rotate(-8deg);
}

.xmas-gift {
  position: absolute;
  right: clamp(16px, 3vw, 30px);
  bottom: clamp(12px, 2.4vw, 24px);
  width: clamp(58px, 8vw, 102px);
  height: auto;
  filter: drop-shadow(0 8px 10px rgb(36 59 70 / 0.15));
}

.xmas-star {
  position: absolute;
  height: auto;
  color: var(--xmas-gold);
  filter: drop-shadow(0 2px 3px rgb(120 84 15 / 0.22));
}

.xmas-star--1 {
  top: 17%;
  left: 17%;
  width: clamp(11px, 1.8vw, 21px);
}

.xmas-star--2 {
  top: 11%;
  right: 25%;
  width: clamp(8px, 1.2vw, 14px);
  opacity: 0.9;
}

.xmas-star--3 {
  bottom: 22%;
  left: 23%;
  width: clamp(8px, 1.3vw, 15px);
}

.xmas-star--4 {
  top: 39%;
  right: 8%;
  width: clamp(7px, 1.1vw, 13px);
}

.xmas-star--5 {
  bottom: 15%;
  left: 49%;
  width: clamp(6px, 1vw, 11px);
}

@media (max-width: 640px) {
  .xmas-banner {
    justify-content: flex-start;
    min-height: 48px;
    padding: 10px 42px 10px 10px;
  }

  .xmas-banner-inner {
    justify-content: flex-start;
    gap: 7px;
  }

  .xmas-banner p {
    font-size: 11.5px;
    line-height: 1.45;
    text-align: left;
  }

  .xmas-banner-star {
    width: 12px;
    height: 12px;
  }

  .xmas-banner-star--end {
    display: none;
  }

  .xmas-snow-toggle {
    bottom: 12px;
    left: 12px;
    min-height: 30px;
    padding: 6px 10px;
    font-size: 10.5px;
  }

  html.christmas-mode .brand::after {
    left: 40px;
    width: 11px;
    height: 11px;
    transform: translateY(-30px) rotate(-12deg);
  }

  .xmas-card-section {
    padding: 34px 12px;
  }

  .xmas-card {
    border-radius: 22px;
  }

  .xmas-card-content {
    padding: 56px 22px 78px;
  }

  .xmas-school {
    letter-spacing: 0.055em;
  }

  .xmas-wishing,
  .xmas-newyear {
    letter-spacing: 0.18em;
  }

  .xmas-year {
    letter-spacing: 0.24em;
    padding-left: 0.24em;
  }

  .xmas-star--4 {
    display: none;
  }
}

@media (max-width: 420px) {
  .xmas-card-content {
    padding-right: 16px;
    padding-left: 16px;
  }

  .xmas-school {
    font-size: 1.02rem;
  }

  .xmas-pine {
    width: 118px;
  }
}

@media print {
  .xmas-banner,
  .xmas-snow,
  .xmas-snow-toggle,
  .xmas-card-section,
  [data-christmas],
  html.christmas-mode .brand::after {
    display: none !important;
  }
}
`

export function ChristmasStyles() {
  return (
    <style href="laiser-christmas-styles" precedence="default">
      {CHRISTMAS_CSS}
    </style>
  )
}
