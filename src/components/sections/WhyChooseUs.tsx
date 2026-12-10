"use client";

import React from "react";
import Image from "next/image";
import { Zap, Shield, Cpu } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { motion } from "framer-motion";

const whyChooseUs = [
  {
    icon: Cpu,
    label: "Quality You Can Trust",
    desc: "Built with carefully selected components and tested to deliver consistent, reliable performance.",
  },
  {
    icon: Zap,
    label: "Cost-Effective Ownership",
    desc: "Enjoy dependable performance, modern features, and lower running costs.",
  },
  {
    icon: Shield,
    label: "After-Sales Support",
    desc: "Get dedicated assistance and support throughout your ELFA ownership journey.",
  },
];

const whatSetsUsApart = [
  {
    icon: Shield,
    label: "Smart and Secure",
    desc: "App-based location tracking and ride replay help you stay informed and in control of your bike.",
  },
  {
    icon: Zap,
    label: "Designed for Pakistani Commutes",
    desc: "Durable construction, alloy rims and tubeless tyres support stability and comfortable handling.",
  },
  {
    icon: Cpu,
    label: "Convenience in Every Ride",
    desc: "Reverse mode, a digital meter and a 10 A charger make everyday riding easier.",
  },
];

function FeatureItem({
  item,
}: {
  item: { icon: React.ElementType; label: string; desc: string };
}) {
  const Icon = item.icon;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary/10">
        <Icon className="h-5 w-5 text-brand-primary" strokeWidth={1.5} />
      </div>
      <h4 className="font-roboto text-[15px] font-medium text-white/60">
        {item.label}
      </h4>
      <p className="font-roboto text-[13px] leading-[1.65] text-white/60">
        {item.desc}
      </p>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="relative z-10 overflow-hidden bg-bg-primary py-12 lg:py-16">
      {/* Full-section background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/images/sut.webp"
          alt="ELFA Scooty"
          fill
          className="object-cover object-top"
          sizes="100vw"
        />
        {/* Very dark overlay so text is readable */}
        <div className="absolute inset-0 bg-bg-primary/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-transparent to-bg-primary" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-bg-primary)_100%)]" />
      </div>

      {/* Content overlaid on top */}
      <div className="relative z-10 mx-auto w-full max-w-container px-4 sm:px-6">

        {/* Why Choose Us Grid */}
        <FadeIn variant="fadeIn" speed="slow">
          <div className="mb-12">
            <h2 className="section-heading mb-4 text-center text-white text-balance">
              Built with Quality. <span className="text-brand-primary">Backed by Reliability.</span>
            </h2>
            <p className="mb-8 text-center font-roboto text-[16px] leading-relaxed text-white/70 sm:text-[18px]">
              At ELFA, quality goes beyond the product. From carefully selected components and thoughtful engineering to rigorous testing, every detail is considered to deliver reliable performance on local roads.
            </p>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {whyChooseUs.map((item) => (
                <FeatureItem key={item.label} item={item} />
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Divider */}
        <div className="mb-12 h-px w-full bg-white/[0.12]" />

        {/* What Sets Us Apart Grid */}
        <FadeIn variant="fadeIn" speed="slow">
          <div>
            <h2 className="section-heading mb-8 text-center text-white text-balance">
              What <span className="text-brand-primary">Makes ELFA</span> Different?
            </h2>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {whatSetsUsApart.map((item) => (
                <FeatureItem key={item.label} item={item} />
              ))}
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
