/* Java 程序设计题库（闭卷笔试）——依据《Java期末复习提纲.docx》
   题型：single 单选 / judge 判断 / term 名词解释 / read 程序阅读 / design 综合设计(编程) */
window.JAVA_QUESTIONS = [
  /* ================= 一、单项选择题 ================= */
  {
    id: "JV-S01", subject: "java", type: "single", point: "程序基本结构", source: "提纲 模块一·知识点1", freq: 3, difficulty: 1,
    stem: "关于 Java 源文件与 public 类，下列说法正确的是（  ）",
    options: ["A. 一个源文件可以有多个 public 类", "B. 文件名必须与 public 类名相同，且最多一个 public 类", "C. 程序入口是 main(String args)", "D. javac 命令直接执行程序"],
    answer: "B",
    analysis: "源文件以 .java 为扩展名，最多一个 public 类且文件名须与其同名。入口固定为 public static void main(String[] args)。javac 编译生成 .class 字节码，java 命令由 JVM 执行。",
    quick: "一文件一public类，文件名=类名；javac编译/java运行"
  },
  {
    id: "JV-S02", subject: "java", type: "single", point: "基本数据类型", source: "提纲 模块一·知识点2", freq: 3, difficulty: 1,
    stem: "下列字面量写法正确的是（  ）",
    options: ["A. float f = 1.5;", "B. long x = 100L;", "C. boolean b = 1;", "D. char c = \"A\";"],
    answer: "B",
    analysis: "long 字面量加 L；float 字面量必须加 F（1.5 默认是 double，故 A 错）；boolean 只有 true/false 不能用 0/1（C 错）；char 用单引号 'A'，双引号是字符串（D 错）。",
    quick: "long加L，float加F，char单引号，boolean非0/1"
  },
  {
    id: "JV-S03", subject: "java", type: "single", point: "基本数据类型", source: "提纲 模块一·知识点2", freq: 3, difficulty: 2,
    stem: "byte 类型的取值范围是（  ）",
    options: ["A. 0 到 255", "B. -128 到 127", "C. -32768 到 32767", "D. -128 到 128"],
    answer: "B",
    analysis: "byte 占 1 字节（8 位），有符号，范围 -2^7 到 2^7-1，即 -128 到 127。short 2 字节、int 4 字节、long 8 字节。",
    quick: "byte 1字节 -128~127"
  },
  {
    id: "JV-S04", subject: "java", type: "single", point: "变量常量与作用域", source: "提纲 模块一·知识点3", freq: 3, difficulty: 1,
    stem: "关于局部变量与 final，下列说法错误的是（  ）",
    options: ["A. 局部变量没有默认值，使用前必须初始化", "B. final 修饰的变量是常量，只能赋值一次", "C. for 小括号内定义的循环变量作用域仅限循环体内部", "D. 局部变量会自动初始化为 0"],
    answer: "D",
    analysis: "局部变量没有默认值，必须显式初始化才能使用；成员变量才有默认初始化。final 修饰的变量只能赋值一次；for 内定义的循环变量作用域仅限循环体。",
    quick: "局部变量无默认值，必须初始化"
  },
  {
    id: "JV-S05", subject: "java", type: "single", point: "运算符", source: "提纲 模块一·知识点4", freq: 3, difficulty: 2,
    stem: "表达式 7 / 2 与 7 % 2 的结果分别是（  ）",
    options: ["A. 3.5 与 1", "B. 3 与 1", "C. 3 与 0", "D. 4 与 1"],
    answer: "B",
    analysis: "两个 int 相除结果仍为 int，7/2=3（截断小数）；% 取余得 1。判断偶数用 n%2==0，奇数用 n%2!=0。",
    quick: "int/int 仍是int，7/2=3"
  },
  {
    id: "JV-S06", subject: "java", type: "single", point: "运算符", source: "提纲 模块一·知识点4", freq: 3, difficulty: 2,
    stem: "int a = 5, b = 3; 则 a++ - --b 的值及运算后 a、b 的值分别是（  ）",
    options: ["A. 3，a=6 b=2", "B. 2，a=6 b=2", "C. 3，a=5 b=3", "D. 4，a=6 b=2"],
    answer: "A",
    analysis: "a++ 先取原值 5 参与运算再自增为 6；--b 先自减为 2 再参与运算，故 5-2=3。运算后 a=6、b=2。",
    quick: "a++先用后加，--b先减后用"
  },
  {
    id: "JV-S07", subject: "java", type: "single", point: "运算符", source: "提纲 模块一·知识点4", freq: 2, difficulty: 1,
    stem: "关于逻辑运算符 && 与 ||，下列说法正确的是（  ）",
    options: ["A. 不具有短路性", "B. && 两边同时为 true 才为 true，具有短路性", "C. || 只有两边都为 true 才为 true", "D. && 只要一边为 true 就为 true"],
    answer: "B",
    analysis: "&& 与 || 具有短路性：&& 两边同时为 true 才为 true（左边 false 时右边不执行）；|| 只要一边为 true 整体即为 true（左边 true 时右边不执行）。",
    quick: "&&全真才真，||一真即真，都短路"
  },
  {
    id: "JV-S08", subject: "java", type: "single", point: "选择结构", source: "提纲 模块一·知识点5", freq: 2, difficulty: 1,
    stem: "关于 if-else 的配对规则，下列说法正确的是（  ）",
    options: ["A. else 可脱离 if 单独存在", "B. 一个 if 可搭配多个 else", "C. else 与最近的未配对 if 结合", "D. if 条件中不能使用逻辑运算符"],
    answer: "C",
    analysis: "else 不能脱离 if 单独存在；一个 if 只能搭配一个 else；else 与最近的未配对 if 结合（悬垂 else）；if 条件可用逻辑运算符组合多个条件。",
    quick: "else跟最近的未配对if"
  },
  {
    id: "JV-S09", subject: "java", type: "single", point: "循环结构", source: "提纲 模块一·知识点6", freq: 3, difficulty: 1,
    stem: "关于 while 与 do-while 循环，下列说法正确的是（  ）",
    options: ["A. while 至少执行一次循环体", "B. do-while 先判断后执行，可能一次都不执行", "C. while 先判断后执行，可能一次都不执行；do-while 至少执行一次", "D. break 结束本次进入下一次"],
    answer: "C",
    analysis: "while 先判断后执行，条件初始为假则一次都不执行；do-while 先执行后判断，至少执行一次。break 跳出当前层循环，continue 结束本次进入下一次。",
    quick: "while可能0次，do-while至少1次"
  },
  {
    id: "JV-S10", subject: "java", type: "single", point: "数组", source: "提纲 模块一·知识点7", freq: 3, difficulty: 2,
    stem: "下列数组定义写法非法（编译报错）的是（  ）",
    options: ["A. int[] a = new int[3];", "B. int[] a = {10,20,30};", "C. int a[] = new int[3];", "D. int[] a = new int[3]{1,2,3};"],
    answer: "D",
    analysis: "声明时不能同时指定长度又静态初始化，故 D 非法。合法四种：int[] a=new int[3]; int[] a={10,20,30}; int[] a=new int[]{10,20,30}; int a[]=new int[3];。另 int a[3]={1,2,3}; 也非法（中括号不能写在变量名后）。",
    quick: "不能既写长度又给初始化列表"
  },
  {
    id: "JV-S11", subject: "java", type: "single", point: "数组", source: "提纲 附录判断3", freq: 3, difficulty: 1,
    stem: "关于数组 length 与字符串 length()，下列说法正确的是（  ）",
    options: ["A. 数组 length 是方法，字符串 length 是属性", "B. 数组 length 是属性不加括号，字符串 length() 是方法", "C. 两者都是方法", "D. 两者都是属性"],
    answer: "B",
    analysis: "数组 length 是属性（arr.length，不加括号）；String 的 length() 是方法（s.length()）；集合 List 的 size() 是方法。三者易混，必考。",
    quick: "数组.length属性，String.length()方法，List.size()方法"
  },
  {
    id: "JV-S12", subject: "java", type: "single", point: "数组", source: "提纲 模块一·知识点7 / 表4", freq: 2, difficulty: 1,
    stem: "访问数组越界下标会抛出的异常是（  ）",
    options: ["A. NullPointerException", "B. ArithmeticException", "C. ArrayIndexOutOfBoundsException", "D. NumberFormatException"],
    answer: "C",
    analysis: "数组下标从 0 开始，最大为 length-1，越界抛 ArrayIndexOutOfBoundsException（运行时异常）。",
    quick: "下标越界→ArrayIndexOutOfBoundsException"
  },
  {
    id: "JV-S13", subject: "java", type: "single", point: "方法与参数传递", source: "提纲 模块一·知识点8", freq: 3, difficulty: 2,
    stem: "关于 Java 方法的参数传递，下列说法正确的是（  ）",
    options: ["A. 基本类型传引用，引用类型传值", "B. 一律是值传递：基本类型传副本，引用类型传地址副本", "C. 基本类型可在方法内修改实参", "D. 引用类型传的是对象本身的拷贝"],
    answer: "B",
    analysis: "Java 中参数传递一律是值传递：基本类型传的是值的副本，方法内改形参不影响实参；引用类型传的是地址的副本，方法内可通过该引用修改同一个对象的内容（如 arr[0]=100 生效）。",
    quick: "全是值传递；引用类型传地址副本，能改对象内容"
  },
  {
    id: "JV-S14", subject: "java", type: "single", point: "方法重载", source: "提纲 模块一·知识点9", freq: 3, difficulty: 2,
    stem: "关于方法重载（Overload），下列说法错误的是（  ）",
    options: ["A. 发生在同一个类中", "B. 方法名相同而参数列表不同", "C. 可以仅靠返回值类型不同来区分重载", "D. 与访问修饰符无关"],
    answer: "C",
    analysis: "重载要求同一个类中方法名相同、参数列表不同（个数、类型或顺序不同）；与返回值类型、访问修饰符无关，不能仅靠返回值不同区分；重载发生在同一个类内部，不发生在父子类之间。",
    quick: "重载看参数列表，与返回值/修饰符无关，同类内"
  },
  {
    id: "JV-S15", subject: "java", type: "single", point: "类与对象", source: "提纲 模块二·知识点1", freq: 3, difficulty: 1,
    stem: "关于类与对象，下列说法错误的是（  ）",
    options: ["A. 类是模板，对象是类的实例", "B. 用 new 关键字创建对象", "C. 创建对象时自动调用构造方法", "D. 对象是类的抽象描述"],
    answer: "D",
    analysis: "类是对一类事物的抽象描述（模板），对象是类的实例（具体存在），故 D 说反了。用 new 创建对象，创建时自动调用构造方法；成员变量描述状态，成员方法描述行为。",
    quick: "类是模板/抽象，对象是实例/具体"
  },
  {
    id: "JV-S16", subject: "java", type: "single", point: "封装", source: "提纲 模块二·知识点2", freq: 3, difficulty: 1,
    stem: "实现封装的常规做法是（  ）",
    options: ["A. 成员变量用 public，方法用 private", "B. 成员变量用 private 隐藏，对外提供 public 的 getter/setter", "C. 所有成员都用 static", "D. 类必须声明为 abstract"],
    answer: "B",
    analysis: "封装：把成员变量用 private 隐藏，只对外提供 public 的 getter/setter 访问与修改。好处是隐藏实现细节、保护数据安全、便于统一校验与维护。",
    quick: "属性private + getter/setter public"
  },
  {
    id: "JV-S17", subject: "java", type: "single", point: "构造方法", source: "提纲 模块二·知识点3 / 附录13", freq: 3, difficulty: 2,
    stem: "关于构造方法，下列说法错误的是（  ）",
    options: ["A. 方法名必须与类名完全一致", "B. 没有返回值类型，连 void 也不写", "C. 可以被重写（Override）", "D. 可以重载"],
    answer: "C",
    analysis: "构造方法名与类名完全一致，无返回值类型（连 void 都不写）。不手写时编译器提供无参构造，一旦手写任何构造则默认无参构造消失。构造方法可以重载，但不能被重写（子类不能继承父类构造方法）。",
    quick: "构造可重载不可重写，无返回值不写void"
  },
  {
    id: "JV-S18", subject: "java", type: "single", point: "访问修饰符", source: "提纲 模块二·表2", freq: 3, difficulty: 2,
    stem: "四种访问修饰符中，只允许「本类 + 同包 + 子类（含不同包子类）」访问，其他包非子类不可访问的是（  ）",
    options: ["A. private", "B. 默认(缺省)", "C. protected", "D. public"],
    answer: "C",
    analysis: "访问范围对照：private=仅本类；默认(缺省)=本类+同包；protected=本类+同包+ subclasses(不同包子类也可)；public=所有。protected 允许不同包的子类访问。",
    quick: "private本类 / 默认同包 / protected加子类 / public全部"
  },
  {
    id: "JV-S19", subject: "java", type: "single", point: "访问修饰符", source: "提纲 模块二·表2", freq: 2, difficulty: 1,
    stem: "同一个包内、非子类的其他类可以访问的成员修饰符是（  ）",
    options: ["A. 仅 private", "B. 默认(缺省)、protected、public 都可以", "C. 仅 public", "D. 仅 protected 和 public"],
    answer: "B",
    analysis: "同包其他类（非子类）可访问：默认(缺省)、protected、public；只有 private 不可。protected 在同包内等同于默认可访问，额外还允许不同包子类访问。",
    quick: "同包：除private外全可访问"
  },
  {
    id: "JV-S20", subject: "java", type: "single", point: "继承", source: "提纲 模块二·知识点5 / 附录4", freq: 3, difficulty: 1,
    stem: "关于 Java 的继承，下列说法正确的是（  ）",
    options: ["A. 一个类可以同时 extends 多个父类", "B. Java 只支持单继承，但可多层继承", "C. 子类可访问父类 private 成员", "D. 继承语义是 has-a"],
    answer: "B",
    analysis: "用 extends 实现，Java 只支持单继承（一个类只能直接继承一个父类），但可多层继承。子类继承父类非私有成员，语义是 is-a 关系，private 成员不可直接访问。",
    quick: "单继承可多层，is-a，private不继承"
  },
  {
    id: "JV-S21", subject: "java", type: "single", point: "方法重写", source: "提纲 模块二·知识点6", freq: 3, difficulty: 2,
    stem: "关于方法重写（Override），下列说法错误的是（  ）",
    options: ["A. 发生在父子类之间", "B. 方法名与参数列表必须完全一致", "C. 子类方法访问权限不能比父类更严格", "D. 子类返回值类型可以与父类完全不同（无限制）"],
    answer: "D",
    analysis: "重写发生在父子类之间，方法名与参数列表必须完全一致，子类访问权限不能比父类更严格，返回值类型需相同或是父类返回值的子类型（协变），不能任意不同。",
    quick: "重写：父子类、同名同参、权限不放宽、返回值兼容"
  },
  {
    id: "JV-S22", subject: "java", type: "single", point: "多态", source: "提纲 模块二·知识点7", freq: 3, difficulty: 2,
    stem: "实现多态的三个必要前提不包括（  ）",
    options: ["A. 存在继承或实现关系", "B. 子类重写了父类方法", "C. 父类引用指向子类对象", "D. 父类必须声明为 final"],
    answer: "D",
    analysis: "多态三前提：存在继承或实现关系、子类重写父类方法、父类引用指向子类对象（如 Shape p = new Rect();）。final 类不能被继承，反而无法多态。",
    quick: "多态三前提：继承/实现 + 重写 + 父引用指子对象"
  },
  {
    id: "JV-S23", subject: "java", type: "single", point: "抽象类", source: "提纲 模块二·知识点8 / 附录7", freq: 3, difficulty: 2,
    stem: "关于抽象类，下列说法正确的是（  ）",
    options: ["A. 抽象类一定包含抽象方法", "B. 抽象类可以直接 new 创建对象", "C. 含有抽象方法的类必须声明为抽象类", "D. 抽象类不能被继承"],
    answer: "C",
    analysis: "含抽象方法的类必须声明为 abstract 抽象类；但抽象类不一定含抽象方法（可以全是具体方法），故 A 错。抽象类不能直接 new，必须由子类继承并实现全部抽象方法后才能实例化。",
    quick: "有抽象方法必是抽象类，反之不一定；不能直接new"
  },
  {
    id: "JV-S24", subject: "java", type: "single", point: "接口", source: "提纲 模块二·知识点9 / 附录8", freq: 3, difficulty: 2,
    stem: "关于接口，下列说法错误的是（  ）",
    options: ["A. 用 interface 定义，实现类用 implements", "B. 一个类可以实现多个接口", "C. 接口中的方法默认是 public abstract", "D. 接口可以被直接 new 实例化"],
    answer: "D",
    analysis: "接口用 interface 定义，实现类用 implements，一个类可实现多个接口，接口间可用 extends 继承多个父接口；接口方法默认 public abstract（JDK8 后还可有 default/static 方法）。接口不能直接 new 实例化。",
    quick: "接口默认public abstract，不能直接new，可多实现"
  },
  {
    id: "JV-S25", subject: "java", type: "single", point: "String 不可变性", source: "提纲 模块三·知识点1 / 附录14", freq: 3, difficulty: 2,
    stem: "String s1 = \"abc\"; 与 String s2 = new String(\"abc\"); 用 == 比较结果是（  ）",
    options: ["A. true", "B. false", "C. 编译报错", "D. 取决于 JVM 版本"],
    answer: "B",
    analysis: "s1 指向字符串常量池对象，s2 是 new 在堆上新建的对象，二者地址不同，== 比较地址为 false；比较内容必须用 equals()，s1.equals(s2) 为 true。",
    quick: "==比地址，equals比内容；new必新对象"
  },
  {
    id: "JV-S26", subject: "java", type: "single", point: "String 常用方法", source: "提纲 模块三·表3", freq: 3, difficulty: 2,
    stem: "设 String s = \"ProgramJava\"，则 s.substring(7) 的返回值是（  ）",
    options: ["A. \"Progra\"", "B. \"Java\"", "C. \"Program\"", "D. \"ava\""],
    answer: "B",
    analysis: "substring(int i) 截取从下标 i 到末尾的子串。\"ProgramJava\" 中下标 7 起为 \"Java\"。而 substring(0,7) 含头不含尾，取下标 0~6 得 \"Progra\"。",
    quick: "substring(i)到末尾；substring(i,j)含头不含尾"
  },
  {
    id: "JV-S27", subject: "java", type: "single", point: "自动装箱与 Integer 缓存", source: "提纲 模块三·知识点3 / 附录20", freq: 3, difficulty: 3,
    stem: "Integer a = 100, b = 100, c = 200, d = 200; 则 a==b 与 c==d 分别是（  ）",
    options: ["A. true、true", "B. true、false", "C. false、true", "D. false、false"],
    answer: "B",
    analysis: "Integer 缓存区间为 -128 到 127，此范围内装箱对象复用同一缓存实例，a==b 为 true；200 超出缓存区间，c、d 是两个不同对象，c==d 为 false；但 c.equals(d) 为 true（比较值）。",
    quick: "Integer缓存 -128~127，范围内==复用同一对象"
  },
  {
    id: "JV-S28", subject: "java", type: "single", point: "StringBuilder", source: "提纲 模块三·知识点2", freq: 3, difficulty: 1,
    stem: "关于 StringBuilder 与 String，下列说法正确的是（  ）",
    options: ["A. String 内容可变，StringBuilder 不可变", "B. StringBuilder 内容可变，频繁拼接效率高于 String", "C. 两者拼接都会新建对象", "D. StringBuilder 不能用 toString() 转字符串"],
    answer: "B",
    analysis: "String 不可变，每次拼接都会新建对象；StringBuilder 内容可变，append/insert/reverse/delete 都在原对象上修改，频繁拼接效率远高于 String，最后用 toString() 转成 String。",
    quick: "String不可变，StringBuilder可变原地改"
  },
  {
    id: "JV-S29", subject: "java", type: "single", point: "异常体系", source: "提纲 模块四·知识点", freq: 3, difficulty: 2,
    stem: "在 Java 异常体系中，程序无法处理、会导致 JVM 终止的是（  ）",
    options: ["A. Exception", "B. RuntimeException", "C. Error", "D. ArithmeticException"],
    answer: "C",
    analysis: "Throwable 下分 Error 与 Exception。Error（如 OutOfMemoryError）程序无法处理；Exception 分受检异常（编译时必须处理）与运行时异常 RuntimeException（可不强制处理）。",
    quick: "Throwable→Error(无法处理) / Exception(受检+运行时)"
  },
  {
    id: "JV-S30", subject: "java", type: "single", point: "try-catch-finally", source: "提纲 模块四·知识点 / 附录10", freq: 3, difficulty: 2,
    stem: "关于 finally 块，下列说法正确的是（  ）",
    options: ["A. 只有发生异常时才执行", "B. 无论是否发生异常都会执行（JVM 退出除外）", "C. 可以脱离 try 单独书写", "D. 在 catch 之前执行"],
    answer: "B",
    analysis: "finally 中的代码无论是否发生异常都会执行，除 JVM 退出（如 System.exit）之外。catch 不能脱离 try 单独书写。",
    quick: "finally必执行，除非System.exit"
  },
  {
    id: "JV-S31", subject: "java", type: "single", point: "常见异常类型", source: "提纲 模块四·表4", freq: 3, difficulty: 2,
    stem: "Integer.parseInt(\"abc\") 会抛出的异常是（  ）",
    options: ["A. ArithmeticException", "B. NullPointerException", "C. NumberFormatException", "D. ClassCastException"],
    answer: "C",
    analysis: "字符串转数字失败抛 NumberFormatException。其他常见运行时异常：数组越界 ArrayIndexOutOfBoundsException、空引用 NullPointerException、整数除零 ArithmeticException、向下转型不匹配 ClassCastException。",
    quick: "转数字失败→NumberFormatException"
  },
  {
    id: "JV-S32", subject: "java", type: "single", point: "集合体系", source: "提纲 模块五·知识点1 / 表5", freq: 3, difficulty: 2,
    stem: "关于集合体系，下列说法正确的是（  ）",
    options: ["A. List 无序不可重复", "B. Set 有序可重复", "C. List 有序可重复，Set 无序不可重复，Map 存键值对且键不可重复", "D. Map 的 value 不可重复"],
    answer: "C",
    analysis: "Collection 下设 List（有序、可重复）与 Set（无序、不可重复）；Map 存储键值对，key 不可重复、value 可重复。数组定长，集合长度可变。",
    quick: "List有序可重 / Set无序不重 / Map键唯一值可重"
  },
  {
    id: "JV-S33", subject: "java", type: "single", point: "集合实现类", source: "提纲 模块五·表5", freq: 3, difficulty: 2,
    stem: "需要「自动升序且不可重复」的集合，应选用（  ）",
    options: ["A. ArrayList", "B. HashSet", "C. TreeSet", "D. LinkedList"],
    answer: "C",
    analysis: "TreeSet 底层红黑树，自动升序且不可重复，用于排序去重；HashSet 哈希表、无序不可重复，用于去重；ArrayList 数组、查询快增删慢；LinkedList 双向链表、增删快查询慢。",
    quick: "TreeSet排序去重(红黑树)，HashSet去重(哈希表)"
  },
  {
    id: "JV-S34", subject: "java", type: "single", point: "集合常用操作", source: "提纲 模块五·知识点2", freq: 2, difficulty: 2,
    stem: "关于 List 的方法，下列说法错误的是（  ）",
    options: ["A. add(i,e) 可指定位置插入", "B. get(i) 取指定下标元素", "C. size() 返回元素个数，是方法带括号", "D. length 返回元素个数"],
    answer: "D",
    analysis: "List 用 size()（方法带括号）取元素个数；length 是数组的属性（不带括号）；String 用 length()（方法）。add(e)/add(i,e)/get(i)/set(i,e)/remove(i)/contains(e) 是 List 常用方法。",
    quick: "集合.size()方法，数组.length属性，String.length()方法"
  },
  {
    id: "JV-S35", subject: "java", type: "single", point: "泛型", source: "提纲 模块五·知识点5 / 附录17", freq: 3, difficulty: 2,
    stem: "关于泛型，下列说法正确的是（  ）",
    options: ["A. ArrayList<int> 是合法写法", "B. 泛型只能写引用类型，如 ArrayList<Integer>", "C. 泛型把类型检查推迟到运行期", "D. 取出元素时必须强制转换"],
    answer: "B",
    analysis: "泛型尖括号中只能写引用类型，不能写基本类型（应写 Integer 而非 int）；泛型把运行期类型错误提前到编译期检查，取出元素不必强制转换。",
    quick: "泛型只写引用类型，编译期检查，免强转"
  },
  {
    id: "JV-S36", subject: "java", type: "single", point: "Set 去重原理", source: "提纲 模块五·知识点3", freq: 3, difficulty: 2,
    stem: "HashSet 正确判断自定义对象是否重复，需要重写（  ）",
    options: ["A. 仅 toString()", "B. hashCode() 与 equals()", "C. 仅 compareTo()", "D. clone()"],
    answer: "B",
    analysis: "HashSet 判断重复依赖 hashCode() 与 equals()：先比哈希值再比 equals，只有同时重写这两个方法才能正确去重。TreeSet 依赖自然顺序（实现 Comparable）。",
    quick: "HashSet去重须重写hashCode()+equals()"
  },
  {
    id: "JV-S37", subject: "java", type: "single", point: "比较器", source: "提纲 模块五·知识点6", freq: 2, difficulty: 2,
    stem: "关于 Comparable 与 Comparator，下列说法正确的是（  ）",
    options: ["A. Comparable 在排序处提供外部比较逻辑", "B. Comparable 由元素类自身实现 compareTo 定义自然排序", "C. Comparator 必须写在元素类内部", "D. 两者都不需要实现任何方法"],
    answer: "B",
    analysis: "Comparable 由元素类自身实现 compareTo 方法定义自然排序；Comparator 在排序处提供外部比较逻辑（可用匿名内部类或 Lambda 传给 sort 方法），配合 Collections.sort(list, comparator)。",
    quick: "Comparable自身compareTo(自然序)，Comparator外部比较器"
  },
  {
    id: "JV-S38", subject: "java", type: "single", point: "Math 类", source: "提纲 模块三·知识点5", freq: 2, difficulty: 1,
    stem: "Math.random() 返回值的范围是（  ）",
    options: ["A. [0,1] 的 int", "B. [0,1) 的 double", "C. (0,1) 的 float", "D. 0 到 100 的整数"],
    answer: "B",
    analysis: "Math.random() 返回 [0,1) 区间的 double（含 0 不含 1）。Math 其他常用静态方法：abs、pow(x,y)、sqrt、ceil 向上取整、floor 向下取整、round 四舍五入。",
    quick: "Math.random() → [0,1) double"
  }
,

  /* ================= 二、判断题（附录一 原题 20 道） ================= */
  { id: "JV-J01", subject: "java", type: "judge", point: "基本数据类型", source: "提纲 附录判断1", freq: 3, difficulty: 1,
    stem: "Java 中 byte 类型的取值范围是 -128 到 127。（  ）", answer: "对",
    analysis: "对。byte 占 1 字节 8 位有符号，范围 -2^7 到 2^7-1，即 -128~127。", quick: "byte -128~127 ✓" },
  { id: "JV-J02", subject: "java", type: "judge", point: "基本数据类型", source: "提纲 附录判断2", freq: 3, difficulty: 1,
    stem: "int a = 10.5; 可以正常编译通过。（  ）", answer: "错",
    analysis: "错。10.5 是 double，赋给 int 需强制转换 (int)10.5，否则编译报错可能损失精度。", quick: "double→int 须强转 ✗" },
  { id: "JV-J03", subject: "java", type: "judge", point: "数组与String", source: "提纲 附录判断3", freq: 3, difficulty: 1,
    stem: "数组的 length 是属性，不加括号；字符串的 length() 是方法。（  ）", answer: "对",
    analysis: "对。arr.length 是属性，s.length() 是方法，list.size() 是方法。", quick: "数组.length / String.length() ✓" },
  { id: "JV-J04", subject: "java", type: "judge", point: "继承", source: "提纲 附录判断4", freq: 3, difficulty: 1,
    stem: "一个类可以同时 extends 多个父类。（  ）", answer: "错",
    analysis: "错。Java 只支持单继承，一个类只能直接继承一个父类，但可多层继承；多实现用 implements 多个接口。", quick: "单继承，不可多extends ✗" },
  { id: "JV-J05", subject: "java", type: "judge", point: "继承", source: "提纲 附录判断5", freq: 3, difficulty: 1,
    stem: "子类可以访问父类中被 private 修饰的成员。（  ）", answer: "错",
    analysis: "错。private 成员只在本类可见，子类不能直接访问，需通过父类提供的 public/protected getter/setter 间接访问。", quick: "private子类不可直接访问 ✗" },
  { id: "JV-J06", subject: "java", type: "judge", point: "方法重载", source: "提纲 附录判断6", freq: 3, difficulty: 1,
    stem: "方法重载时返回值类型必须不同。（  ）", answer: "错",
    analysis: "错。重载要求参数列表不同，与返回值类型无关；仅靠返回值不同不能构成重载。", quick: "重载看参数不看返回值 ✗" },
  { id: "JV-J07", subject: "java", type: "judge", point: "抽象类", source: "提纲 附录判断7", freq: 3, difficulty: 2,
    stem: "抽象类一定包含抽象方法。（  ）", answer: "错",
    analysis: "错。有抽象方法的类一定是抽象类，但抽象类可以不含抽象方法（全是具体方法）。", quick: "有抽象法必抽象，反之不一定 ✗" },
  { id: "JV-J08", subject: "java", type: "judge", point: "接口", source: "提纲 附录判断8", freq: 3, difficulty: 1,
    stem: "接口中定义的方法默认是 public abstract。（  ）", answer: "对",
    analysis: "对。接口中普通抽象方法默认 public abstract（JDK8 起可另有 default/static 方法）。", quick: "接口方法默认public abstract ✓" },
  { id: "JV-J09", subject: "java", type: "judge", point: "接口", source: "提纲 附录判断9", freq: 3, difficulty: 1,
    stem: "接口可以被直接 new 实例化。（  ）", answer: "错",
    analysis: "错。接口和抽象类都不能直接 new，须由实现类 implements 并实现全部抽象方法后实例化。", quick: "接口不能直接new ✗" },
  { id: "JV-J10", subject: "java", type: "judge", point: "try-catch-finally", source: "提纲 附录判断10", freq: 3, difficulty: 1,
    stem: "finally 块中的代码在正常情况下一定会执行。（  ）", answer: "对",
    analysis: "对。finally 无论是否发生异常都会执行，除非 JVM 退出（如 System.exit）。", quick: "finally必执行 ✓" },
  { id: "JV-J11", subject: "java", type: "judge", point: "异常处理", source: "提纲 附录判断11", freq: 3, difficulty: 1,
    stem: "catch 块可以脱离 try 单独书写。（  ）", answer: "错",
    analysis: "错。catch 必须紧跟 try，不能脱离 try 单独存在；finally 也必须配合 try。", quick: "catch不能脱离try ✗" },
  { id: "JV-J12", subject: "java", type: "judge", point: "多态", source: "提纲 附录判断12", freq: 3, difficulty: 1,
    stem: "多态有利于程序扩展。（  ）", answer: "对",
    analysis: "对。多态让父类引用统一调用不同子类实现，新增子类无需改动调用方代码，符合开闭原则，利于扩展。", quick: "多态利于扩展 ✓" },
  { id: "JV-J13", subject: "java", type: "judge", point: "构造方法", source: "提纲 附录判断13", freq: 3, difficulty: 2,
    stem: "构造方法可以被重载，但不能被重写。（  ）", answer: "对",
    analysis: "对。同一类中可定义多个参数不同的构造方法（重载）；构造方法名须与类名相同，子类无法继承父类构造方法，故不能重写。", quick: "构造可重载不可重写 ✓" },
  { id: "JV-J14", subject: "java", type: "judge", point: "String 不可变性", source: "提纲 附录判断14", freq: 3, difficulty: 2,
    stem: 'String s1 = "abc"; 与 String s2 = new String("abc"); 用 == 比较结果为 true。（  ）', answer: "错",
    analysis: "错。s1 在常量池，s2 是 new 出的堆对象，地址不同，== 为 false；equals 比较内容才为 true。", quick: "new对象地址不同，==为false ✗" },
  { id: "JV-J15", subject: "java", type: "judge", point: "循环结构", source: "提纲 附录判断15", freq: 3, difficulty: 1,
    stem: "while 循环可能一次都不执行循环体。（  ）", answer: "对",
    analysis: "对。while 先判断后执行，条件初始为假时循环体一次都不执行。", quick: "while可能0次 ✓" },
  { id: "JV-J16", subject: "java", type: "judge", point: "循环结构", source: "提纲 附录判断16", freq: 3, difficulty: 1,
    stem: "do-while 循环至少执行一次循环体。（  ）", answer: "对",
    analysis: "对。do-while 先执行后判断，循环体至少执行一次，最后分号不能少。", quick: "do-while至少1次 ✓" },
  { id: "JV-J17", subject: "java", type: "judge", point: "泛型", source: "提纲 附录判断17", freq: 3, difficulty: 2,
    stem: "ArrayList 用来存储基本类型 int 时应写成 ArrayList<int>。（  ）", answer: "错",
    analysis: "错。泛型只能写引用类型，应写 ArrayList<Integer>，自动装箱完成 int→Integer。", quick: "泛型须引用类型 ArrayList<Integer> ✗" },
  { id: "JV-J18", subject: "java", type: "judge", point: "Set", source: "提纲 附录判断18", freq: 3, difficulty: 1,
    stem: "HashSet 中不允许出现重复元素。（  ）", answer: "对",
    analysis: "对。Set 接口不允许重复元素，HashSet 依赖 hashCode() 与 equals() 判断重复。", quick: "HashSet不可重复 ✓" },
  { id: "JV-J19", subject: "java", type: "judge", point: "Map", source: "提纲 附录判断19", freq: 3, difficulty: 1,
    stem: "HashMap 的键可以重复。（  ）", answer: "错",
    analysis: "错。Map 的 key 不可重复，重复 put 同一 key 会覆盖旧值；value 可以重复。", quick: "Map键唯一，重复put覆盖 ✗" },
  { id: "JV-J20", subject: "java", type: "judge", point: "自动装箱与 Integer 缓存", source: "提纲 附录判断20", freq: 3, difficulty: 2,
    stem: "Integer 缓存区间为 -128 到 127，此范围内两个装箱对象 == 结果为 true。（  ）", answer: "对",
    analysis: "对。-128~127 内 Integer 使用缓存复用同一对象，== 为 true；超出范围则 == 为 false，比较值用 equals。", quick: "Integer缓存-128~127，==复用 ✓" }
,
  {"id": "JV-T01", "subject": "java", "type": "term", "point": "局部变量", "source": "提纲 模块一·名词解释1", "freq": 3, "difficulty": 2, "stem": "Java 中局部变量的定义与特点是什么？", "answer": "局部变量是定义在方法、构造方法或代码块内部的变量。它没有默认值，使用前必须显式初始化；作用域从定义处到所在代码块结束，for 小括号内定义的循环变量作用域仅限循环体内部。", "analysis": "方法内定义、无默认值、须初始化"},
  {"id": "JV-T02", "subject": "java", "type": "term", "point": "值传递", "source": "提纲 模块一·名词解释2", "freq": 3, "difficulty": 2, "stem": "Java 中的值传递是什么？", "answer": "Java 参数传递一律是值传递：基本类型传的是值的副本，方法内修改形参不影响实参；引用类型传的是对象地址的副本，方法内可通过该引用修改同一对象的内容（如数组元素）。", "analysis": "一律值传递；引用传地址副本"},
  {"id": "JV-T03", "subject": "java", "type": "term", "point": "final 关键字", "source": "提纲 模块一·名词解释3", "freq": 3, "difficulty": 2, "stem": "final 关键字的作用是什么？", "answer": "final 修饰变量时表示常量，只能赋值一次；修饰方法时不能被子类重写；修饰类时该类不能被继承。", "analysis": "final变量=常量，方法不可重写，类不可继承"},
  {"id": "JV-T04", "subject": "java", "type": "term", "point": "表达式语句", "source": "提纲 模块一·名词解释4", "freq": 3, "difficulty": 2, "stem": "什么是表达式语句？", "answer": "表达式语句是在一个合法表达式末尾加分号构成的语句，如赋值语句 a=5;、自增语句 i++;、方法调用语句 System.out.println(x);。执行表达式并丢弃其结果。", "analysis": "表达式 + 分号"},
  {"id": "JV-T05", "subject": "java", "type": "term", "point": "封装", "source": "提纲 模块二·名词解释1", "freq": 3, "difficulty": 2, "stem": "什么是封装？其好处是什么？", "answer": "封装是把成员变量用 private 隐藏起来，只对外提供 public 的 getter/setter 方法进行访问和修改。好处：隐藏实现细节、保护数据安全、便于统一校验与维护。", "analysis": "属性private + getter/setter public"},
  {"id": "JV-T06", "subject": "java", "type": "term", "point": "继承", "source": "提纲 模块二·名词解释2", "freq": 3, "difficulty": 2, "stem": "什么是继承？", "answer": "继承是用 extends 让子类获得父类非私有成员机制的 is-a 关系，实现代码复用。Java 只支持单继承但可多层继承；子类不能访问父类 private 成员。", "analysis": "extends、单继承、is-a、复用"},
  {"id": "JV-T07", "subject": "java", "type": "term", "point": "多态", "source": "提纲 模块二·名词解释3", "freq": 3, "difficulty": 2, "stem": "什么是多态？实现前提有哪些？", "answer": "多态指同一引用类型调用同一方法表现出不同行为。三前提：存在继承或实现关系、子类重写父类方法、父类引用指向子类对象（如 Shape p = new Rect();）。利于程序扩展。", "analysis": "继承/实现 + 重写 + 父引用指子对象"},
  {"id": "JV-T08", "subject": "java", "type": "term", "point": "方法重写", "source": "提纲 模块二·名词解释4", "freq": 3, "difficulty": 2, "stem": "什么是方法重写（Override）？有哪些要求？", "answer": "重写发生在父子类之间，子类重新定义与父类同名同参数列表的方法。要求：方法名与参数列表完全一致，子类访问权限不能比父类更严格，返回值类型相同或协变；@Override 可校验。", "analysis": "父子类、同名同参、权限不放宽"},
  {"id": "JV-T09", "subject": "java", "type": "term", "point": "抽象类", "source": "提纲 模块二·名词解释5", "freq": 3, "difficulty": 2, "stem": "什么是抽象类？", "answer": "用 abstract 修饰的类是抽象类。含抽象方法的类必须声明为抽象类，但抽象类不一定含抽象方法；抽象类不能直接 new 创建对象，须由子类继承并实现全部抽象方法后才能实例化。", "analysis": "abstract、有抽象法必抽象、不能直接new"},
  {"id": "JV-T10", "subject": "java", "type": "term", "point": "接口", "source": "提纲 模块二·名词解释6", "freq": 3, "difficulty": 2, "stem": "什么是接口？", "answer": "接口用 interface 定义，是行为抽象的规范，方法默认 public abstract。实现类用 implements 实现，一个类可实现多个接口，接口间可用 extends 继承多个父接口；接口不能直接 new，接口引用指向实现类对象构成多态。", "analysis": "interface、默认public abstract、多实现、不能直接new"},
  {"id": "JV-T11", "subject": "java", "type": "term", "point": "this 关键字", "source": "提纲 模块二·名词解释7", "freq": 3, "difficulty": 2, "stem": "this 关键字的作用是什么？", "answer": "this 指向当前对象本身。用途：区分同名成员变量与形参（this.name = name;）、在本类构造方法中调用其他构造方法（必须放第一行，如 this(0,0);）、把当前对象作为参数传递或返回。", "analysis": "指当前对象，区分同名、调构造(第一行)"},
  {"id": "JV-T12", "subject": "java", "type": "term", "point": "访问修饰符", "source": "提纲 模块二·名词解释8", "freq": 3, "difficulty": 2, "stem": "Java 四种访问修饰符及其可见范围？", "answer": "private 仅本类；默认(缺省) 本类+同包；protected 本类+同包+子类(含不同包子类)；public 所有类。记忆：private本类、默认同包、protected加子类、public全部。", "analysis": "private/默认/protected/public 四级可见性"},
  {"id": "JV-T13", "subject": "java", "type": "term", "point": "静态变量 static", "source": "提纲 模块二·名词解释9", "freq": 3, "difficulty": 2, "stem": "static 静态变量是什么？", "answer": "用 static 修饰的成员变量属于类而非某个对象，被该类所有对象共享，随类加载而创建，可通过类名直接访问（类名.成员）。静态方法不能直接访问非静态成员。", "analysis": "属于类、所有对象共享、类名直接访问"},
  {"id": "JV-T14", "subject": "java", "type": "term", "point": "构造方法", "source": "提纲 模块二·名词解释10", "freq": 3, "difficulty": 2, "stem": "什么是构造方法？", "answer": "构造方法是与类名完全相同、无返回值类型（连 void 也不写）的特殊方法，用 new 创建对象时自动调用，用于初始化成员变量。不手写时编译器提供无参构造，手写后默认无参构造消失；可重载，不可重写。", "analysis": "同名无返回值、new时调用、可重载不可重写"},
  {"id": "JV-T15", "subject": "java", "type": "term", "point": "方法重载", "source": "提纲 模块二·名词解释11", "freq": 3, "difficulty": 2, "stem": "什么是方法重载（Overload）？", "answer": "同一个类中方法名相同而参数列表不同（个数、类型或顺序不同）即为重载。与返回值类型、访问修饰符无关，不能仅靠返回值不同区分；发生在同一类内部，不发生在父子类之间。", "analysis": "同类同名不同参，与返回值无关"},
  {"id": "JV-T16", "subject": "java", "type": "term", "point": "异常", "source": "提纲 模块二·名词解释12", "freq": 3, "difficulty": 2, "stem": "什么是 Java 异常？", "answer": "异常是程序运行时或编译时出现的非正常事件。Throwable 下分 Error（程序无法处理）与 Exception；Exception 分受检异常（编译时必须处理）与运行时异常 RuntimeException。用 try-catch-finally 捕获处理，throw 抛出异常对象，throws 声明方法可能抛出的异常。", "analysis": "Throwable→Error/Exception，try-catch-finally"},
  {"id": "JV-T17", "subject": "java", "type": "term", "point": "String 的不可变性", "source": "提纲 模块三·名词解释1", "freq": 3, "difficulty": 2, "stem": "什么是 String 的不可变性？", "answer": "String 对象一旦创建内容不可改变，对字符串的拼接、截取都会产生新对象。字符串可用常量池共享，== 比较地址，比较内容必须用 equals()。频繁拼接应用 StringBuilder。", "analysis": "创建后内容不可变，拼接产生新对象"},
  {"id": "JV-T18", "subject": "java", "type": "term", "point": "自动装箱与拆箱", "source": "提纲 模块三·名词解释2", "freq": 3, "difficulty": 2, "stem": "什么是自动装箱与拆箱？", "answer": "装箱是基本类型自动转为包装对象（如 Integer a = 127;），拆箱是包装对象自动转回基本类型（如 int n = a;）。8 种基本类型对应 Byte/Short/Integer/Long/Float/Double/Character/Boolean。Integer 缓存 -128~127。", "analysis": "基本↔包装自动转换；Integer缓存-128~127"},
  {"id": "JV-T19", "subject": "java", "type": "term", "point": "StringBuilder", "source": "提纲 模块三·名词解释3", "freq": 3, "difficulty": 2, "stem": "StringBuilder 是什么？与 String 区别？", "answer": "StringBuilder 内容可变，append/insert/reverse/delete 都在原对象上修改，字符串频繁拼接时效率远高于 String（String 每次拼接新建对象），最后用 toString() 转 String。", "analysis": "内容可变、原地修改、拼接高效"},
  {"id": "JV-T20", "subject": "java", "type": "term", "point": "运行时异常与受检异常", "source": "提纲 模块四·名词解释1", "freq": 3, "difficulty": 2, "stem": "运行时异常与受检异常的区别？", "answer": "受检异常（编译时异常）在编译期必须捕获或声明抛出（如 IOException）；运行时异常 RuntimeException 编译期不强制处理，多由程序逻辑错误引起（如除零 ArithmeticException、空指针、数组越界、类型转换异常）。", "analysis": "受检必处理，运行时不强制"},
  {"id": "JV-T21", "subject": "java", "type": "term", "point": "throw 与 throws", "source": "提纲 模块四·名词解释2", "freq": 3, "difficulty": 2, "stem": "throw 与 throws 的区别？", "answer": "throw 用在方法体内，主动抛出一个异常对象（如 throw new IllegalArgumentException();）；throws 用在方法声明上，声明该方法可能抛出的异常类型，由调用者处理。", "analysis": "throw抛对象(方法内)，throws声明类型(方法头)"},
  {"id": "JV-T22", "subject": "java", "type": "term", "point": "ArrayList", "source": "提纲 模块五·名词解释1", "freq": 3, "difficulty": 2, "stem": "ArrayList 是什么？", "answer": "ArrayList 是 List 接口的实现类，底层为数组，有序可重复、查询快、增删慢（需移动元素），长度可变，泛型指定元素类型（如 ArrayList<String>），是最常用的列表。", "analysis": "底层数组、查询快增删慢、有序可重复"},
  {"id": "JV-T23", "subject": "java", "type": "term", "point": "HashMap", "source": "提纲 模块五·名词解释2", "freq": 3, "difficulty": 2, "stem": "HashMap 是什么？", "answer": "HashMap 是 Map 接口的实现类，底层哈希表，存键值对，键无序且不可重复（重复 put 覆盖旧值）、value 可重复，允许 null 键和 null 值。常用 put/get/remove/containsKey/keySet。", "analysis": "哈希表、键唯一值可重复、键无序"},
  {"id": "JV-T24", "subject": "java", "type": "term", "point": "泛型", "source": "提纲 模块五·名词解释3", "freq": 3, "difficulty": 2, "stem": "什么是泛型？", "answer": "泛型在尖括号中指定集合元素类型（如 ArrayList<String>），把运行期类型错误提前到编译期检查，取出元素不必强制转换。泛型只能写引用类型，不能写 int 而应写 Integer。", "analysis": "编译期类型检查、免强转、只写引用类型"},
  {"id": "JV-T25", "subject": "java", "type": "term", "point": "迭代器 Iterator", "source": "提纲 模块五·名词解释4", "freq": 3, "difficulty": 2, "stem": "什么是迭代器 Iterator？", "answer": "Iterator 用于统一遍历 Collection 集合，通过 hasNext() 判断是否还有元素、next() 取出下一个元素，不暴露集合底层结构；遍历时可通过迭代器的 remove() 安全删除元素。", "analysis": "hasNext()/next() 遍历集合"},
  {"id": "JV-R01", "subject": "java", "type": "read", "point": "自增自减与运算符", "source": "提纲 模块一·练习1", "freq": 3, "difficulty": 3, "stem": "public class Read1 {\n    public static void main(String[] args) {\n        int a = 5;\n        int b = 3;\n        System.out.println(a++ - --b);\n        System.out.println(a + \",\" + b);\n    }\n}\n写出程序运行结果。", "answer": "3\n6,2", "analysis": "a++ 先取原值 5 参与运算再自增为 6；--b 先自减为 2 再参与运算，故 5-2=3；第二行输出时 a 已为 6、b 已为 2。", "quick": "a++先用后加，--b先减后用"},
  {"id": "JV-R02", "subject": "java", "type": "read", "point": "循环求值", "source": "提纲 模块一·练习2", "freq": 3, "difficulty": 3, "stem": "public class Read2 {\n    public static void main(String[] args) {\n        int s = 1;\n        for (int i = 2; i <= 6; i = i + 2) {\n            s = s * i;\n        }\n        System.out.println(s);\n    }\n}\n写出程序运行结果。", "answer": "48", "analysis": "i 依次取 2、4、6，s 依次变为 1×2=2、2×4=8、8×6=48；i=8 时不满足 i<=6，循环结束。", "quick": "步长2，累乘2×4×6=48"},
  {"id": "JV-R03", "subject": "java", "type": "read", "point": "数组遍历", "source": "提纲 模块一·练习3", "freq": 3, "difficulty": 3, "stem": "public class Read3 {\n    public static void main(String[] args) {\n        int[] arr = {1,2,3,4,5};\n        int sum = 0;\n        for (int i = 0; i < arr.length; i++) {\n            if (arr[i] % 2 == 1) sum += arr[i];\n        }\n        System.out.println(sum + \",\" + arr[arr.length - 1]);\n    }\n}\n写出程序运行结果。", "answer": "9,5", "analysis": "奇数元素 1、3、5 累加得 9；最后一个元素 arr[4]=5。arr.length 是属性不是方法，不加括号。", "quick": "奇数累加9，末元素5"},
  {"id": "JV-R04", "subject": "java", "type": "read", "point": "方法值传递", "source": "提纲 模块一·练习4", "freq": 3, "difficulty": 3, "stem": "public class Read4 {\n    public static void main(String[] args) {\n        int[] arr = {1,2,3};\n        int x = 10;\n        modify(arr, x);\n        System.out.println(\"x=\" + x + \",arr[0]=\" + arr[0]);\n    }\n    public static void modify(int[] a, int n) {\n        n = 100;\n        a[0] = 100;\n    }\n}\n写出程序运行结果并说明原因。", "answer": "x=10,arr[0]=100", "analysis": "基本类型 x 传值，方法内改 n 不影响 x；数组是引用类型，传的是地址副本，仍指向同一数组对象，因此 arr[0] 被真实修改。", "quick": "基本不改实参，引用能改对象内容"},
  {"id": "JV-R05", "subject": "java", "type": "read", "point": "多态调用", "source": "提纲 模块二·练习1", "freq": 3, "difficulty": 3, "stem": "class Fruit { public void taste() { System.out.println(\"水果的味道\"); } }\nclass Pear extends Fruit {\n    public void taste() { System.out.println(\"梨是脆甜的\"); }\n    public void color() { System.out.println(\"黄色\"); }\n}\npublic class Read1 {\n    public static void main(String[] args) {\n        Fruit f1 = new Fruit();\n        Fruit f2 = new Pear();\n        f1.taste();\n        f2.taste();\n    }\n}\n写出运行结果；若加 f2.color() 会怎样？", "answer": "水果的味道\n梨是脆甜的；加 f2.color() 编译报错", "analysis": "f2 的引用类型是 Fruit，实际对象是 Pear，运行期按实际对象调用重写后的 taste()（多态）。父类引用看不到子类新增方法 color()，故编译报错。", "quick": "父引用调重写方法；看不到子类新增方法"},
  {"id": "JV-R06", "subject": "java", "type": "read", "point": "递归求值", "source": "提纲 模块二·练习2", "freq": 3, "difficulty": 3, "stem": "public class Read2 {\n    public static int g(int n) {\n        if (n <= 1) return 1;\n        return 2 * g(n - 1) + 1;\n    }\n    public static void main(String[] args) {\n        System.out.println(g(4));\n    }\n}\n写出运行结果。", "answer": "15", "analysis": "g(1)=1，g(2)=2×1+1=3，g(3)=2×3+1=7，g(4)=2×7+1=15。递归题列表逐层展开，先找终止条件。", "quick": "递归逐层展开先找终止条件"},
  {"id": "JV-R07", "subject": "java", "type": "read", "point": "接口多态", "source": "提纲 模块二·练习3", "freq": 3, "difficulty": 3, "stem": "interface Flyable { void fly(); }\nclass Bird implements Flyable { public void fly() { System.out.println(\"鸟在飞\"); } }\nclass Plane implements Flyable { public void fly() { System.out.println(\"飞机在飞\"); } }\npublic class Read3 {\n    public static void main(String[] args) {\n        Flyable[] arr = new Flyable[]{new Bird(), new Plane()};\n        for (Flyable f : arr) f.fly();\n    }\n}\n写出运行结果。", "answer": "鸟在飞\n飞机在飞", "analysis": "接口引用指向实现类对象，同样构成多态，运行期调用各自实现的方法，这是接口作为「行为抽象」的价值。", "quick": "接口引用指向实现类构成多态"},
  {"id": "JV-R08", "subject": "java", "type": "read", "point": "this 与构造方法", "source": "提纲 模块二·练习4", "freq": 3, "difficulty": 3, "stem": "class Point {\n    int x, y;\n    Point() { this(0, 0); }\n    Point(int x, int y) { this.x = x; this.y = y; }\n}\npublic class Read4 {\n    public static void main(String[] args) {\n        Point p1 = new Point();\n        Point p2 = new Point(3, 4);\n        System.out.println(p1.x + \",\" + p1.y + \" \" + p2.x + \",\" + p2.y);\n    }\n}\n写出运行结果。", "answer": "0,0 3,4", "analysis": "无参构造通过 this(0,0) 调用有参构造完成初始化；this.x = x 区分同名成员变量与形参。", "quick": "this(0,0)调构造须第一行"},
  {"id": "JV-R09", "subject": "java", "type": "read", "point": "String 常用方法", "source": "提纲 模块三·练习1", "freq": 3, "difficulty": 3, "stem": "public class Read1 {\n    public static void main(String[] args) {\n        String s = \"HelloWorld\";\n        System.out.println(s.length());\n        System.out.println(s.charAt(4));\n        System.out.println(s.substring(5));\n        System.out.println(s.substring(0, 5));\n    }\n}\n写出运行结果。", "answer": "10\no\nWorld\nHello", "analysis": "下标从 0 起，charAt(4) 为 o；substring(5) 从下标 5 到末尾；substring(0,5) 含头不含尾取下标 0~4。", "quick": "substring含头不含尾"},
  {"id": "JV-R10", "subject": "java", "type": "read", "point": "Integer 缓存", "source": "提纲 模块三·练习2", "freq": 3, "difficulty": 3, "stem": "public class Read2 {\n    public static void main(String[] args) {\n        Integer a = 100, b = 100, c = 200, d = 200;\n        System.out.println(a == b);\n        System.out.println(c == d);\n        System.out.println(c.equals(d));\n    }\n}\n写出运行结果。", "answer": "true\nfalse\ntrue", "analysis": "100 在 -128~127 缓存区间内，a 与 b 指向同一对象；200 超出缓存区间，c 与 d 是两个对象，== 为 false，equals 比较值为 true。", "quick": "缓存-128~127，==复用"},
  {"id": "JV-R11", "subject": "java", "type": "read", "point": "StringBuilder", "source": "提纲 模块三·练习3", "freq": 3, "difficulty": 3, "stem": "public class Read3 {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder(\"Java\");\n        sb.append(\"Exam\");\n        sb.insert(4, \"-\");\n        System.out.println(sb.reverse());\n        System.out.println(sb.length());\n    }\n}\n写出运行结果。", "answer": "maxE-avaJ\n8", "analysis": "append 得 \"JavaExam\"，insert(4,\"-\") 得 \"Java-Exam\"，reverse 原地反转得 \"maxE-avaJ\"，length 返回字符个数 8。", "quick": "StringBuilder原地修改再反转"},
  {"id": "JV-R12", "subject": "java", "type": "read", "point": "try-catch-finally", "source": "提纲 模块四·练习1", "freq": 3, "difficulty": 3, "stem": "public class Read1 {\n    public static void main(String[] args) {\n        int num = 5;\n        try { num = num / 0; }\n        catch (ArithmeticException e) { num = 10; }\n        finally { num += 1; }\n        System.out.println(num);\n    }\n}\n写出运行结果。", "answer": "11", "analysis": "除零抛出 ArithmeticException，catch 中 num 置为 10，finally 中加 1 得 11，程序不会终止。", "quick": "catch改10，finally必执行+1"},
  {"id": "JV-R13", "subject": "java", "type": "read", "point": "异常捕获流程", "source": "提纲 模块四·练习2", "freq": 3, "difficulty": 3, "stem": "public class Read2 {\n    public static void main(String[] args) {\n        String s = \"Java\";\n        System.out.println(s.length());\n        try {\n            int n = Integer.parseInt(\"12x\");\n            System.out.println(n);\n        } catch (NumberFormatException e) {\n            System.out.println(\"格式异常\");\n        }\n        System.out.println(\"继续执行\");\n    }\n}\n写出运行结果。", "answer": "4\n格式异常\n继续执行", "analysis": "parseInt 抛异常后 try 中剩余语句不再执行，转入 catch，捕获完成后继续执行 try-catch 之后的语句。", "quick": "异常后try剩余不执行，继续后续"},
  {"id": "JV-R14", "subject": "java", "type": "read", "point": "List 操作", "source": "提纲 模块五·练习1", "freq": 3, "difficulty": 3, "stem": "import java.util.*;\npublic class Read1 {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>();\n        list.add(\"A\"); list.add(\"B\");\n        list.add(1, \"C\");\n        list.remove(\"A\");\n        list.add(\"B\");\n        System.out.println(list.size());\n        System.out.println(list);\n        System.out.println(list.get(2));\n    }\n}\n写出运行结果。", "answer": "3\n[C, B, B]\nB", "analysis": "add 后 [A,B]，add(1,\"C\") 得 [A,C,B]，remove(\"A\") 得 [C,B]，add(\"B\") 得 [C,B,B]，size=3、get(2)=B。add(index,e) 使后续元素后移；remove(Object) 与 remove(int) 含义不同。", "quick": "add按下标插入，List允许重复"},
  {"id": "JV-R15", "subject": "java", "type": "read", "point": "HashSet 去重", "source": "提纲 模块五·练习2", "freq": 3, "difficulty": 3, "stem": "import java.util.*;\npublic class Read2 {\n    public static void main(String[] args) {\n        Set<Integer> set = new HashSet<>();\n        set.add(1); set.add(2); set.add(2); set.add(3); set.add(1);\n        System.out.println(set.size());\n    }\n}\n写出运行结果。", "answer": "3", "analysis": "Set 不允许重复元素，重复 add 的 1 和 2 不新增，最终含 1、2、3 三个元素。HashSet 遍历顺序不保证与插入顺序一致。", "quick": "Set去重，size=3"},
  {"id": "JV-R16", "subject": "java", "type": "read", "point": "HashMap 统计", "source": "提纲 模块五·练习3", "freq": 3, "difficulty": 3, "stem": "import java.util.*;\npublic class Read3 {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>();\n        String[] arr = {\"java\", \"c\", \"java\", \"python\", \"java\"};\n        for (String s : arr) {\n            if (map.containsKey(s)) map.put(s, map.get(s) + 1);\n            else map.put(s, 1);\n        }\n        System.out.println(map.get(\"java\"));\n        System.out.println(map.size());\n    }\n}\n写出运行结果。", "answer": "3\n3", "analysis": "java 出现 3 次；键共 java、c、python 三种，size=3。这是集合最典型的统计题型。", "quick": "map.containsKey判重计数"},
  {"id": "JV-D01", "subject": "java", "type": "design", "point": "循环与格式化输出", "source": "提纲 模块一·编程1", "freq": 3, "difficulty": 3, "stem": "编写完整 main 方法，输出 1—100 之间所有能被 3 整除的数，每行打印 6 个。", "answer": "for(i=1;i<=100;i++) 中用 i%3==0 过滤，配合计数器 cnt，当 cnt%6==0 时输出换行。核心：\nint cnt = 0;\nfor (int i = 1; i <= 100; i++) {\n    if (i % 3 == 0) {\n        System.out.print(i + \" \");\n        if (++cnt % 6 == 0) System.out.println();\n    }\n}", "analysis": "i%3==0过滤，cnt%6==0换行"},
  {"id": "JV-D02", "subject": "java", "type": "design", "point": "完全平方数统计", "source": "提纲 模块一·编程2", "freq": 3, "difficulty": 3, "stem": "输入正整数 L 和 R，统计 [L,R] 之间完全平方数的个数。", "answer": "遍历区间，对每个数求平方根后取整再平方回验；或反向枚举平方根。要点是整数与浮点转换：\nint r = (int)Math.sqrt(i);\nif (r * r == i) cnt++;", "analysis": "(int)Math.sqrt(i) 平方回验"},
  {"id": "JV-D03", "subject": "java", "type": "design", "point": "数位统计", "source": "提纲 模块一·编程3", "freq": 3, "difficulty": 3, "stem": "输入正整数 k、L、R，统计 [L,R] 内十进制表示中恰好含 k 个数字 7 的「美丽数」个数。", "answer": "对每个数循环 %10 取末位并 /10 去末位，统计 7 的个数与 k 比较；也可转字符串逐字符比较。\nint t = i, c = 0;\nwhile (t > 0) { if (t % 10 == 7) c++; t /= 10; }\nif (c == k) cnt++;", "analysis": "%10取末位，/10去末位，数7"},
  {"id": "JV-D04", "subject": "java", "type": "design", "point": "冒泡排序与次大值", "source": "提纲 模块一·编程4", "freq": 3, "difficulty": 3, "stem": "输入 n 个整数，用冒泡排序按升序输出，再输出其中的第二大值（若所有数相同则输出「不存在」）。", "answer": "双重循环冒泡：for(i=0;i<n-1;i++) for(j=0;j<n-1-i;j++) if(a[j]>a[j+1]) 交换。排序后从 n-2 往前找第一个不等于 a[n-1] 的元素即第二大值；找不到输出「不存在」。", "analysis": "冒泡 O(n²)，升序后倒数找次大"},
  {"id": "JV-D05", "subject": "java", "type": "design", "point": "最大公约数与最小公倍数", "source": "提纲 模块一·编程5", "freq": 3, "difficulty": 3, "stem": "输入两个正整数 a、b，输出它们的最大公约数和最小公倍数。", "answer": "辗转相除法求 gcd：\nlong x=a, y=b;\nwhile (y != 0) { long r = x % y; x = y; y = r; }\nSystem.out.println(x);              // 最大公约数\nSystem.out.println(a / x * b);      // 最小公倍数", "analysis": "辗转相除gcd；lcm=a/gcd*b"},
  {"id": "JV-D06", "subject": "java", "type": "design", "point": "递推逆推", "source": "提纲 模块一·编程6", "freq": 3, "difficulty": 3, "stem": "猴子第一天摘下若干桃子，当即吃了一半又多吃一个；此后每天如此。到第 10 天早上想吃时只剩 1 个桃子，问第一天共摘了多少个？", "answer": "从最后一天倒推：int peach = 1; for (int day = 10; day > 1; day--) peach = (peach + 1) * 2; 输出 peach（=1534）。", "analysis": "逆推：peach=(peach+1)*2"},
  {"id": "JV-D07", "subject": "java", "type": "design", "point": "Student 类定义", "source": "提纲 模块二·编程1", "freq": 3, "difficulty": 3, "stem": "定义学生类 Student：私有成员学号 id(int)、姓名 name(String)、年龄 age(int)；提供无参与有参构造方法；为全部私有属性提供 getter/setter；提供 show() 方法打印全部信息；在 main 中创建对象、赋值并输出。", "answer": "私有属性 + 无参/有参构造 + 全部 getter/setter + show() 打印。有参构造中用 this.id = id; 区分同名；main 中 Student s = new Student(...); s.show();。", "analysis": "private属性+构造+getter/setter+show"},
  {"id": "JV-D08", "subject": "java", "type": "design", "point": "继承与多态求面积", "source": "提纲 模块二·编程2", "freq": 3, "difficulty": 3, "stem": "用继承与多态实现图形面积计算：父类 Shape 含私有 color、无参与带参构造、getter/setter、getArea() 返回 0.0；子类 Circle 增加 radius 并重写 getArea() 返回 3.14*radius*radius；子类 Rect 增加 width、height 并重写 getArea() 返回 width*height；测试类用父类引用创建圆(红,半径2)与矩形(蓝,3×4)并打印面积。", "answer": "Shape 作为父类，Circle/Rect 用 extends 继承并 @Override 重写 getArea()；父类引用指向子类对象 Shape s = new Circle(\"红\", 2); 构成多态，调用 s.getArea() 按实际对象执行。", "analysis": "父类引用+子类重写=多态"},
  {"id": "JV-D09", "subject": "java", "type": "design", "point": "接口实现与多态", "source": "提纲 模块二·编程3", "freq": 3, "difficulty": 3, "stem": "定义接口 Payable，含抽象方法 double pay(); 编写 Employee、Manager 两个实现类分别按固定工资与「基本工资+绩效」实现 pay()，在测试类中用接口数组遍历输出薪水。", "answer": "评分要点：接口方法实现必须 public 修饰；接口引用指向实现类对象构成多态；实现类必须实现接口全部抽象方法否则自身声明为抽象类。用 Payable[] arr = {new Employee(...), new Manager(...)}; 遍历调用 pay()。", "analysis": "实现接口方法须public，接口数组多态"},
  {"id": "JV-D10", "subject": "java", "type": "design", "point": "字符分类统计", "source": "提纲 模块三·编程1", "freq": 3, "difficulty": 3, "stem": "输入一行字符串，统计其中字母、数字、其他字符的个数并输出。", "answer": "用 toCharArray() 或 charAt(i) 逐字符判断，Character.isLetter(c) / Character.isDigit(c) 分类计数，其余归为其他字符。", "analysis": "Character.isLetter/isDigit"},
  {"id": "JV-D11", "subject": "java", "type": "design", "point": "回文判断", "source": "提纲 模块三·编程2", "freq": 3, "difficulty": 3, "stem": "判断输入的字符串是否为回文。", "answer": "可用 new StringBuilder(s).reverse().toString().equals(s)，或首尾双指针逐个比较；一般先 toLowerCase() 忽略大小写。", "analysis": "StringBuilder反转比较或双指针"},
  {"id": "JV-D12", "subject": "java", "type": "design", "point": "成绩输入异常处理", "source": "提纲 模块四·编程", "freq": 3, "difficulty": 3, "stem": "输入学生成绩，若输入不是整数则捕获异常并提示重新输入；若成绩不在 0—100 之间则主动抛出异常。", "answer": "try 中 Scanner.nextInt() 读成绩，catch (InputMismatchException) 提示非整数并清空缓冲；若 score<0||score>100 则 throw new IllegalArgumentException(\"成绩越界\"); 再捕获处理。", "analysis": "InputMismatchException + throw主动抛"},
  {"id": "JV-D13", "subject": "java", "type": "design", "point": "ArrayList 排序", "source": "提纲 模块五·编程1", "freq": 3, "difficulty": 3, "stem": "用 ArrayList 存储若干 Student 对象，按成绩从高到低排序后遍历输出。", "answer": "用 Collections.sort(list, new Comparator<Student>() { public int compare(Student a, Student b) { return Double.compare(b.getScore(), a.getScore()); } });（降序）或 Lambda 简写，再增强 for 遍历。", "analysis": "Collections.sort + Comparator降序"},
  {"id": "JV-D14", "subject": "java", "type": "design", "point": "HashMap 字符统计", "source": "提纲 模块五·编程2", "freq": 3, "difficulty": 3, "stem": "读入一行字符串，用 HashMap 统计每个字符出现的次数并输出。", "answer": "遍历字符：map.put(c, map.getOrDefault(c, 0) + 1); 或 containsKey 判断后 put，最后遍历 map.entrySet() 输出。与模块五练习3的单词统计同理。", "analysis": "getOrDefault(c,0)+1 计数"}
];
