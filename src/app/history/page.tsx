'use client';

import { useEffect, useState } from 'react';
import { withAuth, useAuth } from '@/hooks/use-auth.tsx';
import { getHistory } from './actions';
import type { AnalyzedEmail } from '@/types';
import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';

const classificationConfig = {
  harmful: {
    label: 'Harmful',
    variant: 'destructive',
  },
  spam: {
    label: 'Spam',
    variant: 'destructive',
  },
  safe: {
    label: 'Safe',
    variant: 'default',
  },
} as const;

function HistoryPage() {
  const { user } = useAuth();
  const [history, setHistory] = useState<AnalyzedEmail[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      getHistory(user.uid)
        .then((data) => {
          setHistory(data);
          setLoading(false);
        })
        .catch((error) => {
          console.error('Failed to load history:', error);
          setLoading(false);
        });
    }
  }, [user]);

  return (
    <div className="flex flex-col h-screen w-full font-sans bg-background">
      <Header />
      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Analysis History</CardTitle>
              <CardDescription>
                Here is a list of all the emails you have analyzed previously.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="p-4 border rounded-md">
                      <Skeleton className="h-6 w-3/4 mb-2" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  ))}
                </div>
              ) : history.length > 0 ? (
                <ScrollArea className="h-[60vh]">
                  <Accordion type="single" collapsible className="w-full">
                    {history.map((item) => (
                      <AccordionItem value={item.id} key={item.id}>
                        <AccordionTrigger>
                          <div className="flex items-center gap-4 text-left">
                            <Badge
                              variant={
                                classificationConfig[item.classification]
                                  .variant
                              }
                            >
                              {classificationConfig[item.classification].label}
                            </Badge>
                            <div className="flex-1">
                              <p className="font-semibold truncate">
                                {item.subject || 'No Subject'}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                From: {item.from || 'No Sender'}
                              </p>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <p className="text-sm text-muted-foreground mb-2">
                            {item.overview}
                          </p>
                          <p className="text-xs text-muted-foreground whitespace-pre-wrap">
                            {item.body}
                          </p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </ScrollArea>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  You have no analyzed emails yet.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

export default withAuth(HistoryPage);
