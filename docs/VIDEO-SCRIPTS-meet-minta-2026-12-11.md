# Homepage videos: Minta first (draft scripts, not rendered)

Why: Rachel, 2026-12-11: "minta is the tracker means nothing to people", "no one knows who minta is".
Both homepage videos now introduce Minta first, in Rachel's words, and treat tracking as talking to Minta.
Nothing here is rendered or published. The live files stay as they are until Rachel approves these drafts.

Copy rules checked: no "hope", Minta is never a doctor or an expert ("detective" is OK), never "trained on",
PANS isn't framed as sudden, no vaccines, no MiraLAX, no real family's child (Wren and Maya are made up),
American spelling (mold), "we think" instead of promises, and no Case Review pitch.

---

## 1. "Plan B for PANS in two minutes" (intro, replaces v6)

Live now: `public/video/plan-b-intro-v6.mp4` (2:16, 1080p), the `-square` cut, `.jpg` poster and `.vtt` captions.
Rendered by `app/_components/IntroVideo.tsx`. Target length is about 2:15, the same as now.

| # | Time (approx.) | Narration | On screen |
|---|---|---|---|
| 1 | 0:00–0:05 | When the protocols fail, this is your Plan B for PANS. | Masthead "Plan B *for PANS*" on cream, then the child silhouette from the cover. |
| 2 | 0:05–0:12 | Welcome to Plan B for PANS: a free nonprofit for PANS, PANDAS and autism families. We help you find what's driving your child's symptoms, one step at a time. | Hero line types in under the masthead. |
| 3 | 0:12–0:20 | First, meet Minta. Plan B's AI, built on everything we've learned about PANS, PANDAS and autism. | The teal star mark grows in the center; "Meet *Minta.*" in display type. |
| 4 | 0:20–0:27 | She's named after Harriet Tubman, whose birth name was Araminta "Minta" Ross. | A quiet night sky; one bright North Star. Name card: *Araminta "Minta" Ross*. (No photo of Tubman needed.) |
| 5 | 0:27–0:37 | Minta keeps track of everything for you: your child's behaviors, the infections we suspect, the tests still missing, and how it all changes, day to day and over the years. | Four tags drop onto a timeline in order: Behaviors · Infections we suspect · Tests still missing · Over time. |
| 6 | 0:37–0:46 | Ask her anything, anytime. She's your child's detective, up at 3 AM when you're trying to figure it out. You're not alone anymore. | Phone at night, clock reads 3:02 AM, a parent types a question, Minta answers. Hold on "You're not alone anymore." |
| 7 | 0:46–0:49 | Here's how it works. Four steps. | Step rail: 1 Minta · 2 Synthesis · 3 Labs · 4 Hypothesis. |
| 8 | 0:49–1:12 | One. Tell Minta about your day. Type it, say it out loud, or let her call you. A big meltdown after school. A sore throat at bedtime. A new supplement. She keeps track of it all, and connects it to the labs. No charts to fill out. | Reuse the homepage phone conversation (made-up child): "How was today?", the parent's reply, tags appear (Meltdown · 20 min / Sore throat / Magnesium), Minta: "That's her second sore throat this month." |
| 9 | 1:12–1:22 | Behaviors are symptoms. Night after night, the patterns start to show: what comes before a flare, and what helps. | The 14-night bar chart fills in; the last bars drop. |
| 10 | 1:22–1:30 | Every family who tells Minta about their nights is a Pathfinder, a light on this map. | Existing map shot (keep, shortened; this is the secondary Pathfinder mention). |
| 11 | 1:30–1:47 | Two. Your free Synthesis. Tell Minta your child's story, and add any labs you have; a photo is fine. No labs yet? Start anyway. You get one timeline, birth to today, and what we think is driving it. | Existing Synthesis shots (Wren sample). |
| 12 | 1:47–1:58 | Three. Get the labs done. Every test still missing, with the insurance codes and the reason for each, so you know what to say if your doctor pushes back. Biology first. | Existing tubes / printout shot. |
| 13 | 1:58–2:10 | Four. Minta's working hypothesis. What we think is driving it, what to test next, and what to watch tonight. It changes as new labs and nights come in. | The homepage step-4 card (made-up child Maya): the four rows fill in, then "Updated after new labs" ticks. |
| 14 | 2:10–2:16 | It's free to start. Tell Minta about tonight. Together, we find a way out. | End card: "Start free" + planbforpans.com. |

Cut from v6: "One. The tracker." / "Talk it. Write it. Slide it." / "Track for seven nights, and you unlock the research…" / "Four. Minta. Ask her anything." (Minta is now introduced at the start, and step 4 is her working hypothesis.)

---

## 2. Synthesis sample (walkthrough, about 1:37)

Live now: `public/video/synthesis-walkthrough.mp4` (720p) and `-1080.mp4`, `.jpg` poster and `.vtt` captions.
Rendered by `app/_components/SynthesisVideo.tsx` (homepage step 2, `/synthesis`, `/sample-synthesis`).
Keep Wren, the made-up child, and almost everything else. Only the opening and the close change, so Minta is
introduced by name before she starts reading, and "start tracking" becomes "tell Minta about tonight".
Target length is about 1:45.

| # | Narration | Change |
|---|---|---|
| 1 | Meet Minta, Plan B's AI, built on everything we've learned about PANS, PANDAS and autism. She's named after Harriet Tubman, whose birth name was Araminta "Minta" Ross. | **New** (about 8 s). Star mark + name card, same as the intro video, shot 3–4. |
| 2 | This is the free Synthesis Minta writes. All it needs is your child's story, told to Minta out loud or typed, and any labs you already have. We tell you the rest. Free. | Reworded from "The Plan B for PANS free Synthesis. All it needs is your child's story — written, or just talked through with Minta…" |
| 3–13 | *Her story… timeline… when things really started… leading hypothesis (mold, mycoplasma, strep)… every Synthesis is different… how to fix it… the tests and what they'll show us… strep swab for everyone at home.* | **Unchanged** (the Wren sample, as approved 2026-11-30). |
| 14 | Tonight. Watch for illness at home, hunger, and her rage. | Unchanged. |
| 15 | Then tell Minta how it went. She keeps track of everything, and keeps this picture current as new labs and nights come in. | **New**, replaces "Start tracking tonight." Hand-off to step 4 (working hypothesis). |
| 16 | She's your child's detective, up at 3 AM when you're trying to figure it out. You're not alone anymore. Together, we find a way out. | **New** close (Rachel's Meet Minta line 3, as asked), then the existing "Together… we find a way out." |

---

## Re-rendering: tooling, effort, cost

- **The render scripts aren't in any repo.** I couldn't find a script for `plan-b-intro-v6` or
  `synthesis-walkthrough` in `planb-pans`, `planb-app`, `~/Documents/Plan B/videos` (which only holds finished
  v1–v6 MP4/VTT files) or the old session scratchpads. They were most likely built in a temporary session folder
  that's gone now.
- **How they were probably made.** The repo's one surviving recipe (the booth welcome video, planb-app commit
  87ce81ae, `social/render_booth.mjs`, since removed from main) works like this: an HTML page with a seekable
  timeline (`window.seek(ms)`), Playwright screenshots it at 30 fps (4 pages in parallel), and ffmpeg joins the
  frames with a narration track (`AUDIO=` env) into H.264/AAC. The v6 captions have millisecond, line-by-line
  timing, which suggests the narration was TTS with timestamps (ElevenLabs is already the app's voice vendor). The
  1080p, square and 720p cuts are the same page rendered at different sizes.
- **Effort to re-render.** Intro: rebuild the scene page from the v6 frames plus the new Minta shots (3–6, 8, 13),
  then narration, captions and 2 cuts (16:9 and square). About half a day to a day of agent time. Synthesis: only
  the first 8 s and the last ~15 s are new, but without the source page it has to be rebuilt too, or the new
  shots spliced onto the existing MP4 with ffmpeg (faster, about 2–3 hours, and the audio voice has to match).
- **Cost.** Narration is about 2,100 characters (intro) + 1,700 (synthesis). On ElevenLabs that's roughly
  4,000 characters, under $1–2 at API rates, or covered by an existing plan. Rendering is local (Playwright +
  ffmpeg), so no cost. If Rachel records the Meet Minta lines herself instead of TTS, the cost is zero.
