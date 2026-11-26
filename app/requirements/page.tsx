import type { Metadata } from 'next';
import { PawStamp } from '../../components/art/vignettes';
import { PageHead } from '../../components/page-head';
import { CamPolicy, CheckIn, HouseRules, Packing, SmallPrint, Vaccines } from '../../components/requirements-sections';
import { CallToAction } from '../../components/ui';
import { houseRules, packingList, recordsNoticeHours, vaccinations } from '../../content/requirements';
import { pageMetadata } from '../../lib/metadata';

export const metadata: Metadata = pageMetadata('/requirements/', 'Before you stay',
  'Vaccination requirements for dogs and cats, house rules, what to pack, check-in times and how the daycare yard cam works.');

export default function RequirementsPage() {
  return <>
    <PageHead note="A few things first" title="Before you stay" art={<PawStamp className="h-40 w-40 rotate-12" label="Welcome" />} seed={4}>
      What we need from your vet, what to bring and when to come. Getting these sorted early makes
      the first drop-off easy.
    </PageHead>

    <Vaccines vaccinations={vaccinations}>
      <Vaccines.Heading>Vaccinations</Vaccines.Heading>
      <Vaccines.Text>
        Every guest needs the required vaccinations below. Ask your vet to email the records at
        least {recordsNoticeHours} hours before you arrive; we can’t vaccinate on site.
      </Vaccines.Text>
    </Vaccines>

    <HouseRules rules={houseRules}>
      <HouseRules.Heading>House rules</HouseRules.Heading>
    </HouseRules>

    <Packing items={packingList}>
      <Packing.Heading>What to pack</Packing.Heading>
      <Packing.Text>
        Bring less than you think. We have beds, bowls, towels and plenty of quilts; the familiar
        things are what help.
      </Packing.Text>
      <Packing.Text>Please label everything with your pet’s name.</Packing.Text>
    </Packing>

    <CheckIn>
      <CheckIn.Heading>Check-in and check-out</CheckIn.Heading>
      <CheckIn.Text>
        Drop off and pick up while the front desk is open. Allow fifteen minutes on a first visit so we can
        go through feeding, medication and anything your pet is worried by.
      </CheckIn.Text>
      <CheckIn.Text>
        Sunday afternoons are for pick-ups and returns only. If your flight lands late, tell us in your
        enquiry and we’ll suggest the best time.
      </CheckIn.Text>
    </CheckIn>

    <CamPolicy>
      <CamPolicy.Heading>The yard cam</CamPolicy.Heading>
    </CamPolicy>

    <SmallPrint>
      These requirements are a sample for this template. Ask your own vet what your pet needs, and check with
      us if anything is unclear.
    </SmallPrint>

    <CallToAction>
      <CallToAction.Heading>Questions about vaccinations?</CallToAction.Heading>
      <CallToAction.Text>Send us a note with your pet’s age and what they’ve had so far. We’ll tell you what’s missing.</CallToAction.Text>
      <CallToAction.Action>Ask us</CallToAction.Action>
    </CallToAction>
  </>;
}
