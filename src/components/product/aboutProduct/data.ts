import { type AboutProduct } from './type'

export default {
    description:
        "<h1>Discover the riches of our editor ✨</h1><p>Read on to better understand the functionalities you can test with this demo.</p><h2>💡 Did you know that…</h2><ul><li>CKEditor is <strong>customizable</strong>. You can fine-tune the set of enabled plugins, available toolbar buttons, and the behavior of features.</li><li>The editor supports <strong>@mentions</strong>. Start typing <code>@An</code> to see available suggestions.</li><li>You can <strong>paste content</strong> from Word or Google Docs, retaining the original document structure and formatting.</li><li>Thanks to Import from Word <img src='https://ckeditor.com/assets/images/ckdemo/feature-rich/import_word.png' alt='Import from Word' srcset='https://ckeditor.com/assets/images/ckdemo/feature-rich/import_word.png 2x' sizes='100vw' width='20' height='20'>, you can <strong>convert</strong> a DOCX document into HTML and edit it in CKEditor 5.</li><li>You can <strong>export your document</strong> to PDF <img src='https://ckeditor.com/assets/images/ckdemo/feature-rich/export_pdf.png' alt='Export to PDF' srcset='https://ckeditor.com/assets/images/ckdemo/feature-rich/export_pdf.png 2x' sizes='100vw' width='20' height='20'> or Word <img src='https://ckeditor.com/assets/images/ckdemo/feature-rich/export_word.png' alt='Export to Word' srcset='https://ckeditor.com/assets/images/ckdemo/feature-rich/export_word.png 2x' sizes='100vw' width='20' height='20'> with a single click.</li><li>This demo showcases <a target='_blank' rel='noopener noreferrer' href='https://ckeditor.com/ckbox/'>CKBox</a> <img src='https://ckeditor.com/assets/images/ckdemo/feature-rich/browse-files.png' alt='Browse files' srcset='https://ckeditor.com/assets/images/ckdemo/feature-rich/browse-files.png 2x' sizes='100vw' width='20' height='20'> to <strong>manage images and other files</strong>. You can enable your own upload adapter instead.</li></ul><h2>🚀 Autoformatting in CKEditor 5</h2><p>Some features of CKEditor 5 might be hard to spot at first glance. Thanks to <strong>autoformatting</strong>, you can use handy shortcuts in the editor to format the text on the fly:</p><figure class='table' style='width:75%;'><table class='ck-table-resized'><colgroup><col style='width:23.03%;'><col style='width:20.77%;'><col style='width:56.2%;'></colgroup><tbody><tr><td style='background-color:hsl(0, 0%, 90%);' rowspan='7'><strong>Block formatting</strong></td><td>Bulleted list</td><td>Start a line with <code>*</code> or <code>-</code> followed by a space.</td></tr><tr><td>Numbered list</td><td>Start a line with <code>1.</code> or <code>1)</code> followed by a space.</td></tr><tr><td>To-do list</td><td>Start a line with <code>[ ]</code> or <code>[x]</code> followed by a space to insert an unchecked or checked list item.</td></tr><tr><td>Headings</td><td>Start a line with <code>#</code>, <code>##</code>, or <code>###</code> followed by a space to create a heading 1, heading 2, or heading 3.</td></tr><tr><td>Block quote</td><td>Start a line with <code>&gt;</code> followed by a space.</td></tr><tr><td>Code block</td><td>Start a line with <code>```</code>.</td></tr><tr><td>Horizontal line</td><td>Start a line with <code>---</code>.</td></tr><tr><td style='background-color:hsl(0, 0%, 90%);' rowspan='4'><strong>Inline formatting</strong></td><td><strong>Bold</strong></td><td>Type <code>**</code> or <code>__</code> around your text.</td></tr><tr><td><i>Italic</i></td><td>Type <code>*</code> or <code>_</code> around your text.</td></tr><tr><td><code>Code</code></td><td>Type <code>`</code> around your text.</td></tr><tr><td><s>Strikethrough</s></td><td>Type <code>~~</code> around your text.</td></tr></tbody></table></figure><p>&nbsp;</p>",
    specification: [
        {
            id: '3bd6711b-a5ef-4e59-99c2-e6b7a701a94a',
            fieldId: 'd7bcf74d-7163-4bbe-bb33-8ed27e0f5f63',
            optionId: '84b4a328-9620-4b48-8c28-e8b3bf9bfaa0',
            value: '512GB',
            type: 'select',
            field: {
                name: 'Memory Storage',
                fieldName: 'memory-storage',
                affectPrice: true,
            },
        },
        {
            id: 'd5215a18-3b22-4a8b-86b5-705473a44706',
            fieldId: '25b88a57-be0e-47e0-b248-b0a4fd2d122b',
            optionId: 'ca7106cb-89f3-4d9c-bf00-0fcb6d2e9013',
            value: '4GB',
            type: 'select',
            field: {
                name: 'RAM',
                fieldName: 'ram-storage',
                affectPrice: true,
            },
        },
        {
            id: 'bc461115-7190-480f-ba31-3f3c3962f83d',
            fieldId: 'ae9ff153-6812-49e2-9913-3b1926389b5a',
            optionId: '914bd9a2-7738-4acc-8b4c-6d9f9d397b10',
            value: '#000000',
            type: 'color',
            field: {
                name: 'Color',
                fieldName: 'color-options',
                affectPrice: true,
            },
        },
        {
            id: '597d9ccf-ddde-4ec4-87f0-16b471ea095d',
            fieldId: 'dcd04f93-5afe-4554-8859-f4c595efe7c8',
            optionId: '98201786-c9d9-415d-b47f-08701da0e8af',
            value: '6.7',
            type: 'select',
            field: {
                name: 'Size',
                fieldName: 'size-options',
                affectPrice: true,
            },
        },
        {
            id: '86558492-c220-46e0-83ed-37083fe2949f',
            fieldId: '5d946837-c071-448f-9ecf-5a082f0dddf7',
            optionId: '82964b4a-d5c7-49f5-b65b-fce8f68c0e84',
            value: 'ios',
            type: 'select',
            field: {
                name: 'Operating System',
                fieldName: 'os-options',
                affectPrice: false,
            },
        },
        {
            id: '764b665d-e72a-4159-b743-f15bf3458002',
            fieldId: '201e7841-2764-4e10-aaae-8788c7820c47',
            optionId: '7b9b3479-42a2-4e34-94cd-a3e43160581b',
            value: 'dual-sim',
            type: 'select',
            field: {
                name: 'SIM Count',
                fieldName: 'sim-count-options',
                affectPrice: false,
            },
        },
        {
            id: '61778b94-d606-4003-a80c-3a8dd2ebb1b9',
            fieldId: '075108c2-7b33-40c7-9cea-ece547442df9',
            optionId: 'a5b955f2-00a7-4706-b783-6d1f751a4f86',
            value: 'Active',
            type: 'select',
            field: {
                name: 'Status',
                fieldName: 'status-options',
                affectPrice: false,
            },
        },
    ],
} satisfies AboutProduct
