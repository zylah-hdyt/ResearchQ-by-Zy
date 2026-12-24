# Claude usage limits (English, NotYourLecture)

Title: **Claude Usage Limits Explained: How to Make Yours Last**
Numbers in [brackets] point to the source list at the bottom. They are not read aloud.

## 1. Hook
A popular tool advertises savings of up to ninety percent. [6] An independent team tested it on real tasks, and at low effort, the typical task got more expensive. [7]

You may know the other side of this. You are in the middle of something, and Claude tells you that you have reached your limit. It feels like you barely used it.

So before you install anything, let's see how Claude limits actually work, what really saves usage, and which popular tools hold up.

## 2. How the limits work
Claude is not simply counting your messages. Think of it as a budget. A short question spends a little. A long chat with big files spends a lot. [1]

On paid plans there are two budgets. The first is a session that lasts five hours. It starts when you send your first message, and it resets in full five hours later. [1] One exception: verified Ultra accounts have no five hour limit. [1]

The second is a weekly limit. It resets on a fixed day and time that belongs to your account, no matter when you start using Claude. [1]

And here is the part many people miss. The chat on the web, the desktop app and Claude Code all draw from the same limit. [1] If Claude Code burns through your morning, your chat feels it too.

There is also a second kind of limit, and it is different. The length limit is how much one conversation can hold. Usage is about how much you use over time. Length is about how long one chat can get. [1]

What happens when you run out? You can wait for the reset, or move to a bigger plan, and the new limits apply right away. Paid plans can also turn on usage credits, so work continues and you pay for the extra. [1]

## 3. What drains it
Anthropic lists the things that change how fast you spend. [2]

Long messages and big attachments. A conversation that keeps growing. The model you pick. The effort level. Web search and Research. Connected apps and other tools. Creating files, running code and browsing. [1] [2]

You do not need to avoid these. Just use them on purpose. A heavy model for a hard problem makes sense. A heavy model to fix a typo does not.

Long chats deserve a special mention. When a conversation gets close to the size limit, Claude can summarize the earlier messages so you can keep going. That is convenient, but those very long chats use more of your limit. [1]

Here is a quick self check before your next big task. Is this chat already long, with topics I no longer need? Am I attaching a whole file when one page would do? And am I using the strongest setting out of habit? If any answer is yes, you have found an easy saving, and it costs you nothing to fix.

## 4. Habits for everyone
Habit one. Put related questions in one message. Five small messages make Claude go back over the chat five times. [2]

Habit two. Say exactly what you want the first time. The length, the format, the audience. [2]

Here is an example. The weak version says, write an email to my client. Then you ask for it to be shorter. Then friendlier. Then to mention the deadline.

The strong version says, write a friendly email to my client, under one hundred words, asking to move the deadline to Friday, with one clear question at the end. One message, and you are probably done.

Habit three. Start a new chat when the topic changes. Long conversations use more of your limit. [1]

Habit four. If you keep uploading the same documents, put them in a Project. Reused project content is cached, so it counts less. The cache does expire after a while without activity. [2] And keep the project instructions short, and remove files you no longer use. [1]

Habit five. For simple tasks, lower the effort level, and turn off tools you do not need. [1]

Habit six. Check your Usage page under Settings. It shows your current session, your weekly limit, and when each one resets. [2]

Habit seven. Do not repeat what Claude can look up. On paid plans, Claude can search your past chats and use memory, so you may not need to explain your project again from zero. [2]

Habit eight. Read your message once before you send it. One missing detail, like the file, the deadline or the format, usually means another round. [2]

Put together, it looks like this. You have a report to finish. Instead of chatting back and forth all morning, you put the files in a Project. You write one message that says what the report is for, who reads it, and what you need today. You ask your related questions together. And when you move on to something unrelated, you open a new chat. Nothing here is complicated. It is just less waste.

## 5. A custom instruction you can copy
Claude has a place for instructions that apply to every chat. Open Settings, then Your Claude, then Instructions. In the older layout it is under Account. [3]

This is the one I wrote for this video. It is my suggestion, not an official Anthropic text.

"Answer directly. Skip the introduction and the closing summary. Keep answers short unless I ask for detail. If my request is unclear, ask one question before you answer. When you edit my text, show only the part you changed."

You can change it to fit your work. If you write a lot, add the tone you like. If you code, add the language you use.

Keep it short, because these instructions apply to every conversation. [3] It makes replies shorter and can cut some back and forth. I have not measured how much limit it saves, so treat it as a comfort upgrade, not a magic trick.

## 6. If you use Claude Code
Claude Code reads files and runs commands, so it can spend much faster than a normal chat. Anthropic's own advice starts with context. [4]

Type slash usage to see where you stand. Type slash context to see what is filling the memory. [4]

Use slash clear when you switch to an unrelated task, so old files stop riding along with every message. Use slash compact to shrink a long session you still need. [4]

Pick the model for the job. Keep the strongest one for hard work, and use a lighter one for simple, well defined tasks. [4]

Keep your CLAUDE dot M D file short, under two hundred lines, and move special instructions into skills that load only when needed. [4]

For a big task, use plan mode first. Claude looks around and proposes an approach, and you approve it before it changes anything. A wrong direction is the most expensive kind of work. If it starts going wrong, press escape and stop it early. [4]

Turn off servers and connectors you are not using. [4] And be careful with agent teams. Anthropic says they can use about seven times more tokens than a normal session when teammates run in plan mode. [4]

And write specific requests. "Improve this project" makes Claude read everything. "Add input checks to the login function" does not. [4]

Here is a simple way to start a coding session. Check your usage. Clear the old context. Describe one task, with the file name and how you will know it works. When that task is done, clear again before the next one.

## Why a long session gets expensive
This surprises many people. In Claude Code, the whole conversation goes along with every request. When Claude uses a tool, that is another request. [4]

So a one line question at the end of an all day session still draws usage for the whole conversation. [4] The question is small. The history behind it is not.

Caching softens this, because repeated content counts for less. But the cache has a lifetime. Come back after a long break, and your first message processes the full context again. [4]

Some things also run while you are not typing. Scheduled tasks, subagents and agent teammates each send their own requests. [4] So if your usage jumped and you barely typed, look there.

One more detail. Compact is not free. Claude has to read the conversation to summarize it, so compacting a huge session is a large request on its own. If you do not need the history, clear it instead. [4]

And you do not have to guess. On a paid subscription, the usage screen in Claude Code shows your plan bars and a breakdown of what used them. [4]

## 7. Token saver tools, tested
Now the popular add-ons. One warning first. These are not made by Anthropic. They run on your computer, so read what they do before you install them.

In July 2026, a team at JetBrains ran paired tests: the same tasks, with and without each tool. [7] [8] [9] The tools have been updated since, so take these numbers as a snapshot.

First, Caveman. It makes Claude talk in very short sentences while code stays exact. [5] The project advertised sixty five percent fewer output tokens. In the test, with the skill forced on, it saved eight and a half percent, with no measurable drop in quality. [8]

Second, RTK. It shrinks the output of terminal commands before Claude reads it. It advertised sixty to ninety percent. [6] Note what that number covers. It is the output of commands, not your whole bill, and the project says so itself. [6] In the test, at low effort, the typical task cost seven point six percent more. At high effort there was no difference. [7] One reason: Claude Code reads and searches files with its own tools, which skip RTK completely. [7]

Third, Ponytail. It pushes Claude to write less code, and to reuse what already exists. [10] It advertised fifty four percent less code. The test found fifteen percent less code and about ten percent lower cost. The code saving showed up mainly when there was room to overbuild. [9]

Why is the gap so big? A headline number often measures one slice, in a setting that suits the tool. Your bill includes everything Claude reads and writes, again and again, across many steps. Cutting one slice does not cut the whole.

So of these three, Ponytail showed the clearest saving in cost. It is real, but much smaller than the advertising. And if you only use the chat app, you can skip these. Your habits matter more.

## 8. How to test a tool yourself
Do not take my word for it, or anyone's. Pick three tasks you do every week. Run them without the tool and write down the usage. Then run them again with it. Check two things: did it use less, and is the result still as good?

One try is not enough, because the same task can cost differently each time. The JetBrains team saw one early test show a big saving that disappeared once they ran more tasks. [8]

## 9. Recap
If you remember three things, make it these.

One: your limit is a budget, shared between chat and Claude Code. Long sessions spend it even on small questions.

Two: send clear, complete messages, and start fresh when the topic changes.

Three: test a tool on your own work before you trust its headline number.

Start with the habits, because they are free. Add tools later, only if you still need them.

This channel does not sell Claude accounts and is not affiliated with Anthropic. Limits and tools change, so check the official pages, linked in the description.

What drains your limit the fastest, and have you tried any of these tools? Tell me in the comments, and subscribe for the next one.

---

## Sources (checked 24 December 2026)
1. Claude Help Center, How do usage and length limits work: https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work
2. Claude Help Center, Usage limit best practices: https://support.claude.com/en/articles/9797557-usage-limit-best-practices
3. Claude Help Center, Use Claude's personalization features: https://support.claude.com/en/articles/10185728-use-claude-s-personalization-features
4. Claude Code Docs, Manage costs effectively: https://code.claude.com/docs/en/costs
5. Caveman repository (Apache-2.0): https://github.com/JuliusBrussee/caveman
6. RTK repository (Apache-2.0): https://github.com/rtk-ai/rtk
7. JetBrains AI Blog, rtk test, 20 July 2026: https://blog.jetbrains.com/ai/2026/07/rtk-claude-code-token-savings/
8. JetBrains AI Blog, Caveman test, July 2026: https://blog.jetbrains.com/ai/2026/07/speak-to-ai-agents-like-cavemen-tosave-tokens/
9. JetBrains AI Blog, Ponytail test, 28 July 2026: https://blog.jetbrains.com/ai/2026/07/ponytail-skill-claude-tested/
10. Ponytail repository (MIT): https://github.com/DietrichGebert/ponytail

## What the numbers mean (for your own check)
- The three tests used Claude Code with Claude Sonnet 5 on the SkillsBench tasks. They measured tokens and cost, not the percentage of a subscription limit.
- Caveman's -8.5% is output tokens with the skill forced on. RTK's +7.6% is cost per typical task at low effort (p=0.004). Ponytail's -15% code and -10.3% cost are paired medians; the -15% code result is weaker (p=0.088) than the cost result (p=0.004).
- Each repository's current advertised figures can differ from the July ones used in the tests. Caveman's README now shows other numbers.
- "Five small messages make Claude go back over the chat five times" is a plain-words explanation of the official advice to batch questions.
- "Claude Code can spend much faster than a normal chat" is our explanation, based on it reading files and running commands.
- The custom instruction is our own text.
- "Why is the gap so big" is our explanation; the narrow-slice point is supported by sources 7 and 8. The report and coding-session routines are our own illustrations. That profile instructions apply to all conversations is from source 3; that they therefore add to what Claude reads each time is our own inference.
- The email example and the three-task test method are our own illustrations.
