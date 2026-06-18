// সোনার বাংলা ট্রাভেল - Site Content

export const siteContent = {
  meta: {
    title: "সোনার বাংলা ট্রাভেল",
    description: "বাংলাদেশের বিশ্বস্ত ভ্রমণ সঙ্গী। কক্সবাজার থেকে দুবাই — পরিকল্পনা, বুকিং এবং সম্পূর্ণ গাইড। সাশ্রয়ী মূল্যে নিরাপদ ও ঝামেলামুক্ত ভ্রমণ অভিজ্ঞতা।",
    lang: "bn"
  },

  header: {
    logo: "সোনার বাংলা ট্রাভেল",
    nav: [
      { label: "গন্তব্য", href: "#destinations" },
      { label: "প্যাকেজ", href: "#packages" },
      { label: "আমাদের সম্পর্কে", href: "#about" },
      { label: "যোগাযোগ", href: "#contact" }
    ],
    cta: "বুক করুন"
  },

  hero: {
    badge: "🌍 বাংলাদেশের বিশ্বস্ত ভ্রমণ সঙ্গী",
    headline: "আপনার স্বপ্নের ভ্রমণ শুরু হোক এখানে",
    highlightText: "স্বপ্নের ভ্রমণ",
    subtext: "কক্সবাজার থেকে দুবাই — পরিকল্পনা, বুকিং এবং সম্পূর্ণ গাইড, সব কিছু এক জায়গায়। সাশ্রয়ী মূল্যে নিরাপদ ও ঝামেলামুক্ত ভ্রমণ অভিজ্ঞতা।",
    ctaPrimary: "আজই বুক করুন →",
    ctaSecondary: "প্যাকেজ দেখুন",
    trustBadge: "১০০০+ সন্তুষ্ট গ্রাহক",
    heroImage: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1600&q=80"
  },

  destinations: {
    overline: "জনপ্রিয় গন্তব্য",
    headline: "কোথায় যেতে চান?",
    subtext: "দেশীয় ও আন্তর্জাতিক — আপনার পছন্দের জায়গা বেছে নিন",
    cards: [
      {
        id: 1,
        name: "কক্সবাজার",
        category: "দেশীয়",
        description: "বিশ্বের দীর্ঘতম সমুদ্র সৈকত ও সূর্যাস্তের অপরূপ দৃশ্য",
        price: "৳৮,৫০০ থেকে",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
        featured: true
      },
      {
        id: 2,
        name: "সাজেক ভ্যালি",
        category: "দেশীয়",
        description: "মেঘের রাজ্য — পাহাড়ি রাস্তা ও আদিবাসী সংস্কৃতি",
        price: "৳৬,৯০০ থেকে",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=80",
        featured: false
      },
      {
        id: 3,
        name: "সুন্দরবন",
        category: "দেশীয়",
        description: "ম্যানগ্রোভ বন ও রয়েল বেঙ্গল টাইগারের দেশ",
        price: "৳৯,২০০ থেকে",
        image: "https://images.unsplash.com/photo-1571163830085-41ea93c5b1f7?auto=format&fit=crop&w=1600&q=80",
        featured: false
      },
      {
        id: 4,
        name: "দুবাই",
        category: "আন্তর্জাতিক",
        description: "বুর্জ খলিফা, মরুভূমি সাফারি ও বিলাসবহুল শপিং",
        price: "৳৭৫,০০০ থেকে",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80",
        featured: true
      },
      {
        id: 5,
        name: "থাইল্যান্ড",
        category: "আন্তর্জাতিক",
        description: "ব্যাংকক ও পাতায়ার রোমাঞ্চকর অভিজ্ঞতা",
        price: "৳৫৫,০০০ থেকে",
        image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1600&q=80",
        featured: false
      },
      {
        id: 6,
        name: "মালয়েশিয়া",
        category: "আন্তর্জাতিক",
        description: "টুইন টাওয়ার, গেন্টিং হাইল্যান্ড ও ল্যাংকাউই দ্বীপ",
        price: "৳৫০,০০০ থেকে",
        image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1600&q=80",
        featured: false
      }
    ]
  },

  whyChooseUs: {
    overline: "কেন আমরা?",
    headline: "আপনার বিশ্বস্ত ভ্রমণ সঙ্গী",
    subtext: "১০ বছরের অভিজ্ঞতায় আমরা হাজারো পরিবারের স্বপ্ন পূরণ করেছি",
    features: [
      {
        icon: "Shield",
        title: "সম্পূর্ণ নিরাপদ",
        description: "লাইসেন্সপ্রাপ্ত এজেন্সি। সরকার অনুমোদিত এবং বীমাকৃত ভ্রমণ সেবা।"
      },
      {
        icon: "BadgeDollarSign",
        title: "সাশ্রয়ী মূল্য",
        description: "বাজারের সেরা দাম গ্যারান্টি। কোনো লুকানো খরচ নেই।"
      },
      {
        icon: "Users",
        title: "অভিজ্ঞ গাইড",
        description: "বাংলা-ভাষী পেশাদার ট্যুর গাইড সবসময় আপনার সাথে থাকবেন।"
      },
      {
        icon: "Clock",
        title: "২৪/৭ সহায়তা",
        description: "যেকোনো সমস্যায় তাৎক্ষণিক সাহায্য। হোয়াটসঅ্যাপ ও ফোনে সার্বক্ষণিক যোগাযোগ।"
      }
    ]
  },

  packages: {
    overline: "ট্যুর পেকেজ",
    headline: "জনপ্রিয় প্যাকেজসমূহ",
    subtext: "আপনার বাজেট ও সময় অনুযায়ী নির্বাচন করুন",
    tours: [
      {
        id: 1,
        name: "কক্সবাজার সমুদ্র সৈকত",
        location: "কক্সবাজার, চট্টগ্রাম",
        duration: "৩ দিন ২ রাত",
        groupSize: "৫-১৫ জন",
        price: "৮,৫০০",
        includes: ["হোটেল থাকা", "খাবার (২ বেলা)", "স্থানীয় ট্রান্সপোর্ট", "গাইড"],
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1600&q=80",
        type: "domestic"
      },
      {
        id: 2,
        name: "সাজেক ভ্যালি এডভেঞ্চার",
        location: "রাঙামাটি, পার্বত্য চট্টগ্রাম",
        duration: "২ দিন ১ রাত",
        groupSize: "৮-২০ জন",
        price: "৬,৯০০",
        includes: ["রিসোর্ট থাকা", "সকালের নাস্তা", "জিপ সাফারি", "ট্রেকিং গাইড"],
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
        type: "domestic"
      },
      {
        id: 3,
        name: "সুন্দরবন ম্যানগ্রোভ ট্যুর",
        location: "খুলনা বিভাগ",
        duration: "২ দিন ১ রাত",
        groupSize: "১০-২৫ জন",
        price: "৯,২০০",
        includes: ["বোট ভাড়া", "খাবার (সব বেলা)", "বন বিভাগ ফি", "প্রকৃতি গাইড"],
        image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1600&q=80",
        type: "domestic"
      },
      {
        id: 4,
        name: "দুবাই মেগা প্যাকেজ",
        location: "দুবাই, UAE",
        duration: "৫ দিন ৪ রাত",
        groupSize: "৪-১২ জন",
        price: "৭৫,০০০",
        includes: ["ফ্লাইট টিকেট", "৪-স্টার হোটেল", "ভিসা প্রসেসিং", "মরুভূমি সাফারি", "সিটি ট্যুর"],
        image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1600&q=80",
        type: "international"
      },
      {
        id: 5,
        name: "ব্যাংকক-পাতায়া কম্বো",
        location: "থাইল্যান্ড",
        duration: "৬ দিন ৫ রাত",
        groupSize: "৬-১৫ জন",
        price: "৫৫,০০০",
        includes: ["রাউন্ড ফ্লাইট", "৩-স্টার হোটেল", "ভিসা", "আইল্যান্ড হপিং", "থিম পার্ক"],
        image: "https://images.unsplash.com/photo-1563492065211-8f21f06d0b1e?auto=format&fit=crop&w=1600&q=80",
        type: "international"
      },
      {
        id: 6,
        name: "কুয়ালালামপুর-ল্যাংকাউই",
        location: "মালয়েশিয়া",
        duration: "৫ দিন ৪ রাত",
        groupSize: "৫-১২ জন",
        price: "৫০,০০০",
        includes: ["ফ্লাইট", "হোটেল", "ভিসা অন অ্যারাইভাল", "কেবল কার", "বিচ রিসোর্ট"],
        image: "https://images.unsplash.com/photo-1508062878650-88b52897f298?auto=format&fit=crop&w=1600&q=80",
        type: "international"
      }
    ]
  },

  testimonials: {
    overline: "গ্রাহক পর্যালোচনা",
    headline: "আমাদের যাত্রীরা কী বলেন",
    reviews: [
      {
        id: 1,
        name: "মাহমুদ হাসান",
        location: "ঢাকা",
        rating: 5,
        text: "কক্সবাজার ট্রিপ অসাধারণ ছিল। হোটেল, খাবার এবং গাইড সব কিছু পারফেক্ট। পরিবার নিয়ে নিশ্চিন্তে ঘুরেছি।",
        date: "২ সপ্তাহ আগে"
      },
      {
        id: 2,
        name: "ফাতিমা আক্তার",
        location: "চট্টগ্রাম",
        rating: 5,
        text: "দুবাই প্যাকেজ সত্যিই ভ্যালু ফর মানি। সব কিছু ঠিকঠাক সময়ে হয়েছে। ভিসা থেকে হোটেল — কোনো ঝামেলা নেই।",
        date: "১ মাস আগে"
      },
      {
        id: 3,
        name: "রফিকুল ইসলাম",
        location: "সিলেট",
        rating: 5,
        text: "সাজেক ট্যুরের অভিজ্ঞতা ভোলার নয়। গাইড ভাই খুবই সহযোগী ছিলেন। পরিবারকে নিয়ে আবারও যাব।",
        date: "৩ সপ্তাহ আগে"
      },
      {
        id: 4,
        name: "নাজমা বেগম",
        location: "রাজশাহী",
        rating: 5,
        text: "থাইল্যান্ড ট্রিপ আমার জীবনের সেরা ভ্রমণ। সোনার বাংলা ট্রাভেলকে ধন্যবাদ এত সুন্দর আয়োজনের জন্য।",
        date: "২ মাস আগে"
      },
      {
        id: 5,
        name: "কামাল উদ্দিন",
        location: "খুলনা",
        rating: 5,
        text: "সুন্দরবন ট্যুর দারুণ ছিল। রয়েল বেঙ্গল টাইগার দেখার সৌভাগ্য হয়েছে। সার্ভিস অসাধারণ।",
        date: "১ মাস আগে"
      },
      {
        id: 6,
        name: "সালমা খাতুন",
        location: "বরিশাল",
        rating: 5,
        text: "মালয়েশিয়া যাত্রা খুবই মনোরম ছিল। দাম ও সেবা উভয়ই সন্তোষজনক। আবারও বুক করব।",
        date: "৩ মাস আগে"
      }
    ]
  },

  ctaBanner: {
    headline: "আপনার পরবর্তী ভ্রমণের পরিকল্পনা শুরু করুন",
    subtext: "আমাদের ট্রাভেল এক্সপার্টরা আপনার স্বপ্নের ট্যুর সাজাতে প্রস্তুত",
    ctaButton: "হোয়াটসঅ্যাপে যোগাযোগ করুন →",
    phoneNumber: "+880 1XXX-XXXXXX",
    secondaryCta: "বা কল করুন: +880 1XXX-XXXXXX"
  },

  footer: {
    tagline: "বাংলাদেশের বিশ্বস্ত ভ্রমণ সঙ্গী",
    description: "আমরা বাংলাদেশী পরিবারের জন্য নিরাপদ, সাশ্রয়ী এবং ঝামেলামুক্ত ভ্রমণ অভিজ্ঞতা তৈরি করি।",
    
    quickLinks: {
      title: "দ্রুত লিঙ্ক",
      links: [
        { label: "জনপ্রিয় গন্তব্য", href: "#destinations" },
        { label: "ট্যুর প্যাকেজ", href: "#packages" },
        { label: "আমাদের সম্পর্কে", href: "#about" },
        { label: "যোগাযোগ", href: "#contact" }
      ]
    },
    
    services: {
      title: "সেবাসমূহ",
      items: [
        "দেশীয় ট্যুর প্যাকেজ",
        "আন্তর্জাতিক ট্রাভেল",
        "ভিসা প্রসেসিং",
        "হোটেল বুকিং",
        "ফ্লাইট টিকেট",
        "গ্রুপ ট্যুর"
      ]
    },
    
    contact: {
      title: "যোগাযোগ",
      phone: "+880 1XXX-XXXXXX",
      email: "info@sonarbanglatravel.com",
      address: "ঢাকা, বাংলাদেশ",
      hours: "সকাল ৯টা - রাত ৯টা (৭ দিন)"
    },
    
    social: {
      title: "সোশ্যাল মিডিয়া",
      links: [
        { platform: "Facebook", icon: "Facebook", url: "#" },
        { platform: "Instagram", icon: "Instagram", url: "#" },
        { platform: "Youtube", icon: "Youtube", url: "#" },
        { platform: "WhatsApp", icon: "MessageCircle", url: "#" }
      ]
    },
    
    copyright: "© ২০২৪ সোনার বাংলা ট্রাভেল। সর্বস্বত্ব সংরক্ষিত।",
    legal: [
      { label: "গোপনীয়তা নীতি", href: "#" },
      { label: "শর্তাবলী", href: "#" }
    ]
  }
} as const;

export type SiteContent = typeof siteContent;
