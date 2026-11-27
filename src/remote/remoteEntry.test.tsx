import { act, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { get } from "./remoteEntry";
import type {
  BillingPortalMountHandle,
  BillingPortalMountOptions,
} from "./types";

const options: BillingPortalMountOptions = {
  contractVersion: 1,
  account: { id: "account-power", name: "Power Plumbing Group" },
  locale: "en-US",
  search: "",
  brandTokens: {
    "--billing-color-primary": "#007fab",
  },
  onSearchChange: vi.fn(),
  onError: vi.fn(),
};

describe("Billing Portal remote entry", () => {
  it("exposes and mounts the versioned Open Invoices contract", async () => {
    const factory = await get("./mount");
    const remote = factory();
    const container = document.createElement("div");
    let handle: BillingPortalMountHandle | undefined;

    document.body.append(container);
    await act(async () => {
      handle = remote.mount(container, options);
    });

    await waitFor(() => {
      expect(container.shadowRoot?.textContent).toContain("Open Invoices");
    });
    expect(remote.contractVersion).toBe(1);
    expect(container.style.getPropertyValue("--billing-color-primary")).toBe(
      "#007fab",
    );

    await act(async () => {
      handle?.unmount();
    });
    expect(container.shadowRoot?.childNodes).toHaveLength(0);
  });

  it("rejects unknown exposed modules", async () => {
    await expect(get("./unknown")).rejects.toThrow("does not expose");
  });
});
