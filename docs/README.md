# Loominate IF

An authoring system for interactive fiction, for writers who are happy in code. You write prose in passage files and objects and behavior in TypeScript, and the compiler type-checks them together, reporting mistakes against your own lines. Games run in the browser, as a static site, a single HTML file, or a portable `.loom` archive.

An optional [world model](guide/world.md), inspired by TADS 3 and adv3Lite, adds rooms, things, light, knowledge, NPCs, conversations, and time. A plain branching story doesn't need it, and pays nothing for it.

Loominate IF is young, at 0.x: expect changes between versions, each noted in its release.

## Quick start

With [Node.js](https://nodejs.org/) 22.18 or later:

```sh
npm create @loominate-if my-game
cd my-game
npm install
npm run dev
```

The new game's `start.weft` holds passages:

```weft
:: Start
You wake in a small, quiet room.
{if lamp.lit}The lamp throws a warm light over everything.{else}An unlit lamp sits on the table.{/if}

[[Light the lamp -> Lit]]{when !lamp.lit}
[[Look around -> Room]]

:: Lit
{on enter: lamp.lit = true}
You turn the little brass switch, and the room fills with light.
{continue -> Start}
```

and `story.ts` the objects they use:

```ts
import { object } from "@loominate-if/core";

export const lamp = object("lamp", { lit: false });
```

[Getting started](guide/getting-started.md) goes on from there, and [the tutorial](guide/tutorial.md) builds a whole story.

## The guide

- [Getting started](guide/getting-started.md): a new game, what's in it, testing, and building
- [Tutorial: The Last Watch](guide/tutorial.md): a whole story, step by step
- [Editing passage files](guide/editors.md): errors and completion in VS Code, Zed, and BBEdit
- [Walkthrough tests](guide/walkthroughs.md): play your game in tests
- [The inspector](guide/inspector.md) and [the story map](guide/story-map.md)
- [Playing a game in the browser](guide/playing.md): saves, undo, and what players get
- [Storylets](guide/storylets.md), [beats and cut scenes](guide/beats.md), and [effects](guide/effects.md)
- [Theming](guide/theming.md) and [rewording the library](guide/messages.md)
- [The world model](guide/world.md) and [actions](guide/actions.md)

## The design

[The design](DESIGN.md) says what Loominate IF is for and how it fits together, and [the decisions](decisions/README.md) record each choice made along the way. The code is on [GitHub](https://github.com/loominate-if/loominate-if), under the [MIT license](https://github.com/loominate-if/loominate-if/blob/main/LICENSE).
