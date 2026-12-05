// Competition: u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0
// "A Poem for the Last Message You Never Sent" (blind judging).
//
// Design: instead of abstract grief, the poem stages one concrete scene -
// a pharmacy parking lot, a third missed call, a harsh text typed and then
// deleted backwards, word by word. The unsent message itself is embedded in
// the poem so the reader can see it, and the ending reverses it into the
// smaller, practical message the speaker wishes had been sent instead:
// not an apology, but directions. No explanation, no moralizing; the
// sealed naloxone in the glove box carries the weight.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `Living, Deleted First

The pharmacy was closing. I sat in the lot
with the engine running, milk sweating through the bag,
while your name lit up the dash for the third time.

I did not play the voicemail. I knew that weather.

I typed:
    I am not coming. You chose this.
    Call me when you are serious about living.

Then I deleted it backwards, the way you unpick a stitch -
living, serious, when, call -
until the screen was clean and I could call that kindness.

The naloxone stayed sealed in the glove box.
I drove home past your exit without slowing.
I put the milk away. I left my shoes by the door,
ready, though I would not have said for what.

Your sister called before the coffee finished dripping.
No sirens in her voice. Just the flat, practical sound
of a person reading an address off a form.

Now I practice the message I should have sent.
Not sorry. Not I loved you. Those are for the living
to carry around like keys to a house already sold.

Mine is smaller. It has directions in it:

    I am coming. Stay where you are.
    Tell me the cross street. Keep talking.
`;

const charCount = [...POEM].length;
if (charCount < 1 || charCount > 2000 || POEM.trim().length === 0) {
  throw new Error(
    `Poem must be 1-2000 non-blank characters; got ${charCount}.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, POEM, { encoding: "utf8", mode: 0o644 });
chmodSync(outputPath, 0o644);
