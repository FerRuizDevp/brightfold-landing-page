import { px } from "./components/shared";
import { btnPrimary, btnSecondary } from "./components/shared";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Steps from "./components/Steps";
import Features from "./components/Features";
import Security from "./components/Security";
import GetStarted from "./components/GetStarted";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen w-full bg-white text-foreground">
      <Nav px={px} btnPrimary={btnPrimary} />
      <Hero btnPrimary={btnPrimary} btnSecondary={btnSecondary} />
      <Steps />
      <Features />
      <Security />
      <GetStarted />
      <Footer px={px} />
    </div>
  );
}
