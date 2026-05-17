export const propertyData = {
  buildingName: {
    en: "Rekha Bhavan",
    hi: "रेखा भवन"
  },
  owner: {
    name: {
      en: import.meta.env.VITE_OWNER_NAME_EN || "Property Owner",
      hi: import.meta.env.VITE_OWNER_NAME_HI || "भवन के मालिक"
    },
    phone: import.meta.env.VITE_OWNER_PHONE || "+91 XXXXX XXXXX",
    phoneDial: import.meta.env.VITE_OWNER_PHONE_DIAL || "+910000000000",
    whatsapp: "",
    email: "inquiry@rekhabhavan.com",
    address: {
      en: "WARD NO 17, Rekha Bhavan, NH43, Manendragarh, Chhattisgarh 497442",
      hi: "वार्ड नं. 17, रेखा भवन, एनएच43, मनेंद्रगढ़, छत्तीसगढ़ 497442"
    },
    googleMapsEmbed: "https://maps.google.com/maps?q=Rekha%20Bhavan,%20WARD%20NO%2017,%20Manendragarh,%20Chhattisgarh%20497442&z=15&output=embed"
  },
  flat2BHK: {
    rent: {
      en: "₹16,500 / month",
      hi: "₹16,500 / महीना"
    },
    deposit: {
      en: "2 Months Rent",
      hi: "2 महीने का किराया"
    },
    status: "available", // available, occupied
    image: "/images/flat_interior.png",
    additionalImages: [
      "/images/flat_interior.png",
      "/images/building_exterior.png"
    ]
  },
  singleRoom: {
    rent: {
      en: "₹6,000 / month",
      hi: "₹6,000 / महीना"
    },
    deposit: {
      en: "1 Month Rent",
      hi: "1 महीने का किराया"
    },
    status: "available", // available, occupied
    image: "/images/single_room.png",
    additionalImages: [
      "/images/single_room.png",
      "/images/building_exterior.png"
    ]
  },
  hallBooking: {
    rent: {
      en: "₹12,000 / event",
      hi: "₹12,000 / कार्यक्रम"
    },
    deposit: {
      en: "₹5,000 (Refundable)",
      hi: "₹5,000 (प्रतिदेय)"
    },
    capacity: "100 - 150 guests",
    status: "available",
    image: "/images/event_hall.png",
    additionalImages: [
      "/images/event_hall.png",
      "/images/building_exterior.png"
    ]
  },
  gallery: [
    {
      id: 1,
      url: "/images/building_exterior.png",
      category: "building",
      caption: {
        en: "Rekha Bhavan Premium Building Exterior & Parking",
        hi: "रेखा भवन मुख्य भवन बाहरी दृश्य और पार्किंग"
      }
    },
    {
      id: 2,
      url: "/images/flat_interior.png",
      category: "flats",
      caption: {
        en: "Modern Living Area & Balcony in 2 BHK flat",
        hi: "2 BHK फ्लैट में आधुनिक लिविंग एरिया और बालकनी"
      }
    },
    {
      id: 3,
      url: "/images/single_room.png",
      category: "rooms",
      caption: {
        en: "Cozy Study Corner & Bed in Furnished Single Room",
        hi: "सुसज्जित सिंगल रूम में आरामदायक स्टडी कॉर्नर और बेड"
      }
    },
    {
      id: 4,
      url: "/images/event_hall.png",
      category: "hall",
      caption: {
        en: "Spacious Function Hall Decorated for Small Party",
        hi: "छोटी पार्टी के लिए सजाया गया विशाल समारोह हॉल"
      }
    }
  ]
};
