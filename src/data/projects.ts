export type Project = {
  number: string;
  name: string;
  korean: string;
  category: string;
  statement: string;
  description: string;
  creditLine: string;
  releaseDate: string;
  icon: string;
  screens: readonly [string, string, string];
  websiteUrl?: string;
  appStoreUrl?: string;
  googlePlayUrl?: string;
  bg: string;
  ink: string;
  glow: string;
  wordScale: "short" | "medium" | "long";
};

export const projects: Project[] = [
  {
    number: "01",
    name: "Haeil",
    websiteUrl: "https://haeil.fourandsun.com/",
    korean: "해일",
    category: "PRODUCTIVITY / TODO",
    statement: "몰아치는 할 일을,\n차분한 흐름으로.",
    description: "Paper로 묶고, Schedule로 살피고, Wave로 하나씩 해결하는 할 일 관리 앱.",
    creditLine: "TURNING TASKS INTO FLOW",
    releaseDate: "2026-06-17",
    icon: "/apps/haeil-icon.jpg",
    screens: ["/apps/haeil-screen.jpg", "/apps/haeil-screen-2.jpg", "/apps/haeil-screen-3.jpg"],
    appStoreUrl: "https://apps.apple.com/kr/app/haeil-%ED%95%B4%EC%95%BC%ED%95%A0-%EC%9D%BC/id6769830035",
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.fourandsun.haeil",
    bg: "#d7f2e7",
    ink: "#063d33",
    glow: "#79d7b6",
    wordScale: "short",
  },
  {
    number: "02",
    name: "Recitaurant",
    websiteUrl: "https://recitaurant.com/",
    korean: "레시토랑",
    category: "FOOD / RECIPE",
    statement: "맛있는 아이디어가\n모이는 곳.",
    description: "나만의 레시피와 주방의 기억을 기록하고, 친구와 발견하고 나누는 레시피 앱.",
    creditLine: "SAVING RECIPES, SHARING TABLES",
    releaseDate: "2026-09-06",
    icon: "/apps/recitaurant-icon.jpg",
    screens: ["/apps/recitaurant-screen.jpg", "/apps/recitaurant-screen-2.jpg", "/apps/recitaurant-screen-3.jpg"],
    appStoreUrl: "https://apps.apple.com/kr/app/%EB%A0%88%EC%8B%9C%ED%86%A0%EB%9E%91-%EB%A0%88%EC%8B%9C%ED%94%BC-%EA%B3%B5%EC%9C%A0-%EC%95%B1/id6789864561",
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.recitaurant.app",
    bg: "#fff0d2",
    ink: "#512912",
    glow: "#ff995f",
    wordScale: "long",
  },
  {
    number: "03",
    name: "Meokjiro",
    korean: "먹지로",
    category: "MAP / FOOD / SOCIAL",
    statement: "좋아하는 맛을 따라\n나만의 지도를.",
    description: "가고 싶은 맛집과 다녀온 장소를 지도에 모으고, 후기와 일정을 친구와 나누는 앱.",
    creditLine: "MAPPING EVERY GOOD TASTE",
    releaseDate: "2026-10-06",
    icon: "/apps/meokjiro-icon.jpg",
    screens: ["/apps/meokjiro-screen.jpg", "/apps/meokjiro-screen-2.jpg", "/apps/meokjiro-screen-3.jpg"],
    appStoreUrl: "https://apps.apple.com/kr/app/%EB%82%98%EB%A7%8C%EC%9D%98-%EB%A7%9B%EC%A7%91-%EC%A7%80%EB%8F%84-%EB%A8%B9%EC%A7%80%EB%A1%9C/id6800724098",
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.fourandsun.meokjiro",
    bg: "#161812",
    ink: "#f4f2de",
    glow: "#c6ff4a",
    wordScale: "medium",
  },
  {
    number: "04",
    name: "Baton",
    websiteUrl: "https://baton.day/",
    korean: "바톤",
    category: "JOURNAL / CONNECTION",
    statement: "오늘의 한 줄이\n내일로 이어지도록.",
    description: "하루의 마음을 한 줄로 남기고, 시간이 흐른 뒤 다시 이어 쓰고 함께 나누는 기록 앱.",
    creditLine: "CONNECTING ONE DAY TO THE NEXT",
    releaseDate: "2026-10-20",
    icon: "/apps/baton-icon.jpg",
    screens: ["/apps/baton-screen.jpg", "/apps/baton-screen-2.jpg", "/apps/baton-screen-3.jpg"],
    appStoreUrl: "https://apps.apple.com/kr/app/%EB%B0%94%ED%86%A4-%ED%95%98%EB%A3%A8%EB%A5%BC-%EC%9E%87%EB%8A%94-%EA%B8%B0%EB%A1%9D/id6819749056",
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.fourandsun.baton",
    bg: "#d8d1ff",
    ink: "#21194f",
    glow: "#8f78ff",
    wordScale: "short",
  },
  {
    number: "05",
    name: "T2G",
    korean: "Time to Gold",
    category: "WORK / GAME",
    statement: "일하는 시간이\n금화로 쌓여요.",
    description: "오늘 번 돈을 실시간으로 확인하고, 근무와 휴식을 기록하며 픽셀 친구를 키우는 서비스.",
    creditLine: "TURNING TIME INTO GOLD",
    releaseDate: "2026-12-28",
    websiteUrl: "https://t2g.fourandsun.com/",
    icon: "/apps/t2g-icon.png",
    screens: ["/apps/t2g-screen.png", "/apps/t2g-screen-2.png", "/apps/t2g-screen-3.png"],
    bg: "#fff2bb",
    ink: "#322537",
    glow: "#ffbf26",
    wordScale: "short",
  },
];
