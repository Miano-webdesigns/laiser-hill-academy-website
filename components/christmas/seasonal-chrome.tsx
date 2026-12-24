'use client'

import GreetingBanner from './greeting-banner'
import Snowfall from './snowfall'
import { ChristmasStyles } from './christmas-styles'

export default function SeasonalChrome() {
  return (
    <>
      <ChristmasStyles />
      <GreetingBanner />
      <Snowfall />
    </>
  )
}
