import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PhoneMockup } from "@/app/components/PhoneMockup";
import { IN_STORE } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "The story | Elevator Scoreboard",
  description:
    "How Elevator Scoreboard went from a page on my portfolio site in 2024 to an iPhone app.",
};

// The old web version, still online.
const OLD_WEB_VERSION = "https://portfolio-nine-ecru-67.vercel.app/elevator";

// Same people as the credits screen in the app (Settings > Credits).
const INTRODUCED_BY = "Alessandro and Giacomo";
const PLAYED_ALONE = "Francesco and Yves";
const PLAYERS = [
  "Adriaan",
  "Alvin",
  "Charlie",
  "Delilah",
  "Edwin",
  "Ella",
  "Enzo",
  "Ethan",
  "Hayley",
  "John",
  "Karen",
  "Maarten",
  "Marco",
  "Mila",
  "Nathan",
  "Obrad",
  "Robin",
  "Ross",
  "Ruby",
  "Sarah",
  "Tiago",
  "Tyrone",
  "Yugi",
  "Zuzana",
];

/** A capture of the old web version, in a plain browser window. */
function BrowserShot({
  src,
  alt,
  width,
  height,
  priority,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
}) {
  return (
    <div className="story-browser">
      <div className="story-browser__bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes="(min-width: 1024px) 960px, 100vw"
        className="block h-auto w-full"
      />
    </div>
  );
}

function Chapter({
  date,
  title,
  children,
  media,
  caption,
}: {
  date: string;
  title: string;
  children: React.ReactNode;
  media?: React.ReactNode;
  caption?: string;
}) {
  return (
    <section className="story-chapter">
      <p className="story-chapter__date">{date}</p>
      <div className="story-chapter__text">
        <h2 className="display text-3xl sm:text-4xl">{title}</h2>
        {children}
      </div>
      {media && (
        <figure className="story-chapter__media">
          {media}
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      )}
    </section>
  );
}

export default function Story() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <header className="border-b border-[var(--line-soft)] px-5 py-5 sm:px-8">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/icon-256.png"
              alt=""
              width={28}
              height={28}
              className="rounded-[8px]"
            />
            <span className="wordmark text-lg">Elevator Scoreboard</span>
          </Link>
          <Link href="/" className="nav-link text-sm">
            Back to site
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[68rem] flex-1 px-5 pb-20 pt-14 sm:px-8 lg:pt-24">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="display text-5xl sm:text-6xl">
            It started as a web page
          </h1>
          <p className="lede mt-6">
            I&rsquo;m Luca, and I make Elevator Scoreboard on my own. My friends
            and I were tired of adding up scores on paper, so I put a page on my
            portfolio site to do it for us. That page became this app.
          </p>
        </div>

        <figure className="story-then-now">
          <BrowserShot
            src="/story/web-first.webp"
            alt="The first web version: a plain dark page called Welcome to the Elevator Game, with plus and minus buttons and a table of scores"
            width={2560}
            height={1600}
            priority
          />
          <PhoneMockup
            src="/screenshots/chart-portrait.jpg"
            alt="The iPhone app: a chart of the scores after eight rounds"
            tilt="left"
            width="clamp(7.5rem, 23vw, 15rem)"
            className="story-then-now__phone"
            priority
          />
        </figure>

        <Chapter date="August 2024" title="The first game">
          <p>
            The first version was one page that ran in the browser. No accounts,
            no server. You typed in the names, tapped plus or minus for each
            call and locked the round. We played our first game with it on 9
            August 2024.
          </p>
        </Chapter>

        <Chapter
          date="The months after"
          title="Friends kept using it"
          media={
            <BrowserShot
              src="/story/web-later.webp"
              alt="A later web version: a score table for Luca, Yves and Mila after eight rounds, with red and green cells"
              width={1960}
              height={1030}
            />
          }
        >
          <p>
            So I kept fixing it. A cell went red when you missed your call and
            green when you made it, darker the more tricks you called.
          </p>
          <p>
            The last web version is still online if you want to see it:{" "}
            <a
              href={OLD_WEB_VERSION}
              className="accent-text underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              elevator on the web
            </a>
            .
          </p>
        </Chapter>

        <Chapter
          date="Then"
          title="It got around"
          media={
            <Image
              src="/story/table-camping.webp"
              alt="A white camping table on a festival field with Italian playing cards, a phone, cans of beer and a mug"
              width={1440}
              height={1080}
              sizes="(min-width: 768px) 608px, 100vw"
              className="story-photo"
            />
          }
          caption="One of the tables it got played at."
        >
          <p>
            Friends of friends started using it, some of them in other
            countries. I didn&rsquo;t see that coming.
          </p>
        </Chapter>

        <Chapter
          date="September 2025"
          title="Starting again, for iPhone"
          media={
            <div className="story-phones">
              <PhoneMockup
                src="/screenshots/home-dark.jpg"
                alt="The app's home screen, with a game to continue"
                tilt="right"
                width="100%"
              />
              <PhoneMockup
                src="/screenshots/predict-dark.jpg"
                alt="Round 5: Luca tries to bid 2 and the app says he can't"
                width="100%"
              />
              <PhoneMockup
                src="/screenshots/lock-screen.jpg"
                alt="Live scores on the Lock Screen"
                tilt="left"
                width="100%"
              />
            </div>
          }
        >
          <p>
            On 26 September 2025 I started building it again as a proper iPhone
            app. I&rsquo;ve been working on it ever since.
          </p>
        </Chapter>

        <Chapter
          date="Now"
          title={IN_STORE ? "On the App Store" : "Almost on the App Store"}
        >
          <p>
            {IN_STORE
              ? "I finally paid for an Apple developer account and put it out."
              : "I finally paid for an Apple developer account, and I’m getting it ready for release."}{" "}
            Scoring, match history and stats are free. Pro is an optional
            one-time purchase.
          </p>
        </Chapter>

        <section className="story-chapter">
          <div className="story-chapter__text">
            <h2 className="display text-3xl sm:text-4xl">
              Why there&rsquo;s a Pro
            </h2>
            <p>
              The app mostly runs on your phone. I added Pro anyway, because
              it&rsquo;s taken up a big part of my time.
            </p>
            <p>
              Pro gets you 5 and 6 player games, the live game on
              everyone&rsquo;s phone with a room code, and the scores on your
              Lock Screen while you play. You pay once. There&rsquo;s no
              subscription.
            </p>
            <p>
              I don&rsquo;t expect it to make much money, and I&rsquo;m fine
              with that. It&rsquo;s a passion project, and a way to show how
              much I like programming. Seeing people enjoy the game is the best
              part. If you buy Pro, thank you. It helps me keep working on it.
            </p>
          </div>
        </section>

        <section className="story-chapter">
          <div className="story-chapter__text">
            <h2 className="display text-3xl sm:text-4xl">Thank you</h2>
            <p>
              <span className="text-[var(--text)]">{INTRODUCED_BY}</span>, for
              showing me Ascensore (Elevator) in the first place.
            </p>
            <p>
              <span className="text-[var(--text)]">{PLAYED_ALONE}</span>, for
              using the scoreboard on your own, even when I wasn&rsquo;t there.
            </p>
            <p>And everyone else who sat at the table with it:</p>
            <p className="story-names">{PLAYERS.join(", ")}.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-6">
              {IN_STORE && (
                <Link href="/#download" className="btn btn--primary">
                  Get the app
                </Link>
              )}
              <Link
                href="/rules"
                className={IN_STORE ? "nav-link" : "btn btn--primary"}
              >
                How to play
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--line-soft)] px-5 py-8 text-sm text-[var(--text-3)] sm:px-8">
        <div className="mx-auto w-full max-w-5xl">
          <p>
            © {new Date().getFullYear()} Elevator Scoreboard · Made by{" "}
            <a href="https://lucapulv.com" className="nav-link !text-sm">
              Luca Pulvirenti
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
