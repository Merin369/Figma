import React from "react";
import Navbar from "./components/Navbar";
import Breadcrumb from "./components/Breadcrumb";
import Hero from "./components/Hero";
import SubNav from './components/SubNav'
import Features from "./components/Features";
import Protection from "./components/Protection";
import RelatedArticles from "./components/RelatedArticles";
import Subscribe from "./components/Subscribe";
import Footer from "./components/Footer";

import "./index.css";

export default function App() {
  return (
    <>
      <Navbar />
      <Breadcrumb />
      <Hero />
      <SubNav />
      <Features />
      <Protection />
      <RelatedArticles />
      <Subscribe />
      <Footer />
    </>
  );
}
