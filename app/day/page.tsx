import type { Metadata } from 'next';
import { ClockFace } from '../../components/art/vignettes';
import { DayRegister, Overnight, QuietHour } from '../../components/day-sections';
import { PageHead } from '../../components/page-head';
import { CallToAction } from '../../components/ui';
import { business } from '../../content/business';
import { nightChecks, schedule } from '../../content/schedule';
import { pageMetadata } from '../../lib/metadata';

export const metadata: Metadata = pageMetadata('/day/', 'A day here',
  `The daily routine at ${business.shortName}: breakfast at 7:30, group play, a quiet hour at noon, trail walks, dinner and a bedtime biscuit.`);

export default function DayPage() {
  return <>
    <PageHead note="From curtains open to lamps down" title={`A day at ${business.shortName}`} art={<ClockFace time="07:30" className="h-44 w-36 -rotate-6" />} seed={3}>
      The same gentle routine every day, so new guests settle quickly. Meals follow the times and
      amounts you give us.
    </PageHead>

    <DayRegister items={schedule}>
      <DayRegister.Heading>The guest register</DayRegister.Heading>
      <DayRegister.Introduction>
        We write the day into the register at the front desk. Choose Dogs or Cats to see just their part of it.
      </DayRegister.Introduction>
    </DayRegister>

    <QuietHour>
      <QuietHour.Heading>Quiet hour, noon to 2 pm</QuietHour.Heading>
      <QuietHour.Text>
        Busy mornings make for tired guests. At noon we draw the curtains, turn the radio down low and let
        everyone sleep. Puppies and seniors have their lunch, and nobody new arrives until two.
      </QuietHour.Text>
      <QuietHour.Text>
        It’s the reason most dogs go home calm rather than wound up.
      </QuietHour.Text>
    </QuietHour>

    <Overnight checks={nightChecks}>
      <Overnight.Heading>Overnight</Overnight.Heading>
      <Overnight.Text>
        Someone from the family sleeps in the house every night. After the bedtime biscuit we walk the
        rooms twice: once before midnight and once in the small hours.
      </Overnight.Text>
    </Overnight>

    <CallToAction>
      <CallToAction.Heading>Does your pet have their own routine?</CallToAction.Heading>
      <CallToAction.Text>
        Tell us about it in your enquiry: feeding times, favourite walks, medication. We’ll fit the day around them.
      </CallToAction.Text>
      <CallToAction.Action>Enquire about a stay</CallToAction.Action>
    </CallToAction>
  </>;
}
