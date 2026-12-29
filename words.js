/* Word decks: Dutch | English | Portuguese | example. The sound for each deck is one file, words-<deck>.mp3; clips.js says where each word starts. */
const DECKS={
signaal:{t:"Signal words",s:"They show how sentences connect. Exam texts and essays hang on them.",w:`
hoewel|although|embora|Hoewel het laat was, werkte zij door.
echter|however (formal)|entretanto, porém|De plannen zijn goed. Er is echter te weinig geld.
bovendien|moreover, besides|além disso|De kamer is klein. Bovendien is de huur hoog.
terwijl|while, whereas|enquanto|Hij kookt terwijl ik de tafel dek.
zodat|so that|para que, de modo que|Spreek langzaam, zodat ik je kan volgen.
tenzij|unless|a não ser que|Ik kom morgen, tenzij ik ziek ben.
mits|provided that|desde que|Je mag mee, mits je op tijd bent.
ondanks|despite|apesar de|Ondanks de regen gingen we fietsen.
dankzij|thanks to|graças a|Dankzij jouw hulp is het gelukt.
namelijk|you see, namely (gives a reason)|é que, pois|Ik kan niet komen. Ik moet namelijk werken.
oftewel|in other words|ou seja|Zij is jurist, oftewel iemand die rechten heeft gestudeerd.
enerzijds|on the one hand|por um lado|Enerzijds wil ik reizen, anderzijds wil ik sparen.
kortom|in short|em resumo|Kortom, het was een geslaagde dag.
tenslotte|after all|afinal|Je mag best uitrusten. Je hebt tenslotte hard gewerkt.
zowel|both (zowel ... als)|tanto ... quanto|Zowel de bewoners als de gemeente zijn tevreden.
naarmate|as, the more|à medida que|Naarmate je meer oefent, wordt het makkelijker.
sindsdien|since then|desde então|In 2020 verhuisde ze. Sindsdien woont ze in Leiden.
vervolgens|next, then|em seguida|Eerst vul je het formulier in. Vervolgens stuur je het op.
waardoor|as a result of which|de modo que, o que faz com que|De brug was open, waardoor ik mijn trein miste.
desondanks|in spite of that|apesar disso|Het project was duur. Desondanks ging de raad akkoord.
daarentegen|by contrast|em contrapartida|Mijn broer houdt van drukte. Ik daarentegen zoek de stilte op.
aangezien|given that, since|visto que|Aangezien niemand reageerde, heb ik zelf een datum gekozen.
zodra|as soon as|assim que|Zodra ik meer weet, laat ik het je horen.
immers|after all (you know this already)|afinal, pois|Je hoeft niet te haasten, je bent immers vrij.
overigens|incidentally, by the way|aliás|De cursus is overigens gratis.
alsof|as if|como se|Hij doet alsof hij er niets van weet.
mocht|should it happen that|caso|Mocht je later komen, bel dan even.
in tegenstelling tot|unlike, contrary to|ao contrário de|In tegenstelling tot vorig jaar is het festival uitverkocht.
naast|in addition to; next to|além de; ao lado de|Naast haar studie werkt ze in een boekwinkel.`},
dag:{t:"Daily life",s:"What people actually say in the shop, on the train and on the stairs.",w:`
langskomen|to drop by|passar (na casa de alguém)|Kom gerust een keer langs.
uitkomen|to suit, to be convenient|convir, ser bom|Komt dinsdag jou goed uit?
opschieten|to hurry up|apressar-se|We moeten opschieten, de winkel sluit zo.
het druk hebben|to be busy|estar ocupado|Ik heb het deze week ontzettend druk.
kwijt zijn|to have lost|ter perdido|Ik ben mijn sleutels alweer kwijt.
de storing|fault, outage|a falha, a pane|Door een storing rijden er geen metro's.
omruilen|to exchange (a purchase)|trocar|Kan ik deze trui omruilen voor een maat groter?
het bonnetje|receipt|o recibo, a notinha|Heeft u het bonnetje nog?
last hebben van|to be bothered by|sofrer com, ser incomodado por|Heb jij ook last van dat lawaai?
aan de beurt zijn|to be next, to be your turn|ser a sua vez|Wie is er aan de beurt?
zich vergissen|to be mistaken|enganar-se|Sorry, ik heb me in de dag vergist.
het gedoe|hassle, fuss|a confusão, o incômodo|Wat een gedoe om één formulier.
uitstellen|to postpone|adiar|Zullen we het etentje een week uitstellen?
overslaan|to skip|pular|Ik sla het ontbijt meestal over.
lekken|to leak|vazar|De kraan in de keuken lekt weer.
het valt mee|it is better than expected|não é tão ruim assim|De drukte valt mee vandaag.
het valt tegen|it is disappointing|é decepcionante|Het weer valt tegen.
ergens tegenop zien|to dread something|estar temendo algo|Ik zie erg op tegen dat telefoontje.
zin hebben in|to feel like|estar com vontade de|Ik heb zin in het weekend.
de aanbieding|special offer|a promoção|De koffie is deze week in de aanbieding.
trouwens|by the way|aliás, a propósito|Trouwens, heb je mijn bericht gelezen?
bijpraten|to catch up (talk)|colocar o papo em dia|We moeten nodig weer eens bijpraten.
rekenen op|to count on|contar com|Kan ik zaterdag op je rekenen?
volhouden|to keep going, to keep up|aguentar, persistir|Hoe houd je dat tempo vol?`},
uit:{t:"Expressions",s:"Dutch says it with weather, cheese and boats. Guess first, they are fun.",w:`
de knoop doorhakken|to finally decide|bater o martelo|We twijfelden lang, maar nu hakken we de knoop door.
met de deur in huis vallen|to get straight to the point|ir direto ao assunto|Ik val maar meteen met de deur in huis: ik stop ermee.
de kat uit de boom kijken|to wait and see first|esperar para ver|Op een nieuwe plek kijk ik eerst de kat uit de boom.
iets onder de knie krijgen|to master something|pegar o jeito de algo|Ik krijg het Nederlands langzaam onder de knie.
door de mand vallen|to be found out|ser desmascarado|Hij loog over zijn diploma en viel door de mand.
water bij de wijn doen|to compromise|ceder um pouco|Als we allebei water bij de wijn doen, komt het goed.
de kogel is door de kerk|the decision has been made|está decidido|De kogel is door de kerk: we gaan verhuizen.
het onderste uit de kan willen|to want every last bit|querer tudo|Wie het onderste uit de kan wil, blijft soms met niets over.
iets uit je duim zuigen|to make something up|inventar algo|Dat verhaal heeft hij uit zijn duim gezogen.
een oogje dichtknijpen|to turn a blind eye|fazer vista grossa|De conducteur kneep een oogje dicht.
met beide benen op de grond staan|to be down to earth|ter os pés no chão|Ze is beroemd, maar staat met beide benen op de grond.
over koetjes en kalfjes praten|to make small talk|jogar conversa fora|Bij de koffie praten we over koetjes en kalfjes.
de draad kwijt zijn|to have lost the thread|perder o fio da meada|Wacht even, ik ben de draad kwijt.
op je tenen lopen|to be stretched to your limit|andar no limite|Als je altijd op je tenen loopt, word je moe.
iets op de lange baan schuiven|to put something off|empurrar com a barriga|De verbouwing is op de lange baan geschoven.
zich de kaas niet van het brood laten eten|to stand up for yourself|não se deixar passar para trás|Ze laat zich de kaas niet van het brood eten.
nattigheid voelen|to smell trouble|sentir que há algo errado|Toen niemand iets zei, voelde ik nattigheid.
een gat in de lucht springen|to be over the moon|pular de alegria|Ze sprong een gat in de lucht toen ze geslaagd was.`},
mening:{t:"Give your opinion",s:"Half of the speaking and writing tasks ask what you think and why.",w:`
het standpunt|position, point of view|o ponto de vista|Haar standpunt is duidelijk.
het eens zijn met|to agree with|concordar com|Ik ben het met je eens.
overtuigen|to convince|convencer|Je argument overtuigt mij niet.
twijfelen aan|to doubt|duvidar de|Ik twijfel aan de cijfers in dit artikel.
de voorkeur|preference|a preferência|Ik geef de voorkeur aan de trein.
noodzakelijk|necessary|necessário|Een goede voorbereiding is noodzakelijk.
de oorzaak|cause|a causa|De oorzaak van het probleem is onbekend.
het gevolg|consequence|a consequência|Als gevolg van de drukte duurt het langer.
de oplossing|solution|a solução|Samen zoeken we een oplossing.
voorstellen|to propose; to introduce|propor; apresentar|Ik stel voor dat we morgen verder praten.
ervan uitgaan dat|to assume that|partir do princípio de que|Ik ga ervan uit dat je morgen komt.
het belang van|the importance of|a importância de|Het belang van slaap wordt vaak onderschat.
een rol spelen|to play a part|desempenhar um papel|Geld speelt een grote rol bij die keuze.
opwegen tegen|to outweigh, to balance|compensar|De voordelen wegen niet op tegen de kosten.
in hoeverre|to what extent|até que ponto|Het is de vraag in hoeverre dit plan haalbaar is.
aan de ene kant|on the one hand|por um lado|Aan de ene kant is het praktisch, aan de andere kant verlies je iets.
terecht|rightly so|com razão|Zij is boos, en terecht.
gebaat zijn bij|to benefit from|beneficiar-se de|Niemand is gebaat bij nog meer regels.
kwalijk nemen|to hold against someone|levar a mal|Neem het hem niet kwalijk, hij bedoelt het goed.
haalbaar|feasible|viável|Dat plan is binnen een jaar niet haalbaar.
ingaan op|to respond to, to go into|abordar, responder a|Op die vraag wil ik later ingaan.`},
examen:{t:"Exam language",s:"So the question itself never surprises you.",w:`
de alinea|paragraph|o parágrafo|In de tweede alinea staat het antwoord.
de bedoeling|intention, purpose|a intenção|Wat is de bedoeling van de schrijver?
de hoofdgedachte|main idea|a ideia principal|Kies de hoofdgedachte van de tekst.
blijken uit|to be clear from|ficar claro a partir de|Uit de tekst blijkt dat de prijs is gestegen.
verwijzen naar|to refer to|referir-se a|Waar verwijst het woord 'die' naar?
aanvullen|to complete, to add to|completar|Vul de zin aan.
toelichten|to explain further|explicar, detalhar|Kun je je antwoord toelichten?
vergelijken|to compare|comparar|Vergelijk de twee situaties.
samenvatten|to summarise|resumir|Vat de tekst in drie zinnen samen.
reageren op|to react to, to reply to|reagir a, responder a|U reageert op de e-mail van uw buurman.
de aanleiding|the immediate reason, occasion|o motivo imediato|Wat was de aanleiding voor deze brief?
afleiden uit|to infer from|deduzir de|Uit de laatste zin kun je afleiden dat ze twijfelt.
het verband|connection, link|a relação|Welk verband is er tussen alinea 2 en 3?
de strekking|the gist, the drift|o sentido geral|De strekking van het stuk is positief.
een conclusie trekken|to draw a conclusion|tirar uma conclusão|Trek niet te snel een conclusie.
bevestigen|to confirm|confirmar|Kunt u de afspraak per mail bevestigen?
de bewering|claim, statement|a afirmação|Welke bewering past bij de tekst?
opvallen|to stand out, to strike|chamar a atenção|Wat valt je op als je de titel leest?`},
overheid:{t:"Letters and offices",s:"What the municipality and the tax office write.",w:`
aanvragen|to apply for|solicitar|Je kunt online een paspoort aanvragen.
de verblijfsvergunning|residence permit|a autorização de residência|Mijn verblijfsvergunning is vijf jaar geldig.
de belasting|tax|o imposto|Iedereen met een inkomen betaalt belasting.
de aangifte|tax return; police report|a declaração; a denúncia|Zij heeft aangifte gedaan bij de politie.
de toeslag|allowance, benefit|o subsídio|Zij krijgt een toeslag voor de huur.
de uitkering|benefit payment|o benefício social|Hij heeft tijdelijk een uitkering.
het eigen risico|excess, deductible|a franquia (do seguro)|De huisarts valt niet onder het eigen risico.
de verwijzing|referral|o encaminhamento|Voor het ziekenhuis heb je een verwijzing nodig.
de huurder|tenant|o inquilino|De huurder betaalt de huur elke maand.
ondertekenen|to sign|assinar|Vergeet niet het formulier te ondertekenen.
de verkiezingen|elections|as eleições|De verkiezingen zijn in maart.
de aanmaning|payment reminder with consequences|a notificação de cobrança|Ik kreeg een aanmaning omdat ik te laat betaalde.
de aanslag|tax assessment, tax bill|a cobrança do imposto|De aanslag van de gemeente komt in februari.
de vergoeding|reimbursement, compensation|o reembolso|Voor de reiskosten krijg je een vergoeding.
in aanmerking komen voor|to be eligible for|ter direito a|Kom ik in aanmerking voor huurtoeslag?
doorgeven|to pass on, to report (a change)|informar, comunicar|Geef je nieuwe adres binnen vijf dagen door.
in termijnen betalen|to pay in instalments|pagar em parcelas|Mag ik het bedrag in termijnen betalen?
de regeling|scheme, arrangement|o programa, o esquema|Voor deze regeling moet je je online aanmelden.
verstrijken|to expire, to pass (time)|expirar|Als de datum verstreken is, ben je te laat.
het loket|counter, service desk|o balcão, o guichê|Ga met je formulier naar loket vier.
op de hoogte stellen|to inform (formal)|informar, avisar|Wij stellen u per brief op de hoogte.`},
werk:{t:"Work",s:"Interviews, meetings and contracts.",w:`
solliciteren naar|to apply for (a job)|candidatar-se a|Ik solliciteer naar een baan in Den Haag.
de vaardigheid|skill|a habilidade|Schrijven is een belangrijke vaardigheid.
de proeftijd|trial period|o período de experiência|De proeftijd duurt een maand.
bruto|gross, before tax|bruto|Ik verdien bruto meer dan netto.
de werkgever|employer|o empregador|De werkgever betaalt door als je ziek bent.
de stage|internship|o estágio|Zij loopt stage bij een rechtbank.
zich ziek melden|to call in sick|avisar que está doente|Ik wil me graag ziek melden.
het overleg|consultation, meeting|a reunião|We hebben elke maandag overleg.
overleggen met|to consult with|consultar, discutir com|Ik overleg het even met mijn collega.
de verantwoordelijkheid|responsibility|a responsabilidade|Zij draagt veel verantwoordelijkheid.
samenwerken met|to work together with|colaborar com|Ik werk graag samen met anderen.
regelen|to arrange, to sort out|resolver, organizar|Ik regel dat morgen wel.
de bijlage|attachment|o anexo|In de bijlage vindt u mijn cv.
bereikbaar|reachable, available|disponível para contato|Ik ben op vrijdag niet bereikbaar.
het vaste contract|permanent contract|o contrato por tempo indeterminado|Na een jaar kreeg ze een vast contract.
de leidinggevende|manager, line manager|o chefe direto|Bespreek dat eerst met je leidinggevende.
de werkdruk|workload, work pressure|a pressão no trabalho|De werkdruk is de laatste maanden te hoog.
inwerken|to train a new colleague|treinar (um colega novo)|Wie werkt de nieuwe collega in?
de arbeidsvoorwaarden|terms of employment|as condições de trabalho|Over de arbeidsvoorwaarden kun je onderhandelen.
doorgroeien|to move up, to progress|progredir na carreira|Er is ruimte om door te groeien.
de notulen|minutes (of a meeting)|a ata|Wie maakt vandaag de notulen?
opzeggen|to give notice, to cancel|rescindir, cancelar|Zij heeft haar baan per 1 mei opgezegd.
aanspreken op|to call someone out on|chamar a atenção de alguém por|Je mag een collega aanspreken op zijn gedrag.
uitlopen|to run over, to take longer|demorar mais que o previsto|Sorry, onze vergadering is uitgelopen.`},
b2:{t:"B2 building blocks",s:"From news and opinion pieces. They lift a text from B1 to B2.",w:`
de samenleving|society|a sociedade|Taal is belangrijk in elke samenleving.
de ontwikkeling|development|o desenvolvimento|Dat is een zorgwekkende ontwikkeling.
de maatregel|measure|a medida|De maatregelen gaan volgende week in.
het beleid|policy|a política (de governo)|Het nieuwe beleid leidt tot discussie.
het onderzoek|research, investigation|a pesquisa, a investigação|Uit onderzoek blijkt dat lezen helpt.
toenemen|to increase|aumentar|Het aantal studenten neemt toe.
afnemen|to decrease|diminuir|De belangstelling neemt af.
beïnvloeden|to influence|influenciar|Sociale media beïnvloeden onze mening.
bijdragen aan|to contribute to|contribuir para|Iedereen kan bijdragen aan een betere buurt.
rekening houden met|to take into account|levar em conta|Je moet rekening houden met de reistijd.
in staat zijn om|to be able to|ser capaz de|Zij is in staat om snel te leren.
gebruikmaken van|to make use of|fazer uso de|U kunt gebruikmaken van de bibliotheek.
het vooroordeel|prejudice|o preconceito|Vooroordelen verdwijnen niet vanzelf.
de betrokkenheid|involvement, commitment|o envolvimento|De betrokkenheid van de buurt is groot.
aanzienlijk|considerable|considerável|De kosten zijn aanzienlijk gestegen.
voornamelijk|mainly|principalmente|Er wonen voornamelijk studenten.
uiteindelijk|in the end|no fim, finalmente|Uiteindelijk kwam alles goed.
vanzelfsprekend|self-evident|óbvio, natural|Goede zorg is niet overal vanzelfsprekend.
de behoefte aan|need for|a necessidade de|Er is behoefte aan betaalbare woningen.
zich realiseren|to realise|dar-se conta|Ik realiseerde me dat ik te laat was.
de kloof|gap, divide|o abismo, a lacuna|De kloof tussen arm en rijk wordt groter.
ten koste gaan van|to be at the expense of|ser às custas de|Dat gaat ten koste van de kwaliteit.
aan de orde komen|to come up, to be discussed|ser discutido|Dat onderwerp komt straks aan de orde.
betwijfelen|to doubt, to question|pôr em dúvida|Ik betwijfel of dat werkt.
de aanpak|approach|a abordagem|Een andere aanpak levert misschien meer op.
opleveren|to yield, to bring in|render, gerar|Het onderzoek leverde verrassende resultaten op.
geleidelijk|gradually|gradualmente|De regels worden geleidelijk strenger.
omstreden|controversial|controverso|Het besluit is nog steeds omstreden.
nauwelijks|hardly|quase não|Er is nauwelijks iets veranderd.
de draagkracht|capacity, what you can bear|a capacidade (de pagar)|De bijdrage hangt af van je draagkracht.
onderschatten|to underestimate|subestimar|Onderschat de reistijd niet.
voortvloeien uit|to result from|decorrer de|Uit dat verdrag vloeien verplichtingen voort.`}
};
