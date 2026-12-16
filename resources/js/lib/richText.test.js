import assert from 'node:assert/strict';
import test from 'node:test';
import {
    normalizeRichTextDocument,
    parseRichTextContent,
    sanitizeRichTextHref,
    serializeRichTextDocument,
} from './richText.js';

test('converts legacy plain text to editable paragraphs without losing line breaks', () => {
    const document = parseRichTextContent('First line\ncontinues.\n\nSecond paragraph.');

    assert.deepEqual(document, {
        type: 'doc',
        content: [
            {
                type: 'paragraph',
                content: [{ type: 'text', text: 'First line\ncontinues.' }],
            },
            {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Second paragraph.' }],
            },
        ],
    });
});

test('keeps allowed formatting while removing unsafe links and unsupported nodes', () => {
    const document = normalizeRichTextDocument({
        type: 'doc',
        content: [
            {
                type: 'paragraph',
                content: [
                    {
                        type: 'text',
                        text: 'Untrusted text',
                        marks: [
                            { type: 'bold', attrs: { unexpected: 'ignored' } },
                            { type: 'link', attrs: { href: 'javascript:alert(1)' } },
                            { type: 'unknown-mark' },
                        ],
                    },
                    {
                        type: 'text',
                        text: 'Safe link',
                        marks: [{ type: 'link', attrs: { href: 'https://example.test/article' } }],
                    },
                ],
            },
            { type: 'image', attrs: { src: 'javascript:alert(1)' } },
        ],
    });

    assert.deepEqual(document, {
        type: 'doc',
        content: [
            {
                type: 'paragraph',
                content: [
                    {
                        type: 'text',
                        text: 'Untrusted text',
                        marks: [{ type: 'bold' }],
                    },
                    {
                        type: 'text',
                        text: 'Safe link',
                        marks: [{ type: 'link', attrs: { href: 'https://example.test/article' } }],
                    },
                ],
            },
        ],
    });
});

test('rejects dangerous and protocol-relative URLs but allows safe destinations', () => {
    assert.equal(sanitizeRichTextHref('javascript:alert(1)'), null);
    assert.equal(sanitizeRichTextHref('//external.example/path'), null);
    assert.equal(sanitizeRichTextHref('https://example.test/path'), 'https://example.test/path');
    assert.equal(sanitizeRichTextHref('/about'), '/about');
    assert.equal(sanitizeRichTextHref('mailto:editor@example.test'), 'mailto:editor@example.test');
});

test('serializes meaningful content and leaves a blank editor empty', () => {
    assert.equal(serializeRichTextDocument({
        type: 'doc',
        content: [{ type: 'paragraph' }],
    }), '');
    assert.equal(serializeRichTextDocument({
        type: 'doc',
        content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Saved' }] }],
    }), '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Saved"}]}]}');
});
