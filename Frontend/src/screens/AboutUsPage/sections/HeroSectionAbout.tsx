export const HeroSectionAbout = (): JSX.Element => {
  return (
    <div className="mx-auto flex min-h-[520px] max-w-[1120px] flex-col items-center justify-center gap-10 rounded-[40px] bg-sky-teal px-6 py-20 text-center text-tealed sm:px-10">
      <div className="max-w-[720px]">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary-gold">
          About Us
        </p>
        <h1 className="mb-6 text-[48px] font-black leading-[1.05] tracking-[-0.03em] text-tealed sm:text-[56px]">
          ABOUT US
        </h1>
        <p className="mx-auto max-w-[640px] text-lg leading-[1.8] text-tealed/90">
          Illuminating Young Minds with Faith & Joy.
        </p>
      </div>

      <button className="inline-flex items-center justify-center rounded-full bg-primary-gold px-8 py-4 text-base font-bold text-white transition-colors hover:bg-primary-gold/90">
        Discover Our Story
      </button>
    </div>
  );
};