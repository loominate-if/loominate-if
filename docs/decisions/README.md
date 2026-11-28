# Decisions

Each decision that settled an open question in [the design](../DESIGN.md) has a short record here: its context, what was decided, and its consequences. They're numbered in the order they were made, and the design links each where it applies.

| ADR | Decision | Status |
| --- | --- | --- |
| [0001](0001-repository-layout.md) | Repository and package layout | Accepted |
| [0002](0002-project-name-and-package-names.md) | Project name and package names | Accepted |
| [0003](0003-ui-rendering-approach.md) | UI rendering approach | Superseded by [ADR 0079](0079-preact-for-presentation.md) |
| [0004](0004-passage-syntax.md) | Passage syntax | Accepted |
| [0005](0005-passage-modules.md) | Passage modules | Accepted |
| [0006](0006-object-definitions.md) | Object definitions | Accepted |
| [0007](0007-line-ids.md) | Stable line IDs | Accepted |
| [0008](0008-random-streams.md) | Random streams | Accepted |
| [0009](0009-replay-files.md) | Action log and replay files | Accepted |
| [0010](0010-save-format.md) | Save format | Accepted |
| [0011](0011-persistent-store.md) | Persistent cross-playthrough store | Accepted |
| [0012](0012-rulebooks-hooks-registries.md) | Rulebooks, hooks, and registries | Accepted |
| [0013](0013-text-templates.md) | Tagged-template text | Accepted |
| [0014](0014-reroll-streams.md) | Streams that reroll on undo | Accepted |
| [0015](0015-compiler-extensions.md) | Compiler extensions | Accepted |
| [0016](0016-bundler-plugin.md) | Bundler plugin | Accepted |
| [0017](0017-layouts-and-widgets.md) | Layouts and widgets | Accepted |
| [0018](0018-theming.md) | Theming | Accepted |
| [0019](0019-sidebars-and-narrow-screens.md) | Sidebars and narrow screens | Accepted |
| [0020](0020-named-effects.md) | Named effects | Accepted |
| [0021](0021-beats.md) | Beats and cut scenes | Accepted |
| [0022](0022-player-shell-and-browser-saves.md) | The player shell and browser saves | Accepted |
| [0023](0023-game-config-and-cli-commands.md) | Game configuration, CLI commands, and the scaffold | Accepted |
| [0024](0024-dev-reload.md) | Reloading during development | Accepted |
| [0025](0025-build-targets.md) | The static-site and single-file build targets | Accepted |
| [0026](0026-walkthrough-tests.md) | Walkthrough tests | Accepted |
| [0027](0027-first-acceptance-games.md) | The first acceptance games | Accepted |
| [0028](0028-inspector-shell.md) | The inspector shell and state tree | Accepted |
| [0029](0029-publishing-to-npm.md) | Publishing to npm | Accepted |
| [0030](0030-recording-events.md) | Recording events from passages and story code | Accepted |
| [0031](0031-containment-and-scope.md) | Things, containment, scope, and light | Accepted |
| [0032](0032-minds-and-bodies.md) | Minds, bodies, actors, and the player | Accepted |
| [0033](0033-rooms-and-regions.md) | Rooms, regions, and tag roles that run on arrival | Accepted |
| [0034](0034-exits-and-directions.md) | Exits, directions, doors, and obstacles | Accepted |
| [0035](0035-knowledge-and-facts.md) | Knowledge and facts | Accepted |
| [0036](0036-visit-memory.md) | Visit memory per mind, and amnesia | Accepted |
| [0037](0037-perception.md) | Perception | Accepted |
| [0038](0038-message-parameters.md) | Message parameters for English | Accepted |
| [0039](0039-message-table.md) | The library message table | Accepted |
| [0040](0040-showing-runtime-errors.md) | Showing errors the story's code throws | Accepted |
| [0041](0041-follow-on-errors.md) | Showing the errors that matter | Accepted |
| [0042](0042-contents-listings.md) | Contents listings | Accepted |
| [0043](0043-vocabulary.md) | Vocabulary on things | Accepted |
| [0044](0044-action-pipeline.md) | The action pipeline | Accepted |
| [0045](0045-reason-tooltips.md) | Disabled links' reasons as tooltips | Accepted |
| [0046](0046-context-menus.md) | Things' menus and standard actions | Accepted |
| [0047](0047-multi-object-actions.md) | Multi-object actions | Accepted |
| [0048](0048-explaining-actions.md) | Explaining actions in the inspector | Accepted |
| [0049](0049-game-clock.md) | The game clock | Accepted |
| [0050](0050-fuses-and-daemons.md) | Fuses and daemons | Accepted |
| [0051](0051-time-jumps.md) | Interrupting time jumps, and breaking ties | Accepted |
| [0052](0052-summing-up-repeats.md) | Summing up repeated notices in a time jump | Accepted |
| [0053](0053-atmosphere.md) | Atmosphere, standouts, and joined sentences | Accepted |
| [0054](0054-waiting.md) | Wait and wait-until actions | Accepted |
| [0055](0055-inspecting-fuses-and-daemons.md) | Inspecting fuses and daemons, from the world model's own inspector module | Accepted |
| [0056](0056-continue-is-not-a-move.md) | A continue isn't a move | Accepted |
| [0057](0057-calendar.md) | The calendar | Accepted |
| [0058](0058-time-aware-content.md) | Parts of the day and opening hours | Accepted |
| [0059](0059-closing-time.md) | Closing time, and redirecting a move | Accepted |
| [0060](0060-scenes.md) | Scenes | Accepted |
| [0061](0061-game-time-in-cut-scenes.md) | Game time in cut scenes | Accepted |
| [0062](0062-journeys.md) | Journeys that can be stopped partway | Accepted |
| [0063](0063-compass.md) | The compass widget | Accepted |
| [0064](0064-unreachable-rooms.md) | Warning about rooms no exit leads to | Accepted |
| [0065](0065-load-order-and-conflicts.md) | Runtime load order, and conflicts found before the game runs | Accepted |
| [0066](0066-perceived-identity.md) | Perceived identity, disguises, and attitudes | Accepted |
| [0067](0067-relationships.md) | Relationships | Accepted |
| [0068](0068-stats.md) | Stats and resources | Accepted |
| [0069](0069-modifiers.md) | Modifiers | Accepted |
| [0070](0070-storylets.md) | Storylets | Accepted |
| [0071](0071-stacks.md) | Stackable quantities | Accepted |
| [0072](0072-asking-for-numbers.md) | Actions that ask for numbers | Accepted |
| [0073](0073-world-tree.md) | The inspector's World tree | Accepted |
| [0074](0074-checking-text-parameters.md) | Checking `t` templates' parameters at compile time | Accepted |
| [0075](0075-verb-phrases.md) | Verb phrases | Accepted |
| [0076](0076-save-migrations.md) | Save migrations | Accepted |
| [0077](0077-localization-scope.md) | Localization scope for version one | Accepted |
| [0078](0078-giving-and-showing.md) | Giving and showing, and menus in walkthroughs | Accepted |
| [0079](0079-preact-for-presentation.md) | Preact, with signals, for presentation | Accepted |
| [0080](0080-screen-reader-focus-and-links.md) | Screen readers: where focus goes, and links as links | Accepted |
| [0081](0081-npc-actions.md) | NPCs act through the shared pipeline | Accepted |
| [0082](0082-npc-turns.md) | NPC turns and simulation levels | Accepted |
| [0083](0083-catching-up.md) | Catching up an unseen NPC | Accepted |
| [0084](0084-agendas.md) | Agendas | Accepted |
| [0085](0085-schedules.md) | Scheduled NPCs | Accepted |
| [0086](0086-npc-view.md) | The inspector's NPC view | Accepted |
| [0087](0087-conversation-model.md) | The conversation model | Accepted |
| [0088](0088-topic-entries.md) | Topic entries and matching | Accepted |
| [0089](0089-topic-event-lists.md) | Topic event lists | Accepted |
| [0090](0090-topic-suggestions.md) | Topic suggestions, revealing, and informing | Accepted |
| [0091](0091-show-and-give-topics.md) | Show and give topics | Accepted |
| [0092](0092-topic-blocks.md) | Topic blocks in actor passages | Accepted |
| [0093](0093-conversation-nodes.md) | Conversation nodes | Accepted |
| [0094](0094-exit-control.md) | Exit control | Accepted |
| [0095](0095-conversation-mode.md) | Conversation mode | Accepted |
| [0096](0096-conversation-inspector.md) | The inspector's Conversation tab | Accepted |
| [0097](0097-reach-not-needed.md) | Things that needn't be in reach | Accepted |
| [0098](0098-companions.md) | Accompanying and waiting companions | Accepted |
| [0099](0099-following.md) | Following NPCs | Accepted |
| [0100](0100-orders.md) | Orders as actions | Accepted |
| [0101](0101-knowledge-sharing.md) | Knowledge sharing between the player and companions | Accepted |
| [0102](0102-switching-characters.md) | Switching the player character | Accepted |
| [0103](0103-story-log.md) | The story log and full transcript | Accepted |
| [0104](0104-connective-text.md) | Connective text for the story log | Accepted |
| [0105](0105-story-log-export.md) | Exporting the story log | Accepted |
| [0106](0106-system-events-on-the-page.md) | System events on the page | Accepted |
| [0107](0107-command-line.md) | The autocomplete command line | Accepted |
| [0108](0108-shareable-seeds.md) | Shareable seeds | Accepted |
| [0109](0109-coverage-reports.md) | Coverage reports | Accepted |
| [0110](0110-npc-to-npc-knowledge.md) | NPCs telling each other what they know | Accepted |
| [0111](0111-paced-npcs-and-routes.md) | Paced NPCs and routes | Accepted |
| [0112](0112-splitting-up.md) | Splitting up | Accepted |
| [0113](0113-group-topics.md) | Group topics and choosing whom to address | Accepted |
| [0114](0114-reactions-and-exchanges.md) | Reactions and scripted exchanges | Accepted |
| [0115](0115-hearing-and-asides.md) | Who hears what, and asides | Accepted |
| [0116](0116-start-screen-for-every-game.md) | A start screen for every game | Accepted |
| [0117](0117-audio.md) | Audio | Accepted |
| [0118](0118-language-server.md) | The language server | Accepted |
| [0119](0119-tree-sitter-grammar-and-zed.md) | The Tree-sitter grammar and the Zed extension | Accepted |
| [0120](0120-bbedit.md) | BBEdit support | Accepted |
| [0121](0121-sublime-text.md) | Sublime Text support | Withdrawn |
| [0122](0122-vscode.md) | The VS Code extension | Accepted |
| [0123](0123-story-map.md) | The story map | Accepted |
| [0124](0124-rooms-on-the-story-map.md) | Rooms on the story map | Accepted |
| [0125](0125-auto-map.md) | The auto-map | Accepted |
| [0126](0126-full-map.md) | The full map | Accepted |
| [0127](0127-hidden-exits.md) | Hidden exits | Accepted |
| [0128](0128-map-markers.md) | Markers on the auto-map | Accepted |
| [0129](0129-map-notes.md) | Players' notes on the map, and actions outside the story | Accepted |
| [0130](0130-wait-reports-out-of-the-log.md) | Wait reports out of the story log | Accepted |
| [0131](0131-asset-imports.md) | Importing images and other files in story.ts | Accepted |
| [0132](0132-loom-archives.md) | The .loom archive format | Accepted |
| [0133](0133-archive-service-worker.md) | Playing a game from its archive with a service worker | Accepted |
| [0134](0134-sandboxed-player.md) | The generic player: a sandboxed frame on an origin per game | Accepted |
