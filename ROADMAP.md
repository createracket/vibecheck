# Create Racket Roadmap

This document outlines the development plan for the Create Racket application. It's a living document that we can update as we build.

## Recently Completed ✔️

- **Initial Scaffolding**: Set up the Next.js project with basic pages (Home, Login, Signup).
- **Legal Pages**: Created placeholder pages for Terms & Conditions and Privacy Policy and linked them appropriately.
- **LCP Optimization**: Improved image loading performance on marketing pages using the `priority` prop.
- **AI-Powered Onboarding**: Implemented a multi-step onboarding flow for Brands and Musicians with a natural language input option to pre-fill forms.
- **Themed Onboarding Forms**: Created distinct visual themes (colors, buttons) for the Brand and Musician onboarding flows to improve user experience.
- **Enhanced Form UX**: Added time estimates to onboarding sections and improved validation feedback with colored input borders instead of just red text.

## Future Ideas 💡

- **Dashboard Development**: Flesh out the dashboard with real, dynamic data and matching functionality based on user profiles.
- **Profile Pages**: Build out detailed, dynamic profile pages for all users.
- **Accessibility Enhancements**:
  - Offer a downloadable/printable preview of the onboarding forms.
- **Messaging/Connections**: Implement a feature for matched users to connect and communicate.
- **User Authentication**: Add a proper authentication system.

## Go-Live & Infrastructure Plan 🚀

This section outlines the steps to deploy the application and manage production services using Firebase.

### 1. Deploying the Website with Firebase App Hosting

Our project is configured for Firebase App Hosting, making deployment simple.

- **Firebase CLI**: Use `firebase-tools` to manage deployments.
- **Initialization**: Run `firebase init` to connect the local project to a Firebase project in the cloud.
- **Deployment**: Run `firebase deploy` to build and launch the website. Firebase will provide a live URL.
- **Custom Domain**: Connect a custom domain through the Firebase Console for a professional URL.

### 2. Hosting Images & Media with Firebase Storage

Firebase Storage is a scalable solution for managing all application images and user-uploaded content.

- **Enable Storage**: Activate Firebase Storage in the Firebase Console.
- **Set Security Rules**: Configure security rules to control access. A good starting point is allowing public reads and restricting writes to authenticated users.
- **Upload Content**: Manually upload static assets via the console or use the Firebase SDK to handle dynamic user uploads within the app.

### 3. Handling Emails with Firebase Extensions

Firebase Extensions allow for easy integration with third-party email services for sending transactional emails (e.g., welcome emails, notifications).

- **Choose a Provider**: Select an email service like SendGrid or Resend and create an account.
- **Install Extension**: Find and install an email extension (e.g., "Trigger Email") from the Firebase Extensions marketplace.
- **Configure**: Follow the setup instructions, providing the necessary API keys from your email provider.
- **Trigger Emails**: Send emails from the application by writing new documents to a specified Firestore collection, which the extension will automatically process.
