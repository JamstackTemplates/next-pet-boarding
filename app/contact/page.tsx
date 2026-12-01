import type { Metadata } from 'next';
import { FrontDesk, VisitDetails } from '../../components/contact-sections';
import { PageHead } from '../../components/page-head';
import { business } from '../../content/business';
import { pageMetadata } from '../../lib/metadata';

export const metadata: Metadata = pageMetadata('/contact/', 'Contact', business.enquiries.introduction);

export default function ContactPage() {
  return <>
    <PageHead note="At the front desk" title={business.enquiries.title} seed={2}>
      {business.enquiries.introduction}
    </PageHead>

    <FrontDesk>
      <FrontDesk.Register>
        <FrontDesk.RegisterHeading>Useful to include</FrontDesk.RegisterHeading>
        <FrontDesk.RegisterText>The form has room for your name, email and a message. In the message, tell us:</FrontDesk.RegisterText>
      </FrontDesk.Register>
      <FrontDesk.Form fallback={<>
        <FrontDesk.FallbackHeading>Email the front desk</FrontDesk.FallbackHeading>
        <FrontDesk.FallbackText>
          The enquiry form isn’t connected on this copy of the site. Send the same details by email and
          we’ll reply from the front desk.
        </FrontDesk.FallbackText>
      </>}>
        <FrontDesk.FormHeading>Send an enquiry</FrontDesk.FormHeading>
        <FrontDesk.FormText>
          For stays, daycare, the free trial day or a question about vaccinations. We reply from the front
          desk by email.
        </FrontDesk.FormText>
      </FrontDesk.Form>
    </FrontDesk>

    <VisitDetails>
      <VisitDetails.Heading>{business.address ? 'Come by' : business.phone ? 'Give us a call' : 'When to reach us'}</VisitDetails.Heading>
    </VisitDetails>
  </>;
}
