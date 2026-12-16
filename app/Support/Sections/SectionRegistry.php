<?php

namespace App\Support\Sections;

use Illuminate\Support\Str;
use InvalidArgumentException;

class SectionRegistry
{
    private array $sections = [];

    public function register(string $type, array $definition): void
    {
        if (isset($this->sections[$type])) {
            throw new InvalidArgumentException("Section type '{$type}' is already registered.");
        }

        $this->sections[$type] = $definition;
    }

    public function definitions(): array
    {
        return collect($this->sections)
            ->map(fn (array $definition, string $type) => [
                'type' => $type,
                'label' => $definition['label'],
                'category' => $definition['category'] ?? 'General',
                'defaultData' => $definition['defaultData'] ?? [],
            ])
            ->values()
            ->all();
    }

    public function normalize(array $sections): array
    {
        $normalized = [];

        foreach (array_values($sections) as $section) {
            $type = $section['type'] ?? null;

            if (! is_string($type) || ! isset($this->sections[$type])) {
                continue;
            }

            $definition = $this->sections[$type];
            $data = $section['data'] ?? [];
            $validator = $definition['validate'] ?? null;

            if (! is_array($data) || ($validator && ! $validator($data))) {
                throw new InvalidArgumentException("Invalid data for section '{$type}'.");
            }

            $normalized[] = [
                'id' => is_string($section['id'] ?? null) && $section['id'] !== ''
                    ? $section['id']
                    : (string) Str::uuid(),
                'type' => $type,
                'enabled' => filter_var($section['enabled'] ?? true, FILTER_VALIDATE_BOOLEAN),
                'data' => $data,
                'settings' => is_array($section['settings'] ?? null) ? $section['settings'] : [],
            ];
        }

        return $normalized;
    }

    public function isRegistered(string $type): bool
    {
        return isset($this->sections[$type]);
    }
}
