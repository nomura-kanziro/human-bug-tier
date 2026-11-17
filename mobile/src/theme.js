// ========================================================
// theme.js — 라이트/다크 색(웹 theme.css 와 같은 앰버 브랜드)
// ========================================================
// 기기 설정(useColorScheme)을 그대로 따른다. 웹처럼 시간대로 바꾸지는 않는다(기기 설정이 더 자연스럽다).
import { useColorScheme } from 'react-native';

export const LIGHT = {
  dark: false,
  bg: '#ffffff', card: '#f7f7f8', elevated: '#ffffff', hover: '#f1f1f3',
  text: '#171717', sub: '#55565c', muted: '#6e6f76',
  border: '#e2e2e6', borderStrong: '#cfd0d5',
  brand: '#f59e0b', brandStrong: '#d97706', brandSoft: '#fff7e6', brandContrast: '#2a1c05',
  link: '#2563eb', ok: '#16a34a', bad: '#dc2626', input: '#ffffff',
};

export const DARK = {
  dark: true,
  bg: '#111111', card: '#1c1c1f', elevated: '#18181b', hover: '#26262a',
  text: '#f2f2f3', sub: '#a1a1aa', muted: '#8b8b94',
  border: '#2e2e33', borderStrong: '#3d3d44',
  brand: '#f59e0b', brandStrong: '#fbbf24', brandSoft: '#2a2112', brandContrast: '#2a1c05',
  link: '#60a5fa', ok: '#4ade80', bad: '#f87171', input: '#18181b',
};

export function useTheme() {
  return useColorScheme() === 'dark' ? DARK : LIGHT;
}
