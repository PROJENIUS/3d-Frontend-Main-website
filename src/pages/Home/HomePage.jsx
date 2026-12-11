/**
 * FILE: HomePage.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/pages/Home/HomePage.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: Home page composition.
 * EXPORTS/DECLARATIONS: HomePage
 * IMPORTS: ../../components/Home/BulkAndEventOrders/BulkAndEventOrders, ../../components/Common/HaveAProjectInMind/HaveAProjectInMind, ../../components/Home/Custom3DPrinting/Custom3DPrinting, ../../components/Home/FAQ/FAQ, ../../components/Home/Featured/Featured, ../../components/Home/HomeHero/HomeHero, ../../components/Home/KidsToysAndCreativeKits/KidsToysAndCreativeKits, ../../components/Home/PersonalizedGifts/PersonalizedGifts, ../../components/Home/PhotoTo3DFigurines/PhotoTo3DFigurines, ../../components/Home/ShopByCategory/ShopByCategory, ../../components/Home/CustomerReviews/CustomerReviews, ../../components/Home/WhatWeMakeForYou/WhatWeMakeForYou, ../../components/Home/WhoWeAre/WhoWeAre
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import BulkAndEventOrders from "../../components/Home/BulkAndEventOrders/BulkAndEventOrders";
import HaveAProjectInMind from "../../components/Common/HaveAProjectInMind/HaveAProjectInMind";
import Custom3DPrinting from "../../components/Home/Custom3DPrinting/Custom3DPrinting";
import FAQ from "../../components/Home/FAQ/FAQ";
import Featured from "../../components/Home/Featured/Featured";
import HomeHero from "../../components/Home/HomeHero/HomeHero";
import KidsToysAndCreativeKits from "../../components/Home/KidsToysAndCreativeKits/KidsToysAndCreativeKits";
import PersonalizedGifts from "../../components/Home/PersonalizedGifts/PersonalizedGifts";
import PhotoTo3DFigurines from "../../components/Home/PhotoTo3DFigurines/PhotoTo3DFigurines";
import ShopByCategory from "../../components/Home/ShopByCategory/ShopByCategory";
import CustomerReviews from "../../components/Home/CustomerReviews/CustomerReviews";
import WhatWeMakeForYou from "../../components/Home/WhatWeMakeForYou/WhatWeMakeForYou";
import WhoWeAre from "../../components/Home/WhoWeAre/WhoWeAre";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <WhoWeAre />
      <WhatWeMakeForYou />
      <ShopByCategory />
      <PersonalizedGifts />
      <Custom3DPrinting />
      <PhotoTo3DFigurines />
      <BulkAndEventOrders />
      <KidsToysAndCreativeKits />
      <Featured />
      <CustomerReviews />
      <FAQ />
      <HaveAProjectInMind />
    </>
  );
}