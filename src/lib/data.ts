import type { Email } from '@/types';

// This data is no longer used in the application but is kept for reference.
export const mails: Email[] = [
  {
    id: '1',
    from: 'security-alert@yourbank.com',
    subject: 'Security Alert: Unusual Sign-In Detected',
    body: 'Dear Customer, We detected a new sign-in to your account from an unrecognized device. If this was you, you can ignore this email. If this was not you, please click here to secure your account immediately: http://yourbank-secure-login.com/auth',
  },
  {
    id: '2',
    from: 'prince.abdul@royal-inbox.net',
    subject: 'URGENT BUSINESS PROPOSAL - CONFIDENTIAL',
    body: 'Greetings of the day. I am a royal prince in need of assistance to move a large sum of money. I will offer you a large percentage for your help. Please provide your bank account details and a small processing fee to begin. Your urgent response is awaited.',
  },
  {
    id: '3',
    from: 'promotions@shopmania.biz',
    subject: '🎉 90% OFF EVERYTHING! Your Lucky Day! 🎉',
    body: 'CONGRATULATIONS! You have been selected for our exclusive 90% off sale. CLICK NOW to claim your prize. This offer is valid for the next 10 minutes only! Do not miss out! http://sh0pman1a.net/claim-prize',
  },
  {
    id: '4',
    from: 'jane.doe@example.com',
    subject: 'Meeting notes from today',
    body: 'Hi team, Here are the notes from our strategy meeting today. Please review the action items and let me know if you have any questions. Thanks, Jane',
  },
  {
    id: '5',
    from: 'support@cloudservice.com',
    subject: '[Action Required] Verify Your Account Now!',
    body: 'Your storage is almost full. To avoid service interruption, you must verify your account. Please log in using the link below to confirm your details and upgrade your plan. Failure to do so in 24 hours will result in account suspension. Link: http://cloudservice-verify.io/login',
  },
  {
    id: '6',
    from: 'hr@bigcorp.com',
    subject: 'Your Application for Software Engineer at BigCorp',
    body: 'Dear Applicant, Thank you for your interest in the Software Engineer role at BigCorp. We have received your application and our team is currently reviewing it. We will be in touch shortly regarding the next steps. Best regards, The BigCorp Hiring Team',
  },
];
