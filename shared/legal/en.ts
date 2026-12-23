import type { LegalContent } from './types';

const en: LegalContent = {
  lastUpdatedLabel: 'Last updated',
  lastUpdated: '23 December 2026',
  backToHome: 'Back to home',
  questionsTitle: 'Questions?',
  questionsText: 'Write to us at info@carmarket365.com and we will reply as soon as we can.',
  contactButton: 'Contact us',
  cookieSettingsButton: 'Cookie settings',

  privacy: {
    title: 'Privacy Policy',
    subtitle: 'What personal data CarMarket365 collects, why, who receives it and what your rights are.',
    sections: [
      {
        title: '1. Who is responsible for your data',
        paragraphs: [
          'The website carmarket365.com and the CarMarket365 apps are operated by Car Market 365 LLC, 30 N Gould St Ste N, Sheridan, WY 82801, United States (registration number 2026-002070923). We are the controller of the personal data described in this policy.',
          'For any privacy question or request, write to info@carmarket365.com.',
        ],
      },
      {
        title: '2. What data we collect',
        items: [
          'Account: name, email address, password (stored only as a one-way hash), and optionally phone number and profile photo. If you sign in with Google or Apple, we receive your name, email address and, for Google, your profile photo.',
          'Dealer accounts: business name, tax number, business address, city, contact person and phone number.',
          'Listings: vehicle details, price, photos, city and the contact details you choose to show.',
          'Messages and enquiries: messages you exchange with other users, and enquiries you send about a listing (name, email, phone, message).',
          'Activity: saved cars, search alerts, listings you viewed, and your language and notification settings.',
          'Technical data: IP address, browser and device type, the page that sent you to a listing, and your approximate country and city, recorded when you view a listing or send an enquiry. We remove the IP address and browser details from these records after 90 days.',
          'App only: a push-notification token, so we can tell you about new messages.',
          'Analytics: only if you accept cookies, Google Analytics records which pages are visited, the device type and approximate location (see the Cookie Policy).',
        ],
      },
      {
        title: '3. Why we use it, and on what legal basis',
        items: [
          'To run your account, publish your listings, deliver messages and send emails you need (for example password reset or new-message alerts). Basis: performing our contract with you.',
          'To keep the platform safe: spam and bot protection with Google reCAPTCHA, limiting login attempts, investigating reports of fraud and abuse. Basis: our legitimate interest in a safe marketplace.',
          'To show sellers how their listings perform (number of views, saves and enquiries) and to fix errors. Basis: our legitimate interest.',
          'To measure website use with Google Analytics, and to send marketing emails. Basis: your consent, which you can withdraw at any time.',
          'To meet legal obligations, for example answering lawful requests from authorities. Basis: legal obligation.',
        ],
      },
      {
        title: '4. What is public',
        paragraphs: [
          'When you publish a listing, other visitors can see the vehicle details, photos, price, city and the seller name (or dealer name). Your phone number is shown on your listing when a visitor clicks "Show". Your email address is never shown publicly. Dealer profiles show the business name, address and contact details the dealer provides.',
        ],
      },
      {
        title: '5. Who receives your data',
        paragraphs: ['We do not sell personal data. We share it only with service providers who process it on our behalf:'],
        table: {
          head: ['Provider', 'What for', 'Location'],
          rows: [
            ['Vercel Inc.', 'Hosting the website', 'USA and worldwide edge network'],
            ['Railway Corp.', 'Application servers and database', 'USA / EU'],
            ['Amazon Web Services', 'Storing listing and profile photos', 'Stockholm, Sweden (EU)'],
            ['Resend Inc.', 'Sending emails', 'USA'],
            ['Google LLC', 'reCAPTCHA spam protection, Google sign-in, and Google Analytics (only with your consent)', 'USA'],
            ['Apple Inc.', 'Sign in with Apple (iPhone app)', 'USA'],
            ['Expo (650 Industries Inc.)', 'Push notifications in the apps', 'USA'],
            ['Functional Software Inc. (Sentry)', 'Error reports, so we can fix bugs', 'USA / EU'],
          ],
        },
        after: [
          'Some of these providers are in the United States. Where data leaves your country, we rely on the providers\u2019 data processing terms, which include the EU Standard Contractual Clauses or equivalent safeguards.',
          'We may also disclose data when the law requires it, or to protect users against fraud.',
        ],
      },
      {
        title: '6. How long we keep it',
        items: [
          'Account, listings and messages: for as long as your account exists.',
          'When you delete your account, we delete your profile, listings, photos, saved cars, search alerts and conversations straight away. Enquiries you sent stay with the seller with your name and contact details removed.',
          'IP address and browser details on listing views and enquiries: removed after 90 days.',
          'Backups are overwritten in the normal backup cycle.',
        ],
      },
      {
        title: '7. Your rights',
        paragraphs: ['You have the right to:'],
        items: [
          'access your data and receive a copy (private users can download it from their dashboard);',
          'correct inaccurate data (most of it you can edit yourself in your profile);',
          'have your data deleted (at carmarket365.com/delete-account or in the app);',
          'restrict or object to processing based on our legitimate interest;',
          'receive your data in a portable format;',
          'withdraw consent at any time, for example through "Cookie settings" at the bottom of every page or the unsubscribe link in marketing emails;',
          'complain to a data protection authority: in North Macedonia the Personal Data Protection Agency (www.azlp.mk), in Albania the Information and Data Protection Commissioner (www.idp.al), or the authority in the country where you live.',
        ],
        after: ['Write to info@carmarket365.com to use any of these rights. We answer within one month.'],
      },
      {
        title: '8. Security',
        paragraphs: [
          'All connections to CarMarket365 are encrypted (HTTPS). Passwords are stored only as one-way hashes, access to the database is limited to the people who run the service, and login attempts are rate-limited. No system is perfectly secure; if a breach affects you, we will tell you and the authorities as the law requires.',
        ],
      },
      {
        title: '9. Children',
        paragraphs: ['CarMarket365 is not intended for people under 18, and they may not create an account.'],
      },
      {
        title: '10. Changes to this policy',
        paragraphs: [
          'When we change this policy we update the date at the top. If the change is significant, we will tell registered users by email before it takes effect.',
        ],
      },
    ],
  },

  cookies: {
    title: 'Cookie Policy',
    subtitle: 'Which cookies and similar technologies CarMarket365 uses, and how you control them.',
    sections: [
      {
        title: '1. What cookies are',
        paragraphs: [
          'Cookies are small files a website stores in your browser. We also use your browser\u2019s local storage, which works in a similar way. Both are covered by this policy.',
        ],
      },
      {
        title: '2. Necessary cookies (always on)',
        paragraphs: ['These are needed for the site to work and to keep it secure, so they do not need your consent:'],
        table: {
          head: ['Name', 'Set by', 'Purpose', 'Kept for'],
          rows: [
            ['access_token', 'CarMarket365', 'Keeps you signed in', '90 days, or until you sign out'],
            ['_GRECAPTCHA', 'Google reCAPTCHA', 'Tells people and spam bots apart on forms', '6 months'],
            ['carmarket365_cookie_consent (local storage)', 'CarMarket365', 'Remembers your cookie choice', 'Until you change it'],
            ['selectedLanguage (local storage)', 'CarMarket365', 'Remembers your language', 'Until you clear it'],
            ['cm365_geo (local storage)', 'CarMarket365', 'Remembers your country, to pick the right language', '24 hours'],
            ['cm365_token, cm365_user (local storage)', 'CarMarket365', 'Your sign-in session', 'Until you sign out'],
            ['Other cm365_ and carmarket365_ items (local storage)', 'CarMarket365', 'Saved cars before you sign in, an unfinished listing draft, and how often we have shown a pop-up', 'Until you clear them'],
          ],
        },
      },
      {
        title: '3. Analytics cookies (only if you accept)',
        paragraphs: ['If you click "Accept", we load Google Analytics to understand how the site is used:'],
        table: {
          head: ['Name', 'Set by', 'Purpose', 'Kept for'],
          rows: [
            ['_ga', 'Google Analytics', 'Tells visits from the same browser apart', '2 years'],
            ['_ga_<ID>', 'Google Analytics', 'Keeps the state of your current visit', '2 years'],
          ],
        },
        after: [
          'Google Analytics records the pages visited, the device and browser type and an approximate location. Google processes this data in the United States. If you click "Decline", Google Analytics is not loaded at all.',
        ],
      },
      {
        title: '4. No advertising cookies',
        paragraphs: ['We do not use advertising, remarketing or social-media tracking cookies.'],
      },
      {
        title: '5. Changing your choice',
        items: [
          'Click "Cookie settings" at the bottom of any page to see the cookie banner again and change your choice. If you withdraw consent, we stop Google Analytics and delete its cookies.',
          'You can also block or delete cookies in your browser settings. If you block necessary cookies, signing in will not work.',
        ],
      },
    ],
  },

  terms: {
    title: 'Terms of Service',
    subtitle: 'The rules for using CarMarket365. Please read them before you create an account or publish a listing.',
    sections: [
      {
        title: '1. Who we are and what these terms cover',
        paragraphs: [
          'CarMarket365 is operated by Car Market 365 LLC, 30 N Gould St Ste N, Sheridan, WY 82801, United States. These terms apply to the website carmarket365.com and the CarMarket365 apps. By using CarMarket365 you accept these terms and our Privacy Policy.',
        ],
      },
      {
        title: '2. What CarMarket365 is',
        paragraphs: [
          'CarMarket365 is an online marketplace where private sellers and dealers advertise vehicles and buyers contact them. Buying, browsing and posting listings are free.',
          'We are not a party to any sale. We do not own, inspect or guarantee the vehicles, and we do not check every listing before it is published. The contract for a vehicle is made directly between the buyer and the seller.',
        ],
      },
      {
        title: '3. Your account',
        items: [
          'You must be at least 18 years old to create an account.',
          'Give accurate information and keep it up to date.',
          'Keep your password secret. You are responsible for what happens in your account.',
          'Dealer features are available after we approve the dealer account. We may refuse an application, for example if the business details cannot be confirmed.',
        ],
      },
      {
        title: '4. Rules for listings',
        paragraphs: ['When you publish a listing, you confirm that:'],
        items: [
          'the vehicle exists, is available and you have the right to sell it;',
          'the description, price, mileage, condition and history are true and not misleading;',
          'you took the photos yourself or have permission to use them.',
        ],
        after: [
          'Not allowed: stolen vehicles or vehicles with false documents; altered mileage; fake or duplicate listings; content that is illegal, offensive or discriminatory; spam, and adverts for anything other than vehicles.',
        ],
      },
      {
        title: '5. Your content',
        paragraphs: [
          'You keep ownership of the photos and texts you upload. You give us a free, non-exclusive, worldwide licence to store, display, resize and watermark them, and to show them on CarMarket365 and in links and previews of your listing, for as long as the listing is online and for a short period afterwards in backups.',
        ],
      },
      {
        title: '6. Messages and contact',
        paragraphs: [
          'Use messages and the contact details you see only to talk about the vehicle in question. Spam, harassment and attempts to move people to fake payment or delivery services are forbidden.',
        ],
      },
      {
        title: '7. Safety',
        paragraphs: [
          'See the vehicle in person, check its documents and never pay a deposit to someone you have not met. Our Safety Tips page explains how to recognise common scams.',
        ],
      },
      {
        title: '8. Reports and removal',
        paragraphs: [
          'You can report a listing, a user or a message to info@carmarket365.com. We review every report and reply. We may remove content or suspend an account that breaks these terms or the law. Where possible we tell you why, and you can reply to contest the decision.',
        ],
      },
      {
        title: '9. Availability',
        paragraphs: [
          'We work to keep CarMarket365 available, but we cannot promise it will always run without interruption. We may change or stop features, and maintenance may cause short downtime.',
        ],
      },
      {
        title: '10. Liability',
        paragraphs: [
          'CarMarket365 is provided "as is". We are not responsible for the content of listings, for the vehicles, or for transactions and disputes between users. Nothing in these terms limits liability that cannot be limited by law, including for intent or gross negligence, or your rights as a consumer.',
        ],
      },
      {
        title: '11. Ending your use',
        paragraphs: [
          'You can delete your account at any time at carmarket365.com/delete-account or in the app. We may close accounts that seriously or repeatedly break these terms.',
        ],
      },
      {
        title: '12. Changes',
        paragraphs: [
          'We may update these terms. The date at the top shows the latest version. We will tell registered users about significant changes by email before they take effect.',
        ],
      },
      {
        title: '13. Applicable law',
        paragraphs: [
          'These terms are governed by the laws of the State of Wyoming, USA. If you are a consumer, you keep the protection of the mandatory laws of the country where you live and can bring a claim before the courts there.',
        ],
      },
    ],
  },

  accessibility: {
    title: 'Accessibility Statement',
    subtitle: 'How accessible CarMarket365 is, what we know still needs work, and how to tell us about problems.',
    sections: [
      {
        title: '1. Our goal',
        paragraphs: [
          'We want everyone to be able to buy and sell vehicles on CarMarket365. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA.',
        ],
      },
      {
        title: '2. What we have done',
        items: [
          'The site can be used with a keyboard, and the focused element is visible.',
          'Buttons, menus and form fields have names that screen readers announce.',
          'Our own images have text descriptions.',
          'Text colours were checked against the WCAG contrast minimum.',
          'The site works in Macedonian, Albanian and English, and text can be enlarged with the browser zoom.',
        ],
        after: ['We checked the main pages with the automated tool axe in December 2026 and fixed the problems it found.'],
      },
      {
        title: '3. Known limitations',
        items: [
          'Photos uploaded by sellers usually have no detailed description.',
          'Automated tools do not find every problem, and we have not yet had the site tested by people who use assistive technology.',
        ],
      },
      {
        title: '4. Tell us about a problem',
        paragraphs: [
          'If something on CarMarket365 is hard to use, write to info@carmarket365.com. Tell us the page and what went wrong. We aim to reply within 5 working days and, if we cannot fix it quickly, to help you another way.',
        ],
      },
    ],
  },
};

export default en;
