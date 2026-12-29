/* Short games. Everything here is original and made for this app.
   GAPS  sentence with ___ | right | other | other | why
   SLIPS sentence with [what it says>what it should be] | why | grammar tag
   BUILD level | English | Dutch sentence
   SAYS  what someone says | what it means | not this | not this | note
   HEAR  what you hear | question | right | other | other | why
   BITES one short text, one exam question */
const GAPS=`
Het was al laat. ___ bleven we nog een uur praten.|Toch|Dus|Omdat|A contrast you did not expect: toch. Dus would be a logical result.
De winkel is dicht, ___ moeten we morgen terug.|dus|toch|hoewel|A result: dus. After dus, both “dus moeten we” and “dus we moeten” are heard.
___ de regen ging het feest gewoon door.|Ondanks|Hoewel|Dankzij|Ondanks takes a noun. Hoewel needs a whole sentence with a verb.
Je mag mee, ___ je op tijd bent.|mits|tenzij|zodat|Mits is “on condition that”. Tenzij is the opposite: “unless”.
Ik kom vanavond, ___ de trein weer uitvalt.|tenzij|mits|zodat|Tenzij: unless.
Ze sprak langzaam, ___ iedereen haar kon volgen.|zodat|omdat|hoewel|Zodat gives the result.
___ jouw tip heb ik een kamer gevonden.|Dankzij|Ondanks|Door dat|Something good caused it: dankzij.
Het plan is duur. ___ kost het veel tijd.|Bovendien|Daarentegen|Toch|A second argument in the same direction: bovendien.
Mijn zus is druk, ik ___ ben juist rustig.|daarentegen|bovendien|namelijk|Two people compared: daarentegen.
Ik kan zaterdag niet. Ik moet ___ werken.|namelijk|echter|toch|Namelijk explains the sentence before it. It never comes first.
___ ik in Den Haag woon, fiets ik elke dag.|Sinds|Tijdens|Vanaf|From a moment until now, followed by a sentence: sinds.
___ de vergadering mag je geen telefoon gebruiken.|Tijdens|Terwijl|Als|Tijdens + noun, terwijl + sentence.
De gemeente doet niets, ___ er veel klachten zijn.|hoewel|ondanks|doordat|A whole sentence follows, so hoewel.
Ik heb de brief gelezen, ___ ik begrijp hem niet.|maar|omdat|zodat|Normal word order follows, so it has to be maar.
Hij doet ___ hij alles begrijpt.|alsof|of|zoals|Pretending: doen alsof.
Ik wacht al drie weken ___ een antwoord.|op|voor|naar|Wachten op.
Zij is trots ___ haar dochter.|op|van|voor|Trots op.
We hebben het gisteren ___ jou gehad.|over|van|op|Het hebben over: to talk about.
Ben je tevreden ___ je nieuwe huis?|met|van|over de|Tevreden met, or tevreden over.
Hij heeft gebrek ___ ervaring.|aan|van|op|Gebrek aan.
Dat hangt ___ je leidinggevende af.|van|op|met|Afhangen van.
Ik ben het niet eens ___ dat besluit.|met|over|aan|Het eens zijn met.
Zij solliciteert ___ een baan bij een museum.|naar|voor|op de|Solliciteren naar for the job, solliciteren bij for the employer.
Wij maken ons zorgen ___ de veiligheid.|over|van|aan|Zich zorgen maken over.
U komt niet in aanmerking ___ deze regeling.|voor|aan|op|In aanmerking komen voor.
Ik ben er nog niet ___ gewend.|aan|van|met|Gewend aan iets, so: eraan gewend.
Het gaat ten koste ___ de kwaliteit.|van|voor|aan|Ten koste van.
Ik heb geen tijd ___ te sporten.|om|voor|aan|Tijd om … te.
Je hoeft morgen niet ___.|te komen|komen|om te komen|Hoeven always takes te.
Zij heeft het boek nog niet ___.|kunnen vinden|gekund vinden|kunnen gevonden|Two verbs after heeft: both infinitives.
Weet jij ___ de winkel open is?|of|als|wat|Whether: of.
Het boek ___ ik zoek, is uitverkocht.|dat|die|wat|Het boek, so dat.
Alles ___ ze zei, klopte.|wat|dat|die|After alles, iets, niets and veel: wat.
De mensen met ___ ik werk, zijn aardig.|wie|die|waar|People with a preposition: wie.
Dat is de film ___ ik je vertelde.|waarover|over die|dat|A thing with a preposition: waarover.
Als ik jou was, ___ ik het gewoon vragen.|zou|zal|had|Imagined situation: zou.
Toen ik de deur opendeed, ___ de kat al ontsnapt.|was|is|had|Earlier than the past moment, and ontsnappen takes zijn.
Er ___ elke dag nieuwe huizen gebouwd.|worden|zijn|hebben|It happens again and again: worden.
Hoe eerder je begint, ___ beter.|hoe|als|dan|Hoe eerder, hoe beter.
Zij werkt sneller ___ ik.|dan|als|van|After a comparative: dan. You will hear als, but write dan.
Ik heb ___ zin in dan gisteren.|er meer|meer het|dat meer|Zin in iets: er … in.
Hij gaf toe ___ hij het vergeten was.|dat|of|om|A fact, not a question: dat.`.trim().split('\n').map(l=>l.split('|'));
const SLIPS=`
Morgen [ik ga>ga ik] met de trein naar Gent.|Morgen takes the first seat, so the verb comes next.|inversion
Ik weet niet [als>of] hij vanavond komt.|Whether is of. Als is if or when.|indirect
Zij heeft een uur [gemoeten>moeten] wachten.|With two verbs after heeft, both are infinitives.|eindgroep
Ik wacht al tien minuten [voor>op] de bus.|Wachten op. “Voor de bus” is in front of it.|voorzetsel
Het meisje [die>dat] naast mij zit, komt uit Brazilië.|Het meisje, so dat.|relatief
Hij is groter [als>dan] zijn broer.|After a comparative: dan.|hoehoe
We gaan naar de markt [voor>om] brood te kopen.|A purpose with a verb: om … te.|omte
Ik heb gisteren mijn haar [geknipt>laten knippen] bij de kapper.|The hairdresser did it, so laten knippen.|laten
Op dit moment [is>wordt] de weg gerepareerd.|It is still going on: worden.|passief
Je hoeft morgen niet [komen>te komen].|Hoeven takes te.|omte
Hoewel het regende, [wij gingen>gingen wij] fietsen.|The hoewel-part is place one, so the verb follows.|verbinding
Kunt u mij zeggen waar [is de uitgang>de uitgang is]?|A wrapped question sends the verb to the end.|indirect
Ik [heb>ben] om acht uur aangekomen.|Aankomen takes zijn.|perfectum
[Is>Er is] een probleem met mijn rekening.|Something new needs er.|er
Het is een [interessante>interessant] onderzoek.|Een + het-word: no -e.|dehet
Zij belt morgen haar moeder [opbellen>op].|Opbellen splits: belt … op.|scheidbaar
Toen ik klein was, [heb ik gewoond>woonde ik] in een dorp.|A description of the past: simple past.|tijden
Ik interesseer me [in>voor] kunst.|Zich interesseren voor, but geïnteresseerd in.|voorzetsel
Zowel Jan [en>als] Els komen mee.|Zowel … als.|dubbel
Het formulier moet voor vrijdag [inleveren>worden ingeleverd].|The form does not hand itself in: passive.|moetworden
Daarom [ik heb>heb ik] een klacht ingediend.|Daarom is place one.|verbinding
Ik denk dat zij [heeft gelijk>gelijk heeft].|After dat the verb waits at the end.|bijzin
Als ik meer tijd had, [ik zou>zou ik] vaker lezen.|The als-part is place one.|zou
Ik ga [naar Utrecht morgen>morgen naar Utrecht].|Time before place.|middenveld
Zij is het niet [eens over>eens met] ons plan.|Het eens zijn met.|voorzetsel
Ik heb [niet een>geen] auto nodig.|Niet + een becomes geen.|ontkenning
[Meer>Hoe meer] ik slaap, hoe moeër ik word.|Both halves need hoe.|hoehoe
Dat is de collega met [die>wie] ik samenwerk.|A person with a preposition: wie.|relatief
Als ik het [heb>had] geweten, was ik gekomen.|You imagine a different past: had.|had
Hij zei dat hij [kon niet>niet kon] komen.|All verbs at the end, niet before them.|eindgroep
Niet alleen [het is>is het] duur, het is ook lelijk.|Niet alleen fills place one.|dubbel
Ik kijk ernaar uit [voor>om] jullie te ontmoeten.|Ernaar uitkijken om … te.|omte`.trim().split('\n').map(l=>{const [s,w,t]=l.split('|');return{s,w,t}});
const BUILD=`
B1|Could you tell me where the lift is?|Kunt u mij vertellen waar de lift is?
B1|I did not know that you were coming too.|Ik wist niet dat jij ook kwam.
B1|If it rains tomorrow, we will take the tram.|Als het morgen regent, nemen we de tram.
B1|I have had my bike repaired.|Ik heb mijn fiets laten repareren.
B1|Could you send me the form again?|Kunt u mij het formulier nog een keer sturen?
B1|I am calling because the heating does not work.|Ik bel omdat de verwarming het niet doet.
B1|That is why I would like to move the appointment.|Daarom wil ik de afspraak graag verzetten.
B1|She asked whether I had time on Friday.|Ze vroeg of ik vrijdag tijd had.
B1|You do not have to reply straight away.|Je hoeft niet meteen te antwoorden.
B1|We were just having dinner when you called.|We zaten net te eten toen je belde.
B1|I have not been able to finish it yet.|Ik heb het nog niet kunnen afmaken.
B1|Shall I pick you up from the station?|Zal ik je van het station ophalen?
B1|I am still getting used to the weather here.|Ik moet nog wennen aan het weer hier.
B1|Would you mind turning the music down a little?|Zou je de muziek wat zachter willen zetten?
B1|The parcel was delivered to the neighbours.|Het pakje is bij de buren bezorgd.
B2|Although the rent is high, I want to stay here.|Hoewel de huur hoog is, wil ik hier blijven.
B2|The more I read, the more questions I have.|Hoe meer ik lees, hoe meer vragen ik heb.
B2|If I had known that, I would have come earlier.|Als ik dat had geweten, was ik eerder gekomen.
B2|The application must be submitted within six weeks.|De aanvraag moet binnen zes weken worden ingediend.
B2|It depends on what the municipality decides.|Het hangt ervan af wat de gemeente besluit.
B2|Not only is it cheaper, it is also quicker.|Niet alleen is het goedkoper, het is ook sneller.
B2|Research shows that people read less than before.|Uit onderzoek blijkt dat mensen minder lezen dan vroeger.
B2|The advantages do not outweigh the costs.|De voordelen wegen niet op tegen de kosten.
B2|He pretends that nothing is wrong.|Hij doet alsof er niets aan de hand is.
B2|I would rather have discussed this in person.|Ik had dit liever persoonlijk besproken.
B2|The question is to what extent this is fair.|Het is de vraag in hoeverre dit eerlijk is.
B2|On the one hand I understand it, on the other hand I find it strange.|Aan de ene kant begrijp ik het, aan de andere kant vind ik het vreemd.
B2|The judge has not yet given a ruling.|De rechter heeft nog geen uitspraak gedaan.
B2|There is hardly any room for new ideas.|Er is nauwelijks ruimte voor nieuwe ideeën.
B2|Everyone should be able to live safely.|Iedereen zou veilig moeten kunnen wonen.`.trim().split('\n').map(l=>{const [lv,en,nl]=l.split('|');return{lv,en,nl}});
const SAYS=`
“Dat is best aardig.”|It is quite good, a real compliment|It is a kind person|It is barely acceptable|Best means “quite” here. Dutch praise is often this quiet.
“We moeten snel eens afspreken!”|A friendly goodbye, maybe a plan|You are now expected tonight|They are annoyed with you|If you want it to happen, pull out your calendar: “Leuk, wanneer kun jij?”
“Doe maar gewoon.”|Relax, no need to make it special|Do it in the usual order|Hurry up|Short for “doe maar gewoon, dan doe je al gek genoeg”.
“Interessant…” (long silence)|They are not convinced|They want to buy it|They did not hear you|Listen to the tone. You can ask: “Waar twijfel je over?”
“Ik zal even kijken wat ik kan doen.”|They will try, but promise nothing|It is already arranged|They refuse|Ask for something firm: “Wanneer hoor ik van u?”
“Mag ik heel eerlijk zijn?”|Criticism is coming, meant to help|They lied before|They want a secret|Dutch directness announces itself.
“Het zal wel.”|I do not really believe it, or do not care|It will certainly happen|It went well|Wel changes the meaning completely.
“Daar kom ik op terug.”|I will answer that later|I am going back there|I have changed my mind for good|In meetings it can also be a polite way to park your question. “Terugkomen van” is changing your mind.
“Dat had je niet hoeven doen!”|Thank you, how kind|You made a mistake|You broke a rule|Said when you give a present.
“Lekker weertje, hè?”|An opening for a chat|A question about the forecast|A complaint|Any answer works: “Heerlijk, eindelijk!”
“Kun je vinden wat je zoekt?”|A shop assistant offers help|They think you are stealing|You dropped something|“Ik kijk even rond, dank u.”
“Zullen we het zo doen?”|Shall we agree on this?|Shall we do it like last time?|Do you know how?|A Dutch meeting often ends with this sentence.
“Nou, ik ga er maar eens vandoor.”|I am leaving now|I am running for exercise|I am going to do it|Er vandoor gaan: to be off.
“Zij kan er wat van.”|She is really good at it (or: she overdoes it)|She knows a little|She ate some of it|The tone tells you which one.
“Dat komt nu even niet uit.”|This is not a good moment|It does not come true|It is not published|“Wanneer schikt het wel?”
“Sterkte ermee!”|I hope it goes well, I feel for you|Be stronger|Well done|For hard moments. For an exam people say “succes”.
“Ik heb er niks mee.”|It does not appeal to me|I have nothing with me|I had nothing to do with it|“Voetbal? Ik heb er niks mee.”
“Je kunt altijd bellen.”|Do call if you need something|You must ring every day|The line is always busy|Meant sincerely most of the time.
“Dat valt nog te bezien.”|That is not certain at all|You can still visit it|It looks good|Bezien is an old word for look at.
“Hij is er niet bij met zijn hoofd.”|He is distracted|He is not in the building|He hurt his head|We have all been there.`.trim().split('\n').map(l=>l.split('|'));
const HEAR=`
De trein van half drie vertrekt vandaag van spoor vijf.|How late does the train leave?|14.30|15.30|14.00|Half drie is half an hour before three.
Ik ben er om kwart voor acht, niet om kwart over.|When will they be there?|7.45|8.15|8.45|Kwart voor acht is 7.45.
Dat wordt dan negenendertig euro vijfennegentig.|How much is it?|€ 39,95|€ 93,59|€ 39,59|Units first: negen-en-dertig.
Mijn nummer eindigt op vierenzestig, achtentachtig.|What are the last digits?|64 88|46 88|64 78|Vier-en-zestig is 64.
We kunnen helaas niet meer op dinsdag, wel op donderdag.|Which day works?|Thursday|Tuesday|Neither|Wel is the yes.
Je hoeft de sleutel niet terug te brengen.|What about the key?|You can keep it|You must return it|You must not touch it|Hoeft niet: not necessary.
Je mag de sleutel niet meenemen.|What about the key?|Taking it is not allowed|It is not necessary to take it|You should take it|Mag niet: not allowed.
Als je de brug over bent, neem je de tweede straat links.|Which street?|Second on the left, after the bridge|Second on the right, before the bridge|First on the left, after the bridge|Eerst de brug, dan de tweede links.
Ze is gisteren pas teruggekomen.|What is the point?|She came back only yesterday|She comes back tomorrow|She left yesterday|Pas: only, later than expected.
Hij heeft het bijna gehaald.|Did he pass?|No, just not|Yes, easily|He has not done it yet|Bijna gehaald is not gehaald.
De afspraak van morgen gaat niet door.|What happens tomorrow?|The appointment is cancelled|The appointment is through the door|The appointment starts later|Doorgaan: to go ahead.
De vergadering is een uur vervroegd, dus we beginnen om negen uur.|When did it start before?|At ten|At eight|At nine|Vervroegd is moved earlier. Verzet is moved.
Kun je even op mijn tas letten?|What do they ask?|To watch their bag|To pick up their bag|To buy a bag|Letten op: to keep an eye on.
Er zijn nog maar twee kaartjes over.|How many tickets are left?|Only two|More than two|Two are already sold|Nog maar: only … left.
De lift is buiten gebruik, neemt u alstublieft de trap.|What should you do?|Take the stairs|Go outside|Wait for the lift|Buiten gebruik: out of order.
Ik zou het niet doen als ik jou was.|What is the advice?|Do not do it|Do it|Ask someone else|Als ik jou was opens a piece of advice.
Vanaf maandag geldt de nieuwe dienstregeling.|What changes on Monday?|The timetable|The ticket price|The platform|De dienstregeling: the timetable.
Zij komt niet uit Utrecht, maar werkt er wel.|What is true?|She works in Utrecht|She was born in Utrecht|She lives and works in Utrecht|Er stands for in Utrecht.
U kunt het bedrag binnen dertig dagen terugvragen.|What can you do?|Ask for the money back within thirty days|Pay after thirteen days|Ask again in thirty weeks|Dertig is 30, dertien is 13.
Dat scheelt weer een half uur wachten.|What is good about it?|It saves half an hour|It takes half an hour longer|It starts at half past|Schelen: to make a difference, here to save.
Heb je er al over nagedacht?|What do they ask?|Whether you have thought about it|Whether it is over|Whether you spent the night|Nadenken over: to think about.
De huur gaat met drie procent omhoog.|What happens to the rent?|It goes up by three percent|It goes down by three percent|It becomes three hundred|Omhoog: up.
Sinds ze verhuisd is, zien we haar nauwelijks nog.|How often do they see her?|Hardly ever|More often|Every week|Nauwelijks: hardly.
Je had me best even mogen bellen.|How does this person feel?|A little hurt|Grateful|In a hurry|Je had … mogen: a soft reproach.`.trim().split('\n').map(l=>l.split('|'));
const BITES=[
['B1','Beste bewoners, dinsdag 4 maart wordt het water tussen 9.00 en 13.00 uur afgesloten vanwege werk aan de leidingen. Vul van tevoren een paar flessen. Laat de kraan na 13.00 uur even lopen: het water kan eerst bruin zijn. Dat is niet gevaarlijk.','Wat moeten bewoners na 13.00 uur doen?','De kraan een tijdje open laten staan','Flessen met water vullen','De gemeente bellen','“Laat de kraan even lopen.” The bottles come before.'],
['B1','Hoi Sam, ik red het niet om zes uur. Mijn vergadering loopt uit en daarna moet ik nog langs de apotheek. Beginnen jullie maar vast met eten, dan schuif ik later aan. Bewaar je een stukje taart voor me?','Wat wil de schrijver?','Dat de anderen alvast beginnen','Dat het eten wordt uitgesteld','Dat Sam naar de apotheek gaat','“Beginnen jullie maar vast.” Maar vast: go ahead without me.'],
['B1','Uw pakket kon niet worden bezorgd omdat er niemand thuis was. We proberen het morgen nog één keer. Bent u dan weer niet thuis, dan kunt u het pakket vanaf vrijdag veertien dagen lang ophalen bij een afhaalpunt. Neem een geldig identiteitsbewijs mee.','Wat gebeurt er als u morgen ook niet thuis bent?','U haalt het pakket zelf op.','De bezorger komt vrijdag terug.','Het pakket gaat direct terug naar de winkel.','“Dan kunt u het pakket ophalen bij een afhaalpunt.”'],
['B1','Bij Sportcentrum De Kade kunt u een maand proberen zonder contract. Bevalt het? Dan wordt u lid voor een jaar. Daarna kunt u per maand opzeggen. Studenten betalen de helft, maar alleen als ze voor vier uur ’s middags komen sporten.','Wanneer krijgen studenten korting?','Als ze overdag sporten','Als ze een jaar lid zijn','Als ze eerst een maand proberen','“Alleen als ze voor vier uur komen.”'],
['B1','Vroeger ging ik met de auto naar mijn werk, want dat leek sneller. Sinds de weg openligt, neem ik de fiets. Tot mijn verbazing ben ik nu niet alleen eerder thuis, maar slaap ik ook beter. Als de weg straks klaar is, blijf ik gewoon fietsen.','Waarom begon de schrijver met fietsen?','Er werd aan de weg gewerkt.','Fietsen is gezonder.','De auto was kapot.','“Sinds de weg openligt.” The health benefit came as a surprise later.'],
['B1','Wij zoeken voor onze boekhandel een medewerker voor de zaterdag. Je hoeft niet alles van boeken te weten, maar je moet het wel leuk vinden om met klanten te praten. Ervaring met een kassa is handig, maar we kunnen het je ook leren.','Wat is echt nodig voor deze baan?','Plezier in contact met klanten','Veel kennis van boeken','Ervaring met een kassa','“Je moet het wel leuk vinden om met klanten te praten.” The rest is not required.'],
['B1','Let op: vanaf 1 april kunt u in onze bussen niet meer met contant geld betalen. Koop uw kaartje van tevoren in de app of houd uw bankpas voor de lezer. De chauffeur kan u wel vertellen welke lijn u moet hebben.','Wat kan de chauffeur nog doen?','Uitleggen welke bus u nodig heeft','Kaartjes verkopen','Geld wisselen','Wel tells you what is still possible.'],
['B1','Bedankt voor je uitnodiging. Ik zou graag komen, maar mijn ouders zijn dat weekend over uit Brazilië en die zie ik maar één keer per jaar. Zullen we elkaar de week erna zien? Dan neem ik iets lekkers mee dat zij hebben meegebracht.','Wat stelt de schrijver voor?','Een andere week afspreken','Met de ouders op bezoek komen','Naar Brazilië gaan','“Zullen we elkaar de week erna zien?”'],
['B1','U heeft gevraagd om een parkeervergunning. Wij hebben nog niet alle gegevens. Stuur ons voor 15 mei een kopie van uw kentekenbewijs. Ontvangen wij die niet op tijd, dan kunnen wij uw aanvraag niet behandelen.','Wat is het gevolg als u niets stuurt?','De gemeente doet niets met uw aanvraag.','U krijgt een boete.','U krijgt automatisch een vergunning.','“Dan kunnen wij uw aanvraag niet behandelen.”'],
['B2','Wie een brief van de overheid niet begrijpt, denkt al snel dat het aan hemzelf ligt. Onderzoekers zien dat anders. Volgens hen schrijven organisaties vooral om zichzelf in te dekken, en pas daarna om de lezer te helpen. Een duidelijke brief is dus geen gunst, maar een plicht.','Wat vindt de schrijver?','De overheid moet begrijpelijk schrijven.','Lezers moeten beter hun best doen.','Moeilijke brieven zijn onvermijdelijk.','“Geen gunst, maar een plicht.” Dus marks the conclusion.'],
['B2','Dat steeds meer jongeren gedichten voordragen op een podium, wordt vaak verklaard door sociale media. Toch is dat maar een deel van het verhaal. Wie de podia bezoekt, merkt dat het juist om iets gaat wat een scherm niet biedt: samen in een zaal zitten en even niets kunnen terugspoelen.','Waarom trekt poëzie op het podium volgens de schrijver?','Je maakt het samen en één keer mee.','Je kunt het later terugkijken.','Het is populair op sociale media.','Toch turns away from the first explanation. Juist points to the real one.'],
['B2','De wethouder noemt de proef met autovrije straten geslaagd, omdat de lucht schoner is geworden. Winkeliers wijzen erop dat hun omzet in dezelfde periode is gedaald. Beide klopt. De vraag is dan ook niet wie er gelijk heeft, maar wat de stad belangrijker vindt.','Wat zegt de schrijver over de twee partijen?','Ze hebben allebei gelijk.','De winkeliers overdrijven.','De proef was een mislukking.','“Beide klopt.”'],
['B2','Vrijwilligerswerk is populair, maar besturen vinden geen opvolgers meer. Mensen willen best een middag helpen, zolang ze niet vastzitten aan vergaderingen. Verenigingen die hun taken in kleine stukken knippen, blijken wél nieuwe mensen te vinden.','Welke oplossing blijkt te werken?','Taken kleiner maken','Vaker vergaderen','Vrijwilligers betalen','“Taken in kleine stukken knippen, blijken wél…”'],
['B2','Een vertaler kiest voortdurend. Vertaal je een grap letterlijk, dan lacht er niemand; verzin je een nieuwe, dan is het eigenlijk een andere grap. De beste vertalers verstoppen die keuzes niet, maar leggen er in een nawoord verantwoording over af.','Wat doen de beste vertalers volgens de tekst?','Ze leggen uit waarom ze iets zo hebben vertaald.','Ze vertalen zo letterlijk mogelijk.','Ze laten grappen weg.','“Verantwoording afleggen over”: to account for.'],
['B2','Naarmate een regel langer bestaat, vraagt bijna niemand zich nog af waarom hij ooit is ingevoerd. Dat is efficiënt, maar ook riskant. Een regel die zijn doel heeft verloren, kost alleen nog tijd. Een organisatie doet er dan ook goed aan om eens per jaar iets af te schaffen.','Wat raadt de schrijver aan?','Regelmatig oude regels schrappen','Regels nooit veranderen','Elk jaar nieuwe regels invoeren','“Doet er goed aan om” introduces advice. Afschaffen: to abolish.'],
['B2','U heeft tegen ons besluit bezwaar gemaakt. Wij hebben uw bezwaar op 3 juni ontvangen. Omdat wij meer informatie nodig hebben, lukt het niet om binnen zes weken te beslissen. Wij stellen de beslissing daarom met zes weken uit. U hoeft zelf niets te doen.','Waarom schrijft de organisatie deze brief?','Het antwoord komt later dan gepland.','Het bezwaar is afgewezen.','U moet meer informatie sturen.','“Wij stellen de beslissing uit.” They need more information, but you do not have to do anything.'],
['B2','Het tribunaal sprak de verdachte vrij van het eerste onderdeel van de aanklacht. Dat betekent niet dat de rechters hem geloofden. Zij vonden dat er te weinig bewijs was, en in dat geval moet de twijfel in het voordeel van de verdachte uitvallen.','Waarom werd de verdachte op dit punt vrijgesproken?','Het bewijs was niet sterk genoeg.','De rechters geloofden zijn verhaal.','De aanklacht was te laat.','Vrijspreken is not the same as believing: the evidence was too thin.'],
['B2','Critici noemden de roman ‘te stil’. Er gebeurt inderdaad weinig: een vrouw ruimt het huis van haar moeder op. Maar wie goed leest, merkt dat elk voorwerp een ruzie bewaart die nooit is uitgesproken. Juist die stilte maakt het boek zo luid.','Hoe denkt de schrijver over het boek?','Positief: de stilte is de kracht ervan.','Negatief: er gebeurt te weinig.','Neutraal: alleen de inhoud wordt beschreven.','Inderdaad gives the critics something, maar and juist take it back.']
].map(([lv,x,q,a,b,c,w])=>({lv,x,q:[q,a,b,c,w]}));
