"use strict";
/* Why each wrong option is wrong. One line for each question: number (~ version), then one reason for each wrong option, in the order of the options in the data files */
WYA("tele",`0|The message starts at the sender, not in the channel.|The channel lies between the two. The message passes it before it arrives.|This runs the wrong way. And a protocol is a set of rules, not a station on the way.
1|Bandwidth is the upper limit. No good day makes throughput higher.|That is latency. Bandwidth says how much data fits per second.
2|Fiber is the most expensive of the three. Twisted pair is the cheapest.|Fiber carries light, not electricity.
3|It would work, but it costs too much, and its strengths are not needed here.|Twisted pair works up to about 100 m.|It is for places without cables. It is expensive and slow to answer.
4|100 MB are 800 megabits, not 100. One byte has 8 bits.|12.5 MB arrive in one second. That is not the time.|100 seconds would be enough for 1,250 MB.
5|Both numbers are in megabits per second, so the unit explains nothing.
9|It reaches only about 100 m and is sensitive to the noise of motors.|The shield protects coaxial cable from motors. Fiber works too, but costs more.|Coaxial cable can do 300 m without one.
10|Walls, other users and old devices can still slow it down.|Latency is waiting time. More bandwidth does not make the way shorter.|Attenuation depends on the cable and its length, not on your plan.
11|Throughput is what really arrives. It cannot be more than the maximum.
13|A black wall would swallow the light. It must be reflected.|Inside the fiber there is only light, nothing electric.|It can bend softly. Only a sharp bend lets light out.
14|Total reflection works only above the critical angle.|Glass cannot store or repeat anything. Only the devices at the ends can.
15|Radio waves have far too little energy for that. X-rays have much more.
16|A signal does not speed up on the way. It only becomes weaker.|In glass it loses less, but it still loses some.
17|That is latency, the delay.|Talking does not change the maximum. Only the share of each user can drop.|A real download usually runs below this rate.
18|The waiting time also depends on the distance, and the way over a satellite is long.|Both have the same highest rate. Only the delay is different.
19|Twisting reduces noise, but copper still picks some up.|A shield reduces noise, but does not stop it completely.|A short copper cable can be disturbed too.
21|The receiver converts the signal back, so that the message can be used.|Every system needs shared rules, also with a cable.
22|The link works. There is only too much data at this moment.
23|Coaxial cable is copper, so it carries electricity. Light is in fiber.|Both are easy to install. Fiber is the difficult one.
25|Then bits would be lost. Here every bit has arrived.|Without bandwidth nothing could arrive.
27|Glass carries light, copper carries electricity.
29|That is circuit switching. Packets reserve nothing.|Each packet can take its own way.
25~1|They hear each other, so the channel works.|A repeater makes a weak signal strong. The voices are loud enough.|Enough sound arrives. Only the meaning is not understood.
25~2|The signal arrived correctly, so nothing had to be made stronger.
25~3|The cable is fine, and all data arrived.|Distance would weaken the signal, but all data arrived.|With zero bandwidth no data would arrive.
25~4|That is the job of the channel.|A protocol is only a set of rules. Power comes from a battery or a socket.
26~2|The program belongs to the receiver. The channel is what carries the signal.
26~3|The loudspeaker gives the sound out, so it stands on the receiver's side.|The cable only carries the signal. It is the channel.
27~1|Fiber carries light, not electricity.
27~2|Fiber sends light, not electric pulses.|Twisting reduces noise, but does not remove it.
27~3|Twisted pair reaches about 100 m, so 80 m is possible.|It is copper and carries electricity.|Most office networks use copper cables.
28~1|A satellite serves whole regions, not one door.|Microwave links connect towers over kilometers.|Wi-Fi reaches many meters, so the door would react from far away.
28~2|NFC is shorter than Bluetooth: centimeters against meters.|Wi-Fi reaches farther than Bluetooth, so 4 comes before 1.|This goes from the longest to the shortest.
28~3|It reaches only about 10 meters.|It works only over a few centimeters.|It only reads small tags nearby. It is no Internet link.
28~4|It is the other way around: centimeters against about 10 meters.|Both are wireless.
29~1|In circuit switching all data follows one path, so nothing could overtake.
29~3|Packets are only data. They repair nothing.|Then the download would stop.|That is circuit switching, and then the break would end the download.
29~4|Each packet can take its own path.|That is packet switching.
24~2|Without a shield it picks up noise easily.|It is copper. Its protection is the shield, and here the shield is bad.|It is simple copper wire and picks up noise.
6~2|It blocks unwanted traffic. It does not strengthen signals.|It finds IP addresses for names.|It is an input device.
16~1|It makes the signal weaker, not faster.|It happens in every cable, also in a perfect one.
16~2|More copper makes the signal even weaker.|The signal is weak because of the distance. The text does not matter.`);
WYA("modes",`0|Both can speak at the same time: full-duplex.|It goes only one way: simplex.|It only shows something, nothing comes back: simplex.
1|Both sides send at the same time: full-duplex.|Both can send, but in turns: half-duplex.
2|That is synchronous communication.
3|A PAN is only a few meters around one person.|A LAN is one building or campus. Here it is a whole city.|A WAN covers countries or continents.
4|Both people need the answer at once, so it is synchronous.
5|One lab is a LAN. A MAN covers a city.
8|Many receivers do not make a second direction. It is simplex.|It means that nobody has to be there at the same moment. The answer can still be fast.
9|The user would look at a loading page for 10 minutes.|Then every upload blocks until the end, and a peak makes it worse.
11|At the same moment means full-duplex.|There is only one direction: simplex.|A font has nothing to do with the direction.
12|Voice messages and videos can wait too.
13|Between countries it is a WAN.|One building is a LAN.
14|The queue keeps the emails, so the shop can go on.|The queue stands between them. Nobody has to wait for the other one.
16|The reason is the system: long tasks and peaks. The speed of people does not matter.
17|Nobody waits for the copy. It can run in the background.|It takes long, and nobody needs the result at once.
18|Each office keeps its LAN. The MAN connects them.|The size decides, not the owner. A PAN is only a few meters.|In one city cables are enough.
19|Simplex has only one direction. Here everybody can send.|The shared cable still allows only one sender at a time.
20|A broadcast goes only one way: simplex.|Two continents mean WAN.
21|It connects several LANs, so it is bigger.|A PAN is only around one person.|The buildings can send and receive.
20~1|An earbud is a few meters away: PAN.|The TV cannot send back: simplex.
20~2|Both can send, only in turns. In simplex one side never sends.|Both are there at the same time, so it is synchronous.
20~3|For half-duplex the TV sets would have to send too.|Nothing comes back, so it cannot go both ways at once.
20~4|Both people must be there at the same moment.|Live means everybody at the same time: synchronous.
21~2|A watch and a phone need less space than a floor.|One floor is smaller than a whole city.|This goes from the largest to the smallest.
21~3|Several countries mean WAN.|A whole city means MAN.
16~1|The queue removes this need. Each program works at its own speed.
16~2|The offices can read it later.|The email can arrive some minutes later.|The log is read later, if at all.
1~1|The listeners cannot answer: simplex.|Both can speak at once: full-duplex.|The letters go only one way: simplex.
1~2|Both friends write, so there are two directions.|Both speak and hear: full-duplex.
15~2|The strength changes nothing about the direction.|A short cable still has only one sender.|More listeners do not send anything back.`);
WYA("devs",`0|A hub copies everything to all and reads no addresses.|A switch works inside one network with MAC addresses.|A modem only converts signals.
1|That is a switch. A hub learns nothing.|A router and a modem do that.
2|It comes with the card and normally stays. The IP address changes.|Routers use IP addresses for the way.
3|Each packet can take its own path. That is the point.
4|The switch works only in your home network. Routers choose the way.
5|25 is for sending email (SMTP).|21 is for file transfer (FTP).
9|It belongs to the hardware and moves with the laptop.|HTTPS uses 443 everywhere.
10|A new frame is made for each section. Only the packet inside goes all the way.
11|It uses them all the time. They only do not help on the provider's line.|That is a hub. And it would not be the reason.
13|The address says nothing about the user.|The provider has nothing to do with the card.|Ports belong to programs, not to the card.
16|The size of the data does not change.|Collisions are about one shared cable, not about paths.
17|ARP works only inside the own network, and the server is outside.|The DNS root only helps to find names.|Every frame in the LAN needs a MAC address.
18|That is what a hub does.|That is the task of a router.
19|The maker writes it into the card once. The IP address is given again.
20|They can arrive mixed. The receiver sorts them.|That is circuit switching.|The data keeps its size. The headers even add a little.
21|One card is enough. The port numbers keep the programs apart.|The parts of both travel mixed, so nobody waits.
23|That switch works only in the network at home.|The same card works in every network.
24|Routers read the IP address in the packet.|A port is a number for a program, not a unit of data.
25|The other 499 arrived. TCP repeats only what is missing.
26|That is the router.|That is the switch.
28|A modem converts signals. It does not learn who is where.|It is the opposite: everybody gets all the data.
29|One computer does all the work: central processing.|The tasks are separate, so no work is shared.|It is only one computer.
30|The maker writes the MAC address. The router gives an IP address.|The IP address must fit the new network.
28~1|A hub reads no addresses. It copied everything to everybody.
28~3|It does that only when it does not know the place yet.|That is the task of a router.|It knows the place, so there is no reason for that.
28~4|It only copies signals inside one network.|It only makes a signal stronger.|It plays sound.
29~1|They all work on parts of the same problem.
29~4|Only the central computer works. The terminals just show the result.|In peer-to-peer all are equal. Here everything depends on one.
30~1|The MAC address comes from the maker, not from a router.|An IP address must fit its network, so it usually fails in another one.
30~2|The IP address is given by the network.|DNS only tells which IP address belongs to a name.|MAC addresses are only seen in the own network. Far away the IP address counts.
30~3|The café has its own network and gives its own addresses.|It gets a new one in each network.
31~2|This is an IPv4 address: four decimal numbers.|This is a domain name.|G is not a hexadecimal digit. Only 0–9 and A–F are.
31~4|IPv4 has four decimal numbers with dots.|Hexadecimal numbers use the letters A to F.
27~1|It has thousands of them, so that many programs can work.|Both are needed: the IP address finds the computer, the port finds the program.
27~2|The laptop has one MAC address for this connection.|Both browsers use the same IP address.|Both use the same connection.
6~1|A frame carries MAC addresses. Names are the work of DNS.|Packets carry IP addresses. MAC addresses are in the frame.
11~1|That is the router.|That is the hub.|That is not a device task. DNS only finds names.
11~2|That is DNS.|The switch connects them inside the home.
21~1|There is no name here, only an address and a port.|It is one device. 443 is the program on it.|There is no MAC address here. 443 is a port.
21~2|Port numbers let one computer offer many services.|Both run at the same time.`);
WYA("topo",`0|All share one main cable, without a center.|Each device is connected to its two neighbors.|The devices are connected directly with each other.
1|Only this cable is broken. The center still works.|That is a ring with rerouting.|The switch is fine. Only the cable is broken.
2|In a mesh another path takes over.
3|It needs the most cables, so it is the most expensive.
4|If the main cable breaks, everything stops.|A computer in a star has only one link. If it breaks, this computer is offline.|If one link breaks, the line is cut in two.
5|They can differ: cables like a star, data like in a bus.
9|C lies between them and is dead.|The way from B to E goes through C.
10|It needs more: one cable from every device to the center.
11|The reflected signals disturb the whole cable.|A bus has only one path.
12|That is a ring.
13|It needs the most cables.|That is a star.|The color has no meaning for the network.
14|There are other paths.|The number of devices says nothing. The structure decides.
15|They can differ. This is the typical example.|That is a ring. Here everything goes to everyone.
17|Only the physical one does.|Every network has both.
18|The rerouting is made for exactly this case.|It is still a ring and needs no center.
19|It still is. If the switch fails, all stop.|The others have their own cables.|One broken cable does not change the structure.
20|The others still have direct links.|A computer at the edge lies on nobody's path.
21|A full mesh has no center.|In a bus one cut of the main cable stops all.|A ring has no center.
21~1|In a star one cut stops only one computer.|There are other paths, so nobody would be cut off.|In a tree one cut stops only one branch.
21~2|Each one has its own cable to the switch.
21~3|In a star each computer has one link, to the center.|In a bus all hang on one main cable.|There each computer is connected to all others.
21~4|One break of the main cable stops everything.|Each link exists only once, so there is no second way.|Two broken links cut it into pieces.
17~1|There is no common main cable. All cables go to the hub.|The computers have no direct links with each other.
1~1|That happens when one single cable breaks.|There is no other way. All paths go through the switch.|The switch is the center of everything.
1~2|One cut disturbs all computers.|One broken link stops the loop.|It cuts the network into two parts.
4~1|It has very many. That is its strength.|The data takes another path.|It works with any number. Only the number of cables grows fast.
4~2|It is still one single path.|The color does not protect it.|A hub copies signals. It does not help when a cable is broken.
15~1|All cables still go to the center: a star.|That was the hub. The switch sends only to the right one.
15~2|It stores nothing. It only copies signals.|They form a star, and that is not the reason.|It does not change the data at all.`);
WYA("osi",`0|4 is the number of layers in the TCP/IP model.|Some books draw the TCP/IP model with 5 layers, not OSI.|One is missing. Session and Presentation are two separate layers.
1|IP works there. It finds the way.|It manages dialogs between programs.|There are frames and MAC addresses.
2|IP works on the Network layer.
3|That is the Network layer.
4|Presentation (6) stands above Session (5).|Transport (4) stands above Network (3).|This is the order from 1 to 7.
5|HTML belongs to the Application layer. Transport has segments with port numbers.
9|The IP address works, so routing works.|Then the IP address would fail too.|Data arrives, so this layer works.
10|It starts at layer 1, where the bits arrive.
12|The name is about variety, not about speed.|It is not about the size of the packets.
13|That is the Physical layer.|That is the Transport layer (TCP).
14|That comes later, on the Data Link layer.
15|Layers are tasks. One device can do several of them.|The data passes every layer in order.|The lowest one does it, the Physical layer.
16|Frames arrive, so the cable is fine.|There are other layers in between, for example IP and routing.
18|That is the Network layer.|That is the Physical layer.
19|It only sends bits. Encryption belongs to the Presentation layer.|A layer only talks to the one above and the one below.
20|That is the Network layer.|That is the Physical layer.
22|It is the opposite: each layer hides its inside.
22~1|Only the lowest layer changed.|It works at the top, on the Application layer.|Fiber needs rules as well.
22~2|Each layer has its own protocols.
22~3|They know nothing about Wi-Fi. They use the layers below.|Email is sent over a network.|Only the lowest layers changed.
23~1|A hub only copies signals: layer 1.|A cable carries signals: layer 1.
23~3|It finds the way for packets.|That is the Physical layer.
19~1|This is the way down, at the sender.|The bits arrive first at the physical layer.|Data link (2) comes before network (3).
3~1|Signals belong to the Physical layer.|Compression belongs to the Presentation layer.`);
WYA("wire",`0|It works over meters, so a stranger's terminal could react too.|It covers a whole house, not a few centimeters.|It is for very long distances.
1|It is a cable.
2|The user only needs a dish.
3|There every computer can ask and answer. Here the roles are fixed.|It is a way to carry data, not a model of roles.|It is a structure of links.
4|The Internet uses packet switching.
7|It sends and receives.|They cover whole continents and oceans.
8|The browser asks, so it is the client.|That would be client-server.
10|It needs an access point.|There is no switch here.|The laptops talk directly with each other.
11|That needs kilometers, for example microwave.|It is wireless.
12|The way to space is much longer, so the delay is higher.
13|Each member can also provide.|A star needs a center.
14|That is packet switching.|The path is reserved for these two only.|Noise can still disturb a reserved path.
16|That is packet switching. Here all data uses the reserved path.|That is packet switching too. Here the path belongs to one connection.
17|It reaches about 10 meters.|It reaches a whole house.|It reaches kilometers.
8~1|There is no central server.|Each one can do both.
8~2|The other 99 go on.|Another copy takes over.|Other peers and paths remain.
15~1|It answers, so it is a server.|It answers too, so it is a server.`);
WYA("ip",`0|A government has power only in its own country.|They offer services, but do not own the networks.|It owns only its own part.
1|There speed is more important, so UDP is usual.
2|No part of a file may be missing: TCP.|The text must arrive complete: TCP.
3|That is IPv6.|That is IPv6 too. IPv4 uses decimal numbers.
4|This one is valid: all four numbers are between 0 and 255.|This one is valid: 255 is the largest allowed number.
5|That is IPv6.|Each bit doubles the number, so it is 2 to the power of 32.|Four numbers with 256 values are multiplied: 256 × 256 × 256 × 256.
6|This starts at the far end.|You reach the backbone only through the ISP.|The way starts in your local network.
10|UDP never asks again. TCP would.|UDP has no connection to close.
11|256 is too large. The maximum is 255.|These are five numbers. IPv4 has four.
12|Every old address gets two forms, one with 0 and one with 1.|32 is the number of bits, not of new addresses.|For that you would need two more bits.
14|ACK confirms something, so it cannot be first.|The second message is SYN-ACK, and ACK is the last one.|SYN-ACK is the answer to SYN, so it comes after it.
16|UDP never asks again.|It only shows that something is wrong. It repairs nothing.
17|The copy is noticed by its number and dropped.|The protocol does not change in the middle.
18|That is encryption. The numbers are not secret.|Routers choose the path by IP address.
19|HTML is from Tim Berners-Lee.|Computer networks existed before the Web.
20|That is TCP. UDP simply sends.|UDP does not sort. TCP does.|Nobody can guarantee that, and UDP does not even try.
21|That is IPv4.|The MAC address is still needed inside the local network.
22|Nobody has to approve a new website.
23|TCP waits until the gap is closed.|TCP only sends the missing part again.
25|Pages are stored on servers, not in every home.|The cables have many different owners.
26|256 is larger than 255.|300 is larger than 255.
27|That is a PAN.|It is mostly very fast fiber cable.
28|UDP has no confirmations.
30|The Web is only one service on the Internet.
32|The transport protocol makes the difference, not the cable.|Every packet needs an IP address.|The handshake belongs to TCP, and it happens only once at the start.
33|That is TCP, the protocol that guarantees delivery.|TCP does this with sequence numbers.|That is the handshake of TCP.
30~1|The Web is one service. The Internet is the network below it.
30~2|There is no central computer.
30~3|A search engine is only one service on it.|The first website belongs to the Web, not to the network.
30~4|They are the Internet itself.|It is the core of the Internet itself.
31~1|It is used only inside the house.|That is a part of a name, not a cable.|That is a company network opened for partners.
31~3|The message starts at home.|The home comes first, then the local provider.|The home router only reaches its own provider.
32~1|Every packet needs an address.
32~3|Repeating old positions would only slow the game down.|DNS finds addresses for names. It carries no game data.|HTTP is for web pages, not for 60 positions per second.
33~1|That is DNS.|That is the Physical layer.
33~2|IP only tries. It promises nothing.|DNS only knows names and addresses.
33~3|That is TCP.|That is TCP too.
33~4|IP looks at each packet alone.|DNS only finds the address before the transfer.|It is only an address inside the local network.
27~1|The backbone comes last, after the providers.|The way starts in the home network.|The local provider comes before the regional network.
27~2|That is a small local network.|That only connects one device.|That is DNS.
29~2|IPv6 uses hexadecimal blocks.|IPv6 is longer: 128 bits against 32.
1~1|That is TCP.|TCP does that.
6~2|There are many owners, not one.|Most computers use one network at a time.|The data lies on millions of servers.
24~1|This one is possible: four numbers from 0 to 255.|This one is possible: all numbers are small enough.
20~1|UDP encrypts nothing.|Only TCP keeps the order.|TCP can send any data. It is only slower here.
20~2|Only TCP does.|Only TCP does. UDP sends at once.`);
WYA("dns",`0|That is TLS, used by HTTPS.|That is routing.|The MAC address comes from the maker of the card.
1|It is the lowest part, on the left: the name of one server.|It is the name of the organization under edu.az.|It stands under az. The top level is always the last part.
2|That is static routing.
3|A home router has only one way out, so hundreds of paths are useless.|Only large networks need that. A home router is too small for it.|Without any route no packet would leave the home.
4|The page cannot load before the address is known.|DNS sends only an address, never the page. And it is asked first.|A router cannot invent an address. DNS has to give it.
5|It needs few resources, because nothing is calculated.|It is very predictable: the path is always the same.
9|mail is the lowest part. The top level is on the right.
10|That is dynamic routing. A static route stays as it was typed.|DNS only translates names. It carries no packets.
12|The root comes first. It tells where the TLD server is.|That is the wrong way around. The authoritative server is the last one.|Only the TLD server knows which authoritative server is the right one.
13|The root does not know single websites, only the top-level domains.|Nobody asked for that. Your computer knows it already.|DNS gives addresses. The certificate comes from the web server.
14|The answer is already stored, so the root is not needed.|Both are needed only when nothing is stored.|The stored answer is still valid, so nobody has to be asked.
15|A root server only knows the top-level domains. It has no pages.|DNS never sees the page.
16|That is dynamic routing.
17|A stored answer is used without asking the root.|DNS stores addresses, not pictures.
18|DNS translates names. It knows no paths.|It only has to know the next step.|The default route is made for exactly this case.
20|The most general part stands on the right: org.
21|They keep the typed routes. Only dynamic routing finds a new way.|That is dynamic routing.|There the links change all the time, so typing by hand is impossible.
22|It sends the packet to one next router only.|That is dynamic routing.
24|The page opens by its IP address, so the connection works.|It answers by its IP address, so it is on.|A MAC address plays no role outside the local network.
24~1|Only the name was not found. The servers can still run.
24~3|The new name must first be translated, and DNS is broken.|This is exactly the work of DNS.|The mail server is found through DNS too.
24~4|The page comes later, from the web server.|MAC addresses are only used inside a local network.|DNS stores no secrets.
25~1|This is the wrong direction. The search starts at the top.|The root is asked first. It names the server for .com.|Its address must be found first.
25~2|It is a common name for a server, on the left.|It is a second-level name, for example in wikipedia.org.
25~3|It is the lowest part here.|It stands under az, so it is the second level.|Both parts stand under az.
23~2|The root stands above .com.|This goes from the bottom to the top.|.com stands above example.com.
1~2|.org is for organizations, not for a country.|Here az is only the name. The top level is .com.
5~1|That is static routing.|The routers send messages and calculate, so it needs more resources.
5~2|Somebody would have to type new routes every hour.|It is too large and changes too often.|Nobody can type and repair so many routes by hand.
18~2|That would be far too much. A router knows only the next step.|The web server knows nothing about the way.|A router connects different networks.`);
WYA("dist",`0|An intranet is only for the company's own people. A supplier is outside.|A public website needs no login.|A LAN is a kind of network by size, not a kind of access.
1|Customers are outside. They would use a website or an extranet.|The Internet is open to all, an intranet is closed.
2|It has one control point, the center.|Without the main server nothing works.
3|One program on one device shares no work.
4|The data lies on millions of servers.|No company does. Thousands of networks take part.|Common protocols are what holds it together.
5|A good distributed system looks like one single system.
8|An extranet is about access for partners, not about a second server.|The owner still controls both servers.
9|A page for everybody is the public website. An extranet needs a login.
11|That is a centralized system.
12|Employees are inside: that is the intranet.|Anybody can read it, so it is public.|The lobby has nothing to do with access to data.
13|It uses the normal Internet. That is its advantage.|It encrypts the way. It does not check files.
14|One company still controls all three.|All three can fail, for example in the same fire.
16|That is the idea of a distributed system.|That is a centralized system.
17|Access can be given for each part separately.|One network can still have closed parts.|People from outside have access, so it is an extranet.
18|One part means a single point of failure.|There is only one, the center.
19|Only the suppliers with a login can see it.|They stay an outside company. They only get limited access.
20|An intranet can be connected. Access from outside is just controlled.|Customers are not employees.
21|It is harder: every change must reach all copies.
19~2|Only the one page was opened. The grades stay closed.
19~3|Everybody can read it: a public website.|Only the own people use it: an intranet.|Everybody can see it, so it is public.
19~4|A login for the supplier is enough.|An extranet is made for people who are not employees.
20~1|It shows web pages in a browser, like the Internet.|It uses the same protocols, for example HTTP.|It is a network of computers.
20~4|Search engines cannot open a closed page.|Documents are one of its main uses.
21~1|Another place with a copy takes over.
21~2|The idea is that many work together.|It can grow easily: you add computers.
21~3|40 servers share the work.|They must exchange data all the time, so they need one.
21~4|The screen only shows what the server says.|It was saved, only not yet in all copies.|They use one to send the changes. It only takes a moment.
22~1|Bandwidth is the maximum amount of data per second.|With one center the users would notice a failure.|That is packing data into layers with headers.
22~3|It is still one single point of failure.|Then you only do not see the error. It is still there.
22~4|Nothing failed here. The system only became larger.|Nothing was made secret here.|That is DNS.
16~1|Centralized means one place decides for all.|That is about distributed systems. Here each branch may look different.
9~1|This person is inside the company: intranet.|This page is public. No login is needed.
9~2|It protects private access. It does not open anything.|The card is still needed to send the data.|That is DNS.
7~1|Only the center decides.|It has one, and everything depends on it.
7~2|Servers alone do not make it centralized. The question is if all depends on one.|Ten equal servers are the opposite of one center.|Online games do have servers.
15~1|If it fails, everything stops.|They make it safer against attackers, not against broken parts.
15~2|They are there for the case that one fails.|All three can still fail together. It is only very unlikely.`);
WYA("addr",`0|It is a public address, a DNS server of Google.|It is outside the private ranges, so it is public.
1|DNS translates names into addresses.|HTTP loads web pages.|SMTP sends email.
2|The speed is the same.|HTTP works with both kinds.
3|A public address must be unique in the whole world.
4|Routers use the IP address. The MAC address counts only inside the LAN.
7|Both numbers are IP addresses, not MAC addresses.|DNS only answers questions about names. It changes nothing.
8|Each home has its own router, so there is no conflict.|The IP address says nothing about the MAC address.
10|The MAC address is already in the network card.
11|The lease has no influence on the speed.|DHCP at home gives private addresses.|The MAC address normally stays the same.
12|The cable has no influence on the address.|Then there are more addresses, but the printer can still get a new one.|Then the address could change even more often.
13|It only protects the way. A virus is already on the laptop.|The page is still false. You only reach it by an encrypted way.
14|Only public addresses must be unique. This one is private.|That is the postal address.
15|That is DNS.
16|Nobody has to find a guest. A temporary address is enough.|Most devices only ask and do not have to be found.|It needs a new address in each network.
17|The router keeps the connections apart, so all can work at once.|One contract is enough. The router shares the address.
19|Each device has its own MAC address. Only the public IP address is shared.
20|The hardware address does not come from DHCP.|A lease ends all the time. That is normal.
21|Nobody has to find it.|A fixed address would not fit the other networks.
22|This one is correct: four numbers between 0 and 255.|This one is correct too.
23|There is no conflict, because the homes are separate networks.|The same IP address does not mean the same MAC address.
22~1|300 is larger than 255.|These are only three numbers.|This is an IPv6 address.
22~3|It is correct: all four numbers are between 0 and 255.|It is correct: 255 and 0 are allowed.
23~1|Each card has its own MAC address. They share only the public IP address.
23~3|Both are right: one is for inside, one for outside.|The MAC address never leaves the local network.
23~4|The length is not a problem. There are too few of them.|IPv6 needs routers too.|IPv4 works over Wi-Fi as well.
20~2|It stays the same. It belongs to the hardware.|The router keeps running.|It could, but then the café would run out of addresses.
7~1|They have different MAC addresses, and that is not the reason.|DNS only translates names. The router changes the address.
7~2|The size of the number plays no role.|A zero is allowed, for example in 8.8.0.1.|IPv4 is still used everywhere.
18~1|Then the addresses would soon run out.|The MAC address stays in the network card.|The network goes on for the others.
18~2|They come from the maker and stay.|A name is registered for a year or longer.|The layers have fixed numbers from 1 to 7.`);
WYA("web",`0|The Internet is the network, the Web is one service on it.|It is the other way around.|It is the other way around: the Internet has the cables, the Web has the pages.
1|Encryption does not make it faster.|The address even gets one letter more.|HTTPS only protects the connection.
2|It is the query. The top-level domain is .az.
3|200 means that everything is fine.|443 is the port of HTTPS, not a status code.|80 is the port of HTTP, not a status code.
4|A false site can use HTTPS too. Only the way is protected.
5|Registrars do that.|The pages are on web servers. A browser only loads what you open.
9|The lock says nothing about the person behind the site.|A bad file can also arrive encrypted.
10|If it was off, there would be no answer at all.|200 means success. For a new address there is 301.
11|A website is the Web, so it would be gone.
13|The CSS file only describes the look.|The handshake contains only numbers for the connection.|DNS only knows names and addresses.
14|4xx is a mistake in the request, for example a wrong address.
16|443 is on the server's side. The browser uses a temporary port.|80 is the port of HTTP without encryption.
17|HTTP/3 always encrypts.
18|That is a word from the CAP theorem.|The protocol works. Only the speed is unfair.|That is a word from databases.
19|For that there are the codes 404 or 410.|A server error starts with 5.|For that there is the code 401.
20|He worked on TCP/IP, the base of the Internet.|He worked on the theory of computers, long before the Web.|He founded Microsoft.
21|The Internet is the network, the Web is a service on it.|Mail servers talk to each other without any page.
22|HTTPS protects the way. A lie can also travel encrypted.
23|A cookie solves this problem.|It remembers nobody.|You can ask as often as you like.
24|A server that is off cannot send 404.|The answer came over the Internet, so it works.
26|books is the first part of the path. The domain is shop.example.com.|https is the protocol.
27|That is the Internet.|Email works without the Web.
28|Encryption says nothing about honesty.
30|Hyperlinks are the Web.|This is the Web itself.
31|Each picture usually needs its own request.|A server only answers. It never starts.|They are on millions of web servers.
32|A crashed server would send no answer, or a code with 5.|The status code is the response.
34|That is the host. The path is /books/list.
30~1|The app uses the Internet, but no web pages.|The local network is enough for that.
30~2|Email is a separate service with its own server.|Emails arrive, so the Internet works.
30~3|Cables belong to the network, not to the Web.|HTML is the language of web pages.
31~1|It is the other way around: the browser asks.
31~3|The page can be drawn only after the files have arrived.|The server sends nothing before it is asked.|The files must come before the drawing.
32~1|Success is 2xx, for example 200.
32~3|That is 404.|That is 5xx.|The number is a code, not a length.
32~4|An answer came, so the connection works.|A server that is off sends no code.
33~1|It keeps running and waits for the next request.|That is HTTPS. Stateless is about memory.
33~2|HTTP forgets everything after each answer.|It is only a number for the result of a request.|DNS only stores names and addresses.
33~3|It is only a number for the result.|It is a part of the name, equal for all users.|It never leaves the local network.
33~4|That is the opposite: it remembers nothing.|They can. The server just does not know it.|Every server has an address.
34~1|http without s is not encrypted.|That is the query. The path is /sport.
34~3|https is the protocol. The path is /courses/it.|1 is the value of year. The port is not written, so it is 443.
35~1|It is the protocol.|It is the path on this server.|It is the last part of the path.
35~3|It is the first part of the host name.|It belongs to the host name.|It is the path.
35~4|Both use https.|Both have the path /x.|Neither of them has a query.
28~1|A false company can get a lock too.|Bad files can also be sent encrypted.|HTTPS does not check any text.
28~2|The owner receives it and can read it.|Your address and the visited server can still be seen.
29~1|The server sends nothing before the request.|The browser cannot read the HTML before it has arrived.|The page can be drawn only at the end.
29~2|The server sends the same text to both.|HTML describes the structure, not exact points.|A browser cannot change files on the server.
5~1|That is the work of the browser.|That is a part of the browser window.
10~1|4xx is a mistake in the request. The server works.|That is 404. 5xx is an error on the server.
21~1|A page in a browser is the Web.|Hyperlinks are the Web.
21~2|ARPANET was first, in 1969. The Web came about 20 years later.|Smartphone apps are the youngest.|The Web is older than smartphone apps.
25~1|The file is a.html, at the end.|https tells nothing about a country.|The address does not say how large the page is.
25~2|Encryption does not correct any text.|The place of the server is not connected with https.|Without a server nobody would answer.`);
WYA("markup",`0|JSON carries data, it builds no page.|SQL asks databases.|XML stores data with your own tags. A browser does not know their meaning.
1|HTML has tags in angle brackets.|XML has tags too, no curly brackets.|SQL has commands such as SELECT.
2|That is HTML.|That is JSON.
3|That is the img tag.|That is the title tag.|HTML describes text. A program would be in JavaScript.
4|JSON is only data. HTML is still needed for the page.
5|It has no tags. It is a data format.|It is a programming language.
8|The names must stand in quotes.|JSON uses a colon, not an equal sign.|That is XML.
9|In XML every tag name is allowed.|The content can be any text.
10|XML describes data. The look comes from a style sheet.
12|The address is in src.|alt is a text, not a color.
13|The visible text is in body. head holds information about the page.|CSS decides the look. HTML describes the meaning.
14|HTML cannot calculate.|HTML has a fixed set. Your own tags are XML.
15|That is CSS. It carries no data.|A program cannot read paper.
16|That is XML. JSON uses brackets and quotes.
17|The visitor sees only the word Sale.|Tags mark text. They calculate nothing.|The browser does the work, not the visitor.
19|HTML is plain text too, so it is no difference.|Both use tags.
20|That is CSS.|It has no HTML, only data.
21|That is only true for HTML. XML has free tags.|Any program can read them.
22|That is CSS.|It only sees the structure. The meaning is known by the people who chose the tags.
22~1|XML only stores the number 50. It calculates nothing.
22~2|That is CSS.|In XML every tag must be closed.
22~3|HTML has only fixed tags for web pages.|CSS only describes the look.|SQL asks a database.
23~1|It is the value of the attribute href.|It closes the same element.
23~4|The slash means that it ends the heading.|The element is h1. big is the value of class.
20~2|Tags are HTML. JSON has curly brackets.|That is JSON.
19~1|XML has tags too.|XML is plain text as well.
11~1|It is a part of the visible text.|It is a part of the visible text.
6~1|It has tags, so it is XML.|It is SQL, a question to a database.|It is CSS, it describes a color.
6~2|It only carries text and numbers.|It is an open standard for everybody.
1~1|JSON would use curly brackets.|SQL has commands such as SELECT.|CSS has rules for colors and sizes.
1~2|JSON has names in quotes, for example "color": "green".|XML has tags in angle brackets.|HTML has tags. This is only a rule for the look of h1.
17~1|The length changes nothing about the brackets.|Then no page would come at all.|HTTPS protects the way. It has nothing to do with the look.
17~2|Tags mark parts of the text. They calculate nothing.|The browser hides them.`);
WYA("cloud",`0|With IaaS you rent empty machines.|With PaaS you upload your own code.|The program runs at a provider and is used in the browser, so it is a cloud.
1|There they would have to care about the operating system.|There they could only use a finished program.|There they would have to do everything themselves.
2|Without a network you cannot reach it.
3|The provider owns them and repairs them.|The building and the cooling belong to the provider.
4|That is a shared list of records, such as a blockchain.|That is a finished program for rent, not a mix of clouds.|That is access for partners.
5|It is a finished program, so it is SaaS.
8|The provider cares only for the hardware and the virtualization.|The hardware is fine. The hole is in the software.|In IaaS nobody does it for you.
9|They are only rented for a day.|The cloud is reached over the Internet, so it depends on it.
10|This goes from the least to the most.|IaaS means more work than PaaS.|SaaS means the least work, so it comes last.
12|The code is always its own work.|The data still belongs to the startup.
13|That is IaaS.|It is made for normal users.
14|The hardware belongs to the provider.
15|With much use it can even be more expensive.|You rent, so nothing is bought.|The price follows a list: time, storage, traffic.
16|A hybrid cloud separates it on purpose.|Only the website is there. The patient data stays private.
18|The hardware is the work of the provider.|That is SaaS.|It has more control: also over the operating system.
19|It gives them back in January and pays no more.
20|They stay in the private part.|Hybrid says where the cloud is, not what is rented.
21|With IaaS the team manages the operating system itself.|The program is always written by the customer.|The provider has the servers.
21~1|The program belongs to the customer.
21~4|A finished program is SaaS.|Your own server is no cloud service.
22~1|The private part stays closed.|The two parts are connected over a network.
22~3|A private cloud is only for one organization.|Hybrid needs a private part too.|Renting servers over the Internet is a cloud.
22~4|It rents them only for the week.|Without a network nobody reaches the cloud.
20~1|They still belong to the shop. Only the extra power is rented.|Hybrid says who uses the cloud, not which service is rented.
20~2|PaaS says what is rented: a platform.
2~1|The provider buys the servers. That is an advantage.|It can be changed in minutes.
2~2|It lies on disks in a data center.|It can change every hour.|It only rents them.
11~1|That is the customer's own work.|Only the customer knows that.
11~2|There the student must install and update the system.|Then the student must take care of everything.|That is far too much for a small program.
5~1|That is IaaS.|It is ready to use: SaaS.
5~2|This goes from the least to the most.|IaaS means more work than PaaS.|SaaS means the least work, so it comes last.
14~1|The operating system belongs to the customer's part.|Only the customer knows and manages them.
14~2|The provider cares for the hardware, not for the system inside.|The hole was in the software.|With rented machines the customer must do it.
13~1|That is IaaS.|That is PaaS.
13~2|The provider does it.|The provider does it.|It is already finished.`);
WYA("db",`0|The table is only a part of the data inside.|You ask it with a language such as SQL, but it is not a language itself.|The disk only stores the bytes.
1|Text files store text very well.
2|Programmers design that in the application.
3|It becomes faster. That is why the index exists.|The index is only an extra structure. The rows stay.
4|Nobody searches there, so it only costs space.|Each change must update the index, and nobody profits from it.
5|That would be checking every ID from the start to the end.|That is the average of checking one by one.|Each step halves the rest, and 20 halvings are enough for a million.
9|An index helps only queries that search by its column.
10|A query says what is wanted, not where it lies on the disk.|Keys are part of the data. The disk does not matter.|The logical structure stays the same.
12|A node holds many keys. That keeps the tree flat.
13|A database must accept valid data. The tree makes room.|Only one node changes, sometimes also its parents.
14|Insert, update and delete become slower.
15|That is the application.|Software for data does not do that.
16|Each program sees only its own files, and they can differ.|That is the database approach.|It causes repeated storage.
17|It can have one. A primary key does not help a search by email.|The search is by email, so the order of names does not help.
19|A text file can contain numbers, written as text.
20|Searches do not suffer. Only writing does.|The key identifies each row. An index is something else.
21|The disk is the physical side. The tables stay the same.|SQL does not depend on the disk.|Keys are part of the data and are moved with it.
23|It needs more, because the index is stored too.|A normal index allows equal values.
23~1|Each insert becomes a little slower, because the index must be updated.
23~2|The key identifies each row. An index does not replace it.
23~3|A primary key identifies one row. It is not a list for searching.|A backup is a copy for emergencies.|A transaction is a group of steps, all or nothing.
23~4|Only the helper structure is gone, not the data.|It becomes faster, because one structure less must be updated.
20~1|39 of them would never be used, but make each insert slower.|Without a key rows cannot be told apart.|Copies soon show different data.
20~2|The index is only a helper. The data stays in the table.|You can read it without any index.
1~1|It is possible, but it must be done in five files.
18~1|The keys are sorted. That is why it is fast.|One node can hold many keys.`);
WYA("er",`0|An attribute is a property, for example the name of a student.|A relationship is a verb, for example “takes”.|An index is a helper for searching. It is not in an ER diagram.
1|“Takes” is a verb, so it is a relationship to Course.
2|Then a department could have only one employee.|Then an employee could work in several departments.|This cardinality does not exist.
3|One country has one capital: 1:1.
4|It may repeat: many employees have the same department.|Then nobody could tell the two rows apart.
5|The key has nothing to do with the phone number.
6|It has a role: it points to the student and is a part of the key here.|It has a clear meaning: which student is enrolled.|The relationship is the whole table enrollments.
10|Then a student could take only one course.|Then a course could have only one student.|A list in one cell is hard to search and to check.
11|One customer can have many orders, so it may repeat.
12|One teacher has many courses, so many keys would be needed in one cell.|One link is enough. Two could contradict each other.|It is possible and normal for 1:N.
14|Only a primary key must be unique. A foreign key may repeat.|It contains a key of another table, not a phone number.
15|One country has one capital: 1:1.
16|Keys become more important, because they connect the tables.|A wrong fact can be stored once too.
17|One cell cannot hold many orders. The order stores the customer.|That is needed for M:N. Here the key in the order is enough.|The text says exactly one customer.
19|It is a verb between two things, so it is a relationship.|A primary key is a column, for example the number of the book.
20|One field holds one value. The key of the doctor goes to the patient.|Only for M:N. Here the key in the patient is enough.
21|Each order still has its own number. Only the address is repeated.
22|That is design of the page, not of the data.|That is about the building, not about the data.
23|It needs a third table with pairs of author and book.|One-to-many would allow only one author for each book.|A book can have several authors, so one attribute is not enough.
25|It may repeat. Only the primary key must be unique.
26|That is the network model.|Foreign keys belong to the relational model.
23~2|Only M:N needs it. Here the number of the doctor in the patient is enough.|Then a patient could have several doctors.
23~3|A list in one column is hard to search and to check.|It can, with a third table.|Then nobody would know who takes which course.
24~1|One teacher has many students: 1:N.|One shop has many orders: 1:N.
24~3|One number, one owner: 1:1.|Many students share a hobby, and one student has many: M:N.
24~4|An oval stands for an attribute.|A diamond stands for a relationship.|Lines only connect the shapes.
25~1|It stores only the number. The data stays in customers.
25~4|Many students have the same first name.|Two students can be born on the same day.|Many students live in the same city.
26~1|The relational model has tables, no tree.|In the network model a record can have several parents.|There the data are objects of a program.
26~2|That is the relational model.|That is the hierarchical model.|Both are older than the wide use of the Internet and do not need it.
26~3|There the data form a tree.|There the records are linked with pointers.|The relational model has exactly this form.
26~4|There each record has only one parent.|The hierarchical model does not allow it.|The network model allows it.
19~1|The driver is a person with own data, so an entity.|It is a verb, so a relationship. A key is a column.
3~1|Both sides have many: M:N.|One person, one passport: 1:1.
3~2|One cell with a list is hard to search and to change.|One database can hold all three tables.|Both sides have many, so it is M:N.
15~1|One house has many rooms, a room is in one house: 1:N.|One and one: 1:1.|One and one: 1:1.`);
WYA("big",`0|A license has nothing to do with the data itself.
1|Volume is the amount. Nothing is said about it.|Velocity is the speed.|Veracity is how reliable the data is.
2|You cannot look for patterns before the data is ready.|Interpretation needs a result, so it comes last.|Selection comes first, and interpretation last.
3|There is too much of it, not too little.
4|A key identifies a row in a table.|A topology is the structure of a network.|Normalization removes repeated data from tables.
7|All values have one format, so there is no variety.|Making it visible is not the problem named here.
8|That is one small daily event: the daily database.|That is a small change in the daily database.
9|A pattern is only frequent. Single customers can be different.
11|It is made of pixels. Large, it becomes blurred.|It is made of pixels too, with only 256 colors.|That is a sound format.
12|JPEG throws away details for good.|MP3 throws away sounds that people hardly hear.
13|It is the opposite: privacy is a challenge.
14|That is a danger for privacy.|That is a problem of quality, veracity.
15|More data of the same kind repeats the same gap.|The problem is who is in the data, not the speed.
17|They say what is frequent, not what one person does.|Patterns come from the data, so the data is first.
18|A warehouse keeps the history. That is needed to compare years.
19|One lost sign would break the program.|It makes the file smaller. That is its purpose.|For the exact original you need lossless compression.
20|Errors do not disappear by themselves. They must be found and cleaned.
22|Many wrong values give a wrong result.|Volume is the amount, and it is huge here.|The text says nothing about different kinds.
23|Velocity is the speed.|Veracity is how reliable the data is.|Volume is the amount.
25|Selecting and cleaning come first.|A pattern can be true and still useless.
23~1|Variety means different kinds of data.|Veracity means how reliable the data is.|Value means the use for the company.
23~3|Variety means different kinds of data.|Veracity means how reliable the data is.|Value means the use of the data.
23~4|Terabytes are an amount: volume.|Fake means not reliable: veracity.
24~1|The broken sensors would only send more wrong values.
24~2|That is the amount: volume.|That is the speed: velocity.
24~3|There is a lot of data, so volume is there.|The problem is not the speed.|The problem is not the kind of data.
25~1|First the data must be selected.|Selecting comes before cleaning.|The data must be cleaned before the search.
25~2|A pattern shows that two things come together, not why. Rain can cause both.|Without cleaning the pattern could be wrong.
25~3|There is no result yet.|Then there would be nothing to search.|They must be found first.
26~1|A cache holds only copies of pages for a short time.|An index only helps to search one table.|It has only the data of one branch.
26~2|That is closer to the daily database.|That is data mining. The warehouse is the storage.
26~3|It does store them. It is only not made for long analyses.|It keeps many years.
26~4|Refactoring means improving code without a change in its behavior.|That is a way to send data.|That means getting used to breaking rules.
22~1|More false votes make it worse, not better.|All answers have the same form. They are only not reliable.
1~1|Velocity is the speed.|Variety is the number of kinds.|Veracity is how reliable the data is.
1~2|That is variety. Volume is the size.|That is volume. Variety is the kinds.
3~1|It is the opposite: there are very many.|Then it would not be Big Data.
3~2|Velocity is the speed of the data.|Bandwidth is about a connection.|Compilation turns code into a program.
21~1|That is volume. All data has one kind.|That is velocity.|That is veracity.
19~1|A small loss is not visible in a chat.|A small loss is hardly heard, and the file gets small.`);
WYA("models",`0|That is the file-based approach.|Paper is not needed.
1|It needs money and specialists. That is its disadvantage.
2|There are fewer copies. That is an advantage.
3|There a child can have several parents.|There are tables without parents and children.|There is only a key with a value, no tree.
4|In a tree each child has one parent, so M:N does not fit.
5|It is a property of the book.|It is a property of the member.
8|Data independence means that programs do not depend on the storage.|Normalization would have prevented this.
9|A department with employees is a tree. That fits very well.|It used links in a tree. Foreign keys are relational.
12|That means more machines side by side.|That means dividing the data between several servers.|That means copies on several servers.
13|A document database does not check such things.
14|Changing fields fit a document database.|This fits NoSQL, which grows easily over many servers.
15|That is the relational model.|That is the network model.
16|Normalization would remove two of the three.|Three copies are not more correct than one.|A good database stores it once.
17|That is vertical scaling.
18|The DBMS knows the place. The programs do not have to.|The names belong to the logical side and stay.
20|Only the path through the department is there.|With tables a join would be enough.
21|That is the hierarchical model.|Many programs can use it at once.
22|It was stored twice, so it was already redundant.|An index only makes searching faster.
23|That is the file-based approach.|With one database it is typed once.
24|It is a verb, so a relationship.|It is a property of the patient, so an attribute.
22~1|It happens with separate files. A DBMS helps to avoid it.
22~4|More copies do not make a fact more exact.|They start normally. Only the data can be wrong.|All files can be read. They only disagree.
23~1|They all share one copy now.|Sharing is the main advantage.
23~2|Everybody who uses it is affected.|A specialist for the database is often needed.
23~3|A small file can be completely right.|A database works with strict rules.
23~4|A central database does not prevent mistakes.|One shared copy is the opposite of storing twice.|With separate files the others could go on.
24~1|It is a property of the pizza.|A pizza has its own data, such as the price, so it is an entity.
24~2|It is a property of the room.
24~3|It is a property of the room.|It is a verb, so a relationship.
24~4|That is an attribute.|That is a relationship.|That is code, not data.
25~2|It is a verb between two entities, so a relationship.|A date has no own data here. It describes the joining.
25~3|It is a property of the department.|It is the other way around.
21~2|That is the hierarchical model.|The data is spread over tables with rows and columns.|You can ask new questions at any time.
9~1|A tree fits only the question it was built for.|It can. Only the way by project is missing.
7~1|First you must know what the data is for.|An index comes at the end, when the tables exist.|Without queries nobody could use the data.
19~1|The two values contradict each other, so there is a problem.|Data independence is about storage and programs.
19~2|Then even three can differ.|Paper copies can differ too.|The name of a file changes nothing about the content.`);
WYA("sql",`0|The word is misleading: SELECT chooses columns, a projection.|FROM names the table.|JOIN connects two tables.
1|The names after SELECT are columns. Without WHERE all rows are shown.|SELECT only shows. It deletes nothing.
2|It shows the GPA, not the names. And a name is not a number.|It shows all columns, not only the names.|The order is wrong: FROM comes before WHERE.
3|A projection is enough for that.|That is DELETE.
4|SQL allows it. That is why it is dangerous.|Without a condition all rows are hit.|DELETE removes rows. It changes no name.
5|MySQL, PostgreSQL, SQLite and others use it too.
11|The word SELECT does the projection. WHERE does the selection.|There is only one table, so no join.
13|Without WHERE every row changes.|It asks nothing. It simply does it.
14|INSERT, UPDATE and DELETE change data.
15|That is the C: create.|That is the U: update.|That is the D: delete.
16|WHERE needs a condition, and it does not sort.|JOIN connects tables.|SET belongs to UPDATE.
17|SELECT only shows. The table stays as it is.
18|That is DROP TABLE.|DELETE removes whole rows, never one column.
19|A join only reads. The tables stay as they are.|A join works with any number of rows.|It can be smaller, if few rows fit together.
20|Only name stands after SELECT.|She is only not shown. SELECT removes nothing.
22|That is a normal program. SQL only describes the result.|The DBMS knows the place.
23|It is only used in the condition.|Only rows go. The table stays.
24|It performs the projection. The selection is done by WHERE.
25|Every system has its own small differences.|It is an open standard.
27|A selection reduces the rows. Here all rows stay.|All 200 rows are there.|Only one table was used.
29|Without WHERE all rows are removed.|The structure stays. DROP TABLE would remove it.
27~1|The star means all columns.|They were only not shown.
27~3|It chooses one column: a projection.|It chooses two columns: a projection.|It removes rows. It shows nothing.
27~4|There is only one table.|SELECT never changes the structure.
29~1|The column stays. Only its values are changed.
29~2|It removes only the rows.|It only shows the data.|It would change values, not remove the table.
29~3|Without WHERE it deletes all orders.|It removes the whole table.|It deletes nothing. It gives all orders to customer 7.
30~4|After FROM must stand the table, and name is a column.|INSERT adds rows. It shows nothing.|FROM is missing, and the price should be compared.
25~1|It has one, but the systems differ in details.|Both can be relational and still differ.|Many companies use SQL.
25~2|SQL is the language. The DBMS is the software.|It can also add, change and delete.|That is HTML and CSS.
26~2|The model is from 1970, SQL came a few years later.|It was made in the 1970s at IBM for databases.
4~2|Then all rows would be deleted.|Then nothing is left to work with.
12~2|1 is in both tables, so it appears.|4 is in both tables. It even appears twice.
20~1|2.3 is not smaller than 1, so Baku is not in the result.|DESC starts with the largest number, and 0.4 is larger than 0.3.
21~1|It filters rows.|It names the table.|It chooses the columns.`);
WYA("nosql",`0|Consistency is about the rules of the data. Here a half transaction is undone.|Isolation is about transactions at the same time. Here there is only one.|Durability is about data after the commit. This transfer never finished.
1|Atomicity is about all or nothing. Here everything was already finished.|Consistency is about the rules of the data.|Isolation is about transactions at the same time.
2|Durability is about data after a crash.|Availability is a letter of CAP: every request gets an answer.|That is a letter of CAP, about a broken network.
3|It is the A of ACID. The A of CAP is availability.
4|CAP says that exactly this is impossible during a break.|Both can go on. They only cannot talk to each other.|The type of database does not repair the network.
5|Money needs strict rules and transactions: SQL.
6|A rollback removes all of them.
7|That is the relational model.
11|ROLLBACK works only before the commit.|The database cannot know that it is a mistake.
12|Then it would go on paying, maybe with wrong numbers.|These are letters of ACID. The question here is C or A.
13|Answering always is availability, a letter of CAP.|That is atomicity in ACID.
15|It never stops, so it keeps availability.|It goes on although the connection is bad, so it keeps this too.
16|A phantom is a new row that appears between two readings.|In a deadlock two transactions wait for each other for ever.|A partition is a broken network.
17|They allow more errors. They are only faster.
19|RAM loses its content without power.|Isolation separates users. It saves nothing.|CAP describes distributed systems, not a power cut.
20|One step alone is half an order. Atomicity removes it.|They are finished and stay. That is durability.
21|It may show an old value. That is the price of availability.
22|They can belong to any users.|Atomicity removes the whole one.
23|That is atomicity.|That is isolation.|That is consistency.
25|It is called durability.|Only transactions without a commit are rolled back.|The commit is final, so there is no way back.
26|That is atomicity.|Many NoSQL systems give up a part of them.
27|Many companies use both, each for its strength.|It is the opposite: payments need the strict tables.
28|They often have millions of users.|Messages and profiles are needed too.
29|Without a connection they can differ.|A log on one machine does not connect the two.
30|CAP says that this is impossible during the break.|Then both could pay out the same money.
31|Joins are the strength of a relational database.|It must fit into the RAM.
32|Time is a simple value here, not a net of connections.|Wide-column databases have flexible columns and no foreign keys.
33|It finds values only by the exact key.|It is the other way around: for each word it lists the documents.
34|New does not mean fitting.|Both are used today, often together.|Many companies use several types.
35|This is the strength of a relational database.|Fixed small tables fit SQL very well.
37|Atomicity is about all or nothing in one transaction.|Isolation is about users at the same time.|Availability is a letter of CAP.
38|One half alone would destroy money.
39|The answers may differ, so some see old data.|It goes on during the break, so it has it.|Then one side would stop answering.
40|Only one of C and A, and only during a partition.|It is about several connected servers.
35~1|Free forms and many servers fit NoSQL.|Changing properties fit a document database.
35~2|Many accept small differences for a while.|They store texts, lists, pictures and more.
35~3|All kinds of databases can store text.|It means “not only SQL”. Data is stored, only in another form.
35~4|A graph is for connections as the main question. Here fixed tables fit.|It checks no connections between records.|This is the classic task of a relational database.
36~1|It finds a value by its key and knows no connections.|Documents are separate units.|It is made for many writes, not for connections.
36~2|A sum or an average is easier in tables.|That is the task of a key-value store.|That is one single property, no connection.
36~3|Without connections a graph has no use.|Following friends is the task of a graph.
37~1|After COMMIT nothing is cancelled.|The data is still there.
37~3|That has nothing to do with saved data.|That is correct: atomicity.|That is about the user, not about the database.
37~4|Durability is about data after a crash.|Atomicity is about all or nothing in one transaction.|Velocity is a word of Big Data: the speed.
38~2|Then one half of the transaction would stay.
38~4|It is the opposite: it makes them permanent.|It only shows data.|It makes a new table.
39~1|An AP system would answer, maybe with an old value.
39~2|The numbers are different, so consistency is missing.|The numbers are different, so consistency is missing.|It is exactly the property that is missing.
39~3|Then one country would have to stop.|Without it the stocks could not be compared later.
39~4|Then the same seat could be sold twice.|It must choose one of them during the break.|The connection between two servers can break too.
40~2|They have two different meanings.|The C in CAP stands for consistency.
40~3|That is consistency.|That would be nice, but no network can promise it.|That says nothing about answers.
26~1|There it means that the rules of the data are kept.|That is atomicity: all or nothing.|That is availability: always an answer.
26~2|In CAP it means that all servers show the same value.|That is about a broken network.
3~1|It is the P of CAP.
12~1|The numbers may differ, so consistency was given up.|That is a letter of ACID, about crashes.|That is a letter of ACID, about all or nothing.
12~2|It refuses requests, so availability is given up.|Refusing is the choice.
0~1|One part alone is not allowed. All or nothing.|After the rollback everything is as before.
0~2|Atomicity means all or nothing.|Durability means that it survives a crash.|Availability belongs to CAP.
22~1|Durability is about data after a crash.|That is about a broken network.|That is a word of Big Data.`);
WYA("dbms",`0|It adds a row. The structure stays.|It only reads rows.
1|It makes a new table, so it defines the structure.
2|That is about creating tables.|That removes repeated data from tables.|That makes searching faster.
3|DELETE keeps the empty table, DROP does not.|DELETE removes whole rows.
4|These are words about programs.|These have nothing to do with tables.
7|It changes values in rows.|It removes rows. The structure stays.
8|Without WHERE all rows are deleted, with or without a key.|Only DROP TABLE removes the table.
9|The application shows it to the user.
11|MySQL is relational, with tables.
13|It is one. It simply works inside the app.|Rules, search and recovery help one user too.
14|It knows only keys and values, no relations.|Millions of people use it at the same time.
15|It runs on one server here.
16|Only a value in a row changes.|Showing changes nothing at all.
17|That has nothing to do with data.
18|The system finds the right one by itself.|Many people can use it.|The servers need the network. If it breaks, there can be problems.
19|The clerk only has to wait a moment.|Copies would soon differ.
21|That is the work of the application.
22|All or nothing: a half change is undone.|Only the open change is undone. The rest stays.
23|It is a program that works with the tables.
24|That is design, the work of the application.|That is a decision of the company.
25|It changes values in rows.|It adds a row.
26|That is about creating tables.|That means choosing columns.|That makes searching faster.
23~1|The software is there, the data is not. So they are two things.|It runs also with an empty database.
23~3|That is data, so a database.|That is data, so a database.
23~4|The data was moved and stayed the same.|They notice nothing.|It has nothing to do with this change.
24~1|The look is the work of the application.|Nobody takes the idea from the developer.
24~2|That is design.|That depends on the product.
24~3|That is design.|That is a decision of the firm.
25~1|It adds a row, not a column.|It changes values, but the column does not exist yet.|It only reads.
25~2|It removes the whole table, so the structure too.|It makes a new structure.
25~3|It adds a row.|It only reads.
26~1|The columns are fine. The two changes disturbed each other.
26~3|Selling makes the stock smaller.|Two pieces were sold, but only one was subtracted.
21~1|A backup is a copy for emergencies.|It describes the tables and columns.|It is only the way to ask.
21~2|It checks the unique key.|It uses its log for that.
22~2|An index makes searching faster.|A view is a saved query.|The schema is the structure of the tables.
1~1|It changes values.|It removes rows.|It adds rows.
0~1|It removes only the rows.|It changes values.|It only reads.
0~2|That is INSERT, so data manipulation.|That is SELECT.
3~1|That would be DROP TABLE.|Without WHERE all rows are gone.|DELETE never changes columns.
18~1|The system finds the right server.|It can cause waiting or old values.
18~2|Every server can break, so backups are needed.|Copies in different places can differ for a while.|The parts must still exchange data.
20~1|It adds rows, so it is manipulation.|It removes the structure, so it is definition.`);
WYA("ai",`0|AI is the widest field.|ML is wider than DL.|They lie inside each other like boxes.
1|It only shows a value. It decides nothing.
2|Classification gives a class. A price is a number.|Clustering makes groups without labels.
3|The answer is a number: regression.|Without labels it is clustering.
4|That is supervised learning. Here there are only rewards.
5|Expert systems and search programs work without one.
6|That needs known categories, and there are none.|That predicts a number.|That finds the best move in a game.
10|It never learned from data. People wrote the rules.|Deep learning needs a neural network and training.|AI is wider than learning. Planning moves counts too.
11|Points are rewards: reinforcement learning.
12|Labels belong to supervised learning.|It explores nothing. It only repeats.
14|A little less training saves almost nothing. It is not the reason.|Their labels are fine. They are needed for the comparison.|The size of the model does not depend on it.
15|It learns the mistakes too. People must clean the data.|Old data can still be useful.
16|The taste is the reward.
17|With 0 the step has no size, so it learns nothing.|The reward comes from the environment, not from the rate.|It keeps what it knew at the start.
18|Sorted examples are labels: supervised.|Points are rewards: reinforcement learning.
19|It only finds patterns in numbers.
20|Yes or no: classification.|That is clustering.|That predicts no number.
21|Nobody shows the right move. There are only points.|It can get stuck with a strategy that is only good.
23|It learned from examples.|It is a trained neural network.
24|Many can do only one thing, for example sort emails.
25|It knows only one action, so it cannot be sure.|That is supervised learning. Here rewards are used.
26|It follows a goal. That needs no feelings.|Such steps can appear as a way to a goal, without being programmed.
27|Machine learning needs data to learn from.|Rules work without a network.
28|It calculates patterns. It does not understand like a person.
29|Minutes are a number: regression.|A price is a number: regression.
31|There were no groups before. The program made them.|Regression predicts a number.
32|The descriptions are missing, and they are the labels.|Without a result there is no right answer to learn from.
27~1|Deep learning needs a trained neural network.|A rule works without examples.
27~2|This goes from the narrowest to the widest.|AI is the widest, so it comes first.|Machine learning is wider than deep learning.
27~3|Some have only rules.|It is the other way around.
28~2|Many simple methods, such as linear regression, are not deep.|It must learn from many examples.
28~3|Deep is about layers, not about feelings.|Deep describes the network, not the disk.|Deep networks make mistakes too.
28~4|Deep learning needs a network with several layers.|A line has no hidden layers.|Machine learning is a part of AI.
29~1|Two classes: classification.|Two classes: classification.
29~2|The digits are names here. 8 is not “more” than 3.|The classes were known before, so it is not clustering.
29~4|Minutes are a number: regression.|A price is a number: regression.
30~2|The question decides, not the data. B predicts a class.|Both have known answers to learn from.
30~3|Clustering makes groups. Here a number is wanted.|Liters are a number, not a name.
30~4|The answer is a class.|Yes or no is a class.|One of three is a class.
31~1|Nobody named the groups, so there was nothing to tell.
31~4|Every kind of learning needs a computer.|The teacher in the name is only a picture for the right answers.|Data with numbers can have labels too.
32~1|A copy brings no new information.|Rewards belong to reinforcement learning.|Without names there is no right answer to learn.
32~2|Without names it is unsupervised.|Rewards mean reinforcement learning.
32~4|That is reinforcement learning.|That is unsupervised learning.
23~1|Rule-based systems do not.|AI is the wider field.|Expert systems are a classic part of AI.
23~2|It is AI, but it does not learn from data.|It only calculates by a fixed rule.|It is AI, but people wrote the rules.
4~2|The agent must find it by trying.
7~1|The label is missing.|That is a program with fixed rules.|That is reinforcement learning.
21~1|There nobody shows only points. The right answers would be given.|The points are enough to learn.
21~2|It knows only one move, so it may miss better ones.|Supervised means right answers from a teacher.|It keeps them. It only gets no better ones.`);
WYA("reg",`0|The prediction is ŷ.|The bias is b.|The input is x.
2|It is too small: 0, although both errors are 3.|It can also be positive or 0.|Adding two numbers needs no special hardware.
3|That is the simple mean, with the minus sign.|That is the MSE: (1 + 4 + 9) / 3.|That is the sum. It must still be divided by 3.
6|It punishes them, because they are squared first.|It is 0 only for a perfect model.
7|MAE uses the absolute value.
8|That is the MSE, before the root.|That is the sum of the errors.|That is the sum of the squares.
13|A has 25, B has 100.
14|Plus and minus can hide large errors.|The RMSE squares first, so nothing cancels.
16|Clustering makes groups. It is no kind of error.|It has a high variance: it changes a lot with the data.|That means choosing good inputs.
17|The squiggly line has the higher variance.|A straight line cannot touch the points of a curve.
18|Here the word has two technical meanings.
19|The unit is squared too, for example AZN².|It only measures. The predictions stay the same.
20|It may only know the examples by heart.
21|More parameters are not automatically better.|The day has no influence.|The time says nothing about the quality.
22|−3 and +4 give 1, not 0.|The MSE is (9 + 16) / 2 = 12.5.
26|Its unit is squared.|It is a count without a unit.
27|The error is 44 − 50 = −6.|20 is the bias. The weight is 2.5.|The label is the real value 44.
28|Those are the labels.
30|It is found during the training.|2 × 50 + 30 = 130, so 130 thousand.
30~1|The slope is 0.5. 2 is the bias.
30~3|12 × 10 + 30 = 150.|The weight 12 is positive, so more warmth means more.
30~4|Training makes them small.|The inputs keep their names.|This has nothing to do with the model.
32~4|A larger error is worse.|0 would be perfect.
27~1|The bias is 10. 1.5 is the weight.
14~1|Each prediction is wrong by 6.|All squares are 36, so the MSE is 36.
14~2|Squares are never negative.|Without data there would be no errors at all.
19~2|That is the MSE. The root brings the unit back.|It is a distance in AZN, not a share.|It has the unit of the prices.`);
WYA("nn",`0|The order of the inputs stays the same.|Small inputs count too, only with their weight.|A neuron only calculates. It uses no database.
1|That is the function tanh.|It is never larger than 1. You must multiply by 100 for percent.|It has two limits: 0 and 1.
3|The disk is not a part of the GPU. The number of cores counts.|They only calculate numbers.
4|Nobody could write so many rules. It learns from text.
5|It looks at all words at once.|It compares words. It knows nothing about facts.
6|That happens for a very large negative number.|That is the value for z = 0.|The sigmoid never passes 1.
11|7 is 4 + 3. You must multiply: 3 × 4 = 12.
12|A transformer needs activations too, and attention.|Without them it can only draw straight lines.
13|It has no such table. It produces new text.|Attention sees all words of the input.
16|28 is only one side. All pixels are needed: 28 × 28.|One for each digit, so 10.
17|Training finds the weights. There are far too many for people.|The feedback changes the weights, not the screen.
18|They keep only patterns in their weights, no copy.
19|A stands on the left, so it comes second.|One comes after the other, from right to left.|For matrices the order usually matters.
20|Pictures are the input. The weights are inside the network.|Training finds them, not people.
21|It chooses likely words. It has no check for facts.
22|It returns small values, for example 0.27 for −1.|It returns about 0.73 for 1.|It only changes one number into another.
23|The sum is 3 − 2 = 1, and it is positive, so 1 stays.|It takes 2 away: 2 × −1.
27|Five outputs mean five classes, not five layers.|0.70 is only a high value, no proof.
28|It takes in all words at once.|It learned the patterns from text.
29|It builds the answer new, word by word.|It has no check for facts.
30|One core is even slower. There are only very many.|The texts are stored on disks, not in the GPU.
31|A token is often only a part of a word.
31~1|It was trained. It still can invent likely words.
31~3|It uses its weights, no list of true answers.|It answers alone.|A compiler does that with code.
27~1|0.5 is only the largest value. The other two together are as likely.|These are only the outputs. There are inputs and maybe hidden layers too.
4~1|It has no ready answers.|No person is involved.|It looks for likely words, not for the truth.
22~2|It returns values between, for example 0.73.|A function cannot make an answer true.|The weights stay as they are.`);
WYA("algo",`0|Only the last choice is undone. The rest stays.|A rule must always be kept.|The program decides alone.
1|That is regression: a number is predicted, no rules are kept.
2|That is what we choose on our own move.|Minimax expects a clever opponent, no chance.|It takes the lowest value. That can be any number.
3|The opponent will not give you 9. After A you get 3.|The opponent picks only one reply, so the sum means nothing.|The worst cases are 3 and 5.
5|Only the end of the game counts, not one square.
6|It uses only rules and choices.|That is the slow way: checking every full assignment.
10|The best score is 0, a draw. A win would be +1.
11|Time does not help. Every combination breaks a rule.
12|The value stays exactly the same.|The opponent has nothing to do with it.
13|It does not see what comes after 5 moves.
14|It goes back only one step.
15|That is regression.|That is image editing. No rules must be kept.
16|Then the plan would fail against a good player.|Minimax does not learn. It calculates.|It can be a person too.
17|The opponent will not allow the 9.|A guarantees only 1, B guarantees 4.
19|The rules forbid some of them.
21|It does not learn. It searches the tree.|It thinks about the reply of the opponent first.
22|There is only one queen in each row already.|Only the 8 squares of one row are tried.
23|3 − 4 = −1, but 2 − 5 = −3.|2 − 7 = −5, but it should be −3.|5 − 2 = 3. The sign is wrong.
24|The opponent will answer with 3, not with 9.|The opponent takes the lowest: 5.
24~4|It is made for two players against each other.|There it takes the lowest value for me.
25~1|Only the last number is erased.
25~2|A solution must keep all rules.|First the other choices must be tried.|Any value would break a rule here.
25~4|Rewards belong to reinforcement learning.|No number is predicted.
3~1|C guarantees only 2, B guarantees 4.|A guarantees only 1.|The opponent will not allow the best values.
3~2|Comparing numbers is exactly what it does.|It compares all moves first.|They are allowed. The opponent only prevents them.
14~2|It checks them after each step.|It often guesses wrong and goes back.|That would make it slower.`);
WYA("sdlc",`0|Planning comes first: is it worth it at all?|You must know the needs before you design.|Design comes after planning and analysis.
1|It starts the project, in the planning phase.|It is the output of the analysis phase.|It comes after the system is in use.
2|Technical asks: can we build it?|Organizational asks: will people use it?|A unit test checks a small piece of code.
3|That belongs to the analysis phase.
4|That belongs to the design phase.
5|The system works perfectly, so this was fine.|It is cheap, so this was fine.|Nobody uses it, so something was wrong.
6|That happens in the implementation phase.
9|There the system is only on paper.|There the team still asks what is needed.
10|It is the output of the design phase.|It is the output of the planning phase.
11|The team can build it, so this is fine.|The staff wants it, so this is fine.|It brings 60,000 but costs 100,000.
14|Planning happens before the system exists.|Design happens before the code is written.|That asks if the project is worth it, at the start.
15|2,000 talks take far more than a week.|You see what people do, not what they think.|It shows parts of a program, not opinions.
16|They test code, so they belong to implementation.
17|That is a typical reason for failure.
18|They would write the same answer again.|It shows how it should be, not how it is.|It shows the time plan of a project.
19|If the new one fails, there is nothing left. Too dangerous here.|With both systems you can compare every day.
20|New people must first learn, and they need more talks.|More people do not change the requirements.
22|The system already works without errors.|Drawings do not convince the users.
23|Code is written after the design.|Without a system there is nothing to train on.
24|Two systems cost more than one.|Then it could not run at the same time.|The errors differ. That is why comparing helps.
25|It has no influence on the success.
26|That is the system request, a short document at the start.|There is no code yet, so nothing can run.
28|That is the system specification, from the design phase.|That is the system request, from the planning phase.|That is the project plan, from the planning phase.
29|It is checked again later, when more is known.|It is done at the start by the analyst and the sponsor.
30|Without them nobody knows which program fits.|Installing and training belong to it.
31|That is decided in the planning phase.
34|A wish does not make an estimate exact.|It becomes more exact with time.
35|More work needs more money or time.|More work can even make it worse.
36|Planning gives the project plan. Nothing is installed yet.|The system request is the start of planning.
38|It is true for every kind of project.|Tests are needed to find mistakes early.
36~2|Planning gives the schedule and the budget.|There the system would already be built.|Analysis says what is needed, not how it is built exactly.
36~3|Planning comes before analysis.|Analysis comes before design.|Design cannot be the first step.
36~4|There the needs are collected.|There the project is started.|There the system is only described.
37~2|It asks what the system must do.|It asks how the system will work.|It builds the system.
37~3|It asks if the project is worth it.|It asks how the system will work.|It builds the system.
38~1|There is no program yet. Only the text is changed.
38~2|It has many documents, after each phase.|The order is very clear. That is a strength.
38~3|The time of the year has nothing to do with it.|Programmers write the code.|Printing has nothing to do with it.
38~4|They see it only near the end.|Late wishes are expensive here.
39~2|It works, so this was fine.|It is cheap, so this was fine.|Nobody uses it, so something was wrong.
39~3|The text names no technical problem.|The text says nothing about the users.|It costs more than it brings.
31~1|That is asked in the planning phase.
31~2|There the system is only described.|There the needs are collected.|There the project is started.
28~1|The system request starts the planning phase.
28~2|Planning gives the schedule and the budget.|Design gives exact tables and screens.|Implementation gives the finished system.
12~1|The specification comes last, after the design.|The request comes first.|The proposal comes before the specification.
12~2|It only says why the system is needed.|It holds the schedule and the budget.|It says who helps after the start.
6~1|That is asked in the planning phase.|That is asked during the implementation.
23~1|That is done in the planning phase.|That is done in the analysis phase.
23~2|Costs and benefits are compared first.|The users are asked before the design.|Drawing cannot be the first step.`);
WYA("roles",`0|The manager plans the daily work, but does not give the money.|The analyst studies the needs.|The tester looks for errors.
1|This person cares for servers and networks.|It decides about money and the way of the project.|This person writes the code.
2|That is the work of the programmers.|That is the work of the project manager.
3|That is the work of analysts and programmers.
4|The system changes nothing for this person.
5|In small teams one person often has several.|If they do not accept it, the project fails.
8|A tester only reports errors.|The budget belongs to the manager and the committee.
9|The SDLC says nothing about how many people are needed.|The sponsor gives money and support. That is enough.
10|The servers are fine here.|The program itself works.|The needs were not the problem, but the training.
12|A diagram has figures and ovals. This is one sentence.|A proposal is a long document after the analysis.|It says a wish, not a result of a test.
13|It explains the product to the users.
14|That is the work of the project manager.|That is the work of the testers.
15|A stakeholder is touched by the system or has an interest in it.
16|A role is a task in the project, not a contract.|Three testers share one role, for example.|A person with one job title can have several roles.
17|The servers are ready. The problem is fear.|People must want to use it too.
19|More servers do not change what people think.|A system that nobody uses is no success.
20|One person with one title can have several roles.
21|“Modern” means something different for each person.|Without a number nobody can check “fast”, and “beautiful” is taste.
22|That is daily work.|That is daily work of the project manager.
23|This person cares for servers and networks.|The sponsor gives money and support.|The tester looks for errors.
24|Many are outside the team, for example the users.|That is the sponsor. Most stakeholders do not pay.
23~1|This person prepares the people, not the machines.|The sponsor gives the money.|This person looks at the value for the firm.
23~3|That is the task of the change management analyst.|That is the task of the infrastructure analyst.
24~1|Everybody touched by the system counts.
24~3|The programmer writes the code.|The tester looks for errors.|A user can ask, but does not give the money.
24~4|The system changes nothing for this person.
21~1|“Easy” is not the same for everybody.|“Quickly” needs a number, for example 2 seconds.|Taste cannot be measured like this.
21~2|“Very” is still no number.|Nobody can check “as fast as possible”.|“Happy” cannot be measured with a clock.
9~1|Several people can share one role.|A role is a task in the project, not a title.
6~1|That is the task of the change management analyst.|That is the task of the sponsor.
6~2|This person looks at the people.|This person looks at the value for the firm.|The sponsor gives the money.
17~1|The technology works. The people were not prepared.|A compiler is a program that translates code.|The network has nothing to do with the paper lists.
17~2|A surprise makes people more afraid.|People need answers to their questions.`);
WYA("meth",`0|Agile is good when much changes.|An MVP tests an unsure idea with real customers.|Scrum is agile, so also for changing wishes.
1|Agile changes the plan when something new is learned.
2|That is system prototyping.|It is only a model for questions.
3|Waterfall would build everything first.|A throwaway prototype is not used by real customers.|JAD is a workshop to collect requirements.
4|It has many documents.|It was often used for large ones.
5|Users take part all the time.
6|They watch it, because they are responsible too.|Testing is done by machines and more often.
10|There the prototype would grow into the final system.|An MVP is used by real customers with real data.|In waterfall there is no quick model first.
11|It really works, only with few functions.
12|That is a reason for agile.
14|It is the other way around: change is valued more.
15|A meeting alone changes nothing.|It demands working software and contact with customers.
16|Most earn far less than the average.|There most values lie near the middle. Here they do not.
17|They see small results all the time.
18|It is the opposite: agile needs users all the time.
19|Agile teams write only few documents.|Users see results in every sprint.|Changes are cheap in agile.
20|The prototype helps to find them.|A prototype is no waterfall.
21|It has a document after each phase.
22|That is an MVP.|That is system prototyping.
23|A drawing cannot be used.|That is a full product, not a minimum.|It has no use for a customer.
24|Agile designs small parts step by step.|They show that the team listens.
26|Real reactions are the purpose. Perfect takes too long.|That costs a lot before anybody has said yes.|An idea can be tested without it.
27|That is system prototyping.|Building something first and deleting it costs time.
28|Agile is made for changing requirements.|That is the waterfall way.
29|They are expensive in waterfall.|They see it only near the end.
30|That is exactly the value of agile.|People and talks are valued in agile.
31|The reaction is the reason for the release.|Customers really use it.|Only the most important one is needed.
32|That is a reason for agile.|Then an agile way or a prototype fits better.
33|In DevOps the same team stays responsible.
31~1|It has only the most important ones.|Often it is only a model.
31~3|An MVP really works and is used by customers.|It has no functions yet.|A backup is a copy of data.
31~4|It needs them, because they show if the idea is good.|It has fewer functions.
32~1|That is a reason for waterfall.|That is the waterfall way.
32~4|They are a reason for it.|They are fixed in a contract.
33~1|It is about how people work together, not about one program.
33~2|It is a way of working, no language.|It is no job title.|It goes on during the whole life of the system.
33~3|The word is short for development and operations.|Ops stands for the people who run the system.|It has nothing to do with design.
33~4|In DevOps they get this news at once.|DevOps releases small changes often.
34~1|That asks if a project is worth it.|That looks for patterns in data.|No customer is involved here.
34~2|It is joined often, for example each day.|People still check what machines cannot see.
34~3|Then the difference becomes even larger.|Then the errors stay hidden.|Then joining becomes harder.
29~1|The order is very clear.|It has many documents.
29~2|XP is good when requirements change.|There are no open questions, so no model is needed.|The contract demands documents and phases.
9~1|They work on the same program.|Both work at the same time.|One types, the other one thinks and checks.
9~2|Waterfall is about phases, not about pairs.|That asks if a project is worth it.|That removes repeated data from tables.
11~1|Real customers use it, and it is not deleted.|Only the most important function is needed.
22~1|That is system prototyping.|It is used when the wishes are unclear.
22~2|The paper is thrown away.|Their opinion is the purpose.|Tests of the real system are still needed.
23~1|An MVP has only the most important function.|Contact with customers is the purpose.|It wants a product, not paper.
23~2|A logo cannot be used.|A plan cannot be used, and 200 functions are too many.|That is the full product.`);
WYA("test",`0|Integration checks how several parts work together.|System checks the whole program.|Acceptance is done by the users.
1|A unit test checks one small part, not everything again.|Acceptance is done by the users at the end.|Integration checks if parts fit together.
2|That is unit testing.|It comes last, after all other levels.
3|It shows classes and their connections, not time.|It shows tables of a database.|It shows who can do what, without an order.
4|That is a sequence diagram.|That is a network plan.
5|You cannot test the whole system before its parts.|Single parts come before their connection.|That is the order from the largest to the smallest.
9|Each module alone is right, so its unit test passes.|Users would find it too, but much later.|That repeats old tests after a change.
10|Each function works as it was written. The idea was wrong.
11|It shows structure. It counts no errors.
13|extend is for something that happens only sometimes.|That means a special kind of something.|That is about parts of a whole in a class diagram.
14|That is the direction of include.|The arrow shows who depends on whom.|Actors are connected with a simple line.
15|That is the plus sign.|It has nothing to do with the number.|That is the sign #, protected.
16|The rooms disappear with the house, so it is stronger: composition.|A player is not a kind of team.
17|That would be 1.|That would be 0..1.|The star means no upper limit.
18|They stand outside. Only the use cases are inside.
19|Tests can only find errors. They cannot prove that there are none.
20|That is a unit test.|That is acceptance testing.|That is a test of the whole system.
21|That is a class diagram.|That is an ER diagram.
22|That is unit testing.|Users only do their normal work with it.
24|The requirements are needed to compare with.|They are about the whole product.
25|They already pass. Repeating shows nothing new.|It can be tested with test data.|They only checked the parts alone.
26|That is something the system does, so it is functional.
27|Only the general class gives its attributes to the special ones.|That is a sequence diagram.
28|That is a class diagram.|That is in the project plan.
29|Each module alone is right, so its own test passes.|Testers can find it before.|They were right, but they did not look at the connection.
31|It shows structure, no order.|It shows who can do what, no order.|It shows tables.
32|That is a sequence diagram.|That is a class diagram.
29~1|They can pass, because each part alone is right.|Good parts can still not fit together.
29~3|Here two parts are tested together.|Here the team tests, not the customer.|That asks if people can use it easily.
30~1|That is regression in machine learning. Only the word is the same.
30~3|There are new tests too.|They worked before.|Tests protect the customer from new errors.
30~4|They are repeated after every change.|They test above all the old ones.
31~2|That is a class diagram.|That is a use case diagram.|That is an ER diagram.
31~3|It shows no order in time.|It shows no order in time.|It shows tables.
31~4|The place says nothing about importance.|It shows the order, not the speed.|The vertical lines show that, not the height.
32~1|There is no order in time in it.
32~3|It shows messages in time.|It shows actors and what they can do.|It shows a network and is no UML diagram.
32~4|It is a person, so an actor.|It is a person, so an actor.
25~1|A unit test of this function finds it.|One look at the screen shows it.|A unit test of this function finds it.
2~2|Integration comes before the system test.|The parts are tested first, alone.|Acceptance comes last.
4~1|Methods are actions, for example drive().|Messages belong to a sequence diagram.|Actors belong to a use case diagram.
4~2|It shows messages in time.|It shows what users can do.|It shows cables and devices.
22~1|The functions are right. The way of working is wrong.|Compiling only translates the code.|The parts fit together well.
22~2|This person does not know the daily work of the users.|It only translates code.|The provider only brings the Internet.`);
WYA("eth",`0|There was no virus. A rubber part failed.|A material failed, no data.|There was enough fuel. It burned at the wrong place.
1|They wanted to wait. They warned.
2|That view looks at rules, not at numbers.|That is a way to conclude from examples.|That is about a bad side effect of a good act.
3|That view would count the lives.|That view looks for the greatest use for most people.|That means getting used to a danger.
4|The Second Law ends where a human would be harmed.|Nothing demands that.|That stands in no law.
5|His stories show how they fail.
6|Safety and honesty come before a deadline.
9|They had data and warned because of the cold.|They get hard in the cold and close badly.
10|Protecting itself is only the Third Law, the weakest.|The laws say nothing about that.
11|That means getting used to a danger.|That is one part whose failure stops everything.|That is about a robot that protects itself.
13|It did much more than the law asked.|The name stayed.|They were taken away and destroyed.
14|It counts lives, so it could allow both.
15|His stories show the opposite.|They often want to help, and that goes wrong.
16|It gave wrong results.
17|It comes after the public good.|An order does not make harm right.|Speed is never more important than people.
18|That is a decision about tools, not an ethical principle.
19|Without the knowledge you could harm patients.|Hiding a risk is dishonest.
20|Everybody has their own responsibility.
21|It is for all computing professionals.|They are meant seriously, for everybody.
22|Harm without intention must be repaired too.|Hiding it is dishonest and makes it worse.
23|It is a warning, not a wish.|Nobody can prove the future.
24|That is the view of rules.|Here only the result counts.
25|That is the opposite: the warning is taken seriously.|That has nothing to do with a warning.
26|An order does not remove your own responsibility.
27|Everybody who knows it is responsible.|A risk exists before the accident.|Then users could already be harmed.
29|There was damage on earlier flights.
30|No proof of danger is no proof of safety.|They were only lucky.
31|That is consequentialism.|People who build and use it are responsible.
32|The code does exactly what it was told.|A faster server would only do the same faster.
33|That is the old goal with the old problem.|Then nobody could correct errors.
34|A gift can change the decision. That is a conflict of interest.
35|They do this perfectly. Values are the hard part.|Rules help. They only do not decide everything.
36|Time does not repair the cause.|It was only luck until now.|A strict rule would demand to write it down.
37|That is consequentialism.|His laws are about robots.
38|That is dishonest and dangerous.|The builder is responsible for the work.
39|It is a guide for a profession, no law.
36~2|Safety comes before the plan.|They must say them clearly.
36~3|It was only luck until now.|Cracks only become larger.
36~4|Then a real danger stays invisible.|Then it is too late.|Then the mistake becomes a habit for all.
37~2|B looks at the result: a life was saved.
37~4|That is a rule, so deontological.|That is a rule, so deontological.
38~1|Then users could be harmed.|That would help criminals.
38~2|That is not honest, nobody knows it.|The first complaint could be a dead patient.
38~3|The users would go on being cheated.|That breaks privacy too.
38~4|Hiding a danger can harm people.|The developers wrote the code.
39~1|It comes after the public.|It comes after the public.|Speed is never more important than people.
39~2|It is for everybody in the profession.|The Code asks to name the author.
39~4|That is a lie.|That hides whose work it is.|Code has an author and often a license.
29~1|It was known from earlier flights.|Cold makes rubber harder.
34~1|That is honest and fits the Code.|That is good work and fits the Code.
34~2|The numbers are no ranking for each case.|Doing nothing can harm too.|The Code is no algorithm. A person must think.
2~1|That view looks only at the result.|That is a way to conclude from examples.|That is a fallacy about a chain of bad steps.
2~2|That is a duty, so deontological.|That is a rule, so deontological.
12~1|It works very well. The goal is wrong.|Then it would spill even more.
12~2|Speed has nothing to do with it.|That is only the everyday meaning of the word.|That is about text design.
26~1|An order does not make it right.|It is for all computing professionals.|You must tell the users of a danger without being asked.
26~2|It is written in normal language.|That is what an algorithm would do.|That describes an algorithm.`);
WYA("logic",`0|Induction goes from single cases to a rule. Here it is the other way.|The argument is correct. A fallacy is a mistake.
1|Deduction would be certain. Here it is only probable.|An axiom is a starting point without a proof.|That means changing the words of the other person.
2|Only the need for a login is sure, not the security.|The form is wrong: it goes backwards.
3|The next one can still be black.
4|That would change her words. Here she is attacked.|That gives only two options.|That is a chain of bad steps.
5|Nobody is attacked here.|No famous person is named.|Nobody's words are changed.
6|If a premise is false, the conclusion can be false too.
9|Other mails can have strange links too.|There are no two options here.
10|Only some are old, so X can be new.|Other things have ports too, for example a router.
11|The next run can still crash.|Mathematical induction is a proof. This is only experience.
13|Saving paper is not the purpose.|The premises must still be checked.
14|The word is allowed. It is only not exact.|It is a demand, no conclusion.
15|The man could have it too.|We could have it too.
16|Speed was not the question.|They did prove it, after many pages.
17|Speed does not help to understand a word.|The problem is already in the First Law.
18|That goes from cases to the future: induction.|That is an opinion, no conclusion.
19|The next case can still be different.|An axiom starts a proof, not an observation.
20|That is a false dilemma.|That changes the words: a straw man.|That attacks the content, so it is fair.
21|Other apps can be tested too.|It says all approved ones are tested, not only these.
23|The machine is no bird, so it proves nothing against birds.|A good rule is not enough. The step backwards is wrong.|True premises do not help if the form is wrong.
24|It moves in a circle, so it proves nothing.|The future can still be different.
25|That is a probable explanation from signs.|That goes from the past to the future: induction.
26|Age decides nothing. Both start from their own axioms.|Both are free of contradictions.|A proof depends only on the axioms.
27|The form is fine, but the first premise is false.|It goes from a rule to a case: deduction.
28|Nobody can show that no hidden reason exists.|“Some day” never ends, so it can never be false.
30|Facts are used in both. The step to the future is not certain.|The sixth Monday can be different.
30~1|The word “always” in the rule makes it certain.
30~3|That is induction from ten cases.|That is induction from three cases.|“Most” leaves room for exceptions.
30~4|The next printer can be bad.|It goes from cases to a rule: induction.
31~1|That is a reason about money, so it is fair.|That is a reason from a fact, so it is fair.
31~2|That would change the words of the other person.|That gives only two options.|That uses the conclusion as a reason.
31~3|There are no numbers in it.|Shoes prove nothing about a budget.|A circle would use the conclusion as a reason.
31~4|Nobody is attacked here.|That is an invented answer of an AI.|That is about numbers or about tests.
29~1|That was Karl Popper, in the 20th century.|He lived more than 2,000 years before it.
29~2|Letters are enough, because the form is what counts.|It is certain if the premises are true.|The person plays no role.
6~1|All A are B, C is A, so C is B: that is correct.|It goes from a rule to a case: deduction.
6~2|“Some day” never ends, so it cannot be refuted.|Nobody could ever notice the opposite.
5~1|These are really all the options.|That attacks the person.
5~2|That attacks the person.|Many people can be wrong.|That is a slippery slope.
18~1|From a rule to a case: deduction.|From a rule to a case: deduction.
18~2|“All” allows no exception.|It must be true if both sentences are true.|The two sentences are enough.
20~1|There are no two options here.|There is no chain of bad steps.|The conclusion is not used as a reason.`);
WYA("sec",`0|Spyware watches in secret. It asks for nothing.|A worm copies itself through the network.|Phishing is a false message that wants your data.
1|A worm needs no user to start it.|That floods a server until it stops.|That uses a wrong letter in a web address.
2|Brute force guesses. Here the passwords are already known.
3|It floods a server, no person.|It uses holes in software.
4|A second factor protects the manager too.|You can still type a password on a false page.
5|If one site leaks it, all accounts are open.
6|The name has nothing to do with the files.|That is an attack with hidden buttons.|Speed does not bring files back.
10|There leaked passwords are tried on other sites.|A worm spreads by itself, without a mail to you.
11|It only protects the way, not the login.|The attackers know the password, so a name does not help.
12|Spyware watches. It destroys nothing.|That is a group of infected computers.|That is an attack with hidden buttons.
13|Nobody guesses passwords here.|No server is flooded here.
15|It is the other way around.|It works on every connected device.|One needs a file, the other one does not.
16|Phishing cheats a person. Here the database is cheated.|That secretly uses your computer to make coins.|That floods a server until it stops.
17|It can be very small.|It wants to stay as long as possible.
18|They used the real update.|Nobody guessed a password.
19|That uses hidden buttons, no leaked password.
21|That uses a wrong letter in a web address.|That uses hidden buttons on a page.
22|That puts commands into a form field.
23|Both are something you know.|Both are something you know.|Both are something you know.
25|They are usually short, and length is not the point.|A PIN or a password is still used with it.
26|Most people remember it. The problem is that others find it.|Biometric data is a fingerprint or a face.
27|It protects data on its way, not on the disk.|It looks for harmful programs. A thief just takes out the disk.
28|The sender can be faked, and the link can be false.|A criminal would simply say yes.
29|That is a worm.|It can have any size.
30|Both are something you know.|Both are something you know.
31|That is a denial-of-service attack.
32|A thief can use the account.|Encryption protects the way, not the truth.
34|It does not copy itself. The user installed it.|The user did not know what it does.
35|That would mean that technology is bad in itself.|Security needs good work, not only good wishes.
36|It can: who opens it has all passwords.|It makes it much safer.
37|Both are in the same place, so one event hits both.
38|Usually they do not even know it.|No password is tried here.|The server is only too busy.
39|If one site leaks it, all accounts are open.
40|The thief simply tries the same password there.
40~1|One leak then opens all accounts.
40~3|An old password works as long as it is not changed.|Design stops no thief.|The account can be opened without the user.
40~4|It is the opposite: each site gets its own.|That is the work of an antivirus program.|That is the work of a backup program.
41~1|The files are already locked.|Speed does not open locked files.|Criminals often send no key.
41~2|If the disk breaks, both are gone.|New files are missing in an old backup.
41~3|It disappears together with the laptop.|It is stolen or encrypted with the laptop.|A shortcut only points to the file.
38~2|Nobody reads secret data here.|No data is changed here.|Nobody pretends to be somebody else.
4~1|If one of them leaks, everything is open.|Then somebody else can open everything.
12~1|It locks files and demands money.|It destroys data.|That is a group of infected computers.
12~2|It watches in secret and often makes it slower.|The data is gone for ever.
32~1|The account can be stolen or faked.|A text alone can cheat you too.`);
WYA("soc",`0|That is bandwidth.|That is security. It is only one tool for privacy.|That has nothing to do with personal data.
1|That is about people with and without access to technology.|That is a false message that wants your data.|That means collecting as little as possible.
2|That is a violation of privacy.
3|It means that some people have no good access to technology.
4|The users could be harmed.
7|Encryption does not make the sale fair.|The digital divide is about access to technology.
8|Here the server is the target.|Here the database is the target.
9|The app needs only the address of the order.|Nobody needs sound for a delivery.|The food comes also without it.
11|The friends were included too.|Likes and more were taken as well.|Much of it was not public.
12|That is a word from the CAP theorem.
13|The people must still agree.|The people inside can still misuse it.
14|That is correct and hurts nobody.|That is the digital divide, no algorithm.
15|Compression keeps all data. Less should be collected.|Needed data is allowed.|Only the stated purpose is allowed.
16|Free does not mean without rules.
18|A lamp needs only the light.|The price changes nothing about the rules.
19|It learned from unfair examples and repeats them.|Other data, such as the address, can still show the group.
20|It repeats the pattern of the data, without any feeling.|The same unfair examples stay in it.
20~1|The old people would still be missing.
20~3|It learns from the data, and the data was one-sided.|Then only nobody would see it.
21~1|That is only a choice of programs.|That shows good access, not a missing one.
21~2|People without Internet would lose even more.|Then fewer people could pay for it.
21~3|No algorithm decides here.|That means getting used to breaking rules.|That is two transactions waiting for each other.
21~4|Skills are a part of it too.|They have good Internet already. The skill is missing.
18~1|A calculator needs no contacts.|“For later” is no clear purpose.
18~2|Nobody reads very long texts.|The person must choose actively.
9~1|Music plays without contacts.|Music plays at any place.|Music plays without your messages.
9~2|A letter by email needs no passport.|It has nothing to do with a newsletter.|It has nothing to do with a newsletter.
16~1|Only you can agree for your data.|The app takes much more than it needs.
16~2|Space is no reason to collect data.|The color has nothing to do with data.|That would break the trust of the users.`);
WYA("info",`0|Nobody knows what the numbers mean, so it is not yet information.|Knowledge tells you what to do.|A system has parts that work together.
1|The input is the water that comes in.|The process is the pumping.|The output is the full tank.
2|A desk does not work with information.
3|You can have information and still not know what to do.|Without context a number means nothing.
6|Only a number. Degrees, percent or manat?|Only numbers without a meaning.
7|Water still comes in.|The tank is still filled. It only does not stop.
8|It works with the data it gets, also with wrong data.|That is the job of a database.
10|The middle value stays 700.|One very high salary pulls it up.
11|Many people can answer. They are only the wrong selection.|They are a classic part of statistics.
12|Almost every solution has a price: money, time or weight.
13|Both numbers can be right. The groups have different sizes.|B is better in both groups.
15|You do believe that it is 3:15.|You were only lucky. A good reason is missing.
16|It was found when much of it was already in the bridge.|No new bridge was needed.
17|Nobody knows what the numbers mean.|Without a title there is no context.
18|That is the input.|A sensor or a float can give it too.|It keeps the system going well.
19|Both can be right, because the groups have different sizes.|Here the total hides the differences between the groups.
21|Then there would be no feedback.|The word only sounds like “cyber”. It is about control.
22|They carry the load when one fails.|One can fail, and the bridge still stands.|All its parts share the load.
23|That was Tim Berners-Lee. Cerf worked on TCP/IP.|That was Codd. Brooks wrote about projects.
24|The machine was never finished, and it was Babbage's design.|It was a mechanical machine with wheels.
25|That was Grace Hopper.|That was John von Neumann.
28|He warned that this makes it even later.|He did not. He wrote about the problems of large projects.|He is known for his book, not for this.
29|That is a compiler.|That is the relational model.
30|The Turing machine (1936) is older than the relational model (1970).|The Analytical Engine is about 100 years older.|The relational model (1970) is older than the Web (1989).
32|He worked on TCP/IP, so on networks.
33|There are no partial points here.|You cannot go back in this exam.
35|Explaining nature is science.|An engineer builds for people, so it must be useful.
36|Almost every choice has a disadvantage.|It shows the opposite: weight is a limit.
37|Only numbers without a meaning.|Only a code without an explanation.
39|10 is the mean. The value in the middle is 2.|42 pulls it up strongly.
41|The goal is to fill the tank.|It stops the pump.|Water and power come in.
43|They are outside. They belong to the environment.
44|Paper and people are enough.|People, data, rules and hardware belong to it too.
45|It is a society of computing professionals.|Nobody decides that alone.
33~1|There are no partial points, so one wrong tick costs all.|It makes the whole answer wrong.
33~2|Empty is surely zero. A try can bring something.|You see each question only once.
33~3|C is missing, so no point.|B is wrong, so no point.|B and D are wrong, so no point.
33~4|There can be several right ones.|One wrong tick already costs the point.|Then you surely get nothing.
35~1|It asks for a reason in nature: science.|It asks for a reason in nature: science.
35~3|It wants to build something: engineering.|It looks for a good and cheap solution: engineering.|It is about time and a plan: engineering.
35~4|Beauty is nice, but no limit for a building.
36~1|Often you must give up something.|It saves fuel. It only costs more.
36~3|It is safer, but slower.|Often more of one means less of the other.
36~4|Nothing got worse, so nothing was given up.|That is only one property.|Nothing is won or lost here.
37~1|It says what, when and where: information.|It compares two years: information.
37~2|The numbers stay. Only the understanding differs.|It depends on what the reader knows.
37~3|That is still only the number.|These are only more numbers.|That describes the sign, not its meaning.
37~4|A code without an explanation.|Only signs without a meaning.
38~2|The advice comes last. It needs the information.|The advice is the most useful form, so it is last.|First the number needs a meaning, then the advice.
38~4|More space changes nothing about the meaning.|Speed changes nothing about the meaning.|More digits are only more exact data.
39~1|The mode is the most frequent value: 5.
39~2|They come from the same group again.|It cannot show people who were never asked.
39~3|Nine of ten earn only 1,000.|The middle value is 1,000, because nine people earn that.
39~4|100% is a number. The selection is the problem.|The length changes nothing.|No calculation can add the missing people.
41~1|People use it all the time.|The teacher explains again because of it.
41~2|The lamp does not react to anything.|There is no answer that comes back.
41~3|It strikes in any case and does not react.|It does not react to its result.
41~4|The color is not measured.|The wall only stands there. Its distance is measured.|The price controls nothing.
43~1|The new computers are there.|The new programs are there.|The programs can store the data.
43~2|It is outside, so a part of the environment.
43~3|The cash desk is there.|The program is there.|Nothing is said about missing power.
43~4|The cashier belongs to people.|A cable is hardware.
44~1|There is no computer in it.|Adding the numbers is processing.
44~2|They work inside it every day.|They are needed in both cases.
44~3|People used paper for this for centuries.|People, data, programs and rules belong to it too.|Data is what they work with.
44~4|Data and rules stay as bad as before.|New computers are still a part of it.|Only people can correct it.
31~1|Speed of a machine is not the question. It honors people.|That is the Turing test.|Most winners work in computer science.
29~2|It does not react to anything.|A text does not control itself.|A box does nothing with a result.
5~1|That is a question for literature.|That is a question about HTML.|That is a question about databases.
3~1|That is only data.|That is information. It does not yet say what to do.|That is only data.
3~2|Nobody even knows what it measures.|It could be degrees, kilos or a shoe size.
20~1|Only a number.|Only numbers without a meaning.
20~2|It calculates, but it does not know the meaning.|It protects, but it does not explain.|They are only more data.
19~1|Both can be right, because the groups have different sizes.|The text says that A is better in each group.|A total can hide important differences.
45~2|IEEE is a different society, for engineers.|The W3C makes standards for the Web.|There is no Nobel Prize for computing.
45~3|People only compare it with the Nobel Prize. It is a different prize.|Turing died in 1954. The award only has his name.`);
WYA("bin",`3|You must double five times: 2, 4, 8, 16, 32.|25 is 5 × 5, but you need 2 to the power of 5.|That is the number of bits.
4|That is −5: −8 + 2 + 1.|That is −4: −8 + 4.|That is +3.
5|The largest is 011 = 3. 100 already means −4.
6|They have only two values.|Every computer needs electricity.
11|The largest number in 4 bits is 7.|The bits are 1000, not 0000.
12|They use all bits, like the others.|That is a different method, floating point.
14|The first bit already shows it.|There is only one zero, for all.
15|In hexadecimal it is 16 + 2 = 18.
16|Every old pattern can now have a 0 or a 1 in front, so it doubles.|32 patterns start at 0, so the last one is 31.
19|The size is 00, so it means −0.|It needs extra steps. That is why two's complement won.
20|It knows only 0 and 1.|3.6 V is still more than 3 V.
21|Without a sign it is 4 + 1 = 5.
22|They can: 1 in front means minus.|It works with any number of bits.
23|This sum is right here: −1. The two zeros are the problem.|It does: 1 means negative.
24|It uses every pattern, so 16.|It has two zeros, so only 15.
25|−3 is 1101. 1100 is −8 + 4 = −4.
26|1111 is only the first step. Then 1 is added.|The result is right. The lost bit does no harm.
29|It holds a limited number of values.|Records and old tapes were analog.
32|Each new bit doubles it.|0 is one of the 256, so the largest is 255.
33|It has 16: from 0 to F.|The last one is F.
38|7 + 1 = 8, and 8 still fits.|10 + 5 = 15, and 15 just fits.
40|Without a sign the largest is 15 with 4 bits, here only 7.|The first bit shows it.
41|For negative numbers it is always 1.
29~1|It has a fixed number of bits.|Strong noise can disturb them too.
29~2|Separate rounded values are digital.|44,100 per second is a clear number.
29~3|The receiver throws it away.|They need a way too, a cable or radio.|The message is made of bits.
29~4|Analog devices use electricity as well.|That is digital.
30~1|The liquid can stand at any height: analog.|It can stand at any place: analog.
30~4|You count people one by one: separate steps.|Whole numbers: separate steps.
32~1|2 bits more means times 4, not plus 2.|That would be one bit more.
33~1|The value depends on the base.
33~3|G is no hexadecimal digit. The last one is F.|H is no hexadecimal digit.
33~4|The bits in the memory are the same.|It calculates in binary.|It has 16, binary has 2.
38~1|The digits must be counted in binary: 35 needs 6 bits.|The size of the cell is fixed.
38~3|255 is the largest number, so it just fits.|200 is smaller than 255, so it fits.
40~1|The largest number is 127.|The smallest number is −128.
40~2|Odd numbers end with 1. The first bit is the sign.|It is negative, so smaller than 0.
40~4|That would give 42.|Nothing is multiplied here.|That would take many steps. It adds only once.
19~1|They use all bits, like the others.|It has the same number of patterns, only one zero less.
16~1|4 more bits give 16 times as many.|1 more bit gives only two times as many.|That would be 4,096 times as many.
41~3|It is the other way around.|One pattern has only one value in one method.|Both are right, each in its own method.`);
WYA("gates",`0|One 1 is enough for OR.|XOR gives 0 for two ones.|NOT has only one input.
1|XOR wants different inputs.|NOT turns the 1 into a 0.
3|1 + 1 has the sum 0, but OR would give 1.|The carry needs both inputs.
4|It says nothing like that. It counts transistors.
7|That is NOT (A OR B). With A = 1, B = 0 they differ.|With A = 0, B = 0 it gives 0, but it should be 1.
8|OR gives 1, XOR gives 0.
9|The transistor is the youngest.|Relays were used before tubes.|Tubes were used before transistors.
11|It switches electricity, so it needs it.
12|It is normal light with more energy.|Everybody wanted it, for white light and screens.
13|Then it would give 0. That is AND.|For two ones OR gives 1 and XOR gives 0.
14|Then OR gives 0.
15|At night the second condition is false.|“And” needs both.|The card must be valid too.
17|That is not enough. Both must be 1.|1 + 1 = 10, so the sum is 0 and the carry is 1.
18|That is 1 for equal inputs, the opposite of XOR.|That is 1 only for 0 and 0.|For 0 and 0 it gives 1, XOR gives 0.
20|Then “rain and cold” is true, so its opposite is false.
21|It is only an observation.|It is about the number of transistors.
22|A gate is made of transistors.|Transistors are the smallest.|That is from the largest to the smallest.
23|Both give 0.|Both give 1.|Both give 1.
25|Then XOR gives 0.
26|That was Tim Berners-Lee.
19~4|Each old row is needed twice, with 0 and with 1.|A new input needs new rows.|It does not grow by a fixed number.
20~1|One open thing makes the inner sentence true.|One open thing makes the inner sentence true.|Then the inner sentence is surely true.
20~2|That is NOT (A OR B).|For A = 0, B = 0 they are different.|A = 1, B = 0 gives 0, but it should be 1.
20~3|That is NOT (A AND B).|That is 1 for two ones, but NOT OR gives 0 there.|A = 1, B = 1 gives 1, but it should be 0.
20~4|One condition is missing: being on time.|One condition is missing: the ticket.|Both conditions are missing.
21~2|It never was a law of nature.|They work as before.
21~4|It is not about prices.|People made it happen. Nature forces nothing.|It is not about programs.
22~2|It is the other way around.|A processor has millions of gates.
22~3|It can hold at most one bit.|That is the work of a compiler.|That is the work of a fan.
18~1|That is XOR: true when they are different.|1 and 0 also gives 1.|1 and 0 also gives 1.
18~2|B is 0, so AND gives 0.
1~1|Both are 0, so OR gives 0.|They are equal, so XOR gives 0.
1~2|B is 0, so AND gives 0.|A is 1, so NOT A is 0.
3~1|1 + 0 = 1, so the sum is 1.|The carry needs two ones.|1 + 0 is not 0.
16~2|OR gives 1, so NOT gives 0.|OR gives 1, so NOT gives 0.|OR gives 1, so NOT gives 0.
25~2|This changes nothing: it is still OR.|This changes nothing: it is still OR.|Then 0 and 0 would give 1.
26~3|He made the algebra of true and false, much later.|He described what a machine can compute.|He founded cybernetics.`);
WYA("hw",`0|It directs the work, but does not calculate.|It holds the next address.|It only stores data close to the CPU.
1|It must be fetched before it can be decoded.|It cannot execute what it has not fetched.|Storing is the last step.
2|That was before. Here you load a new program.|It is the base of normal CPUs.
3|One long chain needs a strong CPU core.|That is the work of a disk.
4|Some need several cycles, and some run together.
7|The work per cycle, cores and cache count too.
8|Many equal small steps: that is work for a GPU.|Many equal small steps: that is work for a GPU.
10|That means a faster clock than planned.|That means keeping data close to the CPU.|That uses the disk as extra RAM.
11|The color has no influence.
12|The wrong work is deleted, so the result stays right.|Most guesses are right, so it is faster.
13|These steps must wait for each other.|It has many different decisions: work for a CPU.
14|One memory for both is the main idea.
15|That was Charles Babbage. Knuth wrote books about algorithms.
16|That is the ALU.|That is the disk.
17|Each step must wait, so more cores do not help.|That is taste, no calculation.
18|All the pictures before it can be edited in parallel.|The saving at the end does not become faster.
19|The work per cycle counts too.
20|It can simply be loaded anew.|Only the processor can run it.|The same memory is the idea.
22|One is faster, so the clocks can differ too.|The same instruction set needs no translation.
23|The width of the data says nothing about the clock.|The width of the data says nothing about the cores.
24|That is the accumulator. It holds an address.|Registers are inside the CPU.
25|It can load any program.|Memory and ALU are two different parts.
27|That is the ALU.|Comparing is the work of the ALU.
29|Cores, cache and the work per cycle can change that.
31|Each step must wait: work for a CPU.|That is the operating system on the CPU.
32|Both calculate. Data is stored in memory.|It can. It is only slower with them.|The operating system runs on the CPU.
33|It holds the current instruction itself.|It holds one address.
25~1|One processor runs all programs.|The ALU only calculates.|The screen only shows.
25~3|A photo is only data. It is not executed.|One memory holds both.|Nobody changes wires any more.
25~4|A screen does not change the task.|A printer does not change the task.|A cable does not change the task.
26~1|That is the Harvard architecture.
26~2|It has one way to the memory, so one by one.|The program runs by itself.|It goes forward, except at jumps.
26~3|The screen has nothing to do with it.|Every running program lies in memory.|The control unit is a fixed part of it.
26~4|It fits: it directs the work.|It fits: both belong to it.|It fits: programs lie in memory.
27~2|First it must be fetched.|Executing is the third step.|Storing is the last step.
27~3|It directs, but does not calculate.|It only stores files.|It holds the next address.
27~4|They hold very little, and only while power is on.|That is the work of the ALU.
28~1|Registers are inside the CPU, so faster than the cache.|The cache is faster than the RAM.|The RAM is only the third.
28~3|It is much too slow and too far away.|The ROM holds only the start program.|It only sends and receives data.
29~1|One chain cannot use 8 cores.|Work that can be divided runs better on 8 cores.
29~2|It only shows more.|The name has no influence.
29~3|It uses only one core, before and after.|The other 15 cores have nothing to do.|One core is enough, and there are 16.
29~4|The work per cycle counts too.|One does more in each cycle.
31~1|Equal small steps are work for a GPU.|Equal small steps are work for a GPU.
31~3|A small single task needs no GPU.|Nothing is calculated here.
31~4|It calculates very well, only many things at once.|The number is not the problem.|It has thousands of cores.
32~1|Their memory is empty without power.|They only calculate numbers.|The computer still needs its RAM.
32~2|Only programs that use it.|It calculates. The disk stores.
32~3|The CPU is the professor: few but strong cores.|The RAM only stores.|A compiler translates programs.
32~4|It cannot run the operating system.|It can do every kind of task.
24~2|It holds only an address.|It already has this one. The next is 21.
1~1|Fetching comes before decoding.|First it must be executed.|It goes on with the next step.
2~1|It needs even more, because programs lie there too.|It still does the calculations.|One computer can now run all programs.
2~2|It arrives, only later.|It can still be written.|It calculates, only with pauses.
17~1|Equal small steps are work for a GPU.|Equal small steps are work for a GPU.|Equal small steps are work for a GPU.
17~2|Each fence can be painted at any time.|A hundred work at the same time.|They are equal. That is why it works.
33~2|The RAM is outside the CPU.|The SSD only stores files.|That is a program, not a place in the hardware.
33~3|It holds the result of a calculation.|It holds the current instruction, not an address.|It keeps copies of data.`);
WYA("mem",`0|It keeps the start program also without power.|It is made to keep files for years.
1|That is SRAM. DRAM uses a tiny capacitor.|It is slower, but much cheaper.
2|The cache is closer to the CPU, so it is faster.|The SSD is slower than RAM and cache.|That is from the slowest to the fastest.
3|It costs more per gigabyte. That is its disadvantage.
4|It falls: tape is very slow.
7|The SSD keeps it without power.|It is saved on the SSD.
8|It is faster than DRAM.|That is DRAM.
10|It has none. The electrons are locked in.|It uses an electric charge.
11|50 microseconds are 50,000 nanoseconds. Divided by 17 that is about 3,000.|50 microseconds are 50,000 nanoseconds. Divided by 17 that is about 3,000.|That would need an answer after 50 milliseconds.
12|It only takes a little longer.|The ROM holds only the start program.
13|It is a copy, so the original stays.|The cache is empty without power.
14|An SSD keeps its data.
15|Waiting for the memory costs time too.|The cache is far too small for whole programs.
16|If the data already fits, more cache brings nothing.|It is much too small for that.|It is volatile.
17|An SSD has no disk at all.|That is DRAM, and it loses its content.
18|Only saved text is on the SSD.|The cache is empty without power too.
20|The cache is empty after switching on.|It runs before the operating system.
21|Tape and disks keep it for years.
22|The first level is the fastest.|They are made of SRAM.
23|It keeps its content.|It keeps its content.
24|Photos lie on the SSD or HDD.|It is faster and more expensive.
25|Registers are made of fast memory without refresh.|It loses it very quickly.|It is slower. SRAM needs no refresh.
27|An HDD is cheaper.|It keeps it. Losing data would not be safer.
23~1|The ROM holds only the start program.|A saved file is on the disk and stays.
23~3|It is empty without power.|It is empty without power.
23~4|Normal programs do not write there.|That would be the opposite way, and nothing would stay.|The RAM stays volatile.
24~2|It is faster.|It stores bits like the RAM.
24~3|It is a part of the processor.|It is the smallest level, far smaller than the RAM.
24~4|That is from the smallest to the largest.|The SSD is larger than the RAM.|The cache is much smaller than the SSD.
25~1|It is volatile.
25~3|SRAM is faster.|It needs one. SRAM needs none.|Both types lose it.
25~4|The type of the cell cannot change.|It becomes empty, not faster.|The charge flows away in milliseconds.
26~1|That is DRAM.|Every RAM loses its content without power.
26~2|It is slower and is used outside the CPU.|It is only for reading and holds the start program.|It is much slower and is used for storage.
26~3|Tape is for old data. It is far too slow.|That would be too expensive.
26~4|Only DRAM needs it.|SRAM costs much more.|They are chips without moving parts.
27~1|It keeps its data.|They start faster from an SSD.
27~2|It is fast, but too expensive for data that nobody reads.|It is tiny and loses its content.|It loses its content without power.
27~3|It is far too expensive and volatile.|They hold only a few values.|You cannot write your films there.
27~4|It has a case, but the parts inside can still break.|It is made of chips.|It stores every kind of file.
28~2|It jumps to any place at once.|The arm can jump to any place.|The laser can jump to another place.
28~4|It must be wound to the right place.|SSD and HDD can do it.
22~1|L3 is the slowest level of the cache.|That is from the slowest to the fastest.|L2 is faster than L3.
22~2|The ROM holds only the start program.|The screen only shows.|The ALU only calculates.
2~1|It is faster than RAM and volatile.|They are the fastest and volatile.|It is faster than normal RAM and volatile.
2~2|That is from the most expensive to the cheapest.|An SSD is cheaper than RAM.|An HDD is the cheapest here.
15~1|The clock stays the same. Only the waiting is shorter.|Its size stays the same.`);
WYA("alg",`0|Nothing is repeated here.|The function does not call itself.|That connects a name with a value.
1|Nothing tells it to return something.|It never finishes.|Nobody counts the calls.
3|It follows a clear rule: always the nearest node.
5|Seconds depend on the computer. Big O does not.|It describes the algorithm, not the machine.
10|It grows only by one step.
12|It tells how the work grows, not the time.
13|n² is 1,000 × 1,000, not 2 × 1,000.|log₂ of 1,000 is about 10, so 1,000 × 10.
16|2 is the value of f(1).|It must wait for f(1), and f(1) waits for f(0).
17|It stops at the base case.
18|It must first be written in a real language.|People still understand it.
19|That is a repetition.|That is a sequence: one step after the other.
20|For large inputs n² is much more than n.|It is still n². Only the start is better.|For a small input the faster steps can win.
21|It follows a clear rule.|It looks at the length, not at the turns.
25|Lines say nothing about the work.|Seconds depend on the computer.
26|It becomes unreliable, not faster.|It is used like the others, and that is the problem.
27|It only has to know how to use them.|Modules contain functions.
28|39 is in column 4.|41 is in column 6.|The columns start at 1.
29|In row 5, column 3 stands 23.|There stands 27.|There stands 29.
30|There stands 15.|There stands 19.|There stands 22.
31|The hour hand is at 85 degrees, the minute hand at 300: 360 − 215 = 145.|That is the larger of the two angles.|The hour hand has moved too, it is at 85 degrees.
33|The four corners would be counted twice: 40 − 4.|It has the number 28.
34|There it is after the 6th move.|There it is after the 7th move.|That is only the start.
35|For the first move this would be 0, but it is 1.|There are four directions, so N mod 4.
36|64 is 8 × 8, but the side is 9.|It must be a square number: 9 × 9.|100 is 10 × 10, but the side is 9.
37|Its angle is 90 degrees, so it is at (0, R).|Then point 1 would be at 45 degrees, but it is at 0.
39|25 mod 10 is 5.|101 mod 10 is 1.
40|It is exact and ends.|It is exact, and every number above 0 ends at an odd one.
41|The idea exists before. People can follow it too.
43|Nobody tells it to return zero.|It repeats much more than once.
45|One long road can be longer than three short ones.|Then a finished node could still get shorter.
47|That is iteration.
40~1|Step 1 is the first step.|The language does not matter.|Numbers are allowed.
40~2|Two steps can be enough.|The language does not matter.|Not every algorithm needs one.
40~3|Nobody knows what “nice” means.|It never ends.|Nobody knows what was done last time.
40~4|Every language is possible, also normal words.|A slow way can be an algorithm too.
41~1|The idea is the same. Only the form is different.|Both can sort correctly.
41~3|Many ways can lead to the right order.|People can follow it with real cards.
41~4|A correct idea has no errors.|Every program follows at least one.|Both are descriptions of steps, no devices.
43~2|Nothing tells it to stop there.|A correct one becomes smaller with each call.
43~3|It prints first and then calls the next one, so 3 comes first.|For n = 0 it stops before printing.|It stops at n = 0.
43~4|Length is no aim.|It may be called many times.|That has nothing to do with the disk.
45~1|Only the start node has 0.|The roads have different lengths.|Nobody knows the length yet.
45~3|3 is smaller than 7.|D is the farthest one.|The nearest one must come first.
45~4|9 is longer than 6, so nothing changes.|5 is only the way to C.|Nodes are never deleted.
10~2|O(log n) grows more slowly than O(n).|O(1) does not grow at all, so it is first.|That is from fast to slow growth.
3~1|One-way streets are no problem.|It only needs a little more time.|Then it takes one of them.
21~1|It stays and helps to find other ways.|Its roads are still used.|Only the start node has 0.
17~1|Nothing contains itself here.|That is chance.|That has nothing to do with a smaller copy.
47~2|Recursion needs a base case too.|Selection means choosing with if.
47~3|Nothing calls itself here.|It repeats and it decides.`);
WYA("soft",`0|The grammar is right. That is what syntax means.|The compiler is a program, no kind of problem.|The kernel is a part of the operating system.
1|It checks everything first. With an error nothing runs.
2|An interpreter starts at once with line 1.|The error in the middle stops the program.|It begins with the first line.
3|You use it for music, so it is an application.
4|That is assembly language.|These are languages such as C or Java.|These are languages for logic, such as Prolog.
5|That is the work of the user interface.
8|That would be an interpreter.|A compiler skips no error.
9|The printer comes last.|It starts in the application.|The application asks the system, not the other way.
10|The grammar is right, so the program runs.|The kernel does not know what you wanted.
11|The language was not the problem.|The software was a cause of the crashes.
13|That is open-source software.|It often costs money.
14|There are no steps to run. The rules can be used in any order.|That is machine learning.|It gives answers, no picture.
15|Then every error must be repaired in ten places.
16|Alice is the parent of Bob, not of Carol.|It is the other way around.
18|It means “if”.|Then it would never find a start: the first rule is the base case.
19|A bank needs a promise of help, and that costs money.|Open-source programs can write texts too.
20|A line can run and still give a wrong result.|Coverage says nothing about speed.
21|That is Prolog.|Prolog understands only its own exact form.
22|They stay outside as separate programs.
23|There is only one CPU.|They stay separate.
24|That is an interpreter.|It checks only the grammar.
25|That is the user interface.|Every program needs it.
26|The syntax is right. The meaning is wrong.
27|That is the imperative way.|SQL is a high language and does exactly this.|The system can still choose a slow way.
29|That is assembly language.|That is machine learning.
30|That is Prolog.
31|It can. Only people get lost.|Depth does not make it faster.
32|The hardware worked. The software gave wrong commands.|It is the opposite: tests are even more important.
33|That is a compiler with errors of syntax.|The grammar is right. The value is the problem.
34|They run without one, from the source.
35|One core can do only one thing in one moment.|The kernel does it alone.
36|The kernel draws no buttons.|Both are operating systems.
37|That is an application.|That is an application.
38|The price says nothing about the quality.|Then the school could not read the code.
39|The compiler does not know what you wanted.|Then the program would not run at all.
41|The behavior is the same, so they still pass.|Nothing new was added.|They notice nothing.
42|Nobody would know what they mean.|Then each change must be made ten times.
43|It understands only machine code.
45|Then the program would not have started at all.|That is a compiler.|They were translated one by one and carried out.
47|There is only one core.|The graphics card has a different job.|They only wait for their turn.
48|That is no task of an operating system.
37~1|A driver is system software.|The kernel is system software.
37~3|A game is an application.|That is an application.
37~4|It writes letters and knows no scanner.|A page does not control a device.|The size of the screen has no influence.
38~1|Then everybody could see the code.|Paid programs can have errors too.
38~2|That would be a ready product for everybody.|It belongs to the bank.
38~3|It always has one. The license gives the rights.|Many firms earn money with service for it.
38~4|That is slow and expensive.|A text program is an application.|Every program has rules.
39~2|A logical error would be translated without a message.|It does not run at all.
39~3|Then there would be an error message.|It did exactly what was written.
39~4|It does not know the right formula.|Both signs are allowed.|It does not know the right currency.
40~2|It is the other way around.|Neither has anything to do with speed or size.|Both are about the whole program.
40~3|The sentence makes no sense, so the semantics is wrong.|The meaning is wrong.|The grammar is right.
41~2|The aim is the same behavior.|They show a real problem.
41~3|That is a new feature.|That changes the result.|That is a new feature.
41~4|Then nobody finds the wrong step.|Then nobody sees an error.|The others should know about it.
42~1|Names help to read, not to go back.|Speed brings no old version back.|A compiler only translates.
42~2|Nobody can read that at once.
42~3|Speed shows no author.|It only translates.|It only shows more at once.
43~1|Machine code is the closest to the hardware.|Assembly is much closer to the hardware than Python.|SQL is the farthest from the hardware.
43~3|An assembler must translate it.|Python looks more like normal language.
44~1|There the programmer writes the steps.|There the program consists of objects.|There the program consists of functions.
44~4|There you write facts and rules.|There you say what you want, not how.|It is the classic imperative way.
45~1|Then the whole program would be translated first.|It understands only machine code.
45~3|An interpreter would show the results of the first lines.|Nothing was carried out.
45~4|The machine code fits only one type.|The compiler does not find them.
46~1|Then it would not have been compiled.|It can run as often as you like.|The program runs without a network.
46~4|That is the book: everything is translated first.|A driver connects a device.|It manages the computer. It translates nothing.
47~1|There is only one cook.|Nothing is translated here.|Nothing is stored here.
47~3|The music must be calculated too.|These are two separate programs.|Both are running.
47~4|They get their turn a moment later.|One computer can run many.
48~1|It only translates programs.|The name plays no role.|It only calculates.
48~2|That is one of its main tasks.|That is one of its main tasks.
48~3|You must do that alone.|That is a question of taste.
48~4|The system gives each one its own part.|Then the program would not have started.|Every program needs memory.
30~1|That is a language such as Prolog.|It learned from data.
30~2|It would guess likely words, without rules.|HTML only describes a page.|There the programmer writes every small step.
10~1|Then there would be an error message.|The processor did what was written.|A driver is needed only for devices.
10~2|The translator checks only the grammar.|It makes the same error faster.|The calculation stays the same.
7~1|That is an error of meaning.|That is an error of meaning.|That is an error of meaning.
0~1|The grammar is right: subject, verb, object.|Every word is written correctly.|The compiler is a program, no part of a language.
24~1|That is a compiler.|It does not know what the programmer wanted.
24~2|Then the customers would need the source.|It only writes text.|It helps to look for errors.
26~1|The grammar is right, so it runs.|It does not know the right formula.
26~2|That is syntax, so it finds it.|That is syntax, so it finds it.`);
