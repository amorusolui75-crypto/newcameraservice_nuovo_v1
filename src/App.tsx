import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ConditionsAndFooter } from './components/ConditionsAndFooter';
import { ConditionsModal } from './components/ConditionsModal';
import { FaqSection } from './components/FaqSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { RepairRequestForm } from './components/RepairRequestForm';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesAndPricing } from './components/ServicesAndPricing';
import { ShippingSection } from './components/ShippingSection';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import type { DeliveryMethod, ServicePresetId } from './data/laboratoryData';

export default function App() {
  const [presetService, setPresetService] =
    useState<ServicePresetId>('riparazione_preventivo');
  const [presetDelivery, setPresetDelivery] = useState<DeliveryMethod>('sede');
  const [presetTrigger, setPresetTrigger] = useState(0);
  const [isConditionsModalOpen, setIsConditionsModalOpen] = useState(false);

  const scrollToIntakeForm = () => {
    const target = document.getElementById('richiesta-assistenza');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceFromPriceList = (serviceId: ServicePresetId) => {
    setPresetService(serviceId);
    setPresetTrigger((n) => n + 1);
    scrollToIntakeForm();
  };

  const handleGoToIntakeFromShipping = (delivery: DeliveryMethod) => {
    setPresetDelivery(delivery);
    setPresetTrigger((n) => n + 1);
    scrollToIntakeForm();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0B0D] text-[#F4F5F7]">
        <Header onNavigateToForm={scrollToIntakeForm} />

        <main>
          <HeroSection onStartRequest={scrollToIntakeForm} />
          <ServicesAndPricing onSelectService={handleSelectServiceFromPriceList} />
          <ShippingSection onGoToIntakeForm={handleGoToIntakeFromShipping} />
          <ReviewsSection />
          <FaqSection />
          <RepairRequestForm
            presetService={presetService}
            presetDelivery={presetDelivery}
            presetTrigger={presetTrigger}
            onOpenConditions={() => setIsConditionsModalOpen(true)}
          />
        </main>

        <ConditionsAndFooter />

        <ConditionsModal
          isOpen={isConditionsModalOpen}
          onClose={() => setIsConditionsModalOpen(false)}
        />

        <WhatsAppFloatingButton />
      </div>
    </MotionConfig>
  );
}
