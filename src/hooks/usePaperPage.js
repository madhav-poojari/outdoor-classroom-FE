// usePaperPage: the light "paper" look (dark nav) used by inner pages, while the page is open.
import { useLayoutEffect } from "react";

export default function usePaperPage() {
  // Before the first paint, so the nav never flashes in the Home style.
  useLayoutEffect(() => {
    document.body.classList.add("page-paper");
    return () => document.body.classList.remove("page-paper");
  }, []);
}
