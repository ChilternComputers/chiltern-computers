// Area data for all service locations
import { siteConfig } from '../config';

export interface AreaFAQ {
  question: string;
  answer: string;
}

export interface AreaData {
  slug: string;
  name: string;
  region: string;
  postcode: string;
  distance: string;
  landmarks: string[];
  nearby: string[];
  faqs: AreaFAQ[];
  /** Optional rich local content for top-priority area pages */
  localContent?: string;
}

const allAreas: AreaData[] = [
  {
    slug: 'harold-hill',
    name: 'Harold Hill',
    region: 'Romford, Essex',
    postcode: 'RM3',
    distance: '0 miles',
    landmarks: ['Harold Hill Library', 'Hilldene Shopping Centre', 'Dagnam Park'],
    nearby: ['Harold Wood', 'Collier Row', 'Romford', 'Noak Hill'],
    faqs: [
      {
        question: "Where is your computer repair workshop in Harold Hill?",
        answer:
          "I'm at 38 Hilldene Avenue, Harold Hill, RM3 8YP, a short walk from Hilldene Shopping Centre and Harold Hill Library. Drop-off and collection are by arrangement, so call, email or WhatsApp 07971 331814 first.",
      },
      {
        question: "Is Harold Hill where you are actually based?",
        answer:
          "Yes. Harold Hill is my home base, and I've been repairing computers for residents and businesses here since 2007. All the work is done at the Hilldene Avenue workshop.",
      },
    ],
    localContent: "As my home base, Harold Hill is where it all started. I'm at 38 Hilldene Avenue — just a short walk from Hilldene Shopping Centre and Harold Hill Library. I'm open 7 days a week, 9AM to 9PM, so you can drop off or collect in the evening after work. If you're on the Dagnam Park estate or near Gallows Corner, I'm under 5 minutes away by car. I know Harold Hill inside out — I've been repairing computers for residents and businesses here since 2007.",
  },
  {
    slug: 'romford',
    name: 'Romford',
    region: 'Essex',
    postcode: 'RM1',
    distance: '4 miles',
    landmarks: ['The Liberty Shopping Centre', 'Romford Market', 'Romford Station'],
    nearby: ['Harold Hill', 'Gidea Park', 'Collier Row', 'Hornchurch'],
    faqs: [
      {
        question: "Where is your nearest computer repair shop to Romford town centre?",
        answer:
          "My workshop is in Harold Hill, about 4 miles from Romford town centre. Whether you're near The Liberty, Romford Market or Romford Station, you bring the computer to 38 Hilldene Avenue, RM3 8YP. Call, email or WhatsApp first.",
      },
      {
        question: "Do you have a shop in Romford itself?",
        answer:
          "No, there's no counter in Romford town centre. The repairs are done at my Harold Hill workshop, about 4 miles away, and drop-off and collection both happen there.",
      },
    ],
    localContent: "Romford town centre is about 4 miles from my Harold Hill workshop — a drive down the A12 or a short bus ride on the 174. You can drop off on the way to the station or during a shopping trip to The Liberty. Whether you're near Romford station, Queen's Hospital, or Raphael Park, you can drop off 7 days a week, 9AM to 9PM — just call, email or WhatsApp first.",
  },
  {
    slug: 'harold-wood',
    name: 'Harold Wood',
    region: 'Romford',
    postcode: 'RM3',
    distance: '2 miles',
    landmarks: ['Harold Wood Station', 'Harold Wood Park', 'Gubbins Lane'],
    nearby: ['Harold Hill', 'Romford', 'Gidea Park', 'Brentwood'],
    faqs: [
      {
        question: "How far is your workshop from Harold Wood?",
        answer:
          "About 2 miles. Harold Wood shares the RM3 postcode area with Harold Hill, where my workshop is, so it's close whether you're by Harold Wood Station or Gubbins Lane.",
      },
      {
        question: "Where do I drop my computer off if I live in Harold Wood?",
        answer:
          "At 38 Hilldene Avenue, Harold Hill, RM3 8YP. Get in touch first by phone, email or WhatsApp on 07971 331814 so I know to expect you, then bring it over. Collection is from the same address.",
      },
    ],
    localContent: "Harold Wood is close by, about 2 miles from my workshop. If you're near Harold Wood station or Gubbins Lane, you can drop off 7 days a week, 9AM to 9PM — just call, email or WhatsApp first.",
  },
  {
    slug: 'hornchurch',
    name: 'Hornchurch',
    region: 'Havering',
    postcode: 'RM11/RM12',
    distance: '3.5 miles',
    landmarks: ['Hornchurch Country Park', 'Queens Theatre', 'High Street'],
    nearby: ['Upminster', 'Emerson Park', 'Elm Park', 'Romford'],
    faqs: [
      {
        question: "Do you cover Hornchurch for computer repairs?",
        answer:
          "I do. I take in repairs from Hornchurch and the RM11 and RM12 postcodes, whether you're near the High Street, the Queens Theatre or Hornchurch Country Park. My workshop is in Harold Hill, about 3.5 miles to the north.",
      },
      {
        question: "How do I get a computer to you from Hornchurch?",
        answer:
          "You bring it to 38 Hilldene Avenue, Harold Hill, RM3 8YP, about 3.5 miles from Hornchurch. I don't collect or deliver, so please call or WhatsApp 07971 331814, or email, before setting off.",
      },
    ],
    localContent: "Hornchurch is about 3.5 miles south of my workshop — a quick drive down Straight Road or the A124. I cover the areas around Hornchurch station, St Andrew's Church, Harrow Lodge Park, and the Queens Theatre. I offer IT support for Hornchurch businesses, and I build gaming PCs too.",
  },
  {
    slug: 'upminster',
    name: 'Upminster',
    region: 'Havering',
    postcode: 'RM14',
    distance: '4.5 miles',
    landmarks: ['Upminster Windmill', 'Upminster Bridge Station', 'Upminster Park'],
    nearby: ['Cranham', 'Hornchurch', 'Rainham', 'Harold Wood'],
    faqs: [
      {
        question: "How far is your shop from Upminster?",
        answer:
          "Roughly 4.5 miles. I'm in Harold Hill, so from Upminster Windmill, Upminster Park or anywhere else in RM14 it means a trip to 38 Hilldene Avenue, RM3 8YP.",
      },
      {
        question: "Do you take in repairs from Upminster?",
        answer:
          "Yes, from Upminster and the surrounding RM14 area, including neighbouring Cranham. Message or ring me on 07971 331814 first and we'll agree a time for you to drop it off.",
      },
    ],
  },
  {
    slug: 'dagenham',
    name: 'Dagenham',
    region: 'East London',
    postcode: 'RM8/RM9/RM10',
    distance: '7.5 miles',
    landmarks: ['Dagenham Heathway', 'Eastbrookend Country Park', 'Dagenham Dock'],
    nearby: ['Barking', 'Chadwell Heath', 'Rainham', 'Romford'],
    faqs: [
      {
        question: "Do you offer computer repair in Dagenham?",
        answer:
          "Yes, for all three Dagenham postcodes: RM8, RM9 and RM10. The work is done at my Harold Hill workshop, about 7.5 miles from Dagenham, so you would need to bring the computer over to me.",
      },
      {
        question: "Where do Dagenham customers drop off?",
        answer:
          "At 38 Hilldene Avenue, Harold Hill, RM3 8YP, which is about 7.5 miles from Dagenham. Call, email or WhatsApp before you travel so the trip isn't wasted.",
      },
    ],
    localContent: "Dagenham is about 7.5 miles from my workshop by road. I cover all Dagenham postcodes: RM8, RM9 and RM10. You can drop off at my Harold Hill workshop 7 days a week, 9AM to 9PM — just call, email or WhatsApp first. I offer IT support for Dagenham businesses, and I build gaming PCs too.",
  },
  {
    slug: 'rainham',
    name: 'Rainham',
    region: 'Havering',
    postcode: 'RM13',
    distance: '7.5 miles',
    landmarks: ['Rainham Station', 'Rainham Marshes', 'Ferry Lane'],
    nearby: ['Dagenham', 'South Hornchurch', 'Wennington', 'Upminster'],
    faqs: [
      {
        question: "How do I get my computer to you from Rainham?",
        answer:
          "Bring it to my workshop at 38 Hilldene Avenue, Harold Hill, RM3 8YP, which is about 7.5 miles from Rainham. Call or WhatsApp 07971 331814, or email, before you set out.",
      },
      {
        question: "Do you cover Rainham and the RM13 postcode?",
        answer:
          "Yes. I take repairs from across RM13, whether you're by Rainham Station, Ferry Lane or out towards Rainham Marshes, and from neighbouring Wennington and South Hornchurch too.",
      },
    ],
    localContent: "Rainham is about 7.5 miles from my Harold Hill workshop, and I cover all RM13 postcodes. Whether you're near Rainham Station, Rainham Marshes, or Ferry Lane, you can drop your computer off at 38 Hilldene Avenue, 7 days a week, 9AM to 9PM — just call or WhatsApp 07971 331814, or email, first.",
  },
  {
    slug: 'brentwood',
    name: 'Brentwood',
    region: 'Essex',
    postcode: 'CM13/CM14/CM15',
    distance: '4.5 miles',
    landmarks: ['Brentwood High Street', 'Brentwood Station', 'Shenfield'],
    nearby: ['Harold Wood', 'Romford', 'Pilgrims Hatch', 'Warley'],
    faqs: [
      {
        question: "How far are you from Brentwood?",
        answer:
          "About 4.5 miles from Brentwood town centre. My workshop is in Harold Hill, on the Romford side, at 38 Hilldene Avenue, RM3 8YP.",
      },
      {
        question: "Do you take repairs from Brentwood's CM postcodes?",
        answer:
          "Yes: CM13, CM14 and CM15. If you're near Brentwood High Street, Brentwood Station or Shenfield, contact me first on 07971 331814 and then drop the computer off at the workshop.",
      },
    ],
  },
  {
    slug: 'gidea-park',
    name: 'Gidea Park',
    region: 'Romford',
    postcode: 'RM2',
    distance: '2 miles',
    landmarks: ['Gidea Park Station', 'Raphael Park', 'Main Road'],
    nearby: ['Romford', 'Harold Wood', 'Hornchurch', 'Emerson Park'],
    faqs: [
      {
        question: "Where is your nearest computer workshop to Gidea Park?",
        answer:
          "In Harold Hill, about 2 miles from Gidea Park. From Gidea Park Station, Main Road or the Raphael Park side, you bring it to 38 Hilldene Avenue, RM3 8YP.",
      },
      {
        question: "Can I drop a laptop off from Gidea Park without arranging it first?",
        answer:
          "Please get in touch first. I'm a one-man workshop, so a call, email or WhatsApp to 07971 331814 before you leave RM2 means I'll be ready for you.",
      },
    ],
  },
  {
    slug: 'collier-row',
    name: 'Collier Row',
    region: 'Romford',
    postcode: 'RM5',
    distance: '3 miles',
    landmarks: ['Collier Row Recreation Ground', 'Collier Row Road', 'Chase Cross'],
    nearby: ['Harold Hill', 'Romford', 'Chadwell Heath', 'Hainault'],
    faqs: [
      {
        question: "How close are you to Collier Row?",
        answer:
          "About 3 miles. My workshop is in Harold Hill, which neighbours Collier Row, so it's not far from Collier Row Road or Chase Cross.",
      },
      {
        question: "Where do I take my computer from Collier Row?",
        answer:
          "To 38 Hilldene Avenue, Harold Hill, RM3 8YP. I don't have a shop in RM5 itself. Ring, email or WhatsApp me before you come, and collect from the same place once it's fixed.",
      },
    ],
  },
  {
    slug: 'chadwell-heath',
    name: 'Chadwell Heath',
    region: 'Barking & Dagenham',
    postcode: 'RM6',
    distance: '6 miles',
    landmarks: ['Chadwell Heath Station', 'Chadwell Heath Lane', 'High Road'],
    nearby: ['Dagenham', 'Collier Row', 'Romford', 'Goodmayes'],
    faqs: [
      {
        question: "Do you cover Chadwell Heath?",
        answer:
          "Yes, Chadwell Heath and the RM6 postcode. I'm about 6 miles away in Harold Hill, and that's where the repair is done.",
      },
      {
        question: "How do I book a repair from Chadwell Heath?",
        answer:
          "Call or WhatsApp 07971 331814, or email, and tell me what's wrong. Then bring the computer from Chadwell Heath to my workshop at 38 Hilldene Avenue, RM3 8YP.",
      },
    ],
  },
  {
    slug: 'elm-park',
    name: 'Elm Park',
    region: 'Havering',
    postcode: 'RM12',
    distance: '5 miles',
    landmarks: ['Elm Park Station', 'Elm Park Library', 'Coronation Drive'],
    nearby: ['Hornchurch', 'Rainham', 'Dagenham', 'Romford'],
    faqs: [
      {
        question: "Do you offer computer repair in Elm Park?",
        answer:
          "Yes. Elm Park is in RM12 and about 5 miles from my Harold Hill workshop, so it's a drop-off job: contact me first, then bring the computer to 38 Hilldene Avenue, RM3 8YP.",
      },
      {
        question: "Do you offer home visits to Elm Park?",
        answer:
          "Repairs are done at my Harold Hill workshop, not at your home in Elm Park. On-site visits are limited to site surveys and WiFi or network problems.",
      },
    ],
  },
  {
    slug: 'emerson-park',
    name: 'Emerson Park',
    region: 'Havering',
    postcode: 'RM11',
    distance: '2.5 miles',
    landmarks: ['Emerson Park Station', 'Nelmes Way', 'Butts Green Road'],
    nearby: ['Hornchurch', 'Gidea Park', 'Ardleigh Green', 'Upminster'],
    faqs: [
      {
        question: 'Do you offer computer repair in Emerson Park?',
        answer:
          'Yes! I provide full computer and laptop repair services to Emerson Park and the RM11 area. Drop off at my Harold Hill workshop, 7 days a week, 9AM to 9PM — call or WhatsApp 07971 331814, or email, first.',
      },
      {
        question: 'How far are you from Emerson Park?',
        answer:
          "I'm based in Harold Hill, just 2.5 miles from Emerson Park. You can drop off at my workshop at 38 Hilldene Avenue, 7 days a week, 9AM to 9PM.",
      },
      {
        question: 'Do you repair Apple Macs in Emerson Park?',
        answer:
          'Yes, I repair all brands including MacBooks, iMacs, Dell, HP, Lenovo, and Asus. Both hardware and software repairs for Windows and macOS.',
      },
      {
        question: 'What are your prices for Emerson Park customers?',
        answer:
          'Same competitive prices for all customers. Software repairs from £30, virus removal from £40, screen replacements from £90. £20 diagnostic — waived if you proceed with repair. No fix, no fee: if I can\'t fix it, you only pay the £20 diagnostic.',
      },
    ],
  },
  {
    slug: 'cranham',
    name: 'Cranham',
    region: 'Havering',
    postcode: 'RM14',
    distance: '4 miles',
    landmarks: ['Cranham Hall', 'Front Lane', 'All Saints Church Cranham'],
    nearby: ['Upminster', 'Hornchurch', 'Harold Wood', 'Emerson Park'],
    faqs: [
      {
        question: 'Do you cover Cranham for computer repairs?',
        answer:
          'Yes! I cover Cranham and surrounding RM14 areas. Customers from Front Lane and the surrounding residential streets can drop off at my Harold Hill workshop, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How do I get my computer to you from Cranham?',
        answer:
          "Bring it to my workshop at 38 Hilldene Avenue, Harold Hill, RM3 8YP — about 4 miles from Cranham. I'm open 7 days a week, 9AM to 9PM. Call or WhatsApp 07971 331814, or email, first.",
      },
      {
        question: 'Do you fix slow computers in Cranham?',
        answer:
          "Yes! I'll identify the cause — whether it's malware, a failing hard drive, or simply needing an SSD upgrade — and get it running fast again.",
      },
      {
        question: 'Can you set up a new computer for me in Cranham?',
        answer:
          'Yes, I offer full setup services for new PCs and laptops. I can transfer your data from your old computer, install your software, and configure everything ready to use.',
      },
    ],
  },
  {
    slug: 'noak-hill',
    name: 'Noak Hill',
    region: 'Romford',
    postcode: 'RM3',
    distance: '1.5 miles',
    landmarks: ['Noak Hill Road', 'Dagnam Park', 'Harold Court Road'],
    nearby: ['Harold Hill', 'Harold Wood', 'Havering-atte-Bower', 'Collier Row'],
    faqs: [
      {
        question: 'Do you offer computer repair in Noak Hill?',
        answer:
          "Yes! Noak Hill is one of my closest areas at just 1.5 miles away. I'm practically on your doorstep — drop off at 38 Hilldene Avenue, 7 days a week, 9AM to 9PM.",
      },
      {
        question: 'Where do I drop off my computer from Noak Hill?',
        answer:
          'At my workshop, 38 Hilldene Avenue, Harold Hill, RM3 8YP — just 1.5 miles from Noak Hill. Open 7 days a week, 9AM to 9PM. Call or WhatsApp 07971 331814, or email, first.',
      },
      {
        question: 'Do you repair gaming PCs in Noak Hill?',
        answer:
          'Yes! I specialise in gaming PC repairs and upgrades including graphics card replacements, RAM upgrades, and custom builds to your specifications.',
      },
      {
        question: 'Can you help with data recovery?',
        answer:
          'Yes, I provide data recovery from failed hard drives, SSDs, USB drives, and memory cards. A £20 diagnostic determines recoverability, and it comes off the bill if the recovery goes ahead.',
      },
    ],
  },
  {
    slug: 'chase-cross',
    name: 'Chase Cross',
    region: 'Romford',
    postcode: 'RM5',
    distance: '1 mile',
    landmarks: ['Chase Cross Road', 'Rise Park', 'Havering College'],
    nearby: ['Harold Hill', 'Collier Row', 'Romford', 'Gidea Park'],
    faqs: [
      {
        question: 'How close are you to Chase Cross?',
        answer:
          "I'm just 1 mile from Chase Cross — one of the closest areas I serve. Drop off at 38 Hilldene Avenue, 7 days a week, 9AM to 9PM — call, email or WhatsApp first.",
      },
      {
        question: 'How long do repairs take for Chase Cross?',
        answer:
          "Most repairs are ready the next working day or within 2-3 days. If a part has to be ordered from abroad it can take a few weeks. I'm open 7 days a week, 9AM to 9PM.",
      },
      {
        question: 'What laptop brands do you repair?',
        answer:
          'I repair all brands including Dell, HP, Lenovo, Asus, Acer, Apple MacBooks, Samsung, Toshiba, and all other makes. Both Windows and Mac.',
      },
      {
        question: 'Do you sell refurbished computers?',
        answer:
          'Yes! I supply refurbished PCs and laptops from £250, ordered in to suit you and supplied with Windows 11 where the hardware supports it.',
      },
    ],
  },
  {
    slug: 'south-hornchurch',
    name: 'South Hornchurch',
    region: 'Havering',
    postcode: 'RM13',
    distance: '5 miles',
    landmarks: ['Hornchurch Country Park', 'Sycamore Way', 'Marsh Way'],
    nearby: ['Rainham', 'Elm Park', 'Hornchurch', 'Dagenham'],
    faqs: [
      {
        question: 'Do you cover South Hornchurch?',
        answer:
          'Yes! I provide full computer repair services to South Hornchurch and all RM13 postcodes. Drop off at my Harold Hill workshop, about 5 miles away, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How do I get my computer to you from South Hornchurch?',
        answer:
          "Bring it to my Harold Hill workshop at 38 Hilldene Avenue, RM3 8YP, about 5 miles from South Hornchurch. Open 7 days a week, 9AM to 9PM — just call or WhatsApp 07971 331814, or email, first.",
      },
      {
        question: 'What services do you offer for South Hornchurch customers?',
        answer:
          'Full PC and laptop repairs, virus removal, data recovery, screen and keyboard replacements, SSD upgrades, and more. I also sell new and refurbished computers.',
      },
      {
        question: 'Do you offer a warranty on South Hornchurch repairs?',
        answer:
          'Parts I fit are covered by the manufacturer\'s warranty. I also operate on a no fix, no fee basis — if I can\'t fix it, you don\'t pay for the repair, only the £20 diagnostic.',
      },
    ],
  },
  {
    slug: 'ardleigh-green',
    name: 'Ardleigh Green',
    region: 'Havering',
    postcode: 'RM11',
    distance: '2.5 miles',
    landmarks: ['Ardleigh Green Road', 'Squirrels Heath Lane', 'Emerson Park Station'],
    nearby: ['Hornchurch', 'Emerson Park', 'Gidea Park', 'Harold Wood'],
    faqs: [
      {
        question: 'Do you offer computer repair in Ardleigh Green?',
        answer:
          'Yes! I cover Ardleigh Green and the wider RM11 area. Customers from Ardleigh Green Road, Squirrels Heath Lane, and all surrounding streets can drop off at my Harold Hill workshop, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How far are you from Ardleigh Green?',
        answer:
          "I'm based in Harold Hill, about 2.5 miles from Ardleigh Green. You can drop off at my workshop at 38 Hilldene Avenue, 7 days a week, 9AM to 9PM — call or WhatsApp 07971 331814, or email, first.",
      },
      {
        question: 'Can you fix a laptop that won\'t turn on?',
        answer:
          "Yes! I diagnose and repair laptops that won't power on. Common causes include faulty chargers, dead batteries, motherboard issues, and power jack problems. £20 diagnostic check included — waived if you proceed with repair.",
      },
      {
        question: 'Do you provide IT support for small businesses?',
        answer:
          'Yes, I offer IT support for Ardleigh Green businesses including PC repairs, network setup, maintenance, and emergency repairs at my workshop.',
      },
    ],
  },
  {
    slug: 'hainault',
    name: 'Hainault',
    region: 'Redbridge',
    postcode: 'IG7',
    distance: '6 miles',
    landmarks: ['Hainault Forest Country Park', 'Hainault Station', 'New North Road'],
    nearby: ['Collier Row', 'Chadwell Heath', 'Romford', 'Ilford'],
    faqs: [
      {
        question: "How far are you from Hainault?",
        answer:
          "Around 6 miles. Hainault is in IG7 and my workshop is in Harold Hill, RM3, at 38 Hilldene Avenue.",
      },
      {
        question: "Do you accept repairs from Hainault even though it's in Redbridge?",
        answer:
          "Yes. Hainault is in Redbridge, not Havering, but I'm happy to take repairs from IG7. Let me know by phone, email or WhatsApp before you travel over from Hainault Station or New North Road.",
      },
    ],
  },
  {
    slug: 'barking',
    name: 'Barking',
    region: 'Barking & Dagenham',
    postcode: 'IG11',
    distance: '6 miles',
    landmarks: ['Barking Station', 'Vicarage Field Shopping Centre', 'Barking Park'],
    nearby: ['Dagenham', 'Ilford', 'Chadwell Heath', 'Goodmayes'],
    faqs: [
      {
        question: 'Do you offer computer repair in Barking?',
        answer:
          'Yes! I cover Barking and all IG11 postcodes. Drop off at my Harold Hill workshop, about 6 miles from Barking, 7 days a week, 9AM to 9PM — call or WhatsApp 07971 331814, or email, first.',
      },
      {
        question: 'How much does a repair cost for Barking customers?',
        answer:
          'Software repairs start from just £30, virus removal from £40, and screen replacements from £90. I offer a £20 diagnostic check — waived if you proceed with the repair. No fix, no fee: if I can\'t fix it, you don\'t pay for the repair, only the £20 diagnostic.',
      },
      {
        question: 'Do you repair both PCs and laptops in Barking?',
        answer:
          'Yes, I repair all types of computers — desktops, laptops, all-in-ones, and gaming PCs. All brands including Dell, HP, Lenovo, Asus, Acer, and Apple.',
      },
      {
        question: 'How long do repairs take for Barking customers?',
        answer:
          "Most repairs are ready the next working day or within 2-3 days. If a part has to be ordered from abroad it can take a few weeks. I'm open 7 days a week for your convenience.",
      },
    ],
  },
  {
    slug: 'ilford',
    name: 'Ilford',
    region: 'Redbridge',
    postcode: 'IG1',
    distance: '5 miles',
    landmarks: ['The Exchange Ilford', 'Ilford Station', 'Valentines Park'],
    nearby: ['Barking', 'Goodmayes', 'Chadwell Heath', 'Hainault'],
    faqs: [
      {
        question: 'Do you cover Ilford for computer repairs?',
        answer:
          'Yes! I provide computer repair services to Ilford and all IG1 postcodes. Drop off at my Harold Hill workshop, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How do I get my computer to you from Ilford?',
        answer:
          "Bring it to 38 Hilldene Avenue, Harold Hill, RM3 8YP — about 5 miles from Ilford. I'm open 7 days a week, 9AM to 9PM. Call or WhatsApp 07971 331814, or email, first.",
      },
      {
        question: 'Do you offer data recovery in Ilford?',
        answer:
          'Yes, I provide professional data recovery from failed hard drives, SSDs, USB drives, and memory cards. The £20 diagnostic comes off the bill if the recovery goes ahead.',
      },
      {
        question: 'Do you support businesses in Ilford?',
        answer:
          'Yes, I provide IT support for Ilford businesses including emergency repairs, maintenance, network setup, and hardware procurement. No contracts.',
      },
    ],
  },
  {
    slug: 'havering-atte-bower',
    name: 'Havering-atte-Bower',
    region: 'Havering',
    postcode: 'RM4',
    distance: '2 miles',
    landmarks: ['Havering Village Green', 'Bower House', 'Orange Tree Hill'],
    nearby: ['Harold Hill', 'Noak Hill', 'Collier Row', 'Stapleford Abbotts'],
    faqs: [
      {
        question: "Where do I bring my computer from Havering-atte-Bower?",
        answer:
          "To my workshop at 38 Hilldene Avenue, Harold Hill, RM3 8YP, about 2 miles from the village. Call or WhatsApp 07971 331814, or email, first.",
      },
      {
        question: "Do you cover Havering-atte-Bower?",
        answer:
          "Yes. The village is in RM4, around 2 miles from Harold Hill, and it sits next to Noak Hill and Stapleford Abbotts, which I cover too.",
      },
    ],
  },
  {
    slug: 'goodmayes',
    name: 'Goodmayes',
    region: 'Redbridge',
    postcode: 'IG3',
    distance: '5 miles',
    landmarks: ['Goodmayes Station', 'Goodmayes Park', 'Barley Lane'],
    nearby: ['Chadwell Heath', 'Ilford', 'Dagenham', 'Barking'],
    faqs: [
      {
        question: 'Do you offer computer repair in Goodmayes?',
        answer:
          'Yes! I cover Goodmayes and all IG3 postcodes. Drop off at my Harold Hill workshop, about 5 miles away, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How do I book a repair from Goodmayes?',
        answer:
          "Simply call me on 07971 331814 or visit my contact page. Then drop your computer off at 38 Hilldene Avenue, Harold Hill. I'm open 7 days a week, 9AM to 9PM.",
      },
      {
        question: 'What types of computer problems do you fix?',
        answer:
          'I fix everything from virus infections, slow performance, and blue screens to cracked screens, keyboard failures, and data loss. If it has a power button, I can probably fix it!',
      },
      {
        question: 'Do you offer a no fix, no fee guarantee in Goodmayes?',
        answer:
          "I charge just £20 for a full diagnostic, usually completed within an hour. If you go ahead with the repair, the £20 is waived. If I can't fix it, you don't pay for the repair — only the £20 diagnostic. If it's obviously beyond repair when you bring it in, there's no charge at all.",
      },
    ],
  },
  {
    slug: 'pilgrims-hatch',
    name: 'Pilgrims Hatch',
    region: 'Brentwood, Essex',
    postcode: 'CM15',
    distance: '6 miles',
    landmarks: ['Pilgrims Hatch Village', 'Ongar Road', "St Mary's Church"],
    nearby: ['Brentwood', 'Harold Wood', 'Warley', 'Romford'],
    faqs: [
      {
        question: 'Do you cover Pilgrims Hatch for computer repairs?',
        answer:
          'Yes! I provide computer repair services to Pilgrims Hatch and surrounding CM15 areas. Drop off at my Harold Hill workshop, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How far are you from Pilgrims Hatch?',
        answer:
          "I'm about 6 miles from Pilgrims Hatch in Harold Hill. Bring your computer to 38 Hilldene Avenue, 7 days a week, 9AM to 9PM — call or WhatsApp 07971 331814, or email, first.",
      },
      {
        question: 'Do you repair all computer brands?',
        answer:
          'Yes, I repair Dell, HP, Lenovo, Asus, Acer, Apple MacBooks, Samsung, and all other brands. Both Windows PCs and Apple Macs.',
      },
      {
        question: 'What are your opening hours for Pilgrims Hatch customers?',
        answer:
          "I'm open 7 days a week, 9AM to 9PM, including weekends and bank holidays. Call anytime to arrange a repair.",
      },
    ],
  },
  {
    slug: 'warley',
    name: 'Warley',
    region: 'Brentwood, Essex',
    postcode: 'CM14',
    distance: '5.5 miles',
    landmarks: ['Warley Hill', 'Essex Regiment Way', 'Brentwood Railway Station'],
    nearby: ['Brentwood', 'Pilgrims Hatch', 'Harold Wood', 'Upminster'],
    faqs: [
      {
        question: 'Do you offer computer repair in Warley?',
        answer:
          'Yes! I cover Warley and surrounding CM14 postcodes. Customers from Warley Hill, Great Warley, and Little Warley can drop off at my Harold Hill workshop, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How do I get my computer to you from Warley?',
        answer:
          "Drop it off at my workshop at 38 Hilldene Avenue, Harold Hill, RM3 8YP — about 5.5 miles from Warley. I'm open 7 days a week, 9AM to 9PM. Call or WhatsApp 07971 331814, or email, first.",
      },
      {
        question: 'Do you offer SSD upgrades?',
        answer:
          "Yes! An SSD upgrade is one of the best ways to speed up an older computer. I'll clone your existing drive so you don't lose any data. Fitting is £75 plus the cost of the SSD.",
      },
      {
        question: 'Do you offer a warranty on Warley repairs?',
        answer:
          'Parts are covered by the manufacturer\'s warranty. I also operate on a no fix, no fee basis — if I can\'t fix it, you only pay the £20 diagnostic, not the repair.',
      },
    ],
  },
  {
    slug: 'wennington',
    name: 'Wennington',
    region: 'Havering',
    postcode: 'RM13',
    distance: '6 miles',
    landmarks: ['Wennington Road', 'Wennington Marshes', 'Church Lane'],
    nearby: ['Rainham', 'South Hornchurch', 'Upminster', 'Dagenham'],
    faqs: [
      {
        question: 'Do you cover Wennington?',
        answer:
          'Yes! I provide computer repair services to Wennington and surrounding RM13 areas. Drop off at my Harold Hill workshop, about 6 miles away, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How do I get my computer to you from Wennington?',
        answer:
          "Bring it to my Harold Hill workshop at 38 Hilldene Avenue, RM3 8YP — about 6 miles from Wennington. I'm open 7 days a week, 9AM to 9PM. Call or WhatsApp 07971 331814, or email, first.",
      },
      {
        question: 'What services do you offer in Wennington?',
        answer:
          'Full PC and laptop repairs, virus removal, data recovery, screen replacements, SSD upgrades, keyboard repairs, and more. I also sell new and refurbished computers.',
      },
      {
        question: 'Are you open at weekends for Wennington customers?',
        answer:
          "Yes! I'm open 7 days a week, 9AM to 9PM, including weekends and bank holidays. Call anytime to book a repair.",
      },
    ],
  },
  {
    slug: 'stapleford-abbotts',
    name: 'Stapleford Abbotts',
    region: 'Essex',
    postcode: 'RM4',
    distance: '3.5 miles',
    landmarks: ['Stapleford Road', 'Tysea Hill', 'The Rabbits pub'],
    nearby: ['Havering-atte-Bower', 'Noak Hill', 'Harold Hill', 'Brentwood'],
    faqs: [
      {
        question: 'Do you cover Stapleford Abbotts?',
        answer:
          "Yes! I'm just 3.5 miles from Stapleford Abbotts in Harold Hill. Drop off at my workshop 7 days a week, 9AM to 9PM — call, email or WhatsApp first.",
      },
      {
        question: 'What does a diagnostic cost for Stapleford Abbotts customers?',
        answer:
          'I charge £20 for a full diagnostic — waived if you go ahead with the repair. If I can\'t fix it, you don\'t pay for the repair, only the £20 diagnostic. Drop off at my Harold Hill workshop, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'Can you fix my laptop screen for Stapleford Abbotts customers?',
        answer:
          'Yes! I repair cracked, broken, and flickering laptop screens. I order the right screen in for your model. A screen that has to come from abroad can take a few weeks.',
      },
      {
        question: 'Do you help with printer and Wi-Fi setup?',
        answer:
          'Yes, I can help with printer setup, Wi-Fi connectivity issues, network configuration, and general IT support for your home or business.',
      },
    ],
  },
  {
    slug: 'becontree',
    name: 'Becontree',
    region: 'Barking & Dagenham',
    postcode: 'RM8/RM9',
    distance: '5.5 miles',
    landmarks: ['Becontree Station', 'Valence Park', 'Parsloes Park'],
    nearby: ['Dagenham', 'Barking', 'Chadwell Heath', 'Rush Green'],
    faqs: [
      {
        question: 'Do you offer computer repair in Becontree?',
        answer:
          'Yes! I cover Becontree and surrounding RM8/RM9 postcodes. Drop off at my Harold Hill workshop, about 5.5 miles from Becontree, 7 days a week, 9AM to 9PM — call, email or WhatsApp first.',
      },
      {
        question: 'How much does a repair cost for Becontree customers?',
        answer:
          'Software repairs from £30, virus removal from £40, screen replacements from £90. £20 diagnostic check — waived if you go ahead with repair. No fix, no fee: if I can\'t fix it, you only pay the £20 diagnostic.',
      },
      {
        question: 'How long do repairs take for Becontree customers?',
        answer:
          "Most repairs are ready the next working day or within 2-3 days. If a part has to be ordered from abroad it can take a few weeks. I'm open 7 days a week.",
      },
      {
        question: 'Do you repair gaming PCs for Becontree customers?',
        answer:
          'Yes! I specialise in gaming PC repairs and upgrades including graphics card replacements, RAM upgrades, cooling solutions, and custom builds.',
      },
    ],
  },
  {
    slug: 'rush-green',
    name: 'Rush Green',
    region: 'Havering',
    postcode: 'RM7',
    distance: '3.5 miles',
    landmarks: ['Rush Green Road', "Queen's Hospital", 'Rush Green Gardens'],
    nearby: ['Romford', 'Dagenham', 'Hornchurch', 'Elm Park'],
    faqs: [
      {
        question: 'Do you cover Rush Green for computer repairs?',
        answer:
          "Yes! I provide computer repair services to Rush Green and all RM7 postcodes. I'm just 3.5 miles away in Harold Hill.",
      },
      {
        question: 'How do I get my computer to you from Rush Green?',
        answer:
          "Bring it to 38 Hilldene Avenue, Harold Hill, RM3 8YP — 3.5 miles from Rush Green. Call or WhatsApp 07971 331814, or email, first. I'm open 7 days, 9AM to 9PM.",
      },
      {
        question: 'Do you fix slow computers for Rush Green customers?',
        answer:
          "Yes! I'll diagnose why your computer is running slow — whether it's malware, a failing drive, or simply needing a cleanup and SSD upgrade. £20 diagnostic check included — waived if you proceed with repair.",
      },
      {
        question: 'Do you repair Macs and Apple laptops?',
        answer:
          'Yes, I repair all brands including Apple MacBooks, iMacs, Dell, HP, Lenovo, Asus, and custom-built PCs. Both macOS and Windows systems.',
      },
    ],
  },
  {
    slug: 'seven-kings',
    name: 'Seven Kings',
    region: 'Redbridge',
    postcode: 'IG3',
    distance: '5.5 miles',
    landmarks: ['Seven Kings Station', 'Seven Kings Park', 'High Road'],
    nearby: ['Ilford', 'Goodmayes', 'Chadwell Heath', 'Barking'],
    faqs: [
      {
        question: 'Do you offer computer repair in Seven Kings?',
        answer:
          'Yes! I cover Seven Kings and the wider IG3 area. Drop off at my Harold Hill workshop, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How do I book a repair from Seven Kings?',
        answer:
          "Call me on 07971 331814 or use my contact form. Then bring your computer to 38 Hilldene Avenue, Harold Hill, about 5.5 miles from Seven Kings. I'm open 7 days, 9AM to 9PM.",
      },
      {
        question: 'What computer problems do you fix?',
        answer:
          'Everything from viruses and slow performance to cracked screens, dead batteries, and data loss. Desktops, laptops, and all-in-ones. All brands repaired.',
      },
      {
        question: 'Do you offer business IT support in Seven Kings?',
        answer:
          'Yes, I provide IT support for Seven Kings businesses including emergency repairs, maintenance, network setup, and hardware procurement. No contracts.',
      },
    ],
  },
  {
    slug: 'marks-gate',
    name: 'Marks Gate',
    region: 'Barking & Dagenham',
    postcode: 'RM5',
    distance: '3 miles',
    landmarks: ['Marks Gate Community Centre', 'Rose Lane', 'Warren Drive'],
    nearby: ['Chadwell Heath', 'Collier Row', 'Harold Hill', 'Hainault'],
    faqs: [
      {
        question: 'Do you cover Marks Gate?',
        answer:
          "Yes! I'm just 3 miles from Marks Gate in Harold Hill. One of my closer service areas.",
      },
      {
        question: 'Where do I drop off my computer from Marks Gate?',
        answer:
          'At my workshop, 38 Hilldene Avenue, Harold Hill, RM3 8YP — 3 miles from Marks Gate. Open 7 days a week, 9AM to 9PM. Call or WhatsApp 07971 331814, or email, first.',
      },
      {
        question: 'What are your prices for Marks Gate customers?',
        answer:
          'Clear prices, quoted before any work starts, with a £20 diagnostic check — waived if you proceed with repair. Software repairs from £30, virus removal from £40, screen replacements from £90. No fix, no fee: if I can\'t fix it, you only pay the £20 diagnostic.',
      },
      {
        question: 'Do you sell refurbished laptops to Marks Gate customers?',
        answer:
          'Yes! I supply refurbished PCs and laptops from £250, ordered in to suit you and supplied with Windows 11 where the hardware supports it.',
      },
    ],
  },
  {
    slug: 'harold-park',
    name: 'Harold Park',
    region: 'Havering',
    postcode: 'RM3',
    distance: '1.5 miles',
    landmarks: ['Harold Park Road', 'Harold Court Road', 'Dagnam Park Drive'],
    nearby: ['Harold Hill', 'Harold Wood', 'Noak Hill', 'Romford'],
    faqs: [
      {
        question: 'Do you cover Harold Park for computer repairs?',
        answer:
          "Yes! Harold Park is one of my closest areas at just 1.5 miles away. I'm practically neighbours.",
      },
      {
        question: 'How do I get my computer to you from Harold Park?',
        answer:
          'Drop it off at 38 Hilldene Avenue, Harold Hill, RM3 8YP — just 1.5 miles from Harold Park. I\'m open 7 days a week, 9AM to 9PM. Call or WhatsApp 07971 331814, or email, first.',
      },
      {
        question: 'What computer repairs do you offer?',
        answer:
          'Full PC and laptop repairs including virus removal, data recovery, screen replacements, keyboard repairs, SSD upgrades, and more. All brands repaired.',
      },
      {
        question: 'How long do repairs take?',
        answer:
          "Most repairs are ready the next working day or within 2-3 days. If a part has to be ordered from abroad it can take a few weeks. I'm open 7 days a week, 9AM to 9PM.",
      },
    ],
  },
  {
    slug: 'heath-park',
    name: 'Heath Park',
    region: 'Havering',
    postcode: 'RM2',
    distance: '2.5 miles',
    landmarks: ['Heath Park Road', 'Heath Drive', 'Gidea Park Station'],
    nearby: ['Gidea Park', 'Ardleigh Green', 'Romford', 'Emerson Park'],
    faqs: [
      {
        question: 'Do you offer computer repair in Heath Park?',
        answer:
          'Yes! I cover Heath Park and the wider RM2 area. Customers from Heath Park Road, Heath Drive, and all surrounding streets can drop off at my Harold Hill workshop, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How far are you from Heath Park?',
        answer:
          "I'm about 2.5 miles from Heath Park in Harold Hill. You can drop off at my workshop at 38 Hilldene Avenue, 7 days a week, 9AM to 9PM — call or WhatsApp 07971 331814, or email, first.",
      },
      {
        question: 'Can you speed up my old computer?',
        answer:
          "Yes! I specialise in breathing new life into older PCs. An SSD upgrade and RAM increase can transform performance. I'll advise on the most cost-effective upgrades.",
      },
      {
        question: 'Do you repair laptops with water damage?',
        answer:
          'Yes, I can assess and repair liquid-damaged laptops. The sooner you bring it in, the better the chances of recovery. £20 diagnostic check included — waived if you proceed with repair.',
      },
    ],
  },
  {
    slug: 'hacton',
    name: 'Hacton',
    region: 'Havering',
    postcode: 'RM12',
    distance: '4 miles',
    landmarks: ['Hacton Lane', 'Hacton Parkway', 'Hornchurch Stadium'],
    nearby: ['Hornchurch', 'Elm Park', 'Upminster', 'Emerson Park'],
    faqs: [
      {
        question: 'Do you cover Hacton for computer repairs?',
        answer:
          'Yes! I provide computer repair services to Hacton and the wider RM12 area. Drop off at my Harold Hill workshop, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How do I get my computer to you from Hacton?',
        answer:
          "Bring it to my workshop at 38 Hilldene Avenue, Harold Hill, RM3 8YP — about 4 miles from Hacton. Call or WhatsApp 07971 331814, or email, first. I'm open 7 days a week, 9AM to 9PM.",
      },
      {
        question: 'Do you fix desktop PCs as well as laptops?',
        answer:
          'Yes, I repair all types of computers — desktops, laptops, all-in-ones, gaming PCs, and custom builds. All brands including Dell, HP, Lenovo, Asus, and Apple.',
      },
      {
        question: 'What if you can\'t fix my computer?',
        answer:
          "I operate on a no fix, no fee basis. If I can't fix it, you don't pay for the repair — only the £20 diagnostic. If it's obviously beyond repair when you bring it in, there's no charge at all. I'll also advise on the best next steps if a repair isn't viable.",
      },
    ],
  },
  {
    slug: 'corbets-tey',
    name: 'Corbets Tey',
    region: 'Havering',
    postcode: 'RM14',
    distance: '5 miles',
    landmarks: ['Corbets Tey Road', 'Harwood Hall Lane', 'Fen Lane'],
    nearby: ['Upminster', 'Cranham', 'Rainham', 'Harold Wood'],
    faqs: [
      {
        question: 'Do you cover Corbets Tey?',
        answer:
          'Yes! I provide computer repair services to Corbets Tey and surrounding RM14 areas. Drop off at my Harold Hill workshop, about 5 miles away, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How do I get my computer to you from Corbets Tey?',
        answer:
          "Bring it to my Harold Hill workshop at 38 Hilldene Avenue, RM3 8YP — about 5 miles from Corbets Tey. Open 7 days a week, 9AM to 9PM. Call or WhatsApp 07971 331814, or email, first.",
      },
      {
        question: 'Do you offer data recovery?',
        answer:
          'Yes, I provide professional data recovery from failed hard drives, SSDs, USB drives, and memory cards. A £20 diagnostic determines recoverability, and it comes off the bill if the recovery goes ahead.',
      },
      {
        question: 'Can you set up a new computer for me?',
        answer:
          'Yes, I offer full setup services including data transfer from your old computer, software installation, printer setup, and email configuration. Ready to use when returned.',
      },
    ],
  },
  {
    slug: 'north-ockendon',
    name: 'North Ockendon',
    region: 'Havering',
    postcode: 'RM14',
    distance: '5 miles',
    landmarks: ['North Ockendon Road', 'Church Lane', "St Mary Magdalene's Church"],
    nearby: ['Upminster', 'Cranham', 'Corbets Tey', 'Rainham'],
    faqs: [
      {
        question: 'Do you cover North Ockendon?',
        answer:
          'Yes! I provide computer repair services to North Ockendon and surrounding areas. Drop off at my Harold Hill workshop, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How do I get my computer to you from North Ockendon?',
        answer:
          'North Ockendon is about 5 miles from my base in Harold Hill. Bring your computer to 38 Hilldene Avenue, RM3 8YP — open 7 days a week, 9AM to 9PM. Call or WhatsApp 07971 331814, or email, first.',
      },
      {
        question: 'What services do you offer in North Ockendon?',
        answer:
          'Full PC and laptop repairs, virus removal, data recovery, screen replacements, SSD upgrades, new computer sales, and more. All brands serviced.',
      },
      {
        question: 'Are you open at weekends in North Ockendon?',
        answer:
          "Yes! I'm open 7 days a week, 9AM to 9PM, including weekends and bank holidays. Perfect for those who can't get to me during the week.",
      },
    ],
  },
  {
    slug: 'gants-hill',
    name: 'Gants Hill',
    region: 'Redbridge',
    postcode: 'IG2',
    distance: '5 miles',
    landmarks: ['Gants Hill Roundabout', 'Gants Hill Station', 'Valentines Park'],
    nearby: ['Ilford', 'Hainault', 'Seven Kings', 'Goodmayes'],
    faqs: [
      {
        question: 'Do you offer computer repair in Gants Hill?',
        answer:
          'Yes! I cover Gants Hill and all IG2 postcodes. Drop off at my Harold Hill workshop, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How far are you from Gants Hill?',
        answer:
          "I'm about 5 miles from Gants Hill in Harold Hill. Drop off at 38 Hilldene Avenue, 7 days a week, 9AM to 9PM — call or WhatsApp 07971 331814, or email, first.",
      },
      {
        question: 'Do you fix laptops and desktops?',
        answer:
          'Yes, I repair all types of computers — laptops, desktops, all-in-ones, and gaming PCs. All brands including Dell, HP, Lenovo, Asus, Acer, and Apple.',
      },
      {
        question: 'What are your prices for Gants Hill customers?',
        answer:
          'Software repairs from £30, virus removal from £40, screen replacements from £90. £20 diagnostic check — waived if you go ahead with repair. No fix, no fee: if I can\'t fix it, you only pay the £20 diagnostic.',
      },
    ],
  },
  {
    slug: 'barkingside',
    name: 'Barkingside',
    region: 'Redbridge',
    postcode: 'IG6',
    distance: '5 miles',
    landmarks: ['Barkingside Station', 'Fullwell Cross Library', 'Barkingside High Street'],
    nearby: ['Hainault', 'Gants Hill', 'Fairlop', 'Newbury Park'],
    faqs: [
      {
        question: 'Do you offer computer repair in Barkingside?',
        answer:
          'Yes! I cover Barkingside and all IG6 postcodes. Bring your computer to my Harold Hill workshop, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How far are you from Barkingside?',
        answer:
          "I'm about 5 miles from Barkingside in Harold Hill. My workshop is at 38 Hilldene Avenue, open 7 days a week, 9AM to 9PM — call 07971 331814 before you set off.",
      },
      {
        question: 'Do you repair all brands?',
        answer:
          'Yes, I repair Dell, HP, Lenovo, Asus, Acer, Apple MacBooks, Samsung, and all other brands. Both Windows and Mac systems.',
      },
      {
        question: 'What are your opening hours for Barkingside customers?',
        answer:
          "I'm open 7 days a week, 9AM to 9PM, including weekends and bank holidays. Call anytime to book a repair.",
      },
    ],
  },
  {
    slug: 'newbury-park',
    name: 'Newbury Park',
    region: 'Redbridge',
    postcode: 'IG2',
    distance: '5 miles',
    landmarks: ['Newbury Park Station', 'Oaks Park', 'Eastern Avenue'],
    nearby: ['Gants Hill', 'Hainault', 'Barkingside', 'Ilford'],
    faqs: [
      {
        question: 'Do you cover Newbury Park for computer repairs?',
        answer:
          'Yes! I provide computer repair services to Newbury Park and all IG2 postcodes. Drop off at my Harold Hill workshop, about 5 miles away, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How do I get my computer to you from Newbury Park?',
        answer:
          "Bring it to 38 Hilldene Avenue, Harold Hill, RM3 8YP — about 5 miles from Newbury Park. Call or WhatsApp 07971 331814, or email, first. I'm open 7 days a week, 9AM to 9PM.",
      },
      {
        question: 'Do you fix slow laptops?',
        answer:
          "Yes! I'll diagnose why your laptop is running slow — whether it's malware, a failing hard drive, or simply needing an SSD upgrade.",
      },
      {
        question: 'Do you offer a no fix, no fee guarantee for Newbury Park customers?',
        answer:
          "I charge £20 for a full diagnostic, usually completed within an hour. If you go ahead with the repair, the £20 is waived. If I can't fix it, you don't pay for the repair — only the £20 diagnostic. If it's obviously beyond repair when you bring it in, there's no charge at all. No hidden charges.",
      },
    ],
  },
  {
    slug: 'shenfield',
    name: 'Shenfield',
    region: 'Brentwood, Essex',
    postcode: 'CM15',
    distance: '6 miles',
    landmarks: ['Shenfield Station', 'Shenfield High Street', 'Shenfield Common'],
    nearby: ['Brentwood', 'Pilgrims Hatch', 'Harold Wood', 'Hutton'],
    faqs: [
      {
        question: 'Do you offer computer repair in Shenfield?',
        answer:
          'Yes! I cover Shenfield and surrounding CM15 areas. Drop off at my Harold Hill workshop, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How far are you from Shenfield?',
        answer:
          "I'm about 6 miles from Shenfield in Harold Hill. Drop off at 38 Hilldene Avenue, 7 days a week, 9AM to 9PM — call or WhatsApp 07971 331814, or email, first.",
      },
      {
        question: 'Do you repair gaming PCs in Shenfield?',
        answer:
          'Yes! I specialise in gaming PC repairs and upgrades including graphics card replacements, RAM upgrades, cooling solutions, and custom builds to your spec.',
      },
      {
        question: 'Can you transfer data from my old computer?',
        answer:
          "Yes, I offer full data transfer services. I'll move your files, photos, documents, and settings from your old PC to your new one. Quick turnaround.",
      },
    ],
  },
  {
    slug: 'upney',
    name: 'Upney',
    region: 'Barking & Dagenham',
    postcode: 'IG11',
    distance: '6 miles',
    landmarks: ['Upney Station', 'Upney Lane', 'Barking Park'],
    nearby: ['Barking', 'Becontree', 'Dagenham', 'Ilford'],
    faqs: [
      {
        question: 'Do you cover Upney for computer repairs?',
        answer:
          'Yes! I provide computer repair services to Upney and surrounding IG11 areas. Drop off at my Harold Hill workshop, about 6 miles from Upney, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How do I book a repair from Upney?',
        answer:
          "Call me on 07971 331814 or use my contact form. Then drop your computer off at 38 Hilldene Avenue, Harold Hill. I'm open 7 days, 9AM to 9PM.",
      },
      {
        question: 'What types of repairs do you offer?',
        answer:
          'Full PC and laptop repairs including virus removal, data recovery, screen replacements, keyboard repairs, SSD upgrades, and more. All brands serviced.',
      },
      {
        question: 'Do you sell computers?',
        answer:
          'Yes, I sell both new and refurbished PCs and laptops. Refurbished machines are supplied with Windows 11 where the hardware supports it.',
      },
    ],
  },
  {
    slug: 'clayhall',
    name: 'Clayhall',
    region: 'Redbridge',
    postcode: 'IG5',
    distance: '5 miles',
    landmarks: ['Clayhall Park', 'Clayhall Avenue', 'Longwood Gardens'],
    nearby: ['Gants Hill', 'Barkingside', 'Ilford', 'Hainault'],
    faqs: [
      {
        question: 'Do you offer computer repair in Clayhall?',
        answer:
          'Yes! I cover Clayhall and all IG5 postcodes. Drop off at my Harold Hill workshop, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How far are you from Clayhall?',
        answer:
          "I'm about 5 miles from Clayhall in Harold Hill. Drop off at 38 Hilldene Avenue, 7 days a week, 9AM to 9PM — call or WhatsApp 07971 331814, or email, first.",
      },
      {
        question: 'Can you fix a laptop with a broken screen?',
        answer:
          'Yes! I repair cracked, broken, and flickering laptop screens. I order the right screen in for your model. A screen that has to come from abroad can take a few weeks.',
      },
      {
        question: 'Do you offer virus removal?',
        answer:
          "Yes! Virus and malware removal is one of my core services. I'll clean your system thoroughly and install protection to help guard against future infections.",
      },
    ],
  },
  {
    slug: 'aldborough-hatch',
    name: 'Aldborough Hatch',
    region: 'Redbridge',
    postcode: 'IG2',
    distance: '4 miles',
    landmarks: ['Aldborough Road', 'Aldborough Hatch Lane', 'Oaks Park'],
    nearby: ['Marks Gate', 'Hainault', 'Newbury Park', 'Chadwell Heath'],
    faqs: [
      {
        question: 'Do you cover Aldborough Hatch?',
        answer:
          "Yes! I'm just 4 miles from Aldborough Hatch in Harold Hill. Drop off at my workshop 7 days a week, 9AM to 9PM — call, email or WhatsApp first.",
      },
      {
        question: 'What does a diagnostic cost for Aldborough Hatch customers?',
        answer:
          'I charge £20 for a full diagnostic — waived if you go ahead with the repair. If I can\'t fix it, you only pay the £20 diagnostic, not the repair. Drop off at my Harold Hill workshop, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'What brands do you repair for Aldborough Hatch customers?',
        answer:
          'I repair all brands including Dell, HP, Lenovo, Asus, Acer, Apple MacBooks, Samsung, Toshiba, and custom-built PCs.',
      },
      {
        question: 'Can you help with Wi-Fi and network issues?',
        answer:
          "Yes, I can diagnose and fix connectivity issues including slow Wi-Fi, network dropouts, router problems, and printer connectivity. I'll get you back online quickly.",
      },
    ],
  },
  {
    slug: 'fairlop',
    name: 'Fairlop',
    region: 'Redbridge',
    postcode: 'IG6',
    distance: '4.5 miles',
    landmarks: ['Fairlop Station', 'Fairlop Waters', 'Forest Road'],
    nearby: ['Hainault', 'Barkingside', 'Aldborough Hatch', 'Marks Gate'],
    faqs: [
      {
        question: 'Do you offer computer repair in Fairlop?',
        answer:
          'Yes! I cover Fairlop and the wider IG6 area. Drop off at my Harold Hill workshop, about 4.5 miles from Fairlop, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How do I get my computer to you from Fairlop?',
        answer:
          "Drop it off at my workshop at 38 Hilldene Avenue, Harold Hill, RM3 8YP. Call or WhatsApp 07971 331814, or email, first. I'm open 7 days a week, 9AM to 9PM.",
      },
      {
        question: 'Do you fix computers that won\'t start?',
        answer:
          "Yes! I diagnose and repair PCs and laptops that won't power on. Common causes include power supply failure, motherboard issues, and dead batteries. £20 diagnostic check included — waived if you proceed with repair.",
      },
      {
        question: 'Do you offer business IT support?',
        answer:
          'Yes, I provide IT support for local businesses including emergency repairs, ongoing maintenance, network setup, and hardware procurement.',
      },
    ],
  },
  {
    slug: 'hutton',
    name: 'Hutton',
    region: 'Brentwood, Essex',
    postcode: 'CM13',
    distance: '6 miles',
    landmarks: ['Hutton Village', 'Wash Road', 'Hutton Country Park'],
    nearby: ['Brentwood', 'Shenfield', 'Pilgrims Hatch', 'Warley'],
    faqs: [
      {
        question: 'Do you cover Hutton for computer repairs?',
        answer:
          'Yes! I provide computer repair services to Hutton and surrounding CM13 areas. Drop off at my Harold Hill workshop, about 6 miles away, 7 days a week, 9AM to 9PM.',
      },
      {
        question: 'How do I get my computer to you from Hutton?',
        answer:
          "Bring it to my Harold Hill workshop at 38 Hilldene Avenue, RM3 8YP — about 6 miles from Hutton. Call or WhatsApp 07971 331814, or email, first. I'm open 7 days a week, 9AM to 9PM.",
      },
      {
        question: 'Do you offer data recovery in Hutton?',
        answer:
          'Yes, I provide professional data recovery from failed hard drives, SSDs, USB drives, and memory cards. The £20 diagnostic comes off the bill if the recovery goes ahead.',
      },
      {
        question: 'Are you open at weekends for Hutton customers?',
        answer:
          "Yes! I'm open 7 days a week, 9AM to 9PM, including weekends and bank holidays. Perfect if you can't get to me during the working week.",
      },
    ],
  },
];

// Places with their own page. Everywhere else I cover is listed on /areas/ without a page of its own.
export const areaPageSlugs = ["harold-hill","romford","harold-wood","hornchurch","dagenham","brentwood","upminster","gidea-park","collier-row","chadwell-heath","elm-park","rainham","hainault","havering-atte-bower"];
export const areas: AreaData[] = allAreas.filter((a) => areaPageSlugs.includes(a.slug));
export const otherPlacesCovered: string[] = allAreas.filter((a) => !areaPageSlugs.includes(a.slug)).map((a) => a.name);

// Helper function to get area by slug
export function getAreaBySlug(slug: string): AreaData | undefined {
  return areas.find((area) => area.slug === slug);
}
