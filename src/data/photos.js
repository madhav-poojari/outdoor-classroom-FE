// Photos and stickers: short names for the image files in public/assets.

// Image file names (without .jpg) in public/assets/img, by a readable name.
export const PHOTO = {
  hills: "1678070803357-162cfc1d63bd",
  climb: "1646082194696-96774d6e9fe9",
  climbWall: "1520156557489-31c63271fcd4",
  mud: "1644237776248-f73f2cbaa29c",
  hikeHill: "1704610077766-7a5e0535638c",
  hikeGroup: "1606262482703-496941e54337",
  hikeTrail: "1722410141874-5494d14deeca",
  campfire: "1699811250840-ccdc93e869f0",
  campfireNight: "1661758211116-388aae0197f0",
  starsTent: "1580567793243-31ea45a9d654",
  starsMan: "1646929589933-04399d5547b9",
  telescope: "1548124771-9f2040b66df8",
  hampi: "1722934804353-0d9f6a55ab5e",
  hampiArch: "1773680690692-8e94e1794f9f",
  hampiTemple: "1616606484004-5ef3cc46e39d",
  badami: "1591885587747-bee871855d92",
  badamiRock: "1677009673772-725d5907e412",
  meghBridge: "1593813738953-fb3c93e0769d",
  meghFalls: "1686472886489-1d2d7e08ff9c",
  meghRiver: "1625654325562-762dcec9e6f2",
  himalaya: "1718429205172-0d91b73ab23c",
  himalayaSnow: "1587377758203-07b1d983923d",
  himalayaDonkey: "1519719498756-2f0d81cdf13b",
  himalayaMeadow: "1572109801525-0bb0272e8579",
  forest: "1599220144359-d4b723bd476d",
  forestMtn: "1686890363911-635fb164ab96",
  deer: "1590514526581-bf7feaee0217",
  bird: "1533149335914-0a955b468338",
  farmSheep: "1625923780302-53edca7b85f5",
  farmBoy: "1542654504-7327da72fe68",
  bug: "1581859680431-a4f07bcd9084",
  butterfly: "1730014393053-f5754fb19df5",
  kidsDrawing: "1755187438561-6173c32edc0f",
  parentChild: "1539920951450-2b2d59cff66d",
  parentShoulders: "1517554558809-9b4971b38f39",
  bootsPath: "1491295314828-fb03946d9b52",
  sahyadri: "1774539570465-8c389151758a",
  sahyadriRoad: "1791217929551-4e6addc06818",
  teacher: "1565792894736-eeced66760d7",
};

// Full URL of a photo, e.g. img(PHOTO.climb) → "/assets/img/1646….jpg"
export function img(id) {
  return `/assets/img/${id}.jpg`;
}

// Full URL of a sticker, e.g. sticker("climb-it") → "/assets/stickers/climb-it.svg"
export function sticker(name) {
  return `/assets/stickers/${name}.svg`;
}
