import Hero from '@/components/Hero';
import CanvasSequence from '@/components/CanvasSequence';
import KeyboardShowcase from '@/components/KeyboardShowcase';
import MouseShowcase from '@/components/MouseShowcase';
import ControllerShowcase from '@/components/ControllerShowcase';
import CarShowcase from '@/components/CarShowcase';
import Specs from '@/components/Specs';
import Gallery from '@/components/Gallery';

export default function Home() {
  return (
    <main className="relative bg-black w-full min-h-screen">
      <Hero />
      <CanvasSequence />
      <KeyboardShowcase />
      <MouseShowcase />
      <ControllerShowcase />
      <CarShowcase />
      <Specs />
      <Gallery />
    </main>
  );
}
