import { mockSettings } from "__support__/settings";
import { renderWithProviders, screen } from "__support__/ui";
import { createMockSettings } from "metabase-types/api/mocks";
import { createMockState } from "metabase-types/store/mocks";

import LogoIcon from "./LogoIcon";

const setup = (props = {}, settingsOverrides = {}) => {
  const storeInitialState = createMockState({
    settings: mockSettings(createMockSettings(settingsOverrides)),
  });

  return renderWithProviders(<LogoIcon {...props} />, { storeInitialState });
};

describe("LogoIcon", () => {
  it("should render a data URI SVG as an image", () => {
    const svgData =
      '<svg data-testid="my-svg" onload="window.xss = true"><script>window.xss = true</script><circle r="10"/></svg>';
    const dataUri = `data:image/svg+xml,${svgData}`;

    setup({}, { "application-logo-url": dataUri });

    expect(screen.getByTestId("main-logo")).toContainElement(
      screen.getByRole("img"),
    );
    expect(screen.queryByTestId("my-svg")).not.toBeInTheDocument();
  });

  it("should use default logo URL when no setting is provided", () => {
    setup();

    expect(screen.getByRole("img")).toHaveAttribute(
      "src",
      expect.stringContaining("app/assets/img/logo.svg"),
    );
  });

  it("should render an external SVG as an image", () => {
    setup({}, { "application-logo-url": "https://example.com/logo.svg" });

    expect(screen.getByRole("img")).toHaveAttribute(
      "src",
      "https://example.com/logo.svg",
    );
  });
});
