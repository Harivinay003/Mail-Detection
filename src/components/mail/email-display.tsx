'use client';

import type { AnalyzedEmail } from '@/types';
import {
  AlertTriangle,
  Shield,
  ShieldCheck,
  User,
  Flag,
  MessageSquareWarning,
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const threatConfig = {
  high: {
    label: 'High Threat',
    icon: <AlertTriangle className="h-4 w-4" />,
    variant: 'destructive',
    alertClass: 'border-destructive/50 text-destructive',
  },
  medium: {
    label: 'Medium Threat',
    icon: <AlertTriangle className="h-4 w-4" />,
    variant: 'destructive',
    alertClass: 'border-harmful text-harmful-foreground bg-harmful/20',
  },
  low: {
    label: 'Safe',
    icon: <ShieldCheck className="h-4 w-4" />,
    variant: 'default',
    alertClass: 'border-safe text-safe-foreground bg-safe/20',
  },
} as const;

export function EmailDisplay({ email }: { email: AnalyzedEmail | null }) {
  const { toast } = useToast();

  if (!email) {
    return (
      <div className="flex h-full items-center justify-center p-4">
        <div className="text-center text-muted-foreground">
          <Mail className="mx-auto h-12 w-12" />
          <p className="mt-2">Select an email to view its content.</p>
        </div>
      </div>
    );
  }

  const config = threatConfig[email.threatLevel];
  const avatarFallback = email.from
    .split(' ')
    .map((n) => n[0])
    .join('');

  const handleActionClick = (action: string) => {
    toast({
      title: 'Action Submitted',
      description: `Your request to "${action}" has been recorded.`,
    });
  };

  return (
    <div className="h-full p-4 md:p-6">
      <Card className="h-full overflow-hidden rounded-lg shadow-none">
        <CardHeader className="border-b p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12 border">
                <AvatarFallback>{avatarFallback || <User />}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-foreground">{email.from}</p>
                <p className="text-sm text-muted-foreground">
                  Subject: {email.subject}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
                <Badge variant={config.variant}>
                  {config.icon}
                  {config.label}
                </Badge>
                <p className="text-xs text-muted-foreground">
                  {new Date().toLocaleDateString()}
                </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="h-[calc(100%-81px)] overflow-y-auto p-0">
          <Alert className={cn('m-4 rounded-lg', config.alertClass)}>
            <config.icon.type {...config.icon.props} className="h-4 w-4" />
            <AlertTitle className="font-semibold">{`AI Analysis: ${config.label}`}</AlertTitle>
            <AlertDescription>{email.reason}</AlertDescription>
          </Alert>

          <div className="p-4 pt-0">
            <Separator className="my-4" />
            <div className="prose prose-sm max-w-none text-foreground">
              <p>{email.body}</p>
            </div>
            <Separator className="my-4" />
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleActionClick('Mark as Safe')}
              >
                <Shield className="mr-2 h-4 w-4" />
                Mark as Safe
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleActionClick('Mark as Phishing')}
              >
                <Flag className="mr-2 h-4 w-4" />
                Mark as Phishing
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleActionClick('Appeal to Admin')}
              >
                <MessageSquareWarning className="mr-2 h-4 w-4" />
                Appeal to Admin
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
