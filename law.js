/* Klein juridisch: one legal word a day, seen in a real-life line. Dutch | English | Portuguese | the line | where you meet it. Seeing is enough. */
const LAW=`
de algemene voorwaarden|terms and conditions|os termos e condições|Door te bestellen gaat u akkoord met onze algemene voorwaarden.|Every web shop
de opzegtermijn|notice period|o aviso prévio|Er geldt een opzegtermijn van één maand.|Your lease or phone contract
de waarborgsom|deposit (formal word for borg)|a caução|De waarborgsom wordt na de huurperiode terugbetaald.|A rental contract
de huurovereenkomst|tenancy agreement|o contrato de aluguel|De huurovereenkomst wordt aangegaan voor onbepaalde tijd.|The first page of your lease
voor onbepaalde tijd|for an indefinite period|por tempo indeterminado|U krijgt een contract voor onbepaalde tijd.|A permanent job
de ondergetekende|the undersigned|o abaixo assinado|Ondergetekende verklaart dat de gegevens juist zijn.|The bottom of a form
de machtiging|authorisation|a autorização, a procuração|Met een machtiging kan iemand anders uw pakket ophalen.|Post office, pharmacy, bank
bezwaar maken|to object officially|apresentar objeção|U kunt binnen zes weken bezwaar maken.|The end of nearly every government letter
het besluit|decision (official)|a decisão|Tegen dit besluit kunt u bezwaar maken.|A letter from the municipality
de termijn|time limit|o prazo|De termijn begint op de dag na de datum van deze brief.|Under the word “bezwaar”
de boete|fine|a multa|U krijgt een boete als u niet op tijd betaalt.|Traffic, library, public transport
aansprakelijk|liable|responsável (legalmente)|Wij zijn niet aansprakelijk voor schade aan uw jas.|The sign in a cloakroom
de schade|damage, loss|o dano, o prejuízo|Meld de schade binnen drie dagen.|Your insurance
de ingebrekestelling|formal notice: last chance to do what you promised|a notificação formal|Met een ingebrekestelling geeft u de winkel een laatste termijn.|When a shop does not deliver
de deurwaarder|bailiff|o oficial de justiça|De deurwaarder brengt de brief persoonlijk.|After many unpaid reminders
de dagvaarding|summons|a citação|In de dagvaarding staat wanneer de zitting is.|The start of a court case
de rechtsbijstand|legal aid|a assistência jurídica|Heeft u een verzekering voor rechtsbijstand?|Insurance offers
het Juridisch Loket|free first legal advice desk|o balcão de orientação jurídica|Het Juridisch Loket geeft gratis eerste advies.|A good name to remember
de volmacht|power of attorney, proxy|a procuração|Met een volmacht kan iemand anders voor u stemmen.|Your voting pass
de akte|deed, certificate|a certidão, a escritura|Neem een kopie van uw geboorteakte mee.|The town hall
de getuige|witness|a testemunha|Bij een huwelijk zijn minstens twee getuigen nodig.|A wedding, and a trial
het recht op|the right to|o direito a|Iedereen heeft recht op een eerlijk proces.|The news
de verplichting|obligation|a obrigação|U heeft de verplichting om wijzigingen door te geven.|Letters about benefits
de overtreding|minor offence|a infração, a contravenção|Door rood rijden is een overtreding.|Traffic news
het misdrijf|serious offence|o crime, o delito grave|Diefstal is een misdrijf.|Crime news
aangifte doen|to report a crime|registrar ocorrência|U kunt online aangifte doen van diefstal.|The police website
de verdachte|suspect, accused|o suspeito, o réu|De verdachte is weer vrij.|The news
het slachtoffer|victim|a vítima|Het slachtoffer mag spreken tijdens de zitting.|The news
de advocaat|lawyer|o advogado, a advogada|U heeft recht op een advocaat.|Films, and real life
de officier van justitie|public prosecutor|o promotor de justiça|De officier van justitie eist twee jaar cel.|Court reports
de rechtbank|court (first level)|o tribunal de primeira instância|De zaak dient bij de rechtbank in Den Haag.|Court reports
de zitting|hearing|a audiência|De zitting is openbaar, u mag komen kijken.|The court website
de uitspraak|ruling (also: pronunciation)|a decisão; a pronúncia|De rechter doet over twee weken uitspraak.|The end of a hearing
het hoger beroep|appeal|a apelação|De verdachte gaat in hoger beroep.|The day after a ruling
vrijspreken|to acquit|absolver|De rechter sprak haar vrij.|Court reports
veroordelen tot|to sentence to|condenar a|Hij werd veroordeeld tot een taakstraf.|Court reports
de voorlopige hechtenis|pre-trial detention|a prisão preventiva|Hij zit al een jaar in voorlopige hechtenis.|Longer news articles
het bewijs|evidence|a prova|Er is niet genoeg bewijs.|Any crime series
de wet|law, act|a lei|De nieuwe wet gaat op 1 januari in.|The news
de Tweede Kamer|House of Representatives|a câmara dos deputados|De Tweede Kamer stemt dinsdag over de wet.|The news, and KNM
de grondwet|constitution|a constituição|Artikel 1 van de Grondwet verbiedt discriminatie.|KNM
het verdrag|treaty|o tratado|Veel landen hebben het verdrag ondertekend.|International news
de schending|violation|a violação|Dat is een schending van de mensenrechten.|International news
het Internationaal Strafhof|International Criminal Court|o Tribunal Penal Internacional|Het Internationaal Strafhof staat in Den Haag.|Den Haag
de misdaden tegen de menselijkheid|crimes against humanity|os crimes contra a humanidade|Hij staat terecht voor misdaden tegen de menselijkheid.|International news
terechtstaan|to stand trial|ser julgado|Zij moet terechtstaan voor fraude.|Court reports
de bevoegdheid|power, jurisdiction|a competência|De rechter heeft in deze zaak geen bevoegdheid.|Rulings
het vonnis|judgment|a sentença|Het vonnis telt meer dan honderd pagina’s.|Rulings
gegrond|well-founded, upheld|procedente|Uw bezwaar is gegrond.|The answer you hope for
ongegrond|unfounded, dismissed|improcedente|De klacht is ongegrond verklaard.|The answer you do not`.trim().split('\n').map((l,i)=>{const [nl,en,pt,ex,w]=l.split('|');return{id:'law-'+i,nl,en,pt,ex,w,au:'law-'+i}});
