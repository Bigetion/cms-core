const MAX_RICH_TEXT_NODES = 5000;
const MAX_RICH_TEXT_DEPTH = 40;
const BLOCK_NODE_TYPES = new Set([
    'paragraph',
    'heading',
    'blockquote',
    'bulletList',
    'orderedList',
    'codeBlock',
    'horizontalRule',
]);
const INLINE_NODE_TYPES = new Set(['text', 'hardBreak']);

export function sanitizeRichTextHref(href) {
    if (typeof href !== 'string') {
        return null;
    }

    const value = href.trim();

    if (!value || /[\u0000-\u001f\u007f\\]/.test(value)) {
        return null;
    }

    if (/^https?:\/\//i.test(value)) {
        try {
            const url = new URL(value);

            return url.hostname ? value : null;
        } catch {
            return null;
        }
    }

    if (/^(mailto|tel):/i.test(value)) {
        const destination = value.slice(value.indexOf(':') + 1);

        return destination && !destination.startsWith('//') && !/\s/.test(destination)
            ? value
            : null;
    }

    if (/^(\/(?!\/)|#|\?|\.\.?\/)/.test(value)) {
        try {
            const url = new URL(value, 'https://corecms.invalid');

            return url.origin === 'https://corecms.invalid' ? value : null;
        } catch {
            return null;
        }
    }

    return null;
}

function normalizeMarks(marks) {
    if (!Array.isArray(marks)) {
        return [];
    }

    return marks.flatMap((mark) => {
        if (!mark || typeof mark !== 'object') {
            return [];
        }

        if (mark.type === 'link') {
            const href = sanitizeRichTextHref(mark.attrs?.href);

            return href ? [{ type: 'link', attrs: { href } }] : [];
        }

        return ['bold', 'italic', 'underline', 'strike', 'code'].includes(mark.type)
            ? [{ type: mark.type }]
            : [];
    });
}

function normalizeNode(node, parentType, depth, budget) {
    if (!node || typeof node !== 'object') {
        return null;
    }

    if (depth > MAX_RICH_TEXT_DEPTH) {
        budget.exceeded = true;

        return null;
    }

    budget.count += 1;

    if (budget.count > MAX_RICH_TEXT_NODES) {
        budget.exceeded = true;

        return null;
    }

    if (node.type === 'text') {
        if (!INLINE_NODE_TYPES.has(node.type) || !['paragraph', 'heading', 'codeBlock'].includes(parentType)) {
            return null;
        }

        if (typeof node.text !== 'string') {
            return null;
        }

        const textNode = { type: 'text', text: node.text };
        const marks = parentType === 'codeBlock' ? [] : normalizeMarks(node.marks);

        if (marks.length > 0) {
            textNode.marks = marks;
        }

        return textNode;
    }

    if (node.type === 'hardBreak') {
        return ['paragraph', 'heading'].includes(parentType) ? { type: 'hardBreak' } : null;
    }

    const isBlockParent = ['doc', 'blockquote', 'listItem'].includes(parentType);
    const isListItem = ['bulletList', 'orderedList'].includes(parentType);
    const isInlineParent = ['paragraph', 'heading', 'codeBlock'].includes(parentType);

    if (isBlockParent && !BLOCK_NODE_TYPES.has(node.type)) {
        return null;
    }

    if (isListItem && node.type !== 'listItem') {
        return null;
    }

    if (isInlineParent) {
        return null;
    }

    if (node.type === 'listItem' && !isListItem) {
        return null;
    }

    if (!BLOCK_NODE_TYPES.has(node.type) && node.type !== 'listItem') {
        return null;
    }

    if (node.type === 'heading' && ![2, 3, 4].includes(node.attrs?.level)) {
        return null;
    }

    const children = Array.isArray(node.content)
        ? node.content
            .map((child) => normalizeNode(child, node.type, depth + 1, budget))
            .filter(Boolean)
        : [];
    const normalized = { type: node.type };

    if (node.type === 'orderedList' && Number.isInteger(node.attrs?.start) && node.attrs.start > 1) {
        normalized.attrs = { start: node.attrs.start };
    }

    if (node.type === 'heading') {
        normalized.attrs = { level: node.attrs.level };
    }

    if (node.type === 'listItem' && !children.some((child) => child.type === 'paragraph')) {
        children.unshift({ type: 'paragraph' });
    }

    if (['bulletList', 'orderedList', 'blockquote'].includes(node.type) && children.length === 0) {
        return null;
    }

    if (children.length > 0) {
        normalized.content = children;
    }

    return normalized;
}

export function normalizeRichTextDocument(document) {
    if (!document || document.type !== 'doc' || !Array.isArray(document.content)) {
        return null;
    }

    const budget = { count: 0, exceeded: false };
    const content = document.content
        .map((node) => normalizeNode(node, 'doc', 1, budget))
        .filter(Boolean);

    if (budget.exceeded) {
        return null;
    }

    return { type: 'doc', content };
}

function plainTextDocument(value) {
    const paragraphs = value.split(/\n{2,}/).filter((paragraph) => paragraph.length > 0);

    return {
        type: 'doc',
        content: paragraphs.map((text) => ({
            type: 'paragraph',
            content: [{ type: 'text', text }],
        })),
    };
}

export function parseRichTextContent(value) {
    const raw = typeof value === 'string' ? value : '';

    if (!raw.trim()) {
        return { type: 'doc', content: [{ type: 'paragraph' }] };
    }

    try {
        const parsed = JSON.parse(raw);

        if (parsed?.type === 'doc') {
            const normalized = normalizeRichTextDocument(parsed);

            if (normalized && (normalized.content.length > 0 || parsed.content.length === 0)) {
                return normalized.content.length > 0
                    ? normalized
                    : { type: 'doc', content: [{ type: 'paragraph' }] };
            }
        }
    } catch {
        return plainTextDocument(raw);
    }

    return plainTextDocument(raw);
}

function hasMeaningfulContent(node) {
    if (node?.type === 'text') {
        return typeof node.text === 'string' && node.text.length > 0;
    }

    if (node?.type === 'horizontalRule' || node?.type === 'hardBreak') {
        return true;
    }

    return Array.isArray(node?.content) && node.content.some(hasMeaningfulContent);
}

export function serializeRichTextDocument(document) {
    return hasMeaningfulContent(document) ? JSON.stringify(document) : '';
}
