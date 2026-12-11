(function focusReview() {
  'use strict';
  const groups = [
    ['原码、反码与补码', '先写位宽和编码，再判断符号。做加法时分别记录进入符号位和从符号位送出的进位。', [
      ['同一位串 1000 1101，按8位原码、8位补码、无符号数解释，依次是多少？', ['−13，−115，141','−13，−13，141','−115，−13，141','−13，−114，141'],0,'原码去掉符号位得13。无符号值是141，补码值为141−256=−115。'],
      ['−18 的8位反码和补码依次是？',['10010010，10010011','11101101，11101110','11101110，11101101','01101101，01101110'],1,'先写+18为00010010。全位取反得到−18的反码，再加1得到补码。'],
      ['8位补码 1000 0000 表示什么？',['−0','−127','−128','128'],2,'最高位的位权为−128，其余位为0。原码才会把这一位串解释成负零。'],
      ['8位补码计算 −80 + (−60)，进入符号位、从符号位送出的进位分别是多少？',['1、0，上溢','1、1，无溢出','0、0，无溢出','0、1，下溢'],3,'10110000 + 11000100 = 1 01110100。低7位48+68=116，没有送入符号位的进位。两个符号位相加向外进1。真值−140低于−128。'],
      ['按8位反码加法规则计算 00000101 + 11111101，最终结果是什么？',['00000010','00000011','11111100','00000100'],1,'这是+5与−2。先得1 00000010，把最高位进位加回最低位，得到00000011。补码加法才直接丢弃最高进位。']
    ]],
    ['进制、编码与单位', '先圈出单位。二进制转八进制从右往左每3位分组，转十六进制每4位分组。', [
      ['十六进制 2BD 写成八进制是多少？',['1275','1375','1257','701'],0,'0010 1011 1101 重新分组为001 010 111 101，读作1275。701是十进制值。'],
      ['五进制 304 的十进制值是多少？',['34','64','79','304'],2,'从右往左位权是1、5、25。3×25+0×5+4=79。'],
      ['已知 ASCII 中 A 为 0x41。小写 c 的八进制编码是多少？',['103','143','141','153'],1,'A为65，a为97，c为99。99=1×64+4×8+3。103是大写C的八进制编码。'],
      ['按1 KB=1024 B，1.5 KB 等于多少 bit？',['1536','12000','8192','12288'],3,'先算1.5×1024=1536字节，再乘8。若第一步就停下，得到的是字节数。'],
      ['标准带填充的 Base64 每3字节输出4个字符，最后只剩1字节时补两个等号。编码13字节会输出多少个字符，末尾几个等号？',['18个，0个','20个，1个','20个，2个','16个，2个'],2,'前12字节分4组，输出16个字符。剩下1字节另占一组，输出2个有效字符和2个等号。']
    ]],
    ['字符串与数组边界', '画出下标，标出空格和结束符。区分数组容量、C字符串长度和string保存的字节数。', [
      [String.raw`char a[8] = "ab\0cd";
sizeof(a) 和 strlen(a) 分别是多少？`,['5和2','8和5','8和2','6和5'],2,'数组有8个位置。strlen遇到第一个空字符就停止，只数a和b。'],
      [String.raw`string s("AB\0CD", 5);
s.substr(1, 3).size() 是多少？`,['1','3','2','4'],1,'构造时指定了5个字符。子串包含B、空字符和C，size把它们都计入。'],
      ['string s = "Gee Test";\ns.rfind("e") 返回多少？',['1','2','5','6'],2,'下标从0开始，空格占下标3，T在4，最后一个e在5。'],
      ['按 UTF-8 编码，汉字“考”“试”各占3字节。string s = "A考试B"; 文字字符数和 s.size() 分别为多少？',['4和8','4和9','8和8','4和4'],0,'两个字母和两个汉字共4个文字字符，内容占1+3+3+1=8字节。size不额外计算末尾结束符。'],
      ['char dest[5] = "ABC";\n以下哪条语句能安全地在末尾追加字符，且保持合法的C字符串？',['strcat(dest, "DE");','dest[4] = \'E\';','dest[3] = \'D\'; dest[5] = 0;','strcat(dest, "D");'],3,'追加D后，A、B、C、D、结束符正好占5个位置。A需6个位置，B在结束符之后写入，C访问下标5越界。']
    ]],
    ['位运算与条件判断', '先把数字写成二进制。区分按位运算与逻辑运算，最后检查哪个分支真正执行。', [
      ['x = 0xAD，表达式 (x & 15) | 2 的十进制值是？',['13','15','14','175'],1,'先保留低4位1101，再与0010按位或，得到1111，即15。'],
      ['高4位放 0xA，低4位放 0x3。合成的一个字节按无符号数读是多少？',['13','58','163','193'],2,'高位左移4位，10×16+3=163。若高低位放反，会得到0x3A，即58。'],
      ['int x = 6, y = 3;\n(x & y) 和 (x && y) 转为整数后分别是多少？',['2和1','1和2','2和2','0和1'],0,'0110与0011按位与得0010。两个数都非零，逻辑与为真，转成整数是1。'],
      ['int a = 7, b = 4;\na > b ? a : b = 10;\n执行后 a、b 分别是多少？',['10、4','7、10','10、10','7、4'],3,'第三个操作数是赋值表达式(b=10)。条件为真，只取a的值，赋值分支没有执行。'],
      ['int x = 0;\nbool ok = (x != 0) && (12 / x > 2);\n执行结果是什么？',['ok为真','ok为假，右侧未执行','一定执行除零','编译错误'],1,'逻辑与左侧为假，整个结果已经确定，右侧短路。若换成按位与，就没有这项短路保证。']
    ]],
    ['模拟与整数边界', '逐轮写下变量值，尤其注意先输出还是先更新、整数除法和类型上限。', [
      ['int h=9, d=0;\nfor(int i=0;i<3;i++){ d+=h; h/=2; d+=h; }\n最后 d 等于多少？',['21','22','23','24'],1,'三轮分别增加9+4、4+2、2+1，合计22。整数除法会截掉小数。'],
      ['int n=13;\nwhile(n){ cout << n%2; n/=2; }\n屏幕上依次出现什么？',['1101','1011','1110','0111'],1,'13、6、3、1的余数依次为1、0、1、1。直接输出是1011，逆序读才是13的二进制表示。'],
      ['32位有符号int最大值是2147483647。下列哪个正数的十进制数字反转后超出这个上限？',['1200000002','1000000001','1000000003','2000000001'],2,'1000000003反转为3000000001。其余三个反转值分别为2000000021、1000000001、1000000002，均在范围内。'],
      ['把−3转换为恰好8位的无符号整数，得到多少？',['253','3','252','255'],0,'转换按模256计算。−3+256=253。先看位宽，不能直接取绝对值。'],
      ['4名同学中至少选1人参加活动，不区分顺序。共有多少种选法？',['4','8','16','15'],3,'每人选或不选，共16个子集。题目要求至少1人，要减去空集。']
    ]]
  ];

  const key = 'gesp3Focus20261212';
  const results = JSON.parse(localStorage.getItem(key) || '{}');
  const panel = document.createElement('div');
  panel.className = 'card';
  document.getElementById('mistakeStats').after(panel);
  const launch = document.createElement('button');
  launch.className = 'primary';
  launch.textContent = '错题专项复测 · 每组5题';
  document.getElementById('home').prepend(launch);
  function open() {
    switchView('mistakes');
    menu();
    panel.scrollIntoView({block:'start'});
  }
  launch.onclick = open;
  function button(label, action, primary=false) {
    const b = document.createElement('button');
    b.textContent = label;
    if (primary) b.className = 'primary';
    b.onclick = action;
    panel.append(b);
    return b;
  }
  function line(value, tag='p') {
    const el = document.createElement(tag);
    el.textContent = value;
    el.style.whiteSpace = 'pre-wrap';
    panel.append(el);
    return el;
  }
  function menu() {
    panel.replaceChildren();
    line('错题专项复测','h3');
    line('每组5道新题。首次成绩单独保留，答错可重练。进度保存在本浏览器。');
    groups.forEach(([name, hint, questions], g) => {
      const rows = questions.map((q,i)=>results[g+'-'+i]);
      const done = rows.filter(Boolean).length;
      const first = rows.filter(r=>r?.first).length;
      const missed = rows.filter(r=>r && !r.last).length;
      line(name + '　' + (done ? '首次答对 '+first+'/'+done+' · 待订正 '+missed : '未测'),'h4');
      if (done < questions.length) button(done?'继续复测':'开始5题',()=>run(g,'new'),true);
      if (missed) button('订正'+missed+'题',()=>run(g,'retry'));
      if (done === questions.length) button('整组再练',()=>run(g,'all'));
    });
  }
  function run(g,mode) {
    const [name,hint,questions] = groups[g];
    const queue = questions.map((_,i)=>i).filter(i=>{
      const r=results[g+'-'+i];
      return mode==='all' || (mode==='new' ? !r : r && !r.last);
    });
    let pos=0, correct=0;
    function show() {
      panel.replaceChildren();
      panel.scrollIntoView({block:'start'});
      if (pos===queue.length) {
        line(name+' · 本轮答对 '+correct+'/'+pos,'h3');
        line(hint);
        if (correct<pos) button('重练本组错题',()=>run(g,'retry'),true);
        button('查看各组成绩',menu);
        return;
      }
      const i=queue[pos], id=g+'-'+i;
      const [stem,options,answer,why]=questions[i];
      line(name+' · 第 '+(pos+1)+'/'+queue.length+' 题','h3');
      line(stem,'div').className='question';
      const choices = options.map((option,j)=> {
        const b=button('ABCD'[j]+'　'+option,()=>{
          if (b.disabled) return;
          choices.forEach((el,k)=>{el.disabled=true;if(k===answer)el.classList.add('correct');});
          const ok=j===answer;
          if(ok) correct++;
          else b.classList.add('wrong');
          results[id]={first:results[id]?.first ?? ok,last:ok};
          localStorage.setItem(key,JSON.stringify(results));
          line((ok?'答对了。':'正确答案为'+'ABCD'[answer]+'。')+why).className='feedback';
          button(pos+1===queue.length?'查看本轮结果':'下一题',()=>{pos++;show();},true);
        });
        b.className='option';
        b.style.display='block';
        b.style.width='100%';
        b.style.margin='8px 0';
        return b;
      });
      button('返回专项列表',menu);
    }
    show();
  }
  menu();
})();
