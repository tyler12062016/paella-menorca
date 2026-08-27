import Header from '@/components/Header';
import MarketsSection from '@/components/MarketsSection';
import IngredientsSection from '@/components/IngredientsSection';
import StepsSection from '@/components/StepsSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main className="max-w-5xl mx-auto px-4 w-full flex flex-col gap-10 -mt-6 mb-16 relative z-10">
        <MarketsSection />
        <IngredientsSection />
        <StepsSection />
      </main>
      <Footer />
    </>
  );
}
