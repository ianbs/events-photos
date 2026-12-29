import { beforeEach, describe, expect, it, vi } from "vitest";

const createAdminSupabaseClient = vi.fn();

vi.mock("@/lib/supabase/admin", () => ({ createAdminSupabaseClient }));
vi.mock("@/lib/events/event-branding-storage", () => ({
  createEventBrandingUrls: vi.fn().mockResolvedValue({ coverImageUrl: null, logoImageUrl: null }),
}));
vi.mock("@/lib/events/event-music-storage", () => ({
  createEventMusicUrl: vi.fn().mockResolvedValue(null),
}));
vi.mock("react", () => ({ cache: <T>(fn: T) => fn }));

function mockStoredEvent(showLocation: boolean) {
  const data = {
    id: "11111111-1111-4111-8111-111111111111",
    name: "Evento",
    slug: "evento",
    event_date: "2026-08-16",
    is_active: true,
    primary_color: "#047857",
    accent_color: "#d97706",
    location: "Salão Central",
    maps_url: "https://maps.apple.com/?q=Salao",
    show_location: showLocation,
  };
  const query = { select: () => query, eq: () => query, maybeSingle: async () => ({ data, error: null }) };
  createAdminSupabaseClient.mockReturnValue({ from: () => query });
}

describe("public event location visibility", () => {
  beforeEach(() => vi.clearAllMocks());

  it("exposes location and map link when enabled", async () => {
    mockStoredEvent(true);
    const { findEventBySlug } = await import("./find-event-by-slug");

    await expect(findEventBySlug("evento")).resolves.toMatchObject({
      location: "Salão Central",
      mapsUrl: "https://maps.apple.com/?q=Salao",
    });
  });

  it("withholds location and map link when disabled", async () => {
    mockStoredEvent(false);
    const { findEventBySlug } = await import("./find-event-by-slug");

    await expect(findEventBySlug("evento")).resolves.toMatchObject({ location: null, mapsUrl: null });
  });
});
