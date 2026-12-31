/* The one dictionary for all four languages. Key: the Traditional Chinese text exactly as the code writes it.
   Columns: 繁體中文 | English | 日本語 | Deutsch
   {x}  any text, kept as it is (song names, numbers)      {x*} text that is itself in this dictionary
   {x-} any text without Chinese characters (symbols, meters)   {x~} translated when known, otherwise kept
   Add a line here for every new text; tests/i18n.test.cjs fails when one is missing. */
(global=>{
const LANGS={'zh-Hant':'繁體中文',en:'English',ja:'日本語',de:'Deutsch'};
const RAW=String.raw`
# page and header
金幣節拍器｜第二階段智慧跟拍測試版|Coin Metronome · smart beat-following test version|コインメトロノーム・スマート追従テスト版|Münz-Metronom · Testversion mit automatischem Mitlaufen
金幣節拍器|Coin Metronome|コインメトロノーム|Münz-Metronom
節拍器版本|Metronome version|メトロノームの表示|Metronom-Ansicht
語言|Language|言語|Sprache
基本|Basic|基本|Einfach
進階|Advanced|詳細|Erweitert
角色場景|Characters|キャラと背景|Figuren & Szene
配色|Colors|配色|Farben
記住的歌|Saved songs|保存した曲|Gespeicherte Lieder
記住的歌（{n}）|Saved songs ({n})|保存した曲（{n}）|Gespeicherte Lieder ({n})
還沒有記住的歌|No saved songs yet|保存した曲はまだありません|Noch keine Lieder gespeichert
記住／分享|Save / share|保存・共有|Merken / teilen
# scene
角色在風景中跟著節拍前進，點一下開始或停止|A character moves through the scenery on the beat; tap to start or stop|キャラクターが拍に合わせて進みます。タップで開始・停止|Eine Figur läuft im Takt durch die Landschaft; antippen zum Starten oder Stoppen
休息中|Resting|休憩中|Pause
散步|Strolling|散歩|Bummeln
快走|Walking fast|早歩き|Zügig gehen
健走|Power walking|ウォーキング|Stramm gehen
小跑|Jogging|小走り|Joggen
快跑|Running|ダッシュ|Rennen
全力衝刺|Full sprint|全力疾走|Vollsprint
放大場景|Bigger scene|背景を拡大|Szene vergrößern
縮小場景|Smaller scene|背景を縮小|Szene verkleinern
節拍器|Metronome|メトロノーム|Metronom
# main controls
速度 BPM（可直接輸入）|Tempo in BPM (type to change)|テンポ BPM（直接入力できます）|Tempo in BPM (direkt eintippen)
點擊數字輸入 BPM|Click the number to type a BPM|数字をクリックして BPM を入力|Zahl anklicken und BPM eingeben
速度|Tempo|テンポ|Tempo
開始|Start|スタート|Start
停止|Stop|ストップ|Stopp
播放影片|Play video|動画を再生|Video abspielen
暫停影片|Pause video|動画を一時停止|Video anhalten
跟著點 4 下|Tap 4 beats|4回タップ|4× mittippen
再點 {n} 下|{n} more taps|あと{n}回|Noch {n}× tippen
已跟上，可繼續點|In sync – keep tapping|同期中・続けてOK|Im Takt – gern weiter
節拍指示|Beat display|拍の表示|Taktanzeige
重音設定，點選格子切換強、中、弱或靜音|Accents: tap a box for strong, medium, weak or silent|アクセント設定：マスを押して強・中・弱・無音を切り替え|Betonung: Feld antippen für stark, mittel, schwach oder stumm
第 {i} 格，{w*}|Box {i}, {w*}|{i}マス目、{w*}|Feld {i}, {w*}
第 {i} 格，{w*}（僅大拍時不播放）|Box {i}, {w*} (not played with main beats only)|{i}マス目、{w*}（大きな拍のみのときは鳴りません）|Feld {i}, {w*} (stumm, wenn nur Hauptschläge klingen)
靜音|silent|無音|stumm
弱|weak|弱|schwach
中|medium|中|mittel
強|strong|強|stark
拍號|Time signature|拍子|Taktart
基本拍號|Basic time signature|基本の拍子|Einfache Taktart
進階拍號|Advanced time signature|詳細な拍子|Erweiterte Taktart
節奏分組|Beat grouping|拍のグループ|Gruppierung
主拍單位|Beat unit|拍の単位|Zählzeit
BPM 主拍音符單位|Note value counted by BPM|BPM の基準音符|Notenwert für die BPM-Angabe
細分|Subdivision|分割|Unterteilung
細分節拍|Subdivide the beat|拍の分割|Schlag unterteilen
調性|Key|調|Tonart
音色|Sound|音色|Klang
音量|Volume|音量|Lautstärke
金幣聲|Coin|コイン|Münze
木魚|Wood block|木魚|Holzblock
電子嗶聲|Electronic beep|電子音|Piepton
短促滴答|Short tick|短いクリック|Kurzes Ticken
2 拍（2/4）|2 beats (2/4)|2拍子（2/4）|2 Schläge (2/4)
3 拍（3/4）|3 beats (3/4)|3拍子（3/4）|3 Schläge (3/4)
4 拍（4/4）|4 beats (4/4)|4拍子（4/4）|4 Schläge (4/4)
2 大拍（2/2）|2 main beats (2/2)|大きく2拍（2/2）|2 Hauptschläge (2/2)
2 大拍（6/8）|2 main beats (6/8)|大きく2拍（6/8）|2 Hauptschläge (6/8)
{m-} 拍號（進階設定）|{m-} (from advanced)|{m-} 拍子（詳細設定）|{m-} (aus „Erweitert“)
自由拍|Free time|自由拍|Freies Metrum
＋ 自訂拍號|+ Custom meter|＋ カスタム拍子|+ Eigene Taktart
自訂拍號|Custom time signature|カスタム拍子|Eigene Taktart
自訂拍號分子|Custom time signature: top number|カスタム拍子の分子|Eigene Taktart: Zähler
自訂拍號分母|Custom time signature: bottom number|カスタム拍子の分母|Eigene Taktart: Nenner
每小節音符數|Notes per bar|1小節の音符数|Noten pro Takt
音符單位|Note value|音符の単位|Notenwert
套用自訂|Apply|適用|Übernehmen
2（二分）|2 (half)|2（2分）|2 (Halbe)
4（四分）|4 (quarter)|4（4分）|4 (Viertel)
8（八分）|8 (eighth)|8（8分）|8 (Achtel)
16（十六分）|16 (sixteenth)|16（16分）|16 (Sechzehntel)
32（三十二分）|32 (thirty-second)|32（32分）|32 (Zweiunddreißigstel)
全音符|Whole note|全音符|Ganze
二分音符|Half note|2分音符|Halbe
四分音符|Quarter note|4分音符|Viertel
八分音符|Eighth note|8分音符|Achtel
十六分音符|Sixteenth note|16分音符|Sechzehntel
三十二分音符|Thirty-second note|32分音符|Zweiunddreißigstel
附點二分音符|Dotted half note|付点2分音符|Punktierte Halbe
附點四分音符|Dotted quarter note|付点4分音符|Punktierte Viertel
附點八分音符|Dotted eighth note|付点8分音符|Punktierte Achtel
音符|Note|音符|Note
{s-} {u*}|{s-} {u*}|{s-} {u*}|{s-} {u*}
每分鐘 {u*} 的數量|{u*}s per minute|1分間の{u*}の数|{u*} pro Minute
只打大拍|Main beats only|大きな拍のみ|Nur Hauptschläge
每格一音（不細分）|One sound per box|1マス1音（分割なし）|Ein Ton pro Feld
每格分 {n} 下|{n} per box|1マスを{n}分割|{n} pro Feld
二等分|In two|2等分|Zweiteilig
{u*}（{n} 下／小節）|{u*} ({n} per bar)|{u*}（1小節{n}回）|{u*} ({n} pro Takt)
{u*}（{n} 下）|{u*} ({n})|{u*}（{n}回）|{u*} ({n})
三等分（{n} 下）|Triplets ({n})|3等分（{n}回）|Triolen ({n})
四等分（{n} 下）|In four ({n})|4等分（{n}回）|Vierteilig ({n})
只打大拍（{n} 下／小節）|Main beats only ({n} per bar)|大きな拍のみ（1小節{n}回）|Nur Hauptschläge ({n} pro Takt)
連續等速|steady pulse|一定の速さ|gleichmäßiger Puls
{u*} = {b-} BPM|{u*} = {b-} BPM|{u*} = {b-} BPM|{u*} = {b-} BPM
每小節 {n-} 大拍|{n-} main beats per bar|1小節に大きな拍{n-}つ|{n-} Hauptschläge pro Takt
每小節 {n-} 個 BPM 單位|{n-} BPM units per bar|1小節に BPM 単位{n-}つ|{n-} BPM-Einheiten pro Takt
{n-} 個節拍位置|{n-} clicks|クリック{n-}か所|{n-} Klicks
影片 {r-} 倍速，實際 {b-} BPM|video at {r-}×, really {b-} BPM|動画{r-}倍速、実際は {b-} BPM|Video {r-}×, tatsächlich {b-} BPM
主和弦|Tonic chord|主和音|Tonika
進階設定|Advanced settings|詳細設定|Erweiterte Einstellungen
僅用節拍器|Metronome only|メトロノームのみ|Nur Metronom
解除音樂同步，保留分析時間軸；之後可重新載入原音檔或影片|Unlink the music but keep the timeline; you can load the file or video again later|音楽との同期を解除します。タイムラインは残り、あとで音声や動画を読み込み直せます|Musik lösen, Zeitleiste behalten; Datei oder Video lässt sich später wieder laden
停止聆聽|Stop listening|聞き取りを停止|Zuhören beenden
取消分析|Cancel analysis|解析をキャンセル|Analyse abbrechen
目前保留進階節奏：{u~}|Kept from advanced: {u~}|詳細設定のリズムを保持中：{u~}|Aus „Erweitert“ übernommen: {u~}
智慧跟拍聆聽中|Smart following is listening|スマート追従が聞き取り中|Automatisches Mitlaufen hört zu
分析或錄音進行中|Analyzing or recording|解析または録音中|Analyse oder Aufnahme läuft
目前已連結 YouTube 影片|A YouTube video is linked|YouTube 動画と連携中|YouTube-Video ist verbunden
目前已載入音檔|An audio file is loaded|音声ファイルを読み込み済み|Audiodatei ist geladen
目前速度與細分過密，請降低 BPM、選較短的 BPM 音符單位或減少細分。|Too many clicks at this tempo. Lower the BPM, choose a shorter beat unit or subdivide less.|この速さでは細かすぎます。BPM を下げる、短い基準音符を選ぶ、または分割を減らしてください。|Bei diesem Tempo zu dicht. Bitte BPM senken, eine kürzere Zählzeit wählen oder weniger unterteilen.
瀏覽器擋住了聲音，請再按一次。|The browser blocked the sound. Please press again.|ブラウザが音をブロックしました。もう一度押してください。|Der Browser hat den Ton blockiert. Bitte noch einmal drücken.
瀏覽器擋住了聲音，請再按一次開始。|The browser blocked the sound. Press Start again.|ブラウザが音をブロックしました。もう一度スタートを押してください。|Der Browser hat den Ton blockiert. Bitte noch einmal Start drücken.
再按一次「開始」，節拍器才能出聲。|Press “Start” once more to let the metronome sound.|もう一度「スタート」を押すと音が出ます。|Bitte noch einmal „Start“ drücken, damit das Metronom klingt.
# tabs, songs and sync
設定|Settings|設定|Einstellungen
找歌同步|Find & sync|曲と同期|Lied & Sync
音檔錄音|File / record|音声・録音|Datei/​Mikro
分析時間軸|Timeline|タイムライン|Zeitleiste
取消|Cancel|キャンセル|Abbrechen
套用聽到的拍子|Use what was heard|聞き取った拍子を使う|Gehörtes übernehmen
減半|Halve|半分|Halbieren
加倍|Double|2倍|Verdoppeln
復原|Undo|元に戻す|Rückgängig
YouTube 連結或歌名|YouTube link or song title|YouTube リンクまたは曲名|YouTube-Link oder Liedtitel
YouTube 連結，或歌名＋歌手|YouTube link, or title + artist|YouTube リンク、または曲名＋歌手|YouTube-Link oder Titel + Interpret
載入|Load|読み込む|Laden
找歌|Find|検索|Suchen
開啟 YouTube|Open YouTube|YouTube を開く|YouTube öffnen
開啟這部影片|Open this video|この動画を開く|Dieses Video öffnen
影片速度|Video speed|動画の速度|Videotempo
0.5 倍|0.5×|0.5倍|0,5×
0.75 倍|0.75×|0.75倍|0,75×
原速|Normal|標準|Normal
1.25 倍|1.25×|1.25倍|1,25×
查歌曲資料|Look up song|曲の情報を調べる|Liedinfos suchen
關閉影片|Close video|動画を閉じる|Video schließen
智慧跟拍／樂曲時間軸|Smart following / timeline|スマート追従・タイムライン|Mitlaufen / Zeitleiste
自動聽（20 秒）|Listen for 20 seconds|自動で聞く（20秒）|Automatisch hören (20 s)
麥克風聽 20 秒|Listen with the microphone|マイクで20秒聞く|20 s per Mikrofon hören
直接聽這個分頁|Listen to this tab|このタブを直接聞く|Diesen Tab direkt hören
播放音樂時使用，會自動找出速度並對齊拍子|Use while music plays: finds the tempo and lines up the beat|音楽の再生中に使うと、テンポを見つけて拍を合わせます|Bei laufender Musik: findet das Tempo und richtet den Schlag aus
，也會推測拍號和調性|, and suggests meter and key|。拍子と調も推測します|, und schätzt Taktart und Tonart
。|.|。|.
找拍號|Find the meter|拍子を調べる|Taktart finden
只點每小節第一拍|Tap only the first beat of each bar|各小節の1拍目だけタップ|Nur die Eins jedes Takts tippen
先對好速度，再連點 3 個第一拍，就能算出一小節幾拍。|Match the tempo first, then tap three first beats to count the beats per bar.|先にテンポを合わせ、1拍目を続けて3回タップすると1小節の拍数がわかります。|Erst das Tempo anpassen, dann dreimal die Eins tippen – so werden die Schläge pro Takt gezählt.
沒對準時微調|Fine-tune the alignment|ずれているときの微調整|Feinabgleich
第一拍按這裡|Press on beat 1|1拍目で押す|Auf der Eins drücken
提早一點|A bit earlier|少し早く|Etwas früher
延後一點|A bit later|少し遅く|Etwas später
第一拍往後一拍|Move beat 1 later|1拍目を1拍後ろへ|Eins um 1 Schlag nach hinten
移動半拍|Shift half a beat|半拍ずらす|Halben Schlag schieben
YouTube 影片 {id-}|YouTube video {id-}|YouTube 動画 {id-}|YouTube-Video {id-}
正在載入影片…|Loading the video…|動画を読み込み中…|Video wird geladen …
YouTube 播放器載入失敗，請檢查網路或廣告阻擋設定，再試一次。|The YouTube player could not load. Check your connection or ad blocker and try again.|YouTube プレーヤーを読み込めませんでした。通信や広告ブロックの設定を確認して、もう一度お試しください。|Der YouTube-Player konnte nicht geladen werden. Bitte Verbindung oder Werbeblocker prüfen und erneut versuchen.
這部影片記過拍子了，按播放就會自動同步。|This video's beat is saved. Press play and it syncs by itself.|この動画の拍は保存済みです。再生すると自動で同期します。|Der Takt dieses Videos ist gespeichert. Einfach abspielen, es läuft automatisch mit.
影片好了。按播放，再跟著點 4 下。|The video is ready. Press play, then tap 4 beats.|動画の準備ができました。再生して、4回タップしてください。|Das Video ist bereit. Abspielen und 4× mittippen.
這部影片的主人不允許在其他網站播放，請換一個版本，例如歌詞版或官方音源。|The owner does not allow this video on other sites. Try another version, such as a lyric video or official audio.|この動画は他のサイトでの再生が許可されていません。歌詞動画や公式音源など別の版をお試しください。|Dieses Video darf nicht auf anderen Seiten laufen. Bitte eine andere Version wählen, z. B. Lyric-Video oder offizielles Audio.
找不到這部影片，可能已刪除或設為私人。|Video not found. It may be deleted or private.|動画が見つかりません。削除されたか非公開の可能性があります。|Video nicht gefunden. Vielleicht gelöscht oder privat.
這部影片無法播放，請檢查連結。|This video cannot play. Please check the link.|この動画は再生できません。リンクを確認してください。|Dieses Video lässt sich nicht abspielen. Bitte den Link prüfen.
請先跟著影片點 4 下。|First tap 4 beats along with the video.|先に動画に合わせて4回タップしてください。|Bitte zuerst 4× zum Video mittippen.
節拍器開始後才能微調。|Start the metronome before fine-tuning.|微調整はメトロノームを開始してから行えます。|Feinabgleich geht erst, wenn das Metronom läuft.
請先播放影片，聽到第一拍再按。|Play the video first, then press on beat 1.|先に動画を再生し、1拍目で押してください。|Erst das Video starten, dann auf der Eins drücken.
請先播放影片，再跟著點。|Play the video first, then tap along.|先に動画を再生してからタップしてください。|Erst das Video starten, dann mittippen.
請先播放影片，再按一次。|Play the video first, then press again.|先に動画を再生して、もう一度押してください。|Erst das Video starten, dann noch einmal drücken.
請先播放影片，再點每小節第一拍。|Play the video first, then tap the first beat of each bar.|先に動画を再生し、各小節の1拍目をタップしてください。|Erst das Video starten, dann die Eins jedes Takts tippen.
已重新對齊，速度也修得更準了。|Lined up again, and the tempo is more precise now.|合わせ直し、テンポもより正確になりました。|Neu ausgerichtet, das Tempo ist jetzt genauer.
已跟上。重音不在第一拍時，按「第一拍往後一拍」。|In sync. If the accent is not on beat 1, press “Move beat 1 later”.|同期しました。アクセントが1拍目にないときは「1拍目を1拍後ろへ」を押してください。|Im Takt. Liegt die Betonung nicht auf der Eins, bitte „Eins um 1 Schlag nach hinten“ drücken.
再點 {n} 個第一拍|Tap {n} more first beats|1拍目をあと{n}回|Noch {n}× die Eins
可以繼續點|You can keep tapping|続けてタップできます|Gern weiter tippen
算出來一小節約 {n} 個速度單位，無法匹配拍號。請確認主拍音符與速度後再試。|That gives about {n} beat units per bar, which fits no meter. Check the beat unit and tempo, then try again.|1小節が約{n}単位となり、合う拍子がありません。基準音符とテンポを確認してもう一度お試しください。|Das ergibt etwa {n} Zählzeiten pro Takt und passt zu keiner Taktart. Bitte Zählzeit und Tempo prüfen und erneut versuchen.
已依目前主拍單位判定為 {m}（每小節 {k} 個{u*}），第一拍也對齊了。|Meter found: {m} ({k} × {u*} per bar). Beat 1 is lined up too.|{m} と判定しました（1小節に{u*}が{k}つ）。1拍目も合わせました。|Erkannt: {m} ({k} × {u*} pro Takt). Die Eins ist ebenfalls ausgerichtet.
已套用。|Applied.|適用しました。|Übernommen.
已套用「{n=}」。|Applied “{n=}”.|「{n=}」を適用しました。|„{n=}“ übernommen.
已套用。拍號聽起來不對時，用「找拍號」再點一次。|Applied. If the meter sounds wrong, use “Find the meter” and tap again.|適用しました。拍子が合わないときは「拍子を調べる」でもう一度タップしてください。|Übernommen. Klingt die Taktart falsch, bitte mit „Taktart finden“ neu tippen.
已套用。請確認歌名對不對，再播放影片並點 4 下對齊。|Applied. Check the title, then play the video and tap 4 beats.|適用しました。曲名を確認し、動画を再生して4回タップしてください。|Übernommen. Bitte Titel prüfen, dann das Video starten und 4× mittippen.
已復原。|Undone.|元に戻しました。|Rückgängig gemacht.
已解除音樂同步，分析時間軸仍保留。|Music unlinked. The timeline is still here.|音楽との同期を解除しました。タイムラインは残っています。|Musik gelöst. Die Zeitleiste bleibt erhalten.
查不到|Not found|不明|Nicht gefunden
請先貼上連結或輸入歌名。|Paste a link or type a song title first.|リンクを貼るか曲名を入力してください。|Bitte erst einen Link einfügen oder einen Titel eingeben.
這部影片之前記過，已直接套用。|This video was saved before; its settings are applied.|この動画は保存済みのため、設定をそのまま適用しました。|Dieses Video war gespeichert; die Einstellungen sind übernommen.
正在上網查這首歌…|Looking this song up online…|この曲をネットで調べています…|Lied wird online gesucht …
只靠這個連結認不出是哪首歌。請改輸入「歌名＋歌手」再查一次，或直接按「跟著點 4 下」對齊。|The link alone does not identify the song. Type title + artist, or use “Tap 4 beats”.|リンクだけでは曲がわかりません。「曲名＋歌手」で調べるか、「4回タップ」で合わせてください。|Der Link allein verrät das Lied nicht. Bitte „Titel + Interpret“ eingeben oder „4× mittippen“ nutzen.
認出是「{n=}」，但查不到速度、拍號或調性。可以改用音檔或麥克風分析。|This is “{n=}”, but no tempo, meter or key was found. Try a file or the microphone.|「{n=}」とわかりましたが、テンポ・拍子・調は見つかりません。音声ファイルかマイクで解析できます。|Das ist „{n=}“, aber Tempo, Taktart und Tonart waren nicht zu finden. Bitte Datei oder Mikrofon nutzen.
網路資料|From the web|ネットの情報|Aus dem Netz
沿用原設定|Unchanged|元の設定のまま|Unverändert
已取消。|Cancelled.|キャンセルしました。|Abgebrochen.
已取消|Cancelled|キャンセルしました|Abgebrochen
這個畫面目前不能上網查歌。請在 claude.ai 登入後開啟，或改用音檔分析。|Song lookup is not available here. Sign in on claude.ai, or analyze a file.|この画面では曲を調べられません。claude.ai にログインして開くか、音声ファイルを解析してください。|Hier ist keine Liedsuche möglich. Bitte bei claude.ai anmelden oder eine Datei analysieren.
需要你允許這個頁面使用 Claude，才能查連結。也可以改用音檔分析。|Allow this page to use Claude to look up links, or analyze a file.|リンクを調べるには、このページに Claude の使用を許可してください。音声ファイルの解析もできます。|Zum Nachschlagen muss die Seite Claude nutzen dürfen. Alternativ eine Datei analysieren.
查詢次數暫時到上限了，請晚點再試。|The lookup limit is reached for now. Try again later.|検索回数の上限に達しました。しばらくしてからお試しください。|Das Suchlimit ist vorerst erreicht. Bitte später erneut versuchen.
這次沒有查成功，請再試一次，或改輸入歌名＋歌手。|The lookup failed. Try again, or type title + artist.|調べられませんでした。もう一度試すか、曲名＋歌手を入力してください。|Die Suche hat nicht geklappt. Bitte erneut versuchen oder Titel + Interpret eingeben.
用 Google 查{k*}|{k*} on Google|Google で{k*}を調べる|{k*} bei Google suchen
請輸入歌名或歌手。|Type a song title or artist.|曲名か歌手を入力してください。|Bitte Titel oder Interpret eingeben.
正在查歌曲資料…|Looking up the song…|曲の情報を調べています…|Liedinfos werden gesucht …
沒有速度資料|No tempo data|テンポ情報なし|Kein Tempo bekannt
沒有速度資料　{x}|No tempo data　{x}|テンポ情報なし　{x}|Kein Tempo bekannt　{x}
Deezer 資料|From Deezer|Deezer の情報|Von Deezer
專輯：{a}　發行：{d-}|Album: {a} · Released: {d-}|アルバム：{a}　発売：{d-}|Album: {a} · Erschienen: {d-}
專輯：{a}|Album: {a}|アルバム：{a}|Album: {a}
發行：{d-}|Released: {d-}|発売：{d-}|Erschienen: {d-}
已套用速度。拍號和調性可以用「自動聽」，或點下面的搜尋連結。|Tempo applied. For meter and key, use automatic listening or the search links below.|テンポを適用しました。拍子と調は「自動で聞く」か、下の検索リンクで調べられます。|Tempo übernommen. Taktart und Tonart findest du mit „Automatisch hören“ oder über die Suchlinks unten.
這首沒有速度資料，請用「跟著點 4 下」或「自動聽」。|No tempo data for this song. Use “Tap 4 beats” or automatic listening.|この曲のテンポ情報はありません。「4回タップ」か「自動で聞く」をお使いください。|Zu diesem Lied gibt es kein Tempo. Bitte „4× mittippen“ oder „Automatisch hören“ nutzen.
現在連不上歌曲資料庫，可以改用下面的搜尋連結。|The song database is not reachable. Use the search links below.|曲のデータベースに接続できません。下の検索リンクをお使いください。|Die Lieddatenbank ist nicht erreichbar. Bitte die Suchlinks unten nutzen.
請選出正確的那一首：|Pick the right song:|正しい曲を選んでください：|Bitte das richtige Lied auswählen:
找不到這首歌，可以改用下面的搜尋連結。|Song not found. Use the search links below.|曲が見つかりません。下の検索リンクをお使いください。|Lied nicht gefunden. Bitte die Suchlinks unten nutzen.
# listening and recording
上傳音檔分析|Analyze a file|音声ファイルを解析|Datei analysieren
錄 20 秒來分析|Record 20 seconds|20秒録音して解析|20 s aufnehmen
分析整首樂曲的速度與拍號變化，並可同步播放。聲音只在你的裝置上分析。|Finds tempo and meter changes in the whole piece and plays along. The sound is analyzed only on your device.|曲全体のテンポと拍子の変化を解析し、同期再生できます。音はこの端末の中だけで解析されます。|Findet Tempo- und Taktwechsel im ganzen Stück und spielt mit. Der Ton wird nur auf deinem Gerät analysiert.
開啟分析模式與時間軸|Open analysis and timeline|解析モードとタイムラインを開く|Analyse und Zeitleiste öffnen
音樂和節拍器一起播|Play music with metronome|音楽とメトロノームを同時再生|Musik mit Metronom abspielen
播放位置|Position|再生位置|Position
音樂音量|Music volume|音楽の音量|Lautstärke Musik
節拍器音量|Metronome volume|メトロノームの音量|Lautstärke Metronom
不要打斷其他 App 的音樂|Do not interrupt music from other apps|他のアプリの音楽を止めない|Musik anderer Apps nicht unterbrechen
正在解碼整個音檔…|Decoding the file…|音声ファイルを読み取り中…|Datei wird dekodiert …
已取消分析。|Analysis cancelled.|解析をキャンセルしました。|Analyse abgebrochen.
分析已取消|Analysis cancelled|解析をキャンセルしました|Analyse abgebrochen
沒有音訊可分析|There is no audio to analyze|解析できる音声がありません|Kein Ton zum Analysieren
聲音太小，聽不出來。請把音樂放大聲一點。|Too quiet to hear. Please turn the music up.|音が小さくて聞き取れません。音楽の音量を上げてください。|Zu leise. Bitte die Musik lauter stellen.
聲音太短，請使用至少 6 秒的清晰音訊。|Too short. Please use at least 6 seconds of clear sound.|短すぎます。6秒以上のはっきりした音声をお使いください。|Zu kurz. Bitte mindestens 6 Sekunden klaren Ton verwenden.
這個檔案太長了。這台裝置建議在 {n} 分鐘以內，請先剪短再試。|This file is too long. On this device, keep it under {n} minutes.|ファイルが長すぎます。この端末では{n}分以内に短くしてください。|Die Datei ist zu lang. Auf diesem Gerät bitte höchstens {n} Minuten.
這個檔案太大了（上限 {n} MB）。請先轉成 MP3 再試。|This file is too large (limit {n} MB). Convert it to MP3 first.|ファイルが大きすぎます（上限 {n} MB）。MP3 に変換してください。|Die Datei ist zu groß (höchstens {n} MB). Bitte erst in MP3 umwandeln.
無法確認這個檔案有多長，而且檔案不小，先不讀取以免記憶體不足。請轉成 MP3，或剪成 {n} 分鐘以內再試。|The length of this large file is unknown, so it was not opened to avoid running out of memory. Convert it to MP3 or cut it to under {n} minutes.|大きなファイルの長さが確認できないため、メモリ不足を避けて読み込みを中止しました。MP3 に変換するか{n}分以内に短くしてください。|Die Länge dieser großen Datei ist unbekannt; sie wurde nicht geöffnet, um Speichermangel zu vermeiden. Bitte in MP3 umwandeln oder auf höchstens {n} Minuten kürzen.
記憶體不夠，請把音檔剪短，或關掉其他分頁再試。|Not enough memory. Shorten the file or close other tabs.|メモリが足りません。音声を短くするか、他のタブを閉じてください。|Zu wenig Speicher. Bitte Datei kürzen oder andere Tabs schließen.
這個檔案讀不出聲音，請換成 MP3、WAV 或 M4A。|No sound could be read from this file. Use MP3, WAV or M4A.|このファイルは再生できません。MP3・WAV・M4A をお使いください。|Aus dieser Datei lässt sich kein Ton lesen. Bitte MP3, WAV oder M4A verwenden.
正在分析音檔…|Analyzing the file…|音声ファイルを解析中…|Datei wird analysiert …
正在開啟麥克風…|Opening the microphone…|マイクを準備中…|Mikrofon wird geöffnet …
找不到麥克風。|No microphone found.|マイクが見つかりません。|Kein Mikrofon gefunden.
找不到麥克風，請改用「跟著點 4 下」。|No microphone found. Use “Tap 4 beats” instead.|マイクが見つかりません。「4回タップ」をお使いください。|Kein Mikrofon gefunden. Bitte „4× mittippen“ nutzen.
麥克風沒有開啟。如果你剛按了允許，請再按一次；手機 App 裡可能不支援，請改用瀏覽器或音檔。|The microphone is off. If you just allowed it, press again. Inside a phone app it may not work; use a browser or a file.|マイクが使えません。許可した直後ならもう一度押してください。アプリ内では使えないことがあるため、ブラウザか音声ファイルをお使いください。|Das Mikrofon ist aus. Falls gerade erlaubt, bitte noch einmal drücken. In Handy-Apps geht es eventuell nicht; bitte Browser oder Datei nutzen.
麥克風沒有開啟。剛按了允許的話，請再按一次；還是不行就用「跟著點 4 下」。|The microphone is off. If you just allowed it, press again; otherwise use “Tap 4 beats”.|マイクが使えません。許可した直後ならもう一度押し、だめなら「4回タップ」をお使いください。|Das Mikrofon ist aus. Falls gerade erlaubt, noch einmal drücken; sonst „4× mittippen“ nutzen.
正在錄音，請播放音樂，還有 {n} 秒|Recording – play the music, {n} s left|録音中です。音楽を流してください（残り{n}秒）|Aufnahme läuft – bitte Musik spielen, noch {n} s
正在分析錄音…|Analyzing the recording…|録音を解析中…|Aufnahme wird analysiert …
錄音 {d-}|Recording {d-}|録音 {d-}|Aufnahme {d-}
請在跳出的視窗選「這個分頁」，並打開分享音訊。|In the window that opens, choose “This tab” and turn on audio sharing.|開いた画面で「このタブ」を選び、音声の共有をオンにしてください。|Im neuen Fenster „Dieser Tab“ wählen und Audiofreigabe einschalten.
沒有取得分頁聲音。可以改用麥克風，或「跟著點 4 下」。|No tab audio. Use the microphone or “Tap 4 beats”.|タブの音声を取得できませんでした。マイクか「4回タップ」をお使いください。|Kein Tab-Ton. Bitte Mikrofon oder „4× mittippen“ nutzen.
這次沒有分享到聲音。請再按一次，並打開「分享分頁音訊」。|No sound was shared. Press again and turn on “Share tab audio”.|音声が共有されませんでした。もう一度押して「タブの音声を共有」をオンにしてください。|Es wurde kein Ton geteilt. Bitte erneut drücken und „Tab-Audio teilen“ einschalten.
正在聽，請播放影片，還有 {n} 秒|Listening – play the video, {n} s left|聞き取り中です。動画を再生してください（残り{n}秒）|Es wird zugehört – bitte Video abspielen, noch {n} s
正在找拍子…|Finding the beat…|拍を探しています…|Schlag wird gesucht …
聽不出明顯的拍子。請把音樂放大聲，或改用「跟著點 4 下」。|No clear beat. Turn the music up or use “Tap 4 beats”.|はっきりした拍が聞き取れません。音量を上げるか「4回タップ」をお使いください。|Kein klarer Schlag zu hören. Bitte lauter stellen oder „4× mittippen“ nutzen.
影片停住了，請播放影片再試一次。|The video stopped. Play it and try again.|動画が止まっています。再生してもう一度お試しください。|Das Video steht. Bitte abspielen und erneut versuchen.
剛才聽到的音樂|Music just heard|さっき聞いた音楽|Eben gehörte Musik
已對齊|Lined up|調整済み|Ausgerichtet
推測|Estimate|推測|Schätzung
不太確定|Not sure|不確か|Unsicher
也可能是 {k~}|Maybe {k~}|{k~} の可能性も|Vielleicht {k~}
拍號只分辨得出 4/4、3/4、6/8、9/8。其他拍號請用「找拍號」。|Only 4/4, 3/4, 6/8 and 9/8 can be told apart. For others, use “Find the meter”.|判別できる拍子は 4/4・3/4・6/8・9/8 です。ほかは「拍子を調べる」をお使いください。|Nur 4/4, 3/4, 6/8 und 9/8 sind unterscheidbar. Sonst bitte „Taktart finden“ nutzen.
已對齊並開始。其他結果是推測的，覺得對再按套用。|Lined up and started. The rest is an estimate; apply it if it seems right.|拍を合わせて開始しました。ほかの結果は推測です。合っていれば適用してください。|Ausgerichtet und gestartet. Der Rest ist geschätzt; bei Bedarf übernehmen.
已對齊並開始。|Lined up and started.|拍を合わせて開始しました。|Ausgerichtet und gestartet.
沒有聽到分頁的聲音。請確認影片正在播放、沒有靜音，並在視窗中打開「分享分頁音訊」。|No sound from the tab. Make sure the video is playing, not muted, and “Share tab audio” is on.|タブの音が聞こえません。動画が再生中でミュートされておらず、「タブの音声を共有」がオンか確認してください。|Kein Ton vom Tab. Läuft das Video, ist es nicht stumm und „Tab-Audio teilen“ an?
聲音太小，聽不到音樂。請用喇叭播放並放大聲一點。|Too quiet. Play the music through speakers and turn it up.|音が小さくて聞こえません。スピーカーで音量を上げて流してください。|Zu leise. Bitte über Lautsprecher und lauter abspielen.
這次沒有聽成功，請再試一次，或改用「跟著點 4 下」。|Listening failed. Try again or use “Tap 4 beats”.|聞き取れませんでした。もう一度試すか「4回タップ」をお使いください。|Das Zuhören hat nicht geklappt. Bitte erneut versuchen oder „4× mittippen“ nutzen.
# characters and scene settings
角色|Character|キャラクター|Figur
探險家|Explorer|探検家|Entdecker
旅行家|Traveller|旅人|Reisende
狐狸|Fox|キツネ|Fuchs
攝影師|Photographer|写真家|Kameraprofi
星星學徒|Star apprentice|星の見習い|Sternschüler
浣熊|Raccoon|アライグマ|Waschbär
膚色或毛色|Skin or fur|肌や毛の色|Haut oder Fell
原色|Original|オリジナル|Original
杏桃|Apricot|アプリコット|Aprikose
小麥|Wheat|小麦色|Weizen
表情|Expression|表情|Gesicht
快跑時專注|Focus when fast|速いとき集中|Konzentriert bei Tempo
原本|Normal|ふつう|Normal
專注|Focused|集中|Konzentriert
同伴|Companion|お供|Begleitung
虎斑貓|Tabby cat|トラ猫|Tigerkatze
邊牧|Border collie|ボーダーコリー|Border Collie
自己走|None|ひとりで|Allein
場景|Scene|背景|Szene
河邊|Riverside|川辺|Am Fluss
中世紀街道|Medieval street|中世の街|Altstadtgasse
樹林|Forest|森|Wald
日夜跟著真實時間|Day and night follow real time|昼夜を実際の時刻に合わせる|Tag und Nacht wie in echt
時段|Time of day|時間帯|Tageszeit
清晨|Dawn|朝|Morgen
白天|Day|昼|Tag
黃昏|Dusk|夕方|Abend
夜晚|Night|夜|Nacht
天氣跟著真實世界|Weather follows the real world|天気を実際に合わせる|Wetter wie in echt
地點|Place|場所|Ort
天氣|Weather|天気|Wetter
晴天|Sunny|晴れ|Sonnig
晴|Clear|晴れ|Klar
多雲|Cloudy|くもり|Bewölkt
下雨|Rain|雨|Regen
雨|Rain|雨|Regen
雷雨|Thunderstorm|雷雨|Gewitter
下雪|Snow|雪|Schnee
雪|Snow|雪|Schnee
起霧|Fog|霧|Nebel
霧|Fog|霧|Nebel
收集金幣（關閉後改成音符和休止符）|Collect coins (off: notes and rests)|コインを集める（オフで音符と休符）|Münzen sammeln (aus: Noten und Pausen)
金幣歸零|Reset coins|コインをゼロに|Münzen auf null
再按一次，確定歸零|Press again to reset|もう一度押すとゼロに|Zum Löschen erneut drücken
已歸零|Reset|ゼロにしました|Auf null gesetzt
場景小彩蛋|Little surprises|小さなサプライズ|Kleine Überraschungen
關閉彩蛋|Off|なし|Aus
低頻|Rare|たまに|Selten
中頻|Often|ときどき|Öfter
高頻|Very often|よく|Oft
大約每隔 {a-} 秒，會在小節第一拍出現小動畫；不會發出聲音。|About every {a-} seconds a small animation appears on the first beat of a bar. It makes no sound.|およそ{a-}秒ごとに、小節の1拍目で小さなアニメーションが現れます。音は出ません。|Etwa alle {a-} Sekunden erscheint auf der ersten Zählzeit eine kleine Animation. Sie macht kein Geräusch.
彩蛋已關閉，收藏紀錄會保留。|Surprises are off. What you have found is kept.|サプライズはオフです。集めた記録は残ります。|Überraschungen sind aus. Deine Funde bleiben erhalten.
冒險收藏冊|Adventure Album|冒険図鑑|Abenteueralbum
彩蛋預覽|Preview|プレビュー|Vorschau
收藏冊頁面|Album pages|図鑑のページ|Seiten des Albums
收藏冊|Album|図鑑|Album
收集進度|Progress|進み具合|Fortschritt
已收集 {a-}|Found {a-}|発見 {a-}|Gefunden: {a-}
16 種彩蛋全部收集完成！|All 16 found!|16種類コンプリート！|Alle 16 gefunden!
篩選彩蛋|Filter surprises|絞り込み|Überraschungen filtern
全部|All|すべて|Alle
已收集|Found|発見済み|Gefunden
未收集|Not found|未発見|Noch offen
清除收藏紀錄|Clear the album|記録を消す|Album leeren
確定要清除全部收藏紀錄嗎？清除後無法復原。|Clear everything you have found? This cannot be undone.|集めた記録をすべて消しますか？元に戻せません。|Alle Funde löschen? Das lässt sich nicht rückgängig machen.
保留紀錄|Keep them|残す|Behalten
確定清除|Clear all|すべて消す|Alles löschen
回到收藏冊|Back to the album|図鑑に戻る|Zurück zum Album
上一個|Previous|前へ|Zurück
下一個|Next|次へ|Weiter
選擇彩蛋|Choose a surprise|サプライズを選ぶ|Überraschung wählen
彩蛋預覽畫面|Preview of the surprise|プレビュー画面|Vorschau der Überraschung
蝴蝶|Butterflies|ちょう|Schmetterlinge
松鼠|Squirrel|りす|Eichhörnchen
落葉|Falling leaves|落ち葉|Herbstlaub
森林精靈|Forest spirit|森の精|Waldgeist
兔子|Rabbit|うさぎ|Hase
旅人|Traveller|旅人|Wanderer
流浪貓狗|Stray cat or dog|のら猫・のら犬|Streuner
鴿子|Pigeons|はと|Tauben
鴨群|Ducks|かもの群れ|Entenschar
蜻蜓|Dragonfly|とんぼ|Libelle
流星|Shooting stars|流れ星|Sternschnuppen
水上燈籠|Floating lanterns|灯ろう流し|Laternen im Fluss
角色打招呼|A greeting|あいさつ|Ein Gruß
角色跳舞|A little dance|ダンス|Ein Tänzchen
發現寶物|Treasure|宝物発見|Schatzfund
寵物示愛|A loving pet|ペットの愛情|Tierliebe
任何場景|Any scene|どの場面でも|Jede Szene
任何天氣|Any weather|どの天気でも|Jedes Wetter
任何時段|Any time|いつでも|Jede Tageszeit
清晨到黃昏|Dawn to dusk|朝から夕方|Morgen bis Abend
其他|Also|その他|Außerdem
要開啟收集金幣|Coin collecting is on|コイン集めをオンに|Münzen sammeln ist an
要有同伴|A companion walks along|相棒と一緒に|Ein Begleiter ist dabei
場景畫面要夠高，看得到天空|The scene is tall enough to show the sky|空が見える高さの画面で|Die Szene ist hoch genug für den Himmel
出現條件|When it appears|現れる条件|Wann es erscheint
或者|or|または|oder
發現 {n-} 次|Found {n-}×|{n-}回発見|{n-}× gefunden
首次發現|First found|初めて発見|Zuerst gefunden
累積發現|Times found|発見回数|Wie oft gefunden
{n-} 次|{n-}×|{n-}回|{n-}×
還沒有收集到彩蛋。開啟彩蛋並播放節拍器，就有機會遇到。|Nothing found yet. Turn surprises on and play the metronome to meet some.|まだ何も見つけていません。サプライズをオンにしてメトロノームを鳴らすと出会えます。|Noch nichts gefunden. Schalte Überraschungen ein und lass das Metronom laufen.
全部都收集到了！|Everything is found!|すべて見つけました！|Alles gefunden!
還沒有收集到。符合下面的條件時，播放節拍器就有機會遇到。|Not found yet. Play the metronome when the conditions below are met.|まだ見つけていません。下の条件でメトロノームを鳴らすと出会えます。|Noch nicht gefunden. Lass das Metronom laufen, wenn die Bedingungen unten passen.
系統已設定減少動態效果，這裡只顯示靜態圖。|Your system asks for reduced motion, so this is a still picture.|端末が「視差効果を減らす」設定のため、静止画で表示します。|Dein System wünscht weniger Bewegung, daher siehst Du ein Standbild.
依照目前的速度與拍號播放。預覽不會計入收藏，也不影響正在播放的節拍器。|Shown at the current tempo and meter. Previews do not count as found and do not affect the metronome.|今のテンポと拍子で表示します。プレビューは記録に入らず、メトロノームにも影響しません。|Läuft im aktuellen Tempo und Takt. Die Vorschau zählt nicht als Fund und stört das Metronom nicht.
發現新彩蛋|New find|新発見|Neu entdeckt
系統已設定減少動態效果，彩蛋不會出現。|Your system asks for reduced motion, so these stay off.|端末が「視差効果を減らす」設定のため、表示されません。|Dein System wünscht weniger Bewegung, daher bleiben sie aus.
選擇地點|Choose a place|場所を選ぶ|Ort wählen
用我現在的位置|Use my location|現在地を使う|Meinen Standort nutzen
目前位置|Here|現在地|Hier
現在查不到天氣，稍後會再試。|Weather is not available now. It will try again later.|天気を取得できません。あとで再試行します。|Wetter derzeit nicht abrufbar. Es wird später erneut versucht.
沒有取得位置，可以直接選城市。|No location. Pick a city instead.|位置を取得できませんでした。都市を選んでください。|Kein Standort. Bitte eine Stadt wählen.
這個瀏覽器不能取得位置，請選城市。|This browser cannot find your location. Pick a city.|このブラウザでは位置を取得できません。都市を選んでください。|Dieser Browser kennt deinen Standort nicht. Bitte eine Stadt wählen.
這個版本查不到即時天氣，可以自己選。|Live weather is not available here; choose it yourself.|この版では実際の天気を取得できません。自分で選べます。|Hier gibt es kein echtes Wetter; bitte selbst wählen.
正在查天氣…|Checking the weather…|天気を確認中…|Wetter wird abgerufen …
選一個地點，就會顯示當地現在的天氣。|Pick a place to show its current weather.|場所を選ぶと、現地の今の天気を表示します。|Ort wählen, um das aktuelle Wetter dort zu zeigen.
天氣資料：|Weather data: |天気データ：|Wetterdaten: 
，每 30 分鐘更新。|, updated every 30 minutes.|（30分ごとに更新）|, alle 30 Minuten aktualisiert.
台北|Taipei|台北|Taipeh
新北|New Taipei|新北|Neu-Taipeh
基隆|Keelung|基隆|Keelung
桃園|Taoyuan|桃園|Taoyuan
新竹|Hsinchu|新竹|Hsinchu
苗栗|Miaoli|苗栗|Miaoli
台中|Taichung|台中|Taichung
彰化|Changhua|彰化|Changhua
南投|Nantou|南投|Nantou
雲林|Yunlin|雲林|Yunlin
嘉義|Chiayi|嘉義|Chiayi
台南|Tainan|台南|Tainan
高雄|Kaohsiung|高雄|Kaohsiung
屏東|Pingtung|屏東|Pingtung
宜蘭|Yilan|宜蘭|Yilan
花蓮|Hualien|花蓮|Hualien
台東|Taitung|台東|Taitung
澎湖|Penghu|澎湖|Penghu
金門|Kinmen|金門|Kinmen
馬祖|Matsu|馬祖|Matsu
香港|Hong Kong|香港|Hongkong
東京|Tokyo|東京|Tokio
大阪|Osaka|大阪|Osaka
首爾|Seoul|ソウル|Seoul
新加坡|Singapore|シンガポール|Singapur
吉隆坡|Kuala Lumpur|クアラルンプール|Kuala Lumpur
倫敦|London|ロンドン|London
巴黎|Paris|パリ|Paris
柏林|Berlin|ベルリン|Berlin
維也納|Vienna|ウィーン|Wien
紐約|New York|ニューヨーク|New York
洛杉磯|Los Angeles|ロサンゼルス|Los Angeles
溫哥華|Vancouver|バンクーバー|Vancouver
雪梨|Sydney|シドニー|Sydney
完成|Done|完了|Fertig
# save and share
歌名|Song title|曲名|Liedtitel
記住這首歌|Save this song|この曲を保存|Lied merken
分享給好友|Share|友だちに共有|Mit Freunden teilen
分享連結|Share link|共有リンク|Link zum Teilen
刪除這首|Delete|この曲を削除|Lied löschen
關閉|Close|閉じる|Schließen
收到分享的節拍設定|Shared metronome settings|共有されたメトロノーム設定|Geteilte Metronom-Einstellungen
套用|Apply|適用|Übernehmen
不用了|No thanks|使わない|Nein danke
附 YouTube 影片|with YouTube video|YouTube 動画付き|mit YouTube-Video
影片還沒對齊，先點 4 下再分享會更好。|The video is not lined up yet; tap 4 beats before sharing.|動画の拍がまだ合っていません。4回タップしてから共有するのがおすすめです。|Das Video ist noch nicht ausgerichtet; vor dem Teilen am besten 4× mittippen.
{b-} BPM 的歌|Song at {b-} BPM|{b-} BPM の曲|Lied mit {b-} BPM
已記住，可以在上方選單找到。|Saved. You will find it in the menu above.|保存しました。上のメニューから選べます。|Gespeichert. Du findest es oben im Menü.
已開啟分享。|Sharing opened.|共有画面を開きました。|Teilen geöffnet.
也可以直接複製上面的連結。|You can also copy the link above.|上のリンクをコピーすることもできます。|Du kannst auch den Link oben kopieren.
已複製，貼給好友或學生就可以。|Copied. Paste it to friends or students.|コピーしました。友だちや生徒に送ってください。|Kopiert. Jetzt an Freunde oder Schüler schicken.
請複製上面的連結，貼給好友或學生。|Copy the link above and send it to friends or students.|上のリンクをコピーして、友だちや生徒に送ってください。|Bitte den Link oben kopieren und verschicken.
已刪除「{n=}」。|Deleted “{n=}”.|「{n=}」を削除しました。|„{n=}“ gelöscht.
# keys
未設定|Not set|未設定|Nicht gesetzt
C 大調|C major|ハ長調|C-Dur
降 D 大調|D♭ major|変ニ長調|Des-Dur
D 大調|D major|ニ長調|D-Dur
降 E 大調|E♭ major|変ホ長調|Es-Dur
E 大調|E major|ホ長調|E-Dur
F 大調|F major|ヘ長調|F-Dur
升 F 大調|F♯ major|嬰ヘ長調|Fis-Dur
G 大調|G major|ト長調|G-Dur
降 A 大調|A♭ major|変イ長調|As-Dur
A 大調|A major|イ長調|A-Dur
降 B 大調|B♭ major|変ロ長調|B-Dur
B 大調|B major|ロ長調|H-Dur
C 小調|C minor|ハ短調|c-Moll
升 C 小調|C♯ minor|嬰ハ短調|cis-Moll
D 小調|D minor|ニ短調|d-Moll
降 E 小調|E♭ minor|変ホ短調|es-Moll
E 小調|E minor|ホ短調|e-Moll
F 小調|F minor|ヘ短調|f-Moll
升 F 小調|F♯ minor|嬰ヘ短調|fis-Moll
G 小調|G minor|ト短調|g-Moll
升 G 小調|G♯ minor|嬰ト短調|gis-Moll
A 小調|A minor|イ短調|a-Moll
降 B 小調|B♭ minor|変ロ短調|b-Moll
B 小調|B minor|ロ短調|h-Moll
# analysis in the page
尚未載入樂曲|No music loaded|曲が読み込まれていません|Noch keine Musik geladen
使用目前主畫面的固定 BPM 與拍號。|Uses the fixed BPM and meter from the main screen.|メイン画面の一定の BPM と拍子を使います。|Verwendet feste BPM und Taktart vom Hauptbildschirm.
依偵測拍點跟隨速度，已手動修正的段落優先。|Follows the detected beats; sections you corrected come first.|検出した拍に追従します。手動で直した区間を優先します。|Folgt den erkannten Schlägen; von dir korrigierte Abschnitte haben Vorrang.
依時間軸的 BPM、拍號與第一拍切換。|Switches BPM, meter and beat 1 from the timeline.|タイムラインの BPM・拍子・1拍目に従って切り替えます。|Wechselt BPM, Taktart und Eins nach der Zeitleiste.
正在聆聽外部音樂，無法跳轉。請在播放音樂的地方操作。|Listening to outside music, so jumping is not possible here. Use the player of that music.|外部の音楽を聞き取り中のため移動できません。再生している側で操作してください。|Es läuft externe Musik, Springen geht hier nicht. Bitte im jeweiligen Player bedienen.
請先載入對應影片或重新選擇音檔，再跳到指定時間。|Load the matching video or file first, then jump.|対応する動画か音声ファイルを読み込んでから移動してください。|Bitte erst das passende Video oder die Datei laden, dann springen.
時間軸已載入。播放前請載入對應的 YouTube 影片或原音檔；音檔本身未儲存。|Timeline loaded. Load the matching YouTube video or original file before playing; the audio itself is not stored.|タイムラインを読み込みました。再生前に対応する YouTube 動画か元の音声を読み込んでください（音声は保存されません）。|Zeitleiste geladen. Vor dem Abspielen bitte das passende YouTube-Video oder die Originaldatei laden; der Ton selbst wird nicht gespeichert.
已停止聆聽，資料留在時間軸。|Stopped listening. The data stays in the timeline.|聞き取りを停止しました。データはタイムラインに残ります。|Zuhören beendet. Die Daten bleiben in der Zeitleiste.
目前拍點不夠清楚，先沿用現在的速度。|The beat is not clear enough; keeping the current tempo.|拍がはっきりしないため、今のテンポを続けます。|Der Schlag ist nicht deutlich genug; das Tempo bleibt vorerst.
已偵測影片跳轉，正在重新定位拍子。|The video jumped; finding the beat again.|動画の移動を検出しました。拍を合わせ直しています。|Das Video ist gesprungen; der Schlag wird neu gesucht.
這一段使用你手動修正的 {b-} BPM・{m-}。|This section uses your correction: {b-} BPM · {m-}.|この区間は手動で直した {b-} BPM・{m-} を使います。|Dieser Abschnitt nutzt deine Korrektur: {b-} BPM · {m-}.
跟拍中|Following|追従中|Läuft mit
{m-}（拍號待確認）|{m-} (meter unconfirmed)|{m-}（拍子は要確認）|{m-} (Taktart unbestätigt)
請先完成或取消音檔／錄音分析。|Finish or cancel the current analysis first.|先に音声・録音の解析を完了するかキャンセルしてください。|Bitte erst die laufende Analyse beenden oder abbrechen.
即時聆聽|Live listening|ライブ聞き取り|Live zugehört
等待瀏覽器音訊分享權限。|Waiting for permission to share audio.|音声共有の許可を待っています。|Warte auf die Audiofreigabe des Browsers.
已停止聆聽。|Stopped listening.|聞き取りを停止しました。|Zuhören beendet.
音訊分享已結束，可再次開始。|Audio sharing ended. You can start again.|音声の共有が終了しました。もう一度開始できます。|Audiofreigabe beendet. Du kannst neu starten.
請播放影片，正在收集拍點…|Play the video; collecting beats…|動画を再生してください。拍を集めています…|Bitte Video abspielen; Schläge werden gesammelt …
正在收集拍點，未載入影片時以聆聽時間記錄。|Collecting beats. Without a video, listening time is used.|拍を集めています。動画がないときは聞き取り時間で記録します。|Schläge werden gesammelt. Ohne Video zählt die Hörzeit.
無法取得音訊，請確認分享權限或改用麥克風。|No audio. Check the sharing permission or use the microphone.|音声を取得できません。共有の許可を確認するか、マイクをお使いください。|Kein Ton. Bitte Freigabe prüfen oder Mikrofon nutzen.
正在準備完整音訊…|Preparing the audio…|音声を準備中…|Ton wird vorbereitet …
正在載入示範節拍…|Loading the demo…|デモを読み込み中…|Demo wird geladen …
套用先前載入的手動修正時間軸…|Applying the corrected timeline you loaded…|読み込んだ修正済みタイムラインを適用中…|Geladene, korrigierte Zeitleiste wird angewendet …
正在逐段找出拍點、速度與拍號…|Finding beats, tempo and meter section by section…|区間ごとに拍・テンポ・拍子を調べています…|Schläge, Tempo und Taktart werden abschnittsweise gesucht …
正在分析整首樂曲…|Analyzing the whole piece…|曲全体を解析中…|Das ganze Stück wird analysiert …
音訊估計|Estimated from audio|音声からの推定|Aus dem Ton geschätzt
請確認速度|Please check the tempo|テンポを確認してください|Bitte Tempo prüfen
音訊推測|Guessed from audio|音声からの推測|Aus dem Ton vermutet
請確認拍號|Please check the meter|拍子を確認してください|Bitte Taktart prüfen
代表片段推測|Guessed from an excerpt|一部からの推測|Aus einem Ausschnitt vermutet
未確認|Unconfirmed|未確認|Unbestätigt
已還原已編輯的時間軸；音檔保留在此裝置。|Your edited timeline is restored. The audio stays on this device.|編集済みタイムラインを復元しました。音声はこの端末に残ります。|Bearbeitete Zeitleiste wiederhergestellt. Der Ton bleibt auf diesem Gerät.
示範使用已知的段落設定，供立即測試。|The demo uses known sections, ready to try.|デモは既知の区間設定を使います。すぐに試せます。|Die Demo nutzt bekannte Abschnitte zum Ausprobieren.
完整樂曲已分析；拍號、強拍與變速位置為推測，請於時間軸修正。|The whole piece is analyzed. Meter, strong beats and tempo changes are estimates; correct them in the timeline.|曲全体を解析しました。拍子・強拍・テンポ変化の位置は推測です。タイムラインで直せます。|Das ganze Stück ist analysiert. Taktart, Betonungen und Tempowechsel sind geschätzt; bitte in der Zeitleiste korrigieren.
{n-} 個段落|{n-} sections|{n-}区間|{n-} Abschnitte
示範音訊使用已知節拍設定，請播放並觀察主畫面。|The demo uses known beats. Play it and watch the main screen.|デモは既知の拍を使います。再生してメイン画面をご覧ください。|Die Demo nutzt bekannte Schläge. Abspielen und den Hauptbildschirm ansehen.
已套用先前載入的修正時間軸。|The corrected timeline you loaded is applied.|読み込んだ修正済みタイムラインを適用しました。|Die geladene, korrigierte Zeitleiste ist aktiv.
完整分析完成。請核對低信心段落及第一拍位置。|Analysis complete. Check low-confidence sections and beat 1.|解析が完了しました。信頼度の低い区間と1拍目を確認してください。|Analyse fertig. Bitte unsichere Abschnitte und die Eins prüfen.
分析完成，請按「播放／停止」或在時間軸拖動。|Analysis complete. Press play or drag in the timeline.|解析が完了しました。再生するか、タイムラインをドラッグしてください。|Analyse fertig. Abspielen oder in der Zeitleiste ziehen.
變速／換拍示範|Tempo and meter change demo|テンポ・拍子変化のデモ|Demo: Tempo- und Taktwechsel
示範無法載入。{x~}|The demo could not load. {x~}|デモを読み込めませんでした。{x~}|Die Demo konnte nicht geladen werden. {x~}
# timeline panel
以目前設定的固定速度與拍號播放。|Plays at the fixed tempo and meter you set.|設定した一定のテンポと拍子で鳴らします。|Spielt mit dem eingestellten festen Tempo und Takt.
音檔依分析出的拍點跟拍；YouTube／外部音樂可即時聽音並更新速度。|Files follow the analyzed beats; YouTube and outside music are listened to live.|音声ファイルは解析した拍に、YouTube・外部の音楽はその場で聞き取って追従します。|Dateien folgen den erkannten Schlägen; YouTube und externe Musik werden live mitgehört.
播放時依各段的速度與拍號自動切換；可編輯段落及第一拍位置。|Switches tempo and meter section by section. You can edit sections and beat 1.|区間ごとのテンポと拍子に自動で切り替えます。区間と1拍目は編集できます。|Wechselt Tempo und Takt je Abschnitt. Abschnitte und Eins sind bearbeitbar.
時間軸須包含 1–{n-} 個有效段落。|The timeline needs 1–{n-} valid sections.|タイムラインには有効な区間が 1〜{n-} 個必要です。|Die Zeitleiste braucht 1–{n-} gültige Abschnitte.
音樂長度不正確。|The music length is not valid.|曲の長さが正しくありません。|Die Musiklänge ist ungültig.
段落有無效時間、BPM、拍號或主拍單位。|A section has an invalid time, BPM, meter or beat unit.|区間の時刻・BPM・拍子・単位に無効な値があります。|Ein Abschnitt hat ungültige Zeit, BPM, Taktart oder Zählzeit.
段落起點重複，請調整後再試。|Two sections start at the same time. Change one and try again.|区間の開始位置が重複しています。調整してください。|Zwei Abschnitte beginnen gleichzeitig. Bitte ändern und erneut versuchen.
未知|unknown|不明|unbekannt
較高|high|高め|hoch
中等|medium|中くらい|mittel
需核對|please check|要確認|bitte prüfen
RhythmMapUI: 找不到 #map-ui|RhythmMapUI: #map-ui not found|RhythmMapUI: #map-ui が見つかりません|RhythmMapUI: #map-ui nicht gefunden
分析模式|Mode|モード|Modus
固定節拍|Fixed beat|一定テンポ|Festes Tempo
智慧跟拍|Smart following|スマート追従|Mitlaufen
樂曲段落|Song sections|曲の区間|Abschnitte
即時跟拍|Live following|ライブ追従|Live mitlaufen
分頁音訊跟拍|Follow tab audio|タブの音声に追従|Tab-Ton folgen
麥克風跟拍|Follow microphone|マイクで追従|Mikrofon folgen
停止跟拍|Stop following|追従を停止|Mitlaufen beenden
取消等待|Cancel|待機をやめる|Abbrechen
偵測時節拍器靜音|Mute metronome while listening|検出中はメトロノームを消音|Metronom beim Zuhören stumm
選擇播放音樂的分頁並分享音訊，或使用麥克風。瀏覽器可能需要授權；同分頁靜音可避免自己的節拍聲干擾分析。|Share the audio of the tab that plays music, or use the microphone. The browser may ask for permission. Muting keeps the metronome's own clicks out of the analysis.|音楽を再生しているタブの音声を共有するか、マイクを使います。許可が必要な場合があります。消音すると自分のクリック音が解析に混ざりません。|Ton des Musik-Tabs teilen oder Mikrofon nutzen. Der Browser fragt eventuell nach. Stummschalten verhindert, dass die eigenen Klicks die Analyse stören.
分析進度|Analysis progress|解析の進み具合|Analysefortschritt
節拍時間軸|Beat timeline|拍のタイムライン|Takt-Zeitleiste
播放／暫停|Play / pause|再生・停止|Start / Pause
控制目前音檔或 YouTube 播放|Controls the current file or YouTube video|音声ファイルまたは YouTube の再生を操作します|Steuert die aktuelle Datei oder YouTube
播放位置 {t-}|Position {t-}|再生位置 {t-}|Position {t-}
尚無時間軸|No timeline yet|タイムラインなし|Keine Zeitleiste
尚未分析音檔，或匯入已儲存的時間軸。|Nothing analyzed yet. You can also import a saved timeline.|まだ解析していません。保存したタイムラインの読み込みもできます。|Noch nichts analysiert. Du kannst auch eine Zeitleiste importieren.
音樂段落，可點選跳轉|Music sections; select to jump|曲の区間。選ぶと移動します|Musikabschnitte; antippen zum Springen
長度代表各段持續時間；圖塊高度反映速度。|Width shows duration, height shows tempo.|幅は長さ、高さはテンポを表します。|Breite = Dauer, Höhe = Tempo.
在播放處新增段落|Add section here|再生位置に区間を追加|Abschnitt hier einfügen
清除時間軸|Clear timeline|タイムラインを消去|Zeitleiste leeren
只會清除目前的編輯畫面，不會刪除已儲存的時間軸。確定清除？|This clears only the current view, not saved timelines. Clear it?|編集中の画面だけを消去します。保存済みのタイムラインは消えません。消去しますか？|Leert nur die aktuelle Ansicht, gespeicherte Zeitleisten bleiben. Wirklich leeren?
已清除目前時間軸。|Timeline cleared.|タイムラインを消去しました。|Zeitleiste geleert.
請在「音檔錄音」上傳音樂，或載入一份測試時間軸。|Upload music under “File / record”, or load a sample.|「音声・録音」で音楽を読み込むか、サンプルをお使いください。|Musik unter „Datei/Mikro“ laden oder ein Beispiel öffnen.
載入測試範例|Load sample|サンプルを読み込む|Beispiel laden
可編輯段落|Editable sections|編集できる区間|Bearbeitbare Abschnitte
上一頁|Previous|前へ|Zurück
下一頁|Next|次へ|Weiter
{a-}／{b-} 頁|Page {a-} of {b-}|{a-}／{b-} ページ|Seite {a-} von {b-}
編輯段落時，可指定起點、BPM、拍號及第一拍位置；手動段落會優先使用修正值。拍號辨識是推測，請以實際聆聽核對。|Edit start, BPM, meter and beat 1 of each section; your corrections always win. The detected meter is an estimate, so check it by ear.|区間の開始・BPM・拍子・1拍目を編集でき、手動の値が優先されます。拍子は推測なので、耳で確認してください。|Beginn, BPM, Taktart und Eins sind je Abschnitt änderbar; deine Korrekturen haben Vorrang. Die erkannte Taktart ist geschätzt, bitte nach Gehör prüfen.
儲存時間軸|Save timeline|タイムラインを保存|Zeitleiste speichern
名稱|Name|名前|Name
例如：練習曲版本 1|e.g. Étude, version 1|例：練習曲 バージョン1|z. B. Etüde, Version 1
儲存到本機|Save here|この端末に保存|Lokal speichern
匯出 JSON|Export JSON|JSON を書き出す|JSON exportieren
已儲存|Saved|保存済み|Gespeichert
已儲存時間軸|Saved timelines|保存済みタイムライン|Gespeicherte Zeitleisten
刪除|Delete|削除|Löschen
匯入 JSON|Import JSON|JSON を読み込む|JSON importieren
時間軸保存在目前瀏覽器；更名可另存版本，匯出 JSON 可備份。檔案不包含音樂，重新開啟時請載入原來的音檔或影片。|Timelines are stored in this browser. Rename to keep another version; export JSON as a backup. The music is not included, so load the original file or video again.|タイムラインはこのブラウザに保存されます。名前を変えると別の版として保存でき、JSON でバックアップできます。音楽は含まれないため、開くときは元の音声か動画を読み込んでください。|Zeitleisten liegen in diesem Browser. Umbenennen legt eine weitere Version an, JSON dient als Sicherung. Die Musik ist nicht enthalten; bitte Originaldatei oder Video neu laden.
正在請求音訊使用權限…|Asking for permission to use audio…|音声の使用許可を求めています…|Audiofreigabe wird angefragt …
無法開始即時跟拍。|Live following could not start.|ライブ追従を開始できません。|Live-Mitlaufen konnte nicht starten.
即時跟拍尚未連接。|Live following is not connected.|ライブ追従は接続されていません。|Live-Mitlaufen ist nicht verbunden.
等待音訊分享…|Waiting for shared audio…|音声の共有を待っています…|Warte auf geteilten Ton …
正在跟拍|Following|追従中|Läuft mit
尚未開始|Not started|未開始|Nicht gestartet
第 {i-} 段|Section {i-}|区間{i-}|Abschnitt {i-}
第 {i-} 段起點|Section {i-}: start|区間{i-}の開始|Abschnitt {i-}: Beginn
第 {i-} 段 BPM|Section {i-}: BPM|区間{i-}の BPM|Abschnitt {i-}: BPM
第 {i-} 段拍號|Section {i-}: meter|区間{i-}の拍子|Abschnitt {i-}: Taktart
第 {i-} 段主拍單位|Section {i-}: beat unit|区間{i-}の拍の単位|Abschnitt {i-}: Zählzeit
第 {i-} 段第一拍位置|Section {i-}: beat 1|区間{i-}の1拍目の位置|Abschnitt {i-}: Eins
第 {i-} 段 {t-}，{b-} BPM，{m-}|Section {i-} at {t-}, {b-} BPM, {m-}|区間{i-} {t-}、{b-} BPM、{m-}|Abschnitt {i-} bei {t-}, {b-} BPM, {m-}
{n-} 段|{n-} sections|{n-}区間|{n-} Abschnitte
第一段起點固定為 0 秒。|The first section always starts at 0 seconds.|最初の区間は 0 秒から始まります。|Der erste Abschnitt beginnt immer bei 0 Sekunden.
段落起點必須位在前後段落之間。|The start must lie between the neighbouring sections.|開始位置は前後の区間の間にしてください。|Der Beginn muss zwischen den Nachbarabschnitten liegen.
BPM 必須介於 20–300。|BPM must be between 20 and 300.|BPM は 20〜300 にしてください。|BPM muss zwischen 20 und 300 liegen.
拍號請輸入 1–16／2、4、8、16、32，例如 7/8；或 free。|Enter a meter of 1–16 over 2, 4, 8, 16 or 32, such as 7/8, or free.|拍子は 1〜16／2・4・8・16・32 の形（例：7/8）か free で入力してください。|Taktart als 1–16 über 2, 4, 8, 16 oder 32 eingeben, z. B. 7/8, oder free.
主拍音符單位不正確。|The beat unit is not valid.|拍の単位が正しくありません。|Die Zählzeit ist ungültig.
第一拍時間必須在本段之內。|Beat 1 must lie inside this section.|1拍目はこの区間の中にしてください。|Die Eins muss in diesem Abschnitt liegen.
已套用手動修正，可儲存本次時間軸。|Correction applied. You can save this timeline.|手動の修正を適用しました。タイムラインを保存できます。|Korrektur übernommen. Die Zeitleiste lässt sich speichern.
第一段不可刪除，可直接修改速度與拍號。|The first section cannot be removed; change its tempo and meter instead.|最初の区間は削除できません。テンポと拍子を直接変更してください。|Der erste Abschnitt ist nicht löschbar; bitte Tempo und Taktart ändern.
段落已合併至前一段。|Merged into the previous section.|前の区間に結合しました。|Mit dem vorherigen Abschnitt verbunden.
請先上傳音檔、載入 YouTube 或測試範例，再新增段落。|Load a file, a YouTube video or the sample before adding sections.|音声ファイル・YouTube・サンプルを読み込んでから区間を追加してください。|Bitte erst Datei, YouTube oder Beispiel laden, dann Abschnitte einfügen.
播放位置需在音樂開始與結束之間。|The position must be between the start and end of the music.|再生位置は曲の途中にしてください。|Die Position muss innerhalb der Musik liegen.
此處已有段落起點。|A section already starts here.|ここにはすでに区間の開始があります。|Hier beginnt schon ein Abschnitt.
時間軸段落數已達上限。|The timeline has the maximum number of sections.|区間の数が上限に達しました。|Die Höchstzahl an Abschnitten ist erreicht.
已在 {t-} 新增段落。|Section added at {t-}.|{t-} に区間を追加しました。|Abschnitt bei {t-} eingefügt.
手動修正|Corrected by you|手動で修正|Von dir korrigiert
尚未聆聽，暫用鄰近速度|Not heard yet; uses nearby tempo|未聞き取り・近くのテンポを仮使用|Noch nicht gehört; Tempo von nebenan
靜音，沿用鄰近速度|Silence; uses nearby tempo|無音のため近くのテンポを使用|Stille; Tempo von nebenan
靜音，沿用原本的速度|Silence; your tempo is kept|無音のため元のテンポのまま|Stille; Tempo bleibt
聽不到拍點，沿用原本的速度|No beat heard; your tempo is kept|拍が聞こえないため元のテンポのまま|Kein Schlag hörbar; Tempo bleibt
這個音檔聽不出可靠的拍點。|No reliable beat was heard in this file.|このファイルからは確かな拍を聞き取れませんでした。|In dieser Datei war kein verlässlicher Schlag zu hören.
聽不出可靠的拍點，已保留原本的速度與拍號。|No reliable beat was heard; your tempo and meter are kept.|確かな拍を聞き取れなかったため、元のテンポと拍子のままです。|Kein verlässlicher Schlag zu hören; Tempo und Taktart bleiben, wie sie waren.
聽不出可靠的拍點，已保留原本的速度與拍號。可以自己設定，或換一段清楚一點的音樂。|No reliable beat was heard; your tempo and meter are kept. Set them yourself, or try music with a clearer beat.|確かな拍を聞き取れなかったため、元のテンポと拍子のままです。自分で設定するか、拍のはっきりした音楽で試してください。|Kein verlässlicher Schlag zu hören; Tempo und Taktart bleiben. Bitte selbst einstellen oder deutlichere Musik versuchen.
已記住。清單裡已有另一首「{n=}」，這首存成「{m=}」。|Saved. Your list already has another song called “{n=}”, so this one is saved as “{m=}”.|保存しました。一覧に別の曲「{n=}」があるため、この曲は「{m=}」として保存しました。|Gespeichert. In Ihrer Liste gibt es schon ein anderes Lied „{n=}“, deshalb heißt dieses „{m=}“.
清單裡另一首「{n=}」沒有更動。|The other song called “{n=}” in your list was not changed.|一覧にある別の曲「{n=}」は変更していません。|Das andere Lied „{n=}“ in Ihrer Liste bleibt unverändert.
聽不到拍點，沿用鄰近速度|No beat heard; uses nearby tempo|拍が聞こえず近くのテンポを使用|Kein Schlag hörbar; Tempo von nebenan
速度信心 {c*}|tempo confidence {c*}|テンポの信頼度：{c*}|Tempo-Sicherheit: {c*}
拍號待確認|meter unconfirmed|拍子は要確認|Taktart unbestätigt
拍號 {c*}|meter {c*}|拍子：{c*}|Taktart: {c*}
跳至|Go to|移動|Springen
合併|Merge|結合|Verbinden
移除此段，併入前一段|Remove this section and merge it into the previous one|この区間を削除して前の区間に結合|Abschnitt entfernen und mit dem vorherigen verbinden
起點（秒）|Start (s)|開始（秒）|Beginn (s)
第一拍位置（秒）|Beat 1 at (s)|1拍目の位置（秒）|Eins bei (s)
未命名時間軸|Untitled timeline|無題のタイムライン|Unbenannte Zeitleiste
未儲存|not saved|未保存|nicht gespeichert
尚未建立音樂時間軸。|No timeline yet.|タイムラインはまだありません。|Noch keine Zeitleiste.
無法讀取本機儲存；仍可使用 JSON 匯入。|Local storage cannot be read; JSON import still works.|端末の保存データを読めません。JSON の読み込みは使えます。|Lokaler Speicher nicht lesbar; JSON-Import geht weiterhin.
請選擇時間軸|Choose a timeline|タイムラインを選択|Zeitleiste wählen
沒有已儲存的時間軸|No saved timelines|保存済みタイムラインなし|Keine gespeicherten Zeitleisten
本機儲存空間不足或不可用，請改用匯出 JSON 備份。|Local storage is full or unavailable. Export JSON as a backup.|端末の保存領域が足りないか使えません。JSON の書き出しでバックアップしてください。|Lokaler Speicher voll oder nicht verfügbar. Bitte als JSON exportieren.
本機最多保留 {n-} 份時間軸。請先匯出備份並手動刪除不需要的記錄。|At most {n-} timelines can be kept here. Export a backup and delete some first.|保存できるタイムラインは{n-}件までです。書き出してから不要なものを削除してください。|Hier passen höchstens {n-} Zeitleisten. Bitte sichern und nicht mehr benötigte löschen.
已儲存「{n=}」。|Saved “{n=}”.|「{n=}」を保存しました。|„{n=}“ gespeichert.
已載入「{n=}」。如需跟原音樂同步，請開啟對應的來源。|Loaded “{n=}”. Open its music to sync.|「{n=}」を読み込みました。同期するには元の音楽を開いてください。|„{n=}“ geladen. Zum Synchronisieren bitte die passende Musik öffnen.
此時間軸無法讀取：{x~}|This timeline cannot be read: {x~}|タイムラインを読み込めません：{x~}|Zeitleiste nicht lesbar: {x~}
刪除已儲存的「{n=}」？|Delete the saved “{n=}”?|保存した「{n=}」を削除しますか？|Gespeicherte „{n=}“ löschen?
已刪除儲存記錄；目前編輯中的時間軸不受影響。|Saved copy deleted. The timeline you are editing is unchanged.|保存データを削除しました。編集中のタイムラインはそのままです。|Gespeicherte Kopie gelöscht. Die geöffnete Zeitleiste bleibt unverändert.
已準備時間軸 JSON 下載。|The JSON download is ready.|JSON のダウンロードを準備しました。|JSON-Download ist bereit.
無法建立下載檔：{x~}|The download could not be created: {x~}|ダウンロードファイルを作成できません：{x~}|Download konnte nicht erstellt werden: {x~}
未知錯誤|unknown error|不明なエラー|unbekannter Fehler
時間軸檔案過大（25 MB 上限）。|The timeline file is too large (limit 25 MB).|タイムラインのファイルが大きすぎます（上限 25 MB）。|Die Datei ist zu groß (höchstens 25 MB).
不是支援的節拍時間軸 JSON 格式。|This is not a supported timeline JSON file.|対応しているタイムライン JSON ではありません。|Kein unterstütztes Zeitleisten-JSON.
已匯入時間軸。請儲存或載入相符的音樂來源。|Timeline imported. Save it or load the matching music.|タイムラインを読み込みました。保存するか、対応する音楽を読み込んでください。|Zeitleiste importiert. Bitte speichern oder passende Musik laden.
匯入失敗：{x~}|Import failed: {x~}|読み込みに失敗しました：{x~}|Import fehlgeschlagen: {x~}
格式錯誤|wrong format|形式エラー|falsches Format
# color dialog
跟隨系統|Follow system|システムに合わせる|Wie System
經典金幣|Classic coin|クラシックコイン|Klassische Münze
夜幕星空|Starry night|星空の夜|Sternennacht
森林薄荷|Forest mint|森のミント|Waldminze
晴日藍天|Blue sky|青空|Blauer Himmel
粉紅櫻花|Cherry blossom|さくら|Kirschblüte
暖橘夕陽|Orange sunset|夕焼け|Abendrot
預設配色|Color presets|プリセット配色|Farbvorlagen
自訂配色|Custom colors|カスタム配色|Eigene Farben
自訂背景顏色|Custom background color|背景色を選ぶ|Eigene Hintergrundfarbe
自訂按鈕顏色|Custom button color|ボタンの色を選ぶ|Eigene Tastenfarbe
頁面配色|Page colors|ページの配色|Seitenfarben
只調整操作介面，保留角色與場景的原有色彩。|Changes only the controls. Characters and scenery keep their colors.|操作画面だけを変更します。キャラクターと背景の色はそのままです。|Ändert nur die Bedienoberfläche. Figuren und Szene behalten ihre Farben.
背景顏色|Background|背景の色|Hintergrund
按鈕顏色|Buttons|ボタンの色|Tasten
套用自訂配色|Apply custom colors|カスタム配色を適用|Eigene Farben anwenden
回復預設|Reset|初期設定に戻す|Zurücksetzen
已套用，並記住於這個瀏覽器。|Applied and remembered in this browser.|適用し、このブラウザに保存しました。|Übernommen und in diesem Browser gemerkt.
已套用，瀏覽器不允許儲存，重新整理後可能恢復預設。|Applied, but the browser does not allow saving; it may reset after reloading.|適用しましたが、ブラウザに保存できないため、再読み込みで元に戻ることがあります。|Übernommen, aber der Browser erlaubt kein Speichern; nach dem Neuladen evtl. zurückgesetzt.
配色會記住於這個瀏覽器。|Colors are remembered in this browser.|配色はこのブラウザに保存されます。|Farben werden in diesem Browser gemerkt.
# live following
已停止即時跟拍。|Live following stopped.|ライブ追従を停止しました。|Live-Mitlaufen beendet.
沒有取得分頁聲音。請重新選擇播放 YouTube 的分頁，並開啟「分享分頁音訊」。|No tab audio. Choose the YouTube tab again and turn on “Share tab audio”.|タブの音声を取得できませんでした。YouTube のタブを選び直し、「タブの音声を共有」をオンにしてください。|Kein Tab-Ton. Bitte den YouTube-Tab erneut wählen und „Tab-Audio teilen“ einschalten.
這個瀏覽器不支援分享分頁音訊。可改用麥克風跟拍。|This browser cannot share tab audio. Use the microphone instead.|このブラウザはタブの音声共有に対応していません。マイクで追従できます。|Dieser Browser kann keinen Tab-Ton teilen. Bitte Mikrofon nutzen.
這個環境不支援麥克風。請使用 HTTPS 瀏覽器。|The microphone is not available here. Use a browser over HTTPS.|この環境ではマイクを使えません。HTTPS のブラウザをお使いください。|Mikrofon hier nicht verfügbar. Bitte einen Browser über HTTPS nutzen.
無法啟動音訊分析。請確認瀏覽器允許聲音，並再次按下開始跟拍。|Audio analysis could not start. Allow sound in the browser and press follow again.|音声解析を開始できません。ブラウザで音を許可し、もう一度追従を押してください。|Audioanalyse konnte nicht starten. Bitte Ton im Browser erlauben und erneut drücken.
尚未授權分頁音訊，跟拍未啟動。|Tab audio was not allowed, so following did not start.|タブの音声が許可されていないため、追従は始まっていません。|Tab-Ton nicht erlaubt, Mitlaufen nicht gestartet.
尚未授權麥克風，跟拍未啟動。|The microphone was not allowed, so following did not start.|マイクが許可されていないため、追従は始まっていません。|Mikrofon nicht erlaubt, Mitlaufen nicht gestartet.
找不到可分享的分頁聲音。|No tab audio to share was found.|共有できるタブの音声が見つかりません。|Kein Tab-Ton zum Teilen gefunden.
音訊裝置正在使用或無法讀取，請關閉其他錄音程式再試。|The audio device is busy. Close other recording apps and try again.|音声デバイスが使用中か読み取れません。他の録音アプリを閉じてお試しください。|Audiogerät belegt oder nicht lesbar. Bitte andere Aufnahmeprogramme schließen.
無法啟動即時跟拍：{x~}|Live following could not start: {x~}|ライブ追従を開始できません：{x~}|Live-Mitlaufen konnte nicht starten: {x~}
請再試一次|please try again|もう一度お試しください|bitte erneut versuchen
音訊分享已結束。|Audio sharing ended.|音声の共有が終了しました。|Audiofreigabe beendet.
節拍分析模組尚未載入。|The beat analysis is not loaded yet.|拍の解析モジュールが読み込まれていません。|Die Taktanalyse ist noch nicht geladen.
聲音中斷過，正在重新聆聽。|The sound was interrupted; listening again.|音が途切れたため、聞き取り直しています。|Der Ton war unterbrochen; es wird neu zugehört.
等待音訊；請確認影片正在播放且沒有靜音。|Waiting for sound. Is the video playing and not muted?|音声を待っています。動画が再生中でミュートされていないか確認してください。|Warte auf Ton. Läuft das Video und ist es nicht stumm?
正在建立節拍模型，已聽取 {n-} 秒。|Learning the beat; {n-} s heard.|拍を学習中です（{n-}秒聞き取り済み）。|Der Takt wird erfasst; {n-} s gehört.
暫時聽不到明顯聲音，等待下一段音訊。|Nothing audible right now; waiting for more.|今ははっきりした音が聞こえません。続きを待っています。|Gerade kein deutlicher Ton; warte auf mehr.
上一段分析已過時，將使用最新音訊。|The last analysis is out of date; using the newest sound.|前の解析は古くなったため、最新の音声を使います。|Die letzte Analyse ist veraltet; es zählt der neueste Ton.
目前拍點不明顯；繼續聆聽，不任意更改節拍。|The beat is unclear; still listening and keeping the tempo.|拍がはっきりしません。テンポを変えずに聞き続けます。|Der Schlag ist undeutlich; es wird weiter zugehört, das Tempo bleibt.
持續跟拍：{b-} BPM，等候下一次更新。|Following: {b-} BPM, waiting for the next update.|追従中：{b-} BPM。次の更新を待っています。|Läuft mit: {b-} BPM, nächste Aktualisierung folgt.
持續跟拍：{b-} BPM • 拍號推測 {m-}，等候下一次更新。|Following: {b-} BPM • meter probably {m-}, waiting for the next update.|追従中：{b-} BPM • 拍子は {m-} と推測。次の更新を待っています。|Läuft mit: {b-} BPM • Taktart wohl {m-}, nächste Aktualisierung folgt.
這一段無法辨識，會繼續聆聽。|This part was not recognized; still listening.|この部分は認識できませんでした。聞き取りを続けます。|Dieser Teil wurde nicht erkannt; es wird weiter zugehört.
無法建立音訊處理節點。|The audio processor could not be created.|音声処理を作成できません。|Audioverarbeitung konnte nicht erstellt werden.
請選擇播放 YouTube 的分頁並開啟「分享分頁音訊」。|Choose the YouTube tab and turn on “Share tab audio”.|YouTube を再生しているタブを選び、「タブの音声を共有」をオンにしてください。|Bitte den YouTube-Tab wählen und „Tab-Audio teilen“ einschalten.
{t*} {n-}%|{t*} {n-}%|{t*} {n-}%|{t*} {n-} %
請允許使用麥克風。|Please allow the microphone.|マイクの使用を許可してください。|Bitte das Mikrofon erlauben.
不支援音訊擷取|Audio capture is not supported|音声の取り込みに対応していません|Tonaufnahme wird nicht unterstützt
此環境沒有 Web Audio。|Web Audio is not available here.|この環境では Web Audio を使えません。|Web Audio ist hier nicht verfügbar.
分享來源沒有音軌。|The shared source has no audio.|共有元に音声がありません。|Die geteilte Quelle hat keinen Ton.
已啟動即時跟拍，正在分析前 {n-} 秒。|Live following started; analyzing the first {n-} s.|ライブ追従を開始しました。最初の{n-}秒を解析しています。|Live-Mitlaufen gestartet; die ersten {n-} s werden analysiert.
播放位置已變更，正在重新聆聽節拍。|The position changed; listening for the beat again.|再生位置が変わったため、拍を聞き直しています。|Position geändert; der Schlag wird neu gehört.
`;
/* Names the page gives by itself, in exactly the form it writes them. Any other song or file name was typed by
   a person and is never looked up: „錄音 ABC“ is not one of the page's recordings. */
const NAMES=['尚未載入樂曲','即時聆聽','變速／換拍示範','剛才聽到的音樂','未命名時間軸',
  ['YouTube 影片 {id-}',/^YouTube 影片 ([\w-]{11})$/],['錄音 {d-}',/^錄音 (\d{1,2}\/\d{1,2} \d{2}:\d{2})$/],['{b-} BPM 的歌',/^(\d{2,3}) BPM 的歌$/]];
/* Texts that only the program or a search engine reads. */
const INTERNAL=['time signature 拍號','key 調性'];
const rows=RAW.split('\n').filter(l=>l&&l[0]!=='#').map(l=>l.split('|'));
const api={LANGS,NAMES,INTERNAL,rows};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else global.I18nDict=api;
})(typeof globalThis!=='undefined'?globalThis:this);
