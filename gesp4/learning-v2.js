/* GESP 4: scoped university-course practice and learning closure (2026-12-26).
   Original Chinese exercises; public course links identify the teaching inspiration. */
(function () {
'use strict';
const $=id=>document.getElementById(id);
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const D=window.GESP_RESOURCES;
const sources={
 mitFun:['MIT 6.096 · 函数作业与练习','https://ocw.mit.edu/courses/6-096-introduction-to-c-january-iap-2011/resources/problem-set-2/'],
 mitScope:['MIT 6.S096 · 变量作用域、流与异常','https://www.ocw.mit.edu/courses/6-s096-introduction-to-c-and-c-january-iap-2013/pages/lectures-and-assignments/'],
 mitPtr:['MIT 6.S096 · 指针实验和插入排序作业','https://ocw.mit.edu/courses/6-s096-introduction-to-c-and-c-january-iap-2013/pages/lectures-and-assignments/c-memory-management/'],
 brown:['Brown CSCI 1515 · C++结构体导读','https://cs.brown.edu/courses/csci1515/spring-2026/misc/cxxprimer.html'],
 matrix:['MIT 6.S096 (2014) · Matrix Manipulation 作业','https://ocw.mit.edu/courses/6-s096-effective-programming-in-c-and-c-january-iap-2014/pages/assignments/'],
 recurrence:['RWTH Aachen · C/C++复习练习（仅取数列关系，改为循环递推）','https://www.matse.itc.rwth-aachen.de/dienste/public/show_document.php?id=7536830'],
 sorting:['Stanford CS106B · Selection Sort / Insertion Sort','https://see.stanford.edu/Course/CS106B/144'],
 sort3:['Harvard CS50 · Sort 作业（C算法，改为C++）','https://cs50.harvard.edu/x/psets/3/sort/'],
 uic:['UIC MCS 360 · Quadratic Sorting Algorithms','https://homepages.math.uic.edu/~jan/mcs360/quadratic_sorts.pdf'],
 files:['San José State University · 文件成绩数据作业（去除动态数组）','https://www.cs.sjsu.edu/~mak/archive/CS144/assignments/4/Assignment4.pdf'],
 fast:['FAST University 学生公开课程练习仓库 · Functions / Arrays and Pointers','https://github.com/codewithfourtix/Programming-Fundamental-lab']
};
const families=[];
const fresh=[];
function group(id,t,title,rule,trap,source,make){
 const f={id,t,title,rule,trap,source};families.push(f);
 for(let s=0;s<4;s++){
  const add=(stem,opts,correct,why)=>{
   if(new Set(opts.map(String)).size!==opts.length)throw Error('duplicate options '+id);
   const type=opts.length===2?'判断题':'单选题';
   let a=opts.map(String),ans=a.indexOf(String(correct));if(ans<0)throw Error('invalid answer '+id);
   const q=[t,type,stem,a,ans,why+' 常见误区：'+trap,'l4','college',title,'四级原创专项'];
   q[10]={id:'g4-v2-'+id+'-'+s+'-'+fresh.length,aliases:[stem],sources:[{type:'course-inspired',title:sources[source][0],url:sources[source][1]}],family:id};
   fresh.push(q);
  };
  const num=(stem,n,why)=>{const opts=[String(n),String(n+1),String(n-1),String(n+3)];let k=s%4;opts.push(...opts.splice(0,k));add(stem,opts,n,why);};
  const judge=(stem,ok,why)=>add(stem,['正确','错误'],ok?'正确':'错误',why);
  make(s,add,num,judge);
 }
}
group('function','k1','函数声明、定义、调用','声明提供接口，定义给出实现；调用使用实参，返回值可继续参与运算。','把形参和实参、声明和定义混淆。','mitFun',(s,a,n)=>{
 let x=3+s,y=5+s;n('int f(int x,int y){return 2*x+y;}\ncout << f('+x+','+y+');',2*x+y,'代入实参，返回 2×'+x+'+'+y+'。');
});
group('scope','k1','局部与全局变量','函数内同名局部变量屏蔽外部变量；块结束后局部变量离开作用域。','认为修改局部变量会改变全局同名变量。','mitScope',(s,a,n)=>{
 let x=10+s,y=2+s;n('已知全局 int x='+x+';\nvoid f(){int x='+y+'; x++;}\nint main(){f(); cout<<x;}',x,'f内的x是局部变量，main输出全局x。');
});
group('value','k2','值传递','形参是副本，改变副本不会改变调用者中的变量。','把值传递当作引用传递。','mitPtr',(s,a,n)=>{
 let x=6+s;n('void f(int x){x=x*2;}\nint a='+x+'; f(a); cout<<a;',x,'修改的是形参副本，a保持原值。');
});
group('ref','k2','引用传递','int&形参绑定实参；经引用写入会改变实参。','把&出现在声明里和取地址混为一谈。','mitPtr',(s,a,n)=>{
 let x=8+s,nv=3+s;n('void f(int &x){x+='+nv+';}\nint a='+x+'; f(a); cout<<a;',x+nv,'x引用a，累加直接更新a。');
});
group('pointer','k2','指针取地址与解引用','&取地址，*读取或写入指向的对象；指针赋值改变指向。','混淆指针本身、地址和指向的值。','mitPtr',(s,a,n)=>{
 let x=4+s,y=10+s;n('int a='+x+', b='+y+'; int *p=&a; p=&b; *p+=2; cout<<b;',y+2,'p重新指向b，*p+=2改变b。');
});
group('ptrarray','k2','指针与数组、指针参数','在数组有效范围内，p+i指向第i个元素；指针形参可修改所指对象。','越界解引用，或认为传指针不能修改实参。','mitPtr',(s,a,n)=>{
 let x=4+s;n('void update(int *p){*(p+1)+=3;}\nint a[3]={1,'+x+',9}; update(a); cout<<a[1];',x+3,'p+1指向a[1]，通过解引用修改。');
});
group('struct','k3','结构体定义及数组','结构体将不同类型字段组合；结构体数组通过下标和点号访问记录。','混淆数组下标和成员名。','brown',(s,a,n)=>{
 let x=7+s,y=x+5;n('struct S{int id,score;};\nS a[2]={{1,'+x+'},{2,'+y+'}}; cout<<a[1].score;',y,'a[1]为第二条记录，score是第二个成员。');
});
group('structptr','k3','结构体指针与嵌套','p->m 等价于 (*p).m；嵌套字段可逐层访问。','把结构体对象的点号与指针箭头混用。','brown',(s,a,n)=>{
 let x=12+s;n('struct A{int v;}; struct B{A a;};\nB b={{'+x+'}}; B *p=&b; p->a.v+=2; cout<<b.a.v;',x+2,'箭头访问B对象的a，再用点号访问v。');
});
group('structparam','k3','结构体形参与const','按值传递结构体产生副本；const引用可避免复制且禁止经此引用修改成员。','认为传结构体对象一定会修改原对象。','brown',(s,a,n,j)=>{
 let x=5+s;if(s%2===0)n('struct S{int v;}; void f(S x){x.v=99;}\nS a={'+x+'}; f(a); cout<<a.v;',x,'形参是结构体副本。');
 else j('void f(const S &x) 中允许执行 x.v = '+x+'; （普通非mutable成员）',false,'const引用不允许通过该引用修改普通成员。');
});
group('matrix','k4','二维数组遍历与边界','a[R][C] 的行、列下标分别是0…R-1、0…C-1。','把行数与列数交换，或访问最后一个不存在的下标。','matrix',(s,a,n)=>{
 let R=2+s,C=3+s;n('int a['+R+']['+C+']={};\nfor(int i=0;i<'+R+';i++) for(int j=0;j<'+C+';j++) a[i][j]=i*10+j;\ncout<<a['+(R-1)+']['+(C-1)+'];',(R-1)*10+C-1,'行、列分别代入最后的合法下标。');
});
group('multidim','k4','多维数组与总元素数','固定大小三维数组是数组的数组；元素总数为各维长度乘积。','把维数相加或使用运行时变量定义标准C++11数组。','matrix',(s,a,n)=>{
 let X=2+s,Y=3,Z=4;n('int a['+X+']['+Y+']['+Z+']; 该数组包含多少个int元素？',X*Y*Z,'各维长度相乘，不是相加。');
});
group('matrixcalc','k4','矩阵计算及相邻位置','转置后 b[j][i]=a[i][j]；访问邻格前先检查行列合法。','转置时保持原下标；检查边界用<=。','matrix',(s,a,n)=>{
 let x=5+s;n('int a[2][3]={{1,2,3},{4,'+x+',6}}; int b[3][2];\nfor(int i=0;i<2;i++) for(int j=0;j<3;j++) b[j][i]=a[i][j];\ncout<<b[1][1];',x,'b[1][1]来自a[1][1]。');
});
group('recurrence','k5','递推初值与递推式','递推必须先给足初值，从已知项逐项算出后续项。','遗漏初值、混淆下标或把递推当成递归。','recurrence',(s,a,n)=>{
 let x=2+s,d=3+s;n('a[0]='+x+'，a[i]=a[i-1]+'+d+' (i≥1)，a[4] 等于？',x+4*d,'从a[0]开始连续增加4次。');
});
group('fib','k5','递推状态与滚动变量','更新多个状态时先保存下一项，再移动旧状态。','先覆盖a再用新a计算b，导致错误。','recurrence',(s,a,n)=>{
 let x=1+s,y=2+s;n('int a='+x+', b='+y+';\nfor(int i=0;i<3;i++){int c=a+b; a=b; b=c;}\ncout<<b;',2*x+3*y,'三轮后b依次为a+b、a+2b、2a+3b。');
});
group('bubble','k6','冒泡排序与边界','升序冒泡比较相邻元素，严格大于才交换；第一轮将最大值移到末尾。','混淆相邻比较与选择最小的步骤。','sort3',(s,a,n)=>{
 let x=6+s;n('int a[4]={'+x+',2,1,4};\nfor(int j=0;j<3;j++) if(a[j]>a[j+1]) swap(a[j],a[j+1]);\ncout<<a[3];',x,'一轮从左到右冒泡后最大值到最后。');
});
group('selection','k6','简单选择排序','每轮从未排序区间找最小元素，与区间首位交换。','把每次看到更小元素就立即交换作为标准选择排序。','sorting',(s,a,n)=>{
 let x=9+s;n('数组 {'+x+',5,2,7}，升序简单选择排序第一轮结束后 a[0] 为？',2,'找未排序区最小的2，与首元素交换。');
});
group('insertion','k6','直接插入排序','维护已排序前缀，把新元素插入正确位置；严格大于时移动可保持稳定。','把插入排序误认为每轮选择全局最小值。','sorting',(s,a,n)=>{
 let x=6+s;n('已排序前缀 {2,5,'+x+'}，将元素4插入其中，得到的新数组下标1的值为？',4,'4插在2与5之间。');
});
group('stability','k6','稳定性、内部与外部排序','相等关键字的相对次序不变才叫稳定；数据是否能全部放入内存区分内外排序。','认为稳定性是时间稳定，或把所有选择排序视为稳定。','uic',(s,a,n,j)=>{
 const items=[['升序冒泡仅在前项大于后项时交换，通常保持稳定。',true],['普通的交换式简单选择排序一定稳定。',false],['需要利用磁盘等外部存储处理无法全部放入内存的数据属于外部排序。',true],['不论实现细节，任何交换相等元素的排序一定能保持这些记录的原有顺序。',false]];
 j(items[s][0],items[s][1],['严格比较不会交换相等关键字。','例：2A,2B,1，首轮交换后2B在2A之前。','内外排序主要按数据是否全部在内存中处理区分。','交换相等关键字记录可能颠倒原顺序。'][s]);
});
group('time','k7','时间复杂度估算','顺序操作相加、独立嵌套循环相乘；通常保留最高阶。','把循环次数简单相加或错误保留常数因子。','uic',(s,a)=>{
 let k=2+s;a('若最内层为常数操作，'+k+'层独立循环均执行n次，时间复杂度为？',['O(n)','O(n^'+k+')','O(1)','O(2^n)'],'O(n^'+k+')','执行次数相乘，为n的'+k+'次方。');
});
group('space','k7','辅助空间复杂度','额外数组的元素数决定辅助空间；固定数量标量为O(1)。','把输入数组本身重复计入额外辅助空间。','uic',(s,a,n,j)=>{
 const rows=[['仅使用3个整数临时变量处理长度n的现有数组，辅助空间为O(1)。',true],['新建一个包含n个整数的辅助数组，辅助空间仍为O(1)。',false],['固定长度100的辅助数组，关于输入规模n的空间复杂度是O(1)。',true],['一个大小为n×n的辅助矩阵只占O(n)额外空间。',false]];j(rows[s][0],rows[s][1],['临时变量数量与n无关。','每个元素占固定空间，总辅助空间O(n)。','100为常数。','矩阵有n²个元素。'][s]);
});
group('growth','k7','多项式与指数增长','O(n^k)（固定k）属于多项式；O(c^n)（常数c>1）属于指数。','混淆固定指数与变量指数。','uic',(s,a,n,j)=>{
 let k=s+2;j('O(n^'+k+') 是'+(s%2===0?'多项式':'指数')+'时间复杂度。',s%2===0,'指数'+k+'固定，属于多项式；例如O(2^n)才是指数级。');
});
group('file','k8','文件分类与读写流','ifstream读、ofstream写、fstream可按模式读写；文本与二进制按存储形式区分。','把读写流方向弄反，或忽略打开失败。','files',(s,a,n,j)=>{
 let rows=[['ifstream in("data.txt"); 用于读取文本数据。',true],['ofstream out("result.txt"); 默认用于读取原文件内容。',false],['fstream 可以按指定打开模式进行读写。',true],['输入文件打不开时，继续读取一定会得到正确有效的整数。',false]];j(rows[s][0],rows[s][1],['ifstream是输入文件流。','ofstream是输出文件流。','fstream支持输入输出，需正确指定模式。','应该先检查流状态，读取成功后再使用结果。'][s]);
});
group('redirect','k8','文件重定向与读取状态','freopen常用于将stdin/stdout重定向到文件；while(in>>x)仅处理成功读取的数据。','误写w为r，或使用while(!eof())导致读失败后重复处理。','mitScope',(s,a,n,j)=>{
 let rows=[['freopen("in.txt","r",stdin) 成功后，标准输入从in.txt读取。',true],['freopen("out.txt","w",stdout) 成功后，标准输出必然仍显示在原终端。',false],['while(in >> x) 可以逐个处理成功读出的整数。',true],['只要 eof() 为false，下一次读取就一定成功。',false]];j(rows[s][0],rows[s][1],['r为读模式，重定向stdin。','stdout已被重定向到文件。','提取操作失败则循环结束。','读失败可能来自格式错误等，不能仅看eof。'][s]);
});
group('exception','k8','异常抛出与捕获','try内抛出异常后转入匹配catch；throw后的同一控制流代码不继续执行。','认为所有错误都会自动抛异常，或认为catch执行后回到throw下一行。','mitScope',(s,a,n)=>{
 let x=11+s;n('int x=0; try {throw '+x+'; x=1;} catch(int e){x=e;} cout<<x;',x,'throw中断try中的后续语句，catch接收整数'+x+'并赋给x。');
});
// Retain existing IDs and integrate the audited code-generated questions into all existing training modes.
for(const q of fresh)if(!bank.some(x=>x[2]===q[2]))bank.push(q);
const familyById=Object.fromEntries(families.map(f=>[f.id,f]));
// Reviewed official question tags: correct legacy broad labels without changing answers, IDs, or historical totals.
const reviewedPaperFamilies={"2026-03":{"1":"function","2":"pointer","3":"ptrarray","4":"pointer","5":"scope","7":"structparam","9":"fib","11":"insertion","12":"time","14":"exception","16":"ref","18":"matrix","19":"function","20":"scope","22":"structptr","25":"time"},"2025-12":{"4":"ptrarray","5":"multidim","7":"pointer","8":"structptr","12":"insertion","15":"exception","16":"pointer","19":"ref","25":"file"},"2025-09":{"1":"pointer","6":"pointer","8":"structparam","10":"selection","18":"struct","19":"pointer","23":"bubble"},"2025-06":{"13":"file","15":"bubble","20":"matrix","22":"selection","23":"selection","25":"file"},"2025-03":{"3":"pointer","5":"ref","7":"structptr","8":"matrix","13":"bubble","14":"exception","19":"ptrarray","24":"selection"},"2024-12":{"3":"ref","4":"ptrarray","5":"pointer","11":"bubble","15":"exception","21":"growth"},"2024-09":{"4":"ptrarray","5":"pointer","11":"bubble","15":"exception","24":"time","25":"pointer"},"2024-06":{"11":"bubble","15":"ptrarray","16":"ref","25":"time"},"2024-03":{"1":"ref","3":"ptrarray","6":"pointer","10":"struct","12":"ptrarray","22":"exception"},"2023-12":{"17":"time"},"2023-09":{"12":"ptrarray","17":"time"},"2023-06":{"8":"pointer","11":"ptrarray"}};
for(const paper of D.papers){for(const item of paper.questions){const family=reviewedPaperFamilies[paper.id]?.[item.id],f=familyById[family];if(!f)continue;item.topic=f.t;const row=bank.find(q=>q[10]?.id===item.catalogKey);if(!row)continue;row[0]=f.t;row[10].paperFamily=family;for(const wrong of state.wrong){if(wrong.qid===row[10].id||wrong.q===row[2]&&wrong.a===row[3][row[4]]){wrong.t=f.t;wrong.family=family;}}}}

const link=(url,label)=>'<a href="'+h(url)+'" target="_blank" rel="noopener noreferrer">'+h(label)+'</a>';
function sourceFor(q){const f=familyById[q?.[10]?.family];return f?sources[f.source]:null;}
function findFamily(q){if(q?.[10]?.family||q?.[10]?.paperFamily)return q[10].family||q[10].paperFamily;
 const t=q?.[0],s=String(q?.[2]||'')+' '+String(q?.[8]||'');
 const patterns={k1:[['scope',/作用域|全局|局部|屏蔽/],['function',/函数|形参|实参|返回|声明/]],k2:[['ptrarray',/指针.*数组|数组.*指针|p\+|p \+/],['ref',/引用|int\s*&/],['value',/值传递|形参.*副本/],['pointer',/指针|解引用|地址/]],k3:[['structptr',/嵌套|->|结构体指针/],['structparam',/const|函数参数|形参/],['struct',/结构体|struct/]],k4:[['multidim',/三维|多维|\]\s*\[.*\]\s*\[/],['matrixcalc',/转置|相邻|矩阵乘|邻域/],['matrix',/数组|矩阵|下标/]],k5:[['fib',/斐波那契|滚动|状态/],['recurrence',/递推|初值|数列/]],k6:[['stability',/稳定|内部排序|外部排序/],['bubble',/冒泡/],['selection',/选择排序/],['insertion',/插入排序/]],k7:[['growth',/指数|多项式|2\^n/],['space',/空间/],['time',/复杂度|循环/]],k8:[['redirect',/重定向|freopen|eof/],['exception',/异常|throw|catch|try/],['file',/文件|ifstream|ofstream|fstream/]]};
 return (patterns[t]||[]).find(([id,re])=>re.test(s))?.[0]||null;
}
const questionById=id=>bank.find(q=>q[10]?.id===id);
function original(x){const direct=questionById(x.qid);return (direct&&direct[3][direct[4]]===x.a?direct:null)||bank.find(q=>(q[2]===x.q||q[10]?.aliases?.includes(x.q))&&q[3][q[4]]===x.a);}
function addWrong(q,i,extra={}){
 const x=state.wrong.find(x=>x.q===q[2]&&x.a===q[3][q[4]]);
 const fields={qid:q[10]?.id,family:findFamily(q),q:q[2],p:i==null?null:q[3][i],a:q[3][q[4]],e:q[5],t:q[0],at:Date.now(),mastered:false,...extra};
 if(x){Object.assign(x,fields,{attempts:(x.attempts||1)+1});return x;}
 const row={id:'g4w-'+Date.now()+'-'+Math.random().toString(36).slice(2,8),...fields};state.wrong.unshift(row);return row;
}
function record(q,i,{wrong=true}={}){
 const ok=i===q[4],t=q[0];state.stats[t]??={n:0,c:0,w:0};state.stats[t].n++;state.stats[t].c+=+ok;state.stats[t].w=(state.stats[t].w||0)+(!ok?1:0);state.answered++;
 if(!ok&&wrong)addWrong(q,i);return ok;
}
// New pitfalls tab must exist before shared navigation discovers it.
const pitfalls=document.createElement('section');pitfalls.id='pitfalls';pitfalls.className='view';document.querySelector('main').append(pitfalls);
const syllabusGroups=D.syllabus;
function renderPitfalls(){
 
 pitfalls.innerHTML='<div class="card"><h2>四级高频易错点</h2><p>按官方四级考纲整理 '+families.length+' 个细分考点。先读规则、再做同考点新题。</p><div class="actions"><label>筛选考点 <select id="pitTopic"><option value="">全部知识点</option>'+Object.entries(topics).map(([k,v])=>'<option value="'+k+'">'+h(v)+'</option>').join('')+'</select></label></div><div id="pitRows" class="grid resource-grid"></div></div>';
 const draw=()=>{const t=$('pitTopic').value;$('pitRows').innerHTML=families.filter(f=>!t||f.t===t).map(f=>'<article class="card span6"><h3>'+h(f.title)+'</h3><p><b>规则：</b>'+h(f.rule)+'</p><p><b>易错：</b>'+h(f.trap)+'</p><p class="muted">'+link(sources[f.source][1],sources[f.source][0])+'</p><button data-family-drill="'+f.id+'">针对性练4题</button> <button data-video-topic="'+f.t+'">对应视频</button></article>').join('');};$('pitTopic').onchange=draw;draw();
}
pitfalls.onclick=e=>{const b=e.target.closest('button');if(b?.dataset.familyDrill)startFamily(b.dataset.familyDrill);if(b?.dataset.videoTopic)openTopicVideos(b.dataset.videoTopic);};
// A dedicated university course area links to source assignments and original exercises.
const homePanel=document.createElement('div');homePanel.className='card';homePanel.id='g4Guide';
const collegePrograms=[
 ['mitPtr','k2','指针修改实参','编写 void square(int *p)，使调用者传入的整数变为平方；再用引用形参实现同样目标。测试 0、负数、正数（控制数据范围）。'],
 ['mitPtr','k6','用指针访问实现插入排序','用固定大小数组存储n个整数（n≤100），手写直接插入排序；比较用 a[i] 与 *(a+i) 访问的等价性。'],
 ['mitFun','k1','函数拆分与成绩计算','编写 max2(int,int)、min2(int,int) 和平均值计算函数，读入三项分数，调用函数输出最大、最小与平均值。'],
 ['matrix','k4','矩阵转置与行列求和','输入不超过10×10的矩阵，定义固定二维数组，用独立函数输出转置矩阵与每行元素和。'],
 ['matrix','k4','矩阵区域修改','输入一个矩阵与合法矩形区域，将区域内元素加1，输出结果；验证边界。'],
 ['brown','k3','学生记录统计','定义struct Student，含编号和三科成绩。输入不超过50人，计算平均分并找最高分记录，同分按输入顺序。'],
 ['sorting','k6','稳定排序对照实验','对含重复成绩和不同编号的结构体记录分别使用冒泡、插入和标准选择排序，比较编号的相对次序及比较次数。'],
 ['recurrence','k5','循环递推数列','给定a0、a1，按a[i]=a[i-1]+a[i-2]计算n项；分别实现数组法和滚动变量法，限制数值范围避免溢出。'],
 ['files','k8','文件读写与成绩统计','从students.txt读取若干编号及整数成绩，判断打开和提取是否成功，将最高分与平均分写到result.txt。固定数组，不使用动态内存。'],
 ['mitScope','k8','异常处理与合法数据','编写函数检查除数为0时throw整数错误码，main使用try/catch处理；测试合法和非法输入。'],
 ['fast','k2','引用与指针交换','分别编写值、引用、指针形式的交换函数，通过相同输入测试调用后的原变量。'],
 ['uic','k7','计数比较次数与规模','给不同规模的固定数组，记录冒泡/插入/选择排序的比较次数，说明典型与最坏时间复杂度、辅助空间。']
];
const college=document.createElement('section');college.id='college4';college.className='view';document.querySelector('main').append(college);
const collegeStateKey='gesp4CollegeProgramsV2';let completed;try{completed=JSON.parse(localStorage.getItem(collegeStateKey)||'{}');}catch{completed={};}if(!completed||typeof completed!=='object')completed={};
function renderCollege(){
 college.innerHTML='<div class="card"><h2>大学公开课程专项</h2><p>精选大学公开课程与作业，原题链接保留；站内中文客观题及编程要求为独立编写的考纲适配题，不照搬超纲内容。</p><div class="statrow"><div class="stat"><div class="big">'+fresh.length+'</div>新增客观题</div><div class="stat"><div class="big">'+collegePrograms.length+'</div>编程练习</div></div><div class="actions"><button class="primary" id="collegeStart">开始大学课程客观题</button><button id="collegePit">按考点选练</button></div></div><div class="card"><h3>课程作业与原文</h3><p>仅学习本题所涉四级内容；原课程中的动态内存、类、模板、递归、复杂数据结构等不作为四级必学。</p>'+collegePrograms.map(([src,t,title,desc],i)=>'<article class="resource-row"><h3>'+h(title)+'</h3><p class="muted">'+h(topics[t])+' · '+link(sources[src][1],sources[src][0])+'</p><p>'+h(desc)+'</p><label class="resource-check"><input type="checkbox" data-college-program="'+i+'" '+(completed[i]?'checked':'')+'> 已独立编写并自行测试</label><button data-college-topic="'+t+'">对应客观题</button></article>').join('')+'</div>';
 $('collegeStart').onclick=()=>setDrill('k1','college');$('collegePit').onclick=()=>switchView('pitfalls');
}
college.onchange=e=>{if(e.target.dataset.collegeProgram!=null){completed[e.target.dataset.collegeProgram]=e.target.checked;localStorage.setItem(collegeStateKey,JSON.stringify(completed));}};
college.onclick=e=>{const b=e.target.closest('[data-college-topic]');if(b)setDrill(b.dataset.collegeTopic,'college');};
// Fine-grained review, with stable original id rather than the array index.
let reviewRun=null,showMastered=false,wrongFilter='';
function renderWrong(){
 const rows=state.wrong;const pending=rows.filter(x=>!x.mastered).length;
 $('mistakeStats').innerHTML='<div class="stat"><div class="big">'+rows.length+'</div>独立错题</div><div class="stat"><div class="big">'+pending+'</div>待巩固</div><div class="stat"><div class="big">'+(rows.length-pending)+'</div>已掌握</div>';
 $('mistakePractice').innerHTML='';reviewRun=null;
 const filtered=rows.filter(x=>(showMastered||!x.mastered)&&(!wrongFilter||x.t===wrongFilter));
 $('mistakeList').innerHTML='<div class="actions"><label>知识点 <select id="wrongTopic"><option value="">全部</option>'+Object.entries(topics).map(([k,v])=>'<option value="'+k+'" '+(wrongFilter===k?'selected':'')+'>'+h(v)+'</option>').join('')+'</select></label><label class="resource-check"><input id="showG4Mastered" type="checkbox" '+(showMastered?'checked':'')+'>显示已掌握</label></div>'+ (filtered.map(x=>'<article class="mistake"><div class="topichead"><span class="tag '+(x.mastered?'':'danger')+'">'+(x.mastered?'已掌握':'待巩固')+'</span><small>'+h(x.source||topics[x.t])+' · 错 '+(x.attempts||1)+' 次</small></div><div class="question" style="white-space:pre-wrap">'+h(x.q)+'</div><p>错误选择：'+h(x.p??'未作答 / 未记录')+'<br>正确答案：'+h(x.a)+'</p><p class="muted">'+h(x.e||'')+'</p>'+(x.sourceUrl?'<p>'+link(x.sourceUrl,'查看原题所在试卷')+'</p>':'')+'<button class="primary" data-review-id="'+h(x.id)+'">重做原题 → 举一反三</button></article>').join('')||'<p>没有符合条件的错题。</p>');
 $('wrongTopic').onchange=e=>{wrongFilter=e.target.value;renderWrong();};$('showG4Mastered').onchange=e=>{showMastered=e.target.checked;renderWrong();};
}
$('mistakeList').onclick=e=>{const b=e.target.closest('[data-review-id]');if(b)beginReview(b.dataset.reviewId);};
function beginReview(id){
 const x=state.wrong.find(x=>x.id===id);if(!x)return;
 const q=original(x);let family=x.family||findFamily(q||[x.t,'',x.q]),exact=family?bank.filter(y=>findFamily(y)===family&&y[2]!==x.q&&y!==q):[];
 const granular=exact.filter(y=>y[10]?.family===family);let pool=granular.length>=3?granular:exact.length>=3?exact:bank.filter(y=>y[0]===x.t&&y[2]!==x.q&&y!==q);
 pool=[...new Map(pool.map(y=>[y[2],y])).values()];
 if(pool.length<3){$('mistakePractice').textContent='该考点暂无足够的新题，请先查看对应视频。';return;}
 reviewRun={id,phase:q?'original':'variants',q,streak:0,seen:new Set(),correctIds:new Set(),pool,exact:exact.length>=3,family};
 $('mistakeList').innerHTML='';
 if(q)showReview(q);else{
 $('mistakePractice').innerHTML='<div class="feedback"><h3>第一步 · 重做原题</h3><p>'+h(x.source||topics[x.t]||'历史错题')+' · '+h(x.q)+'</p><p>'+(x.sourceUrl?link(x.sourceUrl,'打开原题所在试卷')+'。先在原卷独立作答并核对。':'请先独立重做，再核对原有答案：'+h(x.a)+'。 '+h(x.e||''))+' 然后练同类新题。</p><button class="primary" id="externalRedo">原题已重做正确，开始举一反三</button><button id="g4ReviewExit">返回错题库</button></div>';
 $('externalRedo').onclick=chooseReview;$('g4ReviewExit').onclick=renderWrong;
 }
}
function chooseReview(){
 let run=reviewRun;if(!run)return;
 let pool=run.pool.filter(q=>!run.seen.has(q[10].id)&&!run.correctIds.has(q[10].id));if(!pool.length){run.seen.clear();pool=run.pool.filter(q=>!run.correctIds.has(q[10].id));}
 let q=pool[Math.floor(Math.random()*pool.length)];run.seen.add(q[10].id);showReview(q);
}
function showReview(q){
 const r=reviewRun;r.q=q;r.locked=false;const ref=sourceFor(q);
 $('mistakePractice').innerHTML='<div class="eyebrow">'+(r.phase==='original'?'第一步 · 重做原题':(r.exact?'同一细分考点':'同章补充练习')+' · 连续正确 '+r.streak+'/3')+'</div><p class="muted">'+h(familyById[r.family]?.title||topics[q[0]])+'</p><div class="question" style="white-space:pre-wrap">'+h(q[2])+'</div><div class="options">'+q[3].map((o,i)=>'<button class="option" data-g4-review-pick="'+i+'">'+h(o)+'</button>').join('')+'</div><div id="g4ReviewFeedback"></div><div class="actions"><button id="g4ReviewExit">返回错题库</button></div>'+(ref?'<p class="muted">参考课程：'+link(ref[1],ref[0])+'</p>':'');
 $('g4ReviewExit').onclick=renderWrong;
}
$('mistakePractice').addEventListener('click',e=>{
 const b=e.target.closest('[data-g4-review-pick]');if(!b||!reviewRun||reviewRun.locked)return;const r=reviewRun,q=r.q,i=Number(b.dataset.g4ReviewPick);r.locked=true;
 const ok=record(q,i,{wrong:r.phase!=='original'});$('mistakePractice').querySelectorAll('[data-g4-review-pick]').forEach((el,j)=>{el.disabled=true;if(j===q[4])el.classList.add('correct');else if(j===i)el.classList.add('wrong');});
 const x=state.wrong.find(x=>x.id===r.id);
 if(r.phase==='original'){if(!ok&&x){x.attempts=(x.attempts||1)+1;x.mastered=false;x.p=q[3][i];}}
 else {r.streak=ok?r.streak+1:0;if(ok)r.correctIds.add(q[10].id);else r.correctIds.clear();if(ok){state.reviewCorrect++;if(state.reviewCorrect%10===0)state.food++;}if(r.streak===3&&x){x.mastered=true;x.masteredAt=Date.now();}}
 save();
 const done=r.phase==='variants'&&r.streak===3;
 $('g4ReviewFeedback').innerHTML='<div class="feedback"><b>'+(ok?'正确！':'答错了，先理解解析。')+'</b><p>正确答案：'+h(q[3][q[4]])+'<br>'+h(q[5])+'</p>'+(r.phase==='variants'?'<p>连续答对 '+r.streak+'/3；答错重新计数。</p>':'')+'</div><button class="primary" id="g4ReviewNext">'+(done?'已掌握，返回错题库':r.phase==='original'?(ok?'开始举一反三':'重做原题'):'下一道新题')+'</button>';
 $('g4ReviewNext').onclick=()=>{if(done)return renderWrong();if(r.phase==='original'){if(!ok)return showReview(q);r.phase='variants';}chooseReview();};
});
// All paper sessions that contain complete question text use the same wrong bank.
function importPaperMistakes(){
 let p;try{p=JSON.parse(localStorage.getItem('gesp4ResourcesV1')||'{}');}catch{return;}
 state.g4PaperImports??={};let dirty=false;
 for(const paper of D.papers){
  const session=p.sessions?.[paper.id];if(!session?.submitted)continue;
  const key=paper.id+':'+(session.submittedAt||session.deadline||'legacy');if(state.g4PaperImports[key])continue;
  for(const q of paper.questions){
   if(q.type==='program'||q.needsOriginal||!q.catalogKey)continue;
   const row=questionById(q.catalogKey),raw=session.answers?.[q.id];if(!row||raw==null||raw==='')continue;
   const val=q.type==='judge'?({'True':0,'False':1}[raw]):String(raw).charCodeAt(0)-65;
   if(!Number.isInteger(val)||val<0||val>=row[3].length)continue;
   if(String(raw)!==String(q.answer)){
    // Official session answer and catalog may be inconsistent, don't generate misleading wrong records.
    const expect=q.type==='judge'?({'True':0,'False':1}[String(q.answer)]):String(q.answer).charCodeAt(0)-65;if(expect!==row[4])continue;
    addWrong(row,val,{source:paper.title+' · '+(q.type==='judge'?'判断 '+(q.id-15):'选择 '+q.id),paperId:paper.id,paperQuestion:q.id});
   }
   const t=row[0],ok=String(raw)===String(q.answer);state.stats[t]??={n:0,c:0,w:0};state.stats[t].n++;state.stats[t].c+=+ok;state.stats[t].w=(state.stats[t].w||0)+(!ok?1:0);state.answered++;
  }
  state.g4PaperImports[key]=true;dirty=true;
 }
 if(dirty)save();
}
let familyDrill=null,activeDrill=null;
function startFamily(id){const f=familyById[id];if(!f)return;setDrill(f.t,'college');familyDrill=id;activeDrill={t:f.t,source:'college',family:id,n:0,c:0,seen:new Set()};drawDrillQuestion();}
function drawDrillIntro(){
 const t=$('topicSelect').value,p=accuracy(t);
 const target=families.filter(f=>f.t===t);const count=bank.filter(q=>q[0]===t&&q[7]==='college').length;
 $('drillBox').innerHTML='<p>当前累计正确率：'+(p==null?'尚未检测':p+'%')+'。每组4题，全部答对才过关。</p><div class="actions"><button class="primary" id="g4DrillAll">综合题库</button><button id="g4DrillCollege">大学课程专项（'+count+'题）</button><button id="g4DrillSource">大学公开课程原文与编程练习</button></div><h3>细分考点专项</h3><div class="actions">'+target.map(f=>'<button data-family="'+f.id+'" class="'+(familyDrill===f.id?'primary':'')+'">'+h(f.title)+'</button>').join('')+'</div><p class="muted">点击细分考点，直接做该考点的4道新题。错误会进入错题库。</p>';
 const start=(source,family)=>{familyDrill=family;activeDrill={t,source,family,n:0,c:0,seen:new Set()};drawDrillQuestion();};
 $('g4DrillAll').onclick=()=>start('all',null);$('g4DrillCollege').onclick=()=>start('college',null);$('g4DrillSource').onclick=()=>openCollege();
 $('drillBox').querySelectorAll('[data-family]').forEach(b=>b.onclick=()=>start('college',b.dataset.family));
}
function drawDrillQuestion(){
 const r=activeDrill;if(!r)return;const base=bank.filter(q=>q[0]===r.t&&(!r.family||q[10]?.family===r.family)&&(r.source!=='college'||q[7]==='college'));
 if(!base.length){$('drillBox').innerHTML='<p>暂无符合条件的题目。</p><button id="g4DrillBack">返回</button>';$('g4DrillBack').onclick=drawDrillIntro;return;}
 let possible=base.filter(q=>!r.seen.has(q[10].id));if(!possible.length){r.seen.clear();possible=base;}
 const q=possible[Math.floor(Math.random()*possible.length)];r.seen.add(q[10].id);r.q=q;r.locked=false;
 const ref=sourceFor(q);$('drillBox').innerHTML='<div class="eyebrow">'+h(r.family?familyById[r.family].title:topics[r.t])+' · 第 '+(r.n+1)+'/4题</div><div class="question" style="white-space:pre-wrap">'+h(q[2])+'</div><div class="options">'+q[3].map((o,i)=>'<button class="option" data-g4-drill-pick="'+i+'">'+h(o)+'</button>').join('')+'</div><div id="g4DrillFeedback"></div><button id="g4DrillExit">退出本组</button>'+(ref?'<p class="muted">参考课程：'+link(ref[1],ref[0])+'</p>':'');$('g4DrillExit').onclick=drawDrillIntro;
}
$('drillBox').addEventListener('click',e=>{const b=e.target.closest('[data-g4-drill-pick]'),r=activeDrill;if(!b||!r||r.locked)return;r.locked=true;const q=r.q,i=Number(b.dataset.g4DrillPick),ok=record(q,i);r.n++;r.c+=+ok;save();$('drillBox').querySelectorAll('[data-g4-drill-pick]').forEach((b,j)=>{b.disabled=true;if(j===q[4])b.classList.add('correct');else if(j===i)b.classList.add('wrong');});const end=r.n===4,pass=end&&r.c===4;$('g4DrillFeedback').innerHTML='<div class="feedback"><b>'+(ok?'答对了':'答错，已加入错题库')+'</b><p>'+h(q[5])+'</p>本组 '+r.c+'/'+r.n+'</div><button class="primary" id="g4DrillNext">'+(pass?'全对，返回专项':end?'再做一组':'下一题')+'</button>';$('g4DrillNext').onclick=()=>{if(pass){drawDrillIntro();return;}if(end){r.n=0;r.c=0;}drawDrillQuestion();};});
const externalPapers={
 '2026-06':'https://adacpp.com/practice/gesp-cpp-4ji-202606?mode=exam',
 '2026-09':'https://adacpp.com/practice/gesp-cpp-4ji-202609?mode=exam'
};
function enhancePaperList(){
 const cards=$('paperCards');if(!cards)return;
 // Source links are intentionally external; no misleading claim of built-in automatic grading.
 for(const art of cards.querySelectorAll('article')){
  const date=Object.keys(externalPapers).find(d=>art.textContent.includes(d)||art.textContent.includes(d.slice(0,4)+'年'+Number(d.slice(5))+'月'));
  if(!date||art.querySelector('[data-g4-external]'))continue;
  const a=document.createElement('a');a.href=externalPapers[date];a.target='_blank';a.rel='noopener noreferrer';a.dataset.g4External=date;a.textContent='在线做题（外部平台）';art.querySelector('.actions')?.append(a);
 }
 if($('g4ExternalWrong'))return;
 const card=document.createElement('div');card.id='g4ExternalWrong';card.className='card';
 card.innerHTML='<h3>2026年6月 / 9月 · 外部真题错题登记</h3><p>先阅读官方原卷，或在外部平台限时练习。只登记实际做错的题；选择对应知识点后，系统自动加入错题库并提供举一反三。</p><div class="resource-filters"><label>试卷<select id="extPaper"><option value="2026-09">2026年9月</option><option value="2026-06">2026年6月</option></select></label><label>题型<select id="extType"><option>单选</option><option>判断</option></select></label><label>题号<input id="extNumber" type="number" min="1" max="15" value="1"></label><label>细分考点<select id="extFamily">'+families.map(f=>'<option value="'+h(f.id)+'">'+h(f.title)+'</option>').join('')+'</select></label><label>我的错误答案（可选）<input id="extPick" maxlength="80"></label><label>参照原卷核对后的正确答案（可选）<input id="extAnswer" maxlength="80"></label></div><button id="extAdd" class="primary">登记到错题库</button> <span id="extResult" role="status"></span>';
 cards.before(card);$('extType').onchange=()=>{$('extNumber').max=$('extType').value==='判断'?10:15;};
 $('extAdd').onclick=()=>{
  const date=$('extPaper').value,type=$('extType').value,n=Number($('extNumber').value),f=familyById[$('extFamily').value];if(!externalPapers[date]||!f||!Number.isInteger(n)||n<1||n>(type==='判断'?10:15)){$('extResult').textContent='请检查题号范围。';return;}
  const id='external-'+date+'-'+type+'-'+n,q=date+' 四级 '+type+'第'+n+'题';let x=state.wrong.find(w=>w.id===id);
  const fields={q,p:$('extPick').value.trim()||null,a:$('extAnswer').value.trim()||'以原卷与公开解析核对为准',e:'外部真题登记；原题请点击试卷链接重做。',t:f.t,family:f.id,source:'GESP '+date+' · '+type+'第'+n+'题',sourceUrl:externalPapers[date],at:Date.now(),mastered:false};
  if(x){Object.assign(x,fields,{attempts:(x.attempts||1)+1});}else state.wrong.unshift({id,...fields});
  save();$('extResult').textContent='已登记：'+q+'。进入错题巩固即可继续练习。';
 };
}
function openCollege(){switchView('college4');college.scrollIntoView({behavior:'smooth',block:'start'});}
function renderGuide(){
 const pending=state.wrong.filter(x=>!x.mastered).length;const weak=Object.keys(topics).filter(t=>accuracy(t)!=null).sort((a,b)=>accuracy(a)-accuracy(b))[0];
 homePanel.innerHTML='<h2>四级学习路线</h2><p>'+ (pending?'还有 '+pending+' 道待巩固错题，建议先完成错题闭环。':weak?'建议优先训练：'+h(topics[weak])+'。':'首次学习建议先看视频，再按考点练题。')+'</p><div class="actions"><button class="primary" data-go="'+(pending?'mistakes':'selfstudy')+'">'+(pending?'继续错题巩固':'开始视频学习')+'</button><button data-go="pitfalls">易错点</button><button data-go="drill">专项训练</button><button data-go="papers">历年真题</button><button data-go="college4">大学课程</button></div><p class="muted">当前有效题库 '+bank.length+' 道 · 学习记录、错题和宠物沿用原浏览器数据。</p>';
}
homePanel.onclick=e=>{const b=e.target.closest('[data-go]');if(b)switchView(b.dataset.go);};
document.addEventListener('DOMContentLoaded',()=>{
 // shared navigation and resources are initialized now.
 const prev=switchView;
 switchView=function(v){
  if(v==='mistakes'||v==='report'||v==='home')importPaperMistakes();
  prev(v);
  if(v==='mistakes')renderWrong();
  if(v==='home')renderGuide();
  if(v==='papers')enhancePaperList();
  if(v==='college4'){renderCollege();document.querySelectorAll('nav .tab').forEach(b=>{b.classList.toggle('active',b.dataset.group==='practice');b.setAttribute('aria-current',b.dataset.group==='practice'?'page':'false');});const sub=document.querySelector('.compact-subnav');if(sub)sub.innerHTML='<button data-section="drill">专项训练</button><button data-section="exam">综合模拟</button><button data-section="exercises">编程题库</button><button class="primary" data-section="college4">大学课程</button>'; }else if(['drill','exam','exercises','practice'].includes(v)){const sub=document.querySelector('.compact-subnav');if(sub&&!sub.querySelector('[data-section=college4]')){const b=document.createElement('button');b.dataset.section='college4';b.textContent='大学课程';sub.append(b);}}
  if(v==='pitfalls')renderPitfalls();
 };
 renderMistakes=renderWrong;renderDrillIntro=drawDrillIntro;
 const oldDrill=setDrill;setDrill=function(t,source='all'){familyDrill=null;activeDrill=null;oldDrill(t,source);};
 $('topicSelect').onchange=()=>{familyDrill=null;activeDrill=null;drawDrillIntro();};
 // Direct shortcuts, without replacing the shared navigation or other levels.
 $('home').prepend(homePanel);$('drill').querySelector('.resource-entry')?.append(Object.assign(document.createElement('button'),{textContent:'大学公开课程专区',onclick:openCollege}));
 $('examIntro').querySelector('.resource-entry')?.append(Object.assign(document.createElement('button'),{textContent:'大学课程专题题库',onclick:openCollege}));
 $('syllabus').querySelectorAll('[data-syllabus]').forEach(el=>{const unit=syllabusGroups.find(x=>x.id===el.dataset.syllabus);if(!unit)return;const box=el.closest('article')?.querySelector('.actions');if(box){const b=document.createElement('button');b.textContent='对应视频';b.onclick=()=>openTopicVideos(unit.topic);box.append(b);}});
 const existing=$('resourceMistakes');if(existing){const info=document.createElement('p');info.className='muted';info.textContent='已作答且题面完整、答案一致的真题错题自动进入上方统一错题库。未作答、需核对原卷的题继续保留在以下真题复盘记录。';existing.before(info);}
 importPaperMistakes();renderGuide();renderCollege();renderPitfalls();drawDrillIntro();enhancePaperList();updateDash();
 const observer=new MutationObserver(()=>enhancePaperList());observer.observe($('papers'),{childList:true,subtree:true});
 // Import new paper submissions without requiring refresh.
 $('papers').addEventListener('click',()=>setTimeout(importPaperMistakes,0));
});
window.GESP4_V2={families,fresh,sources,collegePrograms,findFamily,importPaperMistakes};
})();
