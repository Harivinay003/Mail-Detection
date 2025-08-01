'use client';

import { useState, useEffect } from 'react';
import { AlertTriangle, Inbox, Mail, Shield } from 'lucide-react';

import type { AnalyzedEmail } from '@/types';
import { getAnalyzedEmails } from '@/app/actions';
import { Header } from '@/components/layout/header';
import { EmailList } from '@/components/mail/email-list';
import { EmailDisplay } from '@/components/mail/email-display';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const [harmfulEmails, setHarmfulEmails] = useState<AnalyzedEmail[]>([]);
  const [safeEmails, setSafeEmails] = useState<AnalyzedEmail[]>([]);
  const [selectedEmail, setSelectedEmail] = useState<AnalyzedEmail | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadAndAnalyzeEmails() {
      setIsLoading(true);
      const analyzedMails = await getAnalyzedEmails();
      const harmful = analyzedMails.filter(
        (mail) => mail.threatLevel === 'high' || mail.threatLevel === 'medium'
      );
      const safe = analyzedMails.filter(
        (mail) => mail.threatLevel === 'low'
      );
      setHarmfulEmails(harmful);
      setSafeEmails(safe);
      setIsLoading(false);
      if (harmful.length > 0) {
        setSelectedEmail(harmful[0]);
      } else if (safe.length > 0) {
        setSelectedEmail(safe[0]);
      }
    }
    loadAndAnalyzeEmails();
  }, []);

  const handleSelectEmail = (email: AnalyzedEmail) => {
    setSelectedEmail(email);
  };

  return (
    <div className="flex h-screen w-full flex-col font-sans">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-[300px] min-w-[250px] max-w-[350px] border-r bg-card/50 lg:w-[350px]">
          {isLoading ? (
            <div className="p-4 space-y-4">
              <Skeleton className="h-8 w-1/2" />
              <div className="space-y-2">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
              </div>
               <Skeleton className="h-8 w-1/2" />
              <div className="space-y-2">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
              </div>
            </div>
          ) : (
            <>
              <EmailList
                title="Potentially Harmful"
                emails={harmfulEmails}
                onSelectEmail={handleSelectEmail}
                selectedEmailId={selectedEmail?.id}
                icon={<AlertTriangle className="h-5 w-5 text-harmful-foreground" />}
                badgeColor="bg-harmful text-harmful-foreground"
              />
              <EmailList
                title="Safe Inbox"
                emails={safeEmails}
                onSelectEmail={handleSelectEmail}
                selectedEmailId={selectedEmail?.id}
                icon={<Shield className="h-5 w-5 text-safe-foreground" />}
                badgeColor="bg-safe text-safe-foreground"
              />
            </>
          )}
        </aside>
        <main className="flex-1 overflow-y-auto">
          {isLoading ? (
             <div className="p-8 space-y-6">
                <div className="flex items-center space-x-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                  </div>
                </div>
                <Skeleton className="h-4 w-3/4" />
                <div className="space-y-2 pt-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
              </div>
          ) : selectedEmail ? (
            <EmailDisplay email={selectedEmail} />
          ) : (
            <div className="flex h-full flex-col items-center justify-center text-muted-foreground">
              <Inbox className="h-16 w-16" />
              <p className="mt-4 text-lg">No emails to display</p>
              <p className="text-sm">Select an email to read it.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
