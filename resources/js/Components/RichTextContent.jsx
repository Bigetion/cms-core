import { parseRichTextContent, sanitizeRichTextHref } from '../lib/richText';

function renderText(node, key) {
    let content = node.text;

    for (const [index, mark] of (node.marks || []).entries()) {
        switch (mark.type) {
            case 'bold':
                content = <strong key={`${key}-bold-${index}`}>{content}</strong>;
                break;
            case 'italic':
                content = <em key={`${key}-italic-${index}`}>{content}</em>;
                break;
            case 'underline':
                content = <u key={`${key}-underline-${index}`}>{content}</u>;
                break;
            case 'strike':
                content = <s key={`${key}-strike-${index}`}>{content}</s>;
                break;
            case 'code':
                content = <code key={`${key}-code-${index}`}>{content}</code>;
                break;
            case 'link': {
                const href = sanitizeRichTextHref(mark.attrs?.href);

                if (href) {
                    content = <a key={`${key}-link-${index}`} href={href}>{content}</a>;
                }

                break;
            }
            default:
                break;
        }
    }

    return <span key={key}>{content}</span>;
}

function renderNode(node, key) {
    if (node.type === 'text') {
        return renderText(node, key);
    }

    const children = (node.content || []).map((child, index) => renderNode(child, `${key}-${index}`));

    switch (node.type) {
        case 'paragraph':
            return <p key={key}>{children}</p>;
        case 'heading': {
            const Heading = `h${node.attrs.level}`;

            return <Heading key={key}>{children}</Heading>;
        }
        case 'blockquote':
            return <blockquote key={key}>{children}</blockquote>;
        case 'bulletList':
            return <ul key={key}>{children}</ul>;
        case 'orderedList':
            return <ol key={key} start={node.attrs?.start}>{children}</ol>;
        case 'listItem':
            return <li key={key}>{children}</li>;
        case 'codeBlock':
            return <pre key={key}><code>{children}</code></pre>;
        case 'hardBreak':
            return <br key={key} />;
        case 'horizontalRule':
            return <hr key={key} />;
        default:
            return null;
    }
}

export default function RichTextContent({ content, className = 'rich-text-content' }) {
    const document = parseRichTextContent(content);

    return (
        <div className={className}>
            {document.content.map((node, index) => renderNode(node, `rich-text-${index}`))}
        </div>
    );
}
