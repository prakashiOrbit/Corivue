import { Dimensions } from 'react-native';

const BASE_WIDTH = 375;
const BASE_HEIGHT = 812;

// Tablets have a much wider window than phones, but that doesn't mean text and
// spacing should grow linearly with it — a straight width/BASE_WIDTH ratio makes
// a 1024pt-wide tablet render ~2.7x bigger UI than a 375pt phone. Clamp the width
// used for the ratio so scaling stays sane past phone-sized screens; tablets get
// a little extra breathing room (capped ratio) instead of blowing up.
const MAX_SCALE_WIDTH = 480;

// Shortest-side threshold (dp) used by Android's own `sw600dp` tablet bucket.
const TABLET_SHORTEST_SIDE = 600;

function getWindow() {
  return Dimensions.get('window');
}

export function scale(size: number): number {
  const { width } = getWindow();
  const clampedWidth = Math.min(width, MAX_SCALE_WIDTH);
  return (clampedWidth / BASE_WIDTH) * size;
}

export function verticalScale(size: number): number {
  const { height } = getWindow();
  const clampedHeight = Math.min(height, MAX_SCALE_WIDTH * (BASE_HEIGHT / BASE_WIDTH));
  return (clampedHeight / BASE_HEIGHT) * size;
}

export function moderateScale(size: number, factor: number = 0.5): number {
  return size + (scale(size) - size) * factor;
}

export function responsiveWidth(percent: number): number {
  const { width } = getWindow();
  return (width * percent) / 100;
}

export function responsiveHeight(percent: number): number {
  const { height } = getWindow();
  return (height * percent) / 100;
}

export function isTablet(): boolean {
  const { width, height } = getWindow();
  return Math.min(width, height) >= TABLET_SHORTEST_SIDE;
}

export function getWidth(): number {
  return getWindow().width;
}

export function getHeight(): number {
  return getWindow().height;
}

// Kept for existing call sites that destructure these at import time. Prefer
// `getWidth()`/`getHeight()` (or `useWindowDimensions()` in components) for
// values that must stay correct after a rotation/fold, since these two are
// snapshotted once at module load and never update.
export const { width, height } = getWindow();
