import HeroCarousel from '@/components/HeroCarousel';
import CategorySection from '@/components/CategorySection';
import ServicesGrid from '@/components/ServicesGrid';
import AboutPolicyLicense from '@/components/AboutPolicyLicense';
import SocialLinks from '@/components/SocialLinks';

export const dynamic = 'force-static';

export default function HomePage() {
  const philEthio = [
    { id: 'p1', name: 'عاملة منزليه', price: '575.000 د.ك', image: '/products/p01.jpg' },
    { id: 'p2', name: 'عاملة منزلية', price: '750.000 د.ك', image: '/products/p02.jpg' }
  ];
  const sriIndia = [
    { id: 'p3', name: 'عاملة منزلية', price: '750.000 د.ك', image: '/products/p03.png', outOfStock: true },
    { id: 'p4', name: 'عاملة منزليه', price: '750.000 د.ك', image: '/products/p04.png' }
  ];
  const driverCook = [
    { id: 'p5', name: 'سائق', price: '350.000 د.ك', image: '/products/p05.jpg' },
    { id: 'p6', name: 'طباخ', price: '350.000 د.ك', image: '/products/p06.jpg' }
  ];

  return (
    <main>
      <HeroCarousel />
      <CategorySection title="الفلبين و اثيوبيا" products={philEthio} />
      <CategorySection title="سيريلانكا و الهند" products={sriIndia} />
      <CategorySection title="السائق و الطباخ" products={driverCook} />
      <ServicesGrid />
      <AboutPolicyLicense />
      <SocialLinks />
    </main>
  );
}
