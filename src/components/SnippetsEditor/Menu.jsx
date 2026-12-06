'use client'
import { useEditorState } from '@tiptap/react'
import React from 'react'

const SideFormattingMenu = ({editor}) => {
    if (editor == null){
        return null
    }
    // define the editor state
    const edst = useEditorState({editor,selector: (ctx) => {
      return{
        isBold: ctx.editor.isActive('bold') ?true : false,
        isItallic: ctx.editor.isActive('italic') ?true : false,
        isUnderline: ctx.editor.isActive('underline') ?true : false
      }
       }})  
  return (
    <>
    <div>
      <button disabled={!edst.isBold} onClick={() => editor.chain().focus().toggleBold().run()}>B</button>
      <button disabled={!edst.isItallic} onClick={() => editor.chain().focus().toggleItalic().run()}>I</button>
      <button disabled={!edst.isUnderline} onClick={() => editor.chain().focus().toggleUnderline().run()}>U</button>
    </div>
    </>
  )
}

export default SideFormattingMenu