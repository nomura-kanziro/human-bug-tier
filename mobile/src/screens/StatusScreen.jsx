// 서버 연결 상태와 서버 주소 바꾸기(로컬 개발용). 뼈대 단계의 첫 화면을 그대로 옮겨 왔다.
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Linking, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { runChecks } from '../api';
import { useAuth } from '../auth';
import { DEFAULT_API_BASE, SITE_URL } from '../config';
import { useTheme } from '../theme';
import { Btn, Card } from '../ui';

export default function StatusScreen() {
  const t = useTheme();
  const { base, changeBase } = useAuth();
  const [input, setInput] = useState(base);
  const [report, setReport] = useState(null);
  const [busy, setBusy] = useState(false);

  const check = useCallback(async (target) => {
    setBusy(true);
    try { setReport(await runChecks(target)); } finally { setBusy(false); }
  }, []);

  useEffect(() => { check(base); }, [base, check]);

  const allOk = report && report.results.every((r) => r.ok);
  return (
    <ScrollView style={{ backgroundColor: t.bg }} contentContainerStyle={s.body}>
      <Card style={{ alignItems: 'center', borderColor: allOk ? t.ok : t.border, borderWidth: 2, gap: 4 }}>
        {busy && !report ? <ActivityIndicator color={t.brand} /> : (
          <Text style={{ color: allOk ? t.ok : t.text, fontSize: 17, fontWeight: '800' }}>
            {report ? (allOk ? '모든 연결이 정상이에요' : '일부 연결에 문제가 있어요') : '확인 전'}
          </Text>
        )}
        {report && <Text style={{ color: t.sub, fontSize: 12 }}>{report.at.toLocaleTimeString()} 확인 · {base}</Text>}
      </Card>

      {report?.results.map((r) => (
        <Card key={r.key} style={s.row}>
          <View style={[s.dot, { backgroundColor: r.ok ? t.ok : t.bad }]} />
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={{ color: t.text, fontSize: 15, fontWeight: '700' }}>{r.label}</Text>
            <Text style={{ color: t.sub, fontSize: 13 }} numberOfLines={2}>{r.text}</Text>
          </View>
          <Text style={{ color: t.sub, fontSize: 12 }}>{r.ms}ms</Text>
        </Card>
      ))}

      <Btn label={busy ? '확인 중…' : '다시 확인'} onPress={() => check(base)} disabled={busy} />

      <Text style={[s.section, { color: t.text }]}>서버 주소</Text>
      <TextInput
        value={input}
        onChangeText={setInput}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="url"
        placeholder="https://human-bug-tier.com 또는 http://192.168.0.10:5000"
        placeholderTextColor={t.muted}
        style={[s.input, { color: t.text, borderColor: t.border, backgroundColor: t.input }]}
      />
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Btn label="이 주소로 바꾸기" kind="ghost" small onPress={async () => setInput(await changeBase(input))} />
        <Btn label="운영 주소로" kind="ghost" small onPress={async () => setInput(await changeBase(DEFAULT_API_BASE))} />
      </View>
      <Text style={{ color: t.muted, fontSize: 12 }}>
        로컬 개발 서버는 같은 Wi-Fi 의 PC 주소(http://PC-IP:5000)를 넣어요. 휴대폰의 localhost 는 PC 가 아니에요.
      </Text>
      <Text style={{ color: t.brand, fontWeight: '700', textAlign: 'center', marginTop: 10 }} onPress={() => Linking.openURL(SITE_URL)}>웹 사이트 열기 →</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  body: { padding: 16, gap: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  section: { fontSize: 15, fontWeight: '800', marginTop: 14 },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14 },
});
