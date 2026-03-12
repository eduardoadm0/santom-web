import { Hero } from '../components/Hero';
import { Manifesto } from '../components/Manifesto';
import { Universes } from '../components/Universes';
import { Products } from '../components/Products';
import { HomeWaterProblems } from '../components/HomeWaterProblems';
import { HomeLimescale } from '../components/HomeLimescale';
import { HomeServicePromo } from '../components/HomeServicePromo';
import { HomeB2B } from '../components/HomeB2B';
import { Process } from '../components/Process';
import { SocialProof } from '../components/SocialProof';
import { FinalCTA } from '../components/FinalCTA';

export function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Universes />
      <Products />
      <HomeWaterProblems />
      <HomeLimescale />
      <HomeServicePromo />
      <HomeB2B />
      <Process />
      <SocialProof />
      <FinalCTA />
    </>
  );
}
