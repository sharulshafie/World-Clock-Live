import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function extractTimeParts(date: Date, timezone?: string) {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    
    const parts = formatter.formatToParts(date);
    const hour = parts.find(p => p.type === 'hour')?.value || '00';
    const minute = parts.find(p => p.type === 'minute')?.value || '00';
    const second = parts.find(p => p.type === 'second')?.value || '00';
    
    const offsetFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
      timeZoneName: 'shortOffset'
    });
    
    const offsetParts = offsetFormatter.formatToParts(date);
    let offset = offsetParts.find(p => p.type === 'timeZoneName')?.value || '';
    if (offset === 'GMT') offset = 'UTC+0';
    offset = offset.replace('GMT', 'UTC');
    
    return { hour, minute, second, offset };
  } catch (e) {
    return { hour: '00', minute: '00', second: '00', offset: 'UTC+0' };
  }
}
