import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

beforeAll(() => {
  window.IntersectionObserver = class IntersectionObserver {
    disconnect() {}
    observe() {}
    takeRecords(): IntersectionObserverEntry[] { return []; }
    unobserve() {}
    readonly root = null;
    readonly rootMargin = "";
    readonly thresholds = [];
  };
});

test("uses the configured development project URL and label", () => {
  render(<App />);

  expect(screen.getByRole("link", { name: /view live demo: altras/i })).toHaveAttribute(
    "href",
    "https://altras.vercel.app/",
  );
});
