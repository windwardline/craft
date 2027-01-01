import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import RootLayout from "../src/app/layout";

// The layout owns <html>, so it is rendered to markup and parsed. A parsed
// document has no window, which jest-dom's matchers require: read the DOM.
function contactLinks() {
  const markup = renderToStaticMarkup(
    <RootLayout params={Promise.resolve({})}>
      <p>page</p>
    </RootLayout>,
  );
  const page = new DOMParser().parseFromString(markup, "text/html");
  return [...page.querySelectorAll('body > footer a[href^="mailto:"]')];
}

describe("the contact link", () => {
  it("sits once in the site footer", () => {
    expect(contactLinks().map((a) => a.textContent)).toEqual([
      "Questions? Write to us",
    ]);
  });

  it("holds the help address and the encoded subject", () => {
    expect(contactLinks().map((a) => a.getAttribute("href"))).toEqual([
      "mailto:help@windwardline.com?subject=%5BLoft%5D%20Help",
    ]);
  });

  it("holds the 44px tap area and 13px text", () => {
    const classes = contactLinks().flatMap((a) => [...a.classList]);
    expect(classes).toContain("min-h-11");
    expect(classes).toContain("text-[13px]");
  });
});
