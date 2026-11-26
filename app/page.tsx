import type { Metadata } from 'next';
import { BeforeSteps, DayTeaser, GuestBook, Hero, RackPreview, TwoWays, Visit, YardCam } from '../components/home-sections';
import { business } from '../content/business';
import { guestbook } from '../content/guestbook';
import { schedule } from '../content/schedule';
import { suites } from '../content/suites';
import { pageMetadata } from '../lib/metadata';
import { site } from '../lib/site';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = pageMetadata('/', undefined, site.description || business.introduction);

export default function HomePage() {
  return <>
    <Hero>
      <Hero.Heading>A home from home for dogs and cats.</Hero.Heading>
      <Hero.Introduction>
        Warm suites, unhurried walks and a bedtime biscuit, ten minutes from Chautauqua Park. We look
        after a handful of guests at a time, so everyone is known by name.
      </Hero.Introduction>
      <Hero.Actions>
        <Hero.Enquire>Enquire about a stay</Hero.Enquire>
        <Hero.Suites>See the suites</Hero.Suites>
      </Hero.Actions>
      <Hero.FromPrice>a night, with two walks a day</Hero.FromPrice>
    </Hero>

    <TwoWays>
      <TwoWays.Heading>Two ways to stay with us</TwoWays.Heading>
      <TwoWays.Objects>
        <TwoWays.Overnight>
          <TwoWays.Title>Overnight stays</TwoWays.Title>
          <TwoWays.Text>
            Six suites for dogs and cats, each with proper bedding, a window and a quilt. Your pet keeps
            their own food and routine; we add the walks, the brushing and the company.
          </TwoWays.Text>
        </TwoWays.Overnight>
        <TwoWays.Daycare>
          <TwoWays.Title>Daycare</TwoWays.Title>
          <TwoWays.Text>
            Weekday play in small groups matched by size and energy, a proper rest at noon and a trail
            walk in the afternoon. Every new dog starts with a free half-day trial.
          </TwoWays.Text>
        </TwoWays.Daycare>
      </TwoWays.Objects>
    </TwoWays>

    <RackPreview suites={suites.filter(suite => suite.featured)}>
      <RackPreview.Heading>Pick a key from the rack</RackPreview.Heading>
      <RackPreview.Introduction>
        Every suite has its own number, its own key and its own quilt. Here are four favourites.
      </RackPreview.Introduction>
      <RackPreview.More>All six suites and prices</RackPreview.More>
    </RackPreview>

    <DayTeaser items={schedule.filter(item => item.teaser)}>
      <DayTeaser.Heading>The day runs to a gentle clock</DayTeaser.Heading>
      <DayTeaser.Introduction>
        Meals at the times you set, play in the morning, a quiet hour at noon and lamps down by half past eight.
      </DayTeaser.Introduction>
      <DayTeaser.More>Read the whole day</DayTeaser.More>
    </DayTeaser>

    <BeforeSteps>
      <BeforeSteps.Heading>Before your first stay</BeforeSteps.Heading>
      <BeforeSteps.List>
        <BeforeSteps.Step number={1} title="Ask your vet to send the records">
          Rabies, DHPP and Bordetella for dogs; rabies and FVRCP for cats. They need to reach us at
          least 48 hours before you arrive.
        </BeforeSteps.Step>
        <BeforeSteps.Step number={2} title="Come for a free trial day">
          Dogs spend a calm half day with a small group so we can learn what they like. Cats skip this and
          settle in on arrival.
        </BeforeSteps.Step>
        <BeforeSteps.Step number={3} title="Pack the familiar things">
          Their usual food, any medication and a blanket that smells of home. We supply the beds and bowls.
        </BeforeSteps.Step>
      </BeforeSteps.List>
      <BeforeSteps.More>Vaccinations, house rules and the packing list</BeforeSteps.More>
    </BeforeSteps>

    <YardCam>
      <YardCam.Heading>Wave at the yard cam</YardCam.Heading>
      <YardCam.Text>
        While your dog is at daycare you can look in on the play yard from your phone. We keep the camera
        outside, where the fun is.
      </YardCam.Text>
      <YardCam.Notes />
    </YardCam>

    <GuestBook notes={guestbook}>
      <GuestBook.Heading>From the guest book</GuestBook.Heading>
      <GuestBook.Text>Left at the front desk by owners on their way home.</GuestBook.Text>
    </GuestBook>

    <Visit>
      <Visit.Heading>Find the porch</Visit.Heading>
      <Visit.Address />
      <Visit.Action>Ask whether your dates are free</Visit.Action>
    </Visit>

    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }} />
  </>;
}
