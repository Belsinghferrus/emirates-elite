import ImageReveal from "@/components/motion/ImageReveal";
import Parallax from "@/components/motion/Parallax";
import Media from "@/components/ui/Media";

export default function ServiceGallery({ media = [] }) {
  const [a, b, c] = media;
  return (
    <section className="band bg-paper">
      <div className="grid-site">
        <ImageReveal className="col-span-4 aspect-[4/5] md:col-span-5 lg:col-span-7 lg:aspect-auto lg:min-h-[88svh]">
          <Parallax speed={8} className="absolute inset-0">
            <Media {...(a || {})} tone="dark" sizes="(min-width: 1024px) 58vw, 100vw" />
          </Parallax>
        </ImageReveal>

        <div className="col-span-4 grid grid-cols-2 gap-[var(--gap)] md:col-span-3 md:grid-cols-1 lg:col-span-5">
          <ImageReveal className="aspect-[4/5] md:aspect-[4/3] lg:aspect-auto lg:h-full" delay={0.1}>
            <Parallax speed={10} className="absolute inset-0">
              <Media {...(b || {})} sizes="(min-width: 1024px) 40vw, 50vw" />
            </Parallax>
          </ImageReveal>
          <ImageReveal className="aspect-[4/5] md:aspect-[4/3] lg:aspect-auto lg:h-full" delay={0.2}>
            <Parallax speed={10} className="absolute inset-0">
              <Media {...(c || {})} sizes="(min-width: 1024px) 40vw, 50vw" />
            </Parallax>
          </ImageReveal>
        </div>
      </div>
    </section>
  );
}