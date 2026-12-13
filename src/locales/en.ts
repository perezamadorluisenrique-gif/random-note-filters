// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Generated from obsidian-dev/tools/i18n/catalogs/<plugin>.txt by catalogs.mjs.
const en = {
  // Commands
  'command.open': 'Open a random note',
  'command.inFolder': 'Open a random note in the current folder',
  'command.withCurrentTag': 'Open a random note sharing a tag with this one',
  'command.fromSearch': 'Open a random note from the search results',
  'command.orphan': 'Open a random note that nothing links to',
  'command.byTag': 'Open a random note with a tag...',
  'command.byFolder': 'Open a random note in a folder...',
  'command.byProperty': 'Open a random note with a property value...',
  'command.again': 'Open another random note with the same filter',
  'command.insertLink': 'Insert a link to a random note',
  'command.insertLinkSearch': 'Insert a link to a random note from the search results',

  // Where a draw looks (completes “No other note to pick …”)
  'where.vault': 'in the vault',
  'where.root': 'in the vault root',
  'where.folder': 'in the folder {name}',
  'where.tag': 'in the tag {name}',
  'where.orphans': 'in notes nothing links to',
  'where.search': 'in the search results',
  'where.property': 'in {key}: {value}',

  // Notices
  'notice.openNoteFirst': 'Open a note first: its folder is where the draw looks.',
  'notice.noTagsOnNote': 'This note has no tags to draw from.',
  'notice.nothingToRepeat': 'Nothing to repeat yet. Open a random note first.',
  'notice.openSearch': 'Open the Search pane and run a search first. The core Search plugin must be on.',
  'notice.noSearchResults': 'The search has no note results. Run a search first.',
  'notice.noneToPick': 'No other note to pick {where}.',
  'notice.noneToLink': 'No other note to link {where}.',
  'notice.poolSize': '{name} (1 of {count} {where})',
  'notice.noTagsInVault': 'No tags in this vault.',
  'notice.noProperties': 'No note has properties with values to draw from.',
  'notice.cleared': 'Cleared the list of recent picks.',

  // Pickers
  'modal.tag': 'Draw from a tag',
  'modal.folder': 'Draw from a folder',
  'modal.property': 'Draw from a property value',

  // Settings
  'settings.openIn.name': 'Open the note in',
  'settings.openIn.desc': 'Where the drawn note opens.',
  'settings.openIn.current': 'The current tab',
  'settings.openIn.tab': 'A new tab',
  'settings.openIn.split': 'A split',
  'settings.avoidRepeats.name': 'Avoid repeats',
  'settings.avoidRepeats.desc': 'A draw skips the last notes it picked, so you see everything before anything comes back. Zero allows repeats.',
  'settings.excludeFolders.name': 'Excluded folders',
  'settings.excludeFolders.desc': 'Notes in these folders are never drawn. Separate folders with commas, for example templates, archive.',
  'settings.excludeFolders.placeholder': 'templates, archive',
  'settings.excludeTags.name': 'Excluded tags',
  'settings.excludeTags.desc': 'Notes with these tags, or tags nested under them, are never drawn. For example private, template.',
  'settings.excludeTags.placeholder': 'private, template',
  'settings.showPoolSize.name': 'Show how many notes were in the draw',
  'settings.showPoolSize.desc': 'A short notice after each draw.',
  'settings.ribbon.name': 'Ribbon button',
  'settings.ribbon.desc': 'Adds a dice button to the left ribbon that opens a random note from the whole vault.',
  'settings.forget.name': 'Forget the notes already picked',
  'settings.forget.desc': 'Lets any note come up again right away.',
  'settings.forget.button': 'Forget',
} as const;

export default en;
