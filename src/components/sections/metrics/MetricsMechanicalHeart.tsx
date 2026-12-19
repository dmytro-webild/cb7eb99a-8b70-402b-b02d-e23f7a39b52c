import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import WatchProductPhoto from "@/components/kit/WatchProductPhoto";
import FloatingModelScene from "@/components/kit/FloatingModelScene";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Fact = { label: string; value: string };

type MetricsMechanicalHeartProps = {
  titleMuted?: string;
  title?: string;
  script?: string;
  ghost?: string;
  items?: Fact[];
  counterFrom?: number;
  counterTo?: number;
  counterSuffix?: string;
  ariaLabel?: string;
  model?: ModelChapter;
  media?: "model" | "image" | "3d";
  productImageSrc?: string;
  productImageAlt?: string;
  modelSrc?: string;
  codeModel?: ReactNode;
  scale?: number;
  tone?: "light" | "dark";
  className?: string;
};

const defaultItems: Fact[] = [
  { label: "Automatic Movement", value: "The movement regulates the balance wheel for consistent and precise timing" },
  { label: "Diameter", value: "60mm" },
];

const MetricsMechanicalHeart = ({
  titleMuted = "Mechanical",
  title = "Heart",
  script,
  ghost,
  items = defaultItems,
  counterFrom = 15,
  counterTo = 38,
  counterSuffix = "′",
  ariaLabel,
  model,
  media = "3d",
  productImageSrc = "https://images.pexels.com/photos/8327877/pexels-photo-8327877.jpeg?auto=compress&w=1200",
  productImageAlt = "Open watch movement held between a watchmaker's fingers",
  modelSrc = "https://storage.googleapis.com/webild/default/models/supercar/model.a5a995cd30bf.glb",
  codeModel,
  scale = 1.2,
  tone = "light",
  className,
}: MetricsMechanicalHeartProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const spinVal = useTransform(scrollYProgress, [0, 1], [-0.4, 0.4]);
  const counter = useTransform(scrollYProgress, (value) => {
    const t = Math.min(1, Math.max(0, (value - 0.2) / 0.6));
    return `${Math.round(counterFrom + (counterTo - counterFrom) * t)}${counterSuffix}`;
  });
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, amount: 0.6 },
    transition: { duration: kit.base, ease: "linear" as const, delay },
  });
  const copy = (
    <div className="w-full">
      {script && (
        <motion.p {...fade(0)} className="mb-[0.25em] text-[length:var(--text-script)] leading-[0.9] text-accent [font-family:var(--font-accent)]">
          {script}
        </motion.p>
      )}
      <motion.div {...fade(0)} className="mb-[clamp(1.625rem,3.19vw,2.875rem)] text-[length:clamp(1.25rem,3.47vw,3.125rem)] leading-none [font-family:var(--metric-title-font,var(--font-body))] [overflow-wrap:anywhere] [text-transform:var(--display-case,uppercase)]">
        {titleMuted && <p className="text-foreground/40">{titleMuted}</p>}
        <h2 className="leading-none tracking-normal [font-family:var(--metric-title-font,var(--font-body))] [font-weight:400]">{title}</h2>
      </motion.div>
      <ul className="flex max-w-[min(100%,20rem)] flex-col lg:max-w-[20.83vw]">
        {items.map((item, index) => (
          <motion.li key={index} {...fade(0.25 + index * 0.1)}>
            <p className="mb-[clamp(0.6875rem,0.76vw,0.75rem)] text-[length:var(--text-small)] leading-none text-foreground/40">{item.label}</p>
            <p className="mb-[clamp(1.625rem,2.64vw,2.375rem)] text-balance text-[length:var(--text-small)] leading-[1.1] text-foreground">{item.value}</p>
          </motion.li>
        ))}
      </ul>
    </div>
  );

  const showModel = media === "model" || media === "3d" || Boolean(modelSrc) || Boolean(codeModel);

  return (
    <section ref={sectionRef} data-scene aria-label={ariaLabel ?? [titleMuted, title].filter(Boolean).join(" ")}{...modelChapter(model)} data-tone={tone === "dark" ? "deep" : undefined} className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", tone === "dark" && "bg-deep [--foreground:var(--deep-foreground)] [background-attachment:fixed] [background-image:var(--backdrop-deep)]", className)}>
      {tone === "dark" && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-y-0 left-1/2 w-px bg-foreground/10" />
          <div className="absolute left-0 top-1/2 h-px w-full bg-foreground/10" />
          <div className="absolute left-1/2 top-1/2 h-px w-[150vmax] -translate-x-1/2 rotate-[38deg] bg-foreground/[0.07]" />
          <div className="absolute left-1/2 top-1/2 h-px w-[150vmax] -translate-x-1/2 -rotate-[38deg] bg-foreground/[0.07]" />
        </div>
      )}
      {ghost && (
        <p aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[length:calc(var(--text-display)*1.7)] leading-none text-accent/15 [font-family:var(--font-accent)]">
          {ghost}
        </p>
      )}
      <div className="relative mx-auto grid w-[var(--container)] gap-[clamp(2.5rem,8vw,5rem)] lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-[clamp(2rem,3vw,3.5rem)] 2xl:w-[64vw]">
        {copy}
        {showModel ? (
          <div className="relative mx-auto aspect-[4/3] w-full max-w-[26rem] h-[22rem] lg:h-[min(65svh,34rem)] lg:w-[28rem] rounded-none overflow-hidden flex items-center justify-center">
            {codeModel ? (
              <FloatingModelScene
                model={codeModel}
                progress={scrollYProgress}
                spin={spinVal}
                started={true}
                active={true}
                reduce={Boolean(reduce)}
                scale={scale}
                shadow={true}
                reflect={true}
                env="studio"
              />
            ) : (
              <FloatingModelScene
                src={modelSrc || "https://storage.googleapis.com/webild/default/models/supercar/model.a5a995cd30bf.glb"}
                progress={scrollYProgress}
                spin={spinVal}
                started={true}
                active={true}
                reduce={Boolean(reduce)}
                scale={scale}
                shadow={true}
                reflect={true}
                env="studio"
              />
            )}
          </div>
        ) : (
          <WatchProductPhoto
            imageSrc={productImageSrc}
            imageAlt={productImageAlt}
            className="mx-auto aspect-[3/4] w-full max-w-[22rem] rounded-none lg:h-[min(72svh,44rem)] lg:w-auto lg:max-w-none"
          />
        )}
        <p className="sr-only">{`${counterTo}${counterSuffix}`}</p>
        <motion.p
          {...fade(0.3)}
          aria-hidden="true"
          className="justify-self-end whitespace-nowrap lg:self-end text-[length:clamp(3.75rem,13.19vw,12rem)] leading-none text-foreground/80 [font-family:var(--font-heading)] [font-variant-numeric:tabular-nums] [font-weight:200]"
        >
          {counter}
        </motion.p>
      </div>
    </section>
  );
};

export default MetricsMechanicalHeart;
