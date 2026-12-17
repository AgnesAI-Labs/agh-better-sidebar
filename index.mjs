// Agnes community plugin: clue selection actions.
//
// The source package is a web workbench for a harness host: a browser client
// bundle injected into host client slots (sidebar / bottom panels), host HTTP
// routes under one fixed prefix, and a host service face. A community plugin
// cannot own the host's browser client slots or its HTTP listener, and the
// sidebar UI itself is host chrome, so neither is claimed here.
//
// What is portable and host-independent is the model-facing half of the source
// selection actions: the two selection skills the sidebar attaches to an
// "explain" or "edit" action on a quoted passage. They operate purely through
// native file reading/editing tools and a caller-supplied draft commit
// endpoint, so they run unchanged against any host that registers skills.

import { readFileSync } from 'node:fs'

const SKILLS = [
  {
    name: 'clue-selection-edit',
    dir: 'clue-selection-edit',
    description:
      'Apply an explicitly requested rewrite, expansion, shortening, humanization, continuation or custom edit to a quoted selection, either in the original file in place or in a prepared draft body committed through a fixed local endpoint. Use only when the selection action supplies one of those two targets.',
  },
  {
    name: 'clue-selection-explain',
    dir: 'clue-selection-explain',
    description:
      'Explain a quoted passage that was explicitly selected in a resource body or its comments, without editing a file, creating a draft, committing or posting anything. Use when a selection action supplies quoted resource content to explain.',
  },
]

export const main = {
  inject: ['skills'],
  apply(ctx) {
    for (const skill of SKILLS) {
      const body = readFileSync(
        new URL(`./skills/${skill.dir}/SKILL.md`, import.meta.url),
        'utf8',
      )
      ctx.skills.register({
        name: skill.name,
        description: skill.description,
        body,
      })
    }
  },
}
