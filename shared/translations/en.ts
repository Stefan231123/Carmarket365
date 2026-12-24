import { TranslationStrings } from '../translations';

export const enTranslations: TranslationStrings = {
  a11y: {
    back: 'Back',
    close: 'Close',
    send: 'Send',
    messenger: 'Messages',
    shareOnFacebook: 'Share on Facebook',
    shareOnX: 'Share on X',
    listView: 'List view',
    gridView: 'Grid view',
  },
  faq: {
    title: 'Frequently asked questions',
    subtitle: 'Find answers to common questions about buying, selling, safety and using CarMarket365.',
    searchPlaceholder: 'Search the FAQ...',
  },
  deleteAccount: {
    title: 'Delete account and data',
    subtitle: 'Permanently delete your CarMarket365 account and all associated data.',
    backToHome: 'Back to home',
    whatDeleted: {
      title: 'What will be deleted',
      profile: 'Your account profile (name, email, phone number)',
      listings: 'All your vehicle listings and their photos',
      favorites: 'Your saved cars and search history',
      messages: 'All messages and enquiries',
      location: 'Location data linked to your account',
      sessions: 'Sign-in sessions on all devices',
      permanent: 'This is permanent and cannot be undone.',
    },
    deletedTitle: 'Account deleted',
    deletedText: 'Your account and all associated data have been permanently deleted.',
    returnHome: 'Back to home',
    deleteYourAccount: 'Delete your account',
    loggedInAs: 'You are signed in as',
    loggedInText: 'You can delete your account and all data right now.',
    deleting: 'Deleting account...',
    deleteNow: 'Permanently delete my account',
    confirmFirst: 'Are you sure you want to permanently delete your account and ALL its data? This cannot be undone.',
    confirmFinal: 'FINAL WARNING: this permanently deletes your account, all your listings, photos, saved cars and messages. Continue?',
    deleteFailed: 'The account could not be deleted. Please try again or email',
    chooseMethod: 'Choose one of the options below to delete your account and data.',
    option1: {
      title: 'Option 1: Sign in and delete instantly',
      text: 'Sign in to delete your account and all its data straight away.',
      button: 'Sign in to delete account',
    },
    option2: {
      title: 'Option 2: Send a deletion request',
      text: 'If you can\'t access your account, enter its email address. We\'ll verify the request and delete the account within 30 days.',
      emailLabel: 'Email address of your account',
      emailPlaceholder: 'your@email.com',
      reasonLabel: 'Reason (optional)',
      reasonPlaceholder: 'Tell us why you\'re leaving (optional)',
      submit: 'Send deletion request',
      sentTitle: 'Request sent',
      sentText: 'We\'ve received your request and will delete the account within 30 days. A confirmation will be sent to',
    },
    requestFailed: 'The request could not be sent. Please try again or email',
    option3: {
      title: 'Option 3: Email us',
      text: 'Send an email with the subject "Account deletion request" and the email address of your account to',
    },
    retention: {
      title: 'Data retention',
      immediate: 'Deletions by signed-in users take effect immediately.',
      requests: 'Deletion requests are processed within 30 days.',
      analytics: 'Anonymous analytics data may be kept to improve the service.',
      legal: 'Records required by law may be kept for the minimum required period.',
      backups: 'Backup copies are removed within 90 days.',
    },
  },
  advancedSearch: {
    activeFilters: 'Active filters',
    bodyColor: 'Exterior color',
    bodyType: 'Body type',
    clearAll: 'Clear all',
    condition: 'Condition',
    euroEmission: 'Emission class',
    filterHint: 'Tip: use specific filters to narrow down your results',
    fuelType: 'Fuel type',
    fullServiceHistory: 'Full service history',
    guarantee: 'Warranty',
    hadAccident: 'Accident history',
    interiorColor: 'Interior color',
    location: 'Location',
    make: 'Make',
    mileageFrom: 'Mileage from',
    mileageTo: 'Mileage to',
    model: 'Model',
    nonSmoking: 'Non-smoking vehicle',
    onlyWithImages: 'With photos only',
    paintWork: 'Paint type',
    powerFrom: 'Horsepower from',
    powerTo: 'Horsepower to',
    previousOwners: 'Previous owners',
    priceFrom: 'Price from',
    priceTo: 'Price to',
    radius: 'Radius',
    searchTerm: 'Search',
    seller: 'Seller',
    transmission: 'Transmission',
    upholstery: 'Upholstery',
    yearFrom: 'Year from',
    yearTo: 'Year to',
    carFound: 'car found',
    carsFound: 'cars found',
    endOfResults: 'You\'ve seen all available cars',
    loadMore: 'Load more cars',
    loadingMore: 'Loading more cars...',
    noResults: 'No cars found',
    noResultsDescription: 'Try adjusting your filters or widening your search.',
    page: 'Page',
    popularSearches: 'Popular:',
    searchError: 'Search error',
    searching: 'Searching...',
    sortByDate: 'Date added',
    sortByMileage: 'Mileage',
    sortByPrice: 'Price',
    sortByYear: 'Year',
    suggestion1: 'Remove some filters',
    suggestion2: 'Widen the price range',
    suggestion3: 'Increase the location radius',
    suggestions: 'Suggestions:',
  },
  messenger: {
    backToConversations: 'Back to conversations',
    openFullMessages: 'Open all messages',
    title: 'Messages',
    empty: 'No conversations yet. Message a seller from a listing to start one.',
    messageTo: 'Message {name}',
    seller: 'seller',
    toLabel: 'To',
    writeMessage: 'Write your message…',
    sendToSeller: 'Send to seller',
    viewAll: 'View all conversations',
    typeMessage: 'Type a message…',
    conversation: 'Conversation',
    selectConversation: 'Select a conversation',
    user: 'User',
    opener: "Hi, I'm interested in your {title}. Is it still available?",
  },
  brand: {
    name: 'CarMarket365'
  },
  contact: {
    backToHome: 'Back to home',
    title: 'Contact us',
    subtitle: 'We\'re here to help. Get in touch with any questions or for support.',
    mainTitle: 'How can we help?',
    mainDescription: 'Our team is here to answer your questions and help you.',
    contactOverview: 'Whether you need help buying a car, have questions about selling, or want to know more about CarMarket365, email us and we\'ll get back to you.',
    emailSupport: {
      title: 'Email support',
      generalInquiries: 'General inquiries',
    },
    form: {
      title: 'Send us a message',
      subtitle: 'Fill in the form below and we\'ll reply as soon as possible.',
      inquiryType: {
        label: 'Inquiry type',
        placeholder: 'Choose an inquiry type',
        options: {
          buying: 'Buying a car',
          selling: 'Selling a car',
          financing: 'Financing',
          dealer: 'Dealer services',
          support: 'Technical support',
          other: 'Other',
        },
      },
      required: '*',
      fields: {
        fullName: 'Full name',
        email: 'Email',
        phone: 'Phone',
        subject: 'Subject',
        message: 'Message',
      },
      placeholders: {
        name: 'Your name',
        email: 'your.email@example.com',
        phone: '+389 XX XXX XXX',
        subject: 'Briefly describe your question',
        message: 'Describe your question or request in detail...',
      },
      submitButton: 'Send message',
      disclaimer: 'By sending this form, you agree to our Terms of Service and Privacy Policy.',
    },
    success: {
      title: 'Message sent!',
      message: 'Thank you for contacting us. We\'ll reply within 24 hours.',
    },
    quickHelp: {
      title: 'Quick help',
      subtitle: 'Find quick answers to common questions',
      options: {
        buyingGuide: {
          title: 'Buying guide',
          description: 'Learn how to buy a car on our platform',
        },
        sellingGuide: {
          title: 'Selling guide',
          description: 'Find out how to sell your car',
        },
        faq: {
          title: 'Frequently asked questions',
          description: 'Find answers to common questions',
        },
        safetyTips: {
          title: 'Safety tips',
          description: 'Important tips for a safe transaction',
        },
      },
    },
    phone: 'Phone',
    email: 'Email',
    address: 'Address'
  },
  common: {
    backToHome: 'Back to home',
    saving: 'Saving…',
    noImages: 'No images available',
    tryAgain: 'Try again',
    loading: 'Loading...',
    error: 'Error',
    retry: 'Retry',
    close: 'Close',
    cancel: 'Cancel',
    confirm: 'Confirm',
    continue: 'Continue',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    search: 'Search',
    filter: 'Filter',
    clear: 'Clear',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    add: 'Add',
    view: 'View',
    contact: 'Contact',
    phone: 'Phone',
    email: 'Email',
    location: 'Location',
    price: 'Price',
    currency: 'EUR',
    year: 'Year',
    make: 'Make',
    model: 'Model',
    mileage: 'Mileage',
    condition: 'Condition',
    features: 'Features',
    description: 'Description',
    images: 'Images',
    seller: 'Seller',
    dealer: 'Dealer',
    private: 'Private',
    yes: 'Yes',
    no: 'No',
    all: 'All',
    menu: 'Menu',
    new: 'New',
    certified: 'Certified',
    vehicle: 'Vehicle',
    message: 'Message',
    default: 'Default',
    secondary: 'Secondary',
    outline: 'Outline',
    ghost: 'Ghost',
    link: 'Link',
    destructive: 'Destructive',
    small: 'Small',
    large: 'Large',
    option: 'Option',
    sending: 'Sending...',
    processing: 'Processing...',
    errorLoadingImage: 'Error loading image',
  
    ascending: 'Ascending',
  
    descending: 'Descending',
    eg: 'e.g.',
  },

  // Forms - validation, labels, placeholders, actions
  forms: {
    errors: {
      sendFailed: 'Failed to send the message. Please try again.',
    },
    validation: {
      passwordMinLength: 'Password must be at least 8 characters',
      passwordMismatch: 'Passwords do not match',
      nameRequired: 'Name is required',
      emailRequired: 'Email is required',
      emailInvalid: 'Please enter a valid email',
      phoneRequired: 'Phone number is required',
      messageRequired: 'Message is required',
      loanAmountRequired: 'Loan amount is required',
      annualIncomeRequired: 'Annual income is required',
      creditScoreRequired: 'Credit rating is required',
      employmentStatusRequired: 'Employment status is required',
      yearsAtJobRequired: 'Current job tenure is required',
      monthlyExpensesRequired: 'Monthly expenses are required',
      makeRequired: 'Make is required',
      modelRequired: 'Model is required',
      yearRequired: 'Year required',
      yearInvalid: 'Invalid year',
      mileageRequired: 'Mileage required',
      mileageNegative: 'Mileage cannot be negative',
      dateRequired: 'Please select a date',
      timeRequired: 'Please select a time',
    },
    labels: {
      fullName: 'Full Name',
      email: 'Email',
      phone: 'Phone number',
      message: 'Message',
    },
    placeholders: {
      egFiftyThousand: 'e.g. 50.000 km',
      enterFullName: 'Enter your full name',
      enterEmail: 'Enter your email',
      enterPhone: 'Enter your Phone number',
      contactMessage: 'Hello, I am interested in the {ar} {make} {model}. Please contact me for more details.',
    },
    actions: {
      sendMessage: 'Send Message',
    },
  },

  // Modals - titles, descriptions, success messages
  modals: {
    badges: {
      new: 'New',
      certified: 'Certified',
      financing: 'Financing available',
      warrantyIncluded: 'Warranty included',
    },
    share: {
      close: 'Close',
      copyLink: 'Copy link',
      description: 'Share this listing with friends and family',
      facebook: 'Facebook',
      linkCopied: 'Link copied!',
      linkCopiedToClipboard: 'Link copied to the clipboard',
      shareOnWhatsApp: 'Share on WhatsApp',
      shareViaEmail: 'Share by email',
      title: 'Share this car',
      twitter: 'X (Twitter)',
    },
    contactCar: {
      title: 'Contact Seller',
      description: 'Send message about this car',
      successTitle: 'Message sent successfully!',
      successDescription: 'Your message has been sent to the seller. They will contact you soon.',
    },
    financing: {
      title: 'Get Pre-Approval for Financing',
      description: 'Get pre-approved for auto financing in minutes',
      badges: {
        financingAvailable: 'Financing Available',
      },
      employmentStatus: {
        retired: 'Retired',
        student: 'Student',
        unemployed: 'Unemployed',
      },
      financialInformation: 'Financial Information',
      desiredLoanAmount: 'Desired Loan Amount',
    },
    scheduleTestDrive: {
      title: 'Schedule Test Drive',
      description: 'Book an appointment to test drive this vehicle',
      badge: 'Test Drive Available',
      success: {
        title: 'Test Drive Scheduled!',
        description: 'Your test drive request has been sent to the seller. They will contact you to confirm the appointment.',
      },
    },
    tradeIn: {
      title: 'Trade-In Estimator',
      description: 'Get an instant estimate of your current vehicle trade-in value',
      tabs: {
        vehicleInfo: 'Vehicle Information',
        condition: 'Condition',
        results: 'Results'
      },
      form: {
        options: {
          condition: {
            excellent: 'Excellent',
            good: 'Good',
            fair: 'Fair',
            poor: 'Poor'
          },
          accident: {
            none: 'No accidents',
            minor: 'Minor accident',
            major: 'Major accident',
            multiple: 'Multiple accidents'
          },
          serviceHistory: {
            complete: 'Complete of service history',
            partial: 'Partial of service history',
            none: 'No of service history'
          },
          modifications: {
            none: 'No modifications',
            minor: 'Minor modifications',
            major: 'Major modifications'
          }
        }
      },
      results: {
        title: 'Your Trade-In Estimate',
        estimatedValue: 'Estimated Trade-In Value',
        range: 'Range',
        confidence: 'Confidence Level',
        confidenceLevels: {
          high: 'High',
          medium: 'Medium',
          low: 'Low'
        },
        factors: {
          title: 'Factors affecting your estimate',
          positive: 'Positive factors',
          negative: 'Negative factors',
          neutral: 'Neutral factors'
        },
        recommendations: {
          title: 'Recommendations',
          maintenance: 'Consider addressing maintenance issues before trading',
          documentation: 'Gather all of service records and documentation',
          inspection: 'Get a professional inspection for accurate assessment',
          timing: 'Consider maket timing for your specific make and model',
          marketConditions: 'Consider current market conditions when timing your trade-in',
          multipleAppraisals: 'Get multiple appraisals to ensure fair value',
          maintenanceRecords: 'Keep maintenance records to demonstrate vehicle care',
          cleanVehicle: 'Clean your vehicle thoroughly before appraisal'
        },
        disclaimer: {
          title: 'Important Notice',
          text: 'This is an estimated cost based on the provided information. Actual trade-in values may vary depending on dealer policies, current maket conditions, and physical inspection of the vehicle. We recommend obtaining quotes from multiple dealers for the most accurate assessment.'
        }
      },
      loading: {
        calculating: 'Calculating your estimate...',
        fetchingData: 'Fetching maket data...'
      }
    },
  
        excellentService: 'Excellent Service History',
  
        highAge: 'High Age',
  
        highMileage: 'High Mileage',
  
        lowAge: 'Low Age',
  
        lowMileage: 'Low Mileage',
  
        majorAccidents: 'Major Accidents',
  
        poorCondition: 'Poor Condition',
  
        additionalInfoPlaceholder: 'Any additional information about your vehicle...',
  
        locationExample: 'e.g., New York, NY',
  
        mileageExample: 'e.g., 50,000',
  
        modelExample: 'e.g., Civic, Camry, Golf',
  
        regular: 'Regular Maintenance',
  },

  hero: {
    title: 'Find Your Ideal Car',
    subtitle: 'Quality used vehicles from private sellers and dealers',
    searchButton: 'Find Cars',
    advancedSearch: 'Advanced Search',
    vehicleTypes: {
      cars: 'Cars',
      motorbikes: 'Motorbikes',
      trucks: 'Trucks',
    
    bodyColor: 'Body Color',
  
    euroEmission: 'Euro Emission Standard',
  
    fullServiceHistory: 'Full Service History',
  
    guarantee: 'Warranty/Guarantee',
  
    hadAccident: 'Has Had Accident',
  
    mileageFrom: 'Mileage From',
  
    mileageTo: 'Mileage To',
  
    nonSmoking: 'Non-Smoking Vehicle',
  
    onlyWithImages: 'Only with Images',
  
    paintWork: 'Paint Work Done',
  
    powerFrom: 'Power From (HP)',
  
    powerTo: 'Power To (HP)',
  
    searchTerm: 'Search Term',
  
    upholstery: 'Upholstery Type',
  },
    searchForm: {
      anyLocation: 'Any location',
      make: 'Make',
      model: 'Model',
      priceFrom: 'Price From',
      priceTo: 'Price To',
      yearFrom: 'Year From',
      mileage: 'Mileage',
      location: 'Location',
      anyMake: 'Any Make',
      anyModel: 'Any Model',
      minPrice: 'Min Price',
      maxPrice: 'Max Price',
      minYear: 'Min Year',
      anyYear: 'Any Year',
      anyMileage: 'Any Mileage',
      maxMileage: 'Max Mileage',
      noMin: 'No Min',
      noMax: 'No Max',
      enterLocation: 'Enter city or postal code',
    },
    availableCars: 'Buy and sell cars safely in North Macedonia',
  },

  // Features Section
  features: {
    title: 'Why Choose CarFinder?',
    subtitle: 'We make car buying simple, safe, and transparent with our comprehensive platform',
    items: {
      verifiedListings: {
        title: 'Verified Listings',
        description: 'All cars are inspected and verified by our team of experts to ensure quality and authenticity.',
      },
      advancedSearch: {
        title: 'Advanced Search',
        description: 'Find exactly what you\'re looking for with our powerful search filters and smart recommendations.',
      },
      bestPrices: {
        title: 'Best Prices',
        description: 'Competitive pricing with no hidden fees. Get the best value for your money every time.',
      },
      freeDelivery: {
        title: 'Free Delivery',
        description: 'Get your car delivered to your doorstep within 50 miles. Safe and secure transportation.',
      },
      quickProcess: {
        title: 'Quick Process',
        description: 'Complete your purchase in minutes with our streamlined buying process and digital paperwork.',
      },
      expertSupport: {
        title: 'Expert Support',
        description: 'Our dedicated team is here to help you every step of the way, from search to purchase.',
      },
    },
  },

  // Last Search Section
  lastSearch: {
    title: 'Last Search',
    description: 'BMW cars from €20,000 - €35,000, years 2019-2022 • Found 247 results',
    viewMore: 'Show more',
    matchPercentage: '% match',
  },

  // Interesting Suggestions Section
  suggestions: {
    title: 'This might interest you',
    description: 'Featured listings recently added to the platform',
    personalizedDescription: 'Based on your last search',
    seeMore: 'Show more suggestions',
    daysAgo: 'd ago',
  },

  // Popular Brands Section
  brands: {
    title: 'Shop by Brands',
    description: 'Browse cars from the most popular manufacturers',
    carsCount: 'cars',
  },

  header: {
    chooseLanguage: 'Language',
    userMenu: 'User menu',
    welcome: 'Welcome to CarMarket365',
    signIn: 'Sign In',
    signOut: 'Sign Out',
    myAccount: 'My Account',
    dashboard: 'Dashboard',
    home: 'Home',
    browseCars: 'Browse Cars',
    sellCar: 'Sell',
    savedCars: 'Saved Cars',
    financing: 'Financing',
    about: 'About Us',
    contact: 'Contact',
    faq: 'Frequently Asked Questions',
    help: 'Help',
    messages: 'Messages',
  },

  cars: {
    title: 'Cars for Sale',
    searchPlaceholder: 'Make, model or keyword',
    noResults: 'No cars found matching your criteria',
    resultsCount: 'Found {count} vehicles',
    viewDetails: 'View Details',
    contactSeller: 'Contact Seller',
    saveToFavorites: 'Save to Favorites',
    removeFromFavorites: 'Remove from Favorites',
    carDetails: 'Car Details',
    specifications: 'Specifications',
    fuelType: 'Fuel type',
    transmission: 'Transmission',
    bodyType: 'Body Type',
    exteriorColor: 'Exterior Color',
    interiorColor: 'Interior color',
    drivetrain: 'Drive type',
    vin: 'VIN Number',
    inspection: 'Inspection',
    history: 'History',
    financing: 'Financing',
    testDrive: 'Test Drive',
    makeOffer: 'Make Offer',
    featured: 'Featured Listings',
    handpicked: 'Handpicked Cars for You',
    discover: 'Discover our carefully selected premium vehicles',
    allCars: 'All Cars',
    newCars: 'New Cars',
    certifiedPreOwned: 'Certified Pre-Owned',
    electric: 'Electric',
    luxury: 'Luxury',
    viewAllCars: 'View All Cars',
    noFeaturedCars: 'No featured cars available',
    noFeaturedCarsDescription: 'Check back soon for new featured listings, or browse all available cars.',
  },

  filters: {
    title: 'Search Filters',
    anyMake: 'Any Make',
    anyModel: 'Any Model',
    anyYear: 'Any Year',
    priceRange: 'Price Range',
    priceMin: 'Min Price',
    priceMax: 'Max Price',
    yearRange: 'Year Range',
    yearMin: 'Min Year',
    yearMax: 'Max Year',
    mileageMax: 'Max Mileage',
    mileageRange: 'Mileage',
    anyMileage: 'Any Mileage',
    location: 'Location',
    fuelTypes: 'Fuel Type',
    transmissionTypes: 'Transmission',
    bodyTypes: 'Body Type',
    condition: 'Condition',
    applyFilters: 'Apply Filters',
    clearFilters: 'Clear Filters',
  },

  serverErrors: {
    invalidCredentials: 'Wrong e-mail or password.',
    tooManyAttempts: 'Too many attempts. Wait a little and try again.',
    accountSuspended: 'This account is suspended. Write to info@carmarket365.com.',
    emailExists: 'An account with this e-mail already exists. Sign in or ask for a new password.',
    resetLinkExpired: 'This password link has been used or has expired. Ask for a new one.',
    wrongCurrentPassword: 'Your current password is not correct.',
    captcha: 'The security check failed. Refresh the page and try again.',
    signInAgain: 'Sign in again to continue.',
    offline: 'Cannot reach the server. Check your internet and try again.',
    unknown: 'Something went wrong. Please try again.',
  },
  auth: {
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    newPassword: 'New password',
    enterNewPassword: 'Enter your new password below.',
    passwordResetSuccess: 'Password changed',
    passwordResetSuccessMessage: 'Your password has been updated. You can now sign in with your new password.',
    resetLinkInvalid: 'This reset link is invalid or has expired.',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    signOut: 'Sign Out',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    firstName: 'First Name',
    lastName: 'Last Name',
    phoneNumber: 'Phone Number',
    rememberMe: 'Remember Me',
    forgotPassword: 'Forgot Password?',
    resetPassword: 'Reset Your Password',
    resetPasswordDescription: 'Enter your email address and we\'ll send you a link to reset your password.',
    sendResetLink: 'Send Reset Link',
    checkYourEmail: 'Check Your Email',
    resetLinkSent: 'We\'ve sent a password reset link to',
    nextSteps: 'Next Steps',
    checkEmailInbox: 'Check your email inbox (and spam folder)',
    clickResetLink: 'Click the reset link in the email',
    createNewPassword: 'Create your new password',
    tryAnotherEmail: 'Try Another Email',
    createAccount: 'Create Account',
    alreadyHaveAccount: 'Already have an account?',
    dontHaveAccount: 'Don\'t have an account?',
    loginWith: 'Or continue with',
    registerAs: 'Register as',
    privatePerson: 'Private Person',
    dealerAccount: 'Dealer Account',
    userType: 'I am',
    
    // SignIn page specific
    backToHome: 'Back to Home',
    signInToAccount: 'Sign in to your account',
    welcomeBack: 'Welcome back',
    enterCredentials: 'Enter your credentials to access your account',
    privatePersonDescription: 'Buy or sell your car',
    dealerDescription: 'Professional seller',
    pro: 'Pro',
    enterYourEmail: 'Enter your email',
    enterYourPassword: 'Enter your password',
    signingIn: 'Logging in...',
    orContinueWith: 'Or continue with',
    google: 'Google',
    facebook: 'Facebook',
    createPrivateAccount: 'Create Private Account',
    registerAsDealer: 'Register as Dealer',
    dealerBenefits: 'Dealer Benefits',
    professionalDashboard: '• Professional dealer dashboard',
    inventoryManagement: '• Advanced inventory management',
    customerTracking: '• Customer inquiry tracking',
    enhancedVisibility: '• Enhanced listing visibility',
    analyticsInsights: '• Analytics and insights',
    
    // UserSignUp page specific
    createYourAccount: 'Create your account',
    joinThousands: 'Join CarMarket365',
    privateAccount: 'Private Account',
    buyAndSellCars: 'Buy and sell cars, save favorites and manage listings',
    fullName: 'Full Name',
    enterFullName: 'Enter your full name',
    emailAddress: 'Email Address',
    createStrongPassword: 'Create a strong password',
    confirmYourPassword: 'Confirm your password',
    mustBeCharacters: 'Must be at least 8 characters',
    agreeToTerms: 'I agree to the',
    termsOfService: 'Terms of Service',
    and: 'and',
    privacyPolicy: 'Privacy Policy',
    creatingAccount: 'Creating account...',
    wantSellAsDealer: 'Want to sell cars as a dealer?',
    createDealerAccount: 'Create Dealer Account',
    joinCommunityText: 'By creating an account, you join our community of car enthusiasts and agree to our platform rules.',
    
    // Error messages for signup
    pleaseAgreeTerms: 'Please agree to the terms',
    passwordsNotMatch: 'Passwords do not match',
    passwordMinLength: 'Password must contain at least 8 characters',
    registerationFailed: 'Registration failed',
    
    // Password strength indicator
    passwordStrength: {
      label: 'Password strength',
      levels: {
        weak: 'Weak',
        medium: 'Copperium',
        strong: 'Strong',
      },
      requirements: {
        label: 'Requirements:',
        length: 'At least 8 characters',
        uppercase: 'One uppercase letter',
        lowercase: 'One lowercase letter',
        number: 'One number',
        special: 'One special character (!@#€%^&*)',
      },
    },
    
    // Social login
    socialLogin: {
      agree: 'By continuing, you agree to our:',
      errorTitle: 'Google sign-in error',
      tipConnection: 'Check your internet connection',
      tipAdBlock: 'Turn off ad blockers for this site',
      tipRefresh: 'Try refreshing the page',
      signingIn: 'Signing in...',
      google: {
        title: 'Sign in with Google',
        subtitle: 'Continue to CarMarket365 with your Google account',
        description: 'Use your Google account to quickly sign in or create a new account.',
      },
      facebook: {
        description: 'Connect with Facebook to access your CarMarket365 account.',
      },
    },
    
    // Access control
    accessDenied: {
      title: 'Access Denied',
      signInRequired: 'Please sign in to access this page.',
      insufficientPermissions: 'You don\'t have permission to access this page.',
      redirectingToDashboard: 'Redirecting to your dashboard...',
    },
    
    // DealerSignUp page specific
    backToSignIn: 'Back to Sign In',
    dealerRegistration: 'Dealer Registration',
    joinCarMarketDealer: 'Join CarMarket365 as a professional dealer',
    businessInformation: 'Business Information',
    tellUsAboutBusiness: 'Tell us about your dealership or business',
    businessName: 'Business Name',
    businessNamePlaceholder: 'Your Company Name LLC',
    businessType: 'Business Type',
    selectBusinessType: 'Select business type',
    carDealership: 'Car Dealership',
    usedCarLot: 'Used Car Lot',
    autoTrader: 'Auto Trader',
    carBroker: 'Car Broker',
    rentalCompany: 'Rental Company',
    other: 'Other',
    vatNumber: 'VAT Number',
    vatNumberPlaceholder: 'MK1234567890123',
    taxId: 'Tax ID',
    optional: 'Optional',
    yearEstablished: 'Year Established',
    selectYear: 'Select Year',
    businessDescription: 'Business Description',
    businessDescriptionPlaceholder: 'Describe your business, specializations and services...',
    contactPerson: 'Contact Person',
    primaryContactInfo: 'Primary contact information for your business',
    position: 'Position',
    positionPlaceholder: 'e.g., Owner, Sales Manager',
    businessEmail: 'Corporate Email',
    businessEmailPlaceholder: 'business@example.com',
    businessAddress: 'Business Address',
    dealershipLocation: 'Physical location of your dealership',
    streetAddress: 'Street Address',
    streetAddressPlaceholder: 'Business Center St., 123',
    city: 'City',
    cityPlaceholder: 'Moscow',
    stateRegion: 'Region/Oblast',
    stateRegionPlaceholder: 'Moskovsk oblast',
    postalCode: 'Postal Code',
    postalCodePlaceholder: '101000',
    country: 'Country',
    selectCountry: 'Select Country',
    germany: 'Germany',
    austria: 'Austria',
    switzerland: 'Switzerland',
    netherlands: 'Netherlands',
    belgium: 'Belgium',
    france: 'France',
    italy: 'Italy',
    spain: 'Spain',
    accountSetup: 'Account Setup',
    createSecureDealerAccount: 'Create your secure dealer account',
    termsAndAgreements: 'Terms and Agreements',
    acceptTermsConditions: 'I accept the Terms and Conditions',
    agreeToTermsAndDealer: 'You agree to our Terms of Service and Dealer Agreement.',
    acceptPrivacyPolicy: 'I accept the Privacy Policy',
    understandDataCollection: 'You understand how we collect and use your data.',
    receiveMarketingCommunications: 'I would like to receive marketing communications',
    getUpdatesFeatures: 'Get updates about new features and business opportunities.',
    alreadyHaveAccountSignIn: 'Already have an account? Sign In',
    
    // Validation error messages for dealer signup
    businessNameRequired: 'Company name required',
    businessTypeRequired: 'Business type required',
    vatNumberRequired: 'VAT number required',
    firstNameRequired: 'Name is required',
    lastNameRequired: 'Last Name Required',
    emailRequired: 'Email is required',
    phoneRequired: 'Phone number is required',
    streetRequired: 'Street address required',
    cityRequired: 'City required',
    postalCodeRequired: 'Postal Code required',
    passwordRequired: 'Password required',
    confirmPasswordRequired: 'Please confirm password',
    validEmailRequired: 'Please enter a valid email address',
    validVatNumber: 'Please enter a valid tax number (e.g. MK1234567890123 or K12345678A)',
    passwordMinEightChars: 'Password must contain at least 8 characters',
    acceptTermsRequired: 'You must accept terms and conditions',
    acceptPrivacyRequired: 'You must accept the privacy policy',
    roles: {
      USER: 'Private user',
      DEALER: 'Dealer',
      ADMIN: 'Administrator',
    },
    registrationFailed: 'Registration failed',
  },

  sell: {
    validation: {
      missingFields: 'Please also fill in: {fields}',
      makeModelRequired: 'Make and model are required',
      priceRequired: 'Enter a valid price',
      mileageRequired: 'Enter a valid mileage',
      locationRequired: 'Location is required',
      imageRequired: 'Upload at least one photo',
    },
    success: 'Success',
    makeLabel: 'Make',
    modelLabel: 'Model',
    yearLabel: 'Year',
    priceLabel: 'Price',
    mileageLabel: 'Mileage',
    locationLabel: 'Location',
    fuelTypeLabel: 'Fuel type',
    transmissionLabel: 'Transmission',
    conditionLabel: 'Condition',
    exteriorColorLabel: 'Exterior color',
    interiorColorLabel: 'Interior color',
    descriptionLabel: 'Description',
    contactInfoTitle: 'Contact information',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    addPhotosTitle: 'Add photos',
    existingPhotos: 'Existing photos',
    title: 'Sell Your Car',
    expressTitle: 'Express Sale',
    sellYourCar: 'Sell Your Vehicle',
    carInformation: 'Car Information',
    uploadPhotos: 'Upload Photos',
    setPrice: 'Set Price',
    contactInformation: 'Contact Information',
    publish: 'Publish',
    draft: 'Save as draft',
    draftBanner: {
      restored: 'Draft restored — your previous progress has been loaded.',
      startFresh: 'Start fresh',
    },
    preview: {
      title: 'Listing Preview',
      yourVehicle: 'Your Vehicle',
      priceLabel: 'Price',
      milesLabel: 'km',
      photosCount: '{count} photo{plural} selected',
    },
    required: 'Required',
    optional: 'Optional',
    addPhotos: 'Add photos',
    removePhoto: 'Remove Photo',
    mainPhoto: 'Main Photo',
    additionalInfo: 'Additional Information',
    sellerNotes: 'Seller Notes',
    
    // Step titles
    steps: {
      vehicleType: 'Vehicle Type',
      basicInfo: 'Basic Information',
      details: 'Details',
      photosAndContact: 'Photos and Contact',
    },
    
    // Vehicle type selection
    vehicleTypes: {
      car: {
        name: 'Car',
        description: 'Sedan, SUV, Coupe, Hatchback',
      },
      truck: {
        name: 'Truck',
        description: 'Pickup trucks, commercial vehicles',
      },
      motorbike: {
        name: 'Motorbike',
        description: 'Motorcycles, scooters, ATVs',
      },
    },

    // Headers and descriptions
    headers: {
      vehicleTypeQuestion: 'What type of vehicle are you selling?',
      basicInformation: 'Basic Information',
      basicInfoDescription: 'Tell us about your {vehicleType}',
      additionalDetails: 'Additional Details',
      additionalDetailsDescription: 'Add more details about your {vehicleType}',
      photosAndContact: 'Photos and Contact Information',
      photosAndContactDescription: 'Add photos and contact information',
      vehicleDetails: 'Vehicle Details',
      photosAndContactInfo: 'Photos and Contact Information',
      uploadVehiclePhotos: 'Upload Vehicle Photos',
      addUpToTenPhotos: 'Add up to 10 photos',
      vehicleHistory: 'Vehicle History & Condition',
      listingOptions: 'Listing Options',
    },
    
    // Form fields and labels
    fields: {
      licenseClass: 'Licence category',
      cylinders: 'Cylinders',
      coolingType: 'Cooling type',
      starterType: 'Starter type',
      make: 'Make',
      model: 'Model',
      year: 'Year',
      mileage: 'Mileage',
      condition: 'Condition',
      fuelType: 'Fuel type',
      transmission: 'Transmission',
      exteriorColor: 'Exterior Color',
      interiorColor: 'Interior Color',
      askingPrice: 'Asking Price',
      featuresAndOptions: 'Specifications and Options',
      description: 'Description',
      vehiclePhotos: 'Vehicle Photos',
      contactName: 'Contact Name',
      phoneNumber: 'Phone number',
      emailAddress: 'Email address',
      location: 'Location',
      bodyType: 'Body Type',
      drivetrain: 'Drivetrain',
      engineSize: 'Engine Size (L)',
      horsePower: 'Horsepower (HP)',
      doors: 'Doors',
      seats: 'Seats',
      co2Emissions: 'CO₂ Emissions (g/km)',
      weight: 'Weight (kg)',
      safetyFeatures: 'Safety Features',
      upholsteryType: 'Upholstery',
      paintWorkType: 'Paint Work',
      previousOwners: 'Previous Owners',
      hadAccident: 'Accident History',
      emissionClass: 'Emission Class',
      fuelConsumption: 'Fuel Consumption (L/100km)',
      warrantyMonths: 'Warranty (months)',
      fullServiceHistory: 'Full Service History',
      nonSmokingVehicle: 'Non-Smoking Vehicle',
      priceNegotiable: 'Price Negotiable',
      acceptsTradeIn: 'Accepts Trade-In',
      allowTestDrive: 'Allow Test Drive',
    },
    
    // Placeholders
    placeholders: {
      selectLicenseClass: 'Choose a licence category',
      selectCylinders: 'Choose number of cylinders',
      selectCoolingType: 'Choose a cooling type',
      selectStarterType: 'Choose a starter type',
      selectMake: 'Select make',
      enterModel: 'Enter model',
      selectYear: 'Select year',
      selectCondition: 'Select condition',
      enterMileage: 'Enter mileage (km)',
      selectFuelType: 'Select fuel type',
      selectTransmission: 'Select transmission',
      exteriorColorExample: 'e.g. White, Black, Silver',
      interiorColorExample: 'e.g. Black, Beige, Gray',
      priceExample: '25,000',
      descriptionExample: 'Describe your vehicle condition, history and any additional details...',
      yourFullName: 'Your full name',
      phoneExample: '(02) 123-4567',
      emailExample: 'your.email@example.com',
      cityState: 'City, State',
      yourName: 'Your name',
      yourPhoneNumber: 'Your phone number',
      yourEmail: 'Your email',
      cityCountry: 'City, Country',
      enterAskingPrice: 'Enter asking price',
      describeYourVehicle: 'Describe your vehicle...',
      selectFuel: 'Select fuel type',
      selectTransmissionType: 'Select transmission type',
      choosePhotos: 'Choose Photos',
      selectBodyType: 'Select body type',
      selectDrivetrain: 'Select drivetrain',
      engineSizeFrom: 'From',
      engineSizeTo: 'To',
      selectDoors: 'Select number of doors',
      selectSeats: 'Select number of seats',
      selectUpholstery: 'Select upholstery type',
      selectPaintWork: 'Select paint work type',
      selectPreviousOwners: 'Select number of previous owners',
      selectAccidentHistory: 'Select accident history',
      selectEmissionClass: 'Select emission class',
      selectLocation: 'Select municipality...',
      searchLocation: 'Search...',
    },

    // Button labels
    buttons: {
      startSelling: 'Sell your car',
      nextStep: 'Next Step',
      previous: 'Previous',
      createListing: 'Create Listing',
    },

    noLocationFound: 'No location found',

    // Photo upload
    photos: {
      instruction: 'Add up to 10 high-quality photos of your vehicle. The first photo will be the main image in search results.',
      selected: '{count} photo{plural} selected',
      photo: '',
      photos: 's',
    },
    
    // Vehicle makes (can be expanded)
    makes: ['Toyota', 'Honda', 'Ford', 'EUR', 'BMW', 'Mercedes-Benz', 'Audi', 'Volkswagen', 'Nissan', 'Hyundai'],
    
    // Fuel types
    fuelTypes: {
      gasoline: 'Gasoline',
      electric: 'Electric',
      hybrid: 'Hybrid',
      diesel: 'Diesel',
      pluginHybrid: 'Plug-in Hybrid',
      flexFuel: 'Flex Fuel',
      cng: 'CNG',
      lpg: 'LPG',
      hydrogen: 'Hydrogen',
    },
    
    // Transmissions
    transmissions: {
      automatic: 'Automatic',
      semiAutomatic: 'Semi-automatic',
      manual: 'Manual',
      cvt: 'CVT',
    },

    // Body Types
    bodyTypes: {
      sedan: 'Sedan',
      suv: 'SUV/Off-road/Pickup',
      truck: 'Truck',
      coupe: 'Coupe',
      hatchback: 'Hatchback',
      convertible: 'Convertible',
      wagon: 'Station Wagon',
      van: 'Van/Minivan',
      crossover: 'Crossover',
      limousine: 'Sedan',
      smallCar: 'Small Car',
      compact: 'Small Car',
      sportsCar: 'Sports Car',
      offRoad: 'SUV/Off-road/Pickup',
      other: 'Other',
    },

    // Drivetrains
    drivetrains: {
      fwd: 'Front-Wheel Drive',
      rwd: 'Rear-Wheel Drive',
      awd: 'All-Wheel Drive',
      fourwd: '4x4 Drive',
    },

    // Colors
    colors: {
      black: 'Black',
      white: 'White',
      silver: 'Silver',
      gray: 'Gray',
      red: 'Red',
      blue: 'Blue',
      green: 'Green',
      brown: 'Brown',
      gold: 'Gold',
      orange: 'Orange',
      purple: 'Purple',
      yellow: 'Yellow',
      beige: 'Beige',
    },
    
    // Conditions
    conditions: {
      damaged: 'Damaged',
      needsWork: 'Needs work',
      new: 'New',
      likeNew: 'Like New',
      excellent: 'Excellent',
      veryGood: 'Very Good',
      good: 'Good',
      fair: 'Fair',
      poor: 'Poor',
    },
    
    // Features list
    features: {
      airConditioning: 'Air Conditioning',
      leatherSeats: 'Leather Seats',
      heatedSeats: 'Heated Seats',
      sunroof: 'Sunroof',
      gpsNavigation: 'GPS Navigation',
      backupCamera: 'Backup Camera',
      bluetooth: 'Bluetooth',
      usbPorts: 'USB Ports',
      premiumSound: 'Premium Sound System',
      keylessEntry: 'Keyless Entry',
      remoteStart: 'Remote Start',
      cruiseControl: 'Cruise Control',
      parkingSensors: 'Parking Sensors',
      blindSpotMonitoring: 'Blind Spot Monitoring',
    },

    // Upholstery types
    upholsteryTypes: {
      fabric: 'Fabric',
      leather: 'Leather',
      leatherette: 'Leatherette',
      alcantara: 'Alcantara',
      vinyl: 'Vinyl',
      combination: 'Combination',
    },

    // Paint work types
    paintWorkTypes: {
      solid: 'Solid',
      metallic: 'Metallic',
      pearl: 'Pearl',
      matte: 'Matte',
      twoTone: 'Two-Tone',
      custom: 'Custom',
    },

    // Emission classes
    emissionClasses: {
      euro1: 'Euro 1',
      euro2: 'Euro 2',
      euro3: 'Euro 3',
      euro4: 'Euro 4',
      euro5: 'Euro 5',
      euro6: 'Euro 6',
      euro6d: 'Euro 6d',
    },

    // Accident history
    accidentHistory: {
      yes: 'Yes',
      no: 'No',
      unknown: 'Unknown',
    },

    // Safety features list
    safetyFeaturesList: {
      abs: 'ABS',
      esp: 'ESP/ESC',
      driverAirbag: 'Driver Airbag',
      passengerAirbag: 'Passenger Airbag',
      sideAirbags: 'Side Airbags',
      curtainAirbags: 'Head/Curtain Airbags',
      blindSpotMonitor: 'Blind Spot Monitor',
      laneDepartureWarning: 'Lane Departure Warning',
      emergencyBraking: 'Emergency Braking',
      parkingSensors: 'Parking Sensors',
      backupCamera: 'Backup Camera',
      camera360: '360° Camera',
      tirePressureMonitor: 'Tire Pressure Monitor',
    },

    // Progress messages
    progress: {
      uploadingImage: 'Uploading image',
      creatingListing: 'Creating listing...',
    },
    photoFailed: 'Photo {number}',
    photosFailedToUpload: 'The listing was created, but {count} photo(s) failed to upload: {errors}. You can add them later from your dashboard.',
    photosNotProcessed: 'The listing was created, but the photos could not be processed. Please add them from your dashboard.',
    createFailed: 'Failed to create the listing',
    updateFailed: 'Failed to update the listing',
  },

  countries: {
    northMacedonia: 'North Macedonia',
    albania: 'Albania',
    kosovo: 'Kosovo',
    slovenia: 'Slovenia',
    latvia: 'Latvia',
    global: 'Global',
    chooseCountry: 'Choose Your Country',
    changeCountry: 'Change country',
    detectedLocation: 'Detected location',
    currentSite: 'Current site',
    localBenefits: 'Local benefits',
    localCurrency: 'Local currency and prices',
    localLanguages: 'Native language support',
    localDealers: 'Local dealers and inventory',
    regionalFeatures: 'Regional features',
  },

  business: {
    qualityUsedCars: 'Quality used cars from',
    inNorthMacedonia: 'in North Macedonia',
    registeredDealers: 'registered dealers',
  },

  redirect: {
    welcomeMessage: 'Welcome to CarMarket365!',
    detectionMessage: 'We detected you\'re visiting from {country}. You\'ll be redirected to our {country} site for the best local experience, or you can choose a different country.',
    localBenefits: 'Local Benefits for {country}',
    continueButton: 'Continue to {country} site',
    chooseCountryButton: 'Choose a different country',
    hideDetails: 'Hide details',
    showDetails: 'How did we detect this?',
    benefits: {
      currency: 'Local currency and pricing',
      dealers: 'Local dealers and inventory',
      features: 'Region-specific features'
    },
    details: {
      ipDetection: 'We use your IP address to suggest the most relevant local site.',
      targetDomain: 'Target domain',
      changePreference: 'You can change this preference anytime from the header.'
    },
    // Legacy keys for backwards compatibility
    welcome: 'Welcome to CarMarket365!',
    detectedFrom: 'We detected that you are visiting from',
    redirectMessage: 'You will be redirected to our {country} site for a better local experience, or you can choose another country.',
    continueToSite: 'Go to {country} site',
    chooseDifferent: 'Choose another country',
    localBenefitsTitle: 'Local Benefits for {country}',
    howDetected: 'How did we detect this?',
    changeAnytime: 'You can change country preference at any time in header.',
    countrySpecificExperience: 'Each country site offers localized content, pricing and language options for a better experience.',
    adminTestingMode: 'Administrator/Testing Mode',
    adminNotAvailable: 'Administrator/Testing Mode - not accessible to customers',
    selectCountryToContinue: 'Please select your country to continue. This determines your local site, language and currency.',
  },


  footer: {
    cookieSettings: 'Cookie settings',
    recaptchaNotice: 'This site is protected by reCAPTCHA and the Google ',
    googlePrivacy: 'Privacy Policy',
    and: 'and',
    googleTerms: 'Terms of Service',
    ofGoogle: 'apply.',
    companyName: 'Car Market 365 LLC',
    companyAddress: 'Sheridan, Wyoming, USA',
    aboutUs: 'A marketplace for buying and selling used cars in North Macedonia and Albania. Free for buyers and sellers.',
    quickLinks: 'Quick Links',
    searchCars: 'Search Cars',
    sellYourCar: 'Sell Your Car',
    registeredDealers: 'Registered Dealers',
    carReviews: 'Car Reviews',
    support: 'Support',
    contactUs: 'Contact Us',
    safetyTips: 'Safety Tips',
    dealerSupport: 'Dealer Support',
    faq: 'Frequently Asked Questions',
    legal: 'Legal Information',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    cookiePolicy: 'Cookie Policy',
    imprint: 'Legal Notice',
    accessibility: 'Accessibility',
    dashboard: 'Dashboard',
    adminPanel: 'Admin Panel',
    dealerDashboard: 'Dealer Dashboard',
    myDashboard: 'My Dashboard',
    signInToAccess: 'Sign in to access dashboard',
    followUs: 'Follow Us',
    newsletter: 'Newsletter',
    subscribeNewsletter: 'Subscribe to Newsletter',
    emailAddress: 'Email Address',
    subscribe: 'Subscribe',
    copyright: 'Copyright',
    allRightsReserved: 'All Rights Reserved',
  },

  errors: {
    generic: 'Something went wrong. Please try again.',
    network: 'Network error. Please check your connection.',
    notFound: {
      title: '404',
      heading: 'Page not found',
      message: "The page you're looking for doesn't exist or has been moved.",
      goHome: 'Go to home page',
      goBack: 'Go back',
      supportMessage: 'If you think this is a mistake, contact us at info@carmarket365.com',
    },
    unauthorized: 'You do not have permission to access this resource.',
    forbidden: 'Access to this resource is forbidden.',
    serverError: 'Server error. Please try again later.',
    validation: 'Please check your data and try again.',
    required: 'This field is required.',
    invalidEmail: 'Please enter a valid email address.',
    invalidPhone: 'Please enter a valid Phone number.',
    passwordTooShort: 'Password must be at least 8 characters long.',
    passwordMismatch: 'Passwords do not match.',
    fileTooBig: 'File size is too large.',
    invalidFileType: 'Invalid file type.',
    noInternetConnection: 'No internet connection.',
    sessionExpired: 'Your session has expired. Please log in again.',
    errorBoundary: {
      message: 'Something went wrong. Please try refreshing the page.',
      details: 'Error Details',
      stackTrace: 'Stack trace:',
      refreshPage: 'Refresh Page',
      tryAgain: 'Try Again',
    },
  },


  admin: {
    panel: 'Administrator Panel',
    dashboard: 'Administrator Dashboard',
  },

  dealer: {
    confirmDeleteListing: 'Are you sure you want to delete this listing?',
    notFound: 'Dealer Not Found',
    information: 'Dealer Information',
    businessHours: 'Business Hours',
    vehicleInventory: 'Vehicle Inventory',
    viewListing: 'View Listing',
    editListing: 'Edit Listing',
    deleteListing: 'Delete Listing',
    backToDealers: 'Back to Dealers',
    browseDealers: 'View all dealers',
    notFoundDescription: 'This dealer does not exist or is no longer available.',
    loadFailed: 'We could not load this dealer. Please try again.',
    listingsLoadFailed: 'We could not load the listings. Please try again.',
    noListings: 'This dealer has no active listings right now.',
    listingsCount: 'Vehicles available: {count}',
    filterAll: 'All',
    filterCars: 'Cars',
    filterMotorcycles: 'Motorcycles',
    filterTrucks: 'Trucks',
    website: 'Website',
    services: 'Services',
  },

  meta: {
    defaultTitle: 'CarMarket365 - Find Your Perfect Car',
    defaultDescription: 'CarMarket365 - buy and sell used cars in North Macedonia and Albania. Free listings for private sellers and dealers.',
    pages: {
      about: 'About Us',
      browseCars: 'Browse Cars',
      browseCarsDescription: 'Browse cars for sale in North Macedonia and Albania. Filter by make, model, price, year and more.',
      sellCar: 'Sell Your Car',
      expressSell: 'Express Sell',
      advancedSearch: 'Advanced Car Search',
      contact: 'Contact Us',
      contactDescription: 'Get in touch with CarMarket365. We\'re here to help with buying and selling cars.',
      faq: 'Frequently Asked Questions',
      safetyTips: 'Safety Tips',
      carReviews: 'Car Reviews',
      accessibility: 'Accessibility',
      imprint: 'Imprint',
      cookiePolicy: 'Cookie Policy',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service',
      savedCars: 'Saved Cars',
      registeredDealers: 'Registered Dealers',
      financing: 'Car Financing Calculator',
    },
  },

  pages: {
    imprint: {
      title: 'Legal Notice',
      subtitle: 'Legal information and details about our company.',
      backToHome: 'Back to home',
      legalInfoTitle: 'Legal information',
      legalInfoDescription: 'Required legal information for transparency and accountability.',
      legalInfoText: 'This page contains the legally required information about Car Market 365 LLC, provided in line with applicable transparency rules.',
      companyDetails: {
        title: 'Company details',
        companyName: 'Company name',
        companyNameValue: 'Car Market 365 LLC',
        registrationNumber: 'Registration number',
        registrationNumberValue: '2026-002070923',
        vatId: 'Entity type',
        vatIdValue: 'Limited Liability Company (LLC)',
        commercialRegister: 'Registry',
        commercialRegisterValue: 'Wyoming Secretary of State',
      },
      businessAddress: {
        title: 'Registered address',
        registeredAddress: 'Registered address',
        addressLine1: '30 N Gould St Ste N',
        addressLine2: 'Sheridan, WY 82801',
        addressLine3: 'United States',
      },
      management: {
        title: 'Registered agent',
        managingDirector: 'Registered agent',
        managingDirectorValue: 'Northwest Registered Agent Service Inc',
        authorizedRepresentative: 'Authorized representative',
        authorizedRepresentativeValue: 'Northwest Registered Agent Service Inc',
      },
      contactInfo: {
        title: 'Contact information',
        phone: 'Phone',
        phoneValue: '',
        email: 'Email',
        emailValue: 'info@carmarket365.com',
        businessHours: 'Date formed',
        businessHoursValue: '1 September 2026',
      },
      legalNotice: {
        title: 'Legal notice',
        paragraph1: 'The content of this website has been created with the greatest possible care. However, we cannot guarantee that it is accurate, complete or up to date.',
        paragraph2: 'As a service provider we are responsible for our own content on these pages under general law. We are not obliged to monitor third-party information that is transmitted or stored, or to look for circumstances that indicate illegal activity.',
        paragraph3: 'Obligations to remove or block the use of information under general law remain unaffected. Liability in this respect is only possible from the moment we become aware of a specific infringement.',
      },
      questionsTitle: 'Legal questions?',
      questionsText: 'If you have questions about the legal side of our service or this notice, email us at info@carmarket365.com.',
      returnToPlatform: 'Back to the platform',
      contactLegal: 'Contact us',
    },
    help: {
      title: 'Help Center',
    },
    feedback: {
      title: 'Feedback',
    },
    insurance: {
      title: 'Car Insurance',
    },
    placeholder: {
      underConstructionMessage: 'This page is under construction. We are working hard to create amazing features. Please come back later or continue exploring our main page.',
      backToHome: 'Back to Home',
      contactUs: 'Contact Us',
    },
    helpCenter: 'Support Center',
    disclaimer: 'Disclaimer',
    carInsurance: 'Car Insurance',
    underConstruction: 'Under Construction',
    underConstructionMessage: 'This page is under construction. We are working hard to create amazing features. Please come back later or continue exploring our main page.',
    backToHome: 'Back to Home',
    contactUs: 'Contact Us',
    
    // Usloviya of service
    termsOfService: {
      title: 'Terms of Service',
      subtitle: 'Legal terms for using our car market platform.',
      backToHome: 'Back to Home',
      termsAndConditions: 'Terms and Conditions',
      termsDescription: 'Please carefully review these terms before using our platform.',
      overviewText: 'These Terms of Service govern your use of the CarMarket365 platform and define the rights and obligations of all users. By accessing our platform, you agree to comply with these terms.',
      userResponsibilities: 'User Responsibilities',
      userResponsibilitiesList: [
        'Provide accurate information',
        'Maintain respectful communication',
        'Comply with all applicable laws',
        'Protect your account credentials'
      ],
      platformRules: 'Platform Rules',
      platformRulesList: [
        'No fraudulent listings allowed',
        'Honest vehicle descriptions',
        'Professional communication',
        'Respect for other users privacy'
      ],
      serviceLimitations: 'Service Limitations',
      serviceLimitationsList: [
        'Platform availability not guaranteed',
        'Technical maintenance may cause downtime',
        'Limited liability for user actions',
        'No warranties on third-party content'
      ],
      disputeResolution: 'Dispute Resolution',
      disputeResolutionList: [
        'Direct communication encouraged',
        'Platform mediation available',
        'Escalation procedures defined',
        'Consumer protection rights preserved'
      ],
      additionalTerms: 'Additional Important Terms',
      additionalTermsDescription: 'Key provisions governing the use of our platform.',
      accountManagement: 'Account Management',
      accountManagementList: [
        'One account per person',
        'Password security requirements',
        'Account suspension policies',
        'Data retention after termination'
      ],
      intellectualProperty: 'Intellectual Property',
      intellectualPropertyList: [
        'Platform content ownership',
        'User content rights',
        'Trademark usage guidelines',
        'Copyright infringement policies'
      ],
      questionsAboutTerms: 'Questions about these terms?',
      questionsText: 'If you have questions about these terms or need clarification on any provisions, please contact our legal team at info@carmarket365.com',
      returnToPlatform: 'Return to Platform',
      contactLegalTeam: 'Contact Legal Team'
    },

    // Politika privacyi
    privacyPolicy: {
      title: 'Privacy Policy',
      subtitle: 'Your privacy is important to us. Learn how we collect, use, and protect your personal information.',
      backToHome: 'Back to Home',
      ourPrivacyCommitment: 'Our Privacy Commitment',
      commitmentDescription: 'At CarMarket365 we are committed to protecting your privacy and ensuring the security of your personal information.',
      overviewText: 'This privacy policy explains how we collect, use, disclose, and protect your information when using our car market platform. We are committed to maintaining the highest standards of privacy protection and data security.',
      dataSecurity: 'Data Security',
      dataSecurityList: [
        'Industry-standard encryption',
        'Secure data transmission',
        'Regular security audits',
        'Limited access control'
      ],
      transparency: 'Transparency',
      transparencyList: [
        'Clear data collection practices',
        'Openness about data usage',
        'Regular policy updates',
        'User notification of changes'
      ],
      userRights: 'Prava users',
      userRightsList: [
        'Access to your data',
        'Right to correct information',
        'Data deletion requests',
        'Opt-out of communications'
      ],
      dataMinimization: 'Data Minimization',
      dataMinimizationList: [
        'Collect only necessary data',
        'Purpose-specific usage',
        'Automatic data expiry',
        'Regular data cleanup'
      ],
      informationWeCollect: 'Information We Collect',
      informationDescription: 'We collect information that you provide directly and automatically when using our platform.',
      personalInformation: 'Personal Information',
      personalInformationList: [
        'Name and contact details',
        'Account registration information',
        'Communication preferences',
        'Profile information'
      ],
      usageData: 'Usage Data',
      usageDataList: [
        'Website interaction data',
        'Search and viewing history',
        'Device and browser information',
        'Location data (if permitted)'
      ],
      questionsAboutPrivacy: 'Questions about privacy?',
      privacyQuestionsText: 'If you have questions about this privacy policy or our data handling practices, please contact our privacy team at info@carmarket365.com',
      returnToPlatform: 'Return to Platform',
      contactPrivacyTeam: 'Contact Privacy Team'
    },

    cookiePolicy: {
      title: 'Cookie Policy',
      subtitle: 'Learn how we use cookies and similar technologies on our platform.',
      backToHome: 'Back to Home',
      policyTitle: 'Our Cookie Policy',
      policyDescription: 'Understanding how cookies improve your experience on CarMarket365.',
      policyText: 'We use cookies and similar technologies to provide, protect, and improve our platform. This policy explains what cookies are, how we use them, and your choices regarding their use.',
      essential: {
        title: 'Essential Cookies',
        items: [
          'User authentication and session management',
          'Security and fraud prevention',
          'Load balancing and platform stability',
          'Cookie consent preferences'
        ]
      },
      functional: {
        title: 'Functional Cookies',
        items: [
          'Language and region preferences',
          'Search filter preferences',
          'Recently viewed listings',
          'Display and layout preferences'
        ]
      },
      analytics: {
        title: 'Analytics Cookies',
        items: [
          'Page visit and traffic analysis',
          'User interaction patterns',
          'Platform performance monitoring',
          'Feature usage statistics'
        ]
      },
      marketing: {
        title: 'Marketing Cookies',
        items: [
          'Personalized content delivery',
          'Ad campaign measurement',
          'Cross-platform tracking',
          'Remarketing support'
        ]
      },
      managingPreferences: 'Managing Your Preferences',
      managingPreferencesDescription: 'You have full control over how cookies are used on our platform.',
      browserSettings: 'Browser Settings',
      browserSettingsItems: [
        'Block all cookies',
        'Delete existing cookies',
        'Allow only first-party cookies',
        'Receive cookie notifications'
      ],
      platformControls: 'Platform Controls',
      platformControlsItems: [
        'Toggle optional cookies on/off',
        'Manage consent preferences',
        'Download cookie data report',
        'Reset all cookie preferences'
      ],
      questionsAboutCookies: 'Questions about cookies?',
      questionsMessage: 'If you have questions about our cookie policy or how we use tracking technologies, please contact our team at info@carmarket365.com',
      returnToPlatform: 'Return to Platform',
      cookieSupport: 'Cookie Support'
    },

    accessibility: {
      title: 'Accessibility',
      subtitle: 'We are committed to making CarMarket365 accessible to everyone.',
      backToHome: 'Back to Home',
      commitmentTitle: 'Our Accessibility Commitment',
      commitmentDescription: 'Making our car market platform inclusive and usable for all users.',
      commitmentText: 'At CarMarket365, we believe everyone should have equal access to find and sell vehicles. We are continuously working to improve the accessibility of our platform and ensure compliance with recognized standards.',
      visual: {
        title: 'Visual Accessibility',
        features: [
          'High contrast mode support',
          'Screen reader compatibility',
          'Scalable text and interface',
          'Alt text for all images'
        ]
      },
      motor: {
        title: 'Motor Accessibility',
        features: [
          'Full keyboard navigation',
          'Large click targets',
          'Reduced motion options',
          'Voice control compatibility'
        ]
      },
      audio: {
        title: 'Audio Accessibility',
        features: [
          'Visual alerts and notifications',
          'Captions for video content',
          'Text-based communication',
          'No audio-only content'
        ]
      },
      cognitive: {
        title: 'Cognitive Accessibility',
        features: [
          'Clear and simple language',
          'Consistent navigation patterns',
          'Error prevention and recovery',
          'Predictable interface behavior'
        ]
      },
      standards: {
        title: 'Standards & Guidelines',
        description: 'We follow established accessibility standards to ensure a great experience for all users.',
        wcagGuidelines: 'WCAG 2.1 Guidelines',
        wcagDescription: 'Our platform aims to meet WCAG 2.1 Level AA standards, covering perceivability, operability, understandability, and robustness.',
        platformCompatibility: 'Platform Compatibility',
        platformCompatibilityDescription: 'We test with major screen readers including NVDA, JAWS, and VoiceOver, and ensure compatibility with all modern browsers.'
      },
      feedback: {
        title: 'Accessibility Feedback',
        message: 'We welcome your feedback on the accessibility of CarMarket365. Please let us know if you encounter any barriers.',
        returnToPlatform: 'Return to Platform',
        contactTeam: 'Contact Accessibility Team'
      }
    },

    // Page-zaglushka

    // Chasto asked questions
    faq: {
      faqCategories: [
        {
          "id": "buying",
          "name": "Buying a car",
          "icon": "Car",
          "color": "bg-blue-100 text-blue-600",
          "faqs": [
            {
              "question": "How do I find a car?",
              "answer": "Use the search on the home page or \"Browse cars\". You can filter by make, model, price, year, mileage, fuel and location, and \"Advanced search\" offers more options."
            },
            {
              "question": "Are listings checked?",
              "answer": "We review and approve every dealer before they can post. Private listings are not checked in advance, but we remove listings that are reported or look suspicious. Always inspect the car and its papers before you pay."
            },
            {
              "question": "How do I contact the seller?",
              "answer": "On the car page you can call the seller or send them a message through CarMarket365. You need to be signed in to send a message."
            },
            {
              "question": "Does CarMarket365 sell cars?",
              "answer": "No. CarMarket365 is a listings platform. Price, payment and handover are agreed directly between buyer and seller."
            }
          ]
        },
        {
          "id": "selling",
          "name": "Selling a car",
          "icon": "Euro",
          "color": "bg-green-100 text-green-600",
          "faqs": [
            {
              "question": "How do I post a listing?",
              "answer": "Sign in and click \"Sell your car\". Enter the vehicle details, add photos and a price. Your listing is visible as soon as you publish it."
            },
            {
              "question": "Does it cost anything to list a car?",
              "answer": "No. Posting a listing is free for both private sellers and dealers."
            },
            {
              "question": "How do I edit or delete my listing?",
              "answer": "In your dashboard, under \"My listings\", you can edit a listing, mark it as sold or delete it."
            },
            {
              "question": "What is Express Sell?",
              "answer": "If you want to sell quickly, enter your car in \"Express Sell\". Only approved dealers see that listing, and they can send you an offer directly."
            }
          ]
        },
        {
          "id": "safety",
          "name": "Safety",
          "icon": "Shield",
          "color": "bg-red-100 text-red-600",
          "faqs": [
            {
              "question": "How do I buy a car safely?",
              "answer": "Meet in a public place during the day. Check the registration papers and the seller's ID, ask for the service history and, if you can, have a mechanic inspect the car. Never pay in advance for a car you have not seen."
            },
            {
              "question": "What should I do if I suspect fraud?",
              "answer": "Stop the conversation and do not pay anything. Email us at info@carmarket365.com with a link to the listing and we will look into it."
            }
          ]
        },
        {
          "id": "account",
          "name": "Profile and account",
          "icon": "Users",
          "color": "bg-purple-100 text-purple-600",
          "faqs": [
            {
              "question": "How do I create an account?",
              "answer": "Click \"Sign in\" and register with your email or your Google account."
            },
            {
              "question": "I forgot my password. What do I do?",
              "answer": "On the sign-in page, click \"Forgot password?\" and we will email you a link to set a new one."
            },
            {
              "question": "How do I delete my account?",
              "answer": "In your dashboard, under \"Settings\", choose \"Delete account\". You can also send a request from carmarket365.com/delete-account."
            }
          ]
        }
      ],
      content: {
        browseByCategory: 'Browse by category',
        browseDescription: 'Choose a category to find relevant questions and answers.',
        allQuestions: 'All questions',
        commonQuestionsAbout: 'Common questions about',
        noResultsFound: 'No results found',
        noResultsText: 'Try different keywords or browse by category.',
        clearSearch: 'Clear search',
        stillNeedHelp: 'Still need help?',
        stillNeedHelpDescription: 'Can\'t find what you\'re looking for? We\'re happy to help.',
        emailUs: 'Email us',
      },
      title: 'Frequently Asked Questions',
      subtitle: 'Find answers to common questions about buying, selling, financing, and using CarMarket365.',
      searchPlaceholder: 'Search in FAQ...',
      browseByCategory: 'Browse by Category',
      allQuestions: 'All Questions',
      stillNeedHelp: 'Still need help?',
      stillNeedHelpDescription: 'Can\'t find what you\'re looking for? Our support team is ready to help.',
      callSupport: 'Call Support',
      emailUs: 'Email Us',
      liveChat: 'Live Chat',
      available247: 'Available 24/7',
      noResultsFound: 'No results found',
      noResultsText: 'Try searching with different keywords or browse by categories.',
      clearSearch: 'Clear Search',
      commonQuestionsAbout: 'Common questions about',
      
      categories: {
        buying: 'Buying Cars',
        selling: 'Car Sales',
        financing: 'Financing and Payments',
        safety: 'Bezopasnost i zashchita',
        account: 'Account and Support'
      },

      buyingFaqs: [
        {
          question: 'How to find cars on CarMarket365?',
          answer: 'You can search cars using the search form on the main page or on the "Browse Cars" page. Filter by make, model, year, price range, location and many others. Use advanced search for detailed filtering.'
        },
        {
          question: 'Are all listings verified?',
          answer: 'Yes, all listings on CarMarket365 are verified. We verify the background data of all dealers and private sellers, and also verify vehicle information for accuracy before listing.'
        },
        {
          question: 'Can I schedule a test drive?',
          answer: 'Of course! You can schedule a test drive directly through the car details page. Contact the seller to arrange a suitable time and place for the test drive.'
        },
        {
          question: 'What should I bring to view a car?',
          answer: 'Bring valid driver\'s license, proof of insurance and any pre-approval financing letters. If you plan to purchase, bring a cashier\'s check or financing documents.'
        },
        {
          question: 'How do I know if the car price is fair?',
          answer: 'We provide market value estimates for all vehicles. You can also compare similar cars, check vehicle history reports and use our price analysis tools.'
        }
      ],

      sellingFaqs: [
        {
          question: 'Kak razmestit listing o selle mgo car?',
          answer: 'Use the "Sell Cyear" form to create listings. Vam ponadobyatsya detali vehiclesa, photos, information o sostoyanii i kontaktn data. The process takes about 10-15 minutes.'
        },
        {
          question: 'Is there a fee for posting listings?',
          answer: 'Basic listings are free for private sellers. We offer premium listing options with enhanced visibility for a small fee. Dealers have different pricing structures.'
        },
        {
          question: 'How long does it take to sell a car?',
          answer: 'On average, cars with proper pricing and good photos sell within 2-4 weeks. Factors include pricing, condition, market demand and listing quality.'
        },
        {
          question: 'Kakie dokumenty me nuzhny dlya sellingng car?',
          answer: 'Vam ponadobitsya svidetelstvo o prave sobstvennotss, registeration, service records i deystvuyushchiy pasport. V notkotor regionakh trebuyutsya dopolniteln dokumenty - my provide regionaln rekomendatsii.'
        },
        {
          question: 'Kak ustanovit konkurentnuyu pricesu na moy car?',
          answer: 'Use our free vehicle valuation tools, study similar listings, consider your car condition, mileage and any recent repairs or improvements.'
        }
      ],

      financingFaqs: [
        {
          question: 'Mogu li ya by accessingit financing through CarMarket365?',
          answer: 'Yes, we partner with several lenders to offer competitive financing options. You can get pre-approved online in just a few minutes without impacting your credit score.'
        },
        {
          question: 'What credit score do I need for auto financing?',
          answer: 'We work with lenders who accept various credit ratings, from excellent to poor. Requirements vary by lender, but we help find options for most situations.'
        },
        {
          question: 'How does the credit application process work?',
          answer: 'Zapolnite nashu online-zvku, to get instant pre-approval, select your vehicleso and complete the loan process. The entire process can be completed online or by phone.'
        },
        {
          question: 'V chem raznitsa mezhdu previewnoy kvalifikatsiey i previewnym approvediem?',
          answer: 'Pre-qualification gives you an estimate based on basic information. Pre-approval includes credit history verification and provides a firm credit offer with specific terms.'
        },
        {
          question: 'Mogu li ya obmenyat moy tekushchiy car?',
          answer: 'Many of our partner dealers accept trade-ins. Get a trade-in estimate using our valuation tool, then discuss options with the dealer when purchasing.'
        }
      ],

      safetyFaqs: [
        {
          question: 'Kak ostavatsya v safetyi pri buying car?',
          answer: 'Meet in public places, bring someone with you, verify seller identity, carefully inspect the vehicle and use secure payment methods. Never transfer money before inspecting the car.'
        },
        {
          question: 'Kakie sposoby oplaty sam secure?',
          answer: 'Use cashier\'s checks, bank transfers or financing through verified lenders. Avoid wire transfers, personal checks or cash for large amounts.'
        },
        {
          question: 'Kak check, chto seller zakon?',
          answer: 'Check their CarMarket365 profile, read reviews, verify their contact information and meet in person. All our dealers are pre-verified and have passed background checks.'
        },
        {
          question: 'Chto delat, esli ya podozrevayu moshennichestvo?',
          answer: 'Immediately report suspicious activity through our platform or contact our support team. We take fraud seriously and promptly investigate all reports.'
        },
        {
          question: 'Nadezhny li reporty ob history vehiclesa?',
          answer: 'Yes, we provide comprehensive vehicle history reports from reliable sources. They include accident history, service records and ownership information.'
        }
      ],

      accountFaqs: [
        {
          question: 'Kak create account?',
          answer: 'Click "Register" on any page and provide your email address, phone number and basic information. You can also register through Google or Facebook for faster registration.'
        },
        {
          question: 'Ya zabyl parol. Kak ego sbrosit?',
          answer: 'Click "Forgot password?" on the login page, enter your email address and follow the reset instructions we send you. The reset link is valid for 24 hours.'
        },
        {
          question: 'Kak obnovit informatsiyu v mm profile?',
          answer: 'Log into your account and go to "Account Settings" where you can update personal information, contact details and preferences.'
        },
        {
          question: 'Can I save cars for viewing later?',
          answer: 'Yes! Click the heart icon on any car listing to save it to favorites. Access your saved cars anytime from your account dashboard.'
        },
        {
          question: 'How do I contact customer support?',
          answer: 'Use the Contact Us page or email us at info@carmarket365.com, and we\'ll get back to you as soon as possible.'
        }
      ]
    },
    
    // FAQ page structure
  },

  // Browse Cars Page
  browseCars: {
    results: {
      results: 'results',
      showing: 'showing',
      noResults: 'No results',
      noResultsMessage: 'No listings match your filters. Try widening your search.',
      sellCta: 'Have a car to sell? Post your listing for free.',
    },
    filters: {
      title: 'Filters',
      priceRange: 'Price range',
      minPrice: 'Min. price',
      noMin: 'No min.',
      maxPrice: 'Max. price',
      noMax: 'No max.',
      yearRange: 'Year range',
      location: 'Location',
      anyLocation: 'Any location',
      clearAll: 'Clear filters',
    },
    title: 'For Sale',
    searchPlaceholder: 'Brand, model or keyword',
    filtersButton: 'Show Filters',
    sortBy: 'Sort By',
    sortOptions: {
      relevance: 'Relevance',
      priceLowToHigh: 'Price: Low to High',
      priceHighToLow: 'Price: High to Low',
      arNewestFirst: 'Year: Newest First',
      arOldestFirst: 'Year: Oldest First',
      mileageLowToHigh: 'Mileage: Low to High',
      mileageHighToLow: 'Mileage: High to Low',
      addedRecently: 'Recently Added',
    },
    viewOptions: {
      grid: 'Grid',
      list: 'List',
    },
    carCard: {
      viewDetails: 'View Details',
      contactSeller: 'Contact',
      saveToFavorites: 'Save to Favorites',
      saved: 'Saved',
      featured: 'Featured',
      certified: 'Certified',
      newArrival: 'New Arrival',
      priceReduced: 'Price Reduced',
      greatDeal: 'Great Deal',
      kmAbbrev: 'km',
      miAbbrev: 'mi',
      year: 'year',
      automatic: 'Automatic',
      manual: 'Manual',
      gasoline: 'Gasoline',
      diesel: 'Diesel',
      electric: 'Electric',
      hybrid: 'Hybrid',
      showPhone: 'Show Phone',
      hidePhone: 'Hide Phone',
      callNow: 'Call Now',
      sendMessage: 'Send Message',
      scheduleTour: 'Schedule Tour',
      reportListing: 'Report Listing',
      shareListing: 'Share Listing',
    },
    searchSuggestions: {
      title: 'Search Suggestions',
      recentSearches: 'Recent Searches',
      clearRecent: 'Clear recent',
      popularSearches: 'Popular searches',
      suggestedBrands: 'Suggested brands',
      suggestedModels: 'Suggested models',
      noRecentSearches: 'No recent searches',
    },
    errorStates: {
      failedToLoad: 'Failed to load',
      networkError: 'Network error',
      tryAgain: 'Try again',
      contactSupport: 'Contact support',
    },
  },

  // Advanced Search

  // Legal Pages

  // Contact Us Page

  dealerProfilee: {
    dealerNotFound: 'Dealer not found',
    dealerNotFoundMessage: 'The dealer profile you are looking for does not exist.',
    viewAllDealers: 'View all dealers',
    browseCars: 'Browse Cars',
    backToDealers: 'Back to dealers',
    showroom: 'dealership',
    verifiedDealer: 'Verified dealer',
    milesAway: 'miles away',
    callDealer: 'Call dealer',
    viewInventory: 'View inventory',
    visitWebsite: 'Visit website',
    overview: 'Overview',
    inventory: 'Inventory',
    reviews: 'Reviews',
    contact: 'Contact',
    about: 'About Us',
    servicesOffered: 'Services offered',
    certificationsAwards: 'Certifications and awards',
    quickStats: 'Quick statistics',
    established: 'Established',
    teamSize: 'Team size',
    people: 'person',
    recentSales: 'Recent sales',
    thisMonth: 'this month',
    customerSatisfaction: 'Customer satisfaction',
    responseTime: 'Response time',
    businessHours: 'Business hours',
    mondayFriday: 'Monday - Friday:',
    saturday: 'Saturday:',
    sunday: 'Sunday:',
    currentInventory: 'Current inventory',
    hasVehiclesAvailable: 'cars available',
    viewFullInventory: 'View full inventory',
    browseAllVehicles: 'Browse all available cars from',
    browseCarsCount: 'cars',
    customerReviews: 'Customer reviews',
    verifiedCustomerReviews: 'verified customer reviews',
    verifiedPurchase: 'Verified purchase',
    contactInformation: 'Contact Information',
    primaryPhone: 'Primary Phone',
    emailAddress: 'Email address',
    website: 'Website',
    physicalAddress: 'Physical address',
    getDirections: 'Get directions',
    interactiveMapPlaceholder: 'Interactive map would be here',
    openInGoogleMaps: 'Open in Google Maps',
  },

  dealerSupport: {
    backToHome: 'Back to home',
    title: 'Dealer support',
    subtitle: 'Dedicated support for registered dealers. Get help with your listings, account management and platform features.',
    supportCenter: 'Dealer support center',
    supportCenterDescription: 'Full support for our registered dealer partners.',
  },


  // Private Dashboard
  privateDashboard: {
    markSold: 'Mark as sold',
    markActive: 'Make active again',
    confirmMarkSold: 'Mark this vehicle as sold? The listing will no longer appear in search.',
    updateListingFailed: 'The listing was not updated. Please try again.',
    serviceEmailsNote: 'Notices about enquiries, messages and price drops on saved cars are always sent by e-mail.',
    marketingEmails: 'News and offers',
    marketingEmailsDescription: 'Receive news and offers from CarMarket365 by e-mail. You can opt out at any time.',
    preferencesFailed: 'The setting was not saved. Please try again.',
    analyticsNote: 'Choose whether to allow analytics cookies.',
    deleteListingFailed: 'The listing was not deleted. Please try again.',
    statusActive: 'Active',
    statusUnderReview: 'Under review',
    statusSold: 'Sold',
    statusExpired: 'Expired',
    fuelDiesel: 'Diesel',
    fuelPetrol: 'Petrol',
    fuelHybrid: 'Hybrid',
    fuelElectric: 'Electric',
    fuelGas: 'LPG',
    avatarBadType: 'Please choose an image.',
    avatarTooLarge: 'The image must be under 5 MB.',
    avatarSaved: 'Profile photo updated.',
    avatarFailed: 'Upload failed. Please try again.',
    exportDataError: 'Could not export your data. Please try again.',
    deleteAccountConfirmation: 'Are you sure? This cannot be undone.',
    deleteAccountError: 'Could not delete your account. Please try again.',
    confirmDeleteListing: 'Are you sure you want to delete this listing?',
    noSavedCars: 'No saved cars.',
    startBrowsing: 'Start browsing.',
    noRecentSearches: 'No recent searches.',
    noListingsYet: 'You don\'t have any listings yet.',
    expressSaleComingSoon: 'Express Sell is coming soon.',
    uploadingPhoto: 'Uploading…',
    welcomeBackMessage: 'Welcome back, {name}!',
    title: 'My Dashboard',
    subtitle: 'Manage your vehicle listings and account',
    welcome: 'Welcome back',
    savedCars: 'Saved Cars',
    lastSearch: 'Last Search',
    search: 'Search',
    yourListings: 'Your Listings',
    expressSale: 'Express Sale',
    express: 'Express Sale',
    contact: 'Contact',
    settings: 'Settings',
    saved: 'Saved',
    viewDetails: 'View Details',
    remove: 'Remove',
    startNewSearch: 'Start New Search',
    viewMyListings: 'View My Listings',
    savedOn: 'Saved on',
    welcomeBack: 'Welcome back',
    manageExperience: 'manage your car market experience',
    // Last Search Tab
    lastSearches: 'Recent Searches',
    recentSearchHistory: 'Your recent search history and saved searches',
    newSearch: 'New Search',
    resultsFound: 'results found',
    searchedOn: 'Searched on',
    searchAgain: 'Search Again',
    viewResults: 'View Results',
    results: 'Results',
    // User Listings Tab
    myListings: 'My Listings',
    carsListedForSale: 'Cars you have listed for sale',
    createNewListing: 'Create New Listing',
    newListing: 'New Listing',
    views: 'views',
    inquiries: 'inquiries',
    listed: 'Listed on',
    edit: 'Edit',
    view: 'View',
    delete: 'Delete',
    // Express Sale Tab
    expressSaleListings: 'Express Sale Listings',
    quickSaleRequests: 'Quick sale requests submitted to dealers',
    newExpressSale: 'New Express Sale',
    newExpress: 'New Express',
    underReview: 'Under Review',
    photos: 'photos',
    estimatedValue: 'Estimated Value:',
    submittedOn: 'Submitted on',
    // Contact Details Tab
    contactDetails: 'Contact Details',
    manageContactInfo: 'Manage your contact information and profile',
    personalInformation: 'Personal Information',
    updateProfileDetails: 'Update your profile details',
    changePhoto: 'Change Photo',
    firstName: 'First Name',
    lastName: 'Last Name',
    emailAddress: 'Email Address',
    phoneNumber: 'Phone Number',
    city: 'City',
    country: 'Country',
    saveChanges: 'Save Changes',
    // Account Settings Tab
    accountSettings: 'Account Settings',
    manageAccountPreferences: 'Manage your account settings and privacy preferences',
    notifications: 'Notifications',
    configureNotifications: 'Configure how you receive notifications',
    emailNotifications: 'Email Notifications',
    receiveUpdatesViaEmail: 'Receive updates via email',
    newListingsAlerts: 'New Listings Alerts',
    notifyNewCarsMatching: 'Get notifications about new cars matching your searches',
    priceDropAlerts: 'Price Drop Alerts',
    notifyPriceDrops: 'Get notifications when prices on saved cars drop',
    inquiryNotifications: 'Inquiry Notifications',
    notifyInquiries: 'Get notifications about inquiries on your listings',
    privacySettings: 'Privacy Settings',
    controlPrivacyPreferences: 'Control your privacy preferences and data sharing',
    profileVisibility: 'Profile Visibility',
    makeProfileVisible: 'Make your profile visible to other users',
    showContactInfo: 'Show Contact Information',
    displayContactOnListings: 'Display your contact information on listings',
    dataAnalytics: 'Data Analytics',
    helpImproveService: 'Help improve our service with usage analytics',
    accountManagement: 'Account Management',
    manageAccountAndData: 'Manage your account and data',
    downloadMyData: 'Download My Data',
    changePassword: 'Change Password',
    changePasswordDescription: 'Enter your current password and choose a new one.',
    currentPassword: 'Current Password',
    passwordChanged: 'Password Changed',
    passwordChangedSuccess: 'Your password has been updated successfully.',
    deleteAccount: 'Delete Account',
    // Success/Error Messages
    profileUpdatedSuccessfully: 'Profile updated successfully!',
    carRemovedFromSaved: 'Car removed from saved!',
    listingDeletedSuccessfully: 'Listing successfully deleted!'
  },

  // Saved cars
  savedCars: {
    savedLocally: {
      title: 'Saved on this device',
      description: 'Sign in to keep your saved cars on all your devices.',
      signIn: 'Sign in',
    },
    title: 'Saved Cars',
    subtitle: 'Manage your saved vehicles and wishlist',
    filterBySavedDate: 'Filter by saved date',
    filterByPriceRange: 'Filter by price range',
    sortBy: 'Sort by',
    newest: 'Newest',
    oldest: 'Oldest',
    priceLowToHigh: 'Price: Low to High',
    priceHighToLow: 'Price: High to Low',
    noSavedCars: 'No saved cars',
    startBrowsing: 'Start browsing vehicles to save favorites',
    browseVehicles: 'Browse Vehicles',
    savedOn: 'Saved',
    removeFromSaved: 'Remove from saved',
    viewDetails: 'Posmotret detali',
    contactDealer: 'Contact',
    scheduleViewing: 'Zaplanirovat osmotr',
    compareVehicles: 'Sravnit vehiclesa',
    selectToCompare: 'Select Vehicles for Comparison',
    compare: 'Sravnit',
    clearSelection: 'Ochistit vybor',
    clearAll: 'Clear All'
  },

  // Prodat vehicleso
  sellVehicle: {
    title: 'Sell Your Vehicle',
    subtitle: 'Create detailed listing for your vehicle',
    stepIndicator: 'Step {current} of {total}',
    basicInfo: 'Basic Information',
    vehicleDetails: 'Vehicle Details',
    photosUpload: 'Upload Photos',
    pricing: 'Pricing',
    review: 'Review and Publish',
    
    // Basic Information
    make: 'Make',
    model: 'Model',
    year: 'Year',
    mileage: 'Mileage',
    km: 'km',
    condition: 'Condition',
    conditionOptions: {
      excellent: 'Excellent',
      good: 'Good',
      fair: 'Fair',
      poor: 'Poor'
    },
    fuelType: 'Fuel type',
    transmission: 'Transmission',
    transmissionTypes: {
      manual: 'Manual',
      automatic: 'Automatic',
      semiautomatic: 'Semi-Automatic'
    },
    bodyType: 'Body Type',
    
    // Vehicle Details
    engineSize: 'Engine Size (L)',
    horsepower: 'Horsepower',
    color: 'Color',
    numberOfDoors: 'Number of doors',
    numberOfSeats: 'Number of seats',
    features: 'Specifications',
    safetyFeatures: 'Safety Features',
    description: 'Description',
    descriptionPlaceholder: 'Describe your vehicle, its history, condition...',
    
    // Photos
    uploadPhotos: 'Upload photos',
    dragDropPhotos: 'Drag and drop photos here, or click to select',
    maxPhotos: 'Maximum 20 photos',
    photoRequirements: 'Photo Requirements',
    requirementsList: [
      'High quality (minimum 800x600 pixels)',
      'JPG, PNG or WebP format',
      'Maximum 5MB per photo',
      'Photos from all sides of vehicle',
      'Interior photos',
      'Engine and odometer photos'
    ],
    
    // Pricing
    askingPrice: 'Asking Price',
    marketValue: 'Market Value',
    priceAnalysis: 'Price Analysis',
    competitive: 'Competitive',
    aboveMarket: 'Above Market',
    belowMarket: 'Below Market',
    negotiable: 'Negotiable',
    contactPreferences: 'Contact Preferences',
    allowPhoneCalls: 'Allow phone calls',
    allowMessages: 'Allow messages',
    allowEmails: 'Allow emails',
    
    // Review
    reviewListing: 'Review Listing',
    publishListing: 'Publish Listing',
    saveDraft: 'Save Draft',
    termsAndConditions: 'Terms and Conditions',
    agreeToTerms: 'I agree to the terms and conditions',
    
    // Messages
    listingPublished: 'Listing published successfully!',
    draftSaved: 'Draft saved',
    errorSaving: 'Error saving listing',
    continue: 'Continue',
    previous: 'Previous',
    next: 'Next'
  },

  // Home stranitsa
  indexPage: {
    quickFilters: {
      title: 'Quick Filters',
      allVehicles: 'All Vehicles',
      cars: 'Cars',
      trucks: 'Trucks',
      motorcycles: 'Motorcycles',
      electric: 'Electric',
      luxury: 'Luxury'
    },
    stats: {
      title: 'Why CarMarket365?',
      vehiclesAvailable: 'Available Vehicles',
      verifiedDealers: 'Verified Dealers',
      happyCustomers: 'Happy Customers',
      yearsExperience: 'Years Experience'
    },
    featuredListings: {
      title: 'Featured Listings',
      subtitle: 'Selected vehicles from our partners',
      viewAll: 'View All'
    },
    howItWorks: {
      title: 'Kak eto rabotaet',
      subtitle: 'Find your ideal vehicle in three simple steps',
      steps: [
        {
          title: 'Naydite vehiclesa',
          description: 'Browse our extensive database of verified vehicles'
        },
        {
          title: 'Compare Options',
          description: 'Compare prices, features and reviews'
        },
        {
          title: 'Pokupayte s uverennostyu',
          description: 'Buy from trusted dealers with warranties'
        }
      ]
    },
    popularBrands: {
      title: 'Populyarn marki',
      subtitle: 'Issleduyte vehiclesa ot vedushchikh avtoproizvoditeley'
    },
    testimonials: {
      title: 'What our customers say',
      subtitle: 'Read real reviews from our satisfied customers'
    },
    newsletter: {
      title: 'Stay Updated',
      subtitle: 'Get the latest listings and exclusive offers delivered directly to your email',
      emailPlaceholder: 'Enter your email',
      subscribe: 'Subscribe'
    },
    cta: {
      bur: {
        title: 'Gotovy kupit?',
        subtitle: 'Find your ideal vehicle today',
        button: 'Prosmotret vehiclesa'
      },
      seller: {
        title: 'Khotite prodat?',
        subtitle: 'List your vehicle for sale in minutes',
        button: 'Sell Vehicle'
      }
    }
  },

  // Stranitsy oshibok

  // Yuridicheskie stranitsy
  legal: {

    cookies: {
      title: 'Politika cookies',
      subtitle: 'Kak my ispolzuem cookies dlya uluchsheniya vashego experience.',
      backToHome: 'Back to Home',
      policyTitle: 'Nasha policy cookies',
      policyDescription: 'My ispolzuem cookies dlya predostavleniya naibetter vozmozhn servisa.',
      policyText: 'Cookies — eto notbolshie tekstov fayly, sokhranyaem na vashem ustroystve pri poseshchenii nashego sayta. Oni pomogayut nam obespechit personalizirovan opyt.',
      
      makdatang: {
        title: 'Markdatangov cookies',
        features: [
          'Relevantn reklama',
          'Izmerenie effektivnotss reklamy',
          'Personalization kontenta',
          'Otslezhivanie konversiy'
        ]
      },
      
      managementTitle: 'Upravlenie nastroykami cookies',
      managementDescription: 'U vas est pol kontrol nad cookies, kotor my ispolzuem na vashem ustroystve.',
      
      browserTitle: 'Settings brauzera',
      browserFeatures: [
        'Zablokirovat ili razreshit cookies',
        'Udalit sushchestvuyushchie cookies',
        'Ustanovit srok deystviya cookies',
        'Upravlyat cookies trdatakh storon'
      ],
      
      platformTitle: 'Elementy upravleniya platform',
      platformFeatures: [
        'Cookie Settings Center',
        'Varianty otkaza',
        'Detaln nastroyki upravleniya',
        'Regular Settings Updates'
      ],
      
      questionsTitle: 'Voprosy o cookies?',
      questionsText: 'Esli u vas est questions o our politike cookies ili nuzhna help v upravlenii nastroykami, contact s nami po adresu info@carmarket365.com',
      returnToPlatform: 'Return to Platform',
      cookieSupport: 'Support cookies'
    },

  },

  // Dealer Dashboard
  dealerDashboard: {
    title: 'Dealer Dashboard',
    subtitle: 'Manage your listings, track performance and grow your business',
    breadcrumb: 'Dealer Dashboard',
    drivingYourSuccess: 'driving your success',

    // Tab navigation
    tabs: {
      profile: 'Profile',
      overview: 'Overview',
      myListings: 'My Listings',
      inquiries: 'Inquiries',
      analytics: 'Analytics',
      expressListings: 'Express Listings',
    },

    // Error states
    error: {
      title: 'Dashboard Error',
      description: 'We\'re having trouble loading your dashboard data. Please try refreshing the page.',
      refresh: 'Refresh Page',
    },

    // Loading states
    loading: {
      listings: 'Loading your listings...',
      express: 'Loading express sale opportunities...',
    },

    // Overview tab
    overview: {
      // Stats cards
      stats: {
        activeListings: {
          title: 'Active Listings',
          description: 'Currently online',
          fromLastMonth: '+12% from last month',
        },
        totalViews: {
          title: 'Total Views',
          description: 'All time',
          fromLastMonth: '+18% from last month',
        },
        inquiries: {
          title: 'Inquiries',
          description: 'Sent through the website',
          fromYesterday: '+3 from yesterday',
        },
        revenue: {
          title: 'Revenue',
          description: 'Listings marked as sold',
          fromLastMonth: '+8% from last month',
        },
      },

      // Performance section
      performance: {
        title: 'Monthly Performance',
        description: 'Cars you marked as sold',
        conversionRate: 'Conversion Rate',
        monthlyData: {
          thisMonth: 'This month',
          lastMonth: 'Last month',
          sold: 'sold',
        },
      },
      
      // Recent inquiries
      recentInquiries: {
        title: 'Recent Inquiries',
        description: 'Latest client requests',
        anonymous: 'Anonymous',
        noRecentInquiries: 'No recent inquiries',
        inquiryTypes: {
          viewing: 'Viewing',
          price: 'Price Inquiry',
          financing: 'Financing',
        },
        timeAgo: {
          hoursAgo: 'hours ago',
        },
      },
      
      // Action buttons
      actions: {
        addNewListing: 'Add New Listing',
        viewAnalytics: 'View analytics',
      },
    },
    
    // My Listings tab
    myListings: {
      title: 'My Listings',
      
      // Search and filters
      searchPlaceholder: 'Search listings...',
      filterByStatus: 'Filter by status',
      statusOptions: {
        allStatus: 'All Status',
        active: 'Active',
        sold: 'Sold',
        pending: 'Pending',
      },
      exportReport: 'Export Report',
      export: 'Export',
      
      // Table headers
      tableHeaders: {
        car: 'Car',
        price: 'Price',
        status: 'Status',
        views: 'Views',
        inquiries: 'Inquiries',
        listed: 'Listed',
        lastUpdated: 'Last Updated',
        makeModel: 'Make/Model',
        actions: 'Actions',
      },

      // Status badges
      statusBadges: {
        active: 'Active',
        sold: 'Sold',
        pending: 'Pending',
        draft: 'Draft',
      },

      // Actions
      actions: {
        viewListing: 'View Listing',
        editListing: 'Edit Listing',
        deleteListing: 'Delete Listing',
      },

      // Mobile card labels
      listed: 'Listed',
      updated: 'Updated',

      // Mobile view
      mobileView: {
        views: 'views',
        inquiries: 'requests',
      },
      deleteFailed: 'Failed to delete the listing. Please try again.',
    },

    // Inquiries tab
    inquiries: {
      title: 'Customer Inquiries',
      description: 'Manage and respond to customer inquiries',
      anonymous: 'Anonymous',
      noEmail: 'No email',
      noInquiriesYet: 'No inquiries yet',
      inquiryTypes: {
        testDriveRequest: 'Test Drive Request',
        priceInquiry: 'Price Inquiry',
      },
      status: {
        new: 'new',
        responded: 'responded',
        closed: 'closed',
      },
      actions: {
        respond: 'Respond',
        replied: 'Replied',
      },
      respondModal: {
        error: 'The reply was not sent. Please try again.',
        title: 'Respond to Inquiry',
        description: 'Your response will be sent to the customer by email.',
        from: 'From',
        about: 'About',
        message: 'Message',
        yourResponse: 'Your Response',
        responsePlaceholder: 'Write your response here...',
        send: 'Send Response',
      },
      time: {
        hoursAgo: 'hours ago',
        dayAgo: 'day ago',
      },
      typeLabels: {
        GENERAL: 'General question',
        TEST_DRIVE: 'Test drive',
        FINANCING: 'Financing',
        TRADE_IN: 'Trade-in',
        PRICE_NEGOTIATION: 'Price negotiation',
        TECHNICAL_DETAILS: 'Technical details',
        INSPECTION: 'Inspection',
      },
    },

    // Analytics tab
    analytics: {
      popularListings: {
        title: 'Popular Listings',
        description: 'Your most viewed listings',
        views: 'views',
        inquiries: 'inquiries',
        noData: 'No listings data available',
      },
      performanceMetrics: {
        title: 'Performance Metrics',
        description: 'Key performance indicators',
        metrics: {
          averageTimeToSell: 'Average Time to Sell',
          conversionRate: 'Conversion Rate',
          averageListingViews: 'Average Listing Views',
          responseTime: 'Response Time',
        },
        values: {
          days: 'days',
          hours: 'hours',
        },
      },
    },

    // Express Sale Listings tab
    expressListings: {
      title: 'Express Sale Listings',
      description: 'Private sellers looking for quick sales in your area',
      newListings: 'new',
      searchPlaceholder: 'Search express listings...',
      filterByStatus: 'Status',
      expressBadge: 'Express',
      sellerContact: 'Seller Contact',
      submittedOn: 'Submitted on',
      privateSeller: 'Private Seller',
      anonymousSeller: 'Anonymous Seller',
      dealersInterested: 'dealer(s) interested',
      statusOptions: {
        allStatus: 'All Status',
        new: 'New',
        contacted: 'Contacted',
        sold: 'Sold',
        expired: 'Expired',
      },
      statusBadges: {
        new: 'New',
        sold: 'Sold',
        expired: 'Expired',
      },
      actions: {
        contact: 'Contact Seller',
        viewContact: 'View Contact',
      },
      emptyState: {
        title: 'No Express Listings',
        description: 'Private sellers haven\'t submitted any express sale requests yet.'
      },
      info: {
        title: 'About Express Sale Listings',
        description: 'These are listings from private sellers who want to sell their cars quickly. You can contact them directly to make offers and help facilitate sales in your area.'
      },
    },

    // Footer message
    footerMessage: 'Professional dealer tools - ',
    activeListingsCount: 'active listings',

    // Profile tab
    profile: {
      title: 'Dealer profile',
      description: 'Buyers see this on your dealer page and in the dealer list.',
      logo: 'Logo',
      logoHint: 'JPG, PNG or WebP, up to 5 MB.',
      uploadLogo: 'Upload logo',
      changeLogo: 'Change logo',
      removeLogo: 'Remove logo',
      businessName: 'Business name',
      about: 'About your business',
      address: 'Address',
      city: 'City',
      phone: 'Phone',
      website: 'Website',
      save: 'Save profile',
      saving: 'Saving...',
      saved: 'Profile saved.',
      saveError: 'The profile was not saved.',
      loadError: 'Your profile could not be loaded.',
      badType: 'Choose a JPG, PNG or WebP image.',
      tooLarge: 'The image must be smaller than 5 MB.',
    },
  },

  // Admin Dashboard
  adminDashboard: {
    title: 'Administrator Panel',
    subtitle: 'Platform management, monitoring and comprehensive admin control',

    // Tab navigation
    tabs: {
      overview: 'Overview',
      dealers: 'Dealers',
      allListings: 'All Listings',
      userManagement: 'User Management',
      reports: 'Reports',
    },

    // Dealer approval tab
    dealers: {
      title: 'Dealer approval',
      description: 'Dealers waiting for your decision are listed first.',
      waiting: 'Waiting for review: {count}',
      loading: 'Loading dealers...',
      empty: 'No dealers have signed up yet.',
      loadError: 'Could not load the dealers.',
      updateError: 'Could not update the dealer. Please try again.',
      retry: 'Retry',
      signedUp: 'Signed up {date}',
      status: {
        notSet: 'Not set',
        PENDING: 'Pending',
        APPROVED: 'Approved',
        SUSPENDED: 'Suspended',
        REJECTED: 'Rejected',
      },
      actions: {
        approve: 'Approve',
        reject: 'Reject',
        suspend: 'Suspend',
        cancel: 'Cancel',
      },
      confirm: {
        APPROVED: {
          title: 'Approve {name}?',
          description: 'The dealer will appear in the public dealer list and can see Express Sell listings.',
        },
        REJECTED: {
          title: 'Reject {name}?',
          description: 'The dealer will not appear in the public dealer list or see Express Sell listings. You can approve them later.',
        },
        SUSPENDED: {
          title: 'Suspend {name}?',
          description: 'The dealer is removed from the public dealer list and loses access to Express Sell listings. You can approve them again later.',
        },
      },
    },

    // Overview tab
    overview: {
      stats: {
        totalUsers: {
          title: 'Total Users',
          description: '+12.5% from last month',
          fromLastMonth: '+12.5% from last month',
        },
        activeDealers: {
          title: 'Active Dealers',
          description: '+8.2% from last month',
          newThisMonth: '+8.2% from last month',
        },
        totalListings: {
          title: 'Total Listings',
          description: '+15.3% from last month',
          today: '+15.3% from last month',
        },
        platformRevenue: {
          title: 'Platform Revenue',
          description: '+22.1% from last month',
          fromLastMonth: '+22.1% from last month',
        },
      },
      recentActivity: {
        title: 'Recent Activity',
        description: 'Latest platform actions and events',
        activities: {
          newDealerRegistration: 'New dealer registration',
          listingFlaggedForReview: 'Listing flagged for review',
          userAccountSuspended: 'User account suspended',
          paymentProcessed: 'Payment processed',
        },
        timeAgo: {
          hoursAgo: 'hours ago',
        },
      },
      systemHealth: {
        title: 'System Health',
        description: 'Platform performance metrics',
        metrics: {
          serverUptime: 'Server Uptime',
          averageResponseTime: 'Average Response Time',
          activeSessions: 'Active Sessions',
          errorRate: 'Error Rate',
        },
      },
      actions: {
        manageUsers: 'Manage Users',
        viewReports: 'View detailed reports',
      },
    },

    // All Listings tab
    allListings: {
      confirmDelete: 'Are you sure you want to delete this listing?',
      title: 'All Listings',
      searchPlaceholder: 'Search listings...',
      filterByStatus: 'Filter by status',
      statusOptions: {
        allStatus: 'All Statuses',
        active: 'Active',
        sold: 'Sold',
        pending: 'Pending',
        flagged: 'Flagged',
      },
      tableHeaders: {
        image: 'Image',
        title: 'Title',
        category: 'Category',
        seller: 'Seller',
        price: 'Price',
        status: 'Status',
        created: 'Created',
        actions: 'Actions',
      },
      statusBadges: {
        active: 'Active',
        sold: 'Sold',
        pending: 'Pending',
        flagged: 'Flagged',
      },
      actions: {
        viewListing: 'View Listing',
        editListing: 'Edit Listing',
        deleteListing: 'Delete Listing',
      },
    },

    // User Management tab
    userManagement: {
      confirmSuspend: 'Suspend this user? They lose access to their account immediately.',
      title: 'User Management',
      description: 'View and manage all platform users',
      searchPlaceholder: 'Search by email or name...',
      roleFilter: {
        placeholder: 'Role',
        options: {
          allRoles: 'All Roles',
          customer: 'Customer',
          dealer: 'Dealer',
          admin: 'Admin',
        },
      },
      tableHeaders: {
        user: 'User',
        role: 'Role',
        status: 'Status',
        joinDate: 'Join Date',
        lastLogin: 'Last Login',
        actions: 'Actions',
      },
      roleBadges: {
        admin: 'Administrator',
        dealer: 'Dealer',
        customer: 'Customer',
      },
      statusBadges: {
        active: 'Active',
        suspended: 'Suspended',
        pending: 'Pending',
      },
      statusMessages: {
        joinedOn: 'Joined On',
        lastLoginOn: 'Last Login',
        neverLoggedIn: 'Never logged in',
      },
      actions: {
        viewProfile: 'View Profile',
        editUser: 'Edit User',
        suspendUser: 'Suspend User',
        activateUser: 'Activate User',
      },
    },

    // Reports tab
    reports: {
      platformStatistics: {
        title: 'Platform Statistics',
        description: 'Key platform indicators',
        metrics: {
          totalRevenue: 'Total Revenue',
          newUserRegistrations: 'New User Registrations',
          successfulTransactions: 'Successful Transactions',
          averageListingPrice: 'Average Listing Price',
        },
      },
      contentModeration: {
        title: 'Content Moderation',
        description: 'Content requiring verification',
        items: {
          flaggedListings: 'Flagged Listings',
          pendingDealerApplications: 'Pending Dealer Applications',
          reportedUsers: 'Reported Users',
          disputes: 'Disputes',
        },
      },
    },

    // Footer message
    footerMessage: 'Administrative Control - ',
    systemStatus: 'System Status: Online',
  },

  uiDemo: {
    title: 'Demonstration UI-komponotntov',
    subtitle: 'Izuchite nashu dizayn-sistemu i UI-komponotnty',
    components: 'Components',
    forms: 'Forms',
    buttons: 'Knopki',
    cards: 'Kartochki',
  },

  // Test strany
  countryTest: {
    title: 'Test razdeleniya po stranam',
    subtitle: 'Proverte, kak listings carey filteruyutsya po stranot/poddomenu',
    currentCountryConfiguration: 'Tekushch konfiguration strany',
    currentCountryDescription: 'Eto pokazyvaet tekushchuyu opredelennuyu country i ee nastroyki',
    detectedCountry: 'Opredelenn strana',
    domain: 'Domen',
    languages: 'Languages',
    developmentMode: 'Rezhim razrabotki',
    enabled: 'Enabled',
    disabled: 'Disabled',
    developmentCountrySwitcher: 'Pereklyuchatel stran razrabotki',
    switcherDescription: 'Pereklyuchaytes mezhdu stranami dlya testirovaniya funktsii razdeleniya',
    selectTestCountry: 'Select test country',
    chooseCountryToTest: 'Choose country to test',
    selectCountryPlaceholder: 'Select country...',
    resetToDefault: 'Sbrosit na po umolchaniyu',
    noteTitle: 'Primechanie:',
    noteText: 'V prodakshenot strany avtomaticheski definotsya iz poddomena (naprimer, mk.carmaket365.com, al.carmaket365.com). Etot pereklyuchatel rabotaet tolko v rezhime razrabotki.',
    carListingsFor: 'Obyavleniya carey dlya',
    carListingsDescription: 'dolzhny poyavitsya nizhe',
    loadingCars: 'Zagruzka carey...',
    foundCars: 'Naydeno {count} car(ey) v {country}',
    countryFilteredResults: 'Resulty, otfilterovann po stranot',
    noCarsFound: 'Cars not naydeny',
    noCarsFoundDescription: 'V nastoyashchee time v {country} nott opublikovann carey.',
    tryDifferentCountry: 'Poprobuyte pereklyuchitsya na another country s helpyu pereklyuchatelya vyshe.',
    howItWorks: 'Kak eto rabotaet',
    automaticCountryDetection: 'Automatic opredelenie strany',
    automaticDetectionDescription: 'Sistema avtomaticheski opredelyaet country iz poddomena (naprimer, mk.carmaket365.com dlya Makedonii, al.carmaket365.com dlya Albanii).',
    countrySpecificListings: 'Obyavleniya, spetsifichn dlya strany',
    countrySpecificDescription: 'Obyavleniya carey avtomaticheski filteruyutsya dlya pokaza tolko carey iz tekushchey strany. Eto obespechivaet, chto polzovateli v Makedonii vidyat tolko makedonskie listings, albanskie polzovateli vidyat tolko albanskie listings i t.d.',
    crossCountryProtection: 'Zashchita mezhdu stranami',
    crossCountryDescription: 'If someone tries to access a car listing from another country (through a direct URL), they will receive an error message that the listing is not accessible in their region.',
    listingSubmission: 'Podacha listings',
    listingSubmissionDescription: 'Kogda polzovateli podayut nov listings carey, kod strany avtomaticheski ustanavlivaetsya na osnove ikh tekushchego poddomena, obespechiv vidimost obyavleniy tolko v pravilnoy stranot.',
  },

  // Formy i polya vvoda

  // Static content for About page
  about: {
    values: {
      trustTransparency: 'Trust and transparency',
      trustTransparencyDesc: 'We believe in fair prices, clear communication and long-term relationships with our users.',
      customerFirst: 'Customers first',
      customerFirstDesc: 'Every decision we make is focused on giving our users the best possible experience.',
      qualityAssurance: 'Verified dealers',
      qualityAssuranceDesc: 'We review and approve every dealer before they can post, and we remove suspicious listings.',
      innovation: 'Innovation',
      innovationDesc: 'We keep improving the platform with modern technology to serve you better.',
    },
    content: {
      heroTitle: 'About CarMarket365',
      heroSubtitle: 'Our mission is to make buying and selling cars simple, transparent and enjoyable. We connect buyers and sellers across Macedonia and the region with trust and innovation.',
      joinTeam: 'Join our team',
      contactUs: 'Contact us',
      missionTitle: 'Our mission',
      missionContent: 'To transform how people buy and sell cars with a transparent, trustworthy and easy-to-use platform that connects people with the right car.',
      missionDescription: 'We believe everyone deserves access to reliable transport and fair prices, without the stress and uncertainty that traditionally come with buying a car.',
      visionTitle: 'Our vision',
      visionContent: 'To become the most trusted car marketplace in the region, where every transaction is built on transparency, quality and customer satisfaction.',
      visionDescription: 'We imagine a future where buying or selling a car takes just a few clicks, with full confidence in the process and the result.',
      valuesTitle: 'Our values',
      valuesDescription: 'These core principles guide everything we do',
      teamTitle: 'Meet our team',
      teamDescription: 'People dedicated to improving how cars are bought and sold',
      connect: 'Connect',
      journeyTitle: 'Our journey',
      journeyDescription: 'Key milestones in our story',
      awardsTitle: 'Awards and recognition',
      awardsDescription: 'Recognition for our innovation and service',
      ctaTitle: 'Ready to get started?',
      ctaDescription: 'Whether you\'re looking for your next car or want to sell yours, we\'re here for you.',
      browseCars: 'Browse cars',
    },
  },

  carReviews: {
    title: 'Car Reviews',
    subtitle: 'Expert reviews and user feedback to help you make informed decisions when buying your next car.',
    backToHome: 'Back to Home',
    
    // Main content
    overviewTitle: 'Car Reviews & Ratings',
    overviewDescription: 'Comprehensive reviews to help you make informed vehicle purchasing decisions.',
    overviewText: 'Our car reviews section provides detailed analysis from automotive experts and real owner experiences to help you understand all aspects of the vehicles you\'re considering.',
    
    // Review types
    expertReviews: {
      title: 'Expert Reviews',
      features: [
        'Professional automotive journalism',
        'Detailed performance analysis',
        'Safety and reliability ratings',
        'Comparative vehicle testing'
      ]
    },
    ownerReviews: {
      title: 'Owner Reviews',
      features: [
        'Real ownership experiences',
        'Long-term reliability insights',
        'Maintenance cost understanding',
        'Daily driving impressions'
      ]
    },
    ratingSystem: {
      title: 'Rating System',
      features: [
        '5-star rating system',
        'Category-specific scoring',
        'Overall recommendations',
        'Pros and cons breakdown'
      ]
    },
    marketInsights: {
      title: 'Market Analytics',
      features: [
        'Resale value analysis',
        'Market trend reports',
        'Best value recommendations',
        'Seasonal buying guides'
      ]
    },
    
    // Categories
    categoriesTitle: 'Review Categories',
    categoriesDescription: 'Our reviews cover all aspects of vehicle ownership and performance.',
    performance: {
      title: 'Performance & Driving',
      items: [
        'Engine power and responsiveness',
        'Fuel efficiency and range',
        'Handling and road stability',
        'Braking performance'
      ]
    },
    comfort: {
      title: 'Comfort & Interior',
      items: [
        'Seat comfort',
        'Interior space and storage',
        'Technology features',
        'Build quality and materials'
      ]
    },
    safety: {
      title: 'Safety & Reliability',
      items: [
        'Safety ratings and features',
        'Reliability and service history',
        'Warranty coverage',
        'Recall history'
      ]
    },
    
    // Coming soon
    comingSoonTitle: 'Reviews Coming Soon!',
    comingSoonText: 'We\'re currently building our comprehensive review database. Expert reviews and owner feedback will be available soon to help guide your car buying decisions.',
    browseCars: 'Browse Available Cars',
    exploreInventory: 'Explore Inventory'
  },

  safetyTips: {
    title: 'Safety Tips',
    subtitle: 'Stay safe when buying and selling vehicles on our platform.',
    backToHome: 'Back to Home',
    mainTitle: 'Your Safety Guide',
    mainDescription: 'Essential safety tips for a secure car buying and selling experience.',
    safetyOverview: 'At CarMarket365, your safety is our priority. Whether you are buying or selling a vehicle, following these guidelines will help ensure a smooth, secure, and successful transaction.',
    meetingSafety: {
      title: 'Meeting Safety',
      items: [
        'Meet in a public, well-lit location',
        'Bring a friend or family member',
        'Inform someone of your plans',
        'Trust your instincts'
      ]
    },
    paymentSecurity: {
      title: 'Payment Security',
      items: [
        'Use secure payment methods',
        'Avoid cash for large transactions',
        'Verify payment before transfer',
        'Keep all transaction records'
      ]
    },
    vehicleInspection: {
      title: 'Vehicle Inspection',
      items: [
        'Always inspect the vehicle in person',
        'Request a professional inspection',
        'Check vehicle history report',
        'Test drive before purchasing'
      ]
    },
    redFlags: {
      title: 'Red Flags',
      items: [
        'Price significantly below market value',
        'Seller refuses in-person meeting',
        'Pressure to complete quickly',
        'Inconsistent vehicle information'
      ]
    },
    documentation: {
      title: 'Essential Documentation',
      description: 'Ensure all paperwork is in order before completing any transaction.',
      forBuyers: 'For Buyers',
      buyerItems: [
        'Verify vehicle registration',
        'Check for outstanding liens',
        'Review service history',
        'Confirm VIN matches documents'
      ],
      forSellers: 'For Sellers',
      sellerItems: [
        'Prepare all ownership documents',
        'Provide maintenance records',
        'Disclose known issues',
        'Complete transfer paperwork'
      ]
    },
    emergency: {
      title: 'Need to Report a Concern?',
      message: 'If you encounter suspicious activity or feel unsafe, please contact our safety team immediately.',
      browseCars: 'Browse Cars Safely',
      reportConcern: 'Report a Concern'
    }
  },

  expressSell: {
    title: 'Prodayte your car bystro',
    subtitle: 'Razmestite vash car za minuty s helpyu nashego ekspress-protsessa sellingng',
    backToHome: 'Back to Home',
    step: 'Shag',
    of: 'iz',
    carDetails: 'Vehicle Details',
    carDetailsDescription: 'Rasskazhite nam o vashem care, to create privlekateln listing',
    make: 'Make',
    makeRequired: 'Marka *',
    selectMake: 'Select Make',
    model: 'Model',
    modelRequired: 'Model *',
    selectModel: 'Select Model',
    year: 'Year',
    yearRequired: 'God *',
    selectYear: 'Select Year',
    mileage: 'Mileage',
    mileageRequired: 'Probeg *',
    enterMileage: 'Vvedite probeg',
    kilometers: 'kilometers',
    fuelType: 'Fuel type',
    fuelTypeRequired: 'Fuel type *',
    selectFuelType: 'Select Fuel Type',
    gasoline: 'Gasoline',
    diesel: 'Diesel',
    electric: 'Electric',
    hybrid: 'Hybrid',
    transmission: 'Transmission',
    transmissionRequired: 'Transmission *',
    selectTransmission: 'Select Transmission',
    manual: 'Manual',
    automatic: 'Automatic',
    condition: 'Condition',
    conditionRequired: 'Sostoyanie *',
    selectCondition: 'Select Condition',
    excellent: 'Excellent',
    veryGood: 'Very Good',
    good: 'Good',
    fair: 'Fair',
    price: 'Price',
    priceRequired: 'Price *',
    enterPrice: 'Enter asking price',
    euros: 'EUR',
    description: 'Description',
    descriptionOptional: 'Description (Optional)',
    enterDescription: 'Enter description',
    descriptionPlaceholder: 'Describe features, condition and history of your car...',
    photosAndContact: 'Photos and Contact',
    photosAndContactDescription: 'Add photos and your contact information',
    carPhotos: 'Car Photos',
    carPhotosRequired: 'Car Photos *',
    uploadPhotos: 'Upload Photos',
    photosUploaded: 'photos uploaded',
    contactInformation: 'Contact Information',
    fullName: 'Full Name',
    fullNameRequired: 'Full Name *',
    enterFullName: 'Enter your full name',
    phoneNumber: 'Phone number',
    phoneRequired: 'Telefon *',
    enterPhone: 'Vvedite nomer Phonea',
    emailAddress: 'Adres elektronnoy pochty',
    emailRequired: 'Email *',
    enterEmail: 'Vvedite adres elektronnoy pochty',
    location: 'Location',
    locationRequired: 'Mestopolozhenie *',
    enterLocation: 'Vvedite vashe mestopolozhenie',
    preview: 'Predvaritel view',
    previewDescription: 'Prosmotrite vashe listing before publikatsiey',
    yourListing: 'Your listing',
    listingPreview: 'Predvaritel view listings',
    photos: 'Fotografii',
    contactDetails: 'Kontaktn data',
    previous: 'Previous',
    next: 'Next',
    publishListing: 'Publish Listing',
    successMessage: 'Your vehicle has been successfully listed!',
    requiredField: 'This field is required',
  },



  dealers: {
    title: 'Find Verified Dealers',
    subtitle: 'Connect with verified dealers in your region. Quality cars, professional service and competitive prices.',
    searchDealers: 'Search dealers',
    dealerNameOrCity: 'Dealer name or city',
    allStates: 'All regions',
    allSpecialties: 'All specialties',
    sortBy: 'Sort by',
    sortByDistance: 'Sort by Distance',
    sortByRating: 'Sort by Rating',
    sortByInventory: 'Inventory',
    verifiedDealers: 'Verified Dealers',
    carsAvailable: 'Available Cars',
    averageRating: 'Average Rating',
  },

  registeredDealers: {
    loadFailed: 'We couldn\'t load the dealers. Please try again.',
    noDealers: 'No registered dealers yet. Check back soon.',
    title: 'Registered Dealers',
    subtitle: 'Browse our network of verified car dealers',
    viewProfile: 'View Profile',
    viewInventory: 'View Inventory',
    contactDealer: 'Contact Dealer',
    backToHome: 'Back to Home',
    allDealersVerified: 'All dealers verified',
    customerRated: 'Customer rated',
    supportAvailable: 'Support 24/7',
    browseNetwork: 'Browse our network of {count} verified dealers across Germany',
    reviews: 'reviews',
    verifiedSince: 'Verified since {year}',
    experience: 'Experience:',
    totalSales: 'Total sales:',
    viewDealerProfile: 'View Dealer Profile',
    years: 'years',
    
    // Dealer specialties
    specialties: {
      luxuryCars: 'Luxury Cars',
      suvs: 'SUVs',
      electricVehicles: 'Electric Vehicles',
      familyCars: 'Family Cars',
      compactCars: 'Compact Cars',
      hybrids: 'Hybrid Vehicles',
      sportsCars: 'Sports Cars',
      convertibles: 'Convertibles',
      performance: 'High Performance',
      mercedesBenz: 'Mercedes-Benz',
      porsche: 'Porsche',
      luxury: 'Luxury Brands',
      businessCars: 'Business Cars',
      fleetSales: 'Fleet Sales',
      leasing: 'Leasing Solutions',
      ecoFriendly: 'Eco-Friendly',
    },
    
    // Dealer descriptions
    descriptions: {
      autoMaxDescription: 'Leading luxury car dealer in Berlin with over 15 years of experience. Specializing in premium German brands.',
      cityMotorsDescription: 'Family-owned dealership serving Munich and surroundings. Known for excellent customer service and fair pricing.',
      ecoWheelsDescription: 'Leading specialist in electric and hybrid vehicles in Hamburg. Committed to sustainable vehicle solutions.',
      rheinAutoDescription: 'Sports car specialists in the Rhine region. Extensive collection of high-performance vehicles.',
      stuttgartLuxuryDescription: 'Authorized Mercedes-Benz and Porsche dealer in Stuttgart. Home of the finest German engineering.',
      nordFahrzeugeDescription: 'Corporate vehicle specialist serving Frankfurt\'s business district. Expert in fleet solutions and leasing.',
    },
  },

  // Additional translations for hardcoded text
  hardcodedFixes: {
    dealerSupport: {
      supportCenterText: 'We help dealers get the most out of CarMarket365: managing inventory, handling buyer enquiries and using the platform features.',
      dashboardSupport: {
        title: 'Dashboard support',
      },
      customerRelations: {
        title: 'Customer relations',
      },
      performanceOptimization: {
        title: 'Performance optimization',
      },
      technicalSupport: {
        title: 'Technical support',
      },
      gettingStarted: {
        title: 'Getting started as a dealer',
        description: 'Step-by-step guidance for setting up your dealer profile and getting results.',
        accountSetup: {
          title: 'Profile setup',
        },
        inventoryManagement: {
          title: 'Inventory management',
        },
        performanceTracking: {
          title: 'Performance tracking',
        },
      },
      helpSection: {
        title: 'Need help? We\'re here for you!',
        message: 'Email us at info@carmarket365.com or reach us through your dealer dashboard.',
        returnToPlatform: 'Back to the platform',
        goToDealerDashboard: 'Go to dealer dashboard',
      },
    },
    // Spetsifichno dlya CountryTestPage
    countryTestPage: {
      codeLabel: 'Kod:',
      loadingCars: 'Zagruzka carey...',
      errorPrefix: 'Oshibka:',
      carListingsFor: 'Spiski carey dlya',
      onlyListedDescription: 'Tolko cari, perechislenn v <strong>{country} ({code})</strong>, dolzhny poyavitsya nizhe',
      foundCarsIn: 'Naydeno {count} carey v {country}',
      countryFilteredResults: '🔒 Resulty, otfilterovann po stranot',
      noCarsFound: 'Cars not naydeny',
      noCarsInCountry: 'V nastoyashchee time nott carey, perechislenn v {country}.',
      trySwitchingCountry: 'Poprobuyte pereklyuchit country s helpyu pereklyuchatelya vyshe.',
      carIdAndCountry: 'ID: {id} | Strana: {country}',
      developmentNote: '<strong>Primechanie:</strong> V proizvodstve strany avtomaticheski definotsya iz poddomena (naprimer, mk.carmaket365.com, al.carmaket365.com). Etot pereklyuchatel rabotaet tolko v rezhime razrabotki.',
    },

    // AdminDashboard - status badges and mock data
    adminDashboard: {
      statusBadges: {
        suspended: 'Suspended',
      },
      mockData: {
        johnDealer: 'John Dealer',
        johnDealerEmail: 'john@example.com',
        annaCustomer: 'Anna Customer',
        annaCustomerEmail: 'anna@example.com',
        bobAdmin: 'Bob Admin',
        bobAdminEmail: 'bob@example.com',
        bmw3Series2022: 'BMW 3 Series 2022',
        sedan: 'Sedan',
        audiA42021: 'Audi A4 2021',
        premiumMotors: 'Premium Motors',
        premiumMotorsGmbH: 'Premium Motors GmbH',
        mercedesCClass2020: 'Mercedes C-Class 2020',
        luxury: 'Luxury',
        eliteCars: 'Elite Cars',
        suspiciousUser: 'Suspicious User',
        autoHausBerlin: 'Auto Haus Berlin',
        twoHoursAgo: '2 hours ago',
        fourHoursAgo: '4 hours ago',
        sixHoursAgo: '6 hours ago',
        eightHoursAgo: '8 hours ago',
      },
    },

    // DealerDashboard mock data

    // Hardcoded financing text


    // Dealer page - hardcoded strings


    // Dealer support page - hardcoded strings

    // Accessibility page - hardcoded strings

    // Cookie policy page - hardcoded strings

    // Safety tips page - hardcoded strings
  },

  // Okonchateln ispravleniya dlya ostavshegosya zhestko kodirovann angliysk teksta
  finalFixes: {
    expressSell: {
      carDetails: 'Car details',
      carDetailsDescription: 'Tell us about your car so dealers can make an offer',
      makeRequired: 'Make *',
      selectMake: 'Choose a make',
      modelRequired: 'Model *',
      selectModel: 'Choose a model',
      yearRequired: 'Year *',
      selectYear: 'Choose a year',
      mileageRequired: 'Mileage *',
      fuelTypeRequired: 'Fuel type *',
      selectFuelType: 'Choose a fuel type',
      transmissionRequired: 'Transmission *',
      selectTransmission: 'Choose a transmission',
      conditionLabel: 'Vehicle condition *',
      conditionPlaceholder: 'Choose a condition',
      uploadPhotos: 'Upload photos',
      uploadPhotosDescription: 'Add photos of your car to get better offers',
      priceAndDescription: 'Price and description',
      setPriceAndDescription: 'Set your price and describe your car',
      askingPriceEuros: 'Asking price (EUR) *',
      priceExample: 'e.g. 25.000',
      descriptionPlaceholder: 'Describe your car\'s key features, condition and history. More detail means more interested buyers.',
      contactInformation: 'Contact information',
      howShouldBuyersContact: 'How should dealers contact you?',
      fullNameRequired: 'Full name *',
      namePlaceholder: 'Enter your name',
      phoneNumberRequired: 'Phone number *',
      phonePlaceholder: '+389 XX XXX XXX',
      emailAddressRequired: 'Email address *',
      yourEmail: 'your.email@example.com',
      locationRequired: 'Location *',
      locationPlaceholder: 'Skopje, Macedonia',
      carDetailsStep: 'Car details',
      photosStep: 'Photos',
      priceDescriptionStep: 'Price and description',
      contactInfoStep: 'Contact information',
      backToHome: 'Back to home',
      title: 'Express Sell',
      listMyCarQuickly: 'Sell your car quickly to approved dealers',
      previous: 'Previous',
      next: 'Next',
      listMyCar: 'List my car',
    },
    // Page ExpressSell - Marki carey, model i zapolniteli
    
    // Page DealerSignUp - Zapolniteli form
    dealerSignUp: {
      firstNamePlaceholder: 'Ivan',
      lastNamePlaceholder: 'Petrov',
    },
    
    // Page SavedCars - Zapolnitel filtera
    
    // Page UIDemo - Demo zapolniteli
  },

  carDetail: {
    // Header and Navigation
    backToSearch: 'Back to search',
    
    // Vehicle Title and Info
    vehicleTitle: 'Vehicle Title',
    locationLabel: 'Location',
    priceLabel: 'Price',
    originalPrice: 'Original Price',
    savingsAmount: 'Discount',
    
    // Status Badges
    certified: 'Certified',
    featured: 'Featured',
    newArrival: 'New Arrival',
    priceReduced: 'Price Reduced',
    greatDeal: 'Great Deal',
    verified: 'Verified',
    
    // Image Gallery
    mainImage: 'Main Image',
    imageGallery: 'Image Gallery',
    viewFullscreen: 'View Fullscreen',
    imageCounter: 'of',
    noImages: 'No images available',
    noImage: 'No image',
    moreFromSeller: 'More from this seller',
    saveCar: 'Save car',
    shareCar: 'Share car',
    shareOnSocial: 'Share this listing',

    // Tabs
    tabs: {
      overview: 'Overview',
      features: 'Features',
      inspection: 'Inspection',
      history: 'History',
    },

    // Overview Tab
    overview: {
      vehicleDetails: 'Vehicle Details',
      mileage: 'Mileage',
      fuelType: 'Fuel Type',
      transmission: 'Transmission',
      year: 'Year',
      condition: 'Condition',
      exteriorColor: 'Exterior Color',
      interiorColor: 'Interior Color',
      bodyType: 'Body Type',
      drivetrain: 'Drivetrain',
      vin: 'VIN',
      description: 'Description',
      miles: 'km',
    },

    // Features Tab
    features: {
      title: 'Features',
      featuresAndOptions: 'Features & Options',
      noFeatures: 'No features listed for this vehicle.',
    },

    // Inspection Tab
    inspection: {
      title: 'Inspection Report',
      lastUpdated: 'Last Updated:',
      excellentCondition: 'Excellent Condition',
      pointInspection: 'Completed 150-point inspection',
      inspectionCompleted: 'inspection completed',
      inspectionScore: 'Inspection Score',
    },

    // History Tab
    history: {
      title: 'History',
      vehicleHistory: 'Vehicle History',
      listedForSale: 'Listed for sale',
      vehicleAdded: 'Vehicle added to marketplace',
      lastService: 'Last service',
      regularMaintenance: 'Regular maintenance completed',
    },

    // Action Buttons
    actions: {
      showPhone: 'Show',
      callDealer: 'Call Seller',
      messageSeller: 'Message on CarMarket365',
      sendMessage: 'Send Email',
      scheduleTestDrive: 'Schedule Test Drive',
      getPreApproved: 'Get Pre-Approved',
      calculatePayment: 'Calculate Payment',
      viewDealerProfile: 'View Seller Profile',
      viewAllDealerCars: 'View All Seller Cars',
      shareVehicle: 'Share Vehicle',
      saveToFavorites: 'Save to Favorites',
      removeFromFavorites: 'Remove from Favorites',
    },

    // Seller Information
    seller: {
      title: 'Seller',
      sellerInformation: 'Seller Information',
      dealerRating: 'Rating',
      reviews: 'reviews',
      verified: 'Verified',
      phone: 'Phone',
      email: 'Email',
      privateSeller: 'Private Seller',
      address: 'Address',
    },

    // Financing Section
    financing: {
      title: 'Financing',
      financingOptions: 'Financing Options',
      estimatedPayment: 'Estimated monthly payment',
      monthlyPayment: '/mo',
      basedOnTerms: 'Based on',
      aprForMonths: 'APR for',
      withDown: 'months with',
      getPreApproved: 'Get Pre-Approved',
      calculatePayment: 'Calculate Payment',
    },

    // Error States
    errors: {
      carNotFound: 'Car Not Found',
      failedToLoad: 'We couldn\'t load this car listing. Please try again later.',
      doesntExist: 'This car listing doesn\'t exist or has been removed.',
      hasBeenRemoved: 'This listing has been removed.',
      backToCars: 'Back to Cars',
    },

    // Loading States
    loading: {
      loadingVehicle: 'Loading vehicle...',
      loadingDetails: 'Loading details...',
    },

    // Contact and Communication
    contact: {
      contactDealer: 'Contact Seller',
      interestedIn: 'I\'m interested in this vehicle',
      preferredContactMethod: 'Preferred contact method',
      additionalMessage: 'Additional message',
      sendInquiry: 'Send Inquiry',
      callNow: 'Call Now',
      emailDealer: 'Email Seller',
      scheduleViewing: 'Schedule Viewing',
    },

    // Test Drive
    testDrive: {
      scheduleTestDrive: 'Schedule Test Drive',
      preferredDate: 'Preferred Date',
      preferredTime: 'Preferred Time',
      contactInfo: 'Contact Information',
      additionalNotes: 'Additional Notes',
      submitRequest: 'Submit Request',
    },

    // Share Feature
    share: {
      shareVehicle: 'Share Vehicle',
      shareOnSocial: 'Share on Social Media',
      copyLink: 'Copy Link',
      emailToFriend: 'Email to a Friend',
      generateQR: 'Generate QR Code',
    },
  },

    
    // Sravnotnie
    comparison: {
      title: 'Sravnotnie carey',
      clearAll: 'Clear All',
      compareCars: 'Sravnit cari',
      compareNow: 'Sravnit seychas',
      
      // Polya sravnotniya
      
      // Panotl sravnotniya
      byear: {
        compareCars: 'Sravnit cari',
        selected: 'vybrano',
        max: 'maks.',
        compare: 'Sravnit',
        clear: 'Clear',
      },
      
      // Neaccessno
      notAvailable: 'N/D',
    },
    
    // Financing Calculator
    financingCalculator: {
      title: 'Financing Calculator',
      
      // Sections
      
      // Fields
      
      // Metki
      
      // Knopki
      
      // Primechaniya
      notes: {
        estimate: 'This is an approximate calculation. Actual terms may differ.',
        disclaimer: 'Payment calculations are estimates and may not reflect actual loan terms.',
        taxesVary: 'Tax rates vary by location.',
        additionalFees: 'Additional fees may apply.',
      },
    },
  

  // Missing translations added - Essential keys



  // Navigation
  navigation: {
    backToHome: 'Back to Home',
  },

  // Mobile App Announcement
  mobileApp: {
    announcement: {
      banner: {
        text: 'Mobile app coming soon! Get notified when it launches.'
      },
      section: {
        title: 'Mobile App Coming Soon!',
        description: 'Take CarMarket365 with you everywhere. Get instant notifications for new listings, save favorites, and browse cars on the go.'
      },
      emailPlaceholder: 'Enter your email for updates',
      notifyMe: 'Get Notified',
      privacy: 'We\'ll only use your email to notify you about the mobile app launch. No spam, ever.',
      success: {
        title: 'You\'re on the list!',
        message: 'We\'ll notify you as soon as the CarMarket365 mobile app is available for download.'
      }
    },
    features: {
      notifications: 'Push Notifications',
      notificationsDesc: 'Get alerted instantly when new cars match your criteria',
      offline: 'Offline Access',
      offlineDesc: 'Browse saved cars and listings even without internet',
      seamless: 'Seamless Experience',
      seamlessDesc: 'All your web favorites and searches synced automatically'
    }
  },
  imageUpload: {
    dropActive: 'Drop images here',
    drop: 'Drag & drop images here',
    or: 'or',
    browse: 'browse files',
    limit: '{formats} up to {size}MB each',
    count: '{count}/{max} images uploaded',
    unsupportedType: 'This file type is not supported. Use {formats}.',
    tooLarge: 'The file is larger than {size}MB.',
    tooMany: 'You cannot upload more than {max} images.',
    processFailed: 'Failed to process the image',
    processed: '{done} of {total} processed',
    totalSize: 'Total size: {size}MB',
  },
  cookieBanner: {
    title: 'We use cookies',
    body: 'We use cookies to improve your experience and analyze site traffic.',
    learnMore: 'Learn more',
    decline: 'Decline',
    accept: 'Accept',
  },
};