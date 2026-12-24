'use client'

import { Great_Vibes } from 'next/font/google'
import { ChristmasStyles } from './christmas-styles'
import { Bauble, GiftBox, GoldStar, PineSpray, Poinsettia } from './decorations'

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-great-vibes',
  display: 'swap',
})

export default function ChristmasCard() {
  return (
    <>
      <ChristmasStyles />
      <section
        className="xmas-card-section"
        data-christmas
        aria-label="Laiser Hill Academy wishes you a Merry Christmas and a Happy New Year 2027"
      >
        <div className={`xmas-card ${greatVibes.variable}`}>
          <div className="xmas-card-decor" aria-hidden="true">
            <PineSpray className="xmas-pine xmas-pine--tl" />
            <PineSpray className="xmas-pine xmas-pine--tr" />
            <PineSpray className="xmas-pine xmas-pine--bl" />
            <PineSpray className="xmas-pine xmas-pine--br" />
            <Bauble className="xmas-bauble xmas-bauble--red" variant="red" />
            <Bauble className="xmas-bauble xmas-bauble--silver" variant="silver" />
            <Poinsettia className="xmas-poinsettia" />
            <GiftBox className="xmas-gift" />
            <GoldStar className="xmas-star xmas-star--1" />
            <GoldStar className="xmas-star xmas-star--2" />
            <GoldStar className="xmas-star xmas-star--3" />
            <GoldStar className="xmas-star xmas-star--4" />
            <GoldStar className="xmas-star xmas-star--5" />
          </div>

          <div className="xmas-card-content">
            <div className="xmas-crest">
              <img
                src="/images/lh/lha-logo.png"
                alt="Laiser Hill Academy crest"
                width={108}
                height={136}
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="xmas-school">LAISER HILL ACADEMY</p>
            <p className="xmas-wishing">WISHING YOU A MERRY</p>
            <h2 className="xmas-script">Christmas</h2>
            <p className="xmas-newyear">AND HAPPY NEW YEAR</p>
            <p className="xmas-year">2027</p>
          </div>
        </div>
      </section>
    </>
  )
}
