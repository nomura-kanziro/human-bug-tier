// 로그인 — 웹과 같은 닉네임(아이디) + 비밀번호. 가입·아이디/비밀번호 찾기는 메일 인증이 얽혀 있어 웹으로 안내한다.
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Linking, Platform, ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import { useAuth } from '../auth';
import { SITE_URL } from '../config';
import { useTheme } from '../theme';
import { Btn } from '../ui';

export default function LoginScreen({ navigation }) {
  const t = useTheme();
  const { login } = useAuth();
  const [nickname, setNickname] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async () => {
    if (!nickname.trim() || !password) { setError('아이디와 비밀번호를 입력해 주세요.'); return; }
    setBusy(true);
    setError('');
    const res = await login(nickname, password);
    setBusy(false);
    if (!res.ok) { setError(res.error); return; }
    // 하루 첫 로그인이면 출석 포인트가 들어온다
    if (res.attendance?.granted) Alert.alert('출석 체크 완료', `${res.attendance.day}일차 · +${res.attendance.points}P`);
    navigation.goBack();
  };

  const input = [s.input, { color: t.text, borderColor: t.border, backgroundColor: t.input }];
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: t.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={s.body} keyboardShouldPersistTaps="handled">
        <Text style={{ color: t.text, fontSize: 24, fontWeight: '800' }}>로그인</Text>
        <Text style={{ color: t.sub, fontSize: 13 }}>웹과 같은 계정으로 로그인해요.</Text>
        <TextInput value={nickname} onChangeText={setNickname} placeholder="아이디(닉네임)" placeholderTextColor={t.muted} autoCapitalize="none" autoCorrect={false} style={input} />
        <TextInput value={password} onChangeText={setPassword} placeholder="비밀번호" placeholderTextColor={t.muted} secureTextEntry autoCapitalize="none" onSubmitEditing={submit} style={input} />
        {error ? <Text style={{ color: t.bad, fontSize: 13 }}>{error}</Text> : null}
        <Btn label={busy ? '로그인 중…' : '로그인'} onPress={submit} disabled={busy} />
        <Text style={{ color: t.link, textAlign: 'center', marginTop: 8 }} onPress={() => Linking.openURL(`${SITE_URL}/signup`)}>회원가입(웹에서) →</Text>
        <Text style={{ color: t.link, textAlign: 'center' }} onPress={() => Linking.openURL(`${SITE_URL}/find-account`)}>아이디 · 비밀번호 찾기(웹에서) →</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  body: { padding: 20, gap: 12 },
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
});
