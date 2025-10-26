import SplitText from "@/components/SplitText";

export default function HeroTitle() {
  return (
    <SplitText
      text="ImHaus.app"
      tag="h1"
      className="text-center lg:!text-left text-balance text-5xl sm:text-6xl md:text-7xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.02] tracking-[0em] md:tracking-[0.01em] text-foreground"
      delay={100}
      duration={0.6}
      ease="power3.out"
      splitType="chars"
      from={{ opacity: 0, y: 40 }}
      to={{ opacity: 1, y: 0 }}
      threshold={0.1}
      rootMargin="-100px"
      textAlign="center"
    />
  );
}


