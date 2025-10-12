// import Header from "./Component/Header/page";
// import Footer from "./Component/Footer/page";
// import Ayaka from "./Component/Ayaka/page";
import Hero from "./Component/Hero/page";
// import HeroClose from "./Component/HeroClose/page";
import WavyVideo from "./Component/WavyVideo/page";
import Content from  "./Component/Content/page";

export default function Home() {
  return (
    <div className="min-h-screen w-screen bg-gray-800 overflow-x-clip ">
      {/* <Header /> */}
      <WavyVideo />
      <Hero />
      <Content />
      {/* <Ayaka /> */}
      {/* <HeroClose /> */}
      {/* <Footer /> */}
    </div>
    
  );
}
