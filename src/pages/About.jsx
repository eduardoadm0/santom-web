import { AboutHero } from '../components/about/AboutHero';
import { AboutHistory } from '../components/about/AboutHistory';
import { AboutVision } from '../components/about/AboutVision';
import { AboutValues } from '../components/about/AboutValues';
import { AboutDifferentiation } from '../components/about/AboutDifferentiation';
import { AboutImpactAreas } from '../components/about/AboutImpactAreas';
import { AboutTeam } from '../components/about/AboutTeam';
import { AboutManifesto } from '../components/about/AboutManifesto';
import { AboutCTA } from '../components/about/AboutCTA';

export function About() {
  return (
    <> 
      <AboutHero />
      <AboutHistory />
      <AboutVision />
      <AboutValues />
      <AboutDifferentiation />
      <AboutImpactAreas />
      <AboutTeam />
      <AboutManifesto />
      <AboutCTA />
    </>
  );
}
