import Image from 'next/image';

const services = [
  '/services/s1.jpg',
  '/services/s2.jpg',
  '/services/s3.jpg',
  '/services/s4.jpg',
  '/services/s5.jpg',
  '/services/s6.jpg',
  '/services/s7.jpg',
  '/services/s8.jpg'
];

export default function ServicesGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="text-xl md:text-2xl font-semibold text-neutral-900 mb-5">خـــــدماتنا</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {services.map((s) => (
          <div key={s} className="relative aspect-square rounded-lg overflow-hidden">
            <Image src={s} alt="خدمة" fill className="object-cover" sizes="(max-width:768px) 50vw, 25vw" />
          </div>
        ))}
      </div>
    </section>
  );
}
