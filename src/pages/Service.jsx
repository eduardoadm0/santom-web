import { ServiceHero } from '../components/service/ServiceHero';
import { ServicePromo } from '../components/service/ServicePromo';
import { ServiceIncludes } from '../components/service/ServiceIncludes';
import { ServiceEquipment } from '../components/service/ServiceEquipment';
import { ServiceProcess } from '../components/service/ServiceProcess';
import { ServiceBenefits } from '../components/service/ServiceBenefits';
import { ServiceForm } from '../components/service/ServiceForm';
import { ServiceTestimonials } from '../components/service/ServiceTestimonials';
import { ServiceCTA } from '../components/service/ServiceCTA';

export function Service() {
  return (
    <>
      <ServiceHero />
      <ServicePromo />
      <ServiceIncludes />
      <ServiceEquipment />
      <ServiceProcess />
      <ServiceBenefits />
      <ServiceForm />
      <ServiceTestimonials />
      <ServiceCTA />
    </>
  );
}
