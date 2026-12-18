export const STATES = [
  "New South Wales", "Victoria", "Queensland", "Western Australia",
  "South Australia", "Tasmania", "Australian Capital Territory", "Northern Territory",
];

// 임시 목록. 지역 API가 나오면 서버에서 받아온 값으로 바꾼다.
export const CITIES: Record<string, string[]> = {
  "New South Wales": ["Sydney", "Newcastle", "Wollongong", "Central Coast", "Maitland", "Albury", "Wagga Wagga", "Port Macquarie", "Tamworth", "Orange", "Dubbo", "Bathurst", "Coffs Harbour", "Lismore"],
  Victoria: ["Melbourne", "Geelong", "Ballarat", "Bendigo", "Shepparton", "Mildura", "Warrnambool", "Wodonga", "Traralgon"],
  Queensland: ["Brisbane", "Gold Coast", "Sunshine Coast", "Townsville", "Cairns", "Toowoomba", "Mackay", "Rockhampton", "Bundaberg", "Hervey Bay", "Gladstone"],
  "Western Australia": ["Perth", "Mandurah", "Bunbury", "Geraldton", "Kalgoorlie", "Albany", "Busselton", "Broome", "Karratha"],
  "South Australia": ["Adelaide", "Mount Gambier", "Whyalla", "Murray Bridge", "Port Lincoln", "Port Augusta", "Port Pirie", "Victor Harbor"],
  Tasmania: ["Hobart", "Launceston", "Devonport", "Burnie"],
  "Australian Capital Territory": ["Canberra"],
  "Northern Territory": ["Darwin", "Palmerston", "Alice Springs", "Katherine"],
};
