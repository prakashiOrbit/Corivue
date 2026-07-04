import { useWindowDimensions } from 'react-native';

const TABLET_BREAKPOINT = 768;

export function useResponsive() {
  const { width, height } = useWindowDimensions();

  const isTablet = width >= TABLET_BREAKPOINT;
  const isPhone = !isTablet;
  const isLandscape = width > height;
  const isPortrait = !isLandscape;

  return { width, height, isTablet, isPhone, isLandscape, isPortrait };
}
