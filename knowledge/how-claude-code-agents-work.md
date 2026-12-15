# How Claude Code agents work

## Summary

An agent is a model that calls tools in a loop, reads each result, and stops when it answers without a tool call. Claude Code is the program around the model that supplies the tools and decides what goes into the context. The context starts with the system prompt and tool definitions, then CLAUDE.md and memory, then the conversation. Only the system prompt sits in the system prompt. CLAUDE.md arrives as a user message after it, and a skill body arrives as a user message at the moment someone invokes the skill. Before that, the model sees only the skill's name and description. All of these are requests the model weighs. Hooks and deny rules are the only parts Claude Code enforces every time. Prompt caching depends on the start of every request staying the same. That is why Claude Code puts stable content first and adds new instructions, skills included, at the end.

## Body

### 1. What is an agent

Anthropic's definitions:

- Anthropic groups all these designs under the name "agentic systems" (source 1).
- "Workflows are systems where LLMs and tools are orchestrated through predefined code paths." (source 1)
- "Agents, on the other hand, are systems where LLMs dynamically direct their own processes and tool usage" (source 1).
- Agents "are typically just LLMs using tools based on environmental feedback in a loop." (source 1)
- At each step the agent needs "ground truth" from the environment, such as tool results or code execution (source 1).
- Anthropic advises adding stopping conditions, "such as a maximum number of iterations" (source 1).
- The same post says agents "trade latency and cost for better task performance" and warns of "the potential for compounding errors" (source 1). The page notes that much of the tooling it describes has changed since December 2024 (source 1).

The loop in Claude Code:

- Claude Code describes the loop as three phases, gather context, take action and verify results, which blend together. You can interrupt at any point (source 2).
- "Claude Code is the layer around the model that provides the tools and manages the context the model sees." The docs call this layer the agentic harness (source 2).
- "Without tools, Claude can only respond with text." Each tool result feeds the next decision (source 2).
- Built-in tool groups: file operations (`Read`, `Edit`, `Write`), search (`Glob`, `Grep`), execution (`Bash`), web (`WebSearch`, `WebFetch`), discovery (`ToolSearch`), and orchestration (`Agent`, `Skill`, `AskUserQuestion`, task tools) (source 3).
- The step-by-step loop: Claude gets the prompt together with the system prompt, tool definitions and history. It replies with text, tool calls or both. Claude Code runs the tools and sends the results back. This repeats "until it produces a response with no tool calls" (source 3).
- A turn is one pass through the loop. Turns continue until Claude's output has no tool calls (source 3).
- The loop also ends on limits: `max_turns`, `max_budget_usd`, an execution error, or the user pressing `Esc` (sources 2, 3). With no limits, "the loop runs until Claude finishes on its own" (source 3).
- When a permission check or hook denies a tool call, Claude gets a rejection message as the tool result. It usually tries another approach (source 3).
- Read-only tools can run in parallel. Tools that change state (`Edit`, `Write`, `Bash`) run one after another (source 3).
- Permission modes (source 4):
  - Manual (`default`) asks before edits and shell commands.
  - `acceptEdits` allows edits and common filesystem commands.
  - `plan` explores and proposes before it changes anything.
  - `auto` lets a classifier approve or block actions.
  - `dontAsk` denies anything that would prompt.
  - `bypassPermissions` allows everything with a few exceptions and is meant "for isolated containers and VMs only".
- From v2.1.283, auto is the starting mode for interactive terminal and VS Code sessions (source 2).

### 2. What is in the context, and in what order

Order of the layers:

- The API builds every request in the order `tools`, `system`, `messages` (source 16).
- Claude Code orders each request so content that rarely changes comes first (source 17):
  1. System prompt: core instructions and tool definitions.
  2. Project context: CLAUDE.md, auto memory and unscoped rules.
  3. Conversation: your messages, Claude's replies and tool results.
- "CLAUDE.md content is delivered as a user message after the system prompt, not as part of the system prompt itself." (source 5)
- For text at system-prompt level, the docs point to the `--append-system-prompt` launch flag (source 5).
- CLAUDE.md files load from broad to specific: managed policy, user (`~/.claude/CLAUDE.md`), project, then `CLAUDE.local.md`. Claude Code concatenates them. None overrides another, and when two conflict "Claude may follow either one" (source 5).
- Claude Code also adds its own context as system reminders alongside your messages, such as CLAUDE.md, output style, file-change notices and commit attribution lines (source 2).

What loads before you type:

- CLAUDE.md, auto memory (the first 200 lines or 25KB of `MEMORY.md`), MCP tool names and skill descriptions (sources 2, 6).
- An example session on the context-window page lists 4,200 tokens of system prompt, 450 of skill descriptions and 1,800 of project CLAUDE.md. The page calls these numbers illustrative (source 6).
- MCP tool schemas are deferred by default. Only tool names and server instructions use context until Claude loads a tool through tool search (source 2).

What enters while Claude works:

- File reads, path-scoped rules for files Claude touches, hook output, skill bodies and subagent summaries (source 6).
- A subagent's tool calls stay out of the main context. "Only the summary and a small metadata trailer come back." (source 6)

Size:

- Fable models, Sonnet 5 and later, Haiku 5.5, and Opus 4.7 and later run with a 1M-token window by default. Opus 4.6 and Sonnet 4.6 reach 1M only through their `[1m]` variant and otherwise use 200K (source 7).
- On current 1M models the default auto-compact setting, `auto`, compacts near 400K tokens, at about 367K. `/autocompact 1M` raises that to about 967K (source 7).

When the context fills:

- Claude Code summarizes the conversation. "The summary keeps your requests and key code snippets, but detailed instructions from early in the conversation may be lost." (source 2)
- The system prompt still applies after compaction. Claude Code reloads project-root CLAUDE.md, auto memory and skill descriptions from disk. Invoked skill bodies come back within a token budget. Context that hooks added earlier gets summarized with the rest (source 6).
- If one huge output refills the context after every summary, Claude Code stops auto-compacting after a few attempts and shows an error (source 2).

Between sessions:

- "Each new session starts with a fresh context window, without the conversation history from previous sessions." CLAUDE.md and auto memory are the parts that carry over (source 2).

Subagents:

- "Each subagent starts with a fresh, isolated context window. It doesn't see your conversation history, the skills you've already invoked, or the files Claude has already read." (source 10)
- A subagent gets its own system prompt plus environment details, "not the Claude Code system prompt". It also gets the delegation message Claude writes, the CLAUDE.md hierarchy (the built-in Explore and Plan agents skip it), and any skills listed in its `skills` field, loaded in full at startup (source 10).
- A fork is the exception. It starts with a copy of the parent conversation, system prompt and tools (sources 2, 8).
- Anthropic's context engineering post says subagents may use "tens of thousands of tokens or more" and return "a condensed, distilled summary of its work (often 1,000-2,000 tokens)" (source 15).

### 3. How skills work

Format:

- A skill is a directory with a `SKILL.md` file. The file has YAML frontmatter followed by Markdown instructions (source 13).
- The open spec requires `name` (max 64 characters: lowercase letters, numbers and hyphens, matching the directory name) and `description` (max 1,024 characters, "what the skill does and when to use it") (source 13).
- Claude Code makes every field optional. It recommends `description` and falls back to the first line of the body if it is missing. It adds fields such as `disable-model-invocation`, `user-invocable`, `allowed-tools`, `context: fork` and `paths` (source 9).

Progressive disclosure:

- The spec defines three levels. Metadata, about 100 tokens, loads at startup for all skills. The body, under 5,000 tokens recommended, loads when the skill activates. Bundled files load only when needed (source 13).
- "In a regular session, skill descriptions are loaded into context so Claude knows what's available, but full skill content only loads when invoked." (source 9)
- Scripts run through bash, and "only their output enters context" (source 11).

How a skill gets invoked:

- By default both you and Claude can invoke a skill. You type `/skill-name`, or Claude loads it "automatically when relevant" (source 9). Claude invokes skills through the `Skill` tool (sources 3, 9).
- "Claude matches your task against skill descriptions to decide which are relevant. If descriptions are vague or overlap, Claude may load the wrong skill or miss one that would help." (source 8)
- `disable-model-invocation: true` keeps the description out of context, so only you can start the skill. `user-invocable: false` hides it from the `/` menu (source 9).

Where the body lands:

- "When you or Claude invoke a skill, the rendered `SKILL.md` content enters the conversation as a single message and stays there across later turns." (source 9)
- "Skills and commands inject their instructions as user messages at the point of invocation. Nothing earlier in the conversation changes." (source 17)
- "Claude Code does not re-read the skill file on later turns." (source 9)
- After compaction, Claude Code re-attaches the most recent invocation of each skill but keeps only its first 5,000 tokens. All re-attached skills share 25,000 tokens, and the oldest drop out first (source 9).

Where the description list lives:

- The API docs and the engineering blog say skill metadata goes into the system prompt (sources 11, 12, 14).
- The Claude Code docs say only that Claude Code "loads a listing of skill names and descriptions into context" (source 9). Whether that listing sits in the system prompt, the `Skill` tool definition or a message is not documented.
- The listing budget is 1% of the context window. With many skills, Claude Code drops descriptions, starting with the skills you use least. Each entry is capped at 1,536 characters (source 9).

Why a skill comes later than the system prompt, and what follows:

- The body arrives mid-conversation, after the system prompt, CLAUDE.md and everything already said (sources 9, 17).
- It competes for attention. "once Claude loads it, every token competes with conversation history and other context" (source 12). Context is "a finite resource with diminishing marginal returns", and recall drops as the token count grows ("context rot") (source 15).
- The model may not pick it. The troubleshooting steps for "Skill not triggering" are to add keywords users would say, rephrase the request, or call `/skill-name` directly (source 9).
- Its instructions are one-time text in the history. The docs advise writing "standing instructions rather than one-time steps", such as "Run the tests after every edit" instead of "Run the tests" (source 9).
- Compaction may trim it, so "put the most important instructions near the top of `SKILL.md`" (source 6).

Skills compared with the other mechanisms:

| Mechanism     | When it loads                                            | Who decides      | Enforced?                                                             |
| ------------- | -------------------------------------------------------- | ---------------- | --------------------------------------------------------------------- |
| System prompt | Every request, first in the request                      | Claude Code      | Text the model reads; no enforcement documented                       |
| CLAUDE.md     | Session start, as a user message after the system prompt | Always loaded    | No: "context, not enforced configuration" (source 5)                  |
| Skill         | Description at start, body when invoked                  | The model or you | No: "Claude interprets the instructions; outcome can vary" (source 8) |
| Subagent      | When spawned, with a fresh context                       | The model or you | Only its tool list is enforced                                        |
| Hook          | On a lifecycle event, outside the context                | Claude Code      | Yes, for `command` hooks                                              |

Sources for the table: 5, 8, 10, 17, 20, 21.

### 4. Prompt caching

- The API checks whether the prompt prefix, up to a cache breakpoint, was cached by a recent request. If so, it reuses it. If not, it processes the full prompt and caches the prefix (source 16).
- A cache hit needs "100 percent identical prompt segments". A change at one level (`tools`, then `system`, then `messages`) invalidates that level and everything after it (source 16).
- Claude Code re-sends the full context on every message because "The model doesn't remember anything between requests". New content goes at the end, so most of each request matches the one before (source 17).
- "There is no per-file or per-segment caching." A change in the system prompt "invalidates everything" (source 17).
- Cache breakers in Claude Code: switching models, changing effort on most models, toggling fast mode, connecting or removing an MCP server when tools load upfront, compaction, and upgrading Claude Code (source 17).
- Cache-safe actions: editing files, editing CLAUDE.md mid-session (the change waits for `/clear` or `/compact`), changing permission mode, invoking skills, rewinding, and spawning a subagent (source 17).
- Pricing as multiples of the base input price (source 16):
  - Cache write with the 5-minute TTL: 1.25x.
  - Cache write with the 1-hour TTL: 2x.
  - Cache read: 0.1x. Opus 5.5 and Sonnet 5.5 read at 0.05x, and Fable 5.1/5.2 and Mythos 5.1/5.2 at 0.025x.
- TTL: 5 minutes by default, and each use refreshes it at no cost. A 1-hour option costs more to write (source 16).
- In Claude Code, a subscription within plan usage gets the 1-hour TTL for the main conversation. API keys, cloud providers and subagents get 5 minutes by default (source 17).
- Prefixes below a minimum length are not cached, with no error. The minimum is 512 to 4,096 tokens depending on the model (source 16).
- A subagent builds its own cache because its prefix differs. A fork reads the parent's cache (source 17).

### 5. Evaluating skills and prompts

- "Building a successful LLM-based application starts with clearly defining your success criteria and then designing evaluations to measure performance against them." (source 18)
- Good criteria are specific, measurable, achievable and relevant. Most use cases need several criteria at once (source 18).
- Eval design: make evals task-specific and include edge cases, automate grading where possible, and prefer volume over quality (source 18).
- Skill best practices say "Create evaluations BEFORE writing extensive documentation." The loop (source 12):
  1. Run Claude without the skill and record its failures.
  2. Write three scenarios that test those failures.
  3. Measure the baseline.
  4. Write minimal instructions.
  5. Run again and compare.
- "There is not currently a built-in way to run these evaluations." (source 12)
- Test the skill on every model you plan to use. "What works perfectly for Opus might need more detail for Haiku." (source 12)
- The best practices also describe a "Claude A / Claude B" method. One Claude instance helps write the skill, and a fresh instance uses it on real tasks while you watch (source 12).
- Agentskills.io says to run each test case with the skill and without it, in a clean context each time, grade assertions with evidence, and compare pass rate against the extra time and tokens (source 19).
- Claude Code's `skill-creator` plugin automates this. Its features include should-trigger and should-not-trigger prompts that measure how often the description fires (source 9).

### 6. Hooks

- "Hooks are user-defined shell commands. Claude Code runs them at specific points in its lifecycle, which gives you deterministic control: certain actions always happen rather than relying on the LLM to choose to run them." (source 20)
- Events include `SessionStart`, `UserPromptSubmit`, `PreToolUse` (can block a call), `PostToolUse`, `Stop`, `SubagentStop` and `PreCompact` (sources 3, 20).
- A `PreToolUse` script that exits with code 2 blocks the tool call, and Claude gets the script's stderr as feedback (source 20).
- If several hooks decide on the same call, the strictest wins, in the order deny, defer, ask, allow (source 20).
- Hooks run outside the context window and cost no context unless they return output (sources 3, 8).
- Every instruction is either non-deterministic or deterministic (source 21):
  - Non-deterministic: "your prompt, `CLAUDE.md`, or a skill". The model decides, and "there's no _guarantee_".
  - Deterministic: "a hook, a deny rule, or a managed setting", which Claude Code "applies every time".
- "An instruction like 'never edit `.env`' in CLAUDE.md or a skill is a request, not a guarantee. A `PreToolUse` hook that blocks the edit is enforcement." (source 8)
- `prompt` and `agent` hooks ask another model, so they are not deterministic either. For real enforcement, use `command`, `http` or `mcp_tool` hooks (source 21).
- Keep the enforced set small: "If you ever find yourself at forty of them, most are probably preferences that Claude could have weighed on its own." (source 21)
- A `SessionStart` hook with the `compact` matcher can re-inject key context after every compaction (source 20).

### Quotable lines

- "They are typically just LLMs using tools based on environmental feedback in a loop." (source 1)
- "The context window is a public good." (source 12)
- "Building a skill for an agent is like putting together an onboarding guide for a new hire." (source 14)
- "An instruction like 'never edit `.env`' in CLAUDE.md or a skill is a request, not a guarantee." (source 8)
- "`CLAUDE.md` is for guidelines, and Claude is allowed to decide a guideline doesn't apply." (source 21)
- "Context, therefore, must be treated as a finite resource with diminishing marginal returns." (source 15)

## Open questions for planning

- The kitchen analogy puts CLAUDE.md on the wall next to the house rules. In fact, CLAUDE.md arrives as a user message after the system prompt (source 5). Keep that picture, or show CLAUDE.md as a note the manager hands over at the start of the shift?
- "Worktop wiped after each shift" fits new sessions. Compaction happens mid-shift and leaves a summary note, CLAUDE.md and the top of recent recipe cards (source 6). Does the talk show that second wipe?
- Where the skill list lives in Claude Code is not documented. The API docs say system prompt. Should the talk say "in the index the cook can see" and avoid naming a layer?
- Should the talk show that a recipe card stays on the worktop once picked and is never re-read (source 9)? This is the clearest difference from house rules.
- Model, context-size and pricing numbers change often. Should those slides carry the 2026-12-15 date?
- Should the talk use the docs' term "agentic harness" (source 2) for Claude Code as the kitchen itself?

## Sources

| #   | Link                                                                                          | Title                                                 | Day read   |
| --- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ---------- |
| 1   | <https://www.anthropic.com/engineering/building-effective-agents>                             | Building effective agents                             | 2026-12-15 |
| 2   | <https://code.claude.com/docs/en/how-claude-code-works>                                       | How Claude Code works                                 | 2026-12-15 |
| 3   | <https://code.claude.com/docs/en/agent-sdk/agent-loop>                                        | How the agent loop works                              | 2026-12-15 |
| 4   | <https://code.claude.com/docs/en/permission-modes>                                            | Permission modes                                      | 2026-12-15 |
| 5   | <https://code.claude.com/docs/en/memory>                                                      | How Claude remembers your project                     | 2026-12-15 |
| 6   | <https://code.claude.com/docs/en/context-window>                                              | Explore the context window                            | 2026-12-15 |
| 7   | <https://code.claude.com/docs/en/model-config>                                                | Model configuration                                   | 2026-12-15 |
| 8   | <https://code.claude.com/docs/en/features-overview>                                           | Extend Claude Code                                    | 2026-12-15 |
| 9   | <https://code.claude.com/docs/en/skills>                                                      | Skills (Claude Code)                                  | 2026-12-15 |
| 10  | <https://code.claude.com/docs/en/sub-agents>                                                  | Subagents                                             | 2026-12-15 |
| 11  | <https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview>                  | Agent Skills                                          | 2026-12-15 |
| 12  | <https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices>            | Skill authoring best practices                        | 2026-12-15 |
| 13  | <https://agentskills.io/specification>                                                        | Agent Skills specification                            | 2026-12-15 |
| 14  | <https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills> | Equipping agents for the real world with Agent Skills | 2026-12-15 |
| 15  | <https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents>           | Effective context engineering for AI agents           | 2026-12-15 |
| 16  | <https://platform.claude.com/docs/en/build-with-claude/prompt-caching>                        | Prompt caching                                        | 2026-12-15 |
| 17  | <https://code.claude.com/docs/en/prompt-caching>                                              | How Claude Code uses prompt caching                   | 2026-12-15 |
| 18  | <https://platform.claude.com/docs/en/test-and-evaluate/define-success>                        | Define success criteria and build evaluations         | 2026-12-15 |
| 19  | <https://agentskills.io/skill-creation/evaluating-skills>                                     | Evaluating skill output quality                       | 2026-12-15 |
| 20  | <https://code.claude.com/docs/en/hooks-guide>                                                 | Automate actions with hooks                           | 2026-12-15 |
| 21  | <https://code.claude.com/docs/en/best-practices>                                              | Best practices for Claude Code                        | 2026-12-15 |

Links under docs.claude.com redirect to platform.claude.com. The table lists the address that served each page.

## Talks that link here

- `talks/agentic-engineering-year/`
