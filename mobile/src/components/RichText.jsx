// 공지 본문 렌더러 — parseBlocks 의 블록을 React Native 부품으로 그린다(HTML 을 쓰지 않아 WebView 가 필요 없다).
import { Linking, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme';
import { parseBlocks, parseInline } from '../lib/format';
import { Img } from '../ui';

function Inline({ line, style }) {
  const t = useTheme();
  return (
    <Text style={style}>
      {parseInline(line).map((p, i) => {
        if (p.kind === 'b') return <Text key={i} style={s.bold}>{p.text}</Text>;
        if (p.kind === 'i') return <Text key={i} style={s.italic}>{p.text}</Text>;
        if (p.kind === 's') return <Text key={i} style={s.del}>{p.text}</Text>;
        if (p.kind === 'c') return <Text key={i} style={[s.code, { backgroundColor: t.hover }]}>{p.text}</Text>;
        if (p.kind === 'a') return <Text key={i} style={{ color: t.link, textDecorationLine: 'underline' }} onPress={() => Linking.openURL(p.url)}>{p.text}</Text>;
        return p.text;
      })}
    </Text>
  );
}

export default function RichText({ content }) {
  const t = useTheme();
  const blocks = parseBlocks(content);
  const base = { color: t.text, fontSize: 15, lineHeight: 23 };
  return (
    <View style={{ gap: 10 }}>
      {blocks.map((b, i) => {
        if (b.type === 'heading') {
          return <Inline key={i} line={b.text} style={{ color: t.text, fontWeight: '800', fontSize: b.level === 1 ? 20 : b.level === 2 ? 18 : 16, marginTop: 6 }} />;
        }
        if (b.type === 'hr') return <View key={i} style={{ height: 1, backgroundColor: t.border, marginVertical: 4 }} />;
        if (b.type === 'quote') {
          return (
            <View key={i} style={[s.quote, { borderLeftColor: t.brand, backgroundColor: t.card }]}>
              {b.lines.map((l, j) => <Inline key={j} line={l} style={{ ...base, color: t.sub }} />)}
            </View>
          );
        }
        if (b.type === 'list') {
          return (
            <View key={i} style={{ gap: 4 }}>
              {b.items.map((l, j) => (
                <View key={j} style={{ flexDirection: 'row', gap: 8 }}>
                  <Text style={[base, { width: 18, textAlign: 'right' }]}>{b.ordered ? `${j + 1}.` : '•'}</Text>
                  <View style={{ flex: 1 }}><Inline line={l} style={base} /></View>
                </View>
              ))}
            </View>
          );
        }
        if (b.type === 'images') {
          return (
            <View key={i} style={{ gap: 8 }}>
              {b.items.map((img, j) => <Img key={j} uri={img.url} fit="contain" position="center" style={s.image} />)}
            </View>
          );
        }
        return <View key={i} style={{ gap: 2 }}>{b.lines.map((l, j) => <Inline key={j} line={l} style={base} />)}</View>;
      })}
    </View>
  );
}

const s = StyleSheet.create({
  bold: { fontWeight: '800' },
  italic: { fontStyle: 'italic' },
  del: { textDecorationLine: 'line-through' },
  code: { fontFamily: 'monospace', fontSize: 13 },
  quote: { borderLeftWidth: 3, padding: 10, borderRadius: 6, gap: 2 },
  image: { width: '100%', aspectRatio: 1.5, borderRadius: 10 },
});
