'use client';

import { useState, useRef } from 'react';
import { Bot, User, CornerDownLeft, Loader2, FileUp } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { analyzeSingleEmail } from '@/app/actions';
import type { AnalyzeEmailThreatLevelOutput } from '@/ai/flows/analyze-email-threat-level';
import { Header } from '@/components/layout/header';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

type Message = {
  role: 'user' | 'bot';
  content: string | AnalyzeEmailThreatLevelOutput;
};

const threatConfig = {
  high: {
    label: 'High Threat',
    variant: 'destructive',
    alertClass: 'border-destructive/50 text-destructive',
  },
  medium: {
    label: 'Medium Threat',
    variant: 'destructive',
    alertClass: 'border-harmful text-harmful-foreground bg-harmful/20',
  },
  low: {
    label: 'Safe',
    variant: 'default',
    alertClass: 'border-safe text-safe-foreground bg-safe/20',
  },
} as const;

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputSender, setInputSender] = useState('');
  const [inputSubject, setInputSubject] = useState('');
  const [inputBody, setInputBody] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setInputBody(content);
      };
      reader.readAsText(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputBody.trim()) return;

    const userMessageContent = `Sender: ${inputSender}\nSubject: ${inputSubject}\nBody: ${inputBody}`;
    const newMessages: Message[] = [
      ...messages,
      { role: 'user', content: userMessageContent },
    ];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const analysis = await analyzeSingleEmail({
        sender: inputSender,
        subject: inputSubject,
        body: inputBody,
      });
      setMessages([...newMessages, { role: 'bot', content: analysis }]);
    } catch (error) {
      console.error('Analysis failed:', error);
      const errorMessage: Message = {
        role: 'bot',
        content: {
          threatLevel: 'high',
          reason: 'There was an error analyzing this email. Please be cautious.',
        },
      };
      setMessages([...newMessages, errorMessage]);
    }

    setInputSender('');
    setInputSubject('');
    setInputBody('');
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-screen w-full font-sans bg-background">
      <Header />
      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={cn(
                'flex items-start gap-4',
                message.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.role === 'bot' && (
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-primary" />
                </div>
              )}

              <div
                className={cn(
                  'max-w-lg rounded-xl p-4',
                  message.role === 'user'
                    ? 'bg-primary/10 text-primary-foreground'
                    : 'bg-card text-card-foreground border'
                )}
              >
                {typeof message.content === 'string' ? (
                  <pre className="whitespace-pre-wrap font-sans text-sm">{message.content}</pre>
                ) : (
                  <div className="space-y-3">
                    <Badge variant={threatConfig[message.content.threatLevel].variant}>
                      {threatConfig[message.content.threatLevel].label}
                    </Badge>
                    <p className="text-sm">{message.content.reason}</p>
                  </div>
                )}
              </div>

              {message.role === 'user' && (
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <User className="w-6 h-6 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-start gap-4 justify-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Bot className="w-6 h-6 text-primary" />
              </div>
              <div className="max-w-lg rounded-xl p-4 bg-card border flex items-center">
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                <p className="text-sm">Analyzing...</p>
              </div>
            </div>
          )}
        </div>
      </main>
      <footer className="border-t bg-background p-4">
        <div className="max-w-4xl mx-auto">
          <Card>
            <form onSubmit={handleSubmit}>
              <CardHeader>
                <CardTitle>Analyze a new email</CardTitle>
                <CardDescription>
                  Enter the sender, subject, and body of the email you want to analyze. You can also upload a file.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <Input
                  value={inputSender}
                  onChange={(e) => setInputSender(e.target.value)}
                  placeholder="From: security-alert@yourbank.com"
                  className="w-full"
                />
                 <Input
                  value={inputSubject}
                  onChange={(e) => setInputSubject(e.target.value)}
                  placeholder="Subject: Security Alert: Unusual Sign-In Detected"
                  className="w-full"
                />
                <Textarea
                  value={inputBody}
                  onChange={(e) => setInputBody(e.target.value)}
                  placeholder="Paste the email body here or upload a file..."
                  className="w-full min-h-[120px]"
                  required
                />
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                  accept=".txt,.eml"
                />
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isLoading}
                >
                  <FileUp className="mr-2 h-4 w-4" />
                  Upload File
                </Button>
                <Button type="submit" disabled={isLoading || !inputBody.trim()}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <CornerDownLeft className="mr-2 h-4 w-4" />
                      Analyze Email
                    </>
                  )}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </div>
      </footer>
    </div>
  );
}
