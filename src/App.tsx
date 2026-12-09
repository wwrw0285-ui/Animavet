import { useModal } from './hooks/useModal';
import Header from './components/Header';
import RequestModal from './components/RequestModal';
import MobileCallBar from './components/MobileCallBar';
import HeroSection from './sections/HeroSection';
import MobileContactCard from './sections/MobileContactCard';
import AboutSection from './sections/AboutSection';
import PricingSection from './sections/PricingSection';
import ProcessSection from './sections/ProcessSection';
import CremationSection from './sections/CremationSection';
import ServicesSection from './sections/ServicesSection';
import ReviewsSection from './sections/ReviewsSection';
import FAQSection from './sections/FAQSection';
import Footer from './sections/Footer';
import LandingPage from './pages/LandingPage';
import { getServicePage } from './data/pages';

interface AppProps {
  /** slug посадочной страницы; пусто — главная */
  slug?: string;
}

export default function App({ slug = '' }: AppProps) {
  const { isOpen, formState, open, close, setSuccess, setError, reset } = useModal();
  const page = slug ? getServicePage(slug) : undefined;

  return (
    <div>
      <Header onOpenModal={open} />
      <main>
        {page ? (
          <LandingPage page={page} onOpenModal={open} />
        ) : (
          <>
            <HeroSection onOpenModal={open} />
            <MobileContactCard onOpenModal={open} />
            <AboutSection onOpenModal={open} />
            <ServicesSection />
            <PricingSection onOpenModal={open} />
            <ProcessSection />
            <CremationSection />
            <ReviewsSection />
            <FAQSection />
          </>
        )}
      </main>
      <Footer />
      {/* отступ, чтобы плавающая кнопка звонка не перекрывала подвал */}
      <div className="lg:hidden h-20" aria-hidden="true" />
      <MobileCallBar />
      <RequestModal
        isOpen={isOpen}
        formState={formState}
        onClose={close}
        onSuccess={setSuccess}
        onError={setError}
        onReset={reset}
      />
    </div>
  );
}
