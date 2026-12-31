/** 金幣節拍器 公測版：回饋收件後台。
 *  部署成「網頁應用程式」後，網站上的回饋表會把答案寫進你自己的 Google 試算表「金幣節拍器 公測回饋」。
 *  第一份回饋送來時會自動建立試算表；想先建立，就執行一次「開啟後台」，網址會出現在下方的執行記錄。
 */
var 欄位 = ['時間', '整體感覺', '操作容易', '節拍聲清楚', '喜歡畫面', '身分', '最想要的功能', '最喜歡的地方', '問題或想改善的地方', '語言', '裝置', '瀏覽器', '畫面大小', '從主畫面開啟', '版本', '編號'];
var 每日上限 = 500;

function 開啟後台() { Logger.log('回饋試算表：\n' + 試算表_().getUrl()); }

function doGet() { return 回答_({ ok: true, about: '金幣節拍器 回饋收件正常' }); }

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var text = e && e.postData && e.postData.contents || '';
    if (!text || text.length > 12000) return 回答_({ ok: false });
    var a = JSON.parse(text), rate = a.rate || {}, env = a.env || {};
    if (a.v !== 1 || !/^[0-9a-f]{24}$/.test(a.id) || !分數_(rate.all)) return 回答_({ ok: false });
    if (a.trap) return 回答_({ ok: true });                       // 只有自動灌水程式會填的欄位
    lock.waitLock(15000);
    var sheet = 試算表_().getSheetByName('回覆'), props = PropertiesService.getScriptProperties();
    var last = sheet.getLastRow(), from = Math.max(2, last - 300);
    if (last > 1 && sheet.getRange(from, 欄位.length, last - from + 1, 1).getValues().some(function (r) { return r[0] === a.id; })) return 回答_({ ok: true });   // 重送的同一份
    var day = Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy-MM-dd'), n = JSON.parse(props.getProperty('今日') || '{}');
    n = n.day === day ? n.n : 0;
    if (n >= 每日上限) return 回答_({ ok: false });
    sheet.appendRow([new Date(), 分數_(rate.all), 分數_(rate.ease), 分數_(rate.sound), 分數_(rate.look), 文字_(a.role, 20),
      文字_((Array.isArray(a.wants) ? a.wants : []).slice(0, 10).join('、'), 200), 文字_(a.like, 800), 文字_(a.fix, 800), 文字_(a.lang, 10),
      文字_(env.device, 20), 文字_(env.browser, 40), 文字_(env.screen, 20), env.app === true ? '是' : env.app === false ? '否' : '', 文字_(a.version, 20), a.id]);
    SpreadsheetApp.flush();
    props.setProperty('今日', JSON.stringify({ day: day, n: n + 1 }));
    return 回答_({ ok: true });
  } catch (err) {
    console.error(err);
    return 回答_({ ok: false });
  } finally { try { lock.releaseLock(); } catch (x) {} }
}

function 回答_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function 分數_(v) { return v === 1 || v === 2 || v === 3 || v === 4 || v === 5 ? v : ''; }
/* 開頭是 = + - @ 的文字會被試算表當成公式，前面加上 ' 就只是文字 */
function 文字_(v, max) { v = typeof v === 'string' ? v.slice(0, max) : ''; return /^[\s]*[=+\-@]/.test(v) ? "'" + v : v; }

function 試算表_() {
  var props = PropertiesService.getScriptProperties(), id = props.getProperty('試算表');
  if (id) return SpreadsheetApp.openById(id);
  var ss = SpreadsheetApp.create('金幣節拍器 公測回饋'), data = ss.getSheets()[0].setName('回覆');
  data.getRange(1, 1, 1, 欄位.length).setValues([欄位]).setFontWeight('bold').setBackground('#f2d58b');
  data.setFrozenRows(1); data.setColumnWidth(1, 150); data.setColumnWidths(7, 3, 260);
  data.getRange('A2:A').setNumberFormat('yyyy/mm/dd hh:mm'); data.getRange('G2:I').setWrap(true);
  建立總覽_(ss);
  props.setProperty('試算表', ss.getId());
  return ss;
}

function 建立總覽_(ss) {
  var out = ss.insertSheet('總覽', 0), row = 1;
  var head = function (list) { out.getRange(row, 1, 1, list.length).setValues([list]).setFontWeight('bold').setBackground('#f2d58b'); row++; };
  var line = function (list) { out.getRange(row, 1, 1, list.length).setValues([list]); row++; };
  out.getRange(row, 1).setValue('金幣節拍器 公測回饋總覽').setFontSize(16).setFontWeight('bold'); row += 2;
  line(['回饋總數', '=COUNTA(\'回覆\'!P2:P)']); row++;
  head(['評分（滿分 5）', '平均', '評分人數']);
  [['整體感覺', 'B'], ['操作容易', 'C'], ['節拍聲清楚', 'D'], ['喜歡畫面', 'E']].forEach(function (x) {
    out.getRange(row, 2).setNumberFormat('0.0');
    line([x[0], "=IFERROR(AVERAGE('回覆'!" + x[1] + '2:' + x[1] + '),"")', "=COUNT('回覆'!" + x[1] + '2:' + x[1] + ')']);
  }); row++;
  head(['身分', '人數', '平均整體感覺']);
  ['學生', '老師', '演奏者', '音樂愛好者', '其他身分'].forEach(function (x) {
    out.getRange(row, 3).setNumberFormat('0.0');
    line([x, "=COUNTIF('回覆'!F2:F,\"" + x + '")', "=IFERROR(AVERAGEIF('回覆'!F2:F,\"" + x + "\",'回覆'!B2:B),\"\")"]);
  }); row++;
  head(['最想要的功能', '人數']);
  ['跟著歌曲自動找出速度', '更多拍號和細分', '記住常練的歌', '把設定分享給學生或朋友', '練習時間和紀錄', '更多角色和場景'].forEach(function (x) { line([x, "=COUNTIF('回覆'!G2:G,\"*" + x + '*")']); }); row++;
  head(['裝置', '人數']);
  ['iPhone', 'iPad', 'Android', 'Windows', 'Mac'].forEach(function (x) { line([x, "=COUNTIF('回覆'!K2:K,\"" + x + '")']); });
  line(['從主畫面開啟', "=COUNTIF('回覆'!N2:N,\"是\")"]);
  out.setColumnWidth(1, 240); out.setColumnWidths(2, 2, 120);
}
