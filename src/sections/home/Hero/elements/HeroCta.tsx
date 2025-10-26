import { StarBorder } from "@/components/ui/star-border";

export default function HeroCta() {
  return (
    <div className="mt-12 sm:mt-14 md:mt-16 lg:mt-28 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
      <StarBorder size="lg" glow color="hsl(var(--accent-foreground))" contentClassName="h-11 px-12 flex items-center justify-center cursor-not-allowed opacity-70">
        Bald verfügbar
      </StarBorder>
      <StarBorder size="lg" variant="ghost" glow contentClassName="h-11 px-12 flex items-center justify-center cursor-not-allowed opacity-70">
        In Kürze →
      </StarBorder>
    </div>
  );
}


