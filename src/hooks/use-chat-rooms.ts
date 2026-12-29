import { ApiError } from "@/api/client";
import { getRoom, getRooms, RoomSummary } from "@/api/chat";
import { getMe } from "@/api/users";
import { useFocusEffect } from "expo-router";
import { useCallback, useRef, useState } from "react";

const REFRESH_MS = 10000;

function errorMessage(error: unknown) {
  if (error instanceof ApiError) return error.message;
  return "Something went wrong. Please try again.";
}

export function useChatRooms() {
  const [rooms, setRooms] = useState<RoomSummary[] | null>(null);
  const [plates, setPlates] = useState<Record<number, string | null>>({});
  const [error, setError] = useState("");
  const requestedRef = useRef(new Set<number>());
  const myIdRef = useRef<number | null>(null);

  const load = useCallback(async () => {
    if (myIdRef.current === null) {
      const me = await getMe<{ userId: number }>();
      myIdRef.current = me.userId;
    }
    const list = await getRooms();
    setRooms(list);
    setError("");

    const missing = list.filter((room) => !requestedRef.current.has(room.roomId));
    missing.forEach((room) => requestedRef.current.add(room.roomId));
    const loaded = await Promise.all(
      missing.map((room) =>
        getRoom(room.roomId)
          .then((detail) => {
            const member =
              room.type === "DIRECT"
                ? detail.members.find((m) => m.userId !== myIdRef.current)
                : detail.members[0];
            return [room.roomId, member?.plateNumber ?? null] as const;
          })
          .catch(() => {
            requestedRef.current.delete(room.roomId);
            return null;
          }),
      ),
    );
    const entries = loaded.filter((entry) => entry !== null);
    if (entries.length > 0) {
      setPlates((current) => ({ ...current, ...Object.fromEntries(entries) }));
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      const run = () => load().catch((e) => setError(errorMessage(e)));
      run();
      const timer = setInterval(run, REFRESH_MS);
      return () => clearInterval(timer);
    }, [load]),
  );

  return { rooms, plates, error };
}
