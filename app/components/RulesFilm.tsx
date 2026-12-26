"use client";

import { DeckPicker, useDeck } from "@/app/components/Deck";
import { Film } from "@/app/components/Film";

// The rules, narrated, with the cards the visitor plays with. Both versions have the same
// timing, so switching deck halfway through carries on from the same moment.
export function RulesFilm() {
  const { deck } = useDeck();
  return (
    <div className="grid gap-5">
      <Film
        name={`rules-${deck}`}
        label={`How to play Elevator with ${deck === "italian" ? "Italian" : "poker"} cards`}
        length="5:15"
        button="low"
      />
      <DeckPicker className="justify-self-center" />
    </div>
  );
}
