import { useCallback, useEffect, useState } from "react";

interface State<T> {
  data?: T;
  error?: Error;
  loading: boolean;
}

export function useResource<T>(fetcher: () => Promise<T>) {
  const [state, setState] = useState<State<T>>({ loading: true });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setState((s) => (s.loading ? s : { loading: true }));

    fetcher()
      .then((data) => active && setState({ data, loading: false }))
      .catch(
        (e: unknown) =>
          active &&
          setState({
            error: e instanceof Error ? e : new Error(String(e)),
            loading: false,
          }),
      );

    return () => {
      active = false;
    };
  }, [fetcher, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return { ...state, retry };
}
