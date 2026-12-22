"use strict";
/* Late finds on Blackboard: the pioneers of the weekly "Who are you?" pages, the team exercises of week 5, the slides "Why two's complement?" and the types of NoSQL databases from the last video.
   N (data7) adds terms and tables, X (data10) adds questions in exam wording. All questions are invented for this guide. Only ever add at the end of a list. Better: use a new file. */

/* ===== the people of the course ===== */
N("info",{terms:[
["ACM|Association for Computing Machinery","the oldest large society of computer scientists, since 1947","gives the Turing Award"],
["Norbert Wiener|Wiener","the mathematician who started the study of control and feedback","cybernetics, 1948"],
["George Boole|Boole","the mathematician who turned logic into algebra with true and false","AND, OR, NOT"],
["John von Neumann|von Neumann|Neumann","described the computer that keeps program and data in one memory","the design from 1945 that we still use"],
["Donald Knuth|Knuth","wrote The Art of Computer Programming and built the analysis of algorithms","also made TeX"],
["Ada Lovelace|Lovelace","wrote the first published program, for a machine that was never finished","notes from 1843"],
["Charles Babbage|Babbage","designed the Difference Engine and the Analytical Engine","mechanical computers of the 19th century"],
["Fred Brooks|Brooks|Frederick Brooks","led the IBM System/360 project and wrote The Mythical Man-Month","late project + more people = later"],
["Tim Berners-Lee|Berners-Lee","invented the World Wide Web at CERN","HTML, HTTP and URLs, 1989–1991"],
["Vint Cerf|Cerf|Vinton Cerf","designed TCP/IP together with Bob Kahn","a father of the Internet"],
["Edgar F. Codd|Codd|Edgar Codd","invented the relational model for databases at IBM","tables, 1970"],
["Grace Hopper|Hopper","built one of the first compilers and prepared the way for COBOL","an admiral of the US Navy"],
["Alan Turing|Turing","described an abstract machine that can compute, and a test for thinking machines","1936 and 1950"],
["Margaret Hamilton|Hamilton","led the team that wrote the flight software of the Apollo spacecraft","made the words software engineering known"],
["Barbara Liskov|Liskov","built the ideas of data abstraction and a rule for replacing a type with its subtype","the L in SOLID"]],
more:[["One person for every week",[["Week","Name","Remember"],["1","ACM","society of computer scientists, Turing Award"],["2","Norbert Wiener","cybernetics, feedback"],["3","George Boole","algebra of true and false"],["4","John von Neumann","program and data in one memory"],["5","Donald Knuth","analysis of algorithms, TeX"],["6","Ada Lovelace","first published program"],["7","Charles Babbage","Analytical Engine"],["8","Fred Brooks","The Mythical Man-Month"],["9","Tim Berners-Lee","World Wide Web"],["10","Vint Cerf","TCP/IP"],["11","Edgar F. Codd","relational model"],["12","Grace Hopper","compiler"],["13","Alan Turing","Turing machine, Turing test"],["14","Margaret Hamilton","Apollo flight software"],["15","Barbara Liskov","substitution principle"]]]]});
X("info",[
[6,"Which pairs of person and work are correct?",["*Grace Hopper: an early compiler","*Edgar F. Codd: the relational model","Vint Cerf: the World Wide Web","Fred Brooks: the relational model"],"Cerf worked on TCP/IP, the base of the Internet. The Web came later, from Tim Berners-Lee. Brooks wrote about managing software projects."],
[6,"Student A says: “Ada Lovelace built the Analytical Engine.” Student B says: “Charles Babbage designed it, but it was never completed.”"+CC,["Student A is right.","*Student B is right.","*Lovelace wrote a program for this machine.","Both speak about an electronic computer."],"The machine was mechanical. Babbage designed it, Lovelace wrote the notes with the first published program."],
[6,"Which achievements belong to **Alan Turing**?",["*An abstract machine that describes what can be computed","*A test in which a machine tries to pass as a human","The first compiler","The architecture with program and data in one memory"],"The compiler belongs to Grace Hopper, the stored-program architecture carries the name of von Neumann."],
[5,"The rule “an object of a subtype must be able to replace an object of its base type without breaking the program” carries the name of ___.","=Liskov|Barbara Liskov","The Liskov substitution principle, the L in SOLID."],
[5,"The software that brought Apollo astronauts to the Moon was written by a team under ___.","=Margaret Hamilton|Hamilton","She also spread the term software engineering."],
[6,"Which statements about **Fred Brooks** are true?",["He advised to add people as soon as a project is late.","*He wrote The Mythical Man-Month.","He invented the waterfall model.","He was the first to use version control."],"Only one is right. His law says the opposite of the first option: more people make a late project even later."],
[6,"The word **cybernetics** is connected with which ideas?",["*Norbert Wiener","*Feedback: the output influences the next input","A program that translates code into machine language","A table with rows and columns"],"Control and communication in animals and machines. The other two are a compiler (Hopper) and a relation (Codd)."],
[6,"Put in order of time, from the earliest: (1) World Wide Web, (2) Analytical Engine, (3) relational model, (4) Turing machine",["*2, 4, 3, 1","2, 3, 4, 1","4, 2, 3, 1","2, 4, 1, 3"],"1830s, 1936, 1970, about 1990."],
[5,"The Turing Award, often called the Nobel Prize of computing, is given by the ___.","=ACM|Association for Computing Machinery","ACM exists since 1947."],
[6,"Which of these people are known for work on **software engineering or programming**, and not on networks?",["*Margaret Hamilton","*Barbara Liskov","Vint Cerf","*Donald Knuth"],"Cerf: TCP/IP. Hamilton: Apollo software, Liskov: data abstraction, Knuth: algorithms."]]);

/* ===== team exercises of week 5: number → place ===== */
N("alg",{terms:[
["Integer division|div","divides and throws the rest away","17 div 5 = 3"],
["Modulo|mod|Remainder|Modulus","gives what is left after dividing whole numbers","17 mod 5 = 2"]],
more:[["Number → place: the tricks",[["Task","Idea"],["Row and column in a table with W columns","row = (N − 1) div W + 1, column = (N − 1) mod W + 1"],["Snake table (every second row runs backwards)","the same row. In even rows column = W − (N − 1) mod W"],["Triangle 1 / 2 3 / 4 5 6","row R ends with R · (R + 1) / 2"],["Border of an N × N board","it has 4 · (N − 1) cells"],["Hands of a clock","hour hand 30 · H + M / 2 degrees, minute hand 6 · M. If the gap is over 180, take 360 − gap"],["Corners of a star in a circle","angle = (i − 1) · 360 / number of corners, x = R · cos, y = R · sin"],["Spiral from the middle","the corners of the squares are 1, 9, 25, 49: odd numbers squared"]]]]});
X("alg",[
[6,"The numbers 1, 2, 3 … are written in a table with 7 columns, row by row, always from left to right. In which column is **40**?",["Column 4","*Column 5","Column 6","Column 0"],"(40 − 1) mod 7 + 1 = 39 mod 7 + 1 = 4 + 1 = 5. Without the − 1 the last column would break."],
[6,"**Snake table**, 5 columns: row 1 is 1 2 3 4 5, row 2 is 10 9 8 7 6, row 3 is 11 12 13 14 15, and so on. Where is **28**?",["*Row 6, column 3","Row 5, column 3","Row 6, column 4","Row 6, column 2"],"Row (28 − 1) div 5 + 1 = 6. Row 6 is even, it runs backwards: 30 29 28 27 26. Column 5 − 27 mod 5 = 5 − 2 = 3."],
[6,"A triangle of numbers: row 1 is 1, row 2 is 2 3, row 3 is 4 5 6, and so on. Where is **20**?",["Row 5, position 5","*Row 6, position 5","Row 6, position 4","Row 7, position 1"],"Row 5 ends with 5 · 6 / 2 = 15, row 6 ends with 21. So 20 is in row 6, at place 20 − 15 = 5."],
[6,"What is the smaller angle between the hour hand and the minute hand at **2:50**?",["170 degrees","*145 degrees","215 degrees","160 degrees"],"Hour hand 30 · 2 + 50 / 2 = 85. Minute hand 6 · 50 = 300. The gap is 215, so the smaller angle is 360 − 215 = 145. The hour hand does NOT stand still at 2."],
[5,"At **3:30** the smaller angle between the two hands of a clock is ___ degrees (a number).","=75","Hour hand 90 + 15 = 105, minute hand 180."],
[6,"The border cells of a **10 × 10** board are numbered clockwise, starting from the top-left corner with 1. Which statements are true?",["*The border has 36 cells","*The bottom-right corner has the number 19","The border has 40 cells","The bottom-left corner has the number 30"],"4 · (10 − 1) = 36, because a corner is not counted twice. Corners: 1, 10, 19, 28."],
[6,"A robot starts at (0, 0) and moves **1 right, 1 up, 2 left, 2 down, 3 right, 3 up, 4 left, 4 down** and so on. Where is it after the 8th move?",["*(−2, −2)","(2, 2)","(−2, 2)","(0, 0)"],"(1,0), (1,1), (−1,1), (−1,−1), (2,−1), (2,2), (−2,2), (−2,−2)."],
[6,"In the same walk (1 right, 1 up, 2 left, 2 down, 3 right …) what can be said about move number **N**?",["*Its direction depends on N mod 4","*Its length is (N + 1) div 2","Its length is N div 4","Its direction depends on N mod 2 only"],"Four directions repeat, so mod 4. Lengths 1, 1, 2, 2, 3, 3: (N + 1) div 2."],
[6,"A grid with an odd side is filled in a spiral with 1 in the centre. The 3 × 3 square in the middle ends with 9 in its top-right corner, the 5 × 5 square ends with 25 there. What stands in the top-right corner of a **9 × 9** grid?",["64","*81","72","100"],"The corner is the side squared: 9 · 9 = 81."],
[6,"An 8-point star stands in a circle with radius R around the origin. Point 1 is at (R, 0), the points are numbered counterclockwise. Which statements are true?",["*Point 5 is at (−R, 0)","*Point i has the angle (i − 1) · 45 degrees","Point 3 is at (0, −R)","Point i has the angle i · 45 degrees"],"Point 3 has 90 degrees: (0, R). With i · 45 the first point would already be turned."],
[5,"What is the result of `(23 − 1) mod 6 + 1`? ___","=5","22 mod 6 = 4, plus 1."],
[6,"A program checks `N mod 10 = 0`. For which N is the answer **true**?",["*30","*0","25","101"],"mod 10 is the last digit of a whole number."]]);

/* ===== slides: why two's complement? ===== */
N("bin",{terms:[
["One's complement|Ones' complement|Ones complement","a negative number is made by flipping every bit, nothing more","−1 in three bits is 110"],
["Sign-magnitude|Sign and magnitude|Signed magnitude","the first bit is plus or minus, the other bits are the size of the number","−1 in three bits is 101"]],
more:[["Three ways to write minus, with 3 bits",[["Bits","Sign bit","One's","Two's"],["000","+0","+0","0"],["001","1","1","1"],["010","2","2","2"],["011","3","3","3"],["100","−0","−3","−4"],["101","−1","−2","−3"],["110","−2","−1","−2"],["111","−3","−0","−1"]]]]});
X("bin",[
[6,"The bits **101** are given. Which readings are correct?",["*In sign-magnitude it is −1","*In one's complement it is −2","*In two's complement it is −3","Without a sign it is 6"],"Without a sign it is 4 + 1 = 5. The same bits, four meanings: the computer must know which system is used."],
[6,"Which problems does the simple **sign bit** system have?",["*There are two zeros","*Adding 1 and −2 with the normal adder gives a wrong result","Negative numbers cannot be written at all","It works only with 8 bits"],"001 + 110 = 111, and this reads as −3. The right answer would be −1."],
[6,"What is still wrong with **one's complement**?",["*Zero has two codes: all 0 and all 1","1 + (−2) gives −3","The first bit does not show the sign","*One of the possible codes is wasted"],"1 + (−2): 001 + 101 = 110, and this is −1, correct. But 111 means −0, so one code is lost."],
[6,"How many **different numbers** can be written with 4 bits?",["*Two's complement: 16","Two's complement: 15","*Sign-magnitude: 15","One's complement: 16"],"16 codes. With two zeros only 15 different numbers are left."],
[6,"Check **3 − 7** with 4 bits in two's complement. Which steps are right?",["*7 = 0111, so −7 = 1001","*0011 + 1001 = 1100","1100 is −3","*1100 is −4"],"Flip 0111 → 1000, add 1 → 1001. The sum 1100: flip → 0011, add 1 → 0100 = 4, so −4."],
[6,"You take 0000, flip all the bits and add 1."+CC,["The result is 1111.","*A bit falls out on the left side and is thrown away.","*The result is again 0000, so there is only one zero.","This is an overflow error, and the program must stop."],"1111 + 1 = 1 0000. The extra bit does not fit and is dropped. That is exactly the trick."],
[5,"In 5 bits, write −6 in two's complement: ___ (only the five bits)","=11010","6 = 00110, flip = 11001, add 1 = 11010."],
[5,"In 5 bits, write −6 in **one's complement**: ___ (only the five bits)","=11001","Only flip: 00110 → 11001."]]);

/* ===== the last video: database families ===== */
N("nosql",{terms:[
["Wide-column database|Wide-column store|Wide column","keeps rows whose columns can differ from row to row, spread over many servers","Cassandra, for sensor data"],
["Search engine database|Search database|Search engine","keeps an inverted index: for each word, the documents that hold it","Elasticsearch, a search box"],
["Multi-model database|Multi-model","offers several data models in one system","documents and graphs together"]]});
X("nosql",[],[
[6,"Which jobs fit a **key-value** store in RAM?",["*A cache in front of a slower database","*The session of a logged-in user","A report that joins eight tables","Data that is much larger than the memory"],"Very fast, very simple: a key and a value. RAM is small and there are no joins."],
[6,"A weather service writes **millions of measurements per hour** and seldom changes them. Which statements are reasonable?",["*A wide-column database fits, it is good at many writes","*It can grow by adding servers","A graph database fits, because time is a relation","Such a database needs a fixed schema with foreign keys"],"Cassandra and similar systems are made for this. Queries are planned in advance, joins are missing."],
[6,"The search box of a shop must find “red winter jacket” even with a typing mistake, and sort by how well it fits. What is right?",["*A search engine with an inverted index is made for this","*The main data can stay in another database","The data has to be moved into a key-value store","An inverted index lists the words of each document in reading order"],"An inverted index is the other way round: from the word to the documents."],
[6,"Which statement about the choice of a database is the best?",["The newest type is always the best one","NoSQL has replaced relational databases","*First the shape of the data and the questions, then the type","A company must use only one type"],"Many systems use two or three at once: relational for orders, key-value as a cache, a search engine for the search box."]]);
