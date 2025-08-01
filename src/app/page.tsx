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
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import * as pdfjs from 'pdfjs-dist';
import mammoth from 'mammoth';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

type Message = {
  role: 'user' | 'bot';
  content: string | AnalyzeEmailThreatLevelOutput;
};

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

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputSender, setInputSender] = useState('');
  const [inputSubject, setInputSubject] = useState('');
  const [inputBody, setInputBody] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    if (file.type === 'application/pdf') {
      reader.onload = async (e) => {
        try {
          const typedarray = new Uint8Array(e.target?.result as ArrayBuffer);
          const pdf = await pdfjs.getDocument(typedarray).promise;
          let text = '';
          for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            text += content.items.map((item: any) => item.str).join(' ');
          }
          setInputBody(text);
        } catch (error) {
          console.error('Error parsing PDF:', error);
          alert('Failed to parse PDF file.');
        }
      };
      reader.readAsArrayBuffer(file);
    } else if (file.name.endsWith('.docx')) {
       reader.onload = async (e) => {
        try {
          const arrayBuffer = e.target?.result as ArrayBuffer;
          const result = await mammoth.extractRawText({ arrayBuffer });
          setInputBody(result.value);
        } catch (error) {
          console.error('Error parsing DOCX:', error);
          alert('Failed to parse DOCX file.');
        }
      };
      reader.readAsArrayBuffer(file);
    } else {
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
    const userMessage: Message = { role: 'user', content: userMessageContent };
    
    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setIsLoading(true);

    try {
      const analysis = await analyzeSingleEmail({
        sender: inputSender,
        subject: inputSubject,
        body: inputBody,
      });
      setMessages((currentMessages) => [...currentMessages, { role: 'bot', content: analysis }]);
    } catch (error) {
      console.error('Analysis failed:', error);
      const errorMessage: Message = {
        role: 'bot',
        content: {
          classification: 'harmful',
          overview: 'There was an error analyzing this email. Please be cautious.',
        },
      };
      setMessages((currentMessages) => [...currentMessages, errorMessage]);
    }

    setInputSender('');
    setInputSubject('');
    setInputBody('');
    setIsLoading(false);
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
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
                    <Badge variant={classificationConfig[message.content.classification].variant}>
                      {classificationConfig[message.content.classification].label}
                    </Badge>
                    <p className="text-sm">{message.content.overview}</p>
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
                  accept=".txt,.eml,.pdf,.docx"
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
