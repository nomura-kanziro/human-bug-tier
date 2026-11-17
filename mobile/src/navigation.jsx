// ========================================================
// navigation.jsx — 하단 탭 + 화면 쌓기(React Navigation)
// ========================================================
// 탭: 홈 · 티어표 · 게시판 · 내 정보. (에이전트 봇·커스텀 메이커는 해당 화면을 만들 때 붙인다)
// 탭 아이콘은 이모지로 — 아이콘 폰트를 앱에 묶지 않아 가볍다.
import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import CustomMakerScreen from './screens/CustomMakerScreen';
import HomeScreen from './screens/HomeScreen';
import { BoardScreen, PostDetailScreen } from './screens/BoardScreens';
import LoginScreen from './screens/LoginScreen';
import LuckDrawScreen from './screens/LuckDrawScreen';
import MyScreen from './screens/MyScreen';
import { NoticeDetailScreen, NoticeListScreen } from './screens/NoticeScreens';
import StatusScreen from './screens/StatusScreen';
import TiersScreen from './screens/TiersScreen';
import { useTheme } from './theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const icon = (emoji) => ({ focused }) => <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.55 }}>{emoji}</Text>;

function Tabs() {
  const t = useTheme();
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: t.elevated },
        headerTintColor: t.text,
        headerTitleStyle: { fontWeight: '800' },
        tabBarActiveTintColor: t.brand,
        tabBarInactiveTintColor: t.muted,
        tabBarStyle: { backgroundColor: t.elevated, borderTopColor: t.border },
        lazy: true,
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: '휴버대 티어표', tabBarLabel: '홈', tabBarIcon: icon('🏠') }} />
      <Tab.Screen name="Tiers" component={TiersScreen} options={{ title: '공식 티어표', tabBarLabel: '티어표', tabBarIcon: icon('🏆') }} />
      <Tab.Screen name="Board" component={BoardScreen} options={{ title: '커스텀 게시판', tabBarLabel: '게시판', tabBarIcon: icon('💬') }} />
      <Tab.Screen name="My" component={MyScreen} options={{ title: '내 정보', tabBarIcon: icon('👤') }} />
    </Tab.Navigator>
  );
}

export default function RootNavigation() {
  const t = useTheme();
  const base = t.dark ? DarkTheme : DefaultTheme;
  const theme = {
    ...base,
    colors: { ...base.colors, primary: t.brand, background: t.bg, card: t.elevated, text: t.text, border: t.border, notification: t.brand },
  };
  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: t.elevated },
          headerTintColor: t.text,
          headerTitleStyle: { fontWeight: '800' },
          contentStyle: { backgroundColor: t.bg },
        }}
      >
        <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen name="NoticeList" component={NoticeListScreen} options={{ title: '공지 · 새 소식' }} />
        <Stack.Screen name="NoticeDetail" component={NoticeDetailScreen} options={{ title: '공지' }} />
        <Stack.Screen name="PostDetail" component={PostDetailScreen} options={{ title: '게시글' }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: '로그인' }} />
        <Stack.Screen name="CustomMaker" component={CustomMakerScreen} options={{ title: '커스텀 메이커' }} />
        <Stack.Screen name="LuckDraw"component={LuckDrawScreen} options={{ title: '행운 뽑기' }} />
        <Stack.Screen name="Status" component={StatusScreen} options={{ title: '서버 연결 상태' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
