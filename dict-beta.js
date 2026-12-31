/* Texts that only the beta has, in the four languages: 繁體中文 | English | 日本語 | Deutsch  (rules: shared/i18n-dict.js) */
(global=>{
const RAW=String.raw`
金幣節拍器（公測版）|Coin Metronome (public beta)|コインメトロノーム（公開ベータ版）|Münz-Metronom (öffentliche Beta)
公測版|Beta|ベータ版|Beta
給我回饋|Feedback|感想を送る|Feedback
加入主畫面|Add to home screen|ホーム画面に追加|Zum Startbildschirm
有新版本可以用。|A new version is ready.|新しいバージョンがあります。|Eine neue Version ist da.
更新|Update|更新|Aktualisieren
全螢幕|Full screen|全画面|Vollbild
離開全螢幕|Exit full screen|全画面を終了|Vollbild beenden
設定|Settings|設定|Mehr
收起|Less|閉じる|Weniger
設定和收藏只存在這台裝置。|Settings and your album stay on this device.|設定とアルバムはこの端末にだけ保存されます。|Einstellungen und Album bleiben auf diesem Gerät.
點圖示就能打開，和 App 一樣是全螢幕|Opens from its icon, full screen like an app|アイコンから開けて、アプリのように全画面で使えます|Öffnet über das Symbol im Vollbild wie eine App
沒有網路也能練習|Works without internet|ネットがなくても練習できます|Funktioniert auch ohne Internet
不用到商店下載，隨時可以刪除|No app store needed; remove it any time|ストアは不要、いつでも削除できます|Ohne App Store, jederzeit wieder löschbar
你正在 {a-} 裡面看這個網頁。請先用 {b-} 開啟，才能加入主畫面。|You are viewing this page inside {a-}. Open it in {b-} first to add it to your home screen.|いま {a-} の中でこのページを見ています。ホーム画面に追加するには、先に {b-} で開いてください。|Du siehst diese Seite in {a-}. Öffne sie zuerst in {b-}, um sie zum Startbildschirm hinzuzufügen.
用瀏覽器開啟|Open in browser|ブラウザで開く|Im Browser öffnen
複製網址|Copy link|リンクをコピー|Link kopieren
已複製網址，貼到瀏覽器就能開啟。|Link copied. Paste it into your browser.|リンクをコピーしました。ブラウザに貼り付けて開いてください。|Link kopiert. Füge ihn im Browser ein.
無法自動複製。網址是：{u-}|Could not copy it. The address is: {u-}|自動でコピーできません。アドレス：{u-}|Kopieren nicht möglich. Die Adresse lautet: {u-}
現在安裝|Install now|今すぐインストール|Jetzt installieren
你的裝置|Your device|お使いの端末|Dein Gerät
電腦|Computer|パソコン|Computer
用 Safari 開啟這個網頁，點「分享」。看不到時，先點「⋯」。|Open this page in Safari and tap Share. If you don’t see it, tap “⋯” first.|Safari でこのページを開き、「共有」をタップします。見えないときは先に「⋯」をタップします。|Öffne diese Seite in Safari und tippe auf „Teilen“. Falls es fehlt, tippe zuerst auf „⋯“.
往下滑，選「加入主畫面」。|Scroll down and choose “Add to Home Screen”.|下にスクロールして「ホーム画面に追加」を選びます。|Scrolle nach unten und wähle „Zum Home-Bildschirm“.
點右上角的「加入」就完成了。|Tap “Add” at the top right. Done.|右上の「追加」をタップすれば完成です。|Tippe oben rechts auf „Hinzufügen“. Fertig.
從主畫面打開的是獨立的一份，金幣和收藏冊會從頭開始收集。|The home screen version is separate: coins and album start from zero there.|ホーム画面から開くと別のデータになり、コインとアルバムは最初から集めます。|Die Version auf dem Startbildschirm ist getrennt: Münzen und Album beginnen dort bei null.
用 Chrome 開啟這個網頁，點右上角的「⋮」。|Open this page in Chrome and tap “⋮” at the top right.|Chrome でこのページを開き、右上の「⋮」をタップします。|Öffne diese Seite in Chrome und tippe oben rechts auf „⋮“.
選「加到主畫面」或「安裝應用程式」。|Choose “Add to Home screen” or “Install app”.|「ホーム画面に追加」または「アプリをインストール」を選びます。|Wähle „Zum Startbildschirm hinzufügen“ oder „App installieren“.
點「安裝」就完成了。|Tap “Install”. Done.|「インストール」をタップすれば完成です。|Tippe auf „Installieren“. Fertig.
Chrome 或 Edge：點網址列右邊的安裝圖示。|Chrome or Edge: click the install icon at the right of the address bar.|Chrome か Edge：アドレスバー右側のインストールアイコンをクリックします。|Chrome oder Edge: Klicke rechts in der Adressleiste auf das Installationssymbol.
Mac 的 Safari：選單「檔案」→「加入 Dock」。|Safari on Mac: menu File → Add to Dock.|Mac の Safari：メニュー「ファイル」→「Dock に追加」。|Safari auf dem Mac: Menü „Ablage“ → „Zum Dock hinzufügen“.
沒有安裝。想加入時，隨時再點「加入主畫面」。|Not installed. You can tap “Add to home screen” again any time.|インストールしませんでした。追加したいときは、いつでも「ホーム画面に追加」を押してください。|Nicht installiert. Du kannst jederzeit wieder auf „Zum Startbildschirm“ tippen.
已加入，從主畫面點金幣節拍器的圖示就能打開。|Added. Open it with the Coin Metronome icon on your home screen.|追加しました。ホーム画面のコインメトロノームのアイコンから開けます。|Hinzugefügt. Öffne es über das Münz-Metronom-Symbol auf dem Startbildschirm.
大約 1 分鐘，不用登入。請不要填姓名、電話等個人資料。|Takes about a minute, no sign-in. Please leave out names, phone numbers and other personal details.|約1分、ログイン不要です。名前や電話番号などの個人情報は書かないでください。|Dauert etwa eine Minute, ohne Anmeldung. Bitte keine Namen, Telefonnummern oder anderen persönlichen Daten angeben.
整體感覺|Overall|全体の印象|Gesamteindruck
必填|required|必須|Pflichtfeld
操作容易|Easy to use|使いやすさ|Einfach zu bedienen
節拍聲清楚|Clear clicks|音の聞きやすさ|Klick gut hörbar
喜歡畫面|Looks good|見た目の好み|Gefällt optisch
{n-} 分|{n-} out of 5|5点中{n-}点|{n-} von 5
1 枚：不滿意|1 coin: not happy|1枚：不満|1 Münze: unzufrieden
5 枚：很滿意|5 coins: very happy|5枚：大満足|5 Münzen: sehr zufrieden
你是|You are a|あなたは|Du bist
學生|Student|生徒・学生|Schüler/in
老師|Teacher|先生|Lehrkraft
演奏者|Performer|演奏者|Musiker/in
音樂愛好者|Music lover|音楽好き|Musikfan
其他身分|Someone else|その他|Sonstiges
接下來最想要的功能（可以選多個）|What would you like next? (choose any)|次にほしい機能（複数選択可）|Was wünschst du dir als Nächstes? (mehrere möglich)
最想要的功能|Wanted next|ほしい機能|Gewünscht
跟著歌曲自動找出速度|Find a song’s tempo|曲のテンポを自動で検出|Tempo eines Liedes erkennen
更多拍號和細分|More meters and subdivisions|拍子と分割を増やす|Mehr Taktarten und Unterteilungen
記住常練的歌|Remember my songs|練習曲を記憶|Meine Lieder merken
把設定分享給學生或朋友|Share settings with students or friends|設定を生徒や友だちに共有|Einstellungen mit anderen teilen
練習時間和紀錄|Practice time and log|練習時間と記録|Übungszeit und Protokoll
更多角色和場景|More characters and scenes|キャラクターと背景を増やす|Mehr Figuren und Szenen
最喜歡的地方|What you like best|いちばん好きなところ|Was dir am besten gefällt
遇到的問題，或想改善的地方|Problems, or what should be better|困ったこと、改善してほしいところ|Probleme oder was besser werden soll
例如：哪個按鈕沒反應、哪裡看不懂|For example: a button that does nothing, something unclear|例：反応しないボタン、わかりにくいところ|Zum Beispiel: ein Knopf reagiert nicht, etwas ist unklar
附上裝置資料，方便找出問題|Include device details to help find problems|問題を調べるため端末情報を付ける|Gerätedaten mitsenden, um Fehler zu finden
線上收件還沒開通。寫好後可以先複製內容，再傳給開發者。|Online sending is not set up yet. You can copy your answers and send them to the developer.|オンライン送信はまだ準備中です。書いた内容をコピーして開発者に送ってください。|Das Senden ist noch nicht eingerichtet. Du kannst deine Antworten kopieren und dem Entwickler schicken.
送出回饋|Send feedback|送信する|Feedback senden
正在送出…|Sending…|送信中…|Wird gesendet …
複製回饋內容|Copy my answers|内容をコピー|Antworten kopieren
請先選「整體感覺」有幾枚金幣。|Please choose the coins for “Overall” first.|先に「全体の印象」のコインを選んでください。|Bitte wähle zuerst die Münzen bei „Gesamteindruck“.
已複製，可以貼給開發者。|Copied. You can paste it to the developer.|コピーしました。開発者に貼り付けて送れます。|Kopiert. Du kannst es dem Entwickler schicken.
這個瀏覽器不讓網頁複製，請改用截圖。|This browser does not allow copying; please take a screenshot instead.|このブラウザではコピーできません。スクリーンショットを使ってください。|Dieser Browser erlaubt kein Kopieren; mach bitte ein Bildschirmfoto.
現在沒有網路。內容已保留在這台裝置，連線後再送出。|You are offline. Your answers are kept on this device; send them when you are connected.|ネットにつながっていません。内容はこの端末に残っています。接続後に送ってください。|Kein Internet. Deine Antworten bleiben auf diesem Gerät; sende sie, sobald du verbunden bist.
沒有送出成功。內容還在，請稍後再試，或先複製下來。|Sending did not work. Your answers are still here; try again later or copy them.|送信できませんでした。内容は残っています。後でもう一度試すか、コピーしてください。|Senden hat nicht geklappt. Deine Antworten sind noch da; versuche es später oder kopiere sie.
收到了，謝謝你！|Got it, thank you!|届きました。ありがとう！|Angekommen, danke!
每一份回饋都會用來改進節拍器。|Every answer helps make the metronome better.|いただいた感想はすべて改善に役立てます。|Jede Rückmeldung hilft, das Metronom zu verbessern.
回到節拍器|Back to the metronome|メトロノームに戻る|Zurück zum Metronom
再寫一份|Write another|もう一度書く|Noch eine schreiben
：|: |：|: 
`;
const D=typeof module!=='undefined'&&module.exports?require('./shared/i18n-dict.js'):global.I18nDict,have=new Set(D.rows.map(r=>r[0]));
for(const l of RAW.split('\n'))if(l){const r=l.split('|');if(!have.has(r[0]))D.rows.push(r)}
if(typeof module!=='undefined'&&module.exports)module.exports=D;
})(typeof globalThis!=='undefined'?globalThis:this);
