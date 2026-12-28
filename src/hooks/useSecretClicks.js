// useSecretClicks: returns a click handler that runs "action" after several quick clicks.
// Example: <img onClick={useSecretClicks(openSomething)} />
import { useRef } from "react";

const MAX_GAP = 1500; // milliseconds between clicks before the count starts again

export default function useSecretClicks(action, times = 5) {
  const clicks = useRef({ count: 0, last: 0 });

  return () => {
    const now = Date.now();
    const count = now - clicks.current.last > MAX_GAP ? 1 : clicks.current.count + 1;
    clicks.current = { count: count % times, last: now };
    if (count === times) action();
  };
}
