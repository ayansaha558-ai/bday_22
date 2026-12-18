import { useLocation, useNavigate } from "react-router-dom";
import { PAGES, pageIndex } from "../../app/routes/pages";

// Navigation helper over the ordered PAGES flow.
export function useFlow() {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const index = pageIndex(pathname);

  const goNext = () => {
    if (index < PAGES.length - 1) nav(PAGES[index + 1].path);
  };
  const goBack = () => {
    if (index > 0) nav(PAGES[index - 1].path);
  };
  const goTo = (i) => {
    if (i >= 0 && i < PAGES.length) nav(PAGES[i].path);
  };
  const restart = () => nav(PAGES[0].path);

  return {
    index,
    total: PAGES.length,
    isFirst: index === 0,
    isLast: index === PAGES.length - 1,
    goNext,
    goBack,
    goTo,
    restart,
  };
}
