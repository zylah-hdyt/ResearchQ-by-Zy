# Final VO Script: Claude Opus 5.6 vs Sonnet 5.6

NotYourLecture · YouTube video, about 7 minutes · English voice-over for an international audience.
Source: the user's final Indonesian script (Revisi Opening). Narrator "I", viewer "you". An Indonesian dub comes later.
Estimated length: 1,037 words, about 6:55 at 150 words per minute (7:25 at a relaxed 140). Counted from words, not from a recording; recalculated after the VO exists.

## 1. Hook
If you use Claude a lot, you probably know that Anthropic offers several models with different strengths.
Recently they released two at once: Claude Opus 5.6 and Sonnet 5.6.
At a glance, both promise a step up. But there is an interesting difference.
Opus is aimed at more complex work, while Sonnet is the lighter, more efficient choice for everyday tasks.
So is Opus always better just because it costs twice as much? And is Sonnet already enough for most of what we do?
In this video, I'll compare the two: the benchmarks, what Anthropic showed them doing, and a few things to think about before you choose.

## 2. Who are they?
Here's the short version. Opus 5.6 is the top-tier model for more complex work. Sonnet 5.6 is built for daily work that needs a balance of capability, speed and cost.
Through the API, Opus 5.6 costs $4 per million input tokens and $20 per million output tokens. Sonnet 5.6 is half of that: $2 for input and $10 for output. These are API prices, not the price of a Claude subscription.
Both support a context window of up to one million tokens and a maximum output of 128 thousand tokens.
If you use Claude for free, Sonnet 5.6 is the default model on the Free plan. Opus 5.6 is available on paid plans.

## 3. The numbers
Now the benchmarks. One note first: these numbers come from tables published by Anthropic, and some of the tests were run by Anthropic itself. So treat them as one indicator, not the full picture for every kind of work.
First, coding. On FrontierCode 2.0, Opus 5.6 scores 57.6 percent, Sonnet 5.6 scores 52.1 percent, and GPT-6.3 Astra scores 44.1 percent. Opus was tested at the highest effort level.
Second, the AA Intelligence Index. Opus 5.6 scores 65 and Sonnet 5.6 scores 59. For comparison, Fable 5.2 scores 62.
Third, AutomationBench. Opus 5.6 scores 63 percent, up from 27 percent for Opus 5.5. Sonnet 5.6 scores 50 percent. But on this benchmark, Gemini 4 Neon comes out ahead with 71 percent. So Opus leads on several tests, but that doesn't mean it wins all of them.

## 4. What can Opus 5.6 do?
So what can Opus 5.6 actually do? Anthropic showed several demos in its official announcement. These are Anthropic's demonstrations, not my own tests.
First, building a Linux computer that runs inside a single browser tab, with a ten-minute limit. Opus 5.6 succeeded in three out of five attempts, while Opus 5.5 failed.
Second, designing a circuit board that works as an electric motor. Opus 5.6 passed every check in three out of five attempts. Opus 5.5 did not pass. Note that this design was tested in simulation, not built as a physical device.
Third, solving a jigsaw puzzle using computer use. That means Claude controls the mouse and keyboard to pick and place the puzzle pieces. Opus 5.6 succeeded in five out of five attempts, taking about 13 to 17 minutes. Opus 5.5 failed all five.
Fourth, making an animation of the Golden Gate Bridge from dawn to night in Blender, by operating the mouse and keyboard.
Anthropic also showed Opus producing visuals, images and video. In several demos, the visuals were made through code and rendering. So don't assume all of those demos are one kind of image-generation feature that works the same way.

## 5. What can Sonnet 5.6 do?
Now Sonnet 5.6. Its abilities may not be as dramatic as the Opus demos, but they're close to the work many people do every day.
According to Anthropic's testing, in a 540-page document audit, Sonnet 5.6 found 94 percent of the errors that were deliberately planted. Sonnet 5.5 found 65 percent.
In another test, Sonnet 5.6 completed 1,048 slide changes based on hand-drawn marks and annotations, with every change judged correct. Sonnet 5.5 made 44 mistakes.
When matching an app to a given design, Sonnet 5.6 also fixed 34 percent more bugs than Sonnet 5.5.
The point is that the improvement isn't only about coding. Sonnet is also aimed at professional work that needs care with documents, presentations and apps.

## 6. New feature: Claude 3D Builds
There's one interesting new feature: Claude 3D Builds, released in beta.
You can describe the object you want to make, or give it a photo, a sketch or a CAD file. Claude then helps build a 3D model that you can refine, test and prepare for making.
It's more than just generating a three-dimensional shape. You can refine the design, test or simulate the model, and then prepare the result for manufacturing, including 3D printing.

## 7. The side that isn't advertised: safeguards
Now the part you should pay attention to. Opus 5.6 has extra safeguards for several high-risk areas, including cybersecurity, biology, cryptography, and some research related to training AI models.
For certain requests in those areas, the system can redirect the work to an older model. The goal is to reduce the risk of the model's abilities being misused.
But there's a trade-off. Anthropic also acknowledges that conservative safeguards can block some work that is actually legitimate. In the system card, they discuss the risk of false positives, and say the safeguards may block some benign use, including some cryptography research.
So if your work involves security research, cryptography, or other sensitive technical fields, these safeguards may affect your workflow. That doesn't mean every request in those fields is automatically refused, but you should understand the limits.

## 8. So, which one should you choose?
So, which one? This is my recommendation, based on the character and price of the two models.
Start with Sonnet 5.6 if your needs are daily work: writing, summarizing documents, processing information, making presentations, or routine coding. It costs half as much as Opus, and it responds faster.
Move up to Opus 5.6 if you face more complex work: long coding sessions, deep analysis, technical design, or tasks that need stronger reasoning and care.
And if your work touches cybersecurity, biology or cryptography, also consider that the safeguards might limit what you can do.

## 9. Closing
One last piece of information: Anthropic is raising usage limits by up to double for eligible paid subscribers, during a promotion that runs until January 3.
If this video helped, don't forget to subscribe to NotYourLecture. Here we learn AI, research and statistics in plain language. See you in the next video.

## Notes for the user
- Changes versus the Indonesian final: wording only, plus one fix in section 7. The Indonesian says the system card discusses "the model's tendency to be overly cautious". I checked the system card: it does discuss false positives from the safeguards and says they may block some benign use (including cryptography research). Its measured over-refusal rate on ordinary requests is very low, about the same as Opus 5.5. So the English line says "false positives" and "may block some benign use". If you want the Indonesian dub to match, change that sentence there too.
- Numbers and names, copied from your script and checked against `research.md` (Anthropic's own table): prices, 1M context and 128K output, FrontierCode 57.6 / 52.1 / 44.1, AA 65 / 59 / 62, AutomationBench 63 / 27 / 50 / 71, demo results (3 of 5, 3 of 5, 5 of 5), Sonnet 94% vs 65%, 1,048 edits vs 44 mistakes, 34% more bugs, limit raise until January 3.
- Still to confirm on the official pages before recording: "Opus on paid plans" and "Sonnet is the Free default" (changelog), which plans get the limit raise, and "responds faster" for Sonnet (the docs list latency as Fast vs Moderate).
