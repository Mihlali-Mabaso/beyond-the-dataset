// Portfolio copy supplied by the owner. Add a URL to any entry when available.
window.PORTFOLIO_PROJECTS = [
  {
    title: 'Siza',
    subtitle: 'Offline, Privacy-Preserving Voice Emergency Response for Under-Resourced African Languages',
    category: 'Voice AI',
    featured: true,
    art: 'voice',
    description: 'An offline voice AI prototype for emergency speech recognition, with a primary focus on isiZulu alongside Sesotho and English.',
    context: 'Showcased for Deep Learning IndabaX South Africa 2026.',
    stack: ['Python', 'PyTorch', 'Whisper Tiny', 'Transformers', 'librosa', 'FFmpeg', 'matplotlib'],
    highlights: ['On-device speech transcription using Whisper Tiny and 16 kHz mono audio', 'Emergency intent labels for fire, medical, accident, intruder and none', 'Federated learning simulation across 10 edge devices and 15 rounds'],
    url: ''
  },
  {
    title: 'Cross-Institution Federated Credit & Claims Benchmark',
    subtitle: 'Privacy-Preserving Federated Risk Benchmarking Across Competing Financial Institutions',
    category: 'Federated Analytics',
    featured: true,
    art: 'benchmark',
    description: 'A benchmark prototype exploring how a bank, insurer and microlender can compare risk bands and loss severity without pooling raw customer records.',
    context: 'Built for SACAIR 2026 (UKZN), under the theme “Power, Justice and the Governance of AI”.',
    stack: ['Python', 'Flower', 'pandas', 'numpy', 'pytest'],
    highlights: ['110,000 synthetic records across institutional and external datasets', 'Standard Bank: 50,000 accounts · Santam: 20,000 policies and claims · Eleving: 10,000 accounts', 'Centralized baseline and federated comparison', 'Governed benchmark release and privacy-budget reporting'],
    url: 'https://github.com/Mihlali-Mabaso/synthetic-multi-tenant-data'
  },
  {
    title: 'SA Banking Transaction Analysis',
    subtitle: 'Apply Family Mastery',
    category: 'R · Data Analysis',
    art: 'benchmark',
    description: 'A South African banking dataset project using R’s apply family to clean and analyse 10,000 transactions for 500 customers.',
    context: 'Data generation, apply family solutions and output reports are complete.',
    stack: ['R', 'lapply', 'sapply', 'apply', 'tapply', 'vapply', 'mapply'],
    highlights: ['Mixed amounts and inconsistent dates', 'Missing merchant categories and duplicate transaction IDs', 'Customer outliers and monthly spending changes'],
    url: 'https://github.com/Mihlali-Mabaso/SA_Banking_Analysis'
  },
  {
    title: 'SmartBank',
    subtitle: 'My EF Core Learning Journey',
    category: '.NET · Learning',
    art: 'bank',
    description: 'A digital banking learning project built with ASP.NET Core MVC and Entity Framework Core.',
    context: 'Phase 1 covers the data layer, entity relationships and the initial migration.',
    stack: ['ASP.NET Core MVC', 'EF Core', 'SQL Server LocalDB', 'C#'],
    highlights: ['Customer, Account and AccountType models', 'Transaction, Category, Budget and PendingTransaction entities', 'One-to-many relationships and data annotations'],
    url: 'https://github.com/Mihlali-Mabaso/SmartBank'
  },
  {
    title: 'Silver Bank',
    subtitle: 'Flutter application',
    category: 'Flutter · Dart',
    art: 'bank',
    description: 'A banking application concept focused on personal safety during situations of financial coercion.',
    context: 'The Flutter project explores a cross-platform user experience.',
    stack: ['Flutter', 'Dart'],
    highlights: [],
    url: 'https://github.com/Mihlali-Mabaso/silver-bank-app'
  },
  {
    title: 'Silver Bank Backend',
    subtitle: 'ASP.NET Core Web API',
    category: '.NET · API',
    art: 'bank',
    description: 'The standalone backend companion to Silver Bank, developed for the Standard Bank & BBD Hackathon.',
    context: 'The prototype uses a simulated banking data layer and provides interactive API documentation.',
    stack: ['C#', 'ASP.NET Core 8', 'Swagger'],
    highlights: [],
    url: 'https://github.com/Mihlali-Mabaso/SilverBank-Backend'
  },
  {
    title: 'Federated Analytics Platform',
    subtitle: 'Cross-institutional clinical trial recruitment',
    category: 'Federated Analytics',
    art: 'benchmark',
    description: 'A privacy-preserving federated analytics platform for cross-institutional patient recruitment in clinical trials.',
    context: '',
    stack: ['Flower', 'FastAPI', 'Streamlit', 'Docker'],
    highlights: [],
    url: 'https://github.com/Mihlali-Mabaso/federated-analytics-platform'
  }
];
