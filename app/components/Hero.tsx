import { CardFan } from "@/app/components/CardFan";
import { PhoneMockup } from "@/app/components/PhoneMockup";
import { StoreButtons } from "@/app/components/StoreButtons";

// No entrance animation: this is the first thing people see, so it has to be
// there before any JavaScript runs.
export function Hero() {
  return (
    <div className="mx-auto grid w-full max-w-5xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-2">
      <div>
        <p className="hero-kicker">For the Italian card game Ascensore</p>
        <h1 className="display hero-title mt-6 text-[2.75rem] sm:text-[3.5rem] lg:text-[3.4rem]">
          Score Elevator
          <br />
          without{" "}
          <span className="accent-text whitespace-nowrap">pen and paper</span>
        </h1>
        <p className="lede hero-lede mt-6 max-w-[29rem]">
          One phone keeps score for the whole table. It locks in each prediction
          when it&rsquo;s said and adds up every round.
        </p>
        <div className="hero-cta mt-9">
          <StoreButtons />
          <span className="hero-cta__note">Free for 3 to 4 players</span>
        </div>
      </div>

      {/* the pair of phones, with the hand just dealt peeking out from under them */}
      <div>
        <div className="relative flex h-[30rem] items-center justify-center sm:h-[36rem]">
          <div className="absolute left-[8%] top-0 z-10 hidden sm:block">
            <PhoneMockup
              src="/screenshots/home-light.jpg"
              alt="Games screen in light mode"
              tilt="left"
              width="14rem"
            />
          </div>
          <CardFan className="absolute bottom-[14%] right-[-2%] z-0 hidden rotate-[18deg] sm:block" />
          <div className="relative z-10 sm:ml-[34%] sm:mt-20">
            <PhoneMockup
              src="/screenshots/chart-portrait.jpg"
              alt="Score chart and podium after eight rounds"
              tilt="left"
              width="15.5rem"
              glow
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
