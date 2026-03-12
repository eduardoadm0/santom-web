import { OppHero } from '../components/opportunity/OppHero';
import { OppWhy } from '../components/opportunity/OppWhy';
import { OppProfile } from '../components/opportunity/OppProfile';
import { OppOffer } from '../components/opportunity/OppOffer';
import { OppWorking } from '../components/opportunity/OppWorking';
import { OppLocations } from '../components/opportunity/OppLocations';
import { OppIdeal } from '../components/opportunity/OppIdeal';
import { OppForm } from '../components/opportunity/OppForm';
import { OppTestimonials } from '../components/opportunity/OppTestimonials';
import { OppCTA } from '../components/opportunity/OppCTA';

export function Opportunity() {
  return (
    <>
      <OppHero />
      <OppWhy />
      <OppProfile />
      <OppOffer />
      <OppWorking />
      <OppLocations />
      <OppIdeal />
      <OppForm />
      <OppTestimonials />
      <OppCTA />
    </>
  );
}
