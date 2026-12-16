import { useEffect, useRef, useState } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import {
    Bold,
    Code2,
    Italic,
    Link2,
    List,
    ListOrdered,
    Quote,
    Redo2,
    Strikethrough,
    Underline,
    Undo2,
} from 'lucide-react';
import { sanitizeRichTextHref, parseRichTextContent, serializeRichTextDocument } from '../../lib/richText';
import { Button } from './button';
import { Input } from './input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';

function ToolbarButton({ label, active = false, pressed = false, disabled = false, onClick, children }) {
    return (
        <Button
            type="button"
            variant={active ? 'secondary' : 'ghost'}
            size="icon"
            className="h-9 w-9 shrink-0"
            title={label}
            aria-label={label}
            aria-pressed={pressed ? active : undefined}
            disabled={disabled}
            onMouseDown={(event) => event.preventDefault()}
            onClick={onClick}
        >
            {children}
        </Button>
    );
}

export default function RichTextEditor({
    id,
    value,
    onChange,
    ariaLabel,
    describedBy,
    invalid = false,
    required = false,
    placeholder = 'Write your content…',
}) {
    const initialContent = useRef(null);
    const lastSyncedValue = useRef(value);
    const [, setSelectionVersion] = useState(0);
    const [linkPanelOpen, setLinkPanelOpen] = useState(false);
    const [linkUrl, setLinkUrl] = useState('');
    const [linkError, setLinkError] = useState('');

    if (initialContent.current === null) {
        initialContent.current = parseRichTextContent(value);
    }

    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: { levels: [2, 3, 4] },
                link: false,
            }),
            Link.configure({
                openOnClick: false,
                autolink: false,
                defaultProtocol: 'https',
                isAllowedUri: (href) => Boolean(sanitizeRichTextHref(href)),
                HTMLAttributes: { rel: 'noopener noreferrer' },
            }),
            Placeholder.configure({ placeholder }),
        ],
        content: initialContent.current,
        editorProps: {
            attributes: {
                id,
                class: 'rich-text-prose',
                role: 'textbox',
                'aria-label': ariaLabel,
                'aria-multiline': 'true',
                'aria-required': required ? 'true' : 'false',
                'aria-invalid': invalid ? 'true' : 'false',
                ...(describedBy ? { 'aria-describedby': describedBy } : {}),
            },
        },
        onUpdate: ({ editor: currentEditor }) => {
            const nextValue = serializeRichTextDocument(currentEditor.getJSON());

            lastSyncedValue.current = nextValue;
            onChange(nextValue);
        },
        onSelectionUpdate: () => setSelectionVersion((version) => version + 1),
    });

    useEffect(() => {
        if (!editor || lastSyncedValue.current === value) {
            return;
        }

        const nextContent = parseRichTextContent(value);

        if (JSON.stringify(editor.getJSON()) !== JSON.stringify(nextContent)) {
            editor.commands.setContent(nextContent, { emitUpdate: false });
        }

        lastSyncedValue.current = value;
    }, [editor, value]);

    function chooseBlock(value) {
        if (!editor) {
            return;
        }

        const chain = editor.chain().focus();

        if (value === 'paragraph') {
            chain.setParagraph().run();
        } else {
            chain.setHeading({ level: Number(value.slice(1)) }).run();
        }
    }

    function openLinkPanel() {
        if (!editor) {
            return;
        }

        setLinkUrl(editor.getAttributes('link').href || '');
        setLinkError('');
        setLinkPanelOpen((open) => !open);
    }

    function applyLink() {
        if (!editor) {
            return;
        }

        const href = sanitizeRichTextHref(linkUrl);

        if (!href) {
            setLinkError('Enter an http(s), mailto, tel, or site-relative URL.');

            return;
        }

        if (editor.state.selection.empty && !editor.isActive('link')) {
            setLinkError('Select text in the editor before adding a link.');

            return;
        }

        editor.chain().focus().extendMarkRange('link').setLink({ href }).run();
        setLinkError('');
        setLinkPanelOpen(false);
    }

    const activeBlock = editor?.isActive('heading', { level: 2 })
        ? 'h2'
        : editor?.isActive('heading', { level: 3 })
            ? 'h3'
            : editor?.isActive('heading', { level: 4 })
                ? 'h4'
                : 'paragraph';

    return (
        <div className="rich-text-editor" data-invalid={invalid ? 'true' : undefined}>
            <div className="rich-text-toolbar" role="group" aria-label={`${ariaLabel} formatting`}>
                <Select value={activeBlock} onValueChange={chooseBlock} disabled={!editor}>
                    <SelectTrigger className="h-9 w-[142px]" aria-label="Text style">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="paragraph">Paragraph</SelectItem>
                        <SelectItem value="h2">Heading 2</SelectItem>
                        <SelectItem value="h3">Heading 3</SelectItem>
                        <SelectItem value="h4">Heading 4</SelectItem>
                    </SelectContent>
                </Select>

                <span className="rich-text-toolbar-divider" aria-hidden="true" />
                <ToolbarButton label="Bold" active={Boolean(editor?.isActive('bold'))} pressed onClick={() => editor?.chain().focus().toggleBold().run()}>
                    <Bold className="h-4 w-4" aria-hidden="true" />
                </ToolbarButton>
                <ToolbarButton label="Italic" active={Boolean(editor?.isActive('italic'))} pressed onClick={() => editor?.chain().focus().toggleItalic().run()}>
                    <Italic className="h-4 w-4" aria-hidden="true" />
                </ToolbarButton>
                <ToolbarButton label="Underline" active={Boolean(editor?.isActive('underline'))} pressed onClick={() => editor?.chain().focus().toggleUnderline().run()}>
                    <Underline className="h-4 w-4" aria-hidden="true" />
                </ToolbarButton>
                <ToolbarButton label="Strikethrough" active={Boolean(editor?.isActive('strike'))} pressed onClick={() => editor?.chain().focus().toggleStrike().run()}>
                    <Strikethrough className="h-4 w-4" aria-hidden="true" />
                </ToolbarButton>
                <ToolbarButton label="Inline code" active={Boolean(editor?.isActive('code'))} pressed onClick={() => editor?.chain().focus().toggleCode().run()}>
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                </ToolbarButton>

                <span className="rich-text-toolbar-divider" aria-hidden="true" />
                <ToolbarButton label="Bulleted list" active={Boolean(editor?.isActive('bulletList'))} pressed onClick={() => editor?.chain().focus().toggleBulletList().run()}>
                    <List className="h-4 w-4" aria-hidden="true" />
                </ToolbarButton>
                <ToolbarButton label="Numbered list" active={Boolean(editor?.isActive('orderedList'))} pressed onClick={() => editor?.chain().focus().toggleOrderedList().run()}>
                    <ListOrdered className="h-4 w-4" aria-hidden="true" />
                </ToolbarButton>
                <ToolbarButton label="Block quote" active={Boolean(editor?.isActive('blockquote'))} pressed onClick={() => editor?.chain().focus().toggleBlockquote().run()}>
                    <Quote className="h-4 w-4" aria-hidden="true" />
                </ToolbarButton>
                <ToolbarButton label="Add link" active={Boolean(editor?.isActive('link'))} pressed onClick={openLinkPanel}>
                    <Link2 className="h-4 w-4" aria-hidden="true" />
                </ToolbarButton>

                <span className="rich-text-toolbar-divider" aria-hidden="true" />
                <ToolbarButton label="Undo" disabled={!editor || !editor.can().undo()} onClick={() => editor?.chain().focus().undo().run()}>
                    <Undo2 className="h-4 w-4" aria-hidden="true" />
                </ToolbarButton>
                <ToolbarButton label="Redo" disabled={!editor || !editor.can().redo()} onClick={() => editor?.chain().focus().redo().run()}>
                    <Redo2 className="h-4 w-4" aria-hidden="true" />
                </ToolbarButton>
            </div>

            {linkPanelOpen && (
                <div className="rich-text-link-panel">
                    <label className="sr-only" htmlFor={`${id}-link-url`}>Link URL</label>
                    <Input
                        id={`${id}-link-url`}
                        type="text"
                        autoComplete="url"
                        value={linkUrl}
                        aria-invalid={Boolean(linkError)}
                        aria-describedby={linkError ? `${id}-link-error` : undefined}
                        placeholder="https://example.com or /about"
                        onChange={(event) => {
                            setLinkUrl(event.target.value);
                            setLinkError('');
                        }}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                                event.preventDefault();
                                applyLink();
                            }
                        }}
                    />
                    <Button type="button" size="sm" onClick={applyLink}>Apply link</Button>
                    {editor?.isActive('link') && (
                        <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                                editor.chain().focus().extendMarkRange('link').unsetLink().run();
                                setLinkPanelOpen(false);
                            }}
                        >
                            Remove link
                        </Button>
                    )}
                    {linkError && <p className="rich-text-link-error" id={`${id}-link-error`}>{linkError}</p>}
                </div>
            )}

            <div className="rich-text-editor-canvas">
                <EditorContent editor={editor} />
            </div>
        </div>
    );
}
