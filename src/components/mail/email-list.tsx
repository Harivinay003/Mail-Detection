'use client';

import { ScrollArea } from '@/components/ui/scroll-area';
import type { AnalyzedEmail } from '@/types';
import { cn } from '@/lib/utils';

interface EmailListProps {
  title: string;
  emails: AnalyzedEmail[];
  onSelectEmail: (email: AnalyzedEmail) => void;
  selectedEmailId?: string;
  icon: React.ReactNode;
  badgeColor: string;
}

export function EmailList({
  title,
  emails,
  onSelectEmail,
  selectedEmailId,
  icon,
  badgeColor,
}: EmailListProps) {
  if (emails.length === 0) return null;
  
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between p-4 pb-2">
        <div className="flex items-center gap-2">
          {icon}
          <h2 className="text-base font-semibold text-foreground">{title}</h2>
        </div>
        <div
          className={cn(
            'flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold',
            badgeColor
          )}
        >
          {emails.length}
        </div>
      </div>
      <ScrollArea className="h-full">
        <div className="flex flex-col gap-1 p-2">
          {emails.map((email) => (
            <button
              key={email.id}
              onClick={() => onSelectEmail(email)}
              className={cn(
                'flex flex-col items-start gap-1 rounded-lg border border-transparent p-3 text-left transition-colors hover:bg-accent',
                selectedEmailId === email.id && 'bg-primary/10 border-primary/50'
              )}
            >
              <div className="flex w-full items-start justify-between">
                <p className="font-semibold text-sm text-foreground truncate">{email.from}</p>
              </div>
              <p className="text-sm text-muted-foreground truncate w-full">{email.subject}</p>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
