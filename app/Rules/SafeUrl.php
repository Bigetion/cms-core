<?php

namespace App\Rules;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Translation\PotentiallyTranslatedString;

class SafeUrl implements ValidationRule
{
    /**
     * Run the validation rule.
     *
     * @param  Closure(string, ?string=): PotentiallyTranslatedString  $fail
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if ($value === null || $value === '') {
            return;
        }

        if (! is_string($value) || (! $this->isSafeRelativePath($value) && ! $this->isSafeExternalUrl($value))) {
            $fail('The :attribute must be a same-site path or an HTTP(S) URL.');
        }
    }

    private function isSafeRelativePath(string $value): bool
    {
        return str_starts_with($value, '/')
            && ! str_starts_with($value, '//')
            && ! str_contains($value, '\\')
            && preg_match('/[\x00-\x20]/', $value) === 0
            && parse_url($value, PHP_URL_SCHEME) === null
            && parse_url($value, PHP_URL_HOST) === null;
    }

    private function isSafeExternalUrl(string $value): bool
    {
        return filter_var($value, FILTER_VALIDATE_URL) !== false
            && in_array(strtolower((string) parse_url($value, PHP_URL_SCHEME)), ['http', 'https'], true);
    }
}
