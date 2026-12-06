'use client'
// will depricate [depricate]
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Emoji from '@tiptap/extension-emoji'
import React from 'react'
/*
The snippet card should show 
on side (right hand side) a simple formattting option (use any html editor that is opensource, with emojis addition as well)
on top a title big font size, and right hand side is a placeholder logo for now i will add image capabilities later
below a save or discard option (right hand side and from left to center i need a tags span)
the json workflow switch where to put it? left and side slide option?
*/

function SnippetToolbar({ editor }) {
  if (!editor) return null

  const tools = [
    {
      label: 'B',
      action: () => editor.chain().focus().toggleBold().run(),
      active: 'bold',
    },
    {
      label: 'I',
      action: () => editor.chain().focus().toggleItalic().run(),
      active: 'italic',
    },
    {
      label: 'S',
      action: () => editor.chain().focus().toggleStrike().run(),
      active: 'strike',
    },
    {
      label: 'H1',
      action: () => editor.chain().focus()
        .toggleHeading({ level: 1 }).run(),
      active: 'heading',
    },
    {
      label: 'H2',
      action: () => editor.chain().focus()
        .toggleHeading({ level: 2 }).run(),
      active: 'heading',
    },
    {
      label: '•',
      action: () => editor.chain().focus().toggleBulletList().run(),
      active: 'bulletList',
    },
    {
      label: '1.',
      action: () => editor.chain().focus().toggleOrderedList().run(),
      active: 'orderedList',
    },
    {
      label: '❝',
      action: () => editor.chain().focus().toggleBlockquote().run(),
      active: 'blockquote',
    },
  ]

  return (
    <div className="snippet-toolbar">
      {tools.map((tool) => (
        <button
          key={tool.label}
          type="button"
          onClick={tool.action}
          className={
            editor.isActive(tool.active)
              ? 'active'
              : ''
          }
          title={tool.label}
        >
          {tool.label}
        </button>
      ))}

      <button
        type="button"
        onClick={() => editor.chain().focus().undo().run()}
      >
        ↶
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().redo().run()}
      >
        ↷
      </button>
    </div>
  )
};

const SnippetPopupCard = () => {
    const editor = useEditor({
        extensions: [
            StarterKit,
            Emoji,
        ],

        content: `
      <h2>My first snippet</h2>
      <p>Start writing something useful...</p>
    `,

        immediatelyRender: false,
    })
    if (!editor) return null
    return (
        <div><EditorContent editor={editor} />

        <SnippetToolbar editor={editor}/>
        </div>
    )
}

export default SnippetPopupCard