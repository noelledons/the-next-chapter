// Runs before each test file.
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Each test starts with an empty page and nothing saved.
afterEach(() => {
  cleanup();
  localStorage.clear();
});
