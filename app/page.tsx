import Image from "next/image";
import Link from "next/link";
import { IN_STORE } from "@/app/lib/site";
import { DeckCards, DeckProvider } from "@/app/components/Deck";
import {
  ChartIcon,
  ListIcon,
  TableIcon,
  TrophyIcon,
} from "@/app/components/Icons";
import { Film } from "@/app/components/Film";
import { Hero } from "@/app/components/Hero";
import { PhoneMockup } from "@/app/components/PhoneMockup";
import { PhoneVideo, type Cue } from "@/app/components/PhoneVideo";
import { Reveal } from "@/app/components/Reveal";
import { RotateShot } from "@/app/components/RotateShot";
import { RoundDemo } from "@/app/components/RoundDemo";
import { ToggleShot } from "@/app/components/ToggleShot";
import { IndieMaker } from "@/app/components/IndieMaker";
import { ScoringModes } from "@/app/components/ScoringModes";
import { StepClips, type Step } from "@/app/components/StepClips";
import { StoreButtons } from "@/app/components/StoreButtons";
import { TableSeats } from "@/app/components/TableSeats";

const navItems = [
  { href: "#the-game", label: "The game" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#pro", label: "Pro" },
  { href: "/rules", label: "Rules" },
];

// Player colours, as in the app.
const C = {
  Giulia: "#3b82f6",
  Marco: "#f97316",
  Sofia: "#22c55e",
  Luca: "#d946ef",
};
// One round of one game, recorded in the app (round 5, five cards each). Each player speaks
// just before their number is tapped in. Luca goes last, so he can't say 2: that would make
// the calls add up to the five cards in hand, and the app turns it down.
const calls: Cue[] = [
  { name: "Giulia", text: "Two.", at: 0.2, until: 2.4, side: "left", y: 0.247 },
  { name: "Marco", text: "One.", at: 2.9, until: 4.9, side: "right", y: 0.355 },
  { name: "Sofia", text: "Zero.", at: 5.3, until: 6.6, side: "left", y: 0.463 },
  {
    name: "Luca",
    text: "Two.",
    at: 7,
    until: 11.75,
    then: { at: 9.8, text: "One, then." },
    side: "right",
    y: 0.571,
  },
].map((c) => ({ ...c, color: C[c.name as keyof typeof C] }) as Cue);

const steps: Step[] = [
  {
    title: "Predict",
    body: "Everyone says how many they'll take, and you lock it in. The calls can't add up to the cards in hand, so the app stops the last player.",
    src: "/clips/predict.mp4",
    label:
      "Giulia calls 2, Marco 1 and Sofia 0. Luca tries 2, the app says he can't, and he calls 1",
    tilt: "none",
    cues: calls,
  },
  {
    title: "Score",
    body: "Tap in each win as it happens. Get your prediction exactly right and you score. The totals update as you go.",
    src: "/clips/score.mp4",
    label: "Each player's wins are entered and the round's points appear",
    tilt: "none",
    cues: [],
  },
];

// The card game itself, before any app: who you need, what to learn, how it goes.
const beats = [
  {
    title: "Gather the players",
    body: "Three to six players and one deck: a 40-card Italian deck or a normal poker deck.",
  },
  {
    title: "Learn the rules",
    body: "Each round deals one more card than the last, up to a peak and back down. Everyone predicts how many they\u2019ll take, then you play. The Rules tab in the app explains it.",
  },
  {
    title: "Play",
    body: "One phone keeps score for everyone. Seat the players the way you\u2019re sitting and the app tracks who deals and who calls first.",
  },
];

const chartPoints = [
  { Icon: ChartIcon, label: "A live chart of every round" },
  { Icon: TableIcon, label: "The full score table, round by round" },
  { Icon: TrophyIcon, label: "A podium when the last card falls" },
  { Icon: ListIcon, label: "Every finished game in your history" },
];

const proItems = [
  "5 and 6 player games",
  "The live game on every player's phone",
  "Scores on the Lock Screen while you play",
  "One-time purchase, no subscription",
];

function CheckIcon() {
  return (
    <span className="check" aria-hidden="true">
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
        <path
          d="M2.5 6.2 5 8.6 9.6 3.6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      {/* Floating nav */}
      <header className="sticky top-4 z-40 px-4 sm:px-6">
        <div className="mx-auto w-full max-w-5xl">
          <div className="navbar">
            <a href="#hero" className="flex items-center gap-2.5">
              <Image
                src="/icon-256.png"
                alt=""
                width={28}
                height={28}
                className="rounded-[8px]"
              />
              <span className="wordmark whitespace-nowrap text-[0.98rem] sm:text-[1.05rem]">
                Elevator Scoreboard
              </span>
            </a>
            <nav className="hidden items-center gap-6 md:flex">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="nav-link">
                  {item.label}
                </a>
              ))}
            </nav>
            {IN_STORE && (
              <a
                href="#download"
                className="btn btn--primary whitespace-nowrap !px-4 !py-2 !text-sm"
              >
                Get the app
              </a>
            )}
          </div>
        </div>
      </header>

      <DeckProvider>
        <main className="relative z-10 flex-1">
          {/* Hero */}
          <section
            id="hero"
            className="scroll-mt-28 px-5 pb-20 pt-14 sm:px-8 lg:pb-28 lg:pt-20"
          >
            <Hero />
          </section>

          {/* The app in a minute, played with sound when asked for */}
          <section
            id="video"
            aria-label="Video: Elevator Scoreboard in use"
            className="scroll-mt-28 px-5 pb-20 sm:px-8"
          >
            <Reveal className="mx-auto w-full max-w-5xl">
              <Film
                name="app"
                label="Elevator Scoreboard keeping score of a card game"
                length="1:13"
              />
            </Reveal>
          </section>

          {/* The card game itself: people, a deck, a table */}
          <section id="the-game" className="scroll-mt-28 px-5 py-20 sm:px-8">
            <div className="mx-auto w-full max-w-5xl">
              <Reveal className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-14">
                <div>
                  <h2 className="display text-4xl sm:text-5xl">
                    Friends, a deck and a table
                  </h2>
                </div>
                <p className="lede max-w-md lg:pb-1">
                  Elevator is played at a real table with a real deck. Most people get the hang of it after a round or two.
                </p>
              </Reveal>
              <div className="mt-12 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
                <Reveal delay={0.05} className="tile !p-6 sm:!p-8">
                  <TableSeats />
                </Reveal>
                <Reveal delay={0.1} className="h-full">
                  <ol className="beats">
                    {beats.map((b, i) => (
                      <li key={b.title} className="beat">
                        <span className="beat__num">{i + 1}</span>
                        <span className="beat__title">{b.title}</span>
                        <span className="beat__body">{b.body}</span>
                      </li>
                    ))}
                  </ol>
                </Reveal>
              </div>
            </div>
          </section>

          {/* How a round works */}
          <section
            id="how-it-works"
            className="scroll-mt-28 px-5 py-20 sm:px-8"
          >
            <div className="mx-auto w-full max-w-5xl">
              <Reveal className="max-w-xl">
                <h2 className="display text-4xl sm:text-5xl">
                  Every prediction, on record
                </h2>
                <p className="lede mt-6 max-w-md">
                  Without the app, a prediction is only something someone said. Once it&rsquo;s locked in, nobody can claim they called something else.
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <StepClips steps={steps} />
              </Reveal>
            </div>
          </section>

          {/* Features */}
          <section id="features" className="scroll-mt-28 px-5 py-20 sm:px-8">
            <div className="mx-auto w-full max-w-5xl">
              <Reveal className="max-w-xl">
                <h2 className="display text-4xl sm:text-5xl">
                  Also in the app
                </h2>
              </Reveal>

              <div className="mt-12 grid gap-4 md:grid-cols-3">
                {/* Chart — a real recording: hold a finger on it and the podium follows */}
                <Reveal className="tile flex flex-col gap-8 sm:flex-row md:col-span-2 md:row-span-2 md:min-h-[36rem]">
                  <div className="flex flex-col sm:w-1/2">
                    <h3 className="tile__title">See the game unfold</h3>
                    <p className="tile__body">
                      See who&rsquo;s ahead after every round. Hold a finger on the chart to check the standings at any point.
                    </p>
                    <ul className="mt-8 grid gap-4 sm:mt-auto">
                      {chartPoints.map(({ Icon, label }) => (
                        <li key={label} className="stat-row">
                          <span className="icon-chip">
                            <Icon size={17} />
                          </span>
                          {label}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="relative -mb-36 flex justify-center sm:-mb-28 sm:w-1/2 sm:items-end">
                    <PhoneVideo
                      src="/clips/chart.mp4"
                      poster="/clips/chart.jpg"
                      label="A finger runs along the score chart and the podium re-sorts for each round"
                      tilt="left"
                      width="clamp(13rem, 24vw, 16.5rem)"
                    />
                  </div>
                </Reveal>

                {/* Light & dark */}
                <Reveal delay={0.05} className="tile min-h-[18rem]">
                  <h3 className="tile__title">Light or dark</h3>
                  <p className="tile__body">Follows your phone, or pick one.</p>
                  <div className="pointer-events-none absolute -bottom-40 left-1/2 flex -translate-x-1/2 gap-3">
                    <PhoneMockup
                      src="/screenshots/home-light.jpg"
                      alt="Light mode"
                      width="8.5rem"
                    />
                    <PhoneMockup
                      src="/screenshots/home-dark.jpg"
                      alt="Dark mode"
                      width="8.5rem"
                    />
                  </div>
                </Reveal>

                {/* Decks — the switch drives the whole page: hero hand, table, this tile */}
                <Reveal
                  delay={0.1}
                  className="tile flex min-h-[18rem] flex-col"
                >
                  <h3 className="tile__title">Your deck</h3>
                  <p className="tile__body">
                    The 40-card Italian deck, or a poker deck with the 8, 9 and
                    10 out (or the J, Q and K, or all 52 for a longer game).
                  </p>
                  <DeckCards />
                </Reveal>

                {/* Scoring modes */}
                <Reveal className="tile flex flex-col gap-6">
                  <div>
                    <h3 className="tile__title">Casual or competitive</h3>
                    <p className="tile__body">
                      An exact prediction scores the same in both: 10 points,
                      plus 10 for each one you predicted. They only differ when
                      you miss.
                    </p>
                  </div>
                  <ScoringModes />
                </Reveal>

                {/* Pick up where you left off */}
                <Reveal
                  delay={0.05}
                  className="tile flex min-h-[24rem] flex-col !p-6"
                >
                  <h3 className="text-[1.05rem] font-semibold tracking-[-0.015em]">
                    Pick up where you left off
                  </h3>
                  <p className="mt-1.5 leading-6 text-[var(--text-2)]">
                    Close the app mid-game. The scoreboard is waiting on the
                    home screen.
                  </p>
                  <div className="pointer-events-none absolute inset-x-8 top-[9.5rem]">
                    <PhoneMockup
                      src="/screenshots/home-dark.jpg"
                      alt="Games screen: continue the game in round 9"
                      width="100%"
                    />
                  </div>
                </Reveal>

                {/* Portrait or landscape — the phone turns, the screen re-lays out */}
                <Reveal
                  delay={0.05}
                  className="tile flex min-h-[30rem] flex-col !p-6"
                >
                  <h3 className="text-[1.05rem] font-semibold tracking-[-0.015em]">
                    Portrait or landscape
                  </h3>
                  <p className="mt-1.5 leading-6 text-[var(--text-2)]">
                    Turn the phone and every player gets a column, with numbers big
                    enough to read from across the table.
                  </p>
                  <div className="mt-auto pt-4">
                    <RotateShot
                      portrait={{
                        src: "/screenshots/rotate-portrait.jpg",
                        alt: "Round 5, upright: Giulia calls 2",
                      }}
                      landscape={{
                        src: "/screenshots/rotate-landscape.webp",
                        alt: "The same moment on its side: one column per player and Giulia's 2 in big numbers",
                      }}
                    />
                  </div>
                </Reveal>

                {/* English and Italian — the same moment in both, big enough to read */}
                <Reveal className="tile flex min-h-[30rem] flex-col !p-6">
                  <h3 className="text-[1.05rem] font-semibold tracking-[-0.015em]">
                    English and Italian
                  </h3>
                  <p className="mt-1.5 leading-6 text-[var(--text-2)]">
                    Switch the app between English and Italian in Settings.
                  </p>
                  <ToggleShot
                    peek
                    label="App language"
                    options={[
                      {
                        label: "English",
                        src: "/screenshots/settings-en.jpg",
                        alt: "Settings screen in English",
                      },
                      {
                        label: "Italiano",
                        src: "/screenshots/settings-it.jpg",
                        alt: "Settings screen in Italian",
                      },
                    ]}
                  />
                </Reveal>

                {/* Rules — a round from above, and the full rules a click away */}
                <Reveal
                  delay={0.05}
                  className="tile grid items-center gap-8 md:col-span-2 md:grid-cols-[0.8fr_1.2fr] md:!p-8"
                >
                  <div>
                    <h3 className="tile__title">New to Elevator?</h3>
                    <p className="tile__body">
                      Predict how many you&rsquo;ll take, then take exactly that many. The rules page walks through a full round, and the rules are in the app too.
                    </p>
                    <Link href="/rules" className="btn btn--primary mt-6">
                      How to play
                    </Link>
                  </div>
                  {/* the table is a way in too; the button above is the one in the tab order */}
                  <Link
                    href="/rules"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="block"
                  >
                    <RoundDemo compact />
                  </Link>
                </Reveal>
              </div>
            </div>
          </section>

          {/* Pro */}
          <section id="pro" className="scroll-mt-28 px-5 py-20 sm:px-8">
            <div className="mx-auto w-full max-w-5xl">
              <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-end">
                <Reveal>
                  <p className="eyebrow accent-text">Elevator Pro</p>
                  <h2 className="display mt-5 text-4xl sm:text-5xl">
                    Bigger tables. Live scores.
                  </h2>
                  <p className="lede mt-6 max-w-md">
                    Scoring, history and stats are free. Pro is a one-time purchase for games with five or six players and for following the score on every phone.
                  </p>
                </Reveal>
                <Reveal delay={0.05}>
                  <ul className="grid gap-3">
                    {proItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-[var(--text-2)]"
                      >
                        <CheckIcon />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>

              <div className="mt-12 grid gap-4 md:grid-cols-3">
                {/* Live scores at the table — a recording of joining with a room code */}
                <Reveal className="tile grid items-center gap-8 sm:grid-cols-[0.9fr_1.1fr] md:col-span-2 md:!p-8">
                  <div>
                    <h3 className="tile__title">The score on every phone</h3>
                    <p className="tile__body">
                      Everyone wants to check the score, which used to mean passing one phone around. Share a four-letter room code and everyone can follow the game on their own phone.
                    </p>
                  </div>
                  {/* the camera pushes in on the whole phone; this column crops it with soft
                      edges, so it never covers the text. 1.6 at most keeps the phone's sides
                      in view on a 390px screen. */}
                  <div className="phone-crop">
                    <PhoneVideo
                      src="/clips/spectate.mp4"
                      poster="/clips/spectate.jpg"
                      label="Typing room code ZZBT opens the live game"
                      camera={[
                        { at: 0, scale: 1.3, x: 0.5, y: 0.4 },
                        { at: 2.6, scale: 1.6, x: 0.5, y: 0.46 },
                        { at: 7.2, scale: 1.3, x: 0.5, y: 0.4 },
                      ]}
                      width="11rem"
                    />
                  </div>
                </Reveal>

                {/* Live Activity — a crop of the real Lock Screen capture */}
                <Reveal delay={0.05} className="tile flex flex-col !p-6">
                  <h3 className="tile__title">On the Lock Screen</h3>
                  <p className="tile__body">
                    Everyone following gets a Live Activity: the leader, the
                    scores and the next round.
                  </p>
                  {/* a phone on its Lock Screen, the Live Activity where iOS puts it: fills the
                    tile's height instead of leaving a gap above a small crop */}
                  <div className="mt-auto flex justify-center pt-6">
                    <PhoneMockup
                      width="11rem"
                      src="/screenshots/lock-screen.jpg"
                      alt="Live Activity on the Lock Screen: Giulia leads with 80 after round 4, round 5 next"
                    />
                  </div>
                </Reveal>

                {/* Six players */}
                <Reveal
                  delay={0.1}
                  className="tile flex flex-col gap-8 md:col-span-2 md:!p-8"
                >
                  <div>
                    <h3 className="tile__title">Six at the table</h3>
                    <p className="tile__body">
                      Play with up to six. With 40 cards that means six cards each at the top, and the scoring grid fits everyone.
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-6">
                    <PhoneMockup
                      src="/screenshots/six-list.webp"
                      alt="Six players in the setup list"
                      width="9.5rem"
                    />
                    <div className="hidden w-[22rem] max-w-[60%] sm:block">
                      <PhoneMockup
                        src="/screenshots/six-score.webp"
                        alt="Six columns, one per player, with the wins and points of round 5"
                        landscape
                        width="100%"
                      />
                    </div>
                  </div>
                </Reveal>

                {/* Indie */}
                <Reveal delay={0.15} className="tile flex flex-col !p-6">
                  <h3 className="tile__title">Support indie development</h3>
                  <p className="tile__body">
                    Elevator Scoreboard is made by one person. There are no ads and no subscription, so buying Pro is what keeps it going.
                  </p>
                  <Link href="/story" className="btn btn--primary mt-6 self-start">
                    Read the story
                  </Link>
                  <IndieMaker />
                </Reveal>
              </div>
            </div>
          </section>

          {/* Download CTA */}
          <section id="download" className="scroll-mt-28 px-5 py-24 sm:px-8">
            <Reveal className="mx-auto w-full max-w-2xl text-center">
              <Image
                src="/icon-256.png"
                alt="Elevator Scoreboard app icon"
                width={72}
                height={72}
                className="mx-auto rounded-[22%] shadow-[0_20px_60px_var(--accent-glow)]"
              />
              <h2 className="display mt-7 text-5xl sm:text-6xl">
                {IN_STORE ? "Get Elevator Scoreboard" : "Coming soon to iPhone"}
              </h2>
              <p className="lede mx-auto mt-5 max-w-md">
                A scoreboard for iPhone. Free for 3 to 4 players, with Pro for
                bigger tables and live scores.
              </p>
              {IN_STORE && (
                <div className="mt-9 flex justify-center">
                  <StoreButtons />
                </div>
              )}
            </Reveal>
          </section>
        </main>
      </DeckProvider>

      <footer className="relative z-10 px-5 py-10 text-sm text-[var(--text-3)] sm:px-8">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="flex items-center gap-2 text-[var(--text-2)]">
            <Image
              src="/icon-256.png"
              alt=""
              width={20}
              height={20}
              className="rounded-[6px]"
            />
            <span className="wordmark">Elevator Scoreboard</span>
          </span>
          <p>
            © {new Date().getFullYear()} Elevator Scoreboard · Made by{" "}
            <a href="https://lucapulv.com" className="nav-link !text-sm">
              Luca Pulvirenti
            </a>
          </p>
          <div className="flex gap-5">
            <Link href="/support" className="nav-link">
              Support
            </Link>
            <Link href="/privacy" className="nav-link">
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
