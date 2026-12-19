import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import WatchProductPhoto from "@/components/kit/WatchProductPhoto";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Item = { title: string; description: string };

type AboutBigTypeStackProps = {
  title?: string;
  script?: string;
  ghost?: string;
  lines?: string[];
  mark?: { line: number; side: "before" | "after" };
  items?: Item[];
  tone?: "light" | "dark";
  backgroundSrc?: string;
  model?: ModelChapter;
  media?: "model" | "image";
  productImageSrc?: string;
  productImageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const ALIGN = ["ml-auto mr-[3cqw]", "ml-auto", "", "", "mx-auto"];

const Mark = ({ side }: { side: "before" | "after" }) => (
  <svg
    aria-hidden
    viewBox="0 0 18 37"
    fill="none"
    className={cn("inline-block h-auto w-[0.333em] align-[0.05em]", side === "before" ? "mr-[0.573em]" : "ml-[0.573em]")}
  >
    <path d="M17 1 1 36" stroke="currentColor" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
  </svg>
);

const Row = ({
  index,
  count,
  progress,
  reduce,
  className,
  muted,
  strong,
  children,
}: {
  index: number;
  count: number;
  progress: MotionValue<number>;
  reduce: boolean;
  className: string;
  muted: string;
  strong: string;
  children: ReactNode;
}) => {
  const kit = useKitMotion();
  const center = 0.2 + (0.55 * index) / Math.max(1, count - 1);
  const fill = useTransform(progress, (value) => Math.min(1, Math.max(0, 1 - Math.abs(value - center) / 0.2)));
  return (
    <div className={cn("-mb-[var(--mask-pad-b,0.12em)] -mt-[var(--mask-pad-t,0.12em)] w-fit overflow-hidden pb-[var(--mask-pad-b,0.12em)] pt-[var(--mask-pad-t,0.12em)]", className)}>
      <motion.div
        variants={{ hidden: { y: "150%" }, shown: { y: "0%" } }}
        transition={{ duration: kit.slow, ease: [0.19, 1, 0.22, 1], delay: index * 0.08 }}
        className={cn("relative whitespace-nowrap", muted)}
      >
        <div>{children}</div>
        <motion.div
          aria-hidden
          style={{ opacity: reduce ? (index % 2 === 1 ? 1 : 0) : fill }}
          className={cn("pointer-events-none absolute inset-0", strong)}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
};

const AboutBigTypeStack = ({
  title = "FS 60P",
  script,
  ghost,
  lines =["the", "timeless", "automatic", "60mm", "watch"],
  mark,
  items = [
    {
      title: "Chronograph",
      description:
        "A contemporary interpretation of the chronograph, combining precision engineering with refined aesthetics. Designed to capture every moment with accuracy and elegance.",
    },
    {
      title: "Automatic Movement",
      description:
        "Powered by a high-performance automatic calibre, delivering reliable precision and a smooth, continuous motion visible through every detail of the dial.",
    },
  ],
  tone = "light",
  backgroundSrc,
  model,
  media = "model",
  productImageSrc = "https://images.pexels.com/photos/5895627/pexels-photo-5895627.jpeg?auto=compress&w=1200",
  productImageAlt = "Black dial watch beside watchmaker's tools",
  ariaLabel,
  className,
}: AboutBigTypeStackProps) => {
  const stackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const dark = tone === "dark";
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start end", "end start"] });
  const markAt = mark ?? { line: lines.length - 1, side: "after" as const };
  const [left, ...rest] = title.split(" ");
  const right = rest.join(" ");
  const count = lines.length + 1;
  const muted = dark ? "text-deep-foreground/25" : "text-[var(--tint-3)]";
  const strong = dark ? "text-deep-foreground" : "text-foreground";

  return (
    <section
      aria-label={ariaLabel ?? [title, ...lines].join(" ")}
      data-tone={dark ? "deep" : undefined}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn(
        "relative overflow-hidden py-[var(--section-space)]",
        dark ? "bg-deep text-deep-foreground [background-attachment:fixed] [background-image:var(--backdrop-deep)]" : "text-foreground",
        className,
      )}
    >
      {dark && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-y-0 left-1/2 w-px bg-deep-foreground/10" />
          <div className="absolute left-0 top-1/2 h-px w-full bg-deep-foreground/10" />
          <div className="absolute left-1/2 top-1/2 h-px w-[150vmax] -translate-x-1/2 rotate-[38deg] bg-deep-foreground/[0.07]" />
          <div className="absolute left-1/2 top-1/2 h-px w-[150vmax] -translate-x-1/2 -rotate-[38deg] bg-deep-foreground/[0.07]" />
        </div>
      )}
      {backgroundSrc && (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Media src={backgroundSrc} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
      )}
      {ghost && (
        <p aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[length:calc(var(--text-display)*1.9)] leading-none text-accent/15 [font-family:var(--font-accent)]">
          {ghost}
        </p>
      )}
      <div className="relative mx-auto w-[var(--container)]">
        {script && (
          <motion.div initial={reduce ? false : "hidden"} whileInView="shown" viewport={{ once: true, margin: "0px 0px -10% 0px" }} className="-my-[0.15em] overflow-hidden py-[0.15em]">
            <motion.p
              variants={{ hidden: { y: "150%" }, shown: { y: "0%", transition: { duration: kit.slow, ease: [0.19, 1, 0.22, 1] } } }}
              className="text-[length:var(--text-script)] leading-[1.25] text-accent [font-family:var(--font-accent)]"
            >
              {script}
            </motion.p>
          </motion.div>
        )}
        <motion.div
          ref={stackRef}
          initial={reduce ? false : "hidden"}
          whileInView="shown"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          className="relative [container-type:inline-size]"
        >
          {media === "model" ? (
            <div
              aria-hidden
              data-model-anchor
              className="pointer-events-none absolute left-[54%] top-1/2 z-0 aspect-[3/4] w-[44%] -translate-x-1/2 -translate-y-1/2 lg:w-[30%]"
            />
          ) : (
            <WatchProductPhoto
              imageSrc={productImageSrc}
              imageAlt={productImageAlt}
              className="pointer-events-none absolute left-[54%] top-1/2 z-0 aspect-[3/4] w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-none lg:w-[30%]"
            />
          )}
          <h2 className="relative z-10 text-[length:min(13.333vw,15cqw)] font-light leading-[0.78] [text-transform:var(--display-case,uppercase)] tracking-normal [font-family:var(--font-heading)]">
            <Row index={0} count={count} progress={scrollYProgress} reduce={reduce} className="" muted={muted} strong={strong}>
              <div className="flex items-center gap-[0.05em]">
                <div className="sr-only">{title}</div>
                <div aria-hidden="true" className="contents">
                  <div>{left}</div>
                  {right && <div aria-hidden className="h-[0.073em] w-[0.73em] bg-current" />}
                  {right && <div>{right}</div>}
                </div>
              </div>
            </Row>
            {lines.map((line, index) => (
              <Row
                key={index}
                index={index + 1}
                count={count}
                progress={scrollYProgress}
                reduce={reduce}
                className={ALIGN[index % ALIGN.length]}
                muted={muted}
                strong={strong}
              >
                <div>
                  {markAt.line === index && markAt.side === "before" && <Mark side="before" />}
                  {line}
                  {markAt.line === index && markAt.side === "after" && <Mark side="after" />}
                </div>
              </Row>
            ))}
          </h2>
        </motion.div>
        {items.length > 0 && (
          <div className="relative mt-[clamp(5rem,12.5vw,11rem)] flex max-w-[12.5rem] flex-col lg:max-w-none lg:flex-row lg:justify-between">
            <div aria-hidden="true" className="hidden lg:block" />
            <div className="flex flex-col gap-[clamp(2.375rem,4.7vw,4.25rem)] lg:mt-0">
              {items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: kit.base, ease: [0.19, 1, 0.22, 1], delay: index * 0.12 }}
                  className="w-full lg:w-[clamp(12.5rem,17.36vw,17rem)]"
                >
                  <p
                    className={cn(
                      "mb-[clamp(0.6875rem,0.764vw,0.75rem)] text-[length:max(0.75rem,0.8333vw)] leading-none",
                      dark ? "text-deep-foreground/40" : "text-foreground/40",
                    )}
                  >
                    {item.title}
                  </p>
                  <p className="text-balance text-[length:max(0.75rem,0.8333vw)] leading-[1.2]">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutBigTypeStack;
