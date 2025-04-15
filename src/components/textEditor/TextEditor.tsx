import React, { useState } from 'react'
import dynamic from 'next/dynamic'
import 'react-quill/dist/quill.snow.css' // Load Quill's snow theme CSS for editor
import 'quill/dist/quill.core.css' // Load Quill core CSS for rendering output

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false })

interface TextEditorProps {
    initialValue?: string
    className?: string
}

const TextEditor: React.FC<TextEditorProps> = ({
    initialValue = '',
    className,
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

    return (
        <div className={className}>
            <ReactQuill
                value={editorContent}
                onChange={handleChange}
                theme="snow"
                modules={modules}
            />
            <div className="editor-output ql-editor">
                <h3>Editor Output:</h3>
                {/* Render the output with the correct Quill styles */}
                <div dangerouslySetInnerHTML={{ __html: editorContent }} />
            </div>
        </div>
    )
}

export default TextEditor
