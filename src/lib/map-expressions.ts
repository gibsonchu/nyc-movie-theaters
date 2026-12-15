import type { ExpressionSpecification } from "maplibre-gl";
import { FADE_YEARS } from "./timeline";

/**
 * Builds a 0..1 "has this theater opened yet" expression that ramps up over
 * FADE_YEARS around the opening year. It drives dot *size* only (a quick
 * scale-in), never opacity — dots are always fully opaque, so overlapping
 * theaters stay crisp instead of blending into muddy half-transparent blobs.
 * `year` is embedded as a literal captured at call time — callers rebuild
 * this whenever the selected timeline year changes.
 */
export function openProgressExpression(year: number): ExpressionSpecification {
  return [
    "interpolate",
    ["linear"],
    ["-", year, ["get", "openingYear"]],
    -FADE_YEARS,
    0,
    0,
    1,
  ] as unknown as ExpressionSpecification;
}

/**
 * True once a theater has closed as of `year`. Theaters still open carry a
 * far-future closing year, and theaters confirmed closed with no recorded
 * year carry their opening year as a map-only stand-in (see theater-geo.ts).
 */
function isClosedAsOf(year: number): ExpressionSpecification {
  return ["<", ["get", "closingYear"], year] as unknown as ExpressionSpecification;
}

const OPEN_COLOR = "#a4283c";
const CLOSED_COLOR = "#c7c9ca";

/** Flat two-state color: accent red while open, light grey once closed. */
export function circleColorExpression(year: number): ExpressionSpecification {
  return ["case", isClosedAsOf(year), CLOSED_COLOR, OPEN_COLOR] as unknown as ExpressionSpecification;
}

/** Draws open theaters above closed ones so a red dot is never buried under grey. */
export function circleSortKeyExpression(year: number): ExpressionSpecification {
  return ["case", isClosedAsOf(year), 0, 1] as unknown as ExpressionSpecification;
}

/** Every theater renders at the same size — the map encodes when a theater operated, not how notable it is. */
const BASE_RADIUS = 5;

export function circleRadiusExpression(year: number): ExpressionSpecification {
  return [
    "*",
    BASE_RADIUS,
    ["max", 0.18, openProgressExpression(year)],
  ] as unknown as ExpressionSpecification;
}
