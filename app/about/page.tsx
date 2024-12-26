import Description from '@/components/Description';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import React from 'react'

export default function About() {
  return (
    <div>
      <div className="p-5 md:pl-20 md:pr-20">
        <Header />
        <Description />
      </div>
      <Footer />
    </div>
  );
}