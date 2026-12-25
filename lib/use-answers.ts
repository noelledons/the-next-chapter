"use client";

import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import {
  EMPTY_ANSWERS,
  firstUnfinishedScreen,
  isTooEarly,
  parseSavedAnswers,
  type Answers,
  type Screen,
} from "@/lib/answers";
import { toDateString } from "@/lib/dates";

// The only file that touches localStorage. Goals are private, so answers must
// never be logged, put in a web address or sent anywhere from here.

// If the shape of the answers changes, raise the version so old data is ignored.
const STORAGE_KEY = "the-next-chapter:answers:v1";

const listeners = new Set<() => void>();

// Used only when the browser blocks or fills up localStorage. The answers then
// last until the page is closed or refreshed.
let unsaved: string | null = null;

let lastText: string | null = null;
let lastAnswers: Answers = EMPTY_ANSWERS;

const readText = (): string | null => {
  if (unsaved !== null) return unsaved;
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

// React compares the result by identity, so the same saved text must give back
// the same object.
const getAnswers = (): Answers => {
  const text = readText();
  if (text !== lastText) {
    lastText = text;
    lastAnswers = parseSavedAnswers(text);
  }
  return lastAnswers;
};

const tellListeners = () => {
  listeners.forEach((listener) => listener());
};

export const updateAnswers = (change: (current: Answers) => Answers) => {
  const text = JSON.stringify(change(getAnswers()));
  try {
    localStorage.setItem(STORAGE_KEY, text);
    unsaved = null;
  } catch {
    unsaved = text;
  }
  tellListeners();
};

export const clearAnswers = () => {
  unsaved = null;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage is blocked, so there was nothing saved to remove.
  }
  tellListeners();
};

const subscribeToAnswers = (listener: () => void) => {
  listeners.add(listener);
  // The browser sends "storage" when another tab changes the answers.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
};

// Checks the date again when someone returns to a tab left open overnight.
const subscribeToToday = (listener: () => void) => {
  document.addEventListener("visibilitychange", listener);
  return () => document.removeEventListener("visibilitychange", listener);
};

const getToday = () => toDateString(new Date());

// The server cannot know the answers or the person's date. Both hooks give null
// there and for the first browser render, so the two outputs match.
const unknownOnServer = () => null;

export const useAnswers = (): Answers | null => {
  return useSyncExternalStore<Answers | null>(
    subscribeToAnswers,
    getAnswers,
    unknownOnServer,
  );
};

export const useToday = (): string | null => {
  return useSyncExternalStore<string | null>(
    subscribeToToday,
    getToday,
    unknownOnServer,
  );
};

// The answers for one screen, or null while they load. If it is too early for
// this screen, it also gives null and moves the person to the right one.
export const useAnswersFor = (screen: Screen): Answers | null => {
  const router = useRouter();
  const answers = useAnswers();
  const redirectTo =
    answers !== null && isTooEarly(screen, answers)
      ? firstUnfinishedScreen(answers)
      : null;

  useEffect(() => {
    // replace() and not push(), so the back button does not return here.
    if (redirectTo !== null) router.replace(redirectTo);
  }, [redirectTo, router]);

  return redirectTo === null ? answers : null;
};
