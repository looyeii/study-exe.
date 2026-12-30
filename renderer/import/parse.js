'use strict';
const types=['单选题','多选题','判断题','填空题','简答题','名词解释','论述题','问答题'];
const letters='ABCDEFGHIJKLMN';
function clean(s){return String(s??'').trim()}
function normalize(s){return clean(s).replace(/[Ａ-Ｚａ-ｚ０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248))}
const subjectiveTypes=new Set(['填空题','简答题','问答题','名词解释','论述题']);
function isSubjective(type){return subjectiveTypes.has(type)}
function addCheck(q,message){
 if(!message)return;
 const list=String(q.check||'').split(' · ').filter(Boolean);
 if(!list.includes(message))q.check=[...list,message].join(' · ');
}
// Section headings are the most reliable type signal in imported papers.
function sectionTypeOf(line){
 let s=clean(line);
 if(!s||s.length>180||/[?？]/.test(s)||/(?:参考答案|答案要点|答案汇总|答案与解析)/.test(s))return '';
 s=s.replace(/^(?:第[一二三四五六七八九十百\d]+(?:部分|篇|章|节)?[、.．:：\s]*|[（(]?[一二三四五六七八九十百]+[）)、.．:：]\s*|\d+[.、．)）]\s*)/,'').trim();
 s=s.replace(/^[【\[]\s*/,'').replace(/\s*[】\]]$/,'');
 const m=s.match(/^(单项选择题?|单选题?|A\s*[1-4]\s*型题|B\s*1?\s*型题|读图题|多项选择题?|多选题?|不定项选择题?|X\s*型题|判断题?|填空题?|简答题?|问答题?|名词解释题?|论述题?|填图题|识图题)(?=$|[（(：:。\s])/i);
 if(!m)return '';
 const k=m[1].replace(/\s+/g,'').toUpperCase();
 if(/^单项|^单选|^A[1-4]型题|^B1?型题|^读图题/.test(k))return types[0];
 if(/^多项|^多选|^不定项|^X型题/.test(k))return types[1];
 if(/^判断/.test(k))return types[2];
 if(/^填空/.test(k))return types[3];
 if(/^简答|^填图题|^识图题/.test(k))return types[4];
 if(/^名词解释/.test(k))return types[5];
 if(/^论述/.test(k))return types[6];
 if(/^问答/.test(k))return types[7];
 return '';
}
// A fill-in stem can use underscores, empty brackets or circled numbers.
function blankCount(stem){
 const s=String(stem||'');
 const n=(s.match(/_{2,}|＿{2,}|[（(][\s　]*[）)]|[【\[]\s*[】\]]|(?:【|\[)\s*填空\d*\s*(?:】|\])/g)||[]).length;
 return n||(s.match(/[①-⑳]/g)||[]).length;
}
function normalizeFillStem(stem){
 return String(stem||'').replace(/_{2,}|＿{2,}|[（(][\s　]*[）)]|[【\[]\s*[】\]]|(?:【|\[)\s*填空\d*\s*(?:】|\])/g,'____');
}
function splitTopLevel(text,seps){
 const out=[];let buf='',depth=0;
 for(const ch of text){
  if('（(【['.includes(ch))depth++;
  else if('）)】]'.includes(ch))depth=Math.max(0,depth-1);
  if(depth===0&&seps.includes(ch)){out.push(buf);buf='';}else buf+=ch;
 }
 out.push(buf);return out.map(clean);
}
// Split only at explicit numbered markers or balanced top-level separators.
// Never silently rewrite the original answer; callers keep q.answer as-is.
function splitFillAnswer(text,expected){
 let raw=clean(text).replace(/^(?:(?:参考|正确|标准)?答案|答)\s*[:：]\s*/,'');
 if(!raw)return [];
 const n=Number(expected)||0;
 if(n===1)return [raw];
 const circled='①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳';
 const labelHits=[...raw.matchAll(/第\s*(\d+)\s*空\s*[:：]?\s*/g)];
 if(labelHits.length>=2&&labelHits[0].index===0&&labelHits.every((h,i)=>Number(h[1])===i+1)){
  return labelHits.map((h,i)=>clean(raw.slice(h.index+h[0].length,i+1<labelHits.length?labelHits[i+1].index:raw.length)));
 }
 if(circled.includes(raw[0])){
  const hits=[...raw.matchAll(/[①-⑳]/g)];
  if(hits.length>=2&&hits[0].index===0&&hits.every((h,i)=>circled.indexOf(h[0])===i)){
   return hits.map((h,i)=>clean(raw.slice(h.index+1,hits[i+1]?.index??raw.length)));
  }
 }
 if(/^[（(]\s*1\s*[）)]/.test(raw)){
  const hits=[...raw.matchAll(/[（(]\s*(\d+)\s*[）)]\s*/g)];
  if(hits.length>=2&&hits[0].index===0&&hits.every((h,i)=>Number(h[1])===i+1)){
   return hits.map((h,i)=>clean(raw.slice(h.index+h[0].length,hits[i+1]?.index??raw.length)));
  }
 }
 if(/^1\s*[.、．)）]/.test(raw)){
  const hits=[...raw.matchAll(/(?:^|[\s；;。])(\d+)\s*[.、．)）](?!\d)\s*/g)];
  if(hits.length>=2&&hits[0].index===0&&hits.every((h,i)=>Number(h[1])===i+1)){
   return hits.map((h,i)=>clean(raw.slice(h.index+h[0].length,hits[i+1]?.index??raw.length)));
  }
 }
 const lines=raw.split(/\n+/).map(clean).filter(Boolean);
 if(lines.length>=2)return lines;
 const candidates=[];
 for(const seps of ['；;','|｜','、','，,','/／']){
  const parts=splitTopLevel(raw,seps);
  if(parts.length>1&&parts.every(Boolean))candidates.push(parts);
 }
 const combined=splitTopLevel(raw,'；;|｜、，,/／');
 if(combined.length>1&&combined.every(Boolean)&&!candidates.some(parts=>parts.join('\u0000')===combined.join('\u0000')))candidates.push(combined);
 return candidates.find(parts=>parts.length===n)||candidates[0]||[raw];
}
function fillState(q){
 const count=blankCount(q.stem||'');
 let values=Array.isArray(q.blanks)?q.blanks.map(clean):[];
 const parsed=clean(q.answer)?splitFillAnswer(q.answer,count):[];
 if(count>0){
  if(values.length!==count)values=parsed.length?parsed:values;
 }else if(parsed.length)values=parsed;
 let n=Math.max(count,values.length);
 if(!n&&(clean(q.answer)||values.length))n=1;
 const padded=values.concat(Array(Math.max(0,n-values.length)).fill(''));
 return {count,n,values:padded,ok:count>0&&padded.length===count&&padded.every(Boolean)};
}
function refreshFillCheck(q){
 const saved=String(q.check||'').split(' · ').filter(v=>v&&!/^(?:未识别到空格，请核对|填空空格 \d+ 个、答案 \d+ 个，请核对|填空答案数量待核对)/.test(v));
 q.check=saved.join(' · ');
 if(q.type===types[3]){
  const state=fillState(q);
  if(!state.count)addCheck(q,'未识别到空格，请核对');
  else if((clean(q.answer)||state.values.some(Boolean))&&!state.ok)addCheck(q,`填空空格 ${state.count} 个、答案 ${state.values.filter(Boolean).length} 个，请核对`);
 }
 if(!q.check)delete q.check;
}
function inferQuestionType(q){
 if(types.includes(q.type))return q.type;
 if(q.options?.length)return /^[A-N][A-N、,，\s]+$/.test(q.answer||'')?types[1]:types[0];
 if(/^(对|错|正确|错误|√|×|是|否|T|F)$/.test(clean(q.answer)))return types[2];
 if(blankCount(q.stem))return types[3];
 if(/^名词解释/.test(clean(q.stem)))return types[5];
 if(/^(?:论述|试述|试论述)/.test(clean(q.stem)))return types[6];
 return q.type==='问答题'?q.type:types[4];
}
function settleQuestion(q,inferred=false){
 if(!q||typeof q!=='object')return q;
 if(!types.includes(q.type))q.type=inferQuestionType(q);
 if(!Array.isArray(q.options))q.options=[];
 if(inferred&&[types[3],types[4],types[7]].includes(q.type))addCheck(q,'题型自动判断，请核对');
 if(q.type===types[3]){
  q.stem=normalizeFillStem(q.stem||'');
  const count=blankCount(q.stem),current=Array.isArray(q.blanks)?q.blanks.map(clean):[];
  const parsed=clean(q.answer)?splitFillAnswer(q.answer,count):[];
  let values=current;
  if(current.length!==count)values=parsed.length?parsed:current;
  if(values.length)q.blanks=values;else delete q.blanks;
  if(!count)addCheck(q,'未识别到空格，请核对');
  else if((clean(q.answer)||values.some(Boolean))&&(values.length!==count||values.some(v=>!v)))addCheck(q,`填空空格 ${count} 个、答案 ${values.length} 个，请核对`);
 }else if(Array.isArray(q.blanks))delete q.blanks;
 return q;
}
function normalizeQuestions(rows){
 for(const q of rows||[])if(q&&typeof q==='object')settleQuestion(q,false);
 return rows;
}
function keyOf(q){
 let a=normalize(q.answer).toUpperCase().replace(/^(?:选项?|答案为|正确答案为)\s*/,'');
 if(q.type==='判断题')return /^(正确|对|是|√|✓|✔|T|TRUE|A)$/.test(a)?'A':/^(错误|错|否|×|✗|✘|X|F|FALSE|B)$/.test(a)?'B':'';
 if(!types.slice(0,2).includes(q.type))return '';
 a=a.replace(/[、\s,，;；和]/g,'');
 if(!/^[A-N]+$/.test(a)||[...a].some(c=>!q.options[letters.indexOf(c)]))return '';
 return [...new Set(a)].sort().join('');
}
function problem(q){
 if(!q.stem)return '缺题干';
 if(types.slice(0,2).includes(q.type)&&(q.options.length<2||q.options.some(v=>!v)))return '选项不完整';
 if(q.check?.includes('Word 格式标记')&&q.answer)return '核实格式标记';
 if(q.type===types[3]){
  const state=fillState(q);
  if(!state.count)return '未识别到空格';
  if(!clean(q.answer)&&!state.values.some(Boolean))return '缺答案';
  if(!state.ok)return '填空答案数量待核对';
  return '';
 }
 if(!q.answer)return q.note.startsWith('原文答案冲突')?'答案冲突':'缺答案';
 if(types.slice(0,3).includes(q.type)&&(!keyOf(q)||q.type==='单选题'&&keyOf(q).length!==1))return '核对答案';
 return '';
}
const T2S_FROM='丟並乾亂亙亞佇佈佔併來侖侶侷俁係俠俬倀倆倉個們倖倫偉側偵偽傑傖傘備傢傭傯傳傴債傷傾僂僅僉僑僕僞僥僨僱價儀儁儂億儈儉儐儔儕儘償優儲儷儺儻儼兇兌兒兗內兩冊冑冪凈凍凜凱別刪剄則剋剎剛剝剮剴創剷劃劇劉劊劌劍劑勁動務勛勝勞勢勱勳勵勸勻匭匯匱區協卹卻卽厙厠厤厭厲厴參叄叢吒吳吶呂咼員唄唸問啓啞啟喚喪喫喬單喲嗆嗇嗎嗚嗩嗶嘆嘍嘔嘖嘗嘜嘩嘮嘯嘰嘵嘸噁噓噝噠噥噦噯噲噴噸噹嚀嚇嚌嚐嚕嚙嚥嚦嚨嚮嚳嚴嚶囀囁囂囅囈囉囌囑囪圇國圍園圓圖團垻埡埰執堅堊堖堝堯報場塊塋塏塒塗塚塢塤塵塹墊墜墮墰墳墻墾壇壎壓壘壙壚壜壞壟壠壢壩壯壺壽夠夢夥夾奐奧奩奪奬奮奼妝姍姦娛婁婦婭媧媯媼媽嫋嫗嫵嫺嫻嬀嬈嬋嬌嬙嬡嬤嬪嬰嬸孃孌孫學孿宮寀寢實寧審寫寬寵寶將專尋對導尷屆屍屜屢層屨屬岡峯峴島峽崍崑崗崙崢崬嵐嵗嶁嶄嶇嶗嶠嶧嶸嶺嶼嶽巋巒巔巖巰巹帥師帳帶幀幃幗幘幟幣幫幬幹幾庫廁廂廄廈廕廚廝廟廠廡廢廣廩廬廳弒弔弳張強彆彈彌彎彔彙彥彫彿後徑從徠復徵徹恆恥悅悵悶悽惡惱惲惻愛愜愨愴愷愾慄態慍慘慚慟慣慤慪慫慮慳慶慼慾憂憊憐憑憒憚憤憫憮憲憶懇應懌懍懞懟懣懨懲懶懷懸懺懼懾戀戇戔戧戩戰戲戶拋挱挾捨捫捱捲掃掄掙掛採揀揚換揮損搖搗搶摑摜摟摯摳摶摺摻撈撐撓撟撣撥撫撲撳撻撾撿擁擄擇擊擋擔據擠擣擬擯擰擱擲擴擷擺擻擼擾攄攆攏攔攖攙攛攜攝攢攣攤攪攬敎敗敘敵數斂斃斕斬斷於旂旣昇時晉晝暈暉暢暫曄曆曇曉曏曖曠曬書會朧朮東枴柵柺査桿梔梘條梟棄棊棖棗棟棧棲椏楊楓楨業極榘榦榪榮榿構槍槓槧槨槳樁樂樅樑樓標樞樣樸樹樺橈橋機橢橫檁檉檔檜檢檣檯檳檸檻櫃櫓櫚櫛櫝櫞櫟櫥櫧櫨櫪櫫櫬櫱櫳櫸櫻欄欅權欏欒欖欞欽歎歐歟歡歲歷歸歿殘殞殤殫殭殮殯殲殺殻殼毀毆毿氂氈氌氣氫氬氳氾汎汙決沒沖況泝洩洶浹涇涼淒淚淥淨淩淪淵淶淺渙減渦測渾湊湞湧湯溈準溝溫溼滄滅滌滎滙滬滯滲滷滸滾滿漁漚漢漣漬漲漵漸漿潁潑潔潙潛潤潯潰潷潿澀澆澇澗澠澤澩澮澱濁濃濕濘濛濟濤濫濰濱濺濼濾瀅瀆瀉瀋瀏瀕瀘瀝瀟瀠瀦瀧瀨瀰瀲瀾灃灄灑灕灘灝灣灤灧灩災為烏烴無煉煒煙煢煥煩煬熒熗熱熾燁燈燉燒燙燜營燦燬燭燴燻燼燾爍爐爛爭爲爺爾牀牆牘牽犖犛犢犧狀狹狽猙猶猻獁獃獄獅獎獨獪獫獰獲獵獷獸獺獻獼玀現琱琺琿瑋瑣瑤瑩瑪璉璣璦環璽璿瓊瓏瓔瓚甌甕產産甦甯畝畢畫異畵當疇疊痙痠痾瘂瘋瘍瘓瘞瘡瘧瘺瘻療癆癇癉癒癘癟癡癢癤癥癧癩癬癭癮癰癱癲發皁皚皰皸皺盃盜盞盡監盤盧盪眞眥眾睏睜睞瞘瞞瞼矇矚矯硃硤硨硯碩碭碸確碼磚磣磧磯磽礆礎礙礦礪礫礬礱祕祿禍禎禦禪禮禰禱禿秈稅稈稜稟種稱穀穌積穎穡穢穩穫窩窪窮窯窶窺竄竅竇竈竊竪競筆筍筧箇箋箏節範築篋篤篩篳簀簍簑簞簡簣簫簽簾籃籌籜籟籠籤籩籪籬籮籲粵糉糝糞糧糰糲糴糶糹糾紀紂約紅紆紇紈紉紋納紐紓純紕紗紙級紛紜紡紮細紱紲紳紹紺紼紿絀終絃組絆絎結絕絛絝絞絡絢給絨統絲絳絶絹綁綃綆綈綉綏綑經綜綞綠綢綣綫綬維綰綱網綳綴綵綸綹綺綻綽綾綿緄緇緊緋緑緒緔緗緘緙線緝緞締緡緣緦編緩緬緯緱緲練緶緹緻縈縉縊縋縐縑縛縝縞縟縣縧縫縭縮縱縲縴縵縶縷縹總績繃繅繆繒織繕繚繞繡繢繩繪繫繭繮繯繰繳繹繼繽繾纈纊續纍纏纓纔纖纘纜缽罈罌罎罰罵罷羅羆羈羋羣羥羨義羶習翫翹耬耮聖聞聯聰聲聳聵聶職聹聽聾肅脅脈脛脣脩脫脹腎腖腡腦腫腳腸膃膚膠膩膽膾膿臉臍臏臘臚臟臠臥臨臺與興舉舊舘艙艤艦艫艱艷芻苧茲荊莊莖莢莧華菴菸萇萊萬萵葉葒葤葦葯葷蒐蒓蒔蒞蒼蓀蓆蓋蓮蓯蓴蓽蔔蔘蔞蔣蔥蔦蔭蕁蕆蕎蕒蕓蕕蕘蕢蕩蕪蕭蕷薈薊薌薑薔薟薦薩薹薺藍藎藝藥藪藴藶藹藺蘄蘆蘇蘊蘋蘚蘞蘢蘭蘺蘿處虛虜號虧虯蛺蛻蜆蝕蝟蝦蝨蝸螄螞螢螻蟄蟈蟎蟣蟬蟯蟲蟶蟻蠅蠆蠍蠐蠑蠔蠟蠣蠱蠶蠻衆衊術衕衚衛衝袞裊裏補裝裡製複褲褳褸褻襇襉襖襝襠襤襪襬襯襲覈見規覓視覘覡覦親覬覯覲覷覺覽覿觀觴觶觸訁訂訃計訊訌討訐訓訕訖託記訛訝訟訣訥訪設許訴訶診註証詁詆詎詐詒詔評詘詛詞詠詡詢詣試詩詫詬詭詮詰話該詳詵詼詿誄誅誆誇誌認誑誒誕誘誚語誠誡誣誤誥誦誨說説誰課誶誹誼調諂諄談諉請諍諏諑諒論諗諛諜諞諡諢諤諦諧諫諭諮諱諳諶諷諸諺諼諾謀謁謂謄謅謊謎謐謔謖謗謙謚講謝謠謡謨謫謬謭謳謹謾譁證譎譏譖識譙譚譜譟譫譭譯議譴護譽譾讀變讎讒讓讕讖讚讜讞豈豎豐豔豬貓貝貞負財貢貧貨販貪貫責貯貰貲貳貴貶買貸貺費貼貽貿賀賁賂賃賄賅資賈賊賑賒賓賕賚賜賞賠賡賢賣賤賦賧質賫賬賭賴賺賻購賽賾贄贅贈贊贋贍贏贐贓贖贗贛贜趕趙趨趲跡踐踰踴蹌蹕蹟蹠蹣蹤蹺躉躊躋躍躑躒躓躕躚躡躥躦躪軀車軋軌軍軒軔軛軟軤軫軲軸軹軺軻軼軾較輅輇載輊輒輓輔輕輛輜輝輞輟輥輦輩輪輯輳輸輻輾輿轂轄轅轆轉轍轎轔轟轡轢轤辦辭辮辯農迴逕這連週進遊運過達違遙遜遞遠遡適遲遷選遺遼邁還邇邊邏邐郟郵鄆鄉鄒鄔鄖鄧鄭鄰鄲鄴鄶鄺酈醃醖醜醞醣醫醬釀釁釃釅釋釐釒釓釔釕釗釘釙針釣釤釦釧釩釵釷釹釺鈀鈁鈄鈅鈈鈉鈍鈎鈐鈑鈔鈕鈞鈡鈣鈥鈦鈧鈮鈰鈳鈴鈷鈸鈹鈺鈽鈾鈿鉀鉅鉆鉈鉉鉍鉑鉕鉗鉚鉛鉞鉢鉤鉦鉬鉭鉳鉸鉺鉻鉿銀銃銅銑銓銖銘銚銜銠銣銥銦銨銩銪銫銬銱銳銷銹銻銼鋁鋃鋅鋇鋌鋏鋒鋝鋟鋣鋤鋥鋦鋨鋪鋭鋮鋯鋰鋱鋶鋸鋼錁錄錆錇錈錐錒錕錘錙錚錛錟錠錢錦錨錫錮錯録錳錶錸錼鍀鍁鍃鍅鍆鍇鍊鍋鍍鍔鍘鍛鍤鍥鍩鍬鍰鍵鍶鍺鍼鍾鎂鎄鎇鎊鎌鎔鎖鎘鎚鎢鎣鎦鎧鎩鎪鎬鎭鎮鎰鎳鎵鎸鎿鏃鏇鏈鏌鏍鏑鏗鏘鏜鏝鏞鏟鏡鏢鏤鏨鏵鏷鏹鏽鐃鐋鐐鐒鐓鐔鐘鐙鐝鐠鐦鐧鐨鐫鐮鐲鐳鐵鐸鐺鐿鑄鑊鑌鑑鑒鑔鑠鑣鑥鑭鑰鑲鑷鑹鑼鑽鑾鑿钁長門閂閃閆閉開閌閎閏閑閒間閔閘閡閣閤閥閨閩閫閬閭閱閲閶閹閻閼閽閾閿闃闆闇闈闊闋闌闐闔闕闖關闞闡闢闥陘陝陞陣陰陳陸陽隉隊階隕際隨險隱隴隸隻雋雖雙雛雜雞離難雲電霑霧霽靂靄靈靚靜靦靨鞏鞝鞦鞽韁韃韆韉韋韌韓韙韜韝韞韻響頁頂頃項順頇須頊頌頎頏預頑頒頓頗領頜頡頤頦頭頰頷頸頹頻頽顆題額顎顏顓顔願顙顛類顢顥顧顫顬顯顰顱顳顴風颮颯颱颳颶颼飄飆飈飛飠飢飩飪飫飭飯飱飲飴飼飽飾餃餅餈餉養餌餑餒餓餘餚餛餞餡館餬餱餳餵餷餼餾餿饃饅饈饉饊饋饌饑饒饗饜饞饢馬馭馮馱馳馴駁駐駑駒駔駕駘駙駛駝駟駡駢駭駱駿騁騅騍騎騏騖騙騫騭騮騰騶騷騸騾驀驁驂驃驄驅驊驍驏驕驗驚驛驟驢驤驥驪骯髏髒體髕髖髮鬆鬍鬚鬢鬥鬧鬨鬩鬮鬱魎魘魚魯魴魷鮁鮃鮎鮐鮑鮒鮚鮝鮞鮪鮫鮭鮮鯀鯁鯇鯉鯊鯔鯖鯗鯛鯝鯡鯢鯤鯧鯨鯪鯫鯰鯴鯽鯿鰈鰉鰍鰐鰒鰓鰠鰣鰥鰨鰩鰭鰱鰲鰳鰵鰷鰹鰻鰾鱅鱈鱉鱒鱔鱖鱗鱘鱝鱟鱧鱭鱷鱸鱺鳥鳧鳩鳬鳳鳴鳶鴆鴇鴉鴕鴛鴝鴟鴣鴦鴨鴯鴰鴻鴿鵂鵑鵒鵓鵜鵝鵠鵡鵪鵬鵯鵰鵲鶇鶉鶓鶘鶚鶥鶩鶯鶴鶻鶼鶿鷀鷂鷄鷓鷗鷙鷚鷥鷦鷯鷲鷳鷴鷸鷹鷺鸌鸕鸚鸛鸝鸞鹵鹹鹺鹼鹽麗麥麩麪麫麯麴麵麼麽黃黌點黨黲黴黷黽黿鼉鼕鼴齊齋齎齏齒齔齙齜齟齠齡齣齦齧齪齬齲齶齷龍龐龔龕龜';
const T2S_TO='丢并干乱亘亚伫布占并来仑侣局俣系侠私伥俩仓个们幸伦伟侧侦伪杰伧伞备家佣偬传伛债伤倾偻仅佥侨仆伪侥偾雇价仪俊侬亿侩俭傧俦侪尽偿优储俪傩傥俨凶兑儿兖内两册胄幂净冻凛凯别删刭则克刹刚剥剐剀创铲划剧刘刽刿剑剂劲动务勋胜劳势劢勋励劝匀匦汇匮区协恤却即厍厕历厌厉厣参叁丛咤吴呐吕呙员呗念问启哑启唤丧吃乔单哟呛啬吗呜唢哔叹喽呕啧尝唛哗唠啸叽哓呒恶嘘咝哒哝哕嗳哙喷吨当咛吓哜尝噜啮咽呖咙向喾严嘤啭嗫嚣冁呓啰苏嘱囱囵国围园圆图团坝垭采执坚垩垴埚尧报场块茔垲埘涂冢坞埙尘堑垫坠堕坛坟墙垦坛埙压垒圹垆坛坏垄垅坜坝壮壶寿够梦伙夹奂奥奁夺奖奋姹妆姗奸娱娄妇娅娲妫媪妈袅妪妩娴娴妫娆婵娇嫱嫒嬷嫔婴婶娘娈孙学孪宫采寝实宁审写宽宠宝将专寻对导尴届尸屉屡层屦属冈峰岘岛峡崃昆岗仑峥岽岚岁嵝崭岖崂峤峄嵘岭屿岳岿峦巅岩巯卺帅师帐带帧帏帼帻帜币帮帱干几库厕厢厩厦荫厨厮庙厂庑废广廪庐厅弑吊弪张强别弹弥弯录汇彦雕佛后径从徕复征彻恒耻悦怅闷凄恶恼恽恻爱惬悫怆恺忾栗态愠惨惭恸惯悫怄怂虑悭庆戚欲忧惫怜凭愦惮愤悯怃宪忆恳应怿懔蒙怼懑恹惩懒怀悬忏惧慑恋戆戋戗戬战戏户抛挲挟舍扪挨卷扫抡挣挂采拣扬换挥损摇捣抢掴掼搂挚抠抟折掺捞撑挠挢掸拨抚扑揿挞挝捡拥掳择击挡担据挤捣拟摈拧搁掷扩撷摆擞撸扰摅撵拢拦撄搀撺携摄攒挛摊搅揽教败叙敌数敛毙斓斩断于旗既升时晋昼晕晖畅暂晔历昙晓向暧旷晒书会胧术东拐栅拐查杆栀枧条枭弃棋枨枣栋栈栖桠杨枫桢业极矩干杩荣桤构枪杠椠椁桨桩乐枞梁楼标枢样朴树桦桡桥机椭横檩柽档桧检樯台槟柠槛柜橹榈栉椟橼栎橱槠栌枥橥榇蘖栊榉樱栏榉权椤栾榄棂钦叹欧欤欢岁历归殁残殒殇殚僵殓殡歼杀壳壳毁殴毵牦毡氇气氢氩氲泛泛污决没冲况溯泄汹浃泾凉凄泪渌净凌沦渊涞浅涣减涡测浑凑浈涌汤沩准沟温湿沧灭涤荥汇沪滞渗卤浒滚满渔沤汉涟渍涨溆渐浆颍泼洁沩潜润浔溃滗涠涩浇涝涧渑泽泶浍淀浊浓湿泞蒙济涛滥潍滨溅泺滤滢渎泻沈浏濒泸沥潇潆潴泷濑弥潋澜沣滠洒漓滩灏湾滦滟滟灾为乌烃无炼炜烟茕焕烦炀荧炝热炽烨灯炖烧烫焖营灿毁烛烩熏烬焘烁炉烂争为爷尔床墙牍牵荦牦犊牺状狭狈狰犹狲犸呆狱狮奖独狯猃狞获猎犷兽獭献猕猡现雕珐珲玮琐瑶莹玛琏玑瑷环玺璇琼珑璎瓒瓯瓮产产苏宁亩毕画异画当畴叠痉酸疴痖疯疡痪瘗疮疟瘘瘘疗痨痫瘅愈疠瘪痴痒疖症疬癞癣瘿瘾痈瘫癫发皂皑疱皲皱杯盗盏尽监盘卢荡真眦众困睁睐眍瞒睑蒙瞩矫朱硖砗砚硕砀砜确码砖碜碛矶硗硷础碍矿砺砾矾砻秘禄祸祯御禅礼祢祷秃籼税秆棱禀种称谷稣积颖穑秽稳获窝洼穷窑窭窥窜窍窦灶窃竖竞笔笋笕个笺筝节范筑箧笃筛筚箦篓蓑箪简篑箫签帘篮筹箨籁笼签笾簖篱箩吁粤粽糁粪粮团粝籴粜纟纠纪纣约红纡纥纨纫纹纳纽纾纯纰纱纸级纷纭纺扎细绂绁绅绍绀绋绐绌终弦组绊绗结绝绦绔绞络绚给绒统丝绛绝绢绑绡绠绨绣绥捆经综缍绿绸绻线绶维绾纲网绷缀彩纶绺绮绽绰绫绵绲缁紧绯绿绪绱缃缄缂线缉缎缔缗缘缌编缓缅纬缑缈练缏缇致萦缙缢缒绉缣缚缜缟缛县绦缝缡缩纵缧纤缦絷缕缥总绩绷缫缪缯织缮缭绕绣缋绳绘系茧缰缳缲缴绎继缤缱缬纩续累缠缨才纤缵缆钵坛罂坛罚骂罢罗罴羁芈群羟羡义膻习玩翘耧耢圣闻联聪声耸聩聂职聍听聋肃胁脉胫唇修脱胀肾胨脶脑肿脚肠腽肤胶腻胆脍脓脸脐膑腊胪脏脔卧临台与兴举旧馆舱舣舰舻艰艳刍苎兹荆庄茎荚苋华庵烟苌莱万莴叶荭荮苇药荤搜莼莳莅苍荪席盖莲苁莼荜卜参蒌蒋葱茑荫荨蒇荞荬芸莸荛蒉荡芜萧蓣荟蓟芗姜蔷莶荐萨苔荠蓝荩艺药薮蕴苈蔼蔺蕲芦苏蕴苹藓蔹茏兰蓠萝处虚虏号亏虬蛱蜕蚬蚀猬虾虱蜗蛳蚂萤蝼蛰蝈螨虮蝉蛲虫蛏蚁蝇虿蝎蛴蝾蚝蜡蛎蛊蚕蛮众蔑术同胡卫冲衮袅里补装里制复裤裢褛亵裥裥袄裣裆褴袜摆衬袭核见规觅视觇觋觎亲觊觏觐觑觉览觌观觞觯触讠订讣计讯讧讨讦训讪讫托记讹讶讼诀讷访设许诉诃诊注证诂诋讵诈诒诏评诎诅词咏诩询诣试诗诧诟诡诠诘话该详诜诙诖诔诛诓夸志认诳诶诞诱诮语诚诫诬误诰诵诲说说谁课谇诽谊调谄谆谈诿请诤诹诼谅论谂谀谍谝谥诨谔谛谐谏谕咨讳谙谌讽诸谚谖诺谋谒谓誊诌谎谜谧谑谡谤谦谥讲谢谣谣谟谪谬谫讴谨谩哗证谲讥谮识谯谭谱噪谵毁译议谴护誉谫读变雠谗让谰谶赞谠谳岂竖丰艳猪猫贝贞负财贡贫货贩贪贯责贮贳赀贰贵贬买贷贶费贴贻贸贺贲赂赁贿赅资贾贼赈赊宾赇赉赐赏赔赓贤卖贱赋赕质赍账赌赖赚赙购赛赜贽赘赠赞赝赡赢赆赃赎赝赣赃赶赵趋趱迹践逾踊跄跸迹跖蹒踪跷趸踌跻跃踯跞踬蹰跹蹑蹿躜躏躯车轧轨军轩轫轭软轷轸轱轴轵轺轲轶轼较辂辁载轾辄挽辅轻辆辎辉辋辍辊辇辈轮辑辏输辐辗舆毂辖辕辘转辙轿辚轰辔轹轳办辞辫辩农回迳这连周进游运过达违遥逊递远溯适迟迁选遗辽迈还迩边逻逦郏邮郓乡邹邬郧邓郑邻郸邺郐邝郦腌酝丑酝糖医酱酿衅酾酽释厘钅钆钇钌钊钉钋针钓钐扣钏钒钗钍钕钎钯钫钭钥钚钠钝钩钤钣钞钮钧钟钙钬钛钪铌铈钶铃钴钹铍钰钸铀钿钾巨钻铊铉铋铂钷钳铆铅钺钵钩钲钼钽锫铰铒铬铪银铳铜铣铨铢铭铫衔铑铷铱铟铵铥铕铯铐铞锐销锈锑锉铝锒锌钡铤铗锋锊锓铘锄锃锔锇铺锐铖锆锂铽锍锯钢锞录锖锫锩锥锕锟锤锱铮锛锬锭钱锦锚锡锢错录锰表铼镎锝锨锪钫钔锴炼锅镀锷铡锻锸锲锘锹锾键锶锗针钟镁锿镅镑镰镕锁镉锤钨蓥镏铠铩锼镐镇镇镒镍镓镌镎镞旋链镆镙镝铿锵镗镘镛铲镜镖镂錾铧镤镪锈铙铴镣铹镦镡钟镫镢镨锎锏镄镌镰镯镭铁铎铛镱铸镬镔鉴鉴镲铄镳镥镧钥镶镊镩锣钻銮凿镢长门闩闪闫闭开闶闳闰闲闲间闵闸阂阁合阀闺闽阃阆闾阅阅阊阉阎阏阍阈阌阒板暗闱阔阕阑阗阖阙闯关阚阐辟闼陉陕升阵阴陈陆阳陧队阶陨际随险隐陇隶只隽虽双雏杂鸡离难云电沾雾霁雳霭灵靓静腼靥巩绱秋鞒缰鞑千鞯韦韧韩韪韬鞲韫韵响页顶顷项顺顸须顼颂颀颃预顽颁顿颇领颌颉颐颏头颊颔颈颓频颓颗题额颚颜颛颜愿颡颠类颟颢顾颤颥显颦颅颞颧风飑飒台刮飓飕飘飙飚飞饣饥饨饪饫饬饭飧饮饴饲饱饰饺饼糍饷养饵饽馁饿余肴馄饯馅馆糊糇饧喂馇饩馏馊馍馒馐馑馓馈馔饥饶飨餍馋馕马驭冯驮驰驯驳驻驽驹驵驾骀驸驶驼驷骂骈骇骆骏骋骓骒骑骐骛骗骞骘骝腾驺骚骟骡蓦骜骖骠骢驱骅骁骣骄验惊驿骤驴骧骥骊肮髅脏体髌髋发松胡须鬓斗闹哄阋阄郁魉魇鱼鲁鲂鱿鲅鲆鲇鲐鲍鲋鲒鲞鲕鲔鲛鲑鲜鲧鲠鲩鲤鲨鲻鲭鲞鲷鲴鲱鲵鲲鲳鲸鲮鲰鲶鲺鲫鳊鲽鳇鳅鳄鳆鳃鳋鲥鳏鳎鳐鳍鲢鳌鳓鳘鲦鲣鳗鳔鳙鳕鳖鳟鳝鳜鳞鲟鲼鲎鳢鲚鳄鲈鲡鸟凫鸠凫凤鸣鸢鸩鸨鸦鸵鸳鸲鸱鸪鸯鸭鸸鸹鸿鸽鸺鹃鹆鹁鹈鹅鹄鹉鹌鹏鹎雕鹊鸫鹑鹋鹕鹗鹛鹜莺鹤鹘鹣鹚鹚鹞鸡鹧鸥鸷鹨鸶鹪鹩鹫鹇鹇鹬鹰鹭鹱鸬鹦鹳鹂鸾卤咸鹾碱盐丽麦麸面面曲曲面么么黄黉点党黪霉黩黾鼋鼍冬鼹齐斋赍齑齿龀龅龇龃龆龄出龈啮龊龉龋腭龌龙庞龚龛龟';
const T2S_MAP=new Map();
{const f=[...T2S_FROM],t=[...T2S_TO];for(let i=0;i<f.length;i++)T2S_MAP.set(f[i],t[i]);}
function toSimplified(s){
 let out='';
 for(const ch of String(s||''))out+=T2S_MAP.get(ch)||ch;
 return out;
}
function stripJudgeMarks(s){
 return String(s||'').replace(/[⟪]标[⟫]|[⟪]选[⟫]/g,'').replace(/[✅✔☑✓❌✗✘]/g,'').replace(/(?<=[一-龥A-Za-z0-9）)])\s*√\s*$/,'');
}
function cleanOptionDisplay(s){
 return clean(stripJudgeMarks(s).replace(/^[●◉○〇□◎]+\s*/,''));
}
function extractStemTypeHint(stem){
 let s=clean(stem),type='';
 const kindRe='单项选择题?|单选题?|多项选择题?|多选题?|不定项选择题?|判断题?|填空题?|简答题?|问答题?|名词解释题?|论述题?';
 const lead=s.match(new RegExp('^[（(【\\[]\\s*('+kindRe+')\\s*[）)】\\]]\\s*'));
 if(lead){type=sectionTypeOf(lead[1])||type;s=s.slice(lead[0].length).trim();}
 const trail=s.match(new RegExp('\\s*[（(【\\[]\\s*('+kindRe+')\\s*[）)】\\]]\\s*([？?。.:：])?\\s*$'));
 if(trail){type=sectionTypeOf(trail[1])||type;s=(s.slice(0,trail.index)+(trail[2]||'')).trim();}
 return {stem:s,type};
}
function sameText(s){
 return toSimplified(stripJudgeMarks(clean(s)).normalize('NFKC'))
  .replace(/[·•．‧∙・]/g,'·')
  .replace(/[−–—]/g,'-')
  .replace(/[“”]/g,'"')
  .replace(/\s+/g,'')
  .replace(/[。.]$/,'');
}
function editDist(a,b){
 if(a===b)return 0;
 if(!a)return b.length;
 if(!b)return a.length;
 if(a.length<b.length){const tmp=a;a=b;b=tmp;}
 let prev=new Int32Array(b.length+1),curr=new Int32Array(b.length+1);
 for(let j=0;j<=b.length;j++)prev[j]=j;
 for(let i=1;i<=a.length;i++){
  curr[0]=i;
  const ca=a.charCodeAt(i-1);
  for(let j=1;j<=b.length;j++){
   const cost=ca===b.charCodeAt(j-1)?0:1;
   curr[j]=Math.min(prev[j]+1,curr[j-1]+1,prev[j-1]+cost);
  }
  const tmp=prev;prev=curr;curr=tmp;
 }
 return prev[b.length];
}
function charOverlap(a,b){
 if(!a||!b)return 0;
 const m=new Map();
 for(const c of a)m.set(c,(m.get(c)||0)+1);
 let hit=0;
 for(const c of b){const n=m.get(c);if(n>0){hit++;m.set(c,n-1);}}
 return 2*hit/(a.length+b.length);
}
function numericTokens(s){
 return (String(s||'').match(/\d+(?:\.\d+)?/g)||[]).join('|');
}
function matchSingleOption(rawPart,normOpts){
 const a=sameText(rawPart);
 if(!a)return {idx:-1,fuzzy:false};
 const exact=[];
 for(let i=0;i<normOpts.length;i++)if(normOpts[i]&&normOpts[i]===a)exact.push(i);
 if(exact.length===1)return {idx:exact[0],fuzzy:false};
 const pref=clean(rawPart).match(/^([A-N])[.．、:：)\s]+(.+)$/i);
 if(pref){
  const k=letters.indexOf(pref[1].toUpperCase());
  if(k>=0&&k<normOpts.length&&normOpts[k]&&sameText(pref[2])===normOpts[k])return {idx:k,fuzzy:false};
 }
 if(normOpts.length<2||a.length<2)return {idx:-1,fuzzy:false};
 const aNums=numericTokens(a);
 const scored=[];
 for(let i=0;i<normOpts.length;i++){
  const b=normOpts[i];
  if(!b)continue;
  const bNums=numericTokens(b);
  if(aNums&&bNums&&aNums!==bNums){scored.push({i,sim:0,editSim:0,overlap:0,ed:999,maxLen:Math.max(a.length,b.length)});continue;}
  const maxLen=Math.max(a.length,b.length);
  const ed=editDist(a,b);
  const editSim=1-ed/maxLen;
  const overlap=charOverlap(a,b);
  const sim=0.6*editSim+0.4*overlap;
  scored.push({i,sim,editSim,overlap,ed,maxLen});
 }
 if(!scored.length)return {idx:-1,fuzzy:false};
 scored.sort((x,y)=>y.sim-x.sim);
 const best=scored[0],second=scored[1]||{sim:0};
 const gap=best.sim-second.sim;
 if(best.maxLen<3)return {idx:-1,fuzzy:false};
 const ok=best.maxLen<=4
  ?(best.ed<=1&&best.sim>=0.65&&gap>=0.22)
  :(best.editSim>=0.65&&best.overlap>=0.65&&best.sim>=0.72&&gap>=0.15);
 return ok?{idx:best.i,fuzzy:true}:{idx:-1,fuzzy:false};
}
function coverOptionsExact(target,normOpts){
 if(!target||normOpts.length<2||target.length>600)return '';
 const items=normOpts.map((s,i)=>({i,s})).filter(x=>x.s&&target.includes(x.s));
 if(items.length<2)return '';
 const foundMasks=new Set();
 const failed=new Set();
 function dfs(pos,mask,count){
  if(foundMasks.size>=2)return;
  if(pos===target.length){
   if(count>=2)foundMasks.add(mask);
   return;
  }
  const stateKey=pos+':'+mask;
  if(failed.has(stateKey))return;
  const before=foundMasks.size;
  for(const it of items){
   if(mask&(1<<it.i))continue;
   if(target.startsWith(it.s,pos)){
    dfs(pos+it.s.length,mask|(1<<it.i),count+1);
    if(foundMasks.size>=2)return;
   }
  }
  if(foundMasks.size===before)failed.add(stateKey);
 }
 dfs(0,0,0);
 if(foundMasks.size!==1)return '';
 const mask=[...foundMasks][0];
 let out='';
 for(let i=0;i<normOpts.length;i++)if(mask&(1<<i))out+=letters[i];
 return out;
}
function alignAnswer(text,opts){
 const raw=clean(text);
 if(!raw||!opts||!opts.length)return {key:'',fuzzy:false};
 const normOpts=opts.map(s=>sameText(s));
 const a=sameText(raw);
 if(!a)return {key:'',fuzzy:false};
 // 1. Exact single option match
 const exactIds=normOpts.map((s,i)=>s&&s===a?letters[i]:'').filter(Boolean);
 if(exactIds.length===1)return {key:exactIds[0],fuzzy:false};
 const pref=raw.match(/^([A-N])[.．、:：)\s]+(.+)$/i);
 if(pref){
  const k=letters.indexOf(pref[1].toUpperCase());
  if(k>=0&&k<normOpts.length&&normOpts[k]&&sameText(pref[2])===normOpts[k])return {key:letters[k],fuzzy:false};
 }
 // 2. Delimited multi-option alignment (punctuations, 和/及, or double spaces)
 const tryParts=parts=>{
  const cleaned=parts.map(clean).filter(Boolean);
  if(cleaned.length<2||cleaned.length>opts.length)return null;
  const matched=[],seen=new Set();let anyFuzzy=false;
  for(const part of cleaned){
   const r=matchSingleOption(part,normOpts);
   if(r.idx<0||seen.has(r.idx))return null;
   seen.add(r.idx);matched.push(letters[r.idx]);
   if(r.fuzzy)anyFuzzy=true;
  }
  return {key:matched.sort().join(''),fuzzy:anyFuzzy};
 };
 const punctParts=raw.split(/[,，;；、\n]+/).map(clean).filter(Boolean);
 if(punctParts.length>=2){
  const r1=tryParts(punctParts);
  if(r1)return r1;
  // Handle mixed Chinese list like "甲、乙和丙"
  const expanded=[];
  for(const p of punctParts){
   const single=matchSingleOption(p,normOpts);
   if(single.idx>=0)expanded.push(p);
   else expanded.push(...p.split(/[和及]/).map(clean).filter(Boolean));
  }
  if(expanded.length>punctParts.length){
   const r2=tryParts(expanded);
   if(r2)return r2;
  }
 }
 if(/[和及]/.test(raw)){
  const r3=tryParts(raw.split(/[,，;；、\n]+|\s*[和及]\s*/));
  if(r3)return r3;
 }
 if(/\s{2,}/.test(raw)){
  const r4=tryParts(raw.split(/\s{2,}/));
  if(r4)return r4;
 }
 // 3. Unambiguous exact cover segmentation (no delimiters)
 const covered=coverOptionsExact(a,normOpts);
 if(covered)return {key:covered,fuzzy:false};
 // 4. Conservative single-option similarity fallback
 const single=matchSingleOption(raw,normOpts);
 if(single.idx>=0)return {key:letters[single.idx],fuzzy:single.fuzzy};
 return {key:'',fuzzy:false};
}
function matchAnswer(text,opts){
 return alignAnswer(text,opts).key;
}
function auditRows(rows){
 const counts=new Map();
 for(const r of rows)if(r.options.length)counts.set(r.options.length,(counts.get(r.options.length)||0)+1);
 const common=[...counts].sort((a,b)=>b[1]-a[1])[0];
 rows.forEach((r,i)=>{
   const prev=rows[i-1];
   if(prev&&prev.chapter===r.chapter&&+r.no>1&&+r.no!==+prev.no+1)addCheck(r,'题号不连续');
   if(common&&common[1]>=rows.length*.8&&r.options.length&&r.options.length<common[0])addCheck(r,'选项数量偏少');
   if(new Set(r.options.map(sameText)).size!==r.options.length)addCheck(r,'选项重复');
   if(!r.raw)r.raw=[r.no+'. '+r.stem,...r.options.map((o,k)=>letters[k]+'. '+o),r.answer,r.note].join('\n');

 });
 return rows;
}
// Normalize OCR typography only for comparisons. Preserve original answers for review.
function quizText(s){
 return s.replace(/["“”]/g,'"').replace(/C[I1](?=[-−])/g,'Cl').replace(/−/g,'-');
}
// Offline line classifier for screenshot controls and scanned option markers.
function optionLine(s,expected){
 const m=s.match(/^([○〇O0o●□◎◉☑✅✔口)）:：\s]{0,6}|[Cc]\s+)([A-Ha-hＡ-Ｈａ-ｈ∈Єє])([.．、:：，,·)）-]?)(\s*)(.+)$/);
 if(!m)return null;
 const label=normalize(m[2]).toLowerCase().replace(/[∈Єє]/,'e');
 const k=label.charCodeAt(0)-97;
 const x=[1,!!m[1],!!m[3],!!m[4],k===expected,k===0,/^[a-zA-Z]/.test(m[5]),/^[一-龥]/.test(m[5]),/^[型类与和或组]/.test(m[5]),m[5].length>2].map(Number);
 return {label,x,body:m[5],marked:/[●◉☑✅✔]/.test(m[1]||'')};
}
function quizLabel(s,expected){
 const prefix=s.match(/^[A-Ha-h]\s+([A-Ha-h])[.．、]/);
 if(prefix&&prefix[1].toUpperCase()===letters[expected])s=s.slice(1).trimStart();
 const h=optionLine(s,expected);
 if(!h||typeof quizWeights==='undefined'||h.x.reduce((v,x,i)=>v+x*quizWeights[i],0)<1)return s;
 return (h.marked?'⟪选⟫':'')+h.label+'. '+h.body;
}
function splitQuizMultiOptions(line){
 if(!line||/^(?:正确答案|参考答案|答案|我的答案|您的答案|你的答案|试题\s*\d+)/.test(line))return [line];
 const re=/(?:^|(?<=\s|[✅✔☑❌✗✘]))(?:[○〇O0o●◉□◎☑✅✔❌]\s*)?([a-hA-H∈Єє])\s*[.．、:：)）](?!\d)/g;
 const hits=[...line.matchAll(re)].map(m=>{
  const ch=m[1].toLowerCase().replace(/[∈Єє]/,'e');
  return {index:m.index,k:ch.charCodeAt(0)-97,raw:m[0]};
 });
 if(hits.length<2)return [line];
 // Select longest strictly ascending consecutive option sequence (step === 1)
 let best=[];
 for(let i=0;i<hits.length;i++){
  const seq=[hits[i]];
  for(let j=i+1;j<hits.length;j++){
   if(hits[j].k===seq.at(-1).k+1&&hits[j].index>seq.at(-1).index+seq.at(-1).raw.length)seq.push(hits[j]);
  }
  if(seq.length>best.length)best=seq;
 }
 if(best.length<2)return [line];
 const out=[];
 if(best[0].index>0){
  const head=clean(line.slice(0,best[0].index));
  if(head)out.push(head);
 }
 for(let i=0;i<best.length;i++){
  const start=best[i].index;
  const end=i+1<best.length?best[i+1].index:line.length;
  const seg=clean(line.slice(start,end));
  if(seg)out.push(seg);
 }
 return out.length?out:[line];
}
function parseQuiz(raw){
 const out=[];
 let serial=0;
 const blocks=raw.replace(/\r/g,'').replace(/^[^\n]{0,15}(?:正确|错误|IEW)\s*[。.”]?\s*得分[^\n]*$/gm,line=>{serial++;return '试题 '+(line.match(/试题\s*(\d+)/)?.[1]||serial)}).split(/(?:^|\n)[ \t]*试题\s*(\d+)[^\n]*\n/);
 for(let j=1;j<blocks.length;j+=2){
   const no=blocks[j],block=blocks[j+1];
   let stem='',options=[],part=-1,solution='',check='',used=[],typeHint='',subjectiveMode=false;
   const markedSet=new Set();
   const body=block.replace(/^(\d)\s*([+−-])\s*\n([○〇O0]?\s*[a-h][.．]\s*[A-Z][a-z])(?=\s)/gm,'$3$1$2');
   const quizLines=body.split('\n').map(clean).filter(Boolean).flatMap(splitQuizMultiOptions);
   for(let ix=0;ix<quizLines.length;ix++){
     let s=quizLines[ix];
     if(!/\s{2,}(?:[○〇O0o●◉□◎]\s*)?[a-hA-H∈Єє][.．、:：)）]/.test(s))s=s.replace(/\s{5,}\S{1,5}$/,'');
     if(!s||/^(?:正|确|错|误|正确|错误|选择一项.*|选择一项或多项.*|标记试题|通知菜单.*|file:.*|\/|\d{4}\/\d+\/.*|[\uE000-\uF8FF]+)$/.test(s))continue;
     if(/^(?:correct|incorrect)\s*feedback\s*[:：]?$/i.test(s))continue;
     const kindLine=s.match(/^(?:题型\s*[:：]\s*)?(?:[【\[（(]\s*)?(单项选择题?|单选题?|多项选择题?|多选题?|不定项选择题?|判断题?|填空题?|简答题?|问答题?|名词解释|论述题?)(?:\s*[】\]）)])?\s*(.*)$/);
     if(kindLine&&(!kindLine[2]||/^[【\[（(]/.test(s))){
       typeHint=sectionTypeOf(kindLine[1])||kindLine[1];subjectiveMode=isSubjective(typeHint);used.push(s);
       s=kindLine[2];if(!s)continue;
     }
     if(/^正确答案(?:是|为|[:：])/.test(s)){
       const leading=s.replace(/^正确答案[是为]?\s*[:：]?\s*/,'');used.push(s);
       if(options.length){
         solution=leading;
         for(let k=ix+1;k<quizLines.length&&!alignAnswer(solution,options).key;k++){
           const tail=quizLines[k];
           if(/^(?:首页|开始于|完成于|结束回顾|试题\s*\d+|(?:我|您|你)的(?:答案|回答))/.test(tail))break;
           const contSingle=options.some(o=>sameText(o).startsWith(sameText(solution+tail)));
           const contMulti=/[,，、；;和及]\s*$/.test(solution)&&options.some(o=>sameText(o).startsWith(sameText(tail)));
           if(!contSingle&&!contMulti)break;
           solution+=tail;used.push(tail);
         }
       }else{
         const parts=[leading];
         for(let k=ix+1;k<quizLines.length;k++){
           const tail=quizLines[k];
           if(/^(?:首页|开始于|完成于|结束回顾)/.test(tail))break;
           parts.push(tail);used.push(tail);
         }
         solution=parts.join('\n');
       }
       break
     }
     if(/^(?:我|您|你)的(?:答案|回答)/.test(s))continue;
     if(/^(首页|开始于|完成于|结束回顾)/.test(s))break;
     used.push(s);
     if(subjectiveMode){
       stem+=stem?'\n'+s:s;
       continue;
     }
     let lineMarked=/^[●◉✅✔☑]\s*[)）]?\s*(?=[a-hA-Hé∈Єє])/.test(s)||/[✅✔☑⟪]/.test(s);
     s=quizLabel(s,part+1);
     if(s.startsWith('⟪选⟫')){lineMarked=true;s=s.slice(3);}
     s=s.replace(/^[○〇O0o●◉□✅✔☑]\s*[)）]?\s*(?=[a-hA-Hé∈Єє])/,'')
        .replace(/^[é∈Єє](?=[.,．、，:：\s·])/,'e').replace(/^([a-h])[-·]/,'$1.')
        .replace(/“([^“”"]{1,30})[“"]/g,'“$1”').replace(/"([^"]{1,30})"/g,'“$1”');
     // If two labelled options enclose exactly as many short lines as missing
     // labels, preserve the lines as tentative options and require verification.
     if(part>=0&&part<7&&/^[一-龥]/.test(s)&&!/^.[a-h][.、:：,，]/.test(s)&&s.length<50){
       for(let n=ix+1;n<Math.min(ix+7,quizLines.length);n++){
         const label=quizLines[n].match(/^[○〇O0o●◉□✅✔☑]?\s*([a-h∈Єє])[.·、:：]/);
         if(label){
           const lbl=label[1].toLowerCase().replace(/[∈Єє]/,'e');
           if(letters.indexOf(lbl.toUpperCase())===part+1+n-ix){
             s=letters[part+1].toLowerCase()+'.'+s;check='核对自动补齐的选项序号';
           }
           break;
         }
         if(/答案|得分|试题/.test(quizLines[n]))break;
       }
     }
     if(part>=0&&part<7&&s[0]?.toUpperCase()===letters[part+1]&&/^[A-Ha-h][一-龥]/.test(s)){
       s=s[0].toLowerCase()+'.'+s.slice(1);check='核对选项序号';
     }
     s=s.replace(/^[口局回〇O©○□]\s*(?=[“<])/,'').replace(/^[〇O口]{1,2}([a-e])\1(?=[.，,])/,'$1').replace(/^5\s+(?=\S)/,'5. ').replace(/^[^\s]{1,2}\s+_?(?=[a-h<5“。]\s*[.,，、])/,'').replace(/^([a-e])\1\s+/,'$1. ').replace(/^[©○●◉◎□☑✅✔口O三号]\s*(?=[a-h<“.])/,'');
     const m=s.match(/^([a-h]|[<“5。])\s*[.,．、，:：]\s*(.*)$|^([a-h])\s+(.+)$/);
     if(m||part>=0&&/^[.．]\s*/.test(s)){
       const id=m&&(m[1]||m[3]);
       const n=id&&/[a-h]/.test(id)?letters.indexOf(id.toUpperCase()):part===0&&['<','“','5'].includes(id)?2:part+1;
       if(n!==part+1||!id||!/[a-h]/.test(id))check='核对选项序号';
       if(options[n]){check='选项序号重复';s=options[n]+' / '+s}
       const duplicate=options[n];part=n;
       while(options.length<=part)options.push('');
       const val=duplicate?s:m?(m[2]??m[4]):s.slice(1).trim();
       options[part]=val.replace(/^(?:[．、,，]+|\.(?!\d))+\s*/,'');
       if(lineMarked||/[✅✔☑]|⟪标⟫/.test(val))markedSet.add(part);
     }else if(part<0)stem+=s;
     else{
       options[part]+=s;
       if(lineMarked||/[✅✔☑]|⟪标⟫/.test(s))markedSet.add(part);
     }
   }
   const stemHint=extractStemTypeHint(stem);
   stem=stemHint.stem;
   if(stemHint.type&&!typeHint)typeHint=stemHint.type;
   if(isSubjective(typeHint)||(!typeHint&&!options.length)){
     const type=isSubjective(typeHint)?typeHint:(guessTypeFromStem(stem)||types[4]);
     const parsed=splitSummaryEntry([solution]);
     out.push({no,chapter:'',stem:clean(stem),options:[],answer:clean(parsed.answer),note:clean(parsed.note),type,check,raw:'试题 '+no+'\n'+used.join('\n')});
     continue;
   }
   options=options.map(cleanOptionDisplay);
   const checks=check?[check]:[];
   const addQuizCheck=msg=>{if(msg&&!checks.includes(msg))checks.push(msg);};
   const markedList=[...markedSet].filter(k=>k>=0&&k<options.length).sort((a,b)=>a-b).map(k=>letters[k]);
   const markKey=markedList.length>=1&&markedList.length<options.length?markedList.join(''):'';
   let answer='';
   if(solution){
     let aligned=alignAnswer(solution,options);
     if(!aligned.key&&/^[A-H](?:[\s,，、;；]*[A-H])*$/i.test(clean(solution))){
       const ls=[...new Set(clean(solution).toUpperCase().replace(/[^A-H]/g,''))].filter(c=>options[letters.indexOf(c)]).sort().join('');
       if(ls)aligned={key:ls,fuzzy:false};
     }
     if(!aligned.key){
       const qt=alignAnswer(quizText(solution),options.map(quizText));
       if(qt.key){aligned=qt;addQuizCheck('核对原文符号');}
     }
     if(aligned.key){
       answer=aligned.key;
       if(aligned.fuzzy)addQuizCheck('答案按相似度匹配，请核对');
     }else if(options.length>1){
       addQuizCheck('答案文字与选项不一致');
     }
   }else if(markKey){
     answer=markKey;
     addQuizCheck('答案来自选项标记，请核对');
   }
   const finalType=answer.length>1?types[1]:(typeHint||types[0]);
   out.push({no,chapter:'',stem,options,answer,type:finalType,check:checks.join(' · '),
      note:!answer&&solution?'原文答案：'+solution:'',raw:'试题 '+no+'\n'+used.join('\n')});
 }
  return normalizeQuestions(auditRows(out));
}
function answerHeadingInfo(t){
 const s=clean(t);
 const m=s.match(/^(?:【|\[)?\s*(参考答案|正确答案|标准答案|试题答案|答案汇总|答案表|答案解析|答案与解析|参考答案及解析|答案|答|解析|详解|解释|解答|分析)\s*(?:】|\]|[:：])\s*[:：]?\s*(.*)$/);
 if(m)return {kind:/解析|详解|解释|解答|分析/.test(m[1])?'note':'answer',label:m[1],rest:m[2]||''};
 const bare=s.replace(/[：:。]\s*$/,'');
 if(/^(?:参考答案|正确答案|标准答案|试题答案|答案汇总|答案表|答案解析|答案与解析|参考答案及解析|答案)$/.test(bare))return {kind:/解析/.test(bare)?'note':'answer',label:bare,rest:''};
 if(/^(?:解析|详解|解释|解答|分析)$/.test(bare))return {kind:'note',label:bare,rest:''};
 return null;
}
function isSummaryLabel(label){return /^(?:参考答案|正确答案|标准答案|答案汇总|答案表|答案解析|答案与解析|参考答案及解析|答案)$/.test(label)}
function numberStyle(t){
 if(/^\s*第\s*\d+\s*题/.test(t))return 'di';
 if(/^\s*[（(]\s*\d+\s*[）)]/.test(t))return 'paren';
 if(/^\s*\d+\s*[.、．:：)）]/.test(t))return 'dot';
 return '';
}
function guessTypeFromStem(stem){
 const s=clean(stem);
 if(blankCount(s))return types[3];
 if(/^名词解释/.test(s))return types[5];
 if(/^(?:论述|试述|试论述)/.test(s))return types[6];
 if(/^(?:简述|试述|说明|比较|分析|何谓|什么是|为什么|如何|请|举例|列举|解释|阐述|评价)/.test(s)||/[?？]\s*$/.test(s))return types[4];
 return '';
}
function looksLikeQuestionText(body){
 const s=clean(body);
 return /[?？]\s*$/.test(s)||(s.length>=12&&/[?？]/.test(s))||/[（(]\s*\d+\s*分\s*[）)]/.test(s)||
  /^(?:简述|试述|论述|试举例|试论述|说明|比较|分析|何谓|什么是|为什么|如何|请|举例|列举|名词解释|计算|案例|病例|解释|阐述|评价|原则|意义|措施|步骤|机制|特点|区别|联系|应用|诊断|治疗|护理|预防|指出|标出|写出|填出|概述|Describe|Explain|List)/i.test(s)||
  /(?:回答不少于|字数大于|请系统回答|请结合|请说明|请分析|是什么|有何特点|如何理解)/.test(s);
}
function splitSummaryEntry(lines){
 let raw=lines.map(clean).filter(Boolean).join('\n').trim();
 raw=raw.replace(/^(?:(?:参考|正确|标准)?答案|答)\s*[:：]\s*/,'');
 const re=/(?:^|\n|\s)(?:【\s*(?:答案解析|试题解析|解析|详解|答案详解)\s*】|(?:答案解析|试题解析|解析|详解|答案详解|解题思路|评分标准)\s*[:：])/;
 const m=raw.match(re);
 if(m)return {answer:raw.slice(0,m.index).trim(),note:raw.slice(m.index+m[0].length).trim()};
 const bare=raw.match(/(?:^|\n)\s*(?:解析|详解)\s*(?=\n|$)/);
 if(bare)return {answer:raw.slice(0,bare.index).trim(),note:raw.slice(bare.index+bare[0].length).trim()};
 return {answer:raw,note:''};
}
function parse(raw){
 raw=raw.replace(/^(试题[ \t]*\d+)[ \t]*\r?\n[ \t]*((?:正确|错误)[ \t]*得分)/gm,'$1 $2')
   .replace(/^答案与解析[：:]\s*([A-N]+)\s*$/gm,'答案：$1');
 if(/^[A-N][.．、]/m.test(raw)&&!/^试题\s*\d+[^\n]*(?:标记试题|得分)/m.test(raw))
   raw=raw.replace(/(\n[ \t]*试题[ \t]*\d+[ \t]*){2,}\s*$/,'');

 if(/(?:^|\n)\s*试题\s*\d+[^\n]*(?:得分|标记试题)/.test(raw)&&/正确答案/.test(raw))return parseQuiz(raw);
 let chapter='',section='',q,part,rows=[],batch=new Map(),end=false,summaries=[],summary=null,summaryPart='answer';
 function begin(no,stem,style){
   if(batch.has(+no))batch=new Map();
   end=false;q={no,raw:no+'. '+stem,chapter,stem:'',options:[],answer:'',note:'',type:section,style:style||numberStyle(no+'. '+stem)};rows.push(q);batch.set(+no,q);part='stem';if(stem)line(stem)}
  function line(t){
   if(!t)return;
   const a=answerHeadingInfo(t);
   if(a){part=a.kind;t=a.rest;if(!t)return}
   const subjective=isSubjective(section)||(q&&isSubjective(q.type));
   const allowOptions=!subjective&&(part==='stem'||typeof part==='number');
   const o=allowOptions&&t.match(/^(?:([●◉✅✔☑])\s*|[○〇□◎]\s*)?(?:[（(]([A-N])[)）]|([A-N])\s*([.．、:：)）]))\s*(.*)$/);
   if(o&&!a){
     part=letters.indexOf(o[2]||o[3]);
     let rest=o[5];
     const d=o[4]||'';
     if(/[.．]/.test(d))rest=rest.replace(/^(?:．+|\.(?!\d))+\s*/,'');
     else if(d==='、')rest=rest.replace(/^、+\s*/,'');
     else if(/[,，]/.test(d))rest=rest.replace(/^[,，]+\s*/,'');
     t=(o[1]?'⟪选⟫':'')+rest;
   }
   if(o&&!a&&allowOptions&&q.options.length===part&&part<letters.length-1){
     const split=t.split(new RegExp('\\s{2,}'+letters[part+1]+'(?=[一-龥])'));
     if(split.length===2){
       q.options.push(split[0].trim());line(letters[part+1]+'. '+split[1]);return
     }
   }
   if(typeof part==='number'){while(q.options.length<=part)q.options.push('');q.options[part]+=(q.options[part]?' ':'')+t}
   else q[part]+=(q[part]?'\n':'')+t;
 }
const rawLines=normalize(raw)
  .replace(/^(?:微信公众号|公众号)[^\n]*\d+\s*\/\s*\d+\s*$/gm,'')
  .replace(/^[ \t]*(?:【|\[)(单选题?|多选题?|判断题?|填空题?|简答题?|问答题?|名词解释|论述题?)(?:】|\])\s*(\d+\s*[.、．])/gm,'$2【$1】')
  .replace(/^([^\n]{6,60})\n(?=[一二三四五六七八九十]+、(?:填空|多项选择|单项选择|判断|简答|问答|名词解释|论述)题)/gm,(v,line)=>raw.indexOf(line)!==raw.lastIndexOf(line)?'':v)
 .replace(/[（(]\s*[（(]?\s*([A-N])(?:\s+\1)?\s*[）)](?:[）)])?(?=\s*[。.]?\s*(?:\n|$))/g,'（$1）')
 .replace(/[（(]\s*([A-N])\s*[。.]?[ \t]*\n(?=A[.、．])/g,'（$1）\n')
 .replace(/(^|\n)(\d+)[.．、]\s*([^\n]+?)\s+[Cc〈]\s+([A-E]{2,5})\s*[）)]\s*[。.]?(?=\n|$)/g,'$1$2. $3（$4）')
 .replace(/^(\d{1,3})[,，](?=\s*[^\d])/gm,'$1、')
 .replace(/^[ \t]*\d+\s*\/\s*\d+\s*$/gm,'')
 .replace(/(^|\s)[”=“](?=[A-N][.、．])/g,'$1')
 .replace(/(^|[\s✅✔☑❌○〇□◎●◉])([∈Єє])(?=[.．、)）])/g,'$1E')
 .replace(/(^|[\s✅✔☑❌○〇□◎●◉])([a-n])(?=[.．、)）])/g,(_,sp,k)=>sp+k.toUpperCase())
 .replace(/([✅✔☑❌])(?=(?:[○〇□◎●◉]\s*)?[A-N][.．、)）])/g,'$1\n')
 .replace(/([一-龥，。？）])([A-E])(?=[.．、][一-龥])/g,'$1\n$2')
 .replace(/(答案\s*[:：]\s*)([a-n]+)(?=\s|$)/g,(_,p,k)=>p+k.toUpperCase()).replace(/\r\n?/g,'\n')
 .split('\n').map(ln=>{
   const startOpt=ln.match(/^\s*(?:[●◉○〇□◎✅✔☑]\s*)?(?:[（(]([A-N])[)）]|([A-N])[.．、:：)）])\s*/);
   if(!startOpt)return ln.replace(/[ \t　]+(?=(?:[●◉○〇□◎✅✔☑]\s*)?[（(]?[A-N][.．、:：)）])/g,'\n');
   let cur=letters.indexOf(startOpt[1]||startOpt[2]);
   let out=ln.slice(0,startOpt[0].length),rest=ln.slice(startOpt[0].length);
   const re=/[ \t　]+(?=(?:[●◉○〇□◎✅✔☑]\s*)?[（(]?([A-N])[.．、:：)）])/g;
   let last=0,m;
   while((m=re.exec(rest))){
     const nextIdx=letters.indexOf(m[1]);
     if(m.index>last&&rest.slice(last,m.index).trim()&&nextIdx>cur){
       out+=rest.slice(last,m.index)+'\n';
       last=m.index+m[0].length;
       cur=nextIdx;
     }
   }
   return out+rest.slice(last);
 }).join('\n')
 .replace(/(?:【|\[)?(?:参考答案|正确答案|标准答案|试题答案|答案解析|答案|解析|详解)(?:】|\]|[：:])/g,v=>'\n'+v)
  .replace(/(^|\n)(?:参考|标准|正确)?答案[:：]\s*(?=\d+\s*[.、．:：)）]\s*[A-N])/g,'\n答案汇总\n')
  .split('\n').map(clean);
 const lines=[],blankBefore=[];let gap=false;
 for(const text of rawLines){if(!text){gap=true;continue}lines.push(text);blankBefore.push(gap);gap=false}
 const questionNumber=/^(?:第\s*(\d+)\s*题[：:.、]?|[（(](\d+)[)）]|(\d+)\s*[.．、:：)）])\s*(.*)$/;
 function assign(no,answer){
   const item=batch.get(+no);
   if(item){
     item.raw+='\n答案表 '+no+'. '+answer;
     if(item.key&&item.key!==answer)item.extraKey=item.key;
     item.key=answer;
   }
 }
 const pairPattern=/(?:^|[\s,，;；])(\d+)\s*[.、．:：)）]?\s*([A-N]+|正确|错误|对|错|√|×)(?=$|[\s,，;；])/g;
 function subjectiveQuestion(){
   if(section)return isSubjective(section);
   if(!q)return false;
   if(isSubjective(q.type))return true;
   if(q.options.length)return false;
   return isSubjective(guessTypeFromStem(q.stem))&&(blankCount(q.stem)>0||!!q.answer||!!q.note);
 }
 function looksLikeQuestionSectionAfter(i){
   const m=(lines[i+1]||'').match(questionNumber);
   if(!m)return false;
   const body=m[4]||'';
   if(blankCount(body)||looksLikeQuestionText(body))return true;
   return /^(?:答|答案|参考答案|标准答案|解析|详解)[：:]?/.test(lines[i+2]||'');
 }
 function startsSummary(i,label){
   const next=lines[i+1]||'';
   if(/汇总|表|与解析|及解析|和解析/.test(label))return true;
   if(sectionTypeOf(next)){
     for(let j=i+2;j<Math.min(lines.length,i+16);j++){
       if(sectionTypeOf(lines[j]))continue;
       return !!lines[j].match(questionNumber);
     }
     return false;
   }
   const top=next.match(questionNumber);
   if(!top){
     if(!q||rows.length<2||!rows.every(r=>!r.answer))return false;
     const block=[];
     for(let j=i+1;j<lines.length&&!sectionTypeOf(lines[j]);j++)block.push(lines[j]);
     return block.length===rows.length;
   }
   if(!q)return true;
   if(q.answer||q.note)return true;
   const nums=[];
   for(let j=i+1;j<lines.length&&nums.length<50;j++){
     if(sectionTypeOf(lines[j]))break;
     const m=lines[j].match(questionNumber);
     if(m)nums.push(String(m[1]||m[2]||m[3]));
   }
   if(rows.length>1&&q&&!nums.includes(String(q.no)))return false;
   return nums.some(n=>rows.some(r=>String(r.no)===n));
 }
 function addSummaryEntry(no,text){
   const entry={no:String(no||''),groupType:summary.groupType||'',lines:[clean(text)]};
   summary.entries.push(entry);summary.current=entry;summaryPart='answer';
 }
 function appendSummary(text){
   if(!summary.current)return;
   summary.current.lines.push(text);
 }
 function isNewSubjectiveQuestion(no,body,style,i){
   if(!q)return true;
   const num=Number(no),prev=Number(q.no)||0,expected=prev+1;
   const sameStyle=!q.style||!style||q.style===style;
   const type=section||q.type||guessTypeFromStem(q.stem);
   if(num<=prev)return false;
   const prompt=looksLikeQuestionText(body),blanks=blankCount(body)>0;
   if(part==='stem'){
     if(num!==expected||!sameStyle)return false;
     if(type===types[3]&&blanks)return true;
     if(prompt)return true;
     if(blankBefore[i]&&(blanks||prompt||type===types[3]||type===types[5]||type===types[4]||type===types[6]))return true;
     return false;
   }
   if(type===types[5]&&num===expected&&sameStyle)return true;
   if(num===expected){
     if(prompt&&sameStyle)return true;
     if(type===types[3]&&blanks&&sameStyle)return true;
     if(blankBefore[i]&&sameStyle&&(prompt||blanks||type===types[5]))return true;
     return false;
   }
   return num>expected&&prompt&&sameStyle&&blankBefore[i];
 }
 for(let i=0;i<lines.length;i++){
   let t=lines[i];
   if(/^[-—_]{5,}$/.test(t))continue;
   const next=lines[i+1]||'';
   if(summary){
     const sumSub=t.match(/^(?:[一二三四五六七八九十]+[、.．]\s*)?(单项选择题?|单选题?|A\s*[1-4]\s*型题|B\s*1?\s*型题|多项选择题?|多选题?|X\s*型题|判断题?|填空题?|简答题?|问答题?|名词解释题?|论述题?)[^。\n]*(?:参考答案|答案要点|答案汇总|答案与解析)/i);
     if(sumSub){
       summary.groupType=sectionTypeOf(sumSub[1])||'';summary.current=null;summaryPart='answer';continue;
     }
     const group=sectionTypeOf(t);
     if(group){
       if(looksLikeQuestionSectionAfter(i)){
         summaries.push(summary);summary=null;
         section=group;q=null;part='stem';end=false;continue;
       }
       summary.groupType=group;summary.current=null;summaryPart='answer';continue;
     }
     const head=answerHeadingInfo(t);
     if(head){
       if(head.kind==='note'){
         if(summary.current){summary.current.lines.push(head.rest?'解析：'+head.rest:'解析：');summaryPart='note'}
       }else if(head.rest){
         appendSummary(head.rest);summaryPart='answer';
       }
       continue;
     }
     const ranges=[...t.matchAll(/(\d+)\s*[-~—至]\s*(\d+)\s*[:：]?\s*([A-N]+)/g)];
     if(ranges.length&&ranges.every(m=>+m[2]-m[1]+1===m[3].length)){
       for(const m of ranges)[...m[3]].forEach((letter,j)=>addSummaryEntry(+m[1]+j,letter));
       summary.current=null;continue;
     }
     const pairs=[...t.matchAll(pairPattern)];
     if(pairs.length>1){for(const m of pairs)addSummaryEntry(m[1],m[2]);summary.current=null;continue}
     const n=t.match(questionNumber);
     if(n){
       const no=n[1]||n[2]||n[3],body=n[4]||'';
       const lastNo=summary.entries.length?Number(summary.entries.at(-1).no):0;
       if(!summary.current||Number(no)===lastNo+1){addSummaryEntry(no,body);continue}
       appendSummary(t);continue;
     }
     if(summary.bare){
       const row=rows[summary.entries.length];
       if(row){const entry={no:String(row.no),groupType:summary.groupType||'',lines:[t]};summary.entries.push(entry);summary.current=entry;continue}
     }
     appendSummary(t);continue;
   }
   const inlineType=t.match(/^(\d+)\s*[.、．]\s*[【\[]\s*(单项选择题?|单选题?|多项选择题?|多选题?|不定项选择题?|判断题?|填空题?|简答题?|问答题?|名词解释题?|论述题?)\s*[】\]]\s*(.*)$/);
   if(inlineType){
     const type=sectionTypeOf(inlineType[2]);
     if(type){section=type;q=null;batch.clear();end=false;t=inlineType[1]+'. '+inlineType[3]}
   }
   if(/^[一-龥\s]{2,24}$/.test(t)&&!/(题|答案|汇总|表)$/.test(t)&&!/^(?:参考|标准|正确)?答案/.test(t)){
     if(/^[-—]{5,}$/.test(next)||Array.from(next.matchAll(pairPattern)).length>1)continue;
     if(/^1[.、．]/.test(next)){chapter=t;section='';q=null;end=false;batch.clear();continue}
   }
   if(/^[一-龥]{2,16}1[.．][A-N]\s+2[.．]/.test(t))t=t.replace(/^[一-龥]+/,'');
   const ranges=[...t.matchAll(/(\d+)\s*[-~—至]\s*(\d+)\s*[:：]?\s*([A-N]+)/g)];
   if(ranges.length&&ranges.every(m=>+m[2]-m[1]+1===m[3].length)){
     for(const m of ranges)[...m[3]].forEach((letter,j)=>assign(+m[1]+j,letter));
     end=true;continue;
   }
   if(/^(?:第[一二三四五六七八九十\d]+[章节篇]|专题[一二三四五六七八九十\d]+)/.test(t)&&t.length<75){chapter=t;section='';q=null;end=false;batch.clear();continue}
   const modeType=sectionTypeOf(t);
   if(modeType){section=modeType;q=null;end=false;continue}
   const heading=answerHeadingInfo(t);
   if(heading&&!heading.rest&&isSummaryLabel(heading.label)&&startsSummary(i,heading.label)){
     summary={entries:[],current:null,groupType:'',start:i,bare:!lines[i+1]?.match(questionNumber)&&!sectionTypeOf(lines[i+1]||'')};summaryPart='answer';continue;
   }
   const pairs=[...t.matchAll(pairPattern)];
   if(pairs.length>1||end&&pairs.length){for(const m of pairs)assign(m[1],m[2]);end=true;continue}
   if(end&&/^[A-N]{2,}$/.test(t)&&batch.size===t.length){[...t].forEach((v,i)=>assign(i+1,v));continue}
   if(end&&q&&!/^\d+[.、．]/.test(t)){q.answer=t;end=false;continue}
   const n=t.match(questionNumber);
   if(n){
     const no=n[1]||n[2]||n[3],body=n[4]||'',style=numberStyle(t);
     if(q&&subjectiveQuestion()){
       if(isNewSubjectiveQuestion(no,body,style,i)){begin(no,body,style);continue}
       q.raw+='\n'+t;line(t);continue;
     }
     if(/^\d+\.\d/.test(t)&&q&&+n[3]!==+q.no+1&&!/^[A-N][.．、]/.test(next)){line(t);continue}
     begin(no,body,style);continue;
   }
   if(q&&part==='answer'&&q.answer&&/^A[.、．:：]/.test(next)&&!subjectiveQuestion()){begin(String(rows.length+1),t);continue}
   if(!q){if(section||lines.length===1||/^[AＡ][.、．:：]/.test(next))begin(String(rows.length+1),t);continue}
   q.raw+='\n'+t;
   if(part==='stem'&&/^[A-N]$/.test(t)&&/^A[.、．:：]/.test(next)&&!subjectiveQuestion()){q.answer=t;continue}
   line(t)
 }
 if(summary){summaries.push(summary);summary=null}
 function applySummaryEntry(target,entry){
   const {answer:rawAnswer,note:rawNote}=splitSummaryEntry(entry.lines);
   const answer=clean(rawAnswer),note=clean(rawNote);
   target.raw=(target.raw||'')+'\n答案表 '+entry.no+'. '+entry.lines.join('\n');
   if(target.options.length){
     let value=normalize(answer);
     if(/^[A-N](?:[\s,，、;；]*[A-N])*$/.test(value))value=[...new Set(value.replace(/[^A-N]/g,''))].sort().join('');
     else value=matchAnswer(value,target.options)||value;
     if(!value)return;
     if(target.answer&&sameText(target.answer)!==sameText(value)){
       addCheck(target,'原文答案冲突，请核对');
       target.note='原文答案冲突 '+target.answer+' / '+value+'\n'+[note,target.note].filter(Boolean).join('\n');
     }else{
       target.answer=value;
       if(note)target.note=[target.note,note].filter(Boolean).join('\n');
     }
   }else{
     if(!answer&&!note)return;
     if(target.answer&&answer&&sameText(target.answer)!==sameText(answer)){
       addCheck(target,'原文答案冲突，请核对');
       target.note='原文答案冲突 '+target.answer+' / '+answer+'\n'+[note,target.note].filter(Boolean).join('\n');
     }else if(!target.answer&&answer)target.answer=answer;
     if(note)target.note=[target.note,note].filter(Boolean).join('\n');
   }
 }
 function assignSummaryEntries(){
   const used=new Set();
   for(const block of summaries){
     for(const entry of block.entries){
       if(!entry.no)continue;
       const group=entry.groupType||'';
       const pool=rows.filter(r=>!used.has(r)&&(!group||((r.type||inferQuestionType(r))===group)));
       let target=pool.find(r=>String(r.no)===String(entry.no));
       if(!target)target=pool[0];
       if(!target){
         if(rows.length)addCheck(rows.at(-1),`文末答案 ${entry.no} 未匹配，请核对`);
         continue;
       }
       used.add(target);
       applySummaryEntry(target,entry);
     }
   }
 }
 assignSummaryEntries();
 if(!rows.length&&lines.length&&lines.length<100&&lines.some(v=>/^(?:[A-N][.．、]|答案[:：])/.test(v))){
   begin('1',lines[0]);lines.slice(1).forEach(line)
 }
 for(const r of rows){
   const styled=[],signaled=[];
   r.options=r.options.map((v,k)=>{
     if(v.includes('⟪标⟫'))styled.push(letters[k]);
     if(v.includes('⟪选⟫')||/[✅✔☑]/.test(v)||/^[●◉]\s*/.test(v))signaled.push(letters[k]);
     return cleanOptionDisplay(v);
   });
   for(const k of ['answer','note','stem'])r[k]=r[k].replace(/⟪标⟫|⟪选⟫/g,'');
   const stemHint=extractStemTypeHint(r.stem);
   if(stemHint.type){r.type=stemHint.type;r.stem=stemHint.stem;}
   if(r.type===types[1]&&r.options.length)r.stem=r.stem.replace(/([^（(\s])\s+([A-N]{2,6})\s*[)）]([.。]?)$/,'$1（$2）$3');
   if(r.options.length)r.stem=r.stem.replace(/(_+)([a-n])(?=_+)/g,(_,p,c)=>p+c.toUpperCase());
   if(r.options.length&&/^[A-N]$/.test(r.key||'')){
     r.stem=r.stem.replace(new RegExp('([一-龥])\\s+'+r.key+'(?=的[一-龥]|可能|属于|导致|引起)'),'$1（　）');
   }
   const choiceish=r.options.length>0||r.type===types[2];
   let embedded=choiceish&&(
     (r.options.length&&r.stem.match(/_+\s*([A-N]+)(?![a-zA-Z0-9])\s*_*|(?:^|[^A-Za-z])([A-N])_{2,}/))||
     (r.options.length&&r.stem.match(/(?:[。！？\s]|^)\s*([A-N])\s*[。.]?$/))||
     r.stem.match(/[（(]\s*([A-N]|正确|错误|√|×|对|错)\s*[)）]/)||
     (r.options.length&&r.stem.match(/[（(]\s*([A-N]{2,8})\s*[)）]\s*[。？]?\s*$/)));
   if(embedded&&/^[（(]/.test(embedded[0])&&/^[A-N]+$/.test(embedded[1])){
     const prefix=r.stem.slice(0,embedded.index);
     const key=embedded[1];
     if(/(?:维生素|因子|蛋白|血型|抗体|辅酶|vitamin|factor)\s*$/i.test(prefix)||
        (/^(?:ACE|DNA|ADH|HLA|BUN|LDH|GABA|IgE|HCG|ECG|EEG|GFR)$/.test(key)&&!(/多选|不定项|多项选择/.test(prefix)||r.type===types[1]))||
        !r.options.length||[...key].some(c=>!r.options[letters.indexOf(c)]))embedded=null;
   }
   const inline=embedded&&(embedded[1]||embedded[2]);
   if(embedded)r.stem=r.stem.replace(embedded[0],embedded[2]?embedded[0].replace(/[A-N]_+$/,'______'):embedded[0].includes('_')?'______':'（　）');
   else if(r.options.length&&/^[A-N]$/.test(r.key||''))r.stem=r.stem.replace(new RegExp('([为是指]|\\s)'+r.key+'\\s*[。.]?$'),'$1（　）');
   const allMarks=[...new Set([...styled,...signaled])].sort();
   const mark=allMarks.length>=1&&allMarks.length<r.options.length?allMarks.join(''):'';
   let usedFuzzy=false;
   const explicitCandidates=[r.answer,inline,r.key,r.extraKey].filter(Boolean).map(v=>{
     let value=normalize(v);
     if(r.options.length&&/^[a-hA-H](?:[\s,，、;；]*[a-hA-H])*$/.test(value))value=value.toUpperCase();
     if(!r.options.length)return value;
     if(/^[A-N]+[.．、:：]\s*/.test(value)&&value.length>2){
       const m=value.match(/^([A-N]+)[.．、:：]\s*(.+)$/);
       if(m&&alignAnswer(m[2],r.options).key===m[1])return m[1];
     }
     if(/^[A-N](?:[\s,，、;；]*[A-N])*$/.test(value))return [...new Set(value.replace(/[^A-N]/g,''))].sort().join('');
     const aligned=alignAnswer(value,r.options);
     if(aligned.key){if(aligned.fuzzy)usedFuzzy=true;return aligned.key;}
     return value;
   });
   const answers=[...new Set(explicitCandidates)];
   delete r.extraKey;
   if(answers.length>1){
     r.note='原文答案冲突，请核对：'+answers.join(' / ')+'\n'+r.note;r.answer='';
   }else if(answers.length===1){
     r.answer=answers[0];
     if(usedFuzzy)addCheck(r,'答案按相似度匹配，请核对');
   }else if(mark){
     r.answer=mark;
     addCheck(r,signaled.length?'答案来自选项标记，请核对':'Word 格式标记');
   }else{
     r.answer='';
   }
   delete r.key;
   if(/^[A-N](?:[\s,，、;；]+[A-N])+$/.test(r.answer))r.answer=r.answer.replace(/[\s,，、;；]/g,'');
   const split=r.answer.match(/^([A-N]+|正确|错误|对|错|√|×)[。．.，,\s]+(.+)$/s);
   if(split&&!r.note&&(r.options.length||r.type==='判断题')){r.answer=split[1];r.note=split[2]}
   if(r.options.length&&!isSubjective(r.type)&&/^[A-N]{2,}$/.test(r.answer))r.type=types[1];
   const inferred=!r.type;
   if(inferred)r.type=inferQuestionType(r);
   if(r.type==='判断题'&&r.options.length===2&&/^(错|错误|否)/.test(r.options[0])){
     if(/^[AB]$/.test(r.answer))r.answer=r.answer==='A'?'错':'对';
     r.options=[];
   }
   r.answer=clean(r.answer);r.note=clean(r.note);
   settleQuestion(r,inferred);
   delete r.style;
 }
 return auditRows(rows);
}
function isWeChatUrl(url){
 return /(?:^|\/\/)mp\.weixin\.qq\.com(?:\/|$)/i.test(String(url||''));
}
function normalizeImportUrl(raw){
 let s=String(raw||'').trim();
 const found=s.match(/https?:\/\/[^\s<>"'）)】\]」』]+/i);
 if(found)s=found[0];
 else if(/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+(?:\/[^\s<>"'）)】\]」』]*)?$/i.test(s))s='https://'+s;
 s=s.replace(/[.,;，。；!！)）\]】>]+$/,'');
 if(/^http:\/\//i.test(s))s='https://'+s.slice(7);
 return s;
}
function extractPictureListUrls(html){
 const urls=[],seen=new Set();
 const block=html.match(/picture_page_info_list\s*=\s*\[([\s\S]*?)\]\.slice\(/i)||html.match(/picture_page_info_list\s*=\s*\[([\s\S]*?)\]\s*;/i);
 if(!block)return urls;
 for(const m of block[1].matchAll(/cdn_url\s*:\s*(?:JsDecode\()?\s*['"]([^'"]+)['"]/gi)){
   let u=m[1].replace(/\\x26/gi,'&').replace(/\\\//g,'/').replace(/&amp;/g,'&');
   if(/^http:\/\/mmbiz\.qpic\.cn\//i.test(u))u='https://'+u.slice(7);
   if(/^https:\/\/mmbiz\.qpic\.cn\//i.test(u)&&!seen.has(u)){seen.add(u);urls.push(u)}
 }
 return urls;
}
function isChoiceAnswerLine(s){
 return /^答案[：:]\s*([A-E](?:[\s,，、]*[A-E])*)\s*$/i.test(s);
}
function normalizeWeChatText(text){
 const noise=/^(?:——\s*祝你考试顺利\s*——|预览时标签不可点|微信扫一扫|关注该公众号|使用小程序|轻点两下取消赞|轻点两下取消推荐|选择一项[：:]?|（部分题目存在图片缺失[^）]*）)$/;
 let rawLines=text.replace(/\r\n?/g,'\n').split('\n').map(s=>s.replace(/\u00a0/g,' ').trim());
 const compact=[];let prevBlank=false;
 for(const s of rawLines){
   if(!s){if(!prevBlank&&compact.length){compact.push('');prevBlank=true}continue}
   if(noise.test(s))continue;
   compact.push(s);prevBlank=false;
 }
 let lines=compact;
 lines=lines.map(s=>s?s.replace(/^试题答案\s*[:：]\s*/,'答案：').replace(/^[1-9]\s*[.、．]\s*([A-N]\s*[.、．:：)）])/,'$1').replace(/^([A-E])\s+(?=\S)/,'$1. ').replace(/^([A-E])([一-龥])/,(_,k,ch)=>k+'. '+ch):'');
 // Drop standalone answer-section divider headers directly above "答案汇总" (e.g. "参考答案" + "客观题（第 1-70 题）")
 for(let i=lines.length-1;i>=1;i--){
   if(lines[i]==='答案汇总'){
     let j=i-1;
     while(j>=0&&(!lines[j]||/^(?:参考答案|标准答案|客观题|选择题)(?:[（(][^）)]*[）)])?\s*$/.test(lines[j]))){
       lines.splice(j,1);j--;i--;
     }
   }
 }
 // Fix false-positive letter-dot when a normal English sentence starts with "A " or "I ".
 const nonBlank=(idx,dir)=>{for(let j=idx+dir;j>=0&&j<lines.length;j+=dir)if(lines[j])return lines[j];return ''};
 lines=lines.map((s,i)=>{
   const m=s.match(/^([A-E])\. ([a-z].*)$/);
   if(!m)return s;
   const prev=nonBlank(i,-1),next=nonBlank(i,1);
   const nearOpt=/^[A-E][.．、]/.test(prev)||/^[A-E][.．、]/.test(next);
   return nearOpt?s:(m[1]+' '+m[2]);
 });
 // Auto-label 4-5 unlabelled option lines directly before "答案：A-E"
 for(let i=0;i<lines.length;i++){
   if(!isChoiceAnswerLine(lines[i]))continue;
   const prevIdx=[];
   for(let j=i-1;j>=0&&prevIdx.length<6;j--)if(lines[j])prevIdx.unshift(j);
   if(prevIdx.length>=2&&/^[A-E][.．、:：)）]/.test(lines[prevIdx.at(-1)]))continue;
   for(const count of [5,4]){
     if(prevIdx.length<=count)continue;
     const idxs=prevIdx.slice(prevIdx.length-count);
     const stemIdx=prevIdx[prevIdx.length-count-1];
     const slice=idxs.map(k=>lines[k]);
     const stem=lines[stemIdx]||'';
     if(slice.every(v=>v.length>=1&&v.length<=48&&!/^(?:答案|解析|第|[一二三四五六七八九十]+[、.．]|\d+[.、．]|[A-E][.．、]|\[图\d+\])/.test(v)&&!sectionTypeOf(v)&&!/[？?]\s*$/.test(v))&&
        stem.length>=4&&!/^(?:答案|解析)/.test(stem)&&!sectionTypeOf(stem)&&(/[？?：:(（)）]\s*$/.test(stem)||stem.length>12)){
       for(let k=0;k<count;k++)lines[idxs[k]]=letters[k]+'. '+slice[k];
       break;
     }
   }
 }
 // Auto-number unnumbered question blocks separated by "答案：" (e.g. WX_3, WX_4)
 const ansCount=lines.filter(l=>/^答案[：:]/.test(l)).length;
 const numberedCount=lines.filter(l=>/^\d+\s*[.、．)）]/.test(l)).length;
 if(ansCount>=3&&numberedCount<ansCount*0.35){
   const out=[];let qNo=0,needStart=true;
   const isChapterHeading=l=>/^[一二三四五六七八九十]+[、.．]\s*(?:\d{2,4}|.*(?:期末|考试|测验|真题|试卷|卷))/.test(l)&&!sectionTypeOf(l);
   for(let i=0;i<lines.length;i++){
     const l=lines[i];
     if(!l){out.push(l);continue}
     if(isChapterHeading(l)||sectionTypeOf(l)){out.push(l);needStart=true;continue}
     if(/^答案[：:]/.test(l)){
       out.push(l);
       const next=nonBlank(i,1),next2=nonBlank(lines.indexOf(next,i+1),1);
       const lookahead=lines.slice(i+1,i+12).filter(Boolean).slice(0,8);
       needStart=!next||isChapterHeading(next)||!!sectionTypeOf(next)||/^[A-E][.．、]/.test(next2)||
         (!/^(?:答案|解析)/.test(next)&&lookahead.some(v=>/^答案[：:]/.test(v)));
       continue;
     }
     if(needStart&&!/^(?:\d+\s*[.、．)）]|[A-E][.．、]|解析[：:]|\[图\d+\])/.test(l)){
       out.push((++qNo)+'. '+l);needStart=false;
     }else{
       out.push(l);
     }
   }
   lines=out;
 }
 return lines.join('\n');
}
function extractWebPage(html,sourceUrl=''){
 const raw=String(html||'');
 if(!/<(?:html|body|p|div|li|br|article|section)\b/i.test(raw)){
   return {title:'',text:raw,imageUrls:{},isWeChat:isWeChatUrl(sourceUrl),needsCapture:false};
 }
 const isWeChat=isWeChatUrl(sourceUrl)||/id=["']js_content["']|var\s+msg_title\s*=|wappoc_appmsgcaptcha|rich_media_content/i.test(raw);
 const tpl=document.createElement('template');tpl.innerHTML=raw;
 const container=tpl.content;
 const titleEl=container.querySelector('#activity-name')||container.querySelector('h1.rich_media_title');
 let title=clean(titleEl?.textContent||'');
 if(!title){
   const og=container.querySelector('meta[property="og:title"]')?.getAttribute('content');
   title=clean(og||'');
 }
 if(!title){
   const mt=raw.match(/var\s+msg_title\s*=\s*['"]([^'"]+)['"]/i);
   if(mt)title=clean(mt[1].replace(/\\x26/gi,'&').replace(/&amp;/g,'&'));
 }
 if(!title)title=clean(container.querySelector('title')?.textContent||'');

 const jsContent=container.querySelector('#js_content');
 const mainEl=jsContent||container.querySelector('article,main,[role="main"],.article-content,.post-content,.entry-content,.markdown-body,.rich_media_content');
 const root=mainEl||container.querySelector('body')||container;
 const captchaHit=/wappoc_appmsgcaptcha|环境异常|访问过于频繁|请在微信客户端打开链接/i.test(raw);
 const spaOrVerify=/<div[^>]+id=["'](?:app|root|__next|__nuxt)["'][^>]*>\s*<\/div>|enable\s+javascript|请开启\s*JavaScript|请启用\s*JavaScript|安全验证|人机验证|访问验证|Just a moment|cf-browser-verification/i.test(raw);

 // Unwrap text inside SVG <foreignObject> before removing decorative SVGs
 root.querySelectorAll('svg').forEach(svg=>{
   const kept=[];
   svg.querySelectorAll('foreignObject').forEach(fo=>{
     const t=fo.innerHTML.trim();
     if(t)kept.push(t);
   });
   if(kept.length){
     const div=document.createElement('div');
     div.innerHTML=kept.join('\n');
     svg.replaceWith(div);
   }else{
     svg.remove();
   }
 });

 root.querySelectorAll('input,textarea').forEach(e=>{
   const kind=(e.getAttribute('type')||'text').toLowerCase();
   if(e.localName==='input'&&!['text','search','number','tel','email','url',''].includes(kind)){e.remove();return}
   e.replaceWith('____');
 });
 root.querySelectorAll('u').forEach(e=>{if(!e.textContent.trim())e.replaceWith('____')});
 root.querySelectorAll('script,style,noscript,iframe,nav,footer,aside,select,button,template,object,.qr_code_pc,.js_qrcode_img,.rich_media_meta_list,.weui-dialog,[hidden],[aria-hidden="true"]').forEach(e=>e.remove());

 // Handle tables: remove exam-cover metadata tables; convert answer-key tables to 答案汇总
 root.querySelectorAll('table').forEach(tbl=>{
   const rows=[...tbl.querySelectorAll('tr')].map(tr=>[...tr.querySelectorAll('th,td')].map(td=>clean(td.textContent))).filter(r=>r.some(Boolean));
   if(!rows.length)return;
   const flat=rows.flat().join(' ');
   if(/题型/.test(flat)&&/(?:题量|满分|分值|合计|总分)/.test(flat)&&!/答案/.test(flat)){
     tbl.remove();return;
   }
   const pairs=[];
   let pairHits=0,pairSlots=0;
   const isAns=v=>/^[A-N](?:[\s,，、;；]*[A-N])*$|^(?:正确|错误|对|错|√|×|T|F)$/i.test(v);
   for(const r of rows){
     if(r.some(c=>/^题号$/.test(c))&&r.some(c=>/答案/.test(c)))continue;
     for(let c=0;c+1<r.length;c+=2){
       const no=r[c],ans=r[c+1];
       if(!no&&!ans)continue;
       pairSlots++;
       if(/^\d{1,4}$/.test(no)&&isAns(ans)){pairHits++;pairs.push([Number(no),ans.replace(/\s+/g,'')])}
     }
   }
   if(pairs.length>=3&&pairHits>=pairSlots*0.5){
     pairs.sort((a,b)=>a[0]-b[0]);
     const div=document.createElement('div');
     div.textContent='\n答案汇总\n'+pairs.map(([no,ans])=>no+'. '+ans).join('\n')+'\n';
     tbl.replaceWith(div);
   }
 });

 // Mark red/highlighted choice option clues in WeChat articles (like Word ⟪标⟫)
 if(isWeChat){
   root.querySelectorAll('span,strong,b,font,p,section').forEach(el=>{
     const st=el.getAttribute('style')||'';
     const isRed=/color\s*:\s*(?:#(?:ff0000|e60000|c00000|d92142|f00)\b|rgb\(\s*(?:2[0-5]\d|19\d)\s*,\s*[0-5]?\d\s*,\s*[0-5]?\d\s*\)|red\b)/i.test(st);
     if(!isRed)return;
     const t=clean(el.textContent);
     if(t&&/^[A-N]\s*[.．、)）]\s*\S/.test(t)&&!el.querySelector('span[style*="color"]'))el.append('⟪标⟫');
   });
 }

 // Extract content images (data-src / data-original / src) into [图n] placeholders
 const imageUrls={};
 let imgCount=0;
 if(isWeChat||/^https?:\/\//i.test(sourceUrl)){
   root.querySelectorAll('img').forEach(img=>{
     let src=clean(img.getAttribute('data-src')||img.getAttribute('data-original')||img.getAttribute('data-actualsrc')||img.getAttribute('src')||'');
     if(!src||/^data:/i.test(src)){img.remove();return}
     if(!/^https?:\/\//i.test(src)&&/^https?:\/\//i.test(sourceUrl)){
       try{src=new URL(src,sourceUrl).href;}catch{src='';}
     }
     if(/^http:\/\//i.test(src))src='https://'+src.slice(7);
     if(!/^https:\/\//i.test(src)||/qlogo\.cn|qrcode|wx_fmt=svg|\.svg(?:$|\?)|(?:^|[\/_.-])(?:avatar|favicon|emoji|badge)(?:[\/_.-]|$)/i.test(src)){img.remove();return}
     const w=Number(img.getAttribute('data-w')||img.getAttribute('width')||0);
     const h=Number(img.getAttribute('data-h')||img.getAttribute('height')||0);
     const ratio=Number(img.getAttribute('data-ratio')||0);
     if((w>0&&w<60)||(h>0&&h<40)||(/wx_fmt=gif/i.test(src)&&(ratio>5||(ratio>0&&ratio<0.15)))){img.remove();return}
     if(imgCount>=80){img.remove();return}
     const tag='[图'+(++imgCount)+']';
     imageUrls[tag]=src;
     img.replaceWith('\n'+tag+'\n');
   });
 }

 root.querySelectorAll('ol').forEach(list=>{
   const style=list.getAttribute('style')||'';
   const alpha=list.type?.toLowerCase()==='a'||/list-style-type\s*:\s*(?:upper|lower)-(?:alpha|latin)/i.test(style)||!!list.parentElement?.closest('li');
   let i=Number(list.getAttribute('start'))||1;
   for(const item of list.children){
     if(item.localName!=='li')continue;
     if(!/^\s*(?:[A-N]|\d+)[.、．:：]/.test(item.textContent))item.prepend((alpha?letters[i-1]||i:i)+'. ');
     item.before(alpha?'\n':'\n\n');i++;
   }
 });
 root.querySelectorAll('p,br,li,div,h1,h2,h3,h4,td,tr,section,label,legend').forEach(e=>e.after('\n'));
 let text=root.textContent.replace(/\u00a0/g,' ');

 // Handle WeChat picture-post (小绿书) when #js_content is empty
 if(isWeChat&&clean(text).length<30&&imgCount===0){
   const pics=extractPictureListUrls(raw);
   if(pics.length){
     const tags=[];
     for(const u of pics.slice(0,80)){
       const tag='[图'+(++imgCount)+']';
       imageUrls[tag]=u;tags.push(tag);
     }
     text=(clean(text)?clean(text)+'\n':'')+tags.join('\n');
   }
 }

 const needsCapture=isWeChat?((!jsContent&&imgCount===0)||(captchaHit&&clean(text).length<80&&imgCount===0)):(clean(text).length<40&&imgCount===0&&(spaOrVerify||(raw.match(/<script\b/gi)||[]).length>=2));
 if(isWeChat&&!needsCapture)text=normalizeWeChatText(text);
 return {title,text,imageUrls,isWeChat,needsCapture};
}
function pageText(text){
 return extractWebPage(text).text;
}
async function docx(file){
 const zip=await JSZip.loadAsync(file), media={};let size=0;
 async function read(path,kind='string'){
   const entry=zip.file(path);
   if(!entry|| (size+=entry._data.uncompressedSize)>Math.min(256*1024*1024,Math.max(32*1024*1024,(navigator.deviceMemory||4)*16*1024*1024)))throw Error('文档解压后超过当前设备的处理范围，请分卷导入。');
   return entry.async(kind)
 }
 const xml=async p=>new DOMParser().parseFromString(await read(p),'application/xml');
 const doc=await xml('word/document.xml'), rels={},runs={},styles={};
 const all=(node,name)=>Array.from(node.getElementsByTagNameNS('*',name));
 const val=(e)=>e?.getAttribute('w:val');
 const mathNamespace='http://schemas.openxmlformats.org/officeDocument/2006/math';
 function formula(node){
   const children=[...node.children],part=name=>{const el=children.find(c=>c.localName===name);return el?formula(el):''};
   switch(node.localName){
     case 't':return node.textContent;
     case 'f':return '('+part('num')+')/('+part('den')+')';
     case 'sSup':return part('e')+'^('+part('sup')+')';
     case 'sSub':return part('e')+'_('+part('sub')+')';
     case 'sSubSup':return part('e')+'_('+part('sub')+')^('+part('sup')+')';
     case 'rad':return (part('deg')?part('deg')+'次':'')+'√('+part('e')+')';
     default:return children.filter(c=>!c.localName.endsWith('Pr')).map(formula).join('');
   }
 }
 if(zip.file('word/_rels/document.xml.rels'))for(const e of all(await xml('word/_rels/document.xml.rels'),'Relationship'))rels[e.getAttribute('Id')]=e.getAttribute('Target');
 if(zip.file('word/numbering.xml')){
   const nums=await xml('word/numbering.xml');
   for(const n of all(nums,'num')){
     const id=val(all(n,'abstractNumId')[0]);
     const group=all(nums,'abstractNum').find(e=>e.getAttribute('w:abstractNumId')===id);
     if(group)styles[n.getAttribute('w:numId')]=all(group,'lvl').map(e=>val(all(e,'numFmt')[0]));
   }
 }
 const out=[],table=new Map();
 for(const tbl of all(doc,'tbl')){
   let cols,nums,seq=0;
   for(const row of all(tbl,'tr')){
     const cells=all(row,'tc').map(td=>all(td,'t').map(t=>t.textContent).join('').trim());
     const ps=all(row,'p');
     if(!ps.length||all(row,'blip').length)continue;
     const first=cells[0],body=cells.slice(1);
     let line;
     if(cells.includes('题干')&&cells.includes('答案')){cols=cells;line=''}
     else if(cols){
       const num=cells[cols.indexOf('题号')]||String(++seq);
       line=num+'. '+cells[cols.indexOf('题干')];
       cols.forEach((key,i)=>{
         if(!cells[i])return;
         if(/^(?:选项)?[A-N]$/.test(key))line+='\n'+key.slice(-1)+'. '+cells[i];
         if(/^(答案|解析)$/.test(key))line+='\n'+key+'：'+cells[i];
       });
     }else if(first==='题号'&&body.every(n=>/^\d+$/.test(n))){nums=body;line=''}
     else if(nums&&/^(参考)?答案$/.test(first)&&body.length===nums.length){
       line='答案汇总\n'+body.map((v,k)=>nums[k]+'. '+v.trim()).join('\n');
     }
     if(line!==undefined)ps.forEach((p,i)=>table.set(p,i?'':line));
   }
 }
 for(const p of all(doc,'p')){
   if(table.has(p)){if(table.get(p))out.push(table.get(p));continue}
   let s='';
   const num=val(all(p,'numId')[0]),level=val(all(p,'ilvl')[0])||0;
   const kind=styles[num]?.[level];
   if(num&&num!=='0'&&(!kind||/decimal|Letter/.test(kind))){
     const k=num+'-'+level;const count=runs[k]=(runs[k]||0)+1;
     s=(kind?.includes('Letter')?letters[count-1]:count)+'. ';
   }
   for(const e of all(p,'*')){
     if(e.namespaceURI===mathNamespace){
       if(e.localName==='oMath')s+=formula(e);
       continue;
     }
     if(e.localName==='r'){
       const u=all(e,'u')[0];
       if(u&&!['none','false','0'].includes(val(u)||'single')){
         const txt=all(e,'t').map(t=>t.textContent).join('');
         if(!txt.trim()&&!all(e,'drawing').length&&!all(e,'pict').length&&!all(e,'object').length&&!/_{2,}$/.test(s))s+='____';
       }
     }
     if(e.localName==='t'){
       const run=e.parentNode,style=k=>all(run,k)[0];
       const marked=/^(FF0000|C00000|E60000)$/i.test(val(style('color'))||'')||
         ['highlight','b','u'].some(k=>style(k)&&!['none','false','0'].includes(val(style(k))));
       const v=e.textContent;
       const underline=style('u');
       if(underline&&!['none','false','0'].includes(val(underline)||'single')&&!v.trim())continue;
       s+=v;
       if(marked&&v.trim()&&!/^[A-N]$/.test(v)&&/(^|\s)[A-N]\s*[.．、)）]/.test(s)&&!/\s[B-N][.．、)）].*\s[C-N][.．、)）]/.test(v))s+='⟪标⟫';
     }
     if(e.localName==='br')s+='\n';
     if(e.localName==='tab')s+=' ';
     if(['blip','imagedata'].includes(e.localName)){
       const path=rels[e.getAttribute('r:embed')||e.getAttribute('r:id')];
       if(!/^media\/[^/]+\.(png|jpe?g|gif|webp)$/i.test(path))continue;
       const id='[图'+(Object.keys(media).length+1)+']';
       media[id]='data:image/'+path.split('.').pop().toLowerCase().replace(/^jpg$/,'jpeg')+';base64,'+await read('word/'+path,'base64');
       s+=id;
     }
   }
   if(s.trim())out.push(s)
 }
 return {text:out.join('\n'),media};
}
