import { renderToString } from "react-dom/server";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AfterMount } from "./AfterMount";

describe("AfterMount", () => {
  it("renders nothing in the server HTML", () => {
    expect(renderToString(<AfterMount><p>chrome</p></AfterMount>)).toBe("");
  });
  it("renders children once mounted on the client", () => {
    render(<AfterMount><p>chrome</p></AfterMount>);
    expect(screen.getByText("chrome")).toBeTruthy();
  });
});
