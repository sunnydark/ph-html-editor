import { useState, useRef } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { PhHtmlEditor } from '../src/PhHtmlEditor'
import type { PhHtmlEditorRef, TemplateField, TemplateCollection } from '../src/types'

const meta: Meta<typeof PhHtmlEditor> = {
  title: 'PhHtmlEditor',
  component: PhHtmlEditor,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof PhHtmlEditor>

export const Default: Story = {
  args: {
    placeholder: 'Start typing...',
    minHeight: 400,
  },
}

export const WithInitialContent: Story = {
  args: {
    value: `<h2>Welcome to PhHtmlEditor</h2>
<p>This is a <strong>rich text editor</strong> with support for:</p>
<ul>
<li>Bold, italic, <u>underline</u>, and <s>strikethrough</s></li>
<li>Font families and sizes</li>
<li>Text and background colors</li>
<li>Links and images</li>
<li>Tables with merge/split</li>
<li>Custom template fields like <span data-template-variable data-field-name="First_Name" class="ph-template-variable">{{First_Name}}</span></li>
</ul>
<blockquote><p>This is a blockquote</p></blockquote>
<hr>
<p>Try switching to <em>Source View</em> to see the raw HTML!</p>`,
    minHeight: 400,
  },
}

export const ReadOnly: Story = {
  args: {
    value: '<h3>Read-Only Mode</h3><p>This content cannot be edited.</p><p>The toolbar is hidden in read-only mode.</p>',
    readOnly: true,
    minHeight: 200,
  },
}

export const DarkTheme: Story = {
  args: {
    value: '<h3>Dark Theme</h3><p>The editor supports a dark theme via the <code>theme</code> prop.</p>',
    theme: 'dark',
    minHeight: 400,
    placeholder: 'Type in dark mode...',
  },
  decorators: [
    (Story) => (
      <div style={{ background: '#111827', padding: 20, borderRadius: 8 }}>
        <Story />
      </div>
    ),
  ],
}

const sampleFields: TemplateField[] = [
  { name: 'First_Name', label: 'First Name', category: 'Customer' },
  { name: 'Last_Name', label: 'Last Name', category: 'Customer' },
  { name: 'Email', label: 'Email Address', category: 'Customer' },
  { name: 'Phone', label: 'Phone Number', category: 'Customer' },
  { name: 'Company_Name', label: 'Company Name', category: 'Company' },
  { name: 'Company_Address', label: 'Company Address', category: 'Company' },
  { name: 'Order_Number', label: 'Order Number', category: 'Order' },
  { name: 'Order_Date', label: 'Order Date', category: 'Order' },
  { name: 'Total_Amount', label: 'Total Amount', category: 'Order' },
  { name: 'Current_Date', label: 'Current Date', category: 'System' },
  { name: 'Agent_Name', label: 'Agent Name', category: 'System' },
]

export const WithCustomFields: Story = {
  args: {
    fields: sampleFields,
    placeholder: 'Type {{ to insert a template field...',
    minHeight: 400,
  },
}

export const Controlled: Story = {
  render: () => {
    const [html, setHtml] = useState('<p>Edit me and watch the output below update.</p>')
    return (
      <div>
        <PhHtmlEditor value={html} onChange={setHtml} minHeight={300} />
        <div style={{ marginTop: 16, padding: 12, border: '1px solid #e5e7eb', borderRadius: 6, fontFamily: 'monospace', fontSize: 12, maxHeight: 200, overflow: 'auto', whiteSpace: 'pre-wrap' }}>
          {html}
        </div>
      </div>
    )
  },
}

export const WithRef: Story = {
  render: () => {
    const editorRef = useRef<PhHtmlEditorRef>(null)
    return (
      <div>
        <div style={{ marginBottom: 12, display: 'flex', gap: 8 }}>
          <button onClick={() => alert(editorRef.current?.getHTML())}>Get HTML</button>
          <button onClick={() => alert(editorRef.current?.getText())}>Get Text</button>
          <button onClick={() => editorRef.current?.setHTML('<p>Content set via ref!</p>')}>Set HTML</button>
          <button onClick={() => editorRef.current?.focus()}>Focus</button>
          <button onClick={() => editorRef.current?.clear()}>Clear</button>
        </div>
        <PhHtmlEditor ref={editorRef} placeholder="Use the buttons above..." minHeight={300} />
      </div>
    )
  },
}

export const SourceViewMode: Story = {
  args: {
    mode: 'source',
    value: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Example</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n  <p>This is source view mode.</p>\n</body>\n</html>',
    sourceLanguage: 'html',
    minHeight: 400,
  },
}

export const JsonMode: Story = {
  args: {
    mode: 'source',
    value: JSON.stringify({ name: 'PhHtmlEditor', version: '1.0.0', features: ['tables', 'images', 'fields'] }, null, 2),
    sourceLanguage: 'json',
    minHeight: 300,
  },
}

export const XmlMode: Story = {
  args: {
    mode: 'source',
    value: '<?xml version="1.0" encoding="UTF-8"?>\n<document>\n  <header>\n    <title>Sample Document</title>\n    <author>PhHtmlEditor</author>\n  </header>\n  <body>\n    <paragraph>Hello World</paragraph>\n  </body>\n</document>',
    sourceLanguage: 'xml',
    minHeight: 300,
  },
}

export const WithTable: Story = {
  args: {
    value: `<h3>Table Example</h3>
<p>Click inside the table to see the table context menu appear.</p>
<table>
  <tr><th>Name</th><th>Role</th><th>Status</th></tr>
  <tr><td>Alice</td><td>Developer</td><td>Active</td></tr>
  <tr><td>Bob</td><td>Designer</td><td>Active</td></tr>
  <tr><td>Charlie</td><td>PM</td><td>On Leave</td></tr>
</table>`,
    minHeight: 400,
  },
}

const sampleCollections: TemplateCollection[] = [
  {
    name: 'LineItems',
    label: 'Line Items',
    fields: [
      { name: 'LineItems.Description', label: 'Description', category: 'Line Items' },
      { name: 'LineItems.Quantity', label: 'Quantity', category: 'Line Items' },
      { name: 'LineItems.UnitPrice', label: 'Unit Price', category: 'Line Items' },
      { name: 'LineItems.Total', label: 'Total', category: 'Line Items' },
    ],
  },
  {
    name: 'Contacts',
    label: 'Contacts',
    fields: [
      { name: 'Contacts.Name', label: 'Name', category: 'Contacts' },
      { name: 'Contacts.Email', label: 'Email', category: 'Contacts' },
      { name: 'Contacts.Role', label: 'Role', category: 'Contacts' },
    ],
  },
]

export const WithCollections: Story = {
  args: {
    value: `<h3>Invoice Template</h3>
<p>Dear <span data-template-variable data-field-name="First_Name" class="ph-template-variable">{{First_Name}}</span>,</p>
<p>Here is your invoice:</p>
<table>
  <tr><th>Description</th><th>Qty</th><th>Price</th><th>Total</th></tr>
  <tr data-repeat-collection="LineItems"><td><span data-template-variable data-field-name="LineItems.Description" class="ph-template-variable">{{LineItems.Description}}</span></td><td><span data-template-variable data-field-name="LineItems.Quantity" class="ph-template-variable">{{LineItems.Quantity}}</span></td><td><span data-template-variable data-field-name="LineItems.UnitPrice" class="ph-template-variable">{{LineItems.UnitPrice}}</span></td><td><span data-template-variable data-field-name="LineItems.Total" class="ph-template-variable">{{LineItems.Total}}</span></td></tr>
</table>
<p>Total: <span data-template-variable data-field-name="Total_Amount" class="ph-template-variable">{{Total_Amount}}</span></p>`,
    fields: [
      ...sampleFields,
      { name: 'LineItems.Description', label: 'Description', category: 'Line Items' },
      { name: 'LineItems.Quantity', label: 'Quantity', category: 'Line Items' },
      { name: 'LineItems.UnitPrice', label: 'Unit Price', category: 'Line Items' },
      { name: 'LineItems.Total', label: 'Total', category: 'Line Items' },
    ],
    collections: sampleCollections,
    minHeight: 400,
    placeholder: 'Build your template...',
  },
}
