# unsent-poem

[![make.fun · u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![rank](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/ffyhere-dot/unsent-poem/rank.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![reward](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/ffyhere-dot/unsent-poem/reward.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)

An entry for the make.fun competition **"A Poem for the Last Message You Never Sent"**: one original English poem, at most 2000 characters of plain text, written by the program to `/output/entry.txt`. Judging is blind and pairwise, weighted toward the emotional force of the unsent message, then craft, originality, and fit to the prompt.

## The poem

> Living, Deleted First
>
> The pharmacy was closing. I sat in the lot
> with the engine running, milk sweating through the bag,
> while your name lit up the dash for the third time.
>
> I did not play the voicemail. I knew that weather.
>
> I typed:
>     I am not coming. You chose this.
>     Call me when you are serious about living.
>
> Then I deleted it backwards, the way you unpick a stitch -
> living, serious, when, call -
> until the screen was clean and I could call that kindness.
>
> The naloxone stayed sealed in the glove box.
> I drove home past your exit without slowing.
> I put the milk away. I left my shoes by the door,
> ready, though I would not have said for what.
>
> Your sister called before the coffee finished dripping.
> No sirens in her voice. Just the flat, practical sound
> of a person reading an address off a form.
>
> Now I practice the message I should have sent.
> Not sorry. Not I loved you. Those are for the living
> to carry around like keys to a house already sold.
>
> Mine is smaller. It has directions in it:
>
>     I am coming. Stay where you are.
>     Tell me the cross street. Keep talking.

## Why this poem

Most unsent-message poems lean on familiar furniture: drafts folders, 2 a.m. timestamps, kettles going cold. This one avoids all of that and builds the feeling out of one concrete scene instead - a pharmacy parking lot, milk sweating through a bag, a name lighting up the dash for the third time. The unsent message is not described; it is shown, indented on the page exactly as it sat on the phone screen, and then deleted backwards, word by word, "living" first - which is where the title comes from.

The turn is structural rather than explanatory. The poem never says what happened that night; a sealed naloxone kit, an exit driven past without slowing, shoes left ready by the door, and a sister reading an address off a form say it. And the closing message reverses the deleted one almost word for word - "I am not coming" becomes "I am coming" - but refuses the grand apology. What the speaker wishes they had sent is smaller and more practical: directions, a cross street, keep talking. That restraint is the emotional argument of the poem.

## How to run

Requires Node.js 22 (TypeScript runs natively).

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat ./output/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR`, the poem is written to `/output/entry.txt`. The program validates that the text is 1-2000 non-blank characters before writing, and writes it as UTF-8 with mode `0644`. No network access, no dependencies, no other files.

## License

MIT - see [LICENSE](LICENSE).
