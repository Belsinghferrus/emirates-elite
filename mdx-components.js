export function useMDXComponents(components) {
    return {
      h2: (p) => <h2 className="mb-5 mt-14 text-title first:mt-0" {...p} />,
      h3: (p) => <h3 className="mb-4 mt-10 font-display text-[1.375rem]" {...p} />,
      p: (p) => <p className="mb-6 text-lead text-ink/80" {...p} />,
      a: (p) => <a className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink" {...p} />,
      ul: (p) => <ul className="mb-6 list-disc space-y-2 ps-6 text-lead text-ink/80 marker:text-ink/40" {...p} />,
      ol: (p) => <ol className="mb-6 list-decimal space-y-2 ps-6 text-lead text-ink/80" {...p} />,
      blockquote: (p) => (
        <blockquote
          className="my-12 border-s border-ink ps-6 font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-[1.25] text-ink [&_p]:m-0 [&_p]:font-display [&_p]:text-inherit"
          {...p}
        />
      ),
      hr: () => <hr className="my-12 border-line" />,
      strong: (p) => <strong className="font-normal text-ink" {...p} />,
      ...components,
    };
  }