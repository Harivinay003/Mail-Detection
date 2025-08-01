'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ShieldCheck, FileUp, CornerDownLeft } from 'lucide-react';

interface WelcomeTourProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onClose: () => void;
}

export function WelcomeTour({ open, onOpenChange, onClose }: WelcomeTourProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-primary" />
            Welcome to Mail Sentry!
          </DialogTitle>
          <DialogDescription>
            Your personal AI assistant for email security. Here’s a quick guide to get you started.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-2 text-sm">
          <div className="flex items-start gap-3">
            <CornerDownLeft className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
            <div>
              <h3 className="font-semibold">Analyze Email Content</h3>
              <p className="text-muted-foreground">
                Paste the sender, subject, and body of any email into the input fields below.
              </p>
            </div>
          </div>
           <div className="flex items-start gap-3">
            <FileUp className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
            <div>
              <h3 className="font-semibold">Upload Email Files</h3>
              <p className="text-muted-foreground">
                Alternatively, you can upload an email file (e.g., .eml, .txt, .pdf, .docx) directly.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
            <div>
              <h3 className="font-semibold">Get Instant Analysis</h3>
              <p className="text-muted-foreground">
                Click "Analyze Email," and our AI will assess whether the email is safe, spam, or harmful, providing a detailed explanation.
              </p>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={onClose}>Get Started</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
