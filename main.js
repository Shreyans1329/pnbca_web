(function(){
  // Core DOM refs
  const pages = document.querySelectorAll('.page');
  const navLinks = document.querySelectorAll('[data-nav]');
  const underline = document.getElementById('navUnderline');
  const navLinksBar = document.getElementById('navLinks');
  const navToggle = document.getElementById('navToggle');
  const topnav = document.getElementById('topnav');
  const languageToggle = document.getElementById('languageToggle');
  const languageNodes = document.querySelectorAll('[data-en][data-bn]');
  const translatedAttributes = ['placeholder', 'aria-label', 'title', 'alt'];
  const bengaliTranslations = {
    'Skip to content': 'মূল বিষয়বস্তুতে যান',
    'Est. Community': 'প্রতিষ্ঠিত সংগঠন',
    'Home': 'হোম', 'Our Journey': 'আমাদের পথচলা', 'Puja Days': 'পূজার দিনগুলি',
    'Committee': 'কমিটি', 'Members': 'সদস্যবৃন্দ', 'Moments': 'স্মৃতির মুহূর্ত',
    'Sponsors': 'সহযোগী', 'Membership': 'সদস্যপদ', 'Visit Us': 'আমাদের ঠিকানা',
    'What Happens Here': 'এখানে যা ঘটে', 'Four days, one rhythm.': 'চার দিন, এক ছন্দ।',
    'Eleven Years and Counting': 'এগারো বছর ধরে পথচলা', 'Our Journey': 'আমাদের পথচলা',
    'From a handful of Bengali families sharing one pandal to a citywide gathering — how PNBCA\'s Puja grew, year by year.': 'এক মুঠো বাঙালি পরিবারের একটি প্যান্ডেল থেকে শহরজোড়া সমাবেশ — বছরের পর বছর কীভাবে PNBCA-র পূজা বেড়ে উঠল।',
    'Humble Beginnings': 'সাদামাটা শুরু', 'A small circle of families in Nagpur come together, fuelled by shared passion, to hold the community\'s first Durga Puja.': 'নাগপুরের কয়েকটি পরিবার নিজেদের ভালোবাসায় একত্র হয়ে আয়োজন করে সম্প্রদায়ের প্রথম দুর্গাপূজা।',
    'Registered Association': 'নিবন্ধিত সংগঠন', 'PNBCA is formally registered, giving the growing community a permanent institutional home.': 'PNBCA আনুষ্ঠানিকভাবে নিবন্ধিত হয়, ফলে বেড়ে ওঠা সম্প্রদায় পায় একটি স্থায়ী প্রাতিষ্ঠানিক ঠিকানা।',
    'Full Cultural Calendar': 'পূর্ণ সাংস্কৃতিক দিনপঞ্জি', 'Cultural evenings expand to all four days, with dedicated in-charges for Sashti through Navami.': 'ষষ্ঠী থেকে নবমী পর্যন্ত দায়িত্বপ্রাপ্তদের নিয়ে চার দিনেই সাংস্কৃতিক সন্ধ্যা ছড়িয়ে পড়ে।',
    'A City-Wide Tradition': 'শহরজোড়া ঐতিহ্য', 'Our 11th year at Ladies Club Lawn, Civil Lines — a decade-plus of bringing Kolkata\'s grandeur to Nagpur.': 'সিভিল লাইন্সের লেডিজ ক্লাব লনে আমাদের একাদশ বছর — এক দশকেরও বেশি সময় ধরে কলকাতার ঐতিহ্য নাগপুরে নিয়ে আসা।',
    'What Hasn\'t Changed': 'যা বদলায়নি', 'Three things, every single year.': 'প্রতি বছর একই তিনটি বিষয়।',
    'Faith': 'বিশ্বাস', 'The same rituals, followed with the same care, since our very first year.': 'প্রথম বছর থেকেই একই যত্নে পালিত হয়ে আসছে একই আচার।',
    'Family': 'পরিবার', 'Volunteers, patrons and Next Gen members working side by side.': 'স্বেচ্ছাসেবক, পৃষ্ঠপোষক ও নতুন প্রজন্মের সদস্যরা পাশাপাশি কাজ করেন।',
    'Feast': 'ভোজ', 'A community bhog that turns no one away, every evening of the puja.': 'পূজার প্রতি সন্ধ্যায় সকলের জন্য উন্মুক্ত সম্প্রদায়ের ভোগ।',
    'The Four Days': 'চার দিন', 'Sashti to Dashami': 'ষষ্ঠী থেকে দশমী',
    'From the unveiling of the face on Sashti to the tearful farewell at the river on Dashami — here is how our days unfold.': 'ষষ্ঠীতে মুখ উন্মোচন থেকে দশমীতে নদীর ধারে অশ্রুসিক্ত বিদায় — এভাবেই সাজানো আমাদের পূজার দিনগুলি।',
    'Evening · Face Unveiling': 'সন্ধ্যা · মুখ উন্মোচন', 'The Junction Ritual': 'সন্ধিক্ষণের আচার',
    'Final Full Night': 'শেষ পূর্ণ রাত্রি', 'Sindoor Khela & Farewell': 'সিঁদুর খেলা ও বিদায়',
    'Cultural In-charge — Samir Kar': 'সাংস্কৃতিক দায়িত্বে — সমীর কর', 'Dhaki Welcome': 'ঢাকিকে স্বাগত',
    'Morning Snan · Evening Sangeet': 'সকালের স্নান · সন্ধ্যার সঙ্গীত', 'Anjali & Aarti': 'অঞ্জলি ও আরতি',
    'The last full night of celebration — a headline cultural showcase and the community bhog served to the largest crowd of the year.': 'উৎসবের শেষ পূর্ণ রাত্রি — প্রধান সাংস্কৃতিক অনুষ্ঠান এবং বছরের বৃহত্তম সমাগমের জন্য পরিবেশিত সম্প্রদায়ের ভোগ।',
    'Married women play with sindoor before the idol departs — dhak beats accompany Maa to the water for immersion.': 'প্রতিমা বিসর্জনের আগে বিবাহিত মহিলারা সিঁদুর খেলেন — ঢাকের তালে মা এগিয়ে যান বিসর্জনের জলের পথে।',
    'Who Makes It Happen': 'যাঁরা সবকিছু সম্ভব করেন', 'The Committee': 'কমিটি',
    'A volunteer-run association, held together by families who plan the whole year for four days in Ashwin.': 'স্বেচ্ছাসেবকদের পরিচালিত এই সংগঠনটি তাঁদের নিয়ে গড়ে উঠেছে, যাঁরা আশ্বিনের চার দিনের জন্য সারা বছর পরিকল্পনা করেন।',
    'President': 'সভাপতি', 'Vice President': 'সহ-সভাপতি', 'General Secretary': 'সাধারণ সম্পাদক', 'Treasurer': 'কোষাধ্যক্ষ', 'Organising Secretary': 'আয়োজক সম্পাদক', 'Cultural Secretary': 'সাংস্কৃতিক সম্পাদক',
    'Sub-Committees': 'উপ-কমিটিগুলি', 'Every detail, someone\'s responsibility.': 'প্রতিটি বিষয় কারও না কারও দায়িত্ব।', 'With Gratitude': 'কৃতজ্ঞতাসহ',
    'Our Community': 'আমাদের সম্প্রদায়', 'PNBCA Members': 'PNBCA সদস্যবৃন্দ', 'The current member register for Puja 2026, drawn from the association\'s membership receipt record.': 'সংগঠনের সদস্যপদ রসিদ অনুযায়ী পূজা ২০২৬-এর বর্তমান সদস্য তালিকা।',
    'Membership Register · 2026': 'সদস্য তালিকা · ২০২৬', '46 members and patrons': '৪৬ জন সদস্য ও পৃষ্ঠপোষক', 'Next Generation': 'নতুন প্রজন্ম', 'Young PNBCA members': 'PNBCA-র তরুণ সদস্যরা',
    'In the Moment': 'উৎসবের মুহূর্তে', 'Scenes from the Pandal': 'প্যান্ডেলের দৃশ্য', 'A feeling of every evening — the flame, the drum, the feast, the stage, the farewell.': 'প্রতিটি সন্ধ্যার অনুভূতি — প্রদীপ, ঢাক, ভোজ, মঞ্চ ও বিদায়।',
    'Ritual': 'আচার', 'The Aarti Flame': 'আরতির শিখা', 'Rhythm': 'ছন্দ', 'Dhak & Kanshi': 'ঢাক ও কাঁসি', 'Together': 'একসঙ্গে', 'Community Bhog': 'সম্প্রদায়ের ভোগ', 'Stage': 'মঞ্চ', 'Cultural Nights': 'সাংস্কৃতিক রাত', 'Dashami': 'দশমী', 'Sindoor Khela': 'সিঁদুর খেলা', 'Farewell': 'বিদায়', 'Visarjan Procession': 'বিসর্জনের শোভাযাত্রা',
    'With Sincere Thanks': 'আন্তরিক কৃতজ্ঞতাসহ', 'Our Sponsors': 'আমাদের সহযোগীরা', 'This Puja runs on the generosity of Nagpur\'s businesses and well-wishers — patrons of the pandal as much as our own committee.': 'নাগপুরের ব্যবসায়ী ও শুভাকাঙ্ক্ষীদের উদারতায় এই পূজা আয়োজিত হয় — তাঁরা আমাদের কমিটির মতোই প্যান্ডেলের পৃষ্ঠপোষক।',
    'Logistics & Transport Partners': 'পরিবহন ও লজিস্টিক সহযোগীরা', 'Become a Sponsor': 'সহযোগী হোন', 'Help us keep the drums beating': 'ঢাকের বাদ্যি অব্যাহত রাখতে সাহায্য করুন',
    'Membership & Support': 'সদস্যপদ ও সহযোগিতা', 'Application Form for Life / Patron Membership': 'আজীবন / পৃষ্ঠপোষক সদস্যপদের আবেদনপত্র', 'Membership registration': 'সদস্যপদ নিবন্ধন',
    'Enter full name': 'পুরো নাম লিখুন', 'Mobile number': 'মোবাইল নম্বর', 'Permanent address': 'স্থায়ী ঠিকানা', 'Email address': 'ইমেল ঠিকানা', 'e.g. B+': 'যেমন B+', 'Age in years': 'বছরে বয়স', 'Optional amount in INR': 'INR-এ ঐচ্ছিক পরিমাণ', 'Reference number, cheque number or UTR': 'রেফারেন্স নম্বর, চেক নম্বর বা UTR', 'Optional details for the admin team': 'প্রশাসনিক দলের জন্য ঐচ্ছিক বিবরণ',
    'Full Name (in Block Letters)': 'পুরো নাম (বড় অক্ষরে)', 'Occupation': 'পেশা', 'Mobile': 'মোবাইল', 'Permanent Address': 'স্থায়ী ঠিকানা', 'Email ID': 'ইমেল আইডি', 'Date of Birth': 'জন্মতারিখ', 'Blood Group': 'রক্তের গ্রুপ', 'Passport Size Photograph': 'পাসপোর্ট মাপের ছবি', 'Date of Application': 'আবেদনের তারিখ', 'Age': 'বয়স', 'Membership category': 'সদস্যপদের বিভাগ', 'General Member': 'সাধারণ সদস্য', 'Patron Member': 'পৃষ্ঠপোষক সদস্য', 'Custom Amount': 'নিজস্ব পরিমাণ', 'Paid as per Committee Decision': 'কমিটির সিদ্ধান্ত অনুযায়ী প্রদানযোগ্য', 'Custom amount (if applicable)': 'নিজস্ব পরিমাণ (প্রযোজ্য হলে)', 'Mode of payment': 'পেমেন্টের মাধ্যম', 'Cash': 'নগদ', 'In person': 'সরাসরি', 'Cheque': 'চেক', 'Drawn in favour of PNBCA, Nagpur': 'PNBCA, নাগপুর-এর অনুকূলে', 'Bank transfer': 'ব্যাংক ট্রান্সফার', 'Scan & pay': 'স্ক্যান করে পেমেন্ট করুন', 'Additional notes': 'অতিরিক্ত নোট', 'Submit Application': 'আবেদন জমা দিন',
    'Bank details for NEFT': 'NEFT-এর জন্য ব্যাংকের বিবরণ', 'Eligibility & rules': 'যোগ্যতা ও নিয়ম', 'Chosen membership': 'নির্বাচিত সদস্যপদ', 'Selected category:': 'নির্বাচিত বিভাগ:', 'Life Member': 'আজীবন সদস্য', 'Thank You': 'ধন্যবাদ', 'Join Us': 'আমাদের সঙ্গে যোগ দিন', 'Visit This Ashwin': 'এই আশ্বিনে আসুন', 'Association & Venue': 'সংগঠন ও স্থান', 'Puja Venue': 'পূজার স্থান', 'Registered Office': 'নিবন্ধিত কার্যালয়', 'Registration': 'নিবন্ধন', 'Open Hours': 'খোলার সময়', 'Ladies Club Lawn': 'লেডিজ ক্লাব লন', 'To every patron, sponsor and volunteer': 'প্রতিটি পৃষ্ঠপোষক, সহযোগী ও স্বেচ্ছাসেবকের প্রতি',
    'Years of Celebration': 'উৎসবের বছর', 'Days, Sashti to Dashami': 'দিন, ষষ্ঠী থেকে দশমী', 'Volunteering Families': 'স্বেচ্ছাসেবী পরিবার',
    'Venue': 'স্থান', 'Season': 'ঋতু', 'Registered': 'নিবন্ধিত', 'Ladies Club Lawn, Civil Lines': 'লেডিজ ক্লাব লন, সিভিল লাইন্স', 'Ashwin · Sharadiya': 'আশ্বিন · শারদীয়া',
    'Pratima & Pujo': 'প্রতিমা ও পুজো', 'Traditional rites from Bodhon to Sandhi Puja, led by our purohit each morning and evening.': 'বোধন থেকে সন্ধিপূজা পর্যন্ত ঐতিহ্যবাহী আচারগুলি প্রতিদিন সকাল ও সন্ধ্যায় আমাদের পুরোহিত পরিচালনা করেন।',
    'Dhak & Dhunuchi': 'ঢাক ও ধুনুচি', 'The drumbeat that pulls the whole pandal onto its feet — dhunuchi naach every evening.': 'ঢাকের বাদ্যিতে পুরো প্যান্ডেল জেগে ওঠে — প্রতি সন্ধ্যায় হয় ধুনুচি নাচ।',
    'A shared kitchen and a long table — khichuri, labra and payesh served to everyone who walks in.': 'একটি মিলিত রান্নাঘর ও দীর্ঘ টেবিল — আগত সকলের জন্য খিচুড়ি, লাবড়া ও পায়েস পরিবেশন করা হয়।',
    'Cultural Evenings': 'সাংস্কৃতিক সন্ধ্যা', 'Songs, recitations and theatre from our members — young and senior — on every one of the four nights.': 'চার রাতের প্রতিটিতে আমাদের ছোট-বড় সদস্যদের গান, আবৃত্তি ও নাট্য পরিবেশনা।',
    'Sashti — Bodhon': 'ষষ্ঠী — বোধন', 'Maa Durga\'s face is unveiled at dusk, and the festival is formally invoked. Cultural performances open the evening stage.': 'সন্ধ্যায় মা দুর্গার মুখ উন্মোচন করে আনুষ্ঠানিকভাবে উৎসবের সূচনা হয়। সাংস্কৃতিক পরিবেশনার মাধ্যমে সন্ধ্যার মঞ্চ খোলে।',
    'Saptami': 'সপ্তমী', 'Nabapatrika snan at sunrise, followed by a full evening of music curated by our cultural team.': 'সূর্যোদয়ে নবপত্রিকার স্নানের পর আমাদের সাংস্কৃতিক দলের আয়োজনে সারা সন্ধ্যা সঙ্গীত পরিবেশিত হয়।',
    'In-charge — Pratik Mukherjee': 'দায়িত্বে — প্রতীক মুখার্জি', 'In-charge — Anirban Ghosh': 'দায়িত্বে — অনির্বাণ ঘোষ', 'Ashtami — Sandhi Puja': 'অষ্টমী — সন্ধিপূজা',
    'The most sacred 48 minutes of the festival, marking the meeting of Ashtami and Navami — the pandal fills to capacity.': 'উৎসবের সবচেয়ে পবিত্র ৪৮ মিনিট, অষ্টমী ও নবমীর সন্ধিক্ষণ — প্যান্ডেল পূর্ণ হয়ে যায়।',
    'In-charge — Som Subhra Sarkar': 'দায়িত্বে — সোম শুভ্র সরকার', 'Navami': 'নবমী', 'In-charge — Gautam Sanyal': 'দায়িত্বে — গৌতম সান্যাল', 'Dashami — Visarjan': 'দশমী — বিসর্জন', 'Immersion Convoy': 'বিসর্জনের শোভাযাত্রা',
    'Immersion & conveyance': 'বিসর্জন ও যাতায়াত', 'are coordinated by our Immersion and Transportation sub-committees, ensuring Maa\'s farewell procession is safe, joyful and dignified from pandal to water.': 'আমাদের বিসর্জন ও পরিবহন উপ-কমিটি সমন্বয় করে, যাতে প্যান্ডেল থেকে জল পর্যন্ত মায়ের বিদায়যাত্রা নিরাপদ, আনন্দময় ও মর্যাদাপূর্ণ হয়।',
    'Inauguration': 'উদ্বোধন', 'Protima & Dhaki': 'প্রতিমা ও ঢাকি', 'Puja & Prasad': 'পূজা ও প্রসাদ', 'Transportation': 'পরিবহন', 'Donation & Subscription': 'অনুদান ও চাঁদা', 'Pandal & Decoration': 'প্যান্ডেল ও সাজসজ্জা', 'Bhog': 'ভোগ', 'Immersion': 'বিসর্জন', 'Security & Surveillance': 'নিরাপত্তা ও নজরদারি', 'Guest & Accommodation': 'অতিথি ও আবাসন',
    'Businesses and individuals wishing to support next year\'s celebration are warmly invited to reach out through our Donation & Subscription committee — every contribution goes directly into the pandal, prasad and cultural programme.': 'আগামী বছরের উৎসবকে সহায়তা করতে ইচ্ছুক ব্যবসায়ী ও ব্যক্তিদের আমাদের অনুদান ও চাঁদা কমিটির সঙ্গে যোগাযোগের আন্তরিক আমন্ত্রণ জানাই — প্রতিটি অনুদান সরাসরি প্যান্ডেল, প্রসাদ ও সাংস্কৃতিক অনুষ্ঠানে ব্যয় হয়।',
    'A single, secure form for new members to apply, pay, and trigger the internal admin workflow for confirmation via e-mail and WhatsApp.': 'নতুন সদস্যদের আবেদন ও পেমেন্টের জন্য একটি নিরাপদ ফর্ম, যার মাধ্যমে ইমেল ও WhatsApp-এ নিশ্চিতকরণের প্রশাসনিক প্রক্রিয়া শুরু হয়।',
    'Payment reference / transaction ID': 'পেমেন্টের রেফারেন্স / লেনদেনের আইডি', 'NEFT': 'NEFT', 'UPI': 'UPI', 'PNBCA Membership / Contribution': 'PNBCA সদস্যপদ / অনুদান', 'Rs. 5,001/-': 'রু. ৫,০০১/-', 'Rs. 50,001/-': 'রু. ৫০,০০১/-',
    'BANK:': 'ব্যাংক:', 'CANARA BANK, Gandinagar': 'কানারা ব্যাংক, গান্ধীনগর', 'A/c No.:': 'অ্যাকাউন্ট নম্বর:', 'IFSC:': 'IFSC:', 'CNRB0000265': 'CNRB0000265', 'PARTICULARS:': 'বিবরণ:',
    'Annual Subscription:': 'বার্ষিক চাঁদা:', 'must be paid latest by 30th June of each year; otherwise members will have no voting right for that year.': 'প্রতি বছর ৩০ জুনের মধ্যে অবশ্যই পরিশোধ করতে হবে; অন্যথায় সেই বছরের জন্য সদস্যের ভোটাধিকার থাকবে না।', 'Cheque:': 'চেক:', 'draw in favour of': 'অনুকূলে প্রদান করুন', 'PNBCA, Nagpur.': 'PNBCA, নাগপুর।', 'Membership cycle:': 'সদস্যপদের সময়কাল:', 'all applications are reviewed by the admin committee before confirmation.': 'নিশ্চিতকরণের আগে সমস্ত আবেদন প্রশাসনিক কমিটি পর্যালোচনা করে।',
    'After successful submission, a confirmation e-mail, and a WhatsApp message will be sent to the applicant.': 'আবেদন সফলভাবে জমা দেওয়ার পর আবেদনকারীকে একটি নিশ্চিতকরণ ইমেল ও WhatsApp বার্তা পাঠানো হবে।',
    'Every stall, every seat, every note of music is open to the whole city — not members only.': 'প্রতিটি স্টল, প্রতিটি আসন ও সঙ্গীতের প্রতিটি সুর সমগ্র শহরের জন্য উন্মুক্ত — শুধু সদস্যদের জন্য নয়।', 'Association & Venue': 'সংগঠন ও স্থান', 'Registered Office': 'নিবন্ধিত কার্যালয়', 'Registration': 'নিবন্ধন', 'Open Hours': 'খোলার সময়', '1st Floor, Shri Hari Apartment, 77 Sujata Layout, Dindayal Nagar, Nagpur – 440022': 'প্রথম তলা, শ্রী হরি অ্যাপার্টমেন্ট, ৭৭ সুজাতা লেআউট, দীনদয়াল নগর, নাগপুর – ৪৪০০২২', 'Sashti to Dashami — mornings for puja, evenings for culture & bhog': 'ষষ্ঠী থেকে দশমী — সকালে পূজা, সন্ধ্যায় সংস্কৃতি ও ভোগ', 'Civil Lines · Nagpur · Maharashtra': 'সিভিল লাইন্স · নাগপুর · মহারাষ্ট্র',
    'PNBCA\'s Durga Puja is made possible each year by the generosity of our patrons, sponsors and the tireless hours of our committee and pandal workers — our deepest gratitude to all who help keep this tradition alive in Nagpur.': 'আমাদের পৃষ্ঠপোষক, সহযোগী, কমিটি ও প্যান্ডেল কর্মীদের অক্লান্ত পরিশ্রমে প্রতি বছর PNBCA-র দুর্গাপূজা সম্ভব হয় — নাগপুরে এই ঐতিহ্যকে জীবন্ত রাখতে যাঁরা সাহায্য করেন, তাঁদের সকলকে জানাই গভীর কৃতজ্ঞতা।',
    'Paschim Nagaria Bengali Cultural Association · Nagpur': 'পশ্চিম নগরীয় বেঙ্গলী কালচারাল এ্যাসোসিএশন · নাগপুর', 'Reg. No. Nagpur / 0000452 / 2023 · Jai Maa Durga': 'নিবন্ধন নং নাগপুর / ০০০০৪৫২ / ২০২৩ · জয় মা দুর্গা',
    'PNBCA home': 'PNBCA হোম', 'Main navigation': 'প্রধান নেভিগেশন', 'PNBCA Logo': 'PNBCA লোগো', 'PNBCA logo': 'PNBCA লোগো',
    'Change language': 'ভাষা পরিবর্তন করুন', 'Change language to English': 'ইংরেজিতে পরিবর্তন করুন', 'Toggle navigation': 'নেভিগেশন খুলুন বা বন্ধ করুন',
    '"Durga Puja is a time of reverence and joy — we pay homage to the embodiment of strength, courage and the divine feminine, and reaffirm our devotion together, as one Bengali family in Nagpur."': '“দুর্গাপূজা শ্রদ্ধা ও আনন্দের সময় — শক্তি, সাহস ও নারীত্বের ঐশ্বরিক রূপের প্রতি আমরা প্রণাম জানাই এবং নাগপুরে এক বাঙালি পরিবারের মতো একসঙ্গে আমাদের ভক্তি পুনর্ব্যক্ত করি।”',
    '— From the President\'s Desk, PNBCA': '— PNBCA সভাপতির কলম থেকে'
  };

  function translateText(value){
    const trimmed = value.trim();
    const translated = bengaliTranslations[trimmed];
    if(!translated) return value;
    return value.replace(trimmed, translated);
  }

  function translateUnmarkedContent(isBengali){
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while(node = walker.nextNode()){
      const parent = node.parentElement;
      if(!parent || parent.closest('[data-en][data-bn], script, style, .language-toggle, input, textarea, select')) continue;
      if(node.nodeValue.trim()){
        if(node._pnbcaOriginal === undefined) node._pnbcaOriginal = node.nodeValue;
        node.nodeValue = isBengali ? translateText(node._pnbcaOriginal) : node._pnbcaOriginal;
      }
    }
    document.querySelectorAll('body *').forEach(element=>{
      if(element.closest('.language-toggle, script, style')) return;
      translatedAttributes.forEach(attribute=>{
        if(!element.hasAttribute(attribute)) return;
        const key = 'pnbcaOriginal' + attribute;
        if(element[key] === undefined) element[key] = element.getAttribute(attribute);
        const original = element[key];
        const translated = bengaliTranslations[original];
        element.setAttribute(attribute, isBengali && translated ? translated : original);
      });
    });
  }

  function setLanguage(language, animate = true){
    const isBengali = language === 'bn';
    if(animate) document.documentElement.classList.add('language-switching');
    languageNodes.forEach(node=>{
      if(!node.dataset.originalHtml) node.dataset.originalHtml = node.innerHTML;
      node.innerHTML = isBengali ? node.dataset.bn : node.dataset.originalHtml;
    });
    translateUnmarkedContent(isBengali);
    document.documentElement.lang = isBengali ? 'bn' : 'en';
    document.title = isBengali ? 'PNBCA · শ্রী শ্রী দুর্গাপূজা' : 'PNBCA · Shree Shree Durga Puja';
    if(languageToggle){
      languageToggle.setAttribute('aria-pressed', isBengali ? 'true' : 'false');
      languageToggle.setAttribute('aria-label', isBengali ? 'ইংরেজিতে পরিবর্তন করুন' : 'ভাষা পরিবর্তন করে বাংলা করুন');
      languageToggle.querySelectorAll('[data-language]').forEach(option=>{
        option.classList.toggle('active', option.dataset.language === language);
      });
    }
    if(typeof updateMembershipSummary === 'function') updateMembershipSummary();
    try{ localStorage.setItem('pnbca-language', language); }catch(error){ /* storage may be unavailable */ }
    if(animate){
      requestAnimationFrame(()=>{
        requestAnimationFrame(()=> document.documentElement.classList.remove('language-switching'));
      });
    }
  }

  if(languageToggle){
    languageToggle.addEventListener('click', ()=>{
      const nextLanguage = document.documentElement.lang === 'bn' ? 'en' : 'bn';
      setLanguage(nextLanguage);
    });
  }
  let savedLanguage = 'en';
  try{ savedLanguage = localStorage.getItem('pnbca-language') === 'bn' ? 'bn' : 'en'; }catch(error){ /* storage may be unavailable */ }
  setLanguage(savedLanguage, false);

  // rAF/debounce helpers
  let rafPending = false;
  function rafThrottle(fn){
    return function(...args){
      if(rafPending) return;
      rafPending = true;
      requestAnimationFrame(()=>{ fn.apply(this,args); rafPending = false; });
    };
  }

  // Shared observers (created once)
  let revealObs, inObs, counterObs;
  function ensureObservers(){
    if(revealObs && inObs && counterObs) return {revealObs,inObs,counterObs};

    revealObs = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{ if(entry.isIntersecting) entry.target.classList.add('in'); });
    }, {threshold: .15});

    inObs = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{ if(entry.isIntersecting) entry.target.classList.add('in'); });
    }, {threshold: .4});

    counterObs = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(!entry.isIntersecting) return;
        const el = entry.target;
        if(el.dataset.done) return;
        el.dataset.done = '1';
        const target = parseInt(el.dataset.count,10) || 0;
        let cur = 0;
        const step = Math.max(1, Math.round(target/40));
        const t = setInterval(()=>{
          cur += step;
          if(cur >= target){ cur = target; clearInterval(t); }
          el.textContent = cur;
        }, 28);
        counterObs.unobserve(el);
      });
    }, {threshold: .5});

    return {revealObs,inObs,counterObs};
  }

  function positionUnderline(link){
    if(!underline) return;
    if(!link || window.innerWidth <= 720){ underline.style.width='0px'; return; }
    const barRect = navLinksBar.getBoundingClientRect();
    const r = link.getBoundingClientRect();
    underline.style.left = (r.left - barRect.left) + 'px';
    underline.style.width = r.width + 'px';
  }

  function goTo(id){
    pages.forEach(p => p.classList.remove('active'));
    const target = document.getElementById('page-' + id);
    if(target){ target.classList.add('active'); }
    document.querySelectorAll('nav.links a').forEach(a=>{
      const isActive = a.dataset.nav === id;
      a.classList.toggle('active', isActive);
      if(isActive) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
    });
    const activeLink = document.querySelector('nav.links a[data-nav="'+id+'"]');
    positionUnderline(activeLink);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo(0, 0);
    navLinksBar.classList.remove('open');
    if(navToggle) navToggle.setAttribute('aria-expanded','false');
    history.replaceState(null, '', '#page-' + id);
    initReveal();
  }

  // Attach nav handlers — allow Meta/Cmd, Shift, Alt to open normally; block Ctrl per request
  navLinks.forEach(el=>{
    el.addEventListener('click', (e)=>{
      if (e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return; // let browser handle
      e.preventDefault();
      goTo(el.dataset.nav);
    });
  });

  // Resize handler using rAF for repositioning underline
  const onResize = rafThrottle(()=>{
    const active = document.querySelector('nav.links a.active');
    positionUnderline(active);
  });
  window.addEventListener('resize', onResize);

  // Let pointer and touch movement add a quiet, shared visual response.
  let pointerFrame = 0;
  let pointerPoint = {x: 0, y: 0};
  function paintPointer(){
    pointerFrame = 0;
    document.documentElement.style.setProperty('--pointer-x', pointerPoint.x + 'px');
    document.documentElement.style.setProperty('--pointer-y', pointerPoint.y + 'px');
  }
  window.addEventListener('pointermove', (event)=>{
    pointerPoint = {x: event.clientX, y: event.clientY};
    document.body.classList.add('has-pointer');
    const card = event.target.closest('.stat-card, .h-card, .lead-card, .sub-row, .spon-card');
    if(card){
      const bounds = card.getBoundingClientRect();
      card.style.setProperty('--card-x', ((event.clientX - bounds.left) / bounds.width * 100) + '%');
      card.style.setProperty('--card-y', ((event.clientY - bounds.top) / bounds.height * 100) + '%');
    }
    if(!pointerFrame) pointerFrame = requestAnimationFrame(paintPointer);
  }, {passive:true});
  window.addEventListener('pointerleave', ()=> document.body.classList.remove('has-pointer'));

  // initial page from hash
  (function(){
    let h = (location.hash || '#page-home').replace('#','');
    if(h.startsWith('page-')) h = h.replace(/^page-/,'');
    const startId = h || 'home';
    goTo(document.getElementById('page-'+startId) ? startId : 'home');
  })();

  // scroll shadow on nav — use passive listener and rAF
  const onScroll = rafThrottle(()=>{
    topnav.classList.toggle('scrolled', window.scrollY > 12);
  });
  window.addEventListener('scroll', onScroll, {passive:true});

  // mobile nav toggle
  if(navToggle){
    navToggle.addEventListener('click', ()=>{
      const isOpen = navLinksBar.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if(isOpen){
        // optional: focus first link for keyboard users
        const first = navLinksBar.querySelector('[data-nav]');
        if(first) first.focus();
      }
    });
  }

  // Ensure observers and observe elements in the active page
  function initReveal(){
    const {revealObs,inObs,counterObs} = ensureObservers();

    const revealEls = document.querySelectorAll('.page.active .reveal');
    revealEls.forEach(el=> revealObs.observe(el));

    const rowEls = document.querySelectorAll('.page.active .j-row');
    rowEls.forEach(el=> inObs.observe(el));

    const tItems = document.querySelectorAll('.page.active .t-item');
    tItems.forEach(el=> inObs.observe(el));

    const counters = document.querySelectorAll('.page.active [data-count]');
    counters.forEach(el=> counterObs.observe(el));
  }

  initReveal();

  // Ambient petals (kept throttled)
  (function(){
    const petalHost = document.getElementById('petals');
    if(!petalHost) return;
    if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const conn = navigator.connection || {};
    const saveData = !!conn.saveData;
    const effectiveType = conn.effectiveType || '';
    const deviceMem = navigator.deviceMemory || 4;
    const hw = navigator.hardwareConcurrency || 4;
    const base = window.innerWidth < 720 ? 7 : 13;
    let max = Math.round(base * Math.min(2, deviceMem / 2) * Math.min(2, hw / 2));
    if(saveData) max = Math.min(max, 8);
    if(/^(2g|slow-2g)$/.test(effectiveType)) max = Math.min(max, 6);
    max = Math.max(4, Math.min(20, max));
    const chunkSize = Math.max(3, Math.round(max / 6));
    let created = 0;

    function makePetal(){
      const p = document.createElement('div');
      p.className = 'petal';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.setProperty('--drift', (Math.random() * 160 - 80) + 'px');
      const dur = 10 + Math.random() * 12;
      p.style.animationDuration = dur + 's';
      p.style.animationDelay = (Math.random() * dur) + 's';
      const size = 6 + Math.random() * 8;
      p.style.width = p.style.height = size + 'px';
      petalHost.appendChild(p);
    }

    function createChunk(){
      const end = Math.min(created + chunkSize, max);
      for(; created < end; created++) makePetal();
      if(created < max){
        if('requestIdleCallback' in window) requestIdleCallback(createChunk, {timeout:200});
        else setTimeout(createChunk, 80);
      }
    }
    createChunk();
  })();

  // Ensure images use native lazy-loading where available
  document.addEventListener('DOMContentLoaded', ()=>{
    document.querySelectorAll('img:not([loading])').forEach(i=> i.setAttribute('loading','lazy'));
  });

  const membershipConfig = Object.assign({
    webhookUrl: '',
    googleSheetUrl: '',
    emailTo: 'membership@pnbca.org',
    whatsappNumber: '',
    paymentGatewayUrl: ''
  }, window.PNBCA_MEMBERSHIP_CONFIG || {});

  function getMembershipAmount() {
    const radio = document.querySelector('input[name="membershipType"]:checked');
    const customAmount = document.getElementById('customAmount');
    if (!radio) return 0;

    if (radio.value === 'Other') {
      const customValue = Number((customAmount && customAmount.value) || 0);
      return Number.isFinite(customValue) && customValue > 0 ? customValue : 0;
    }

    const selectedAmount = Number(radio.dataset.amount || 0);
    return Number.isFinite(selectedAmount) ? selectedAmount : 0;
  }

  function updateMembershipSummary() {
    const radio = document.querySelector('input[name="membershipType"]:checked');
    const summary = document.getElementById('membershipSummary');
    const amountEl = document.getElementById('membershipAmount');
    const customAmount = document.getElementById('customAmount');

    if (!summary || !amountEl) return;

    const label = radio ? radio.value : 'Life Member';
    summary.textContent = document.documentElement.lang === 'bn' ? (bengaliTranslations[label] || label) : label;

    const amount = getMembershipAmount();
    const formattedAmount = new Intl.NumberFormat(document.documentElement.lang === 'bn' ? 'bn-IN' : 'en-IN').format(amount || 0);
    amountEl.textContent = (document.documentElement.lang === 'bn' ? 'রু. ' : 'Rs. ') + formattedAmount;
    if (radio && radio.value === 'Other') {
      customAmount.closest('.field').classList.remove('hidden');
    } else {
      customAmount.closest('.field').classList.add('hidden');
    }
  }

  function safeText(value) {
    return (value || '').toString().trim();
  }

  document.querySelectorAll('input[name="membershipType"]').forEach(radio => {
    radio.addEventListener('change', updateMembershipSummary);
  });

  const customAmount = document.getElementById('customAmount');
  if (customAmount) {
    customAmount.addEventListener('input', updateMembershipSummary);
  }

  const membershipForm = document.getElementById('membershipForm');
  if (membershipForm) {
    membershipForm.addEventListener('submit', async function(event) {
      event.preventDefault();
      const status = document.getElementById('memberStatus');
      const formElements = new FormData(membershipForm);
      const payload = Object.fromEntries(formElements.entries());
      const photo = formElements.get('photo');
      const selectedType = document.querySelector('input[name="membershipType"]:checked');
      const membershipType = selectedType ? selectedType.value : 'Life Member';
      const amount = getMembershipAmount();
      const requiredFields = ['fullName', 'occupation', 'mobile', 'address', 'email', 'dob', 'bloodGroup', 'applicationDate', 'age'];

      const missing = requiredFields.filter(key => !safeText(payload[key]));
      if (missing.length) {
        if (status) {
          status.textContent = 'Please complete all required fields before submitting.';
          status.classList.add('error');
        }
        return;
      }

      const record = {
        timestamp: new Date().toISOString(),
        applicationDate: safeText(payload.applicationDate),
        age: safeText(payload.age),
        photo: photo && photo.name ? photo.name : 'Not uploaded',
        membershipType,
        amount,
        paymentMode: payload.paymentMode || 'Cash',
        paymentReference: safeText(payload.paymentReference),
        notes: safeText(payload.notes),
        fullName: safeText(payload.fullName),
        occupation: safeText(payload.occupation),
        mobile: safeText(payload.mobile),
        address: safeText(payload.address),
        email: safeText(payload.email),
        dob: safeText(payload.dob),
        bloodGroup: safeText(payload.bloodGroup)
      };

      const submission = {
        type: 'membership-application',
        record,
        automation: {
          webhookUrl: membershipConfig.webhookUrl,
          googleSheetUrl: membershipConfig.googleSheetUrl,
          emailTo: membershipConfig.emailTo,
          whatsappNumber: membershipConfig.whatsappNumber
        }
      };

      if (status) {
        status.textContent = 'Submitting your application...';
        status.classList.remove('error');
      }

      try {
        const queue = [];

        if (membershipConfig.webhookUrl) {
          queue.push(fetch(membershipConfig.webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(submission)
          }));
        }

        if (membershipConfig.googleSheetUrl) {
          queue.push(fetch(membershipConfig.googleSheetUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(submission)
          }));
        }

        if (queue.length === 0) {
          const saved = JSON.parse(localStorage.getItem('pnbca-membership-submissions') || '[]');
          saved.push(submission);
          localStorage.setItem('pnbca-membership-submissions', JSON.stringify(saved));
        } else {
          await Promise.allSettled(queue);
        }

        if (membershipConfig.paymentGatewayUrl) {
          const gatewayUrl = new URL(membershipConfig.paymentGatewayUrl);
          gatewayUrl.searchParams.set('amount', String(amount));
          gatewayUrl.searchParams.set('name', record.fullName);
          gatewayUrl.searchParams.set('email', record.email);
          gatewayUrl.searchParams.set('phone', record.mobile);
          gatewayUrl.searchParams.set('membershipType', record.membershipType);
          window.open(gatewayUrl.toString(), '_blank', 'noopener,noreferrer');
        }

        if (membershipConfig.whatsappNumber) {
          const msg = encodeURIComponent(`Hello PNBCA Team, I have submitted a membership application for ${record.fullName} (${record.membershipType}). Please confirm receipt and next steps.`);
          window.open(`https://wa.me/${String(membershipConfig.whatsappNumber).replace(/\D/g, '')}?text=${msg}`, '_blank', 'noopener,noreferrer');
        }

        if (membershipConfig.emailTo) {
          const subject = encodeURIComponent(`PNBCA Membership Application - ${record.fullName}`);
          const body = encodeURIComponent(`Name: ${record.fullName}\nMembership: ${record.membershipType}\nMobile: ${record.mobile}\nEmail: ${record.email}\nPayment Mode: ${record.paymentMode}\nReference: ${record.paymentReference || 'Not provided'}\nAddress: ${record.address}`);
          window.open(`mailto:${membershipConfig.emailTo}?subject=${subject}&body=${body}`, '_blank', 'noopener,noreferrer');
        }

        membershipForm.reset();
        updateMembershipSummary();

        if (status) {
          status.textContent = 'Application submitted successfully. The team has been notified.';
        }
      } catch (error) {
        const saved = JSON.parse(localStorage.getItem('pnbca-membership-submissions') || '[]');
        saved.push(submission);
        localStorage.setItem('pnbca-membership-submissions', JSON.stringify(saved));

        if (status) {
          status.textContent = 'Submission saved locally; please confirm the webhook configuration to enable live automation.';
          status.classList.add('error');
        }
      }
    });
  }

  updateMembershipSummary();

})();
