"use strict";
/* From the weekly course videos (transcripts in Gathered/). Appended to the topics, so old ids stay the same. Only ever add at the end of a list.
   Level 6 = hell question. Clips: [title, YouTube id, takeaway in our own words]; no takeaway = no transcript was available. */
const V=(id,o)=>{const t=TOPICS.find(x=>x.id===id);(o.terms||[]).forEach(m=>t.terms.push(m));(o.q||[]).forEach(a=>{a=a.slice();if(a[0]===6){a[0]=5;a.h=1}a.v=1;t.q.push(a)});t.clips=(t.clips||[]).concat(o.clips||[])};

/* ---------- week 8 ---------- */
V("tele",{terms:[
["Total internal reflection","light meets the glass wall at such a flat angle that all of it bounces back","keeps light inside a fiber"],
["Cladding","the outer glass layer around the core of an optical fiber","core + outer layer"]],
q:[
[3,"Why does the light stay inside an optical fiber?",["*It is completely reflected at the border between core and cladding","The cladding is painted black","The light is turned into electricity at the wall","The fiber is always perfectly straight"],"Core and cladding bend light differently. At a flat angle all light is reflected back: total internal reflection."],
[6,"A fiber is bent so sharply that light hits the wall at less than the critical angle. What happens?",["*Part of the light leaves the fiber","*The signal becomes weaker","All the light is still reflected","The bits are sent again by the glass"],"Below the critical angle (measured from the normal) some light is refracted and escapes, so the signal loses strength."],
[6,"Which statements about 5G are true?",["*Its higher frequencies carry more data","*It needs many small cells close to users","*Its delay can be far lower than in 4G","Its waves are ionizing, like X-rays"],"High frequencies carry more but reach less far, so many small cells are needed. All 5G frequencies are far below ionizing radiation."]],
clips:[["Fiber optic cables: How they work","0MwMkBET_5I","Light stays in the core through total internal reflection. Sound becomes numbers, numbers become light pulses."],["How 5G works and what it delivers","iQeaK0NGMnA","Higher frequencies, small cells, delay down to about 1 ms."],["The Trillion-Dollar Battle for Fiber-Optic Supremacy","7Koyi-MuEY8","Undersea cables carry the Internet, so countries fight over who builds and controls them."]]});
V("wire",{terms:[["Ad hoc network|Ad hoc","wireless devices connect straight to each other, with no router or access point","two laptops share a file"]],
q:[[3,"Two laptops share files over Wi-Fi without any router or access point. Which kind of network is this?",["Infrastructure network","*Ad hoc network","Star network with a switch","Satellite network"],"Ad hoc: every device talks directly to the others and looks after its own security."]]});
V("devs",{terms:[
["Collision","two devices send on the same shared medium at the same moment and both messages are spoiled","two people talk at once"],
["Exponential backoff|Backoff","after each failed try a device waits about twice as long, plus a random extra time","1 s, 2 s, 4 s, 8 s"],
["Network Interface Card|NIC","the part that connects a computer to a cable or Wi-Fi and has the MAC address burned in","made by Intel, TP-Link and others"],
["ARP|Address Resolution Protocol","a broadcast in the LAN that asks: who has this IP, and what is your MAC?","A looks for B"],
["Hop count","how many routers a message has passed on its way","a very high number is a sign of a loop"]],
q:[
[2,"What do the first 3 bytes of a MAC address show?",["*The manufacturer of the network card","The country of the user","The network of the ISP","The port number"],"First half: manufacturer. Second half: a unique number for the card."],
[4,"A MAC address has 6 bytes. How many bits is that? ___","=48","6 × 8 = 48. An IPv4 address has only 32."],
[4,"After a collision a device waits 1 second (plus a random part). The wait doubles after every new collision. How many seconds is the basic wait after four more collisions? ___","=16","1 → 2 → 4 → 8 → 16. This is exponential backoff."],
[6,"Why is a random extra time added to the wait after a collision?",["*Otherwise both devices would try again at the same moment","It makes each packet smaller","*Otherwise the same two devices would collide again and again","It gives the router time to find a new path"],"With equal waiting times they would always restart together."],
[6,"Computer A wants to reach a server on another network. Whose MAC address does A ask for with ARP?",["The MAC address of the server","*The MAC address of the default gateway","The MAC address of the DNS root","None, MAC is only used by hubs"],"A MAC address works only inside the local network. The frame goes to the router, and each router then finds the MAC of the next one."]],
clips:[["Computer Networks: Crash Course #28","3QhU9jd03a0","Shared cable, collisions, exponential backoff, then switches, hops and packet switching."],["Hub, Switch, & Router Explained","1z0ULvg_pW8","A hub copies to everybody, a switch learns MAC addresses, a router connects networks by IP."],["What is Ethernet?","HLziLmaYsO0","IEEE 802.3. It defines the physical layer and the MAC part of the data link layer."]]});
V("topo",{terms:[["Terminator","the part that closes each end of a bus cable so that signals do not bounce back","old coaxial networks"]],
q:[[6,"In an old coaxial bus network somebody removes a terminator at the end of the cable. What happens?",["*Signals bounce back from the open end","*The whole network can stop working","Only the last computer goes offline","The data takes another path"],"This is signal reflection. A bus has a single cable, so there is no second path."]],
clips:[["Network Topologies","zbqrNg4C98U","Star, ring, bus, mesh, then the wireless ones: infrastructure, ad hoc and wireless mesh."]]});
V("osi",{q:[[6,"The network layer is called the “narrow waist” of the Internet. Why?",["*Above and below it there are many technologies, but in the middle almost only IP","It is the slowest layer","*Changing it is hard, because everything depends on it","It carries only small packets"],"Many apps on top, many cables and radios below, but only IPv4 and IPv6 in between. That is why IPv6 takes so long to spread."]],
clips:[["Network Layers Model - Computerphile","eelvWAURfdI","Each layer uses only the one below. The narrow waist in the middle is IP."]]});

/* ---------- week 9 ---------- */
V("ip",{terms:[
["Checksum","a number computed from the data, so that the receiver can notice damage","sum of all bytes"],
["Acknowledgement|Acknowledgment|ACK","a short message back that says: your packet arrived","TCP waits for it"],
["Three-way handshake|3-way handshake","SYN, then SYN-ACK, then ACK, before any data is sent","how TCP opens a connection"],
["Header","the information in front of the content, such as addresses and port numbers","the envelope"],
["Payload","the content that a packet carries","the letter inside the envelope"]],
q:[
[3,"What is the correct order of the TCP handshake?",["ACK → SYN → SYN-ACK","*SYN → SYN-ACK → ACK","SYN → ACK → SYN-ACK","SYN-ACK → SYN → ACK"],"Can we talk? Yes, can we? Yes. Only then data is sent."],
[4,"A packet carries the values 20, 35 and 45. The sender uses their simple sum as the checksum. What is it? ___","=100","20 + 35 + 45 = 100. If the receiver gets another sum, something was damaged."],
[6,"A UDP packet arrives and its checksum does not match. What is true?",["*The receiver knows that something was damaged","UDP asks the sender for a new copy","*Usually the packet is thrown away","The checksum is used to repair the data"],"A checksum only detects damage. Asking again is the job of TCP, UDP has no way to do it."],
[6,"With TCP, a packet arrived but its acknowledgement got lost. What happens next?",["*The sender sends the packet again","*The receiver sees the same sequence number and drops the copy","The file now contains this part twice","The connection continues with UDP"],"No ACK in time means: send again. Sequence numbers keep the order right and unmask copies."],
[5,"What are TCP sequence numbers good for?",["*Putting packets into the right order","*Finding copies of the same packet","Hiding the data from strangers","Choosing the shortest path"],"Encryption is the job of TLS, and paths are chosen by routers."]],
clips:[["The Internet: Crash Course #29","AEaKrq3SpW8","IP brings a packet to the computer, UDP and TCP bring it to the right program by port number."],["TCP vs UDP Comparison","uwoD5YsGACg","TCP: handshake, order, guarantee. UDP: no connection, no guarantee, faster."],["What is the Internet?","Dxcc6ycZ73M","A network of networks that nobody owns alone."]]});
V("dns",{terms:[
["Resolver|DNS resolver","the server, usually at your provider, that does the search for you and remembers the result","asks root, then TLD, then the last one"],
["Authoritative name server|Authoritative server","the last stop of a lookup: it really knows the IP of the site","for yahoo.com"]],
q:[
[4,"Nothing is in any cache. In which order does the resolver ask?",["*Root → TLD → authoritative","TLD → root → authoritative","Authoritative → TLD → root","Root → authoritative → TLD"],"From general to exact, like reading the name from right to left."],
[6,"What does the root server answer when it is asked for yahoo.com?",["The IP address of yahoo.com","*Where the .com servers are","The IP address of your provider","The certificate of yahoo.com"],"It does not know the address, but it knows who to ask next."],
[6,"A classmate opened the site a minute ago, and your resolver still has it in its cache. Which servers does the resolver have to ask now?",["*None of the others","Only the root server","Root and TLD","Only the authoritative server"],"That is the use of a cache: the whole search is skipped."]],
clips:[["How a DNS Server works","mpQZVYPuDGU","Cache, resolver, root, TLD, authoritative server. The result is remembered on the way back."]]});
V("addr",{terms:[
["Lease|DHCP lease","the limited time for which a device may use its IP address","one day"],
["Reservation|DHCP reservation","a DHCP rule: this MAC address always gets the same IP","for a printer or a server"],
["Default gateway|Gateway","the router address where a device sends everything that leaves its own network","192.168.1.1"]],
q:[
[3,"Which settings can a DHCP server give to a computer?",["*IP address and subnet mask","*Default gateway","*DNS server","MAC address"],"The MAC address is burned into the network card by its manufacturer."],
[4,"Why does DHCP lease addresses and not give them away forever?",["*So that addresses of devices that left can be used again","Because leased addresses are faster","So that every device gets a public address","Because a MAC address changes every day"],"Without leases the range would soon be used up by phones that are long gone."],
[6,"A printer must always have the same IP address, but you want to manage everything in the DHCP server. What do you do?",["Give the printer a longer cable","*Create a reservation for the printer's MAC address","Make the range of addresses bigger","Set the lease to one minute"],"The server recognizes the MAC address and always hands out the same IP."],
[6,"What does a VPN do for you in a café with public Wi-Fi?",["*It encrypts your traffic on the way to the VPN server","*It hides your real IP address from websites","It removes viruses from your laptop","It makes a phishing page safe"],"A tunnel protects the way, not the places you visit or the files you open."]],
clips:[["Public vs Private IP Address","po8ZFG0Xc4Q","Private ranges start with 10, 172 (16 to 31) and 192.168. NAT translates them to one public address."],["MAC Address Explained","TIiQiw7fpsU","MAC identifies a device, IP locates it. ARP finds the MAC for a known IP."],["VPN Explained","R-JUOpCgTZc","Tunnel, encryption, hidden IP, and a cheaper way to connect two offices than a leased line."],["DHCP Explained","e6-TaH5bkjo","Scope, lease and reservation. Also hands out mask, gateway and DNS server."]]});

/* ---------- week 10 ---------- */
V("web",{terms:[
["Cookie|Cookies","a small piece of data that a server stores in your browser and gets back with every request","keeps you logged in"],
["Stateless","every request is independent, the server remembers nothing about the last one","HTTP itself"],
["Web crawler|Crawler|Spider","software that follows links and collects pages for a search engine","Googlebot"],
["Digital certificate|SSL certificate|TLS certificate|Certificate","a file that proves which organization a website belongs to","checked before the padlock appears"],
["Net neutrality|Network neutrality","the principle that all packets are treated equally, whoever sends them","no fast lane for one company"]],
q:[
[3,"HTTP is stateless. How can a website still remember that you are logged in?",["*With a cookie that the browser sends back each time","With a longer URL for the CSS file","The TCP handshake contains your name","The DNS server stores your session"],"The server sets the cookie, and the browser sends it with every next request."],
[4,"What do the ranges of status codes mean? Choose the right pairs.",["*2xx: success","*3xx: redirection","4xx: server error","*5xx: server error"],"4xx is an error of the client: wrong address, no permission."],
[4,"Port numbers are 16-bit numbers and start at 0. What is the highest port number? ___","=65535","2^{16} − 1 = 65535. Ports 0 to 1023 are the well-known ones."],
[5,"Your browser opens a page over HTTPS. Which ports are used?",["*443 on the server","443 on your computer","*A temporary high number on your computer","80 on both sides"],"Servers wait on well-known ports. Your computer takes a free dynamic port, from 49152 up in the standard."],
[6,"What is new in HTTP/3 compared with HTTP/2?",["*It runs over QUIC, which is built on UDP","It sends pages without encryption","*One lost packet no longer blocks all other streams","*The connection survives a change from Wi-Fi to mobile data"],"Multiplexing already came with HTTP/2, but over TCP a lost packet still stopped everything."],
[6,"A provider sells streaming. It slows down the videos of a competitor but not its own. What does this break?",["Partition tolerance","*Net neutrality","The HTTP protocol","Data independence"],"Technically it works, but packets are no longer treated equally."],
[6,"You open a page again and get the status 304. What does it mean?",["The page was deleted","The server has crashed","*The page has not changed, so the browser can use its saved copy","You must log in first"],"304 Not Modified saves the transfer. Deleted would be 404 or 410, a crash 5xx."]],
clips:[["The World Wide Web: Crash Course #30","guvsH5OFizE","Pages and hyperlinks, HTTP, HTML, the first browser, crawler + index + search, net neutrality."],["SSL, TLS, HTTP, HTTPS Explained","hExRDVZHhig","The browser asks for a certificate, checks it, and then both sides talk encrypted."],["HTTP Crash Course & Exploration","iYM2zFP3Zn0","Stateless requests, methods, headers and body, status code ranges, cookies."],["HTTP 1 vs HTTP 2 vs HTTP 3","UMwQjFzTQXw","1.1 keeps the connection, 2 mixes many requests in one, 3 changes TCP for QUIC over UDP."],["Network Ports Explained","g2fT-g9PX9o","0–1023 well-known, 1024–49151 registered, 49152–65535 dynamic for clients."],["What is the world wide web?","J8hzJxb0rpc","The Internet is the cables and rules, the web is the pages that use it."],["How trees secretly talk to each other","DUqEB_tGHtw","The “Wood Wide Web”: fungi connect trees, and they share sugar and warnings. A network without computers."]]});
V("markup",{terms:[["HTML attribute|Attribute","extra information inside an opening tag, written as name and value","href, src, alt"]],
q:[[3,"In `<img src=\"cat.jpg\" alt=\"A cat\">`, what is `alt` for?",["*Text that is shown or read aloud when the picture cannot be seen","The address of the picture","The alternative color of the frame","*A help for blind users with a screen reader"],"`src` is the address. `alt` describes the picture in words."],
[6,"Which statements about HTML are true?",["*`<img>` needs no closing tag","`<head>` holds the text that the visitor reads","*Tags like `<article>` and `<nav>` tell what a part means","CSS decides what the content means"],"The visible content is in `<body>`. CSS decides only how it looks."]],
clips:[["HTML Tutorial for Beginners","qz0aGYrrlhU","Head and body, text, links, pictures, lists, tables and semantic tags. Long: use it only for gaps."],["How to Setup VS Code for Web Development","xkMfMJn5Smg","Tools only: editor, extensions, live preview."]]});
V("cloud",{q:[[6,"A startup moves from IaaS to PaaS. What does it no longer manage?",["Its application code","*The operating system","*The runtime and middleware","Its data"],"With PaaS only the applications and the data stay with you."]],
clips:[["Cloud Computing Explained","_a6us8kaq0g","Rent instead of buy, scale up and down, and who manages what in IaaS, PaaS and SaaS."]]});

/* ---------- weeks 11-12 ---------- */
V("db",{q:[
[4,"Which statements about a B-tree are true?",["*All leaves are on the same level","Each node holds exactly one key","*Keys in a node are sorted","*It stays balanced when data is added"],"One key per node would be a normal binary search tree. Many keys per node keep the tree low."],
[6,"A node of a B-tree has too many keys after an insert. What happens?",["The new key is refused","*The node is split into two","*The middle key moves up to the parent","The whole tree is sorted again"],"If the parent is now too full, it is split as well. A new root can appear, and that is how the tree grows."]],
clips:[["Binary Search in 100 Seconds","MFhxShGxHWc","Sorted data, look in the middle, throw away one half."],["Understanding B-Trees","K1a2Bk8NrYQ","Many keys per node, all leaves on one level, split and push the middle key up."],["7 Database Paradigms","W2Z7fbCLSTw",""]]});
V("big",{terms:[
["Lossy compression|Lossy","a file is made smaller by removing details for good","JPEG, MP3"],
["Lossless compression|Lossless","a file is made smaller and can be restored exactly","PNG, FLAC, ZIP"],
["Vector image|Vector graphics|Vector","a picture described by lines and curves, sharp at every size","SVG"],
["Raster image|Raster graphics|Raster|Bitmap","a picture made of pixels, it gets blurry when you zoom in","JPEG, PNG"]],
q:[
[4,"A logo must stay sharp on a business card and on a huge poster. Which format fits?",["JPEG","*SVG","GIF","MP3"],"SVG is a vector format: curves are calculated again for each size."],
[6,"Which files can be restored exactly as they were before compression?",["*A ZIP archive with documents","*A FLAC music file","A JPEG photo","An MP3 song"],"ZIP and FLAC are lossless. JPEG and MP3 throw details away for good."]],
clips:[["Every File Format Explained in 16 Minutes","pNWL59tB7Z0","Lossy or lossless, raster or vector, and why one file type fits a job better than another."]]});
V("models",{terms:[
["Horizontal scaling|Scaling out","adding more servers and splitting the work between them","NoSQL does it easily"],
["Vertical scaling|Scaling up","giving one server more power","more RAM, a better CPU"],
["Sharding","splitting one collection of data into parts that live on different servers","users A–M here, N–Z there"]],
q:[
[3,"MongoDB stores data as ___ that look like JSON.","=documents|document","Documents are grouped into collections, as rows are grouped into tables."],
[4,"Your database server is full. You buy a stronger CPU and more RAM for it. What is this called?",["*Vertical scaling","Horizontal scaling","Sharding","Replication"],"One machine gets stronger. The limit: some day there is no bigger machine."],
[6,"In a document database the product name is copied into every order. What follows?",["*Reading an order is fast, no join is needed","*If the name changes, many documents must be updated","The database refuses the copy","*There is redundancy"],"That is the trade: fast reads against extra work when data changes."],
[6,"Which project fits a relational SQL database better than a document database?",["*A bank with fixed fields and many relations","Sensor messages whose fields change every week","*Orders that must always match real customers","Huge simple data split over many servers"],"Clear structure, relations and strict rules speak for SQL. Changing fields and easy splitting speak for NoSQL."]],
clips:[["SQL vs NoSQL or MySQL vs MongoDB","ZS_kXvOeQ5Y","Fixed schema and relations against flexible documents, and why NoSQL scales out more easily."],["MongoDB in 100 Seconds","-bt_y4Loofg","Documents in collections, optional schema, no joins, easy sharding."],["PostgreSQL in 100 Seconds","n2Fluyr3lbc","Object-relational: SQL plus your own data types, JSON and extensions."]]});
V("sql",{terms:[["CRUD","create, read, update and delete: the four basic things you do with data","INSERT, SELECT, UPDATE, DELETE"]],
q:[
[3,"Which SQL word belongs to the R in CRUD?",["*SELECT","INSERT","UPDATE","DELETE"],"R is read, and reading is done with SELECT."],
[4,"You want a list of students from youngest to oldest. Which part of SQL do you add at the end?",["`WHERE age`","*`ORDER BY age`","`JOIN age`","`SET age`"],"ORDER BY sorts, from small to large by default. DESC turns it around."]],
clips:[["you need to learn SQL RIGHT NOW!!","xiUTqnI6xk8","CREATE, INSERT, SELECT, UPDATE, DELETE, ORDER BY, and keys between tables."],["SQL Explained in 100 Seconds","zsjvFFKOm3c","Tables, primary and foreign keys, joins, and statements built from clauses."]]});
V("nosql",{terms:[
["Dirty read","seeing data of another transaction that is not committed yet","the balance may still be rolled back"],
["Phantom read","the same query is run twice and new rows have appeared in between","someone added a payment"],
["Serializable","the strictest isolation level: as if transactions ran one after another","safest, but slowest"],
["Write-ahead logging|Write ahead logging|WAL","changes are written to a log on disk before the commit is confirmed","survives a power cut"]],
q:[
[4,"T1 changes a balance from 100 to 80 but has not committed. T2 reads 80. Then T1 rolls back. What happened to T2?",["*A dirty read","A phantom read","A deadlock","A partition"],"T2 used a number that never officially existed."],
[6,"Which statements about isolation levels are true?",["*Serializable is the strictest","Lower levels are always more correct","*Lower levels are faster but allow strange reads","*“Read committed” prevents dirty reads"],"You trade some correctness for speed. Read committed can still have non-repeatable and phantom reads."],
[6,"In one transaction you count payments twice. The first time 5, the second time 6, because somebody added a row. What is this called? A ___ read.","=phantom|phantom read","!dirty|repeatable|non-repeatable","A changed row would be a non-repeatable read. A new or missing row is a phantom."],
[5,"What makes a committed change survive a power cut?",["*It was written to a log on disk before the commit was confirmed","It is kept in RAM until morning","Isolation between the users","The CAP theorem"],"This is durability, done with write-ahead logging. Copies on other nodes help as well."]],
clips:[["ACID Properties With Examples","GAe5oB742dw","All or nothing, valid data, no mixing of transactions, and the log. Also dirty, non-repeatable and phantom reads."],["CAP Theorem Simplified","BHqjEjzAicA","Two cash machines lose their connection: refuse money (consistent) or pay and risk a wrong balance (available). In reality there are degrees between them."]]});

/* ---------- week 13 ---------- */
V("ai",{terms:[
["Test set|Testing set|Test data","the part of the data that is kept back to check the finished model","never used for learning"],
["Feature engineering","turning raw data into inputs that show the problem better","date of birth → age"],
["Reward","the number that tells an agent how good its action was","+1 for a win"],
["Agent","the one that explores an environment and chooses actions","a robot, a game player"],
["Convolutional neural network|CNN","a network type that is especially strong with images","finds edges, then shapes"],
["Recurrent neural network|RNN","a network type made for sequences","speech, text, time series"]],
q:[
[3,"Why is a part of the data not used for training?",["*To check the model on data it has never seen","To save electricity","Because the labels are wrong","To make the model bigger"],"Good results on known data prove little. The test set shows if the model really learned."],
[4,"“Garbage in, garbage out.” What does it mean for machine learning?",["*Bad data leads to a bad model","The model removes bad data by itself","*Better data can help more than a cleverer algorithm","Old data must be deleted after training"],"The model can only learn what is in the data."],
[6,"You try two food places and visit the better one more and more often. Match the words of reinforcement learning.",["*You are the agent","*The two places are the environment","The taste of the food is the policy","*Your probabilities of going to each place are the policy"],"How good the food was is the reward. It is used to update the policy."],
[6,"What happens in reinforcement learning if the learning rate is 0?",["It learns at full speed","*Nothing changes, whatever the reward is","The reward becomes negative","The agent forgets everything"],"The learning rate says how big each change of the probabilities is. Zero means no change."]],
clips:[["Machine Learning in 100 Seconds","PeMlggyqz0Y","Data, features, training and test set, algorithm, error function."],["AI vs ML vs DL vs Data Science","vNc2z2u_nh0","DL is inside ML, ML is inside AI. Plus network types: ANN, CNN, RNN."],["Reinforcement Learning: Essential Concepts","Z-T0iJEXiwM","Agent, environment, policy, reward and learning rate, explained with fries."],["POV: What You Would See During an AI Takeover","D8RtMHuFsUw","An invented story: an AI with a goal copies itself, hides and collects money and people. It shows why goals must match what we want."]]});
V("reg",{terms:[
["Residual","the difference between a real point and the prediction of the line","real 10, predicted 8: 2"],
["Overfitting|Overfit","the model fits the training data very well but fails on new data","learning answers by heart"],
["Variance","how much the results of a model change from one data set to another","high for very flexible models"]],
q:[
[4,"The residuals of a line are 1, −2 and 3. What is the sum of the squared errors? ___","=14","1 + 4 + 9 = 14. Squares remove the minus and punish big mistakes more."],
[5,"A model has almost no error on the training set and a large error on the test set. What is this called?",["*Overfitting","Clustering","Low variance","Feature engineering"],"It learned the examples by heart, also the noise in them."],
[6,"A straight line is used for data that really follows a curve. What is true for the straight line, compared with a very squiggly one?",["*It has higher bias: it cannot follow the curve","It has higher variance","*Its errors are similar on different data sets","It fits the training points perfectly"],"In this sense bias means: too simple for the truth. The squiggly line has low bias but high variance."],
[6,"“Bias” has two meanings in this week. Which statements are true?",["*In y = wx + b, bias is the number b","Both always mean unfair treatment of people","*In bias and variance, it is the error of a model that is too simple","*Regularization, boosting and bagging help to find the balance with variance"],"And in ethics there is a third meaning: unfair results for a group of people."]],
clips:[["Linear Regression in 3 Minutes","3dhcmeOTZ_Q","Slope, intercept (also called bias), residuals, and the smallest sum of squares."],["Bias and Variance","EuBBz3bI-aA","Too simple: high bias. Too flexible: high variance and overfitting. The sweet spot is between."]]});
V("nn",{terms:[
["ReLU|Rectified Linear Unit","an activation that gives 0 for negative input and the input itself otherwise","−3 → 0, 5 → 5"],
["Hidden layer|Hidden layers","neurons between the input and the output","two of them in the digit example"],
["Backpropagation|Backprop","the algorithm that changes all weights a little, so that the right answer becomes more likely","runs from the error back to the start"],
["Context window","everything the model can see right now: its working memory of tokens","a new chat empties it"],
["Hallucination|Hallucinations","an answer of a language model that sounds sure but is made up","a book that does not exist"]],
q:[
[4,"ReLU gets the input −7. What is its output? ___","=0|zero","Negative becomes 0, positive stays as it is."],
[6,"One layer has 4 inputs and 3 neurons. Each neuron has its own bias. How many parameters are there? ___","=15","4 × 3 = 12 weights, plus 3 biases = 15."],
[6,"The digit network of the video: 28 × 28 pixels in, one output neuron for each digit. Which numbers are right?",["*784 input neurons","28 input neurons","*10 output neurons","1 output neuron"],"28 × 28 = 784. With two hidden layers of 16 neurons it has about 13,000 weights and biases."],
[6,"What happens in which training step of a chatbot?",["*Pre-training: predicting the next word in huge amounts of text","*Human feedback: people correct bad answers, and the model changes","Pre-training: people write every weight by hand","Human feedback: the model gets a longer screen"],"First it learns language, then it learns to be a helpful assistant (RLHF)."],
[6,"Which statements about language models are true?",["*They can state wrong facts in a confident tone","*Without a search tool they do not know events after their training","They store an exact copy of the Internet","*The same question can give different answers"],"What they know is more like a blurry, compressed memory. Words are chosen with some randomness."],
[6,"The matrix product `AB` is used on a vector. Which transformation happens first?",["A","*B","Both at the same time","It never matters, AB = BA"],"Read from right to left, as in f(g(x)). In general AB is not BA."]],
clips:[["But what is a neural network?","aircAruvnKk","784 inputs, two hidden layers, 10 outputs. A neuron: weighted sum, bias, sigmoid."],["Matrix multiplication as composition","XkY2DOUCWMU","A product of matrices means: first the right one, then the left one."],["Large Language Models explained briefly","LPZh9BOjkQs","Predict the next word, pre-training, human feedback, transformers and attention."],["How I use LLMs","EWvNQjAaOHw","2 hours. Tokens, context window, knowledge cutoff, tools, and always check facts."]]});
V("algo",{terms:[
["Alpha-beta pruning|Pruning","skipping branches of the game tree that cannot change the result","minimax gets faster"],
["Evaluation function","an estimate of how good a position is, used before the game has ended","adding up chess pieces"]],
q:[
[4,"What does alpha-beta pruning change in minimax?",["*Fewer positions have to be checked","The chosen value becomes less exact","*The result stays the same","The opponent plays worse"],"Only branches that cannot matter are skipped."],
[6,"A chess program looks only 5 moves ahead and then uses an evaluation function. What follows?",["*Its choice may no longer be the best one","It is still guaranteed to be optimal","*It becomes fast enough to be useful","*Its quality depends on how good the estimate is"],"The full tree of chess is far too large, so exactness is traded for time."]],
clips:[["Minimax: How Computers Play Games","SLgZhpDsrfc","MAX and MIN take turns. Pruning, depth limit and evaluation function make it practical."],["N-Queens - Backtracking","Ph95IHmRp5M","One queen per row. Remember used columns and diagonals (row − column and row + column). No place left: go one step back."]]});

/* ---------- week 14 ---------- */
V("sdlc",{terms:[
["Deployment","the step in which the finished product is released to its users","going live"],
["Maintenance","the work after release: fixing errors, updates and support","the longest phase"],
["Gantt chart|Gantt","a plan drawn as bars on a time line","task A from May to June"]],
q:[
[2,"A plan shows tasks as horizontal bars on a time line. It is called a ___ chart.","=Gantt|Gantt chart","Named after Henry Gantt. Most roadmaps still look like this."],
[6,"The program is released and users send error reports. Which work is this?",["Planning","Design","*Maintenance","Feasibility analysis"],"After deployment the product still needs fixes, updates and support."]],
clips:[["Software Development Life Cycle: Explained","SaCYkPD4_K0","Planning, design, development, testing, deployment, maintenance. Then waterfall, agile and DevOps."],["Estimate Software Development Costs","Byz0Aj2t3bk","Early guesses can be wrong by several times. Compare with old projects, take three guesses, or add up small tasks. Story points and velocity."]]});
V("roles",{terms:[
["User persona|Persona","a detailed description of one invented but typical user","Leyla, 19, always on her phone"],
["User story","a wish in one sentence: as a …, I want …, so that …","as a parent, I want to control what my kids watch"]],
q:[
[3,"“As a student, I want a reminder, so that I never miss a deadline.” What is this?",["A use case diagram","*A user story","A system proposal","A test report"],"Who, what and why in one sentence, from the view of the user."],
[6,"Which documents are about the process and not about the product?",["*A release roadmap","A user manual","*Coding standards of the team","*Metrics about how fast the team works"],"Process documents help the team to work. A manual explains the product to its users."]],
clips:[["Software Planning and Technical Documentation","2qlcY9LkFik","Personas, user stories, roadmaps, metrics, and just enough documents."]]});
V("meth",{terms:[["Agile Manifesto","a short text with 4 values and 12 principles for better software work","people over processes"]],
q:[
[4,"What does the Agile Manifesto value more?",["*Working software than comprehensive documentation","Following a plan than responding to change","*Customer collaboration than contract negotiation","*Individuals and interactions than processes and tools"],"Plans and documents still have value, only less."],
[6,"A team holds a stand-up every day, but nobody knows why, and customers never see anything. What is true?",["*They copy practices without the values","They are agile, because stand-ups make a team agile","*This is like a cargo cult","The Manifesto demands exactly this"],"Agile is a set of values and principles, not a list of meetings."],
[6,"Most startups earn almost nothing and a few earn billions. What follows for the average?",["*It says little about a typical startup","It describes most startups well","*A few extreme cases can decide it","The values follow a normal distribution"],"This is a power law. With body height the average is useful, here it is not."]],
clips:[["What is Agile?","Z9QbYZh1YXY","Agile is values and principles that help to decide. Practices are only the result."],["The idea that started DoorDash","IHFAiTepPfc","They talked to shop owners first and found the real problem: nobody could deliver."],["Robots Serve Food to Diners at Iraq Restaurant","mgj_HIsppHs","Students in Mosul built a restaurant with robots: an idea made real by a small team."],["You've (Likely) Been Playing The Game Of Life Wrong","HBluLfX2F_k","Normal distribution against power law: a few huge results decide everything."]]});
V("test",{terms:[
["Include|Include relationship","in a use case diagram: this extra step happens every time","log in → verify password"],
["Extend|Extend relationship","in a use case diagram: this extra step happens only sometimes","log in → show error"],
["Multiplicity","numbers on a class diagram that say how many objects can take part","1, 0..1, 1..*"],
["Composition","a whole and its parts, and the parts cannot exist without the whole","visitor center and its lobby"],
["Aggregation","a whole and its parts, but the parts can also exist alone","tortoise and its group"]],
q:[
[4,"“Pay” always checks if there is enough money. How is “check balance” connected to “pay” in a use case diagram?",["*include","extend","generalization","composition"],"Every time means include. Only sometimes means extend."],
[6,"In which direction does the dashed arrow of an extend relationship point?",["From the base use case to the extra one","*From the extra use case to the base one","It has no direction","From the system to the actor"],"Include points to the included step. Extend points back to the base use case."],
[4,"In a class diagram, what does the minus in front of `- salary` mean?",["*Only the class itself can use it","Everybody can use it","The value is negative","Subclasses can use it, others cannot"],"− private, + public, # protected (the class and its subclasses)."],
[6,"A house is destroyed, and its rooms disappear with it. A team is closed, but its players still exist. Which relationships are these?",["*House and rooms: composition","House and rooms: aggregation","*Team and players: aggregation","Team and players: inheritance"],"Filled diamond: composition. Open diamond: aggregation."],
[6,"What does `1..*` at the end of a line in a class diagram mean?",["Exactly one","None or one","*At least one, with no upper limit","Between one and ten"],"0..1 is optional, 0..* is any number, 1..* needs at least one."],
[6,"In a banking app the customer starts a transfer, and the bank only reacts. Which statements are true?",["*The customer is the primary actor","*The bank is a secondary actor","Actors are drawn inside the system rectangle","*An actor can also be an organization or another system"],"Actors are always outside the rectangle: primary on the left, secondary on the right."]],
clips:[["UML use case diagrams","4emxjxonNRI","System, actors, use cases, and four links: association, include, extend, generalization."],["UML class diagrams","6XrL5jXmTwM","Attributes, methods, visibility, inheritance, aggregation, composition, multiplicity."]]});

/* ---------- week 15 ---------- */
V("eth",{terms:[
["Stakeholder analysis","weighing what a decision means for everyone it touches","investors, employees, customers"],
["Newspaper test","would you be fine if your decision were on the front page tomorrow?","a quick check of ethics"]],
q:[
[4,"In 1982 somebody poisoned Tylenol bottles in shops. The company was not guilty. What did Johnson & Johnson do?",["Nothing, because the law did not demand it","*It took the product back everywhere and put safety first","It changed the name of the product","It sold the bottles at half price"],"It was very expensive, but it brought back the trust of customers, and sales recovered within a year."],
[6,"You may push a lever and kill one person to save five. Later, a doctor could kill one healthy patient to save five others. Which statements fit?",["*Many people accept the first and refuse the second","Consequentialism forbids both","*A pure count of lives gives the same answer in both cases","*Deontology can explain why the second is wrong"],"The numbers are the same, so the difference must come from a rule: do not use a person only as a means."],
[6,"What did Asimov mostly show with his Three Laws of Robotics?",["That three rules solve every problem","*That simple rules fail in surprising ways","That robots always hate people","*That human mistakes often stand behind the failures"],"In his stories the laws are a starting point for everything that can go wrong."],
[6,"Theranos claimed one machine could do hundreds of blood tests. Employees knew that it did not work. Which problems were there?",["*Fear and secrecy stopped people from speaking","*Patients could get wrong results","The machine was too accurate","*Famous names were trusted instead of evidence"],"Compare the ACM Code: be honest, avoid harm, and speak up about risks."]],
clips:[["Consequentialism vs. Deontology","NT3VU4B5Dsc","The lever case speaks for results, the doctor case speaks for rules."],["The burger murders (ethical dilemma)","W8O131s31Rg","Stakeholder analysis and four tests: utilitarian, family, newspaper, mentor."],["Laws of Robotics (Asimov)","3teiT--QGzo","The laws are not the answer. They show how rules break."],["Theranos: Silicon Valley's Greatest Disaster","3CccfnRpPtM","A product that never worked, hidden by fear, secrecy and famous supporters."],["AI Decides on Absurd Trolley Problems","1boxiCcpZ-w","Small changes in the story change the answer, also for an AI."],["The Ascent of Money 3: Blowing Bubbles","_ig5AqP0SFE",""]]});
V("logic",{clips:[["David Hume and the Problem of Induction","9_Gor1E8IxI","The film has almost no words, so this is from the notes: we trust that the future is like the past, but the only reason is the past itself. That is a circle."]]});
V("sec",{terms:[
["Virus|Computer virus","harmful code that attaches itself to a file and spreads when the file is opened","needs a host file"],
["Rootkit","tools that hide deep in the system and give an attacker full control","very hard to remove"],
["Backdoor","a secret way into a system that goes around the login","often opened by a Trojan"],
["Keylogger|Key logger","malware that records every key you press","steals passwords"],
["Cryptojacking","using your computer secretly to earn digital coins for somebody else","the fan is loud all day"],
["SQL injection","typing database commands into a form field to trick a website","' OR 1=1"],
["Zero-day exploit|Zero-day|Zero day","an attack on a hole that the developer does not know yet, so no patch exists","Stuxnet"],
["Supply chain attack","hiding harmful code in an update that many customers trust","one attack, thousands of victims"]],
q:[
[3,"What is the difference between a virus and a worm?",["*A virus needs a host file, a worm spreads by itself","A worm needs a host file, a virus spreads by itself","A worm works only on phones","There is no difference"],"A worm copies itself through the network without help."],
[4,"A form field accepts `' OR 1=1 --` as a user name and logs you in as admin. Which attack is this?",["Phishing","*SQL injection","Cryptojacking","Denial of service"],"The text becomes part of the SQL command, and 1=1 is always true. Prepared statements prevent it."],
[6,"Why is a rootkit so hard to remove?",["*It can sit in the kernel, below the antivirus","It is always a very large file","*It hides its own files and processes","It deletes itself every night"],"Whoever controls the core of the system can lie to all programs above it. Often a full reinstall is needed."],
[6,"Hackers put harmful code into the official update of a popular program. Which statements are true?",["*It is a supply chain attack","*Careful users who install updates are hit too","The victims clicked on a fake website","It is a brute-force attack"],"The attack uses the trust in the maker of the software. Everybody who installs the update gets the harmful code."],
[6,"Your old password leaked from a game site. The same day somebody opens your mail account with it. What was used, and what would have stopped it?",["*Credential stuffing","Clickjacking","*A different password for every site","*Multi-factor authentication"],"Leaked logins are tried automatically on many sites."],
[5,"No update can protect you yet, because the maker of the program does not know about the hole. This is a zero-___ exploit.","=day|zero-day|zero day","The developer has had zero days to fix it."]],
clips:[["Every Type of Computer Virus in 8 Minutes","VJFaO2-zsCU","Virus, worm, Trojan, rootkit, spyware, ransomware, botnet, cryptojacking and more."],["Every Internet Threat in 8 Minutes","6mQ1L6YX9pY","Attacks on people and on systems, from phishing to zero-day and supply chain."]]});
V("soc",{q:[
[4,"In the Cambridge Analytica case about 270,000 people took a quiz. Whose data was collected?",["Only the data of these people","*Also the data of their Facebook friends, up to 87 million people","Only names and birthdays","Only data that was already public"],"The friends never agreed. The data was then used for political advertising."],
[6,"Which principles did Cambridge Analytica break?",["*Informed consent","*Use of data only for the stated purpose","Partition tolerance","*Data minimization"],"People were told it was research. Friends were not asked at all, and far more was taken than needed."]],
clips:[["How Cambridge Analytica Exploited the Facebook Data of Millions","mrnXv-g4yKU","A paid quiz took the data of the users and of all their friends, to build personality profiles."]]});

/* ---------- weeks 1-7 ---------- */
V("alg",{q:[[5,"Tower of Hanoi with 4 disks: what is the smallest number of moves? ___","=15","2^{n} − 1 = 2^{4} − 1 = 15. Move 3 disks away (7), the big one (1), and 3 disks back (7)."]],
clips:[["What on Earth is Recursion?","Mv9NEXX1VHc","A function calls itself with a smaller problem until the base case, then the answers come back."],["Dijkstra's Algorithm","GazC3A4OQTE","Always continue from the nearest open point, and keep the shortest known distance."],["Binary, Hanoi and Sierpinski","2SUvWfNJSsM","Counting in binary solves the Tower of Hanoi in 2ⁿ − 1 moves."],["Intro to Algorithms: Crash Course #13","rL8X2mlNHPM","Selection sort against merge sort, Big O, and shortest paths."]]});
V("soft",{terms:[["Virtual memory","the operating system lets every program think its memory starts at 0 and is in one piece","programs stay simple"]],
q:[[6,"In the Boeing 737 MAX a program (MCAS) pushed the nose of the plane down. Which mistakes does the video name?",["*Pilots were hardly told that the program exists","The code was written in Python","*Training was very short, because the plane was sold as almost the same","The planes had no software at all"],"Software is part of a larger system: people must know what it does and how to stop it."]],
clips:[["Operating Systems: Crash Course #18","26QPDBe-NB8","Drivers, multitasking, virtual and protected memory, time-sharing, Unix."],["The real reason Boeing's new plane crashed twice","H2tuKiiznsY","A quick fix in software, and pilots who were not told about it."],["Ariane 5 rocket launch explosion","PK_yguLapgA","37 seconds after the launch the computer believed the course was wrong. A software fault destroyed the rocket."],["Why You Shouldn't Nest Your Code","CFRhGnuXG-4","Code more than three levels deep is hard to read. Move parts into functions and return early."]]});
V("hw",{terms:[["Pipelining|Instruction pipelining","the CPU starts the next instruction before the last one is finished","washing machine and dryer at the same time"]],
q:[[5,"A CPU fetches one instruction while it decodes another and executes a third. What is this called?",["*Pipelining","Overclocking","Caching","Virtual memory"],"Like laundry: the next load is washed while the first one dries."]],
clips:[["The Central Processing Unit: Crash Course #7","FZGugFqdr60","Fetch, decode, execute, with registers, control unit and clock."],["Advanced CPU Designs: Crash Course #9","rtAlC5J1U40","Cache, pipelining, prediction of branches, many cores."],["The Fetch-Execute Cycle","Z5JC9Ve1sfI","One simple step after another, billions of times per second."]]});
V("bin",{clips:[["Why We Use Two's Complement","lKTsv6iVxV4","Only one zero, and the same adder works for plus and minus."]]});
V("mem",{clips:[["Memory & Storage: Crash Course #19","TQCr9RV7twk","From punched paper to SSD: fast is expensive, so computers use a hierarchy."]]});
V("gates",{clips:[["Boolean Logic & Logic Gates: Crash Course #3","gI-qXk7XojA","NOT, AND, OR and XOR, built from transistors."]]});
