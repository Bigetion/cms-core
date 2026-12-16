import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, X } from 'lucide-react';
import { Button } from './button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import { cn } from '../../lib/utils';

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const hours = Array.from({ length: 24 }, (_, hour) => String(hour).padStart(2, '0'));
const minutes = Array.from({ length: 60 }, (_, minute) => String(minute).padStart(2, '0'));

function parseDateTime(value) {
    if (!value) {
        return null;
    }

    const text = String(value);
    const dateTimeLocal = text.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/);

    if (dateTimeLocal) {
        const [, year, month, day, hour, minute] = dateTimeLocal;
        return new Date(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute));
    }

    const parsed = new Date(text);

    return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function formatDateTimeLocal(date, hour, minute) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}T${hour}:${minute}`;
}

function sameDay(first, second) {
    return first && second
        && first.getFullYear() === second.getFullYear()
        && first.getMonth() === second.getMonth()
        && first.getDate() === second.getDate();
}

function createCalendarDays(month) {
    const firstOfMonth = new Date(month.getFullYear(), month.getMonth(), 1);
    const mondayOffset = (firstOfMonth.getDay() + 6) % 7;
    const firstVisibleDay = new Date(month.getFullYear(), month.getMonth(), 1 - mondayOffset);

    return Array.from({ length: 42 }, (_, index) => (
        new Date(firstVisibleDay.getFullYear(), firstVisibleDay.getMonth(), firstVisibleDay.getDate() + index)
    ));
}

function DateTimePicker({
    id,
    value,
    onChange,
    className,
    placeholder = 'Select date and time',
    'aria-invalid': ariaInvalid,
    'aria-describedby': ariaDescribedBy,
    disabled = false,
}) {
    const [open, setOpen] = React.useState(false);
    const selectedValue = parseDateTime(value);
    const [visibleMonth, setVisibleMonth] = React.useState(() => {
        const initialDate = selectedValue || new Date();
        return new Date(initialDate.getFullYear(), initialDate.getMonth(), 1);
    });
    const [draftDate, setDraftDate] = React.useState(selectedValue);
    const [draftHour, setDraftHour] = React.useState(selectedValue ? String(selectedValue.getHours()).padStart(2, '0') : '09');
    const [draftMinute, setDraftMinute] = React.useState(selectedValue ? String(selectedValue.getMinutes()).padStart(2, '0') : '00');

    function handleOpenChange(nextOpen) {
        if (nextOpen) {
            const initialDate = parseDateTime(value);
            const calendarDate = initialDate || new Date();

            setDraftDate(initialDate);
            setVisibleMonth(new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 1));
            setDraftHour(initialDate ? String(initialDate.getHours()).padStart(2, '0') : '09');
            setDraftMinute(initialDate ? String(initialDate.getMinutes()).padStart(2, '0') : '00');
        }

        setOpen(nextOpen);
    }

    function changeMonth(amount) {
        setVisibleMonth((month) => new Date(month.getFullYear(), month.getMonth() + amount, 1));
    }

    function applyDateTime() {
        if (!draftDate) {
            return;
        }

        onChange(formatDateTimeLocal(draftDate, draftHour, draftMinute));
        setOpen(false);
    }

    function clearDateTime() {
        onChange('');
        setDraftDate(null);
        setOpen(false);
    }

    const monthLabel = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(visibleMonth);
    const displayValue = selectedValue
        ? new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(selectedValue)
        : null;

    return (
        <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
            <DialogPrimitive.Trigger asChild>
                <Button
                    id={id}
                    type="button"
                    variant="secondary"
                    disabled={disabled}
                    aria-invalid={ariaInvalid}
                    aria-describedby={ariaDescribedBy}
                    className={cn(
                        'h-10 w-full justify-between px-3 text-left font-normal',
                        ariaInvalid && 'border-red-500 focus-visible:ring-red-100',
                        className,
                    )}
                >
                    <span className={cn('truncate', !displayValue && 'text-slate-500')}>
                        {displayValue || placeholder}
                    </span>
                    <CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-500" />
                </Button>
            </DialogPrimitive.Trigger>
            <DialogPrimitive.Portal>
                <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-[2px]" />
                <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-50 w-[min(94vw,560px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl outline-none sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <DialogPrimitive.Title className="text-lg font-semibold text-slate-950">Choose date and time</DialogPrimitive.Title>
                            <DialogPrimitive.Description className="mt-1 text-sm text-slate-500">
                                Pick a date and set the time using the custom controls.
                            </DialogPrimitive.Description>
                        </div>
                        <DialogPrimitive.Close asChild>
                            <Button type="button" variant="ghost" size="icon" aria-label="Close date picker" className="-mr-2 -mt-2">
                                <X aria-hidden="true" className="h-4 w-4" />
                            </Button>
                        </DialogPrimitive.Close>
                    </div>

                    <div className="mt-5 grid gap-5 sm:grid-cols-[minmax(0,1fr)_160px]">
                        <section aria-label="Calendar" className="min-w-0 rounded-xl border border-slate-200 p-3">
                            <div className="mb-3 flex items-center justify-between">
                                <Button type="button" variant="ghost" size="icon" aria-label="Previous month" onClick={() => changeMonth(-1)}>
                                    <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                                </Button>
                                <p aria-live="polite" className="text-sm font-semibold text-slate-900">{monthLabel}</p>
                                <Button type="button" variant="ghost" size="icon" aria-label="Next month" onClick={() => changeMonth(1)}>
                                    <ChevronRight aria-hidden="true" className="h-4 w-4" />
                                </Button>
                            </div>
                            <div className="grid grid-cols-7 gap-1">
                                {weekdays.map((day) => (
                                    <span key={day} className="grid h-8 place-items-center text-[11px] font-semibold text-slate-500">{day}</span>
                                ))}
                                {createCalendarDays(visibleMonth).map((day) => {
                                    const isSelected = sameDay(day, draftDate);
                                    const isCurrentMonth = day.getMonth() === visibleMonth.getMonth();

                                    return (
                                        <Button
                                            key={`${day.getFullYear()}-${day.getMonth()}-${day.getDate()}`}
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            aria-label={new Intl.DateTimeFormat('en', { dateStyle: 'full' }).format(day)}
                                            aria-pressed={isSelected}
                                            onClick={() => {
                                                setDraftDate(day);

                                                if (!isCurrentMonth) {
                                                    setVisibleMonth(new Date(day.getFullYear(), day.getMonth(), 1));
                                                }
                                            }}
                                            className={cn(
                                                'h-9 w-9 rounded-lg text-sm font-medium',
                                                isSelected
                                                    ? 'bg-blue-700 text-white hover:bg-blue-800 hover:text-white'
                                                    : isCurrentMonth
                                                        ? 'text-slate-700 hover:bg-blue-50 hover:text-blue-800'
                                                        : 'text-slate-400 hover:bg-slate-100',
                                            )}
                                        >
                                            {day.getDate()}
                                        </Button>
                                    );
                                })}
                            </div>
                        </section>

                        <section aria-label="Time" className="rounded-xl border border-slate-200 p-3">
                            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                                <Clock3 aria-hidden="true" className="h-4 w-4 text-blue-700" />
                                Time
                            </div>
                            <div className="mt-4 flex items-center gap-2">
                                <Select value={draftHour} onValueChange={setDraftHour}>
                                    <SelectTrigger aria-label="Hour" className="px-2">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {hours.map((hour) => <SelectItem key={hour} value={hour}>{hour}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                                <span aria-hidden="true" className="font-semibold text-slate-400">:</span>
                                <Select value={draftMinute} onValueChange={setDraftMinute}>
                                    <SelectTrigger aria-label="Minute" className="px-2">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {minutes.map((minute) => <SelectItem key={minute} value={minute}>{minute}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            {!draftDate && <p className="mt-3 text-xs leading-5 text-slate-500">Choose a date to enable saving.</p>}
                        </section>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                        <Button type="button" variant="ghost" size="sm" onClick={clearDateTime} disabled={!value}>
                            Clear
                        </Button>
                        <div className="flex items-center gap-2">
                            <DialogPrimitive.Close asChild>
                                <Button type="button" variant="secondary" size="sm">Cancel</Button>
                            </DialogPrimitive.Close>
                            <Button type="button" size="sm" onClick={applyDateTime} disabled={!draftDate}>
                                <Check aria-hidden="true" className="h-4 w-4" />
                                Apply
                            </Button>
                        </div>
                    </div>
                </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
    );
}

export { DateTimePicker };
