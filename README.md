git# Mail Sentry

Mail Sentry is a web application built with Next.js and Firebase that analyzes emails for potential threats. It uses generative AI to classify emails as "harmful," "spam," or "safe" and provides a detailed analysis for each email.

## Key Features

- **Email Analysis:** Paste the content of an email (sender, subject, and body) or upload an email file to have it analyzed by our AI.
- **Threat Classification:** Emails are categorized as harmful, spam, or safe based on their content.
- **Detailed Reports:** Get a clear explanation of why an email was classified a certain way.
- **User Authentication:** Securely sign up and log in to your account.
- **Analysis History:** Keep a record of all your past analyses to review at any time.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (with App Router)
- **UI:** [React](https://react.dev/), [Tailwind CSS](https://tailwindcss.com/), [ShadCN UI](https://ui.shadcn.com/)
- **Authentication & Database:** [Firebase](https://firebase.google.com/) (Authentication and Firestore)
- **Generative AI:** [Genkit](https://firebase.google.com/docs/genkit) with Google's Gemini models.
- **Deployment:** Firebase App Hosting

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/en) (v18 or later)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/mail-sentry.git
    cd mail-sentry
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up Firebase:**
    - Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
    - Add a web app to your project.
    - Copy the Firebase configuration object and paste it into `src/lib/firebase.ts`.
    - Enable **Email/Password** authentication in the Firebase Authentication section.
    - Set up Firestore by creating a new database in the console.

4.  **Set up environment variables:**
    - Create a `.env.local` file in the root of the project.
    - Add your Genkit AI credentials.

5.  **Run the development server:**
    ```bash
    npm run dev
    ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
.
├── src
│   ├── app         # Next.js App Router pages and layouts
│   ├── ai          # Genkit flows and AI logic
│   ├── components  # Reusable React components (including ShadCN UI)
│   ├── hooks       # Custom React hooks
│   ├── lib         # Utility functions and libraries (including Firebase config)
│   └── types       # TypeScript type definitions
├── public          # Static assets
└── ...             # Configuration files
```

## How It Works

1.  **User Authentication:** Users sign up or log in. Firebase Authentication manages user sessions.
2.  **Email Input:** The user provides an email's content on the main page.
3.  **AI Analysis:** The `analyzeAndSaveEmail` server action sends the email data to a Genkit flow.
4.  **Genkit Flow:** The `analyzeEmailThreatLevel` flow uses a Gemini model to classify the email and generate an overview.
5.  **Save to Firestore:** The analysis results are saved to the user's document in Firestore.
6.  **Display Results:** The results are shown to the user in a dialog, and the analysis is added to their history.
