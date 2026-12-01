import { createFileRoute } from "@tanstack/react-router";
import { SIGNUPS_PAUSED } from "@/lib/signups";
import { Header } from "@/components/pelvi/Header";
import { Hero } from "@/components/pelvi/Hero";
import {
  Steps,
  Prontuario,
  Rotina,
  Finance,
  Security,
  ComingSoon,
  Community,
  Pricing,
  Faq,
  Closing,
} from "@/components/pelvi/sections";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        {!SIGNUPS_PAUSED && <Steps />}
        <Prontuario />
        <Rotina />
        <Finance />
        <Security />
        <ComingSoon />
        <Community />
        {!SIGNUPS_PAUSED && <Pricing />}
        <Faq />
      </main>
      <Closing />
    </>
  );
}
