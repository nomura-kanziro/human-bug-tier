// ========================================================
// storage.js — 작은 값 저장(로그인 토큰·서버 주소). 기기 보안 저장소(expo-secure-store)를 쓴다.
// ========================================================
// 웹 미리보기(expo export --platform web, 화면 확인용)에서는 secure-store 가 없어 localStorage 로 대신한다.
// 실패해도 앱이 죽지 않게 모든 호출을 try/catch 로 감싼다(저장만 안 되고 계속 동작).
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const isWeb = Platform.OS === 'web';

export async function getItem(key) {
  try {
    return isWeb ? window.localStorage.getItem(key) : await SecureStore.getItemAsync(key);
  } catch {
    return null;
  }
}

export async function setItem(key, value) {
  try {
    if (isWeb) window.localStorage.setItem(key, value);
    else await SecureStore.setItemAsync(key, value);
  } catch { /* 저장만 실패 */ }
}

export async function removeItem(key) {
  try {
    if (isWeb) window.localStorage.removeItem(key);
    else await SecureStore.deleteItemAsync(key);
  } catch { /* 무시 */ }
}
