import { About } from '@/components/sections/about';
import { Contact } from '@/components/sections/contact';
import { Hero } from '@/components/sections/hero';
import { Services } from '@/components/sections/services';
import { Work } from '@/components/sections/work';

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Services />
      <About />
      <Contact />
    </>
  );
}
