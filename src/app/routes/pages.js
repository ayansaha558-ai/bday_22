// Ordered page flow. Routes + navigation both derive from this.
export const PAGES = [
  { path: "/", key: "cover" },
  { path: "/greeting", key: "greeting" },
  { path: "/wishes", key: "wishes" },
  { path: "/unlock", key: "login" },
  { path: "/cake", key: "cake" },
  { path: "/finale", key: "finale" },
];

export function pageIndex(pathname) {
  const i = PAGES.findIndex((p) => p.path === pathname);
  return i === -1 ? 0 : i;
}
