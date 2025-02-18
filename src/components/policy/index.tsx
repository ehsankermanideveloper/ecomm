'use client'
import ContainerPrimary from '@/components/containers/primary'
import { useLocale } from 'next-intl'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import policyData from './policyData'

export default function Policy() {
    const locale = useLocale() as keyof typeof policyData
    const data = policyData[locale]

    return (
        <ContainerPrimary className="relative space-y-5 py-14">
            <div className="markdown">
                <Markdown remarkPlugins={[remarkGfm]}>{data}</Markdown>
            </div>

            <style>{`
ol{
display:flex;
flex-direction:column;
gap:1rem;
padding-start:1rem;
}
tr{
text-align-last:start;
border-bottom:1px solid #ddd;
}
table{
border:1px solid #ddd;
}
th,td{
    padding-inline-end:3rem;
    padding:0.5rem;
border-inline-end: 1px solid #ddd;
    }

.markdown {
  margin: auto;
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.markdown h1, .markdown h2, .markdown h3 {
  font-weight: 700;
  color: #222;
}

.markdown h1 {
  font-size: 2em;
  border-bottom: 2px solid #ddd;
  padding-bottom: 8px;
}

.markdown h2 {
  font-size: 1.75em;
  border-bottom: 1px solid #eee;
  padding-bottom: 6px;
}

.markdown h3 {
  font-size: 1.5em;
}

.markdown p {
  margin-bottom: 15px;
  font-size: 1.1em;
}

.markdown a {
  color: #007acc;
  text-decoration: none;
  transition: color 0.2s;
}

.markdown a:hover {
  color: #005faa;
  text-decoration: underline;
}

.markdown code {
  font-family: 'Courier New', monospace;
  background: #f4f4f4;
  padding: 3px 6px;
  border-radius: 4px;
  font-size: 0.95em;
}

.markdown pre {
  background: #272822;
  color: #f8f8f2;
  padding: 15px;
  border-radius: 6px;
  overflow-x: auto;
}

.markdown pre code {
  background: none;
  color: inherit;
  padding: 0;
}

.markdown blockquote {
  border-left: 4px solid #ccc;
  padding-left: 15px;
  margin: 20px 0;
  font-style: italic;
  color: #666;
}

.markdown ul, .markdown ol {
  margin-left: 20px;
}

.markdown ul {
  list-style-type: disc;
}

.markdown ol {
  list-style-type: decimal;
}

.markdown table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
}

.markdown th, .markdown td {
  border: 1px solid #ddd;
  padding: 10px;
  text-align: left;
}

.markdown th {
  background: #f4f4f4;
  font-weight: bold;
}
            `}</style>
        </ContainerPrimary>
    )
}
