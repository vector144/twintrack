import { describe, expect, it } from "vitest";
import { classify, fieldScores, rank, total } from "../lib/match";
import { placeKeys, toStored, type Card } from "../lib/schema";

const card = (c: Partial<Card> = {}) =>
  toStored({ age: 55, sign: "Scorpio", city: "Kuala Lumpur, Malaysia", listens: "Afternoon", joinMonth: 1, joinYear: 2024, ...c });

describe("placeKeys", () => {
  it("normalises case, accents and punctuation", () => {
    expect(placeKeys("  São Paulo , Brazil ")).toEqual({ cityKey: "sao paulo", countryKey: "brazil" });
    expect(placeKeys("Kuala Lumpur")).toEqual({ cityKey: "kuala lumpur", countryKey: "" });
  });
});

describe("fieldScores", () => {
  it("scores an identical person 100%", () => {
    expect(total(fieldScores(card(), card()))).toBe(1);
  });
  it("forgives a one-year age gap and gives partial credit for same country", () => {
    const f = fieldScores(card(), card({ age: 56, city: "Petaling Jaya, Malaysia" }));
    expect(f.age).toBe(0.6);
    expect(f.city).toBe(0.5);
  });
  it("gives partial credit when only one side has a join month", () => {
    expect(fieldScores(card(), card({ joinMonth: null })).joined).toBe(0.8);
    expect(fieldScores(card(), card({ joinMonth: 5 })).joined).toBe(0.4);
  });
});

describe("rank", () => {
  const me = { me: card({ age: 24, sign: "Leo", city: "Jodhpur, India", listens: "Late night", joinYear: 2019 }), twin: card() };
  const twin = { id: "a", me: card(), twin: me.me };
  const oneWay = { id: "b", me: card(), twin: card({ age: 30 }) };
  const stranger = { id: "c", me: card({ age: 19, sign: "Aries", city: "Oslo, Norway", listens: "Morning", joinYear: 2012 }), twin: card() };

  it("puts the two-way twin first and drops strangers", () => {
    const r = rank(me, [stranger, oneWay, twin]);
    expect(r.map((x) => x.other.id)).toEqual(["a", "b"]);
    expect(r[0].kind).toBe("two-way");
    expect(r[1].kind).toBe("fits-your-card");
  });
  it("classifies directions", () => {
    expect(classify(0.9, 0.2)).toBe("fits-your-card");
    expect(classify(0.2, 0.9)).toBe("you-fit-theirs");
    expect(classify(0.6, 0.6)).toBe("partial");
  });
});
