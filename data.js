// Digital Saathi - Multilingual Learning Modules & Community Data

const LITERACY_LESSONS = [
  {
    id: "lit-smartphone",
    badge: { en: "Module 1 • Smartphone", mr: "घटक १ • स्मार्टफोन", hi: "मॉड्यूल 1 • स्मार्टफोन" },
    title: {
      en: "Smartphone Usage & Essential Settings",
      mr: "स्मार्टफोन वापर आणि महत्त्वाची सेटिंग्ज",
      hi: "स्मार्टफोन उपयोग एवं जरूरी सेटिंग्स"
    },
    summary: {
      en: "Master Wi-Fi & mobile data, adjusting text size, installing genuine apps safely, and using voice typing in your own language.",
      mr: "वाय-फाय व मोबाईल डेटा, अक्षरांचा आकार मोठा करणे, सुरक्षित अ‍ॅप्स डाउनलोड करणे व मराठी/हिंदी व्हॉइस टायपिंग शिका.",
      hi: "वाई-फाई और मोबाइल डेटा, अक्षर बड़ा करना, सुरक्षित ऐप इंस्टॉल करना और अपनी भाषा में बोलकर टाइप करना सीखें।"
    },
    steps: {
      en: [
        "Open Settings → Display to increase font size and brightness for comfortable reading.",
        "Connect to Wi-Fi or turn on Mobile Data from the top Quick Settings swipe-down panel.",
        "Install apps ONLY from Google Play Store or Apple App Store — check developer name and ratings first.",
        "Tap the Microphone icon on your keyboard to speak in Marathi, Hindi, or English instead of typing."
      ],
      mr: [
        "आरामदायी वाचनासाठी Settings → Display मध्ये जाऊन अक्षरांचा आकार (Font Size) वाढवा.",
        "वरचा स्क्रीन खाली सरकवून (Quick Settings) Wi-Fi किंवा Mobile Data चालू/बंद करा.",
        "फक्त Google Play Store किंवा App Store वरूनच अ‍ॅप्स डाउनलोड करा; रेटिंग व डेव्हलपर तपासा.",
        "टाईप करण्याऐवजी कीबोर्डवरील माइक (🎤) दाबून मराठी, हिंदी किंवा इंग्रजीत बोलून संदेश लिहा."
      ],
      hi: [
        "आसानी से पढ़ने के लिए Settings → Display में जाकर अक्षर का आकार (Font Size) बढ़ाएं।",
        "ऊपर से स्क्रीन नीचे स्वाइप करके Wi-Fi या Mobile Data चालू/बंद करें।",
        "ऐप केवल Google Play Store या Apple App Store से ही डाउनलोड करें—अज्ञात लिंक से नहीं।",
        "कीबोर्ड पर माइक (🎤) दबाकर हिंदी, मराठी या अंग्रेजी में बोलकर टाइप करें।"
      ]
    },
    tip: {
      en: "Keep your phone locked with a PIN, pattern, or fingerprint so nobody can access your apps if the phone is misplaced.",
      mr: "फोन हरवल्यास सुरक्षा राहावी म्हणून नेहमी पिन, पॅटर्न किंवा फिंगरप्रिंट लॉक लावून ठेवा.",
      hi: "फोन गुम होने की स्थिति में सुरक्षा के लिए हमेशा स्क्रीन लॉक (पिन/फिंगरप्रिंट) लगाकर रखें।"
    }
  },
  {
    id: "lit-computer",
    badge: { en: "Module 2 • Computer", mr: "घटक २ • संगणक", hi: "मॉड्यूल 2 • कंप्यूटर" },
    title: {
      en: "Computer Basics, Files & Keyboard Shortcuts",
      mr: "संगणकाची मूलभूत माहिती, फाईल्स आणि कीबोर्ड शॉर्टकट",
      hi: "कंप्यूटर बेसिक्स, फाइल्स एवं कीबोर्ड शॉर्टकट"
    },
    summary: {
      en: "Understand hardware vs software, create organized folders, use mouse clicks properly, and save time with daily keyboard shortcuts.",
      mr: "हार्डवेअर व सॉफ्टवेअर समजून घ्या, फोल्डर तयार करा, माऊसचा वापर शिका आणि दैनंदिन शॉर्टकट कीज वापरा.",
      hi: "हार्डवेयर व सॉफ्टवेयर समझें, फोल्डर बनाना सीखें, माउस क्लिक का उपयोग जानें और जरूरी कीबोर्ड शॉर्टकट अपनाएं।"
    },
    steps: {
      en: [
        "Learn mouse actions: Left-click selects, Double-click opens a file/folder, Right-click opens options.",
        "Organize documents cleanly: Right-click on Desktop → New → Folder and name it (e.g., 'Certificates').",
        "Use essential shortcuts: Ctrl + C (Copy), Ctrl + V (Paste), Ctrl + S (Save), and Ctrl + Z (Undo mistake).",
        "Always shut down properly via Start Menu → Power → Shut Down instead of switching off the plug directly."
      ],
      mr: [
        "माऊस क्रिया शिका: Left-click निवडण्यासाठी, Double-click उघडण्यासाठी आणि Right-click पर्यायांसाठी.",
        "कागदपत्रे व्यवस्थित ठेवण्यासाठी Desktop वर Right-click → New → Folder करून नाव द्या.",
        "उपयुक्त शॉर्टकट वापरा: Ctrl + C (कॉपी), Ctrl + V (पेस्ट), Ctrl + S (सेव्ह), Ctrl + Z (चूक दुरुस्त).",
        "थेट बटण बंद न करता नेहमी Start Menu → Power → Shut Down वापरून संगणक बंद करा."
      ],
      hi: [
        "माउस समझें: Left-click से चुनें, Double-click से खोलें, और Right-click से विकल्प मेनू देखें।",
        "दस्तावेज संभालने के लिए Desktop पर Right-click → New → Folder बनाकर सही नाम दें।",
        "जरूरी शॉर्टकट याद रखें: Ctrl + C (कॉपी), Ctrl + V (पेस्ट), Ctrl + S (सेव), Ctrl + Z (वापस अनडू)।",
        "सीधे स्विच बंद करने के बजाय हमेशा Start Menu → Power → Shut Down से कंप्यूटर बंद करें।"
      ]
    },
    tip: {
      en: "Keep a backup copy of important PDFs (certificates, resumes) on a pendrive or Google Drive / DigiLocker.",
      mr: "महत्त्वाची कागदपत्रे व रेझ्युमेची एक प्रत नेहमी पेनड्राईव्ह किंवा गुगल ड्राईव्हवर सुरक्षित ठेवा.",
      hi: "अपने जरूरी दस्तावेजों और रिज्यूमे की बैकअप कॉपी पेनड्राइव या गूगल ड्राइव पर जरूर रखें।"
    }
  },
  {
    id: "lit-internet",
    badge: { en: "Module 3 • Internet & Email", mr: "घटक ३ • इंटरनेट व ईमेल", hi: "मॉड्यूल 3 • इंटरनेट व ईमेल" },
    title: {
      en: "Internet Browsing & Email Communication",
      mr: "सुरक्षित इंटरनेट ब्राउझिंग आणि ईमेल वापर",
      hi: "इंटरनेट ब्राउज़िंग और ईमेल का सही उपयोग"
    },
    summary: {
      en: "Search trustworthy information online, check website padlock/HTTPS security, and write professional emails with file attachments.",
      mr: "विश्वासार्ह माहिती शोधणे, वेबसाइटवरील कुलूप (HTTPS) तपासणे आणि फाईल जोडून (Attachment) व्यावसायिक ईमेल पाठवणे.",
      hi: "सही जानकारी खोजना, वेबसाइट का लॉक/HTTPS जांचना और फाइल अटैचमेंट के साथ प्रोफेशनल ईमेल भेजना सीखें।"
    },
    steps: {
      en: [
        "Open Chrome/Edge, type clear keywords in the search bar, and prefer official sites ending in .gov.in or .edu.",
        "Check the address bar for 'https://' before entering any personal details.",
        "To send an Email: Tap 'Compose', enter recipient's email in 'To', write a clear 'Subject', and attach files via the paperclip (📎) icon.",
        "Avoid opening suspicious emails in your 'Spam' folder claiming prizes or urgent bank warnings."
      ],
      mr: [
        "Chrome/Edge मध्ये अचूक शब्द टाकून शोधा आणि .gov.in किंवा .edu असणाऱ्या अधिकृत वेबसाइटला प्राधान्य द्या.",
        "कोणतीही वैयक्तिक माहिती भरण्यापूर्वी पत्त्याच्या बारमध्ये 'https://' असल्याची खात्री करा.",
        "ईमेल पाठवताना: 'Compose' दाबा, 'To' मध्ये ईमेल पत्ता, स्पष्ट 'Subject' लिहा आणि पिन (📎) चिन्हाने फाईल जोडा.",
        "'Spam' फोल्डरमधील बक्षीस किंवा नकली बँक इशारे देणारे ईमेल उघडू नका."
      ],
      hi: [
        "Chrome/Edge में स्पष्ट शब्द खोजें और .gov.in या .edu वाली आधिकारिक वेबसाइटों पर भरोसा करें।",
        "जानकारी भरने से पहले हमेशा एड्रेस बार में 'https://' जरूर देखें।",
        "ईमेल भेजने के लिए 'Compose' दबाएं, 'To' में ईमेल पता, स्पष्ट 'Subject' लिखें और पिन (📎) से फाइल जोड़ें।",
        "'Spam' फोल्डर में आए इनाम या नकली बैंक चेतावनी वाले ईमेल पर क्लिक न करें।"
      ]
    },
    tip: {
      en: "Create one dedicated personal email (e.g., firstname.lastname@gmail.com) for job applications, scholarships, and government portals.",
      mr: "नोकरी, शिष्यवृत्ती व सरकारी कामांसाठी स्वतःचा एकच सुटसुटीत ईमेल आयडी तयार करून ठेवा.",
      hi: "नौकरी, छात्रवृत्ति और सरकारी कामों के लिए अपना एक साफ-सुथरा स्थायी ईमेल आईडी बनाकर रखें।"
    }
  }
];

const PAYMENT_LESSONS = [
  {
    id: "pay-upi-basics",
    badge: { en: "Step 1 • UPI Setup", mr: "पायरी १ • UPI ओळख", hi: "चरण 1 • UPI परिचय" },
    title: {
      en: "Understanding UPI & Linking Your Bank Safely",
      mr: "यूपीआय (UPI) काय आहे आणि बँक खाते सुरक्षित कसे जोडावे",
      hi: "UPI क्या है और बैंक खाता सुरक्षित रूप से कैसे जोड़ें"
    },
    summary: {
      en: "UPI (Unified Payments Interface) lets you send and receive money 24x7 directly between bank accounts using apps like BHIM, Google Pay, or PhonePe.",
      mr: "यूपीआयद्वारे BHIM, Google Pay किंवा PhonePe अ‍ॅप्स वापरून २४ तास थेट एका बँकेतून दुसऱ्या बँकेत मोफत पैसे पाठवता येतात.",
      hi: "UPI (BHIM, Google Pay, PhonePe) के जरिए आप 24 घंटे सीधे एक बैंक खाते से दूसरे बैंक खाते में मुफ्त पैसे भेज सकते हैं।"
    },
    steps: {
      en: [
        "Make sure your active mobile SIM is linked to your bank account.",
        "Download BHIM or a trusted UPI app from Play Store / App Store.",
        "Verify your mobile number via SMS and select your bank from the list.",
        "Set your secret 4/6-digit UPI PIN using your ATM card (last 6 digits + expiry) or Aadhaar OTP."
      ],
      mr: [
        "तुमचे सक्रिय सिम कार्ड बँक खात्याशी जोडलेले असल्याची खात्री करा.",
        "Play Store वरून BHIM किंवा विश्वासू UPI अ‍ॅप डाउनलोड करा.",
        "एसएमएसद्वारे नंबर तपासून यादीतून तुमची बँक निवडा.",
        "एटीएम कार्डचे शेवटचे ६ अंक किंवा आधार ओटीपी वापरून गुप्त UPI PIN तयार करा."
      ],
      hi: [
        "सुनिश्चित करें कि आपका सिम कार्ड बैंक खाते से जुड़ा हुआ है।",
        "Play Store से BHIM या भरोसेमंद UPI ऐप डाउनलोड करें।",
        "एसएमएस से नंबर सत्यापित कर सूची से अपना बैंक चुनें।",
        "एटीएम कार्ड (अंतिम 6 अंक व एक्सपायरी) या आधार ओटीपी से अपना गुप्त UPI PIN सेट करें।"
      ]
    },
    tip: {
      en: "Your UPI PIN is like your ATM password—never write it on paper or tell it to anyone.",
      mr: "तुमचा UPI PIN हा एटीएम पासवर्डसारखाच गुप्त असतो—तो कधीही कोणालाही सांगू नका.",
      hi: "आपका UPI PIN आपके एटीएम पासवर्ड की तरह गोपनीय है—इसे कभी किसी को न बताएं।"
    }
  },
  {
    id: "pay-qr",
    badge: { en: "Step 2 • QR Payments", mr: "पायरी २ • QR पेमेंट", hi: "चरण 2 • QR भुगतान" },
    title: {
      en: "QR Code Payments & Mobile-Number Transfers",
      mr: "QR कोड स्कॅन करून आणि मोबाईल नंबरवर पैसे पाठवणे",
      hi: "QR कोड स्कैन करके और मोबाइल नंबर से भुगतान करना"
    },
    summary: {
      en: "Pay grocery stores, medical bills, or friends quickly by scanning a QR code and checking the receiver's name before entering your PIN.",
      mr: "किराणा दुकान, मेडिकल किंवा मित्रांना QR कोड स्कॅन करून व समोरच्याचे नाव तपासून अचूक पैसे पाठवा.",
      hi: "दुकानों या दोस्तों को QR कोड स्कैन करके और नाम की पुष्टि करने के बाद सुरक्षित रूप से पैसे भेजें।"
    },
    steps: {
      en: [
        "Tap 'Scan any QR' in your UPI app and hold the camera steady over the shop's QR code.",
        "Confirm the shopkeeper/receiver name displayed on the screen.",
        "Type the exact amount carefully and check if there are any extra zeros.",
        "Enter your UPI PIN and wait for the green tick confirmation screen."
      ],
      mr: [
        "अ‍ॅपमधील 'Scan QR' दाबा आणि दुकानाच्या QR कोडवर कॅमेरा धरा.",
        "स्क्रीनवर दिसणारे दुकानदाराचे नाव बरोबर आहे का ते तपासा.",
        "अचूक रक्कम टाका (शून्य नीट तपासा).",
        "UPI PIN टाका आणि हिरवी 'Payment Successful' खूण येईपर्यंत थांबा."
      ],
      hi: [
        "ऐप में 'Scan QR' पर टैप करें और दुकान के QR कोड पर कैमरा रखें।",
        "स्क्रीन पर दिखने वाले दुकानदार/व्यक्ति का नाम जांचें।",
        "सही राशि टाइप करें (अतिरिक्त शून्य न लगाएं)।",
        "अपना UPI PIN डालें और हरी सफल स्क्रीन आने तक प्रतीक्षा करें।"
      ]
    },
    tip: {
      en: "To RECEIVE money from someone, you do NOT need to scan a QR code or enter your UPI PIN!",
      mr: "कोणाकडून पैसे घेण्यासाठी कधीही QR कोड स्कॅन किंवा UPI PIN टाकावा लागत नाही!",
      hi: "किसी से पैसे प्राप्त करने के लिए कभी भी QR कोड स्कैन या UPI PIN नहीं डालना पड़ता!"
    }
  },
  {
    id: "pay-safe-tx",
    badge: { en: "Step 3 • Safe Transactions", mr: "पायरी ३ • सुरक्षित व्यवहार", hi: "चरण 3 • सुरक्षित लेनदेन" },
    title: {
      en: "Checking Payment Status & Safe Online Transactions",
      mr: "पेमेंट स्थिती तपासणे आणि सुरक्षित ऑनलाइन व्यवहार",
      hi: "भुगतान स्थिति जांचना एवं सुरक्षित ऑनलाइन लेनदेन"
    },
    summary: {
      en: "Know how to verify transaction history, handle pending payments calmly, and avoid 'collect request' traps.",
      mr: "व्यवहार इतिहास (History) तपासणे, 'Pending' पेमेंट हाताळणे आणि खोट्या पेमेंट विनंतीपासून वाचणे शिका.",
      hi: "लेनदेन इतिहास जांचना, 'Pending' भुगतान संभालना और नकली पेमेंट रिक्वेस्ट से बचना सीखें।"
    },
    steps: {
      en: [
        "Check 'Transaction History' inside the app after every payment to verify 'Completed' status.",
        "If a payment shows 'Pending', wait 15–30 minutes and check your bank SMS before trying again.",
        "Decline unexpected 'Collect / Pay Request' pop-ups sent by unknown buyers or callers.",
        "Check your bank balance regularly inside your official banking or UPI app."
      ],
      mr: [
        "प्रत्येक व्यवहारानंतर अ‍ॅपमधील 'Transaction History' मध्ये 'Completed' स्थिती पहा.",
        "स्थिती 'Pending' असल्यास घाईने पुन्हा पैसे भरू नका—१५–३० मिनिटे थांबा व बँक एसएमएस पहा.",
        "अनोळखी व्यक्तीने पाठवलेली 'Pay / Collect Request' लगेच नाकारा (Decline).",
        "अधिकृत अ‍ॅपमधून वेळोवेळी बँक शिल्लक तपासा."
      ],
      hi: [
        "हर भुगतान के बाद ऐप के 'Transaction History' में 'Completed' स्थिति जरूर देखें।",
        "'Pending' दिखने पर तुरंत दोबारा पैसे न भेजें—15–30 मिनट प्रतीक्षा करें और बैंक एसएमएस जांचें।",
        "अनजान लोगों द्वारा भेजी गई 'Pay / Collect Request' को तुरंत अस्वीकार (Decline) करें।",
        "नियमित रूप से अपने बैंक बैलेंस की जांच करते रहें।"
      ]
    },
    tip: {
      en: "Always enable biometric/PIN app lock on your UPI apps and never pay on unknown websites without HTTPS.",
      mr: "यूपीआय अ‍ॅप्सना नेहमी फिंगरप्रिंट/पिन लॉक लावा आणि HTTPS नसलेल्या वेबसाइटवर पेमेंट करू नका.",
      hi: "यूपीआई ऐप पर हमेशा बायोमेट्रिक/पिन लॉक रखें और बिना HTTPS वाली अनजान साइट पर भुगतान न करें।"
    }
  }
];

const UPI_QUIZ = [
  {
    q: {
      en: "A stranger buying your old cycle sends a ₹3,000 payment link and asks you to enter your UPI PIN to 'accept' the money.",
      mr: "तुमची जुनी सायकल घेणारा अनोळखी व्यक्ती ₹३,००० ची लिंक पाठवून पैसे 'स्वीकारण्यासाठी' UPI PIN टाकायला सांगतो.",
      hi: "एक अनजान खरीदार आपको ₹3,000 का लिंक भेजकर पैसे 'प्राप्त करने' के लिए UPI PIN डालने को कहता है।"
    },
    isSafe: false,
    explain: {
      en: "Unsafe / Scam! Entering your UPI PIN ALWAYS sends money out of your bank account. Never enter a PIN to receive money.",
      mr: "धोकादायक / फसवणूक! UPI PIN टाकल्याने पैसे तुमच्या खात्यातून बाहेर जातात; पैसे मिळवण्यासाठी पिन लागत नाही.",
      hi: "धोखाधड़ी! UPI PIN डालने से पैसा हमेशा आपके खाते से कटता है। पैसे पाने के लिए कभी पिन नहीं डालना होता।"
    }
  },
  {
    q: {
      en: "At a medical store, you scan their counter QR code, verify the store's name on screen, check ₹180, and enter your UPI PIN.",
      mr: "मेडिकल दुकानातील QR कोड स्कॅन करून स्क्रीनवर दुकानाचे नाव व ₹१८० रक्कम तपासून तुम्ही UPI PIN टाकता.",
      hi: "मेडिकल स्टोर पर आप QR कोड स्कैन करते हैं, दुकान का नाम और ₹180 राशि जांचकर अपना UPI PIN डालते हैं।"
    },
    isSafe: true,
    explain: {
      en: "Safe Practice! Scanning a trusted shop's QR, verifying the receiver name, and checking the amount is the right way to pay.",
      mr: "सुरक्षित सवय! दुकानाचे नाव व रक्कम तपासून पेमेंट करणे ही अगदी योग्य पद्धत आहे.",
      hi: "सुरक्षित तरीका! दुकान का नाम और सही राशि जांचकर भुगतान करना बिल्कुल सुरक्षित है।"
    }
  },
  {
    q: {
      en: "Your UPI payment showed 'Pending' at a shop. Without waiting or checking bank SMS, you immediately scan and pay 3 more times.",
      mr: "दुकानात पेमेंट 'Pending' दिसले. बँक मेसेज न तपासता तुम्ही लगेच आणखी ३ वेळा पैसे पाठवले.",
      hi: "दुकान पर भुगतान 'Pending' दिखा। बिना इंतजार या बैंक एसएमएस देखे आपने तुरंत 3 बार और भुगतान कर दिया।"
    },
    isSafe: false,
    explain: {
      en: "Unsafe habit! Always wait a moment and check Transaction History or Bank SMS before retrying a pending payment so money isn't deducted multiple times.",
      mr: "धोकादायक सवय! आधी इतिहास व बँक एसएमएस तपासा, अन्यथा अनेक वेळा पैसे कटू शकतात.",
      hi: "असुरक्षित आदत! दोबारा भुगतान करने से पहले हमेशा ट्रांजैक्शन हिस्ट्री और बैंक एसएमएस की जांच करें।"
    }
  }
];

const SKILL_RESOURCES = [
  {
    id: "skill-pmgdisha",
    category: "computer",
    url: "https://www.pmgdisha.in/",
    title: {
      en: "PMGDISHA — Rural & Community Computer Literacy",
      mr: "PMGDISHA — ग्रामीण व सामुदायिक संगणक साक्षरता",
      hi: "PMGDISHA — ग्रामीण एवं सामुदायिक कंप्यूटर साक्षरता"
    },
    desc: {
      en: "Government of India initiative helping households learn operating computers, tablets, email, internet, and digital cashless tools.",
      mr: "संगणक चालवणे, टॅबलेट, ईमेल, इंटरनेट आणि डिजिटल सेवा शिकवणारा भारत सरकारचा डिजिटल साक्षरता उपक्रम.",
      hi: "कंप्यूटर चलाना, ईमेल, इंटरनेट और डिजिटल सेवाओं का उपयोग सिखाने वाली भारत सरकार की डिजिटल साक्षरता पहल।"
    },
    topics: {
      en: ["Computer Basics", "Digital Tools", "Internet & Email"],
      mr: ["संगणक मूलतत्त्वे", "डिजिटल साधने", "इंटरनेट व ईमेल"],
      hi: ["कंप्यूटर बेसिक्स", "डिजिटल टूल्स", "इंटरनेट व ईमेल"]
    }
  },
  {
    id: "skill-coding-swayam",
    category: "coding",
    url: "https://swayam.gov.in/",
    title: {
      en: "SWAYAM & NPTEL — Free Coding & Python Foundations",
      mr: "SWAYAM आणि NPTEL — मोफत कोडिंग व पायथन शिक्षण",
      hi: "SWAYAM एवं NPTEL — मुफ्त कोडिंग और पायथन कोर्स"
    },
    desc: {
      en: "Free university-level beginner courses in Python programming, HTML/CSS web design, problem-solving, and data basics.",
      mr: "पायथन प्रोग्रामिंग, HTML/CSS वेब डिझाइन आणि तांत्रिक कौशल्यांचे विद्यापीठ स्तरावरील मोफत अभ्यासक्रम.",
      hi: "पायथन प्रोग्रामिंग, HTML/CSS वेब डिज़ाइन और डेटा कौशल सीखने के लिए विश्वविद्यालय स्तर के मुफ्त कोर्स।"
    },
    topics: {
      en: ["Python Basics", "Web HTML/CSS", "Logic Building"],
      mr: ["पायथन बेसिक्स", "वेब डिझाइन", "तार्किक कौशल्य"],
      hi: ["पायथन बेसिक्स", "वेब HTML/CSS", "लॉजिक बिल्डिंग"]
    }
  },
  {
    id: "skill-freecodecamp",
    category: "coding",
    url: "https://www.freecodecamp.org/",
    title: {
      en: "freeCodeCamp — Interactive Hands-On Coding",
      mr: "freeCodeCamp — प्रत्यक्ष कोडिंग सराव",
      hi: "freeCodeCamp — प्रैक्टिकल कोडिंग अभ्यास"
    },
    desc: {
      en: "100% free interactive coding exercises in HTML, CSS, JavaScript, and Python right inside your web browser.",
      mr: "थेट ब्राउझरमध्ये HTML, CSS, JavaScript आणि Python शिकण्याचे १००% मोफत सराव व्यासपीठ.",
      hi: "ब्राउज़र में ही HTML, CSS, JavaScript और Python सीखने का 100% मुफ्त और प्रैक्टिकल प्लेटफॉर्म।"
    },
    topics: {
      en: ["HTML & CSS", "JavaScript", "Free Certificates"],
      mr: ["HTML व CSS", "जावास्क्रिप्ट", "मोफत प्रमाणपत्र"],
      hi: ["HTML व CSS", "जावास्क्रिप्ट", "मुफ्त सर्टिफिकेट"]
    }
  },
  {
    id: "skill-india-ncs",
    category: "career",
    url: "https://www.skillindiadigital.gov.in/",
    title: {
      en: "Skill India Digital & National Career Service (NCS)",
      mr: "स्किल इंडिया डिजिटल आणि नॅशनल करिअर सर्व्हिस",
      hi: "स्किल इंडिया डिजिटल एवं राष्ट्रीय करियर सेवा (NCS)"
    },
    desc: {
      en: "Explore certified vocational courses, resume tips, interview readiness, and verified job opportunities across India.",
      mr: "प्रमाणित व्यावसायिक प्रशिक्षण, बायोडेटा (Resume) मार्गदर्शन, मुलाखत तयारी आणि रोजगार संधी पहा.",
      hi: "प्रमाणित व्यावसायिक प्रशिक्षण, रिज्यूमे निर्माण, साक्षात्कार तैयारी और सत्यापित रोजगार अवसर खोजें।"
    },
    topics: {
      en: ["Resume & Career", "Vocational Skills", "Job Search"],
      mr: ["बायोडेटा व करिअर", "व्यावसायिक कौशल्ये", "रोजगार शोध"],
      hi: ["रिज्यूमे व करियर", "व्यावसायिक कौशल", "नौकरी खोज"]
    }
  }
];

const CYBER_LESSONS = [
  {
    id: "cyb-phishing",
    badge: { en: "Alert 1 • Phishing & Fraud", mr: "इशारा १ • फिशिंग व फसवणूक", hi: "चेतावनी 1 • फ़िशिंग व ठगी" },
    title: {
      en: "Spotting Online Fraud, Phishing Links & Fake Calls",
      mr: "ऑनलाइन फसवणूक, फिशिंग लिंक आणि बनावट कॉल्स ओळखणे",
      hi: "ऑनलाइन धोखाधड़ी, फ़िशिंग लिंक और नकली कॉल पहचानना"
    },
    summary: {
      en: "Scammers create urgency like 'KYC expired' or 'Free gift claimed' to trick you into clicking fake URLs or downloading harmful .apk files.",
      mr: "फसवणूक करणारे 'केवायसी बंद होईल' किंवा 'मोफत बक्षीस' अशी भीती/लालच दाखवून बनावट लिंकवर क्लिक करायला लावतात.",
      hi: "ठग 'केवाईसी बंद होगा' या 'मुफ्त इनाम' का डर/लालच दिखाकर नकली लिंक पर क्लिक करने या .apk फाइल डाउनलोड करने को कहते हैं।"
    },
    steps: {
      en: [
        "Inspect the sender & domain carefully: Official Indian portals end in .gov.in or .nic.in—not random bit.ly links.",
        "Never download unknown '.apk' files shared via WhatsApp (such as fake wedding cards or traffic challans).",
        "Ignore video/audio calls claiming 'Digital Arrest' by Police/CBI—real police never demand money online.",
        "Block and report suspicious numbers on Chakshu (sancharsaathi.gov.in) or cybercrime.gov.in."
      ],
      mr: [
        "पाठवणारा व वेबसाइट पत्ता नीट पहा: अधिकृत सरकारी वेबसाइट .gov.in किंवा .nic.in ने संपतात.",
        "व्हॉट्सॲपवर आलेली कोणतीही अनोळखी '.apk' फाईल (खोटे लग्न कार्ड/ई-चालान) डाउनलोड करू नका.",
        "पोलीस/सीबीआयच्या नावाने होणाऱ्या खोट्या 'डिजिटल अरेस्ट' व्हिडिओ कॉल्सवर विश्वास ठेवू नका.",
        "संशयास्पद क्रमांक चक्षु पोर्टल (sancharsaathi.gov.in) किंवा 1930 वर नोंदवा."
      ],
      hi: [
        "वेबसाइट का पता ध्यान से पढ़ें: असली सरकारी वेबसाइट .gov.in या .nic.in पर समाप्त होती हैं।",
        "व्हाट्सऐप पर आने वाली अनजान '.apk' फाइल (नकली शादी कार्ड/चालान) कभी इंस्टॉल न करें।",
        "पुलिस या सीबीआई के नाम से आने वाले 'डिजिटल अरेस्ट' वीडियो कॉल से न डरें—कॉल काटकर 1930 पर सूचित करें।",
        "संदिग्ध नंबर को sancharsaathi.gov.in या cybercrime.gov.in पर रिपोर्ट करें।"
      ]
    },
    tip: {
      en: "Pause for 30 seconds whenever a message creates panic or urgency—scammers rely on rushing you!",
      mr: "कोणत्याही मेसेजमुळे घाई किंवा भीती वाटली तर ३० सेकंद थांबा व खात्री करा—ठग नेहमी घाई करतात!",
      hi: "जब भी कोई मैसेज घबराहट या जल्दबाजी पैदा करे तो 30 सेकंड रुकें—ठग हमेशा जल्दबाजी का फायदा उठाते हैं!"
    }
  },
  {
    id: "cyb-passwords",
    badge: { en: "Alert 2 • Passwords & 2FA", mr: "इशारा २ • पासवर्ड सुरक्षा", hi: "चेतावनी 2 • पासवर्ड सुरक्षा" },
    title: {
      en: "Creating Strong Passwords & Two-Factor Protection",
      mr: "मजबूत पासवर्ड तयार करणे आणि टू-फॅक्टर सुरक्षा (2FA)",
      hi: "मजबूत पासवर्ड बनाना और टू-फैक्टर सुरक्षा (2FA)"
    },
    summary: {
      en: "Weak passwords like '123456' or your birth year are guessed in seconds. Use long passphrases and enable 2FA on email & social apps.",
      mr: "'123456' किंवा जन्मदिनांक यांसारखे सोपे पासवर्ड लगेच ओळखले जातात. लांब पासवर्ड आणि 2FA वापरा.",
      hi: "'123456' या जन्मतिथि जैसे आसान पासवर्ड तुरंत टूट सकते हैं। मजबूत पासवर्ड और 2FA का उपयोग करें।"
    },
    steps: {
      en: [
        "Use at least 10–12 characters mixing Capital letters, small letters, numbers, and symbols (e.g., Mango@2026Pune).",
        "Never use the same password for your Email, Banking, and Social Media accounts.",
        "Turn on Two-Factor Authentication (2FA) in WhatsApp (Two-step verification PIN) and Gmail.",
        "Always log out after using a shared computer at a cyber cafe or library."
      ],
      mr: [
        "किमान १०–१२ अक्षरांचा पासवर्ड ठेवा ज्यात मोठी अक्षरे, लहान अक्षरे, अंक व चिन्हे असतील.",
        "ईमेल, बँक आणि सोशल मीडियासाठी एकच पासवर्ड वापरू नका.",
        "WhatsApp (Two-step verification PIN) आणि Gmail मध्ये 2FA सुरक्षा चालू करा.",
        "सायबर कॅफे किंवा सामायिक संगणकावर काम झाल्यावर नेहमी Log Out करा."
      ],
      hi: [
        "कम से कम 10–12 अक्षरों का पासवर्ड बनाएं जिसमें बड़े व छोटे अक्षर, अंक और चिह्न (@, #, $) शामिल हों।",
        "ईमेल, बैंकिंग और सोशल मीडिया के लिए एक ही पासवर्ड का उपयोग न करें।",
        "WhatsApp (Two-step verification PIN) और Gmail में 2FA सुरक्षा चालू रखें।",
        "साइबर कैफे या साझा कंप्यूटर का उपयोग करने के बाद हमेशा Log Out करें।"
      ]
    },
    tip: {
      en: "Try our interactive Password Strength Practice tool below to test how strong your password idea is!",
      mr: "तुमचा नमुना पासवर्ड किती मजबूत आहे ते पाहण्यासाठी खाली दिलेले टूल वापरून पहा!",
      hi: "नीचे दिए गए पासवर्ड प्रैक्टिस टूल से जांचें कि आपका अभ्यास पासवर्ड कितना मजबूत है!"
    }
  },
  {
    id: "cyb-internet-hygiene",
    badge: { en: "Alert 3 • Safe Internet", mr: "इशारा ३ • सुरक्षित इंटरनेट", hi: "चेतावनी 3 • सुरक्षित इंटरनेट" },
    title: {
      en: "Safe Internet & Social Media Privacy Habits",
      mr: "सुरक्षित इंटरनेट आणि सोशल मीडिया गोपनीयता सवयी",
      hi: "सुरक्षित इंटरनेट और सोशल मीडिया गोपनीयता नियम"
    },
    summary: {
      en: "Protect your personal photos, Aadhaar number, and financial apps while browsing public networks or using social media.",
      mr: "सार्वजनिक वाय-फाय आणि सोशल मीडिया वापरताना तुमचे फोटो, आधार क्रमांक व वैयक्तिक माहिती सुरक्षित ठेवा.",
      hi: "पब्लिक वाई-फाई और सोशल मीडिया चलाते समय अपनी फोटो, आधार नंबर और निजी जानकारी को सुरक्षित रखें।"
    },
    steps: {
      en: [
        "Avoid doing online banking or UPI payments while connected to free/open public Wi-Fi.",
        "Set your social media profile (Facebook/Instagram/WhatsApp DP) visibility to 'Friends / Contacts Only'.",
        "Never post photos of your Aadhaar, PAN, Boarding Pass, or ATM card publicly online.",
        "Keep your phone software and apps updated so known security bugs stay patched."
      ],
      mr: [
        "मोफत सार्वजनिक (Public) Wi-Fi वर असताना बँकिंग किंवा आर्थिक व्यवहार टाळा.",
        "WhatsApp DP आणि सोशल मीडिया प्रोफाइल सेटिंग 'My Contacts / Friends' वर ठेवा.",
        "आधार कार्ड, पॅन कार्ड किंवा एटीएम कार्डचे फोटो सोशल मीडियावर कधीही टाकू नका.",
        "सुरक्षेसाठी फोन व अ‍ॅप्स वेळोवेळी अपडेट करत रहा."
      ],
      hi: [
        "मुफ्त सार्वजनिक (Public) Wi-Fi पर जुड़े होने पर नेट-बैंकिंग या वित्तीय लेनदेन से बचें।",
        "WhatsApp DP और सोशल मीडिया प्रोफाइल को 'My Contacts / Friends' पर सेट रखें।",
        "आधार, पैन या एटीएम कार्ड की फोटो कभी इंटरनेट पर साझा न करें।",
        "फोन और ऐप्स को समय-समय पर अपडेट करते रहें।"
      ]
    },
    tip: {
      en: "Think before forwarding any viral news or offer—verify facts first so misinformation doesn't spread in your community.",
      mr: "कोणतीही व्हायरल बातमी किंवा ऑफर पुढे पाठवण्यापूर्वी ती खरी आहे का याची खात्री करा.",
      hi: "कोई भी वायरल खबर या ऑफर आगे भेजने से पहले उसकी सच्चाई जरूर जांच लें।"
    }
  }
];

const WORKSHOPS_DATA = [
  {
    id: "ws-1",
    title: {
      en: "Smartphone & Safe WhatsApp Clinic",
      mr: "स्मार्टफोन व सुरक्षित व्हॉट्सॲप कार्यशाळा",
      hi: "स्मार्टफोन एवं सुरक्षित व्हाट्सऐप कार्यशाला"
    },
    schedule: {
      en: "Every Saturday • 10:30 AM – 12:00 PM • Community Library Hall",
      mr: "दर शनिवारी • सकाळी १०:३० – १२:०० • सार्वजनिक वाचनालय हॉल",
      hi: "हर शनिवार • सुबह 10:30 – 12:00 • सामुदायिक पुस्तकालय हॉल"
    },
    level: { en: "Beginner Friendly", mr: "नवीन शिकणाऱ्यांसाठी", hi: "शुरुआती स्तर" }
  },
  {
    id: "ws-2",
    title: {
      en: "Hands-On UPI & Scam Prevention Camp",
      mr: "प्रत्यक्ष यूपीआय वापर आणि सायबर फसवणूक बचाव शिबिर",
      hi: "प्रैक्टिकल यूपीआई एवं साइबर ठगी बचाव शिविर"
    },
    schedule: {
      en: "Every Sunday • 11:00 AM – 12:30 PM • Gram Panchayat / Ward Kendra",
      mr: "दर रविवारी • सकाळी ११:०० – १२:३० • ग्रामपंचायत / प्रभाग केंद्र",
      hi: "हर रविवार • सुबह 11:00 – 12:30 • ग्राम पंचायत / वार्ड केंद्र"
    },
    level: { en: "Senior & Family Focus", mr: "ज्येष्ठ नागरिक व कुटुंबांसाठी", hi: "वरिष्ठ नागरिक एवं परिवार" }
  },
  {
    id: "ws-3",
    title: {
      en: "Computer Basics, Email & Resume Lab",
      mr: "संगणक मूलतत्त्वे, ईमेल आणि बायोडेटा (Resume) कार्यशाळा",
      hi: "कंप्यूटर बेसिक्स, ईमेल एवं रिज्यूमे लैब"
    },
    schedule: {
      en: "Wednesdays • 4:00 PM – 5:30 PM • Digital Saathi Skill Room",
      mr: "दर बुधवारी • दुपारी ४:०० – ५:३० • डिजिटल साथी कौशल्य कक्ष",
      hi: "हर बुधवार • शाम 4:00 – 5:30 • डिजिटल साथी स्किल रूम"
    },
    level: { en: "Students & Job Seekers", mr: "विद्यार्थी व नोकरी इच्छुक", hi: "छात्र एवं रोजगार इच्छुक" }
  }
];
