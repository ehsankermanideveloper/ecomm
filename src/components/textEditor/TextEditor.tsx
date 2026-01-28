'use client'
import React, { useState } from 'react'
import dynamic from 'next/dynamic'
import 'react-quill/dist/quill.snow.css' // Load Quill's snow theme CSS for editor
import 'quill/dist/quill.core.css' // Load Quill core CSS for rendering output

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false })

interface TextEditorProps {
    initialValue?: string
    className?: string
    readonly?:boolean
}

const TextEditor: React.FC<TextEditorProps> = ({
    initialValue = '',
    className,
    readonly
    
}) => {
    const [editorContent, setEditorContent] = useState<string>(initialValue)

    const handleChange = (content: string) => {
        setEditorContent(content)
    }

    const modules = {
        toolbar: [
            [{ header: '1' }, { header: '2' }, { font: [] }],
            [{ size: [] }],
            ['bold', 'italic', 'underline', 'blockquote'],
            [
                { list: 'ordered' },
                { list: 'bullet' },
                { indent: '-1' },
                { indent: '+1' },
            ],
            ['link'],
        ],
    }

    if(readonly) return  <div className="editor-output ql-editor">
                <div dangerouslySetInnerHTML={{ __html: editorContent }}/>
            </div>

    return (
        <div className={className}>
            <ReactQuill
                value={editorContent}
                onChange={handleChange}
                theme="snow"
                modules={modules}
            />
           
        </div>
    )
}

export default TextEditor
