import React from 'react';
import MainHeader from './MainHeader';
import SideBar from './SideBar';
import Footer from './Footer';
import { LandingProvider } from '@contexts/landingContext';

const MainLayout = ({ children }) => {
  return (
    <LandingProvider>
      <div className="bg-primary text-secondary min-h-screen flex flex-col">
        <div className="relative z-[60] bg-[#163d3b] px-4 py-3 text-center text-sm text-white">This is an archived version of my portfolio. <a className="underline font-semibold" href="https://mfazil.com/">Visit the current site</a>.</div>
        <MainHeader />
        <main className="flex-1">{children}</main>
        <SideBar />
        <Footer />
      </div>
    </LandingProvider>
  );
};

export default MainLayout;