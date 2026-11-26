import type { Metadata } from 'next';
import { PageHead } from '../../components/page-head';
import { Daycare, Extras, FobCluster, Includes, Suites } from '../../components/suites-sections';
import { CallToAction } from '../../components/ui';
import { daycarePasses } from '../../content/daycare';
import { extras } from '../../content/extras';
import { suites } from '../../content/suites';
import { pageMetadata } from '../../lib/metadata';

export const metadata: Metadata = pageMetadata('/suites/', 'Suites & daycare',
  'Six suites for dogs and cats with nightly prices, weekday dog daycare passes, a free temperament trial and home-style extras.');

export default function SuitesPage() {
  return <>
    <PageHead note="Keys on the rack" title="Suites & daycare" art={<FobCluster />} seed={1}>
      Four rooms for dogs, two for cats, and a play yard for weekday daycare. Prices are per night or per
      visit in US dollars, and every stay starts with an enquiry.
    </PageHead>

    <Suites suites={suites}>
      <Suites.Heading>Choose a room</Suites.Heading>
      <Suites.Introduction>
        Each suite has a proper bed, a window and a quilt from the linen cupboard. Siblings from the same
        household can share, and the price for each extra pet is listed with the room.
      </Suites.Introduction>
    </Suites>

    <Includes>
      <Includes.Heading>Every stay includes</Includes.Heading>
      <Includes.List>
        <Includes.Item>At least two walks or garden visits a day</Includes.Item>
        <Includes.Item>Meals at your times, with your food</Includes.Item>
        <Includes.Item>Medication given at no charge</Includes.Item>
        <Includes.Item>Your own bedding is welcome</Includes.Item>
        <Includes.Item>A photo and a short note every evening</Includes.Item>
        <Includes.Item>Staff sleeping on site every night</Includes.Item>
      </Includes.List>
    </Includes>

    <Daycare passes={daycarePasses}>
      <Daycare.Heading>Daycare</Daycare.Heading>
      <Daycare.Text>
        Dogs play in small groups matched by size and energy, rest through quiet hour and head out on the
        meadow loop in the afternoon. New dogs start with a free half-day trial so we can find the right group.
      </Daycare.Text>
      <Daycare.Hours />
      <Daycare.Text>
        Owners of dogs in daycare can look in on the play yard cam while it runs. We share the link at check-in.
      </Daycare.Text>
    </Daycare>

    <Extras extras={extras}>
      <Extras.Heading>Room service</Extras.Heading>
      <Extras.Text>Small extras to add to any stay. Mention them in your enquiry.</Extras.Text>
    </Extras>

    <CallToAction>
      <CallToAction.Heading>Ask whether your dates are free</CallToAction.Heading>
      <CallToAction.Text>
        Tell us the dates, your pet and the room you like. We’ll reply by email; nothing is booked until we confirm.
      </CallToAction.Text>
      <CallToAction.Action>Enquire about a stay</CallToAction.Action>
    </CallToAction>
  </>;
}
