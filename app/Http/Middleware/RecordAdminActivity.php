<?php

namespace App\Http\Middleware;

use App\Models\ActivityLog;
use App\Models\User;
use Closure;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\ViewErrorBag;
use Symfony\Component\HttpFoundation\Response;

class RecordAdminActivity
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        if (! $this->isSuccessfulMutation($request, $response)) {
            return $response;
        }

        $user = $request->user();

        if (! $user instanceof User) {
            return $response;
        }

        $route = $request->route();
        $action = $route?->getName() ?? strtoupper($request->method()).' '.$request->path();
        $isResourceCreation = $request->isMethod('POST') && str_ends_with($action, '.store');
        $subject = $isResourceCreation
            ? null
            : collect($route?->parameters() ?? [])
                ->filter(fn (mixed $parameter): bool => $parameter instanceof Model)
                ->last();

        ActivityLog::query()->create([
            'user_id' => $user->id,
            'action' => $action,
            'subject_type' => $subject
                ? class_basename($subject)
                : $this->subjectTypeFromAction($action),
            'subject_id' => $subject?->getKey(),
            'created_at' => now(),
        ]);

        return $response;
    }

    private function isSuccessfulMutation(Request $request, Response $response): bool
    {
        if (! in_array($request->method(), ['POST', 'PUT', 'PATCH', 'DELETE'], true)) {
            return false;
        }

        if (! $response->isSuccessful() && ! $response->isRedirection()) {
            return false;
        }

        $errors = $request->session()->get('errors');

        return ! ($errors instanceof ViewErrorBag && $errors->any());
    }

    private function subjectTypeFromAction(string $action): ?string
    {
        $segments = explode('.', $action);

        if (count($segments) < 2) {
            return null;
        }

        $resource = count($segments) >= 3
            ? $segments[count($segments) - 2]
            : $segments[count($segments) - 1];

        return $resource === 'items'
            ? 'MenuItem'
            : Str::studly(Str::singular($resource));
    }
}
