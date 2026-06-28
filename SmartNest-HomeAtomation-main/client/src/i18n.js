import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        products: 'Products',
        categories: 'Categories',
        brands: 'Brands',
        smartRoom: 'Smart Room',
        about: 'About',
        contact: 'Contact',
        adminLogin: 'Admin Login',
        dashboard: 'Dashboard'
      },
      hero: {
        title: 'Smart Living. Smarter Security.',
        subtitle: 'Experience the future of home automation with next-generation smart devices.',
        cta: 'Explore Products',
        smartRoomCta: 'Explore Smart Room'
      },
      sections: {
        categories: 'Featured Categories',
        smartRoom: 'Interactive Smart Room',
        smartRoomDesc: 'Click on the glowing hotspots to explore and request custom quotes for your dream home automation setup.',
        latestProducts: 'Latest Innovations',
        aboutHomeTitle: 'Redefining Modern Living',
        aboutHomeDesc: 'SmartNest brings you high-end, premium security and automation products designed to fit your luxury lifestyle. Control everything from lighting to security locks with a single touch.',
        enquiryTitle: 'Enquire About This Product',
        whatsappChat: 'Chat on WhatsApp',
        sendRequest: 'Send Request',
        successEnquiry: 'Enquiry submitted successfully! Our team will contact you shortly.',
        failEnquiry: 'Submission failed. Please check your network and try again.'
      },
      enquiryForm: {
        name: 'Full Name',
        phone: 'Phone Number',
        email: 'Email Address',
        message: 'Message (Optional)',
        productLabel: 'Product / Object Interest',
        submit: 'Send Request',
        whatsapp: 'Chat on WhatsApp',
        generalEnquiry: 'General Enquiry',
        namePlaceholder: 'Enter your full name',
        phonePlaceholder: 'Enter phone number',
        emailPlaceholder: 'Enter email address',
        messagePlaceholder: 'Tell us about your automation requirements...'
      },
      productPage: {
        title: 'Automation Catalog',
        search: 'Search products...',
        allCategories: 'All Categories',
        allBrands: 'All Brands',
        noProducts: 'No products match your filters.',
        viewDetails: 'View Details',
        specs: 'Specifications',
        description: 'Description',
        brand: 'Brand',
        sku: 'SKU'
      },
      hotspots: {
        doorLock: 'Digital Door Lock',
        camera: 'CCTV Camera',
        touchPanel: 'Touch Control Panel',
        smartLight: 'Lighting Control',
        curtain: 'Curtain Automation',
        sensor: 'Smart Sensor'
      }
    }
  },
  hi: {
    translation: {
      nav: {
        home: 'होम',
        products: 'उत्पाद',
        categories: 'श्रेणियाँ',
        brands: 'ब्रांड्स',
        smartRoom: 'स्मार्ट रूम',
        about: 'हमारे बारे में',
        contact: 'संपर्क करें',
        adminLogin: 'एडमिन लॉगिन',
        dashboard: 'डैशबोर्ड'
      },
      hero: {
        title: 'स्मार्ट जीवन। स्मार्ट सुरक्षा।',
        subtitle: 'अगली पीढ़ी के स्मार्ट उपकरणों के साथ घरेलू स्वचालन (ऑटोमेशन) के भविष्य का अनुभव करें।',
        cta: 'उत्पाद देखें',
        smartRoomCta: 'स्मार्ट रूम देखें'
      },
      sections: {
        categories: 'विशेष श्रेणियाँ',
        smartRoom: 'इंटरएक्टिव स्मार्ट रूम',
        smartRoomDesc: 'अपने सपनों के घर के ऑटोमेशन सेटअप के लिए पूछताछ करने हेतु चमकते हुए हॉटस्पॉट्स पर क्लिक करें।',
        latestProducts: 'नवीनतम उत्पाद',
        aboutHomeTitle: 'आधुनिक जीवन की नई परिभाषा',
        aboutHomeDesc: 'स्मार्टनेस्ट आपके लिए प्रीमियम सुरक्षा और ऑटोमेशन उत्पाद लाता है जो आपकी लक्जरी जीवनशैली के अनुकूल हैं। एक स्पर्श से प्रकाश व्यवस्था से लेकर सुरक्षा लॉक तक सब कुछ नियंत्रित करें।',
        enquiryTitle: 'इस उत्पाद के बारे में पूछताछ करें',
        whatsappChat: 'व्हाट्सएप पर चैट करें',
        sendRequest: 'अनुरोध भेजें',
        successEnquiry: 'पूछताछ सफलतापूर्वक सबमिट की गई! हमारी टीम जल्द ही आपसे संपर्क करेगी।',
        failEnquiry: 'सबमिशन विफल रहा। कृपया अपना नेटवर्क जांचें और पुनः प्रयास करें।'
      },
      enquiryForm: {
        name: 'पूरा नाम',
        phone: 'फ़ोन नंबर',
        email: 'ईमेल पता',
        message: 'संदेश (वैकल्पिक)',
        productLabel: 'उत्पाद / विषय में रुचि',
        submit: 'अनुरोध भेजें',
        whatsapp: 'व्हाट्सएप पर चैट करें',
        generalEnquiry: 'सामान्य पूछताछ',
        namePlaceholder: 'अपना पूरा नाम दर्ज करें',
        phonePlaceholder: 'फ़ोन नंबर दर्ज करें',
        emailPlaceholder: 'ईमेल पता दर्ज करें',
        messagePlaceholder: 'अपनी आवश्यकताओं के बारे में विस्तार से बताएं...'
      },
      productPage: {
        title: 'ऑटोमेशन कैटलॉग',
        search: 'उत्पादों की खोज करें...',
        allCategories: 'सभी श्रेणियां',
        allBrands: 'सभी ब्रांड',
        noProducts: 'आपके फिल्टर से मेल खाने वाला कोई उत्पाद नहीं मिला।',
        viewDetails: 'विवरण देखें',
        specs: 'तकनीकी निर्देश',
        description: 'उत्पाद विवरण',
        brand: 'ब्रांड',
        sku: 'एसकेयू (SKU)'
      },
      hotspots: {
        doorLock: 'डिजिटल डोर लॉक',
        camera: 'सीसीटीवी कैमरा',
        touchPanel: 'टच कंट्रोल पैनल',
        smartLight: 'लाइटिंग कंट्रोल',
        curtain: 'पर्दा ऑटोमेशन',
        sensor: 'स्मार्ट सेंसर'
      }
    }
  },
  mr: {
    translation: {
      nav: {
        home: 'होम',
        products: 'उत्पाद',
        categories: 'श्रेणी',
        brands: 'ब्रँड',
        smartRoom: 'स्मार्ट रूम',
        about: 'आमच्याबद्दल',
        contact: 'संपर्क',
        adminLogin: 'अॅडमिन लॉगिन',
        dashboard: 'डॅशबोर्ड'
      },
      hero: {
        title: 'स्मार्ट जीवन. स्मार्ट सुरक्षा.',
        subtitle: 'पुढील पिढीच्या स्मार्ट उपकरणांसह घर स्वयंचलित (ऑटोमेशन) करण्याच्या भविष्याचा अनुभव घ्या.',
        cta: 'उत्पादने पहा',
        smartRoomCta: 'स्मार्ट रूम एक्सप्लोर करा'
      },
      sections: {
        categories: 'प्रमुख श्रेणी',
        smartRoom: 'इंटरएक्टिव्ह स्मार्ट रूम',
        smartRoomDesc: 'तुमच्या स्वप्नातील घराच्या ऑटोमेशन सेटअपबद्दल चौकशी करण्यासाठी चमकणाऱ्या हॉटस्पॉट्सवर क्लिक करा.',
        latestProducts: 'नवीनतम उत्पादने',
        aboutHomeTitle: 'आधुनिक जीवनाची नवी व्याख्या',
        aboutHomeDesc: 'स्मार्टनेस्ट तुमच्या लक्झरी जीवनशैलीला शोभेल अशा उच्च दर्जाची सुरक्षा आणि ऑटोमेशन उत्पादने प्रदान करते. एका स्पर्शाने प्रकाश नियंत्रणापासून ते सुरक्षा लॉकपर्यंत सर्व काही नियंत्रित करा.',
        enquiryTitle: 'या उत्पादनाबद्दल चौकशी करा',
        whatsappChat: 'व्हाट्सएपवर चॅट करा',
        sendRequest: 'चौकशी पाठवा',
        successEnquiry: 'चौकशी यशस्वीरित्या सबमिट केली! आमची टीम लवकरच तुमच्याशी संपर्क साधेल.',
        failEnquiry: 'सबमिशन अयशस्वी झाले. कृपया नेटवर्क तपासा आणि पुन्हा प्रयत्न करा.'
      },
      enquiryForm: {
        name: 'पूर्ण नाव',
        phone: 'फोन नंबर',
        email: 'ईमेल पत्ता',
        message: 'संदेश (पर्यायी)',
        productLabel: 'उत्पादनाबद्दल स्वारस्य',
        submit: 'चौकशी पाठवा',
        whatsapp: 'व्हाट्सएपवर संपर्क साधा',
        generalEnquiry: 'सामान्य चौकशी',
        namePlaceholder: 'तुमचे पूर्ण नाव प्रविष्ट करा',
        phonePlaceholder: 'फोन नंबर प्रविष्ट करा',
        emailPlaceholder: 'ईमेल पत्ता प्रविष्ट करा',
        messagePlaceholder: 'तुमच्या ऑटोमेशनच्या गरजांबद्दल सांगा...'
      },
      productPage: {
        title: 'ऑटोमेशन कॅटलॉग',
        search: 'उत्पादने शोधा...',
        allCategories: 'सर्व श्रेणी',
        allBrands: 'सर्व ब्रँड',
        noProducts: 'तुमच्या फिल्टरशी जुळणारे उत्पादन आढळले नाही.',
        viewDetails: 'तपशील पहा',
        specs: 'तपशीलवार वैशिष्ट्ये',
        description: 'वर्णन',
        brand: 'ब्रँड',
        sku: 'एसकेयू (SKU)'
      },
      hotspots: {
        doorLock: 'डिजिटल डोअर लॉक',
        camera: 'सीसीटीव्ही कॅमेरा',
        touchPanel: 'टच कंट्रोल पॅनेल',
        smartLight: 'लाइटिंग कंट्रोल',
        curtain: 'पडदा ऑटोमेशन',
        sensor: 'स्मार्ट सेन्सर'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
