"use strict";
/* Parts of the syllabus and the learning outcomes that were thin or missing, plus the videos of weeks 1-7. Appended, so old ids stay the same. Only ever add at the end of a list.
   Level 6 = hell. a.n = added later (never used in Finals 1-3), a.v = from a video. more = extra tables. src = where this part comes from. */
const N=(id,o)=>{const t=TOPICS.find(x=>x.id===id);(o.terms||[]).forEach(m=>t.terms.push(m));["q","vq"].forEach(k=>(o[k]||[]).forEach(a=>{a=a.slice();if(a[0]===6){a[0]=5;a.h=1}a.n=1;if(k==="vq")a.v=1;t.q.push(a)}));t.clips=(t.clips||[]).concat(o.clips||[]);t.more=(t.more||[]).concat(o.more||[]);t.mix=t.mix.concat(o.mix||[]);if(o.src)t.src=o.src};

/* ---------- DBMS types ---------- */
N("dbms",{src:"The syllabus asks for the types of DBMS, but the notes do not list them. This part uses standard textbook definitions.",
terms:[
["Single-user DBMS","only one person can work with the database at a time","a small file on one laptop"],
["Multi-user DBMS","many people work with the same database at the same time","the university system"],
["Distributed DBMS","one logical database whose data lies on several connected computers","a worldwide shop"],
["In-memory DBMS|In-memory database","keeps the data in RAM to be very fast","Redis"]],
more:[["Types of DBMS",[["Sorted by","Types"],["Data model","relational, document, key-value, graph, object-oriented, hierarchical, network"],["Number of users","single-user, multi-user"],["Place of the data","centralized, distributed"],["License","open-source (PostgreSQL), proprietary (Oracle)"]]]],
q:[
[3,"Which pairs are correct?",["*PostgreSQL: relational","*MongoDB: document","MySQL: graph","*Redis: key-value"],"MySQL is relational. A graph DBMS is, for example, Neo4j."],
[3,"One logical database is stored on servers in Baku, London and Tokyo. This is a ___ DBMS.","=distributed","!centralized|centralised","The user sees one database, the DBMS finds the right server."],
[6,"SQLite keeps a whole database in one file inside a phone app. A university needs 3,000 people working at once. What is true?",["*For the university, concurrency control matters much more","*A multi-user DBMS fits the university","SQLite is not a DBMS because it has no server","One user needs no DBMS features at all"],"SQLite is a real DBMS and is great for one app. Thousands of parallel writers need a multi-user system."],
[6,"Social network: “friends of friends of my friends” is asked all the time. Which type of DBMS fits best, and why?",["*A graph DBMS, because relations are stored directly","A key-value DBMS, because it understands relations","*Relational works too, but needs many joins","A single-user DBMS, because each person has one profile"],"The deeper the relation goes, the more joins a relational database needs."],
[6,"The same DBMS can be described in several ways. Which descriptions fit PostgreSQL on one university server?",["*Relational","*Multi-user","*Open-source","Distributed over many computers"],"Types answer different questions: which model, how many users, where the data is, which license."]]});

/* ---------- tools of the SDLC phases and success factors ---------- */
N("sdlc",{src:"The tools of each phase and the success factors are in the syllabus, but the notes only touch them. This part uses standard textbook definitions.",
terms:[
["Data flow diagram|DFD","a picture of how data moves between processes, stores and people","order → check → warehouse"],
["Questionnaire|Survey","the same written questions sent to many people","500 students"],
["Observation","watching how people really do their work","sitting next to the cashier"],
["Parallel conversion|Parallel running","the old and the new system run at the same time for a while","safe but double work"],
["Direct conversion|Direct cutover|Plunge","the old system stops and the new one starts at once","cheap but risky"],
["Pilot conversion|Pilot","the new system starts in one part of the organization first","one library branch"],
["Phased conversion|Phase-in","parts of the new system replace the old one step by step","first loans, then payments"],
["Scope creep","more and more wishes are added while the project is running","just one more button"],
["Brooks's law|Brooks law","adding people to a late software project makes it even later","Fred Brooks"]],
more:[["Tools in each phase",[["Phase","Tools and techniques"],["Planning","system request, feasibility analysis, cost-benefit, Gantt chart, risk list"],["Analysis","interviews, questionnaires, observation, reading documents, JAD, use cases, data flow diagrams"],["Design","UML class and sequence diagrams, ER diagrams, prototypes, screen drafts"],["Implementation","programming tools, Git, testing, training, conversion plan"]]],
["Why projects succeed or fail",[["Helps","Hurts"],["users take part from the start","users see it only at the end"],["support from top management","nobody important cares"],["clear goals and requirements","wishes that grow all the time"],["realistic plan, good project manager","impossible dates, more people added late"],["training and testing before the start","no training, tests skipped"]]]],
q:[
[3,"You need the opinion of 2,000 students in one week. Which technique fits best?",["Interviews with everybody","*A questionnaire","Observation","A class diagram"],"Interviews go deep but take time. A questionnaire reaches many people."],
[4,"Which tools belong mainly to the analysis phase?",["*Interviews","*Data flow diagrams","Unit tests","*JAD workshops"],"Analysis finds out what the system must do. Unit tests belong to implementation."],
[4,"Which facts make a system project more likely to succeed?",["*Users are involved early","*Top management supports it","Requirements change every day without control","*Goals are clear and realistic"],"Uncontrolled changes are scope creep."],
[6,"Clerks say that they follow the official steps. The numbers show something else. Which technique finds the truth best?",["Another questionnaire","*Observation","Reading the official handbook","A Gantt chart"],"People often describe how it should be. Watching shows how it is."],
[6,"A hospital replaces its patient system. A mistake could cost lives. Which way of starting it is the safest, and what is its price?",["*Parallel: both systems run for a while","Direct: the old system stops at once","*The price is double work for the staff","The price is that nobody can compare results"],"In parallel running you can compare the results and go back at any time."],
[6,"A project is two months late. The boss adds eight new programmers. What will probably happen first?",["*It becomes even later","It is finished in half the time","*The old team loses time explaining things","The requirements become clearer"],"Brooks's law: newcomers must learn, and everybody must talk to more people."],
[6,"Each week the client asks for “one small extra feature”, and nobody changes the budget or the date. This is called scope ___.","=creep","Every wish needs a decision about time and money."],
[6,"The system has no errors, came in time and was cheap. After a month nobody uses it. Which success factors were probably missing?",["*Involving the users","*Training and help during the change","Faster computers","More diagrams"],"The notes say it clearly: a system that users do not accept will fail, whatever its technical quality."]],
mix:[["Pilot","the whole system, but only in one place","Phased","everywhere, but part by part"],["Interview","few people, deep answers","Questionnaire","many people, short answers"]]});

/* ---------- agile: strong and weak points ---------- */
N("meth",{more:[["Strong and weak points",[["Approach","Strong","Weak"],["Waterfall","clear steps, documents, easy to control","late feedback, changes are expensive"],["Agile","flexible, early results, close to users","needs active users and experienced people, scope and long-term plan are unclear"],["System prototyping","users see something quickly","weak early design, users may think it is finished"],["Throwaway prototyping","lowers the risk, better requirements","takes extra time for something you delete"],["MVP","real answers from the market for little money","too small a product can give a bad first impression"]]]],
q:[
[3,"What are weak points of agile development?",["*Users must take part all the time","*Long-term planning is difficult","Users see a result only at the end","*The scope can become unclear"],"Seeing results only at the end is the weakness of waterfall."],
[6,"A ministry wants a fixed price, a fixed date and a full list of functions before the start. The team has never worked agile, and officials have no time for meetings. What is true?",["*Agile would be risky here","Agile solves this, because it needs no users","*Fixed scope and price fit waterfall better","*No time from users removes the main strength of agile"],"Agile lives from frequent feedback. Without users and experience it loses its advantage."],
[6,"An agile team finishes every sprint in time, but after a year nobody can say when the whole product will be ready. Which weakness is this?",["*Unclear scope and hard long-term planning","Too many documents","Late feedback from users","Expensive changes"],"Each sprint is planned well, but the end is open. A roadmap helps."],
[6,"Users love the first prototype and want to use it tomorrow. The code was written in a hurry. Which danger is this?",["*A weak early design becomes the real system","The requirements are lost","*People think that the system is nearly finished","The waterfall starts again"],"In system prototyping the prototype grows into the product, so early shortcuts stay inside."]]});

/* ---------- Big Data: chances ---------- */
N("big",{src:"The syllabus asks for challenges and opportunities of Big Data. The opportunities use standard textbook examples.",
terms:[["Predictive analytics|Predictive analysis","using old data to say what will probably happen next","which machine will break"],
["Unstructured data","content without a fixed table form","videos, messages, photos"]],
more:[["Big Data: two sides",[["Opportunities","Challenges"],["better decisions, based on facts","quality: wrong or missing values"],["predictions: demand, diseases, broken machines","privacy and consent"],["personal offers and services","storage and speed cost money"],["finding fraud in real time","few people have the skills"],["new products and saving costs","bias: old injustice is repeated"]]]],
q:[
[3,"Which are opportunities of Big Data?",["*Finding card fraud within seconds","*Predicting which machine will break","Automatic privacy for everybody","*Offers that fit each customer"],"Privacy is a challenge, not a gift of Big Data."],
[6,"A bus company collects 5 million ticket scans a day. Which uses are opportunities, and not challenges?",["*More buses where and when people need them","Storing the movements of each person for years","*Noticing early that a line is getting too full","Many scans have a wrong time"],"Personal movements are a privacy problem, and wrong times are a quality (veracity) problem."],
[6,"A hospital has ten years of Big Data and wants to predict illnesses. Most patients in the data are men over 60. What is true?",["*Predictions for young women may be poor","More data always removes this problem","*This is an opportunity and a risk at the same time","The velocity of the data is too high"],"More of the same one-sided data only makes the model more sure of a one-sided view."],
[6,"Email texts, photos and voice messages have no fixed columns. This is ___ data.","=unstructured","!structured|semi-structured","It is a part of Variety, and most of the world's data is of this kind."]]});

/* ---------- ambiguity of language ---------- */
N("logic",{terms:[
["Ambiguity","one word or sentence can be understood in more than one way","“bank”, “secure”"],
["Formal logic","checking arguments by their form, with symbols and not everyday words","All A are B, C is A, so C is B"],
["Proposition","what a statement says, whatever words or language it uses","“This is a cat” = “Bu pişikdir”"]],
q:[
[3,"Why do logicians write “All A are B. C is A. So C is B”?",["*The form is valid whatever the letters stand for","The letters save paper","Letters make the premises true","*The argument can be checked without the meaning of words"],"Aristotle's idea: letters work like variables in a program. But true premises are still needed."],
[4,"A contract says: “The system must be secure.” Why is this a problem?",["*“Secure” can mean different things to different people","Contracts must not contain the word system","*Nobody can test if it is fulfilled","It is a deductive argument"],"Better: “After 5 wrong passwords the account is locked for 15 minutes.”"],
[6,"“We saw the man with the telescope.” Who has the telescope?",["We do, for sure","The man does, for sure","*The sentence allows both meanings","*It is ambiguous, because of its grammar and not because of one word"],"Every word is clear, but “with the telescope” can belong to “saw” or to “the man”."],
[6,"Frege and Russell wanted to write all reasoning in exact symbols. What limits did this project have?",["*People must still define what the symbols mean","Symbols are slower to write than words","*Real decisions contain goals and values that conflict","1 + 1 = 2 could never be proved"],"In Principia Mathematica 1 + 1 = 2 was proved, after hundreds of pages. Meaning and values stayed outside."],
[6,"Asimov's First Law forbids to “harm” a human. A robot must decide if telling a painful truth is harm. Which problem is this?",["The robot is too slow","*The word “harm” is ambiguous","*The rule is logical, but its key term is not defined","The Second Law is missing"],"That is why IF/THEN rules alone do not solve ethics."]]});

/* ---------- software: licenses, Prolog, good practices ---------- */
N("soft",{src:"The syllabus asks for best practices, but the notes do not explain them. This part uses common rules and the course videos.",
terms:[
["Open-source software|Open-source|Open source","everybody can read, change and share the code","Linux, LibreOffice"],
["Proprietary software|Proprietary|Closed source","one company owns the code, and you buy the right to use it","Microsoft Office"],
["Off-the-shelf software|Off-the-shelf","ready-made programs for many customers","bought and installed today"],
["Logic programming","you give facts and rules, and the computer finds the answers","Prolog"],
["Refactoring","making code cleaner without changing what it does","splitting a huge function"],
["Version control","a system that keeps every change of the code and who made it","Git"],
["Bug","a mistake in a program","in 1947 it was a real moth in a relay"],
["Utility program|Utility","small system software that takes care of the computer","disk cleanup, file manager"],
["Multitasking","several programs share one CPU, and the system switches quickly between them","music while you write"]],
more:[["Open-source or proprietary?",[["","Open-source","Proprietary"],["Price","usually free","license or subscription"],["Code","visible, you may change it","secret"],["Support","community, or paid extra","from the company"],["Risk","you must take care of updates yourself","you depend on one company"]]],
["Good programming practices",[["Rule","Why"],["clear names","`totalPrice` explains itself, `x2` does not"],["small functions, little nesting","easy to read, test and use again"],["do not repeat yourself (DRY)","one change in one place"],["tests and code review","errors are found early"],["version control","go back, work together"],["correct first, fast later","most code does not need to be faster"]]]],
q:[
[2,"Everybody may read, change and share the code of a program. It is ___-source software.","=open|open-source","LibreOffice and Linux are examples."],
[3,"What are advantages of proprietary software?",["*Professional support from the company","*Regular updates from one responsible owner","The code can be read by everybody","It is always free"],"Free price and visible code speak for open source."],
[3,"In Prolog you write facts and rules. What does the computer do?",["*It searches for answers that follow from them","It runs them line by line from top to bottom like Python","It learns patterns from many examples","It translates them into a picture"],"You describe what is true, not how to calculate. This is the 5th generation."],
[4,"Which are good programming practices?",["*Clear names for variables","*Small functions with one job","Copying the same code to ten places","*Testing the code"],"Repeated code must be repaired ten times."],
[6,"Prolog: `parent(alice, bob). parent(bob, carol). parent(carol, dave). ancestor(X, Y) :- parent(X, Y). ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y).` Which queries are true?",["*`ancestor(alice, dave)`","`parent(alice, carol)`","*`ancestor(bob, dave)`","`ancestor(dave, alice)`"],"Alice → Bob → Carol → Dave. parent is only one step, ancestor is one step or more, and only downwards."],
[6,"With the same family (Alice → Bob → Carol → Dave) you ask `ancestor(X, dave)`. How many answers for X are there? ___","=3|three","Alice, Bob and Carol. Each of them is above Dave."],
[6,"In the rule `ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y).` what is true?",["*The rule is recursive","*The comma means AND","`:-` means minus","It would also work alone, without the first rule"],"Read it as: X is an ancestor of Y IF X is a parent of Z AND Z is an ancestor of Y. Without the first rule there is no base case."],
[6,"A school with little money and one good administrator needs an office program. A bank needs guaranteed help within an hour. Which choices make sense?",["*School: open-source","*Bank: proprietary with a support contract","Bank: any free program, because banks save money","School: proprietary, because only this can write texts"],"Budget, technical needs and support decide, not the label."],
[6,"The report says: 100% of the code lines are covered by tests. What is certain?",["*Every line was run by at least one test","The program has no bugs","*It still says nothing about how good the tests are","The program is fast"],"A test can run a line and check nothing. Quality matters, not only the percentage."],
[6,"How does generative AI differ from Prolog?",["*It learned patterns from data, Prolog uses given rules","*It does not guarantee that the answer is correct","It draws only logically valid conclusions","Prolog understands everyday language better"],"The notes call generative AI a new way to work with computers, not a sixth language generation."]],
vq:[
[4,"What did Unix put into the kernel?",["*Memory management","*Multitasking","Text editors and other tools","*Input and output"],"The useful tools came with Unix, but stayed outside the kernel. If the kernel cannot continue, there is a “kernel panic”."],
[6,"How can one old CPU run several programs “at the same time”?",["*The system gives each program short turns","*While one program waits for the printer, another one works","Every program gets its own CPU","The programs are merged into one file"],"Waiting for slow devices is wasted time, so the operating system switches to another program."]],
clips:[["Programming Basics: Crash Course #12","l26oaHV7D40","Variables, IF and ELSE, WHILE and FOR loops, functions that hide details."],["Interpreters and Compilers","_C5AHaS1mOA","A spaceship repair: translate each step at once, or the whole list first."],["7 Programming myths that waste your time","niWpfRyvs2U","Clear names and small functions, but no dogma. 100% test coverage does not mean quality."]]});

/* ---------- statistics, knowledge, engineering ---------- */
N("info",{src:"The syllabus asks for the role of statistics and the challenges of engineering. The notes say little about them, so this part uses the course videos and standard definitions.",
terms:[
["Statistics","collecting, describing and interpreting data, so that we can decide under uncertainty","average grade, survey"],
["Sample","the part of a group that is really examined","200 of 6,000 students"],
["Median","the middle value of sorted numbers","2, 3, 100 → 3"],
["Simpson's paradox|Simpsons paradox","a trend in every group turns around when the groups are put together","two hospitals"],
["Lurking variable|Hidden variable","a factor that nobody mentions, but that changes the result","how ill the patients were"],
["RFID|Radio-frequency identification","a chip without a battery that a reader powers and reads by radio","metro card"]],
more:[["What statistics is for",[["Job","Example"],["describe","average, median, how far values are spread"],["conclude from a sample","200 students speak for 6,000"],["compare and test","is the new method really better?"],["predict","how many visitors come tomorrow"]]]],
q:[
[2,"What is the main purpose of statistics?",["*Turning data into conclusions we can use for decisions","Making sure that data is never wrong","Storing data on disks","*Describing large amounts of data with a few numbers"],"Statistics is one bridge from data to information."],
[4,"Five salaries: 500, 600, 700, 800 and 10,000 AZN. What is the median? ___","=700","The middle value of the sorted list. The average is 2,520, pulled up by one person."],
[6,"The same five salaries: 500, 600, 700, 800, 10,000. Which statements are true?",["*The average is far above what most people earn","The median changes a lot if 10,000 becomes 20,000","*The median describes a typical person better here","The average is always the honest number"],"One extreme value moves the average, but not the median."],
[6,"An online survey asks: “Do you have Internet at home?” 100% say yes. What is wrong?",["*Only people with Internet could answer","*The sample does not represent everybody","The number of answers is always too small","Percentages are not statistics"],"A biased sample gives wrong results, even with a million answers."],
[6,"What are typical challenges of engineering?",["*Limits of money, time and material","*Effects on people and nature","Finding a solution without any compromise","*Uncertainty and possible failure"],"Science asks why something is so. Engineering builds something that works within limits."]],
vq:[
[6,"Hospital A: 900 of 1,000 patients survive. Hospital B: 800 of 1,000. But B is better for patients in good health AND for patients in poor health. How is this possible?",["The numbers must be wrong","*B gets many more patients in poor health","*This is Simpson's paradox","A has the better doctors"],"The hidden factor is the state of the patients when they arrive. Always ask what is behind the total."],
[4,"Hospital B treated 400 patients in poor health and saved 210. What is the survival rate in percent? ___","=52.5|52.5%|52,5","210 ÷ 400 = 0.525. Hospital A saved 30 of 100, that is 30%."],
[6,"A broken clock shows 3:15. You look at it, and by chance it is 3:15. Do you KNOW the time in the classic sense?",["*Your belief is true","You have no belief","*Your reason for it is bad, so many philosophers say no","Yes, true is enough"],"Knowledge was defined as justified true belief. Lucky cases like this one show how hard that definition is (Gettier)."],
[6,"The cable supplier of the Brooklyn Bridge sold bad wire. Why did the bridge still stand?",["*It was planned much stronger than necessary","The bad wire was found before it was used","*More wires were added","The supplier paid for a new bridge"],"Safety margins and backups are how engineers prepare for what they do not know."]],
clips:[["How do Steam Engines Work?","xnClSss50pI","Heat becomes motion. Engineers must also think of the effects on climate and people."],["One of the most epic engineering feats in history","dyckL6HuLRU","The Brooklyn Bridge: new technology, high risk, and safety margins that saved it."],["The Meaning of Knowledge","kXhJ3hHK9hQ","Knowledge = justified true belief, and Gettier's doubts about it."],["How Metro Tokens / Cards work","q1qlUTYM9oQ","A chip without a battery (RFID) gets its power from the reader at the gate."],["How statistics can be misleading","sxYrzzy3cq8","Simpson's paradox: the total can hide the truth in the groups."]]});

/* ---------- the other weeks 1-7 ---------- */
N("bin",{terms:[["Overflow","the result needs more bits than there are","7 + 1 in 4-bit two's complement"]],
vq:[
[6,"Why did two's complement win against simply using one bit for the sign?",["*There is only one zero","*The same adder works for plus and minus","It needs no bits for negative numbers","It can store fractions"],"With a sign bit there would be +0 and −0, and adding would need special rules."],
[4,"What is 1001 − 0110 in binary (positive numbers)? Write 4 bits. ___","=0011","9 − 6 = 3. With two's complement: 1001 + 1010 = 1 0011, and the extra 1 is dropped."]]});
N("gates",{terms:[
["Relay","a switch that is moved by an electromagnet","slow, and it wears out"],
["Vacuum tube","a switch without moving parts, but large and easy to break","computers around 1945"],
["NAND gate|NAND","outputs 0 only when both inputs are 1","AND followed by NOT"]],
vq:[
[3,"In which order were these switches used in computers?",["*Relay → vacuum tube → transistor","Transistor → relay → vacuum tube","Vacuum tube → transistor → relay","Relay → transistor → vacuum tube"],"Each step became faster, smaller and more reliable."],
[4,"A = 1 and B = 1. What does a NAND gate output? ___","=0|zero","AND gives 1, and NOT turns it into 0."],
[6,"Why was the transistor better than the vacuum tube?",["*It is smaller","*It breaks less often","It works without electricity","*It needs less power"],"No glass, no heating, no moving parts, so billions fit on one chip."],
[6,"Why was the blue LED so much harder to build than the red one?",["*Blue light needs more energy per photon","*Its material needs a larger band gap","Blue light is not real light","Nobody needed it"],"With blue, white LED lamps and screens became possible."]],
clips:[["Early Computing: Crash Course #1","O5nskjZ_GoI","“Computer” was once a job. Babbage's machines, Ada Lovelace, and Hollerith's cards for the census."],["Electronic Computing: Crash Course #2","LN0ucKNX0hc","From relays (and a real bug) to vacuum tubes to transistors."],["Why It Was Almost Impossible to Make the Blue LED","AF8d72mA41M","A larger band gap, a perfect crystal, and one stubborn engineer."]]});
N("hw",{terms:[
["Core","one complete processing unit inside a CPU","8 of them work in parallel"],
["Overclocking","running a CPU faster than planned","more speed, more heat"],
["System bus","the shared wires between CPU, memory and devices","data, address and control lines"]],
q:[[4,"Which facts describe how much a CPU can do?",["*Clock speed","*Number of cores","The color of the chip","*Size of its cache"],"Word length (32 or 64 bits) and the instruction set matter as well."]],
vq:[
[6,"The CPU has to guess which way an IF will go. What is true?",["*A right guess keeps the pipeline full","*After a wrong guess the started work is thrown away","A wrong guess gives a wrong result","Guessing is slower than always waiting"],"Speculative execution: good predictors are right in more than 90% of cases, and wrong work is never shown."],
[6,"Which work is “embarrassingly parallel” and fits a GPU?",["*Moving 14,000 corners of a 3D object by the same formula","*Multiplying large matrices for AI","Steps where each needs the result of the one before","Starting the operating system"],"One instruction for many numbers (SIMD). Dependent steps cannot be split."],
[6,"In a von Neumann computer, instructions and data are in the same memory. What follows?",["*Programs can be changed like data","*Both must share the way to the CPU","The computer needs two separate memories","*A program error could overwrite instructions"],"Flexible and simple, but the shared way is the famous bottleneck."]],
clips:[["How do Transistors Build into a CPU?","_Pqfjer8-O4","Transistors → gates → adders → cores."],["How does Computer Hardware Work?","d86ws7mQYIg","What sits where on the motherboard: CPU, RAM, storage, power, cooling."],["How Computers Calculate - the ALU","1I5ZMmrOfnA","Half adder, full adder, then a chain of eight. Flags tell: zero, negative, overflow."],["Von Neumann Architecture","Ml3-kVYLNr8","One memory for program and data, control unit, ALU."],["How do Graphics Cards Work?","h9Z4oGN89MU","10,000 simple cores do the same step on many numbers."],["How a CPU Works // M1 vs Intel","vqs_0W-MSB0","Another instruction set means: old programs need a translator."],["Cleaning my good old laptop","Myoggs5m3Tk",""]]});
N("mem",{terms:[
["Cache hit","the CPU finds what it needs in its small fast memory","no trip to RAM"],
["Refresh","writing the charge again before it leaks away","DRAM, many times a second"],
["Platter","the spinning magnetic disk in a hard drive","7,200 turns a minute"]],
vq:[
[6,"Why does a DRAM cell need refreshing, but an SSD cell keeps its data without power?",["*DRAM uses a tiny capacitor that leaks","*In an SSD the electrons are trapped in an isolated layer","The SSD has a battery","DRAM stores data magnetically"],"Leaking makes DRAM volatile. Trapped charge stays for years."],
[4,"DRAM answers in about 17 nanoseconds, an SSD in about 50 microseconds. About how many times faster is DRAM?",["30 times","300 times","*3,000 times","3 million times"],"50 microseconds = 50,000 nanoseconds. 50,000 ÷ 17 ≈ 3,000."],
[6,"The CPU asks for data that is not in the cache. What happens?",["*It is a cache miss","The program stops with an error","*The data is brought from RAM, together with its neighbors","The data is read from the ROM"],"Neighbors come along because they are often needed next."]],
clips:[["How do SSDs Work?","5Mh3o886qpg","Electrons in a trap: how many there are tells the bits."],["How do Hard Disk Drives Work?","wtdnatmVdIg","Spinning disks, tracks and sectors, a head that never touches."],["How does Computer Memory Work?","7J7X7aZvMXQ","One capacitor and one transistor per bit, refreshed all the time."],["Registers and RAM: Crash Course #6","fpnE6UAfbtU","A latch keeps one bit, eight make a register, millions make RAM."],["How do hard drives work?","wteUW2sL7bc","Tiny magnetic fields: pointing one way or the other."]]});
N("alg",{terms:[
["Pseudocode","an algorithm written half in words, half like code","for each person: n = n + 1"],
["Merge sort","sorts by splitting the list in halves and joining sorted parts","n · log n steps"],
["Call stack|Stack","where waiting function calls are kept, the last one is finished first","recursion"]],
q:[[4,"Which statements about complexity are true?",["*Time complexity counts steps","*Space complexity looks at memory","Big O tells the time in seconds","*The worst case can differ from the average case"],"Seconds depend on the computer. Big O shows how the work grows."]],
vq:[
[6,"A list has 1,000 items. Selection sort needs about n² steps, merge sort about n · log₂ n. Which numbers fit?",["*Selection sort: about 1,000,000","Selection sort: about 2,000","*Merge sort: about 10,000","Merge sort: about 500,000"],"log₂ 1,000 ≈ 10. The longer the list, the larger the difference."],
[6,"You count people in pairs: `n = 0; for each pair: n = n + 2`. There are 7 people. What is n at the end (one person has no partner)? ___","=6","Three pairs give 6. The algorithm is faster but wrong for odd numbers. Fix: if one remains, add 1."],
[6,"factorial(4) is calculated by recursion. How many calls are waiting when factorial(1) returns 1? ___","=3|three","factorial(4), (3) and (2) wait on the stack. Then the results are multiplied on the way back."]],
clips:[["What's an algorithm? - David J. Malan","6hfOvs8pY1k","Counting people one by one, then in pairs, and the case that breaks it."]]});

/* ---------- people of computing (pictures in the weekly “Who are you?” quiz) ---------- */
N("web",{q:[[3,"Who invented the World Wide Web?",["*Tim Berners-Lee","Vint Cerf","Alan Turing","Bill Gates"],"At CERN, around 1990. Vint Cerf helped to create TCP/IP."]]});
N("ip",{q:[[6,"Which pairs are right?",["*Vint Cerf: TCP/IP","*Tim Berners-Lee: World Wide Web","Vint Cerf: HTML","Tim Berners-Lee: the first computer network"],"The Internet (1970s and 80s) is older than the web (about 1990)."]]});
N("hw",{q:[[6,"Which pairs of person and idea are right?",["*George Boole: algebra with true and false","*John von Neumann: program and data in one memory","Donald Knuth: the first mechanical computer","*Charles Babbage: a programmable mechanical machine"],"Knuth wrote “The Art of Computer Programming”. Ada Lovelace wrote a program for Babbage's machine."]]});

/* ---------- week 15 and security: rest of the videos ---------- */
N("sec",{terms:[
["Botnet","many infected computers that obey one attacker","used for DDoS"],
["Malvertising","harmful code spread through online advertisements","even on honest websites"],
["Fileless malware","lives only in the memory and leaves nothing on the disk","hard for an antivirus"],
["Logic bomb","hidden code that waits for a date or an event","deletes files a month later"],
["Insider threat","danger from somebody who already has access","an angry ex-employee"]],
vq:[
[6,"A dismissed administrator still has a login. Three weeks later important files delete themselves. Which words fit?",["*Insider threat","*Logic bomb","Typosquatting","Clickjacking"],"The simplest protection: close all accounts on the last working day."],
[6,"10,000 infected cameras flood a website at the same moment. Which words fit?",["*Botnet","*Distributed denial of service","SQL injection","*The owners of the cameras probably know nothing"],"Many weak devices together are a strong weapon."]]});
