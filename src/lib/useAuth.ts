import { useEffect, useState } from "react";
import { auth, getToken, type User } from "@/lib/api";

/** Loads the signed-in user from the API (if a token exists). */
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(!!getToken());

  useEffect(() => {
    if (!getToken()) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    auth
      .me()
      .then((u) => !cancelled && setUser(u))
      .catch(() => !cancelled && setUser(null))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  return { user, setUser, loading };
}

export const formatNaira = (n: number) => `₦${n.toLocaleString("en-NG")}`;
