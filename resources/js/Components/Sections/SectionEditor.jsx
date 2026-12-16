import { useState } from 'react';
import { Badge } from '../UI/badge';
import { Button } from '../UI/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../UI/card';
import { Checkbox } from '../UI/checkbox';
import { Input } from '../UI/input';
import { Label } from '../UI/label';
import { Textarea } from '../UI/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../UI/select';
import { ChevronDown, ChevronUp, Layers3, Plus, Trash2 } from 'lucide-react';
import RichTextEditor from '../UI/rich-text-editor-lazy';

function fieldLabel(key) {
    return key
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/^./, (character) => character.toUpperCase());
}

export default function SectionEditor({ sectionTypes, sections, media = [], onChange }) {
    const [selectedType, setSelectedType] = useState(sectionTypes[0]?.type || '');

    function addSection() {
        const definition = sectionTypes.find((section) => section.type === selectedType);
        if (! definition) return;

        onChange([
            ...sections,
            {
                id: crypto.randomUUID(),
                type: definition.type,
                enabled: true,
                data: { ...definition.defaultData },
                settings: {},
            },
        ]);
    }

    function updateSection(index, patch) {
        onChange(sections.map((section, sectionIndex) =>
            sectionIndex === index ? { ...section, ...patch } : section
        ));
    }

    function updateData(index, key, value) {
        const section = sections[index];
        updateSection(index, {
            data: { ...section.data, [key]: value },
        });
    }

    function updateFeature(index, featureIndex, key, value) {
        const section = sections[index];
        const items = (section.data.items || []).map((item, itemIndex) =>
            itemIndex === featureIndex ? { ...item, [key]: value } : item
        );
        updateData(index, 'items', items);
    }

    function addFeature(index) {
        const section = sections[index];
        updateData(index, 'items', [...(section.data.items || []), { title: '', description: '' }]);
    }

    function removeFeature(index, featureIndex) {
        const section = sections[index];
        updateData(index, 'items', (section.data.items || []).filter((_, itemIndex) => itemIndex !== featureIndex));
    }

    function move(index, direction) {
        const target = index + direction;
        if (target < 0 || target >= sections.length) return;
        const reordered = [...sections];
        [reordered[index], reordered[target]] = [reordered[target], reordered[index]];
        onChange(reordered);
    }

    return (
        <Card>
            <CardHeader className="border-b border-slate-100">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-700">
                            <Layers3 className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                            <CardTitle>Page sections</CardTitle>
                            <CardDescription>Build the page from reusable content blocks.</CardDescription>
                        </div>
                    </div>
                    <Badge variant="secondary">{sections.length} {sections.length === 1 ? 'section' : 'sections'}</Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4 p-5 md:p-6">
                <div className="flex flex-col gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 sm:flex-row">
                    <Label htmlFor="section-type" className="sr-only">Section type</Label>
                    <Select value={selectedType} onValueChange={setSelectedType} disabled={sectionTypes.length === 0}>
                        <SelectTrigger id="section-type"><SelectValue placeholder="Choose a section" /></SelectTrigger>
                        <SelectContent>
                            {sectionTypes.map((section) => <SelectItem key={section.type} value={section.type}>{section.label}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <Button type="button" className="shrink-0" onClick={addSection} disabled={!selectedType}>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        Add section
                    </Button>
                </div>

                {sections.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-200 px-5 py-10 text-center">
                        <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-slate-100 text-slate-500">
                            <Layers3 className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <p className="mt-3 text-sm font-medium text-slate-800">No sections yet</p>
                        <p className="mt-1 text-sm text-slate-500">Choose a block above to start building this page.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {sections.map((section, index) => {
                            const definition = sectionTypes.find((item) => item.type === section.type);
                            const title = definition?.label || fieldLabel(section.type);

                            return (
                                <article className="overflow-hidden rounded-xl border border-slate-200 bg-white" key={section.id}>
                                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-4 py-3">
                                        <div className="flex min-w-0 items-center gap-3">
                                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-xs font-semibold text-slate-500 ring-1 ring-slate-200">
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                            <div className="min-w-0">
                                                <h3 className="truncate text-sm font-semibold text-slate-900">{title}</h3>
                                                <p className="text-xs text-slate-500">{definition?.category || 'Content block'}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <label className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-slate-600 hover:bg-white">
                                                <Checkbox
                                                    id={`section-enabled-${section.id}`}
                                                    checked={Boolean(section.enabled)}
                                                    onCheckedChange={(checked) => updateSection(index, { enabled: checked })}
                                                />
                                                <span>Enabled</span>
                                            </label>
                                            <div className="flex items-center">
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    aria-label={`Move ${title} up`}
                                                    title="Move up"
                                                    disabled={index === 0}
                                                    onClick={() => move(index, -1)}
                                                >
                                                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    aria-label={`Move ${title} down`}
                                                    title="Move down"
                                                    disabled={index === sections.length - 1}
                                                    onClick={() => move(index, 1)}
                                                >
                                                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    className="text-red-600 hover:bg-red-50 hover:text-red-700"
                                                    aria-label={`Remove ${title}`}
                                                    title="Remove section"
                                                    onClick={() => onChange(sections.filter((_, sectionIndex) => sectionIndex !== index))}
                                                >
                                                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid gap-4 p-4 md:grid-cols-2">
                                        {Object.entries(section.data || {}).map(([key, value]) => {
                                            if (key === 'items' || typeof value === 'boolean') return null;

                                            const id = `section-${section.id}-${key}`;
                                            const label = key === 'imageId' ? 'Section image' : fieldLabel(key);

                                            return (
                                                <div className={`space-y-2 ${key === 'content' || key === 'description' ? 'md:col-span-2' : ''}`} key={key}>
                                                    <Label htmlFor={id}>{label}</Label>
                                                    {section.type === 'rich-text' && key === 'content'
                                                        ? (
                                                            <RichTextEditor
                                                                id={id}
                                                                value={value || ''}
                                                                onChange={(content) => updateData(index, key, content)}
                                                                ariaLabel={label}
                                                                placeholder="Write section content…"
                                                            />
                                                        )
                                                        : key === 'content' || key === 'description'
                                                        ? (
                                                            <Textarea
                                                                id={id}
                                                                className="min-h-24"
                                                                value={value || ''}
                                                                onChange={(event) => updateData(index, key, event.target.value)}
                                                            />
                                                        )
                                                        : key === 'imageId'
                                                        ? (
                                                            <Select
                                                                value={value ? String(value) : 'none'}
                                                                onValueChange={(selected) => updateData(index, key, selected === 'none' ? null : Number(selected))}
                                                            >
                                                                <SelectTrigger id={id} aria-label={label}>
                                                                    <SelectValue placeholder="Choose an image" />
                                                                </SelectTrigger>
                                                                <SelectContent>
                                                                    <SelectItem value="none">No image</SelectItem>
                                                                    {media.map((image) => (
                                                                        <SelectItem key={image.id} value={String(image.id)}>
                                                                            {image.name}
                                                                        </SelectItem>
                                                                    ))}
                                                                </SelectContent>
                                                            </Select>
                                                        )
                                                        : (
                                                            <Input
                                                                id={id}
                                                                value={value ?? ''}
                                                                onChange={(event) => updateData(index, key, event.target.value)}
                                                            />
                                                        )}
                                                </div>
                                            );
                                        })}

                                        {Object.entries(section.data || {}).filter(([, value]) => typeof value === 'boolean').map(([key, value]) => (
                                            <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 px-3 py-3 text-sm text-slate-700" key={key}>
                                                <Checkbox
                                                    checked={value}
                                                    onCheckedChange={(checked) => updateData(index, key, checked)}
                                                />
                                                <span>{fieldLabel(key)}</span>
                                            </label>
                                        ))}

                                        {section.type === 'feature-grid' && (
                                            <div className="space-y-3 md:col-span-2">
                                                <div className="flex flex-wrap items-center justify-between gap-3">
                                                    <div>
                                                        <h4 className="text-sm font-medium text-slate-800">Features</h4>
                                                        <p className="text-xs text-slate-500">Add a title and description for each feature.</p>
                                                    </div>
                                                    <Button type="button" variant="secondary" size="sm" onClick={() => addFeature(index)}>
                                                        <Plus className="h-4 w-4" aria-hidden="true" />
                                                        Add feature
                                                    </Button>
                                                </div>
                                                {(section.data.items || []).length === 0 ? (
                                                    <p className="rounded-lg border border-dashed border-slate-200 px-4 py-5 text-center text-sm text-slate-500">No features added.</p>
                                                ) : (
                                                    <div className="space-y-3">
                                                        {(section.data.items || []).map((item, featureIndex) => (
                                                            <div className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_auto]" key={`${section.id}-feature-${featureIndex}`}>
                                                                <Input
                                                                    aria-label={`Feature ${featureIndex + 1} title`}
                                                                    value={item.title || ''}
                                                                    onChange={(event) => updateFeature(index, featureIndex, 'title', event.target.value)}
                                                                    placeholder="Feature title"
                                                                />
                                                                <Input
                                                                    aria-label={`Feature ${featureIndex + 1} description`}
                                                                    value={item.description || ''}
                                                                    onChange={(event) => updateFeature(index, featureIndex, 'description', event.target.value)}
                                                                    placeholder="Short description"
                                                                />
                                                                <Button
                                                                    type="button"
                                                                    variant="ghost"
                                                                    size="icon"
                                                                    className="text-red-600 hover:bg-red-50 hover:text-red-700"
                                                                    aria-label={`Remove feature ${featureIndex + 1}`}
                                                                    onClick={() => removeFeature(index, featureIndex)}
                                                                >
                                                                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                                                                </Button>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
