import dynamic from 'next/dynamic'
import { connection } from 'next/server'
import HomePage from '@/components/home-page'
import { KeyDatesSection } from '@/components/key-dates-section'
import { isChristmasSeason } from '@/lib/season'
import { createPageMetadata } from '@/lib/site'

const ChristmasCard = dynamic(() => import('@/components/christmas/christmas-card'))

export const metadata = createPageMetadata({
  path: '/',
  title: 'Laiser Hill Academy | Private School in Ongata Rongai, Kenya – CBC, IGCSE & A Level',
  description: 'Laiser Hill Academy in Ongata Rongai offers private CBC and CBE schooling, British IGCSE and A Level pathways, admissions, campus life and learner support.',
  absoluteTitle: true,
})

export default async function Page() {
  await connection()
  const christmasMode = isChristmasSeason()

  return <HomePage christmasCard={christmasMode ? <ChristmasCard /> : null} keyDates={<KeyDatesSection />} />
}
