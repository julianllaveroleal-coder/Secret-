import React, { useMemo, useState } from "react";
import { SafeAreaView, StatusBar, View, Text, TextInput, Pressable, ScrollView, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";

const PURPLE = "#A855F7";
const postsSeed = [
  { id: "1", topic: "AMOR", time: "hace 12 min", body: "Llevo meses hablando con alguien y todavía no sabe que soy yo quien le deja esas notas anónimas.", likes: 248, comments: 32 },
  { id: "2", topic: "CONFESIONES", time: "hace 38 min", body: "A veces echo de menos una etapa de mi vida que, cuando la estaba viviendo, solo quería que terminara.", likes: 176, comments: 19 },
  { id: "3", topic: "PREGUNTAS", time: "hace 1 h", body: "¿Alguna vez habéis guardado un secreto para proteger a alguien, aunque os perjudicara?", likes: 94, comments: 41 }
];

const tabs = [
  { key: "home", label: "Inicio", glyph: "⌂" },
  { key: "explore", label: "Explorar", glyph: "⌕" },
  { key: "publish", label: "Publicar", glyph: "+" },
  { key: "messages", label: "Mensajes", glyph: "◌" },
  { key: "settings", label: "Ajustes", glyph: "☷" }
];

function PostCard({ post, liked, onLike }) {
  return <View style={s.post}>
    <View style={s.postTop}><View style={s.avatar}><Text style={s.avatarText}>?</Text></View><View style={{ flex: 1 }}><Text style={s.anon}>Anónimo</Text><Text style={s.muted}>{post.time}</Text></View><Text style={s.topic}>{post.topic}</Text></View>
    <Text style={s.postBody}>{post.body}</Text>
    <View style={s.postActions}>
      <Pressable onPress={onLike} style={s.action}><Text style={[s.actionText, liked && { color: PURPLE }]}>{liked ? "♥" : "♡"}  {post.likes + (liked ? 1 : 0)}</Text></Pressable>
      <Text style={s.actionText}>▢  {post.comments}</Text>
      <Text style={[s.actionText, { marginLeft: "auto" }]}>Compartir ↗</Text>
    </View>
  </View>;
}

export default function App() {
  const [tab, setTab] = useState("home");
  const [posts, setPosts] = useState(postsSeed);
  const [liked, setLiked] = useState({});
  const [draft, setDraft] = useState("");
  const [category, setCategory] = useState("CONFESIÓN");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");

  const visiblePosts = useMemo(() => posts.filter(p => (p.body + p.topic).toLowerCase().includes(search.toLowerCase())), [posts, search]);
  const publish = () => {
    if (!draft.trim()) { setNotice("Escribe algo antes de publicar."); return; }
    setPosts([{ id: String(Date.now()), topic: category, time: "ahora", body: draft.trim(), likes: 0, comments: 0 }, ...posts]);
    setDraft(""); setTab("home"); setNotice("Tu publicación se ha añadido al inicio.");
  };

  const header = <View style={s.header}><View><Text style={s.brand}>SECRET <Text style={s.whisper}>🤫</Text></Text><Text style={s.tagline}>LO QUE NO DICES, AQUÍ EXISTE.</Text></View><View style={s.headerIcon}><Text style={{ color: "#E9D5FF", fontSize: 18 }}>✦</Text></View></View>;

  let content;
  if (tab === "home") content = <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
    <View style={s.hero}><Text style={s.eyebrow}>TU ESPACIO ANÓNIMO</Text><Text style={s.heroTitle}>A veces, decirlo todo{"\n"}es más fácil sin decir{"\n"}quién eres.</Text><Text style={s.heroSub}>Comparte lo que llevas dentro. Sin nombres. Sin juicios.</Text><Pressable style={s.primaryBtn} onPress={() => setTab("publish")}><Text style={s.primaryText}>Publicar anónimamente  →</Text></Pressable></View>
    <View style={s.sectionHead}><Text style={s.sectionTitle}>En SECRET ahora</Text><Text style={s.muted}>Lo que se está contando</Text></View>
    {visiblePosts.map(p => <PostCard key={p.id} post={p} liked={!!liked[p.id]} onLike={() => setLiked(v => ({ ...v, [p.id]: !v[p.id] }))} />)}
    {!visiblePosts.length && <Text style={s.muted}>No hay publicaciones que coincidan.</Text>}
  </ScrollView>;
  else if (tab === "explore") content = <ScrollView contentContainerStyle={s.content}><Text style={s.pageTitle}>Explorar</Text><Text style={s.pageSub}>Encuentra historias con las que conectar.</Text><TextInput value={search} onChangeText={setSearch} placeholder="Buscar confesiones o temas..." placeholderTextColor="#777184" style={s.search} /><View style={s.chips}>{["AMOR", "AMISTAD", "FAMILIA", "MIEDOS", "SECRETOS", "PREGUNTAS"].map(x => <Pressable key={x} onPress={() => setSearch(x)} style={s.chip}><Text style={s.chipText}>#{x}</Text></Pressable>)}</View>{visiblePosts.map(p => <PostCard key={p.id} post={p} liked={!!liked[p.id]} onLike={() => setLiked(v => ({ ...v, [p.id]: !v[p.id] }))} />)}</ScrollView>;
  else if (tab === "publish") content = <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}><ScrollView contentContainerStyle={s.content}><Text style={s.pageTitle}>Suelta lo que llevas dentro.</Text><Text style={s.pageSub}>Tu identidad no aparecerá en la publicación.</Text><Text style={s.label}>TIPO DE PUBLICACIÓN</Text><View style={s.chips}>{["CONFESIÓN", "HISTORIA", "PREGUNTA"].map(x => <Pressable key={x} onPress={() => setCategory(x)} style={[s.chip, category === x && s.chipActive]}><Text style={[s.chipText, category === x && { color: "#fff" }]}>{x}</Text></Pressable>)}</View><TextInput multiline value={draft} onChangeText={setDraft} maxLength={1000} placeholder="Escribe aquí eso que nunca te has atrevido a contar..." placeholderTextColor="#777184" style={s.composer} /><Text style={s.counter}>{draft.length}/1000</Text><Pressable style={s.primaryBtn} onPress={publish}><Text style={s.primaryText}>Publicar de forma anónima  →</Text></Pressable><Text style={s.smallNote}>Recuerda: no incluyas datos personales tuyos ni de otras personas.</Text></ScrollView></KeyboardAvoidingView>;
  else if (tab === "messages") content = <View style={s.content}><Text style={s.pageTitle}>Mensajes</Text><View style={s.empty}><Text style={s.emptyIcon}>◌</Text><Text style={s.emptyTitle}>Tu bandeja está en silencio</Text><Text style={s.pageSub}>Las conversaciones privadas llegarán en una próxima versión.</Text></View></View>;
  else content = <View style={s.content}><Text style={s.pageTitle}>Ajustes</Text><Text style={s.pageSub}>Tu espacio, tus reglas.</Text>{["Privacidad y anonimato", "Seguridad", "Publicaciones bloqueadas", "Ayuda y normas de SECRET", "Acerca de SECRET"].map(x => <Pressable key={x} style={s.setting} onPress={() => setNotice("Esta opción estará disponible en la siguiente versión.")}><Text style={s.settingText}>{x}</Text><Text style={s.muted}>›</Text></Pressable>)}<Text style={s.smallNote}>SECRET protege tu identidad pública. El anonimato no debe confundirse con impunidad: las publicaciones podrán moderarse y denunciarse.</Text></View>;

  return <SafeAreaView style={s.root}><StatusBar barStyle="light-content" backgroundColor="#09070F" />{header}{notice ? <Pressable onPress={() => setNotice("")} style={s.notice}><Text style={s.noticeText}>{notice}  ×</Text></Pressable> : null}<View style={{ flex: 1 }}>{content}</View><View style={s.nav}>{tabs.map(t => <Pressable key={t.key} onPress={() => { setTab(t.key); setNotice(""); }} style={s.navItem}><Text style={[s.navGlyph, tab === t.key && s.navSelected]}>{t.glyph}</Text><Text style={[s.navLabel, tab === t.key && s.navSelected]}>{t.label}</Text></Pressable>)}</View></SafeAreaView>;
}

const s = StyleSheet.create({
 root:{flex:1,backgroundColor:"#09070F"}, header:{paddingHorizontal:22,paddingTop:12,paddingBottom:16,flexDirection:"row",alignItems:"center",justifyContent:"space-between",borderBottomWidth:1,borderBottomColor:"#21192D"},brand:{color:"#F8F5FC",fontSize:25,fontWeight:"900",letterSpacing:2},whisper:{fontSize:17},tagline:{color:"#82788F",fontSize:9,letterSpacing:2,marginTop:3},headerIcon:{width:38,height:38,borderRadius:14,backgroundColor:"#21152F",alignItems:"center",justifyContent:"center",borderWidth:1,borderColor:"#4B2670"},
 content:{padding:20,paddingBottom:30},hero:{padding:20,borderRadius:22,backgroundColor:"#171020",borderWidth:1,borderColor:"#38204D",marginBottom:26},eyebrow:{color:"#C084FC",fontSize:10,fontWeight:"800",letterSpacing:2},heroTitle:{color:"#FBF8FF",fontSize:26,fontWeight:"800",lineHeight:34,marginTop:12},heroSub:{color:"#A79BAF",fontSize:13,lineHeight:20,marginTop:12},primaryBtn:{backgroundColor:"#9333EA",padding:15,borderRadius:13,alignItems:"center",marginTop:18},primaryText:{color:"#fff",fontWeight:"800",fontSize:13},sectionHead:{marginBottom:14},sectionTitle:{color:"#F7F1FC",fontSize:19,fontWeight:"800"},muted:{color:"#81788B",fontSize:11,marginTop:4},post:{backgroundColor:"#14101B",borderWidth:1,borderColor:"#292033",borderRadius:18,padding:15,marginBottom:12},postTop:{flexDirection:"row",alignItems:"center"},avatar:{width:35,height:35,borderRadius:13,backgroundColor:"#2A193A",alignItems:"center",justifyContent:"center",marginRight:10},avatarText:{color:"#D8B4FE",fontWeight:"900",fontSize:18},anon:{color:"#F2EAF8",fontWeight:"700",fontSize:12},topic:{color:"#C084FC",fontSize:9,fontWeight:"800",letterSpacing:1},postBody:{color:"#E5DFEA",fontSize:14,lineHeight:22,marginTop:15,marginBottom:15},postActions:{flexDirection:"row",alignItems:"center",gap:18,borderTopWidth:1,borderTopColor:"#292033",paddingTop:12},action:{},actionText:{color:"#94899D",fontSize:11},pageTitle:{color:"#FAF7FD",fontSize:27,fontWeight:"900",marginTop:8},pageSub:{color:"#9B91A4",fontSize:13,lineHeight:20,marginTop:7,marginBottom:22},search:{backgroundColor:"#17121F",borderWidth:1,borderColor:"#342641",borderRadius:13,padding:14,color:"#fff",marginBottom:16},chips:{flexDirection:"row",flexWrap:"wrap",gap:8,marginBottom:18},chip:{borderWidth:1,borderColor:"#49305D",backgroundColor:"#1B1424",paddingHorizontal:13,paddingVertical:9,borderRadius:30},chipActive:{backgroundColor:"#7130A8",borderColor:"#B66CF4"},chipText:{color:"#C9A6E7",fontSize:10,fontWeight:"800",letterSpacing:1},label:{color:"#A99DB4",fontSize:10,fontWeight:"800",letterSpacing:1,marginBottom:12},composer:{minHeight:190,textAlignVertical:"top",backgroundColor:"#15101C",borderWidth:1,borderColor:"#392849",borderRadius:17,padding:16,color:"#F8F2FC",fontSize:15,lineHeight:23},counter:{color:"#81788B",fontSize:10,textAlign:"right",marginTop:7},smallNote:{color:"#746A7D",fontSize:10,lineHeight:16,marginTop:16},empty:{alignItems:"center",paddingTop:90},emptyIcon:{fontSize:45,color:"#9B4DDA"},emptyTitle:{color:"#F5EDF9",fontWeight:"800",fontSize:17,marginTop:16},setting:{paddingVertical:17,borderBottomWidth:1,borderBottomColor:"#241C2C",flexDirection:"row",justifyContent:"space-between"},settingText:{color:"#E9E0EF",fontSize:13},nav:{height:68,borderTopWidth:1,borderTopColor:"#241B2D",backgroundColor:"#100C16",flexDirection:"row",justifyContent:"space-around",alignItems:"center",paddingBottom:5},navItem:{alignItems:"center",justifyContent:"center",minWidth:55},navGlyph:{color:"#716779",fontSize:22,fontWeight:"700"},navSelected:{color:"#C084FC"},navLabel:{color:"#716779",fontSize:9,marginTop:3},notice:{backgroundColor:"#261638",padding:10,marginHorizontal:15,marginTop:8,borderRadius:10},noticeText:{color:"#E9D5FF",fontSize:12}
});