# chat-cards

Turns a `<textarea data-card>` into a pastel card with sections, justified text and answer buttons. If the script doesn't load, the text stays readable in the box.

```html
<textarea data-card="blue" rows="12" style="width:100%" readonly>
One sentence that sums it up
# Details
A paragraph.
- Build | passing
- A bullet
? Deploy now? | Yes | Wait
</textarea><script src="https://cdn.jsdelivr.net/gh/marcllb/chat-cards@8d6c12eb8bfc82795056525ca23e15e69008730e/card.js"></script>
```

Colours: `blue` (default), `grey`, `pink`, `red`, `purple`, `green`.

| Line | Becomes |
|---|---|
| first line | title |
| `# Heading` | white section |
| `- Label \| value` | row |
| `- text` | bullet |
| `@green Heading` | coloured group; neighbours share a grid |
| `? Question \| A \| B` | question with buttons and an "Other" box |
| anything else | paragraph |

The "Needs you" section is always last. Questions go there by themselves, `# Needs you` adds text to it, and without either it says "Nothing."

With one question, an answer calls `window.sendPrompt(question + ' ' + answer)` at once. With several, "Send all answers" passes them in one call, one line each. The card then shows the text with a Copy button, because it can't know whether it arrived. An app may ignore a second card while its message box is full. All content is shown as plain text. Escape `</textarea` if the text comes from someone else.

Pin a commit in the address, as above, so a later change never alters old cards.
