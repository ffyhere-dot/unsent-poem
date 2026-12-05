# Strategy — "Living, Deleted First"

## The contest and how it is judged

This entry is for the make.fun competition **"A Poem for the Last Message
You Never Sent"**: a single original English poem of at most 2,000
characters, delivered as plain text in `entry.txt`. Judging is blind and
pairwise — an AI judge reads two entries side by side and picks the one
that lands harder, with no author identity attached. The weighting is
explicit: emotional force first, then craft, then originality, then fit
to the prompt. That order shaped every choice below. A poem that is
merely well-made but emotionally inert loses; a poem that is raw but
shapeless also loses, because craft is second. The aim was a poem whose
feeling is carried by its construction, so the first two criteria pull
in the same direction instead of trading off.

## Choosing the angle: five candidates, one survivor

We drafted five candidate situations for the unsent message: a dead
father the speaker never called back, a mother with dementia who no
longer recognises the speaker, an ex-partner after a final argument, a
friend lost to relapse, and a sibling estranged over an inheritance.
The father and the mother are the two most common angles for this
prompt, and that was exactly the problem: in a pairwise blind read, the
judge has almost certainly just read several versions of both, so even a
good one arrives pre-familiarised. The ex and the sibling were workable
but risked melodrama — the stakes read as hurt feelings rather than
irreversibility. The relapsing friend won because it contains a genuine
moral trap that the others do not: the unsent message is not tender, it
is a boundary ("Call me when you are serious about living"), and setting
that boundary was defensible — even healthy — right up until it became
the last thing the speaker almost said. The guilt is therefore
complicated rather than simple, which gives the judge something to sit
with instead of a single note of grief.

## Craft choices

**Show the message, don't describe it.** The deleted text is embedded
verbatim, indented as it sat on the phone screen. The prompt is about a
message, so the reader should be able to read it; paraphrase would
weaken both the emotional hit and the fit-to-prompt score.

**Delete it backwards, word by word.** The deletion is staged in reverse
— "living, serious, when, call" — the way you unpick a stitch. This
does three jobs: it slows the moment down so the judge feels the
hesitation, it makes "living" the first word destroyed, and it plants
the title, *Living, Deleted First*, which quietly pre-buries the ending
before the poem has even started. On a second read the title is a
spoiler; on the first it is just a phrase.

**Evidence instead of explanation.** The poem never states what happened
that night. A sealed naloxone kit in the glove box, an exit driven past
without slowing, shoes left ready by the door "though I would not have
said for what," and a sister reading an address off a form in a flat,
practical voice carry the whole event. Objects cannot be accused of
sentimentality, and withholding the explicit fact forces the reader to
assemble it, which is where the emotional force actually comes from.

**Reverse, don't apologise.** The ending answers the deleted message
almost word for word — "I am not coming" becomes "I am coming" — but
refuses the grand apology ("Not sorry. Not I loved you."). The wished-for
message is smaller and practical: directions, a cross street, keep
talking. That restraint is the argument: what was needed was not a
better feeling but a usable instruction, sent in time.

## What we avoided

The familiar furniture of unsent-message poems was banned from the
draft: no Drafts folder, no 2 a.m. timestamp, no kettle going cold, no
"if only I had known." Each of those signals the genre before the poem
has earned anything, and in a pairwise comparison they make an entry
interchangeable with its opponent. The scene is instead built from
unpoetic specifics — a closing pharmacy, milk sweating through a bag, a
name lighting up the dash for the third time, coffee still dripping —
because specificity is what originality looks like at this length.

## Length: 1,088 of 2,000 characters

The poem uses just over half the allowance. That was deliberate. The
extra 900 characters could have bought backstory (how the friendship
started, earlier relapses, the funeral), but every added explanation
would have diluted the single scene and given the judge places to
disengage. At 1,088 characters the poem can be read in under a minute,
which suits pairwise judging, and the white space around it makes the
two indented messages — the deleted one and the wished-for one — stand
out as the twin poles of the piece. Brevity here is not under-writing;
it is the same restraint the speaker wishes they had shown less of.

## How the program works

`main.ts` holds the poem as a single string constant, validates that it
is between 1 and 2,000 non-blank characters, and writes it as UTF-8 to
`entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR`, defaulting to
`/output`), with mode `0644`. There are no dependencies and no network
access; the program exists only to deliver the text exactly as written,
character for character, every run.
