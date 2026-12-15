import { createContext, useContext } from "react";

type Onboarding = {
  location: string;
  setLocation: (value: string) => void;
  state: string;
  setState: (value: string) => void;
  nickname: string;
  setNickname: (value: string) => void;
  hobby: string;
  setHobby: (value: string) => void;
};

export const OnboardingContext = createContext<Onboarding | null>(null);

export function useOnboarding() {
  const value = useContext(OnboardingContext);
  if (!value) throw new Error("OnboardingContext가 없어요");
  return value;
}