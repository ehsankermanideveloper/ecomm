import type { PrintLocale } from "./constant";

export type HeaderTextDirection = "rtl" | "ltr";

export type TitleSegment = {
  text: string;
  accent?: boolean;
};

export type HeaderCopy = {
  direction: HeaderTextDirection;
  welcomeBefore: string;
  welcomeAfter: string;
  titleLines: TitleSegment[][];
};

export const headerCopy: Record<PrintLocale, HeaderCopy> = {
  "fa-AF": {
    direction: "rtl",
    welcomeBefore: "به فروشگاه ",
    welcomeAfter: " خوش آمدید.",
    titleLines: [
      [
        { text: "از فروشگاه ما در وبسایت و اپلیکیشن " },
        { text: "چهارسوق", accent: true },
        { text: " خرید کنید و" },
      ],
      [
        { text: " با " },
        { text: "ارسال رایگان", accent: true },
        { text: "، درب منزل تحویل بگیرید." },
      ],
    ],
  },
  en: {
    direction: "ltr",
    welcomeBefore: "Welcome to ",
    welcomeAfter: " store.",
    titleLines: [
      [
        { text: "Buy from our store on the website and application " },
        { text: "4Sough", accent: true },
        { text: " and get " },
        { text: "free delivery", accent: true },
        { text: " to your door." },
      ],
    ],
  },
  ps: {
    direction: "rtl",
    welcomeBefore: "ښه راغلاست ",
    welcomeAfter: " پلورنځي ته.",
    titleLines: [
      [
        {
          text: "له زموږ د پلورنځي څخه د ویب‌سایټ او اپلیکیشن له لارې پیرود وکړئ، ",
        },
        { text: "څلور بازارونه", accent: true },
      ],
      [
        { text: " او خپلې توکې به " },
        { text: "وړیا", accent: true },
        { text: " ستاسو تر دروازې در رسیږي." },
      ],
    ],
  },
};
