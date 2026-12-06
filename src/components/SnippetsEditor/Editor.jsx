'use client';
import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import React from 'react'
const exts = [StarterKit];
const RichTextEditor = ({ content }) => {
    // define the editor
    const editor = useEditor({
        extensions: exts,
        content: content,
        immediatelyRender: false

    }
    )


    return (
        <div>
            <EditorContent editor={editor} />
        </div>
    )
}

export default RichTextEditor