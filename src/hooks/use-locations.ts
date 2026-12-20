import { getLocations } from "@/api/locations";
import { getStateCode } from "@/constants/australia";
import { useEffect, useState } from "react";

type LocationsState = {
  code?: string;
  cities: string[];
  error: string;
};

export function useLocations(state: string) {
  const code = getStateCode(state);
  const [result, setResult] = useState<LocationsState>({
    cities: [],
    error: "",
  });

  useEffect(() => {
    if (!code) return;
    let isActive = true;
    getLocations(code)
      .then((cities) => {
        if (isActive) setResult({ code, cities, error: "" });
      })
      .catch(() => {
        if (isActive)
          setResult({ code, cities: [], error: "Couldn't load locations." });
      });
    return () => {
      isActive = false;
    };
  }, [code]);

  const isCurrent = !!code && result.code === code;

  return {
    cities: isCurrent ? result.cities : [],
    error: isCurrent ? result.error : "",
    isLoading: !!code && !isCurrent,
  };
}
