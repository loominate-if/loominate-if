/* global Prism -- docsify loads Prism on the page before this script. */
// Prism highlighting for passage files (`weft` code blocks) on the
// documentation site (#445), after the Tree-sitter grammar's highlights:
// headers and their tags, comments, links, and inline directives and code,
// which is TypeScript. Load it after Prism's TypeScript. A token here
// can't share a name with one of TypeScript's, which `rest` merges over it.
(function (Prism) {
  // The grammar's DIRECTIVES, in its order; they're matched longest first, below.
  // scripts/docs.test.ts checks they match packages/tree-sitter-weft/grammar.js.
  var directives = [
    "if",
    "else if",
    "else",
    "on first visit",
    "on enter",
    "on leave",
    "log only",
    "page only",
    "in",
    "continue",
    "effect",
    "when",
    "line",
    "beat",
    "wait",
    "page",
    "act",
    "menu",
    "notices",
    "storylets",
    "storylet",
    "music",
    "music stop",
    "ambience",
    "ambience stop",
    "sound",
    "chapter",
    "emit",
    "exits",
    "topics",
    "ask",
    "tell",
    "ask or tell",
    "show",
    "give",
    "show or give",
    "yes",
    "no",
    "hello",
    "bye",
    "reacts ask",
    "reacts tell",
    "reacts ask or tell",
    "reacts show",
    "reacts give",
    "reacts yes",
    "reacts no",
    "reveal",
  ];
  var names = directives
    .slice()
    .sort(function (a, b) {
      return b.length - a.length;
    })
    .join("|");

  var inlineInside = {
    // `{if …}`, `{on enter: …}`, `{/if}`: a directive's name, then code. Not
    // named `keyword`, which TypeScript's own, merged in as `rest`, replaces.
    directive: {
      pattern: new RegExp("(^\\{\\s*)(?:/if|(?:" + names + ")(?=\\s*[:,}]|\\s))"),
      lookbehind: true,
      alias: "keyword",
    },
    target: {
      pattern: /->\s*[^,}\r\n]+/,
      inside: {
        operator: /^->/,
        url: /\S[\s\S]*/,
      },
    },
    "inline-punctuation": {
      pattern: /^\{|\}$/,
      alias: "punctuation",
    },
    rest: Prism.languages.typescript,
  };

  Prism.languages.weft = {
    comment: [/\/\*[\s\S]*?\*\//, { pattern: /^[ \t]*\/\/.*/m }],
    header: {
      pattern: /^::.*/m,
      inside: {
        tags: {
          pattern: /\[[^\]\r\n]*\]\s*$/,
          inside: {
            punctuation: /[[\],]/,
            property: /[\w-]+(?=\s*:)|[\w-]+(?=\s*[,\]])/,
            string: { pattern: /(:\s*)[^,\]]+/, lookbehind: true },
          },
        },
        punctuation: /^::/,
        title: { pattern: /[^[\s][^[]*/, alias: "class-name" },
      },
    },
    link: {
      pattern: /\[\[[^\]\r\n]*\]\]/,
      inside: {
        punctuation: /^\[\[|\]\]$/,
        target: {
          pattern: /->\s*[^\]]+$/,
          inside: { operator: /^->/, url: /\S[\s\S]*/ },
        },
        inline: { pattern: /\{[^{}]*\}/, inside: inlineInside },
      },
    },
    // Braces nest one level deep here, which passages rarely pass.
    inline: {
      pattern: /\{(?:[^{}"'`]|"[^"\r\n]*"|'[^'\r\n]*'|`[^`]*`|\{[^{}]*\})*\}/,
      inside: inlineInside,
    },
    escape: { pattern: /\\[!-/:-@[-`{-~]/, alias: "entity" },
    bold: /\*\*[^\s*](?:[^*\r\n]*[^\s*])?\*\*/,
    italic: /\*[^\s*](?:[^*\r\n]*[^\s*])?\*/,
  };
})(Prism);
