// ========================================================
// 휴버대 티어표 모바일 앱 — 진입 컴포넌트
// ========================================================
// 화면은 src/screens/, 이동은 src/navigation.jsx, 서버 호출은 src/api.js(웹과 같은 /api).
//
// 가볍게 만든 이유와 방법(웹보다 기기 사양·회선이 약하다):
//   - 이미지·폰트를 앱에 넣지 않는다(아이콘 하나뿐). 캐릭터 이미지는 서버에서 받아 디스크에 캐시한다(expo-image).
//   - 긴 목록은 FlatList/SectionList 로 보이는 줄만 그린다.
//   - 요청은 8초에 끊고, 상태 확인처럼 여러 개는 동시에 보낸다.
//   - Android 릴리스 빌드는 코드·리소스 축소(ProGuard·shrinkResources)를 켰다(app.json expo-build-properties).
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AgentProvider } from './src/agent';
import { AuthProvider, useAuth } from './src/auth';
import RootNavigation from './src/navigation';
import { useTheme } from './src/theme';

function Root() {
  const t = useTheme();
  const { ready } = useAuth();
  // 저장된 로그인·서버 주소를 읽는 동안(보통 0.1초 안쪽)만 잠깐 로딩 표시
  if (!ready) {
    return <View style={{ flex: 1, backgroundColor: t.bg, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator color={t.brand} /></View>;
  }
  return (
    <>
      <StatusBar style={t.dark ? 'light' : 'dark'} />
      <RootNavigation />
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AgentProvider>
          <Root />
        </AgentProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
