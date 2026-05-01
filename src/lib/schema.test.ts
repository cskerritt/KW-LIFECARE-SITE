import { describe, expect, it } from "vitest";
import {
  ORG_ID,
  organizationSchema,
  personSchema,
  graphSchema,
} from "./schema";

describe("schema builders", () => {
  it("organizationSchema has stable @id", () => {
    const org = organizationSchema();
    expect(org["@id"]).toBe(ORG_ID);
    expect(org["@type"]).toBe("ProfessionalService");
  });

  it("personSchema references the Organization via @id", () => {
    const p = personSchema({
      slug: "daniel-wolstein",
      name: "Daniel Wolstein",
      jobTitle: "CEO",
      credentials: ["Ph.D.", "CRC"],
      specialties: ["Vocational Evaluation"],
      imageUrl: "/team/dan-wolstein.jpg",
      bio: "test bio",
    });
    expect(p["@id"]).toBe("https://kwlifecareplanning.com/team/daniel-wolstein#person");
    expect((p.worksFor as { "@id": string })["@id"]).toBe(ORG_ID);
    expect((p.hasCredential as unknown[]).length).toBe(2);
  });

  it("graphSchema wraps entities in @graph", () => {
    const g = graphSchema([organizationSchema()]);
    expect(g["@context"]).toBe("https://schema.org");
    expect(Array.isArray(g["@graph"])).toBe(true);
  });
});
