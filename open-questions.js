// 294 domande aperte con risposta sintetica - Storia della Pedagogia
const OPEN_QUESTIONS = [
{
"l": 2,
"q": "Si analizzino le differenze sostanziali tra Socrate, Platone e Aristotele",
"a": "Socrate educa tramite dialogo e maieutica, stimolando la ricerca interiore; Platone affida allo Stato la formazione dei cittadini secondo ruoli e attitudini; Aristotele mira allo sviluppo razionale e distingue l'educazione dei cittadini dai lavori manuali."
},
{
"l": 2,
"q": "Che cos'è l'educazione per i Sofisti?",
"a": "Per i Sofisti l'educazione è una tecnica insegnabile che sviluppa competenze linguistiche, retoriche e civiche, permettendo di partecipare alla vita pubblica."
},
{
"l": 2,
"q": "Chi erano i Sofisti?",
"a": "Erano maestri itineranti dell'antica Grecia che, dietro compenso, insegnavano soprattutto retorica, argomentazione e virtù civica ai giovani."
},
{
"l": 2,
"q": "Si analizzi il ruolo degli scriba",
"a": "Gli scribi padroneggiavano scrittura e calcolo, strumenti essenziali per amministrare la città, registrare beni e leggi e conservare la cultura."
},
{
"l": 2,
"q": "Si analizzi il modello educativo ateniese",
"a": "Ad Atene l'educazione privata formava il cittadino: lettura, scrittura, musica e ginnastica; in seguito grammatica e retorica. L'accesso dipendeva da ceto e genere."
},
{
"l": 2,
"q": "Quali conseguenze causò l'introduzione del ferro?",
"a": "Il ferro rese più accessibili armi e strumenti agricoli, favorì l'espansione produttiva e militare e trasformò organizzazione sociale e rapporti di potere."
},
{
"l": 2,
"q": "Come si approcciava all'educazione la gente comune?",
"a": "L'educazione comune era soprattutto pratica e familiare: si apprendevano mestieri, tradizioni e norme sociali osservando gli adulti, con accesso limitato alla scuola."
},
{
"l": 2,
"q": "Si analizzi il modello educativo spartano",
"a": "Sparta organizzava un'educazione pubblica e collettiva, disciplinare e militare. Dai sette anni i maschi vivevano nell'agoghé; le femmine svolgevano attività fisica per la robustezza."
},
{
"l": 3,
"q": "Si specifichi la differenza tra didascalos, grammatistes e paidagogos",
"a": "Il didascalos insegnava musica e discipline di base; il grammatistes alfabetizzazione, lettura e scrittura; il paidagogos accompagnava e sorvegliava il ragazzo."
},
{
"l": 3,
"q": "Si definisca il ruolo del apter familias e la sua evoluzione",
"a": "Il pater familias esercitava autorità sui figli e ne curava l'educazione morale e civica. Col tempo, scuole e specialisti affiancarono la famiglia."
},
{
"l": 3,
"q": "In che modo, a Roma, il giovane diventa cittadino?",
"a": "Il giovane diventava cittadino attraverso educazione familiare, apprendistato e partecipazione alla vita pubblica; la toga virile segnava il passaggio all'età adulta."
},
{
"l": 3,
"q": "Quale cambiamento introdusse Vespasiano e quali furono le conseguenze?",
"a": "Vespasiano istituì cattedre pubbliche di retorica finanziate dallo Stato, dando sostegno stabile all'insegnamento e riconoscimento sociale ai docenti."
},
{
"l": 4,
"q": "Cosa si intende per Cristo-Logos?",
"a": "Cristo-Logos indica Cristo come Parola e Ragione divina: mediatore della rivelazione, maestro e guida dell'uomo verso la verità e la vita cristiana."
},
{
"l": 4,
"q": "Quali sono i punti fondamentali del pensiero di Clemente Alessandrino?",
"a": "Clemente unisce fede cristiana e cultura greca; concepisce il Logos come maestro e Cristo come pedagogo che guida l'uomo dalla conversione alla virtù."
},
{
"l": 4,
"q": "Si specifichino le differenze tra Editto di Milano e Editto di Tessalonica",
"a": "L'Editto di Milano (313), emanato da Costantino e Licinio, garantì libertà di culto; l'Editto di Tessalonica (380), di Teodosio, impose il cristianesimo niceno come religione imperiale."
},
{
"l": 4,
"q": "Quali cambiamenti comportò il Cristianesimo nell'educazione?",
"a": "Il cristianesimo valorizzò la persona, la carità e la formazione morale e religiosa; ampliò l'educazione comunitaria e favorì catechesi, scuole ecclesiastiche e istruzione del clero."
},
{
"l": 4,
"q": "Si spieghi il ruolo della famiglia nell'educazione cristiana",
"a": "La famiglia trasmetteva la fede e i comportamenti cristiani attraverso l'esempio, la preghiera e la vita quotidiana, in continuità con la comunità ecclesiale."
},
{
"l": 4,
"q": "Come era attuata l'educazione nel mondo cristiano?",
"a": "L'educazione avveniva in famiglia e nella comunità, mediante catechesi, liturgia, Scritture ed esempio; monasteri e chiese divennero centri di formazione."
},
{
"l": 4,
"q": "Quali elementi introduce il pensiero di Clemente Alessandrino?",
"a": "Clemente valorizza ragione e filosofia greca come preparazione alla fede; pone Cristo-Logos al centro e interpreta l'educazione come guida progressiva alla virtù."
},
{
"l": 4,
"q": "che rapporto intercorse tra Cristianesimo e istituzioni educative?",
"a": "Il cristianesimo trasformò gradualmente le istituzioni antiche: comunità e Chiesa organizzarono catechesi, scuole per il clero e, più tardi, strutture monastiche ed episcopali."
},
{
"l": 4,
"q": "Quali sono i fondamenti dell'opera Il Pedagogo?",
"a": "Nel Pedagogo Clemente presenta Cristo come educatore dell'umanità: corregge i comportamenti, insegna la vita virtuosa e conduce il credente alla maturità spirituale."
},
{
"l": 4,
"q": "Cosa sono le scuole dei catecumeni?",
"a": "Erano luoghi di catechesi per chi si preparava al battesimo: vi si insegnavano dottrina, Scritture e condotta cristiana prima dell'ingresso pieno nella comunità."
},
{
"l": 4,
"q": "La formazione del clero.",
"a": "La formazione del clero avveniva attraverso studio delle Scritture e della dottrina, pratica liturgica e disciplina morale, inizialmente presso comunità e scuole ecclesiastiche."
},
{
"l": 5,
"q": "Quale novità introduce la pedagogia di Agostino?",
"a": "Agostino riconosce l'infanzia come fase specifica, da educare moralmente; sostiene che la verità è illuminata da Dio e interiormente riconosciuta dall'allievo."
},
{
"l": 5,
"q": "Quali sono i caratteri principali della pedagogia di Sant'Agostino?",
"a": "Per Agostino il vero maestro è Dio, che illumina interiormente; l'insegnante umano guida con parole e domande, ma l'allievo apprende riconoscendo la verità dentro di sé."
},
{
"l": 5,
"q": "Cosa intende Gerolamo per educazione integrale della persona?",
"a": "Girolamo intende una formazione che sviluppi insieme dimensione morale, religiosa e intellettuale, adattandosi all'età e alle capacità della persona."
},
{
"l": 5,
"q": "Che pedagogia propone san Girolamo?",
"a": "Girolamo propone una pedagogia cristiana fondata sulle Scritture, sulla disciplina e sull'esempio; promuove una solida istruzione anche per le fanciulle."
},
{
"l": 5,
"q": "Quali sono i 4 punti in cui si articola il pensiero di Clemente?",
"a": "Clemente descrive Cristo-Logos come maestro, la pedagogia come guida alla virtù, la filosofia come preparazione alla fede e la formazione come percorso spirituale."
},
{
"l": 6,
"q": "Quali differenze vi furono tra Alto e Basso Medioevo?",
"a": "L'Alto Medioevo fu segnato da crisi, ruralizzazione e centralità monastica; nel Basso Medioevo città e commerci rinacquero e si svilupparono scuole laiche e università."
},
{
"l": 6,
"q": "Quando e come nascono le scuole parrocchiali?",
"a": "Le scuole parrocchiali si diffusero nell'Alto Medioevo presso le chiese per istruire i fanciulli, soprattutto nella lettura, nel canto e nei rudimenti della dottrina cristiana."
},
{
"l": 6,
"q": "Come funzionava il sistema scolastico nel Sacro Romano Impero?",
"a": "Carlo Magno promosse scuole parrocchiali, episcopali e monastiche, oltre alla Scuola Palatina; la rete formava clero e funzionari e diffondeva un insegnamento religioso di base."
},
{
"l": 6,
"q": "Quale fu lo scopo del capitolare Olonnese?",
"a": "Il capitolare di Olona, emanato da Lotario nell'825, organizzò scuole in alcune città del Regno d'Italia per formare il clero e limitare gli spostamenti degli studenti."
},
{
"l": 6,
"q": "La scuola episcopale.",
"a": "La scuola episcopale, presso la cattedrale e sotto il vescovo, formava il clero e preparava alla vita religiosa attraverso latino, Scrittura, liturgia e arti liberali."
},
{
"l": 6,
"q": "Il ruolo della famiglia nell'educazione medioevale.",
"a": "La famiglia medievale trasmetteva fede, ruoli e competenze pratiche; l'apprendimento avveniva soprattutto per imitazione e, nelle famiglie agiate, tramite precettori."
},
{
"l": 6,
"q": "In che rapporto erano cultura religiosa e cultura popolare?",
"a": "La cultura religiosa dominava la cultura scritta, mentre quella popolare si trasmetteva oralmente. Si influenzavano reciprocamente attraverso feste, predicazione, racconti e tradizioni."
},
{
"l": 6,
"q": "Quali erano le tecniche di apprendimento nelle scuole?",
"a": "Si usavano lettura ad alta voce, ripetizione e memorizzazione, dettatura e commento dei testi; l'apprendimento era spesso collettivo e centrato sull'autorità del maestro."
},
{
"l": 6,
"q": "Cos'era la Schola conventuale?",
"a": "Era la scuola del monastero, destinata alla formazione dei monaci e alla preparazione religiosa e culturale; conservava e trascriveva testi, insegnando latino e arti liberali."
},
{
"l": 6,
"q": "Le differenze tra Schola interna ed externa",
"a": "La schola interna formava i futuri monaci; l'externa accoglieva anche ragazzi non destinati alla vita monastica, offrendo un'istruzione di base."
},
{
"l": 6,
"q": "Cosa introdussero le scuole in lingua volgare?",
"a": "Introdussero l'insegnamento e la produzione scritta nelle lingue parlate, rendendo l'istruzione più accessibile a laici e ceti urbani."
},
{
"l": 6,
"q": "Come cambia l'educazione in città dopo l'anno Mille?",
"a": "Dopo il Mille la crescita urbana favorì scuole comunali, scuole d'abaco e insegnamento laico; aumentarono alfabetizzazione e formazione legata a commercio e professioni."
},
{
"l": 6,
"q": "Come nascono le università?",
"a": "Le università nacquero dall'aggregazione spontanea di studenti e maestri in corporazioni, poi riconosciute da autorità civili o ecclesiastiche; offrivano studi superiori e titoli."
},
{
"l": 6,
"q": "Le fasi della formazione del cavaliere",
"a": "Il cavaliere era formato da paggio, poi scudiero e infine cavaliere: apprendeva servizio di corte, uso delle armi, equitazione, disciplina e ideali di lealtà."
},
{
"l": 7,
"q": "Quali furono i cambiamenti in atto nel Quattrocento?",
"a": "Nel Quattrocento crebbero città e corti, si rafforzarono gli Stati, si diffuse la stampa e si riscoprirono i classici; l'Umanesimo pose l'uomo al centro della cultura."
},
{
"l": 7,
"q": "Quali implicazioni ebbe l'Umanesimo sulla pedagogia?",
"a": "L'Umanesimo valorizzò lingua e testi classici, dignità e capacità umane; promosse una formazione armonica, letteraria, morale e fisica, rivolta alla vita civile."
},
{
"l": 7,
"q": "Come avviene il processo educativo per Tommaso?",
"a": "Per Tommaso l'allievo apprende attivamente: il maestro offre segni e guida, ma la conoscenza nasce dall'intelletto dell'allievo, che passa dalla potenza all'atto."
},
{
"l": 7,
"q": "Quali sono le idee fondamentali de Il Principe di Machiavelli",
"a": "Machiavelli descrive la politica secondo i rapporti reali di potere: il principe deve mantenere lo Stato con virtù, prudenza e capacità di adattarsi alla fortuna."
},
{
"l": 7,
"q": "Quale ruolo rivestono i classici per Erasmo?",
"a": "Per Erasmo i classici sono strumenti di eloquenza e saggezza morale; vanno letti criticamente e conciliati con la cultura cristiana."
},
{
"l": 7,
"q": "Per Umanesimo si intende:",
"a": "L'Umanesimo è un movimento culturale che riscopre l'antichità classica e pone al centro l'essere umano, la sua dignità, ragione e possibilità di formazione."
},
{
"l": 7,
"q": "Quali sono le implicazioni etico-politiche della pedagogia di San Tommaso?",
"a": "Tommaso lega educazione e bene comune: la formazione morale e razionale rende possibile la virtù e una convivenza ordinata, sotto leggi orientate alla giustizia."
},
{
"l": 7,
"q": "Quali teorie anticipa san Tommaso?",
"a": "Anticipa una concezione attiva dell'apprendimento: il maestro orienta, ma non trasferisce la conoscenza; l'allievo sviluppa le proprie potenzialità attraverso esercizio e ragione."
},
{
"l": 7,
"q": "Quale è la differenza tra maestri e Maestro",
"a": "I maestri umani guidano mediante parole e segni; il Maestro in senso pieno è Cristo, che illumina interiormente e rende possibile la conoscenza della verità."
},
{
"l": 7,
"q": "Si confrontino Baldesar Castiglione e Giovanni della Casa.",
"a": "Castiglione delinea il cortigiano ideale, equilibrato nelle lettere, nelle armi e nelle arti; Della Casa insegna le regole del decoro e della convivenza sociale."
},
{
"l": 7,
"q": "Cosa si intende per teoria aristotelica di potenza e atto?",
"a": "La potenza è la possibilità di essere o diventare qualcosa; l'atto è la realizzazione concreta di quella possibilità. L'educazione accompagna il passaggio dalla potenza all'atto."
},
{
"l": 8,
"q": "Quali sono i caratteri dell'umnesimo di Rabelais?",
"a": "Rabelais propone un umanesimo enciclopedico, libero e concreto: unisce lingue classiche, scienze, osservazione, esercizio fisico e morale, criticando l'apprendimento mnemonico."
},
{
"l": 8,
"q": "Qual è il senso dell'opera Gargantua e Pantagruel?",
"a": "Il romanzo contrappone l'educazione scolastica sterile a una formazione ampia e attiva, basata su esperienza, ragione, scienze e libertà; critica anche guerra e autoritarismo."
},
{
"l": 8,
"q": "Quali sono le idee chiave della pedagogia di Montaigne?",
"a": "Montaigne privilegia giudizio autonomo, esperienza e conoscenza di sé; propone un apprendimento dialogico, concreto e moderato, capace di formare persone sagge più che erudite."
},
{
"l": 9,
"q": "La proposta educativa di Filippo Melantone.",
"a": "Melantone organizzò scuole protestanti e programmi di studi umanistici, promuovendo latino, greco, arti liberali e formazione religiosa per rendere accessibili le Scritture."
},
{
"l": 9,
"q": "Quali conseguenze ebbe la Riforma Protestante sull'istruzione?",
"a": "La Riforma favorì alfabetizzazione e scuole in lingua volgare per leggere la Bibbia, promosse l'istruzione pubblica e affidò ai principi e alle città responsabilità scolastiche."
},
{
"l": 9,
"q": "Si analizzi il modello scolastico dei Gesuiti.",
"a": "I Gesuiti organizzarono scuole gerarchiche e disciplinate, con classi, programmi comuni, esercizi, ripetizione, esami ed emulazione; la Ratio Studiorum uniformò il metodo."
},
{
"l": 9,
"q": "Quali erano i gradi dell'istruzione gesuitica?",
"a": "Il percorso gesuitico prevedeva grammatica, umanità e retorica, poi studi superiori di filosofia e teologia; gli studi classici costituivano la base."
},
{
"l": 9,
"q": "Cosa si intende per pedagogia dell'emulazione e della competizione",
"a": "Emulazione e competizione motivano gli allievi attraverso confronto, gare, premi e riconoscimenti; il metodo stimola impegno e disciplina, ma può accentuare rivalità."
},
{
"l": 10,
"q": "Quali opere scrisse Comenio?",
"a": "Comenio scrisse la Didactica magna, l'Orbis sensualium pictus, la Janua linguarum reserata e la Pampaedia, opere per un'istruzione universale e graduale."
},
{
"l": 10,
"q": "Quali furono i punti cardine della pedagogia di Comenio?",
"a": "La pedagogia di Comenio è universale, graduale e conforme alla natura: partire dalle cose e dai sensi, procedere dal semplice al complesso e insegnare tutto a tutti."
},
{
"l": 10,
"q": "Quali critiche mosse Comenio all'istituzione scolastica della sua epoca?",
"a": "Comenio criticò una scuola riservata a pochi, astratta, verbale e punitiva; propose metodi intuitivi, graduali, ordinati e rispettosi dei tempi di apprendimento."
},
{
"l": 11,
"q": "Si indichi il pensiero pedagogico di Locke.",
"a": "Locke propone un'educazione pratica e individualizzata, fondata su abitudine, ragione e autodisciplina; mira a formare il carattere del gentiluomo più che l'erudizione."
},
{
"l": 11,
"q": "Si spieghino i principi di ciclicità e consequenzialità.",
"a": "La ciclicità riprende gli stessi contenuti a livelli progressivamente più profondi; la consequenzialità li ordina dal semplice al complesso, costruendo nuove conoscenze sulle precedenti."
},
{
"l": 11,
"q": "Si sintetizzi il decalogo di Comenio",
"a": "Il decalogo di Comenio sostiene che l'educazione deve essere universale, graduale e naturale; partire dai sensi e dalle cose, procedere con ordine e formare l'intera persona."
},
{
"l": 11,
"q": "Com'era articolata l'istruzione per Comenio?",
"a": "Comenio divide l'istruzione in quattro periodi di sei anni: scuola materna, vernacolare, latino-ginnasio e accademia, ciascuno adatto a età e contenuti."
},
{
"l": 12,
"q": "Quali sono per Locke le materie più importanti? Perchè?",
"a": "Locke privilegia virtù, ragione e buone abitudini; considera importanti educazione morale, esercizio fisico, lingue, matematica e conoscenze utili alla vita pratica."
},
{
"l": 13,
"q": "Qual è il fulcro della pedagogia di Rousseau?",
"a": "Rousseau pone al centro il bambino e il suo sviluppo naturale: educare significa rispettarne tempi e bisogni, preservando la libertà e preparando l'autonomia."
},
{
"l": 13,
"q": "Come intende Kant l'Illuminismo?",
"a": "Per Kant l'Illuminismo è l'uscita dell'uomo dallo stato di minorità, cioè il coraggio di usare la propria ragione senza guida altrui."
},
{
"l": 13,
"q": "Quale rivoluzione compie la pedagogia di Rousseau?",
"a": "Rousseau sposta il centro dell'educazione dall'adulto al bambino: non imporre precocemente norme e nozioni, ma seguire lo sviluppo naturale e l'esperienza."
},
{
"l": 13,
"q": "Cosa si intende per formula dell'educazione negativa?",
"a": "L'educazione negativa protegge il bambino da imposizioni e corruzione sociale, senza impartire precocemente lezioni morali; prepara condizioni perché impari dall'esperienza."
},
{
"l": 13,
"q": "Quali idee pedagogiche sono sviluppate nell'Emilio?",
"a": "Nell'Emilio Rousseau propone una crescita per fasi, apprendimento dall'esperienza, educazione negativa, autonomia, rispetto dello sviluppo e una formazione morale e sociale graduale."
},
{
"l": 13,
"q": "Quali novità introdussel'illuminismo?",
"a": "L'Illuminismo promosse ragione, scienza, laicità e diffusione del sapere; sostenne riforme scolastiche, istruzione pubblica e critica dei privilegi e dell'autorità tradizionale."
},
{
"l": 13,
"q": "Cosa si intende per Contratto sociale?",
"a": "Il Contratto sociale è l'accordo con cui gli individui costituiscono una comunità politica e obbediscono alla volontà generale, conservando libertà e uguaglianza civica."
},
{
"l": 13,
"q": "Quali conseguenze ebbe l'Illuminismo per l'educazione?",
"a": "L'Illuminismo rafforzò l'idea di istruzione pubblica e laica, utile al progresso e alla cittadinanza; diffuse alfabetizzazione e progetti di riforma scolastica."
},
{
"l": 14,
"q": "Cosa si intende per metodo educativo positivo?",
"a": "Il metodo positivo impartisce contenuti e modelli in modo diretto, guidando il bambino con spiegazioni e regole; Rousseau lo oppone all'educazione negativa delle prime fasi."
},
{
"l": 15,
"q": "L'esperienza di Stans.",
"a": "Pestalozzi accolse a Stans bambini poveri e orfani, creando una comunità educativa familiare; unì istruzione elementare, lavoro, cura affettiva e formazione morale."
},
{
"l": 15,
"q": "Quali sono le caratteristiche basilari del metodo di Pestalozzi?",
"a": "Il metodo di Pestalozzi procede dal semplice al complesso e dall'intuizione all'astrazione; integra testa, cuore e mano e valorizza esperienza, amore e gradualità."
},
{
"l": 15,
"q": "Si sintetizzi l'esperienza di Yverdun di Pestalozzi",
"a": "A Yverdon Pestalozzi diresse un istituto internazionale dove applicò il metodo intuitivo, l'insegnamento graduale e la convivenza educativa; difficoltà organizzative ne causarono la chiusura."
},
{
"l": 15,
"q": "Quali principi sono contenuti nell'opera Come Gertrude istruisce i suoi figli?",
"a": "L'opera sostiene che l'educazione parte dall'intuizione e dall'esperienza; propone esercizi progressivi, apprendimento attivo e sviluppo integrale di testa, cuore e mano."
},
{
"l": 15,
"q": "Si specifichino i concetti di forma, numero e nome.",
"a": "Forma, numero e nome sono gli elementi intuitivi fondamentali: la forma si conosce tramite disegno, il numero con il calcolo, il nome attraverso il linguaggio."
},
{
"l": 15,
"q": "Nel suo romanzo, quale impostazione dà Pestalozzi alla scuola?",
"a": "In Leonardo e Gertrude Pestalozzi presenta la scuola come comunità morale e pratica, legata alla famiglia e alla vita del villaggio, capace di contrastare miseria e degrado."
},
{
"l": 15,
"q": "Quali idee sono espresse nel romanzo Leonardo e Gertrude?",
"a": "Il romanzo mostra che educazione familiare, lavoro, istruzione e riforma sociale possono migliorare le condizioni popolari; Gertrude incarna una madre educatrice."
},
{
"l": 15,
"q": "Si confronti la pedagogia di Rousseau con quella del Pestalozzi.",
"a": "Rousseau tutela la spontaneità e lo sviluppo naturale del bambino; Pestalozzi ne riprende l'intuizione ma aggiunge relazione affettiva, istruzione popolare e metodo sistematico."
},
{
"l": 16,
"q": "Si spieghi il ruolo dell'intellettuale in Fichte",
"a": "L'intellettuale, per Fichte, deve guidare moralmente la nazione: educare il popolo all'autonomia, alla responsabilità e all'unità attraverso un rinnovamento culturale."
},
{
"l": 16,
"q": "Somiglianze e differenze tra Rousseau e Fichte.",
"a": "Entrambi criticano l'educazione autoritaria e valorizzano libertà e sviluppo; Rousseau parte dalla natura individuale, Fichte da una formazione nazionale e morale organizzata."
},
{
"l": 16,
"q": "Cosa intende Schiller con il gioco?",
"a": "Per Schiller il gioco armonizza sensibilità e ragione; nell'attività ludica l'uomo è libero e sviluppa integralmente la propria umanità."
},
{
"l": 16,
"q": "Che ruolo assume la donna per la de Saussure?",
"a": "La donna è educatrice primaria: modella carattere e sentimenti dei figli e deve ricevere una formazione che le permetta di svolgere consapevolmente questo compito."
},
{
"l": 16,
"q": "Quali sono i fondamenti della pedagogia della De Saussure?",
"a": "De Saussure propone un'educazione femminile attenta allo sviluppo morale e intellettuale, basata sull'osservazione del bambino, sulla maternità educativa e su una guida affettuosa."
},
{
"l": 16,
"q": "Cosa critica Albertine Necker in Rousseau?",
"a": "Necker critica in Rousseau la scarsa attenzione alla socializzazione e alla necessità di una guida adulta; contesta una libertà educativa troppo astratta e poco applicabile."
},
{
"l": 16,
"q": "Quali concetti esprime Goethe ne La provincia pedagogica?",
"a": "La provincia pedagogica di Goethe rappresenta una comunità che educa attraverso arte, lavoro e rituali; coltiva talenti individuali entro un ordine condiviso."
},
{
"l": 17,
"q": "Cosa intende Schelling per unità del sapere?",
"a": "Per Schelling il sapere è un'unità organica: natura e spirito, conoscenza e arte sono manifestazioni connesse dell'Assoluto e vanno comprese nella loro relazione."
},
{
"l": 17,
"q": "Cosa sono i giardini d'infanzia?",
"a": "I giardini d'infanzia sono istituzioni prescolari create da Froebel, dove il bambino apprende giocando, manipolando materiali e svolgendo attività guidate."
},
{
"l": 17,
"q": "Che concezione dell'infanzia ha Froebel?",
"a": "Froebel considera l'infanzia una fase creativa in cui l'interiorità si esprime nel gioco; l'adulto deve favorire liberamente lo sviluppo delle potenzialità."
},
{
"l": 17,
"q": "Quali sono i tre aspetti del pensiero educativo di Froebel?",
"a": "I tre aspetti sono la continuità tra natura e spirito, il gioco come attività educativa e l'uso di doni e occupazioni per esprimere e conoscere il mondo."
},
{
"l": 17,
"q": "Quale ruolo deve svolgere lo stato secondo Fichte?",
"a": "Lo Stato deve organizzare un'educazione nazionale universale e coerente, sottratta alla frammentazione, per formare cittadini consapevoli e rinnovare la società tedesca."
},
{
"l": 17,
"q": "Quali idee sono espresse da Fichte nel Discorso alla nazione tedesca?",
"a": "Nei Discorsi Fichte invoca una nuova educazione nazionale, capace di formare persone autonome, morali e solidali, superando egoismo e dipendenza attraverso metodi attivi."
},
{
"l": 18,
"q": "In che modo per Hegel si forma l'uomo?",
"a": "Per Hegel l'uomo si forma superando l'immediatezza: famiglia, società civile e Stato lo introducono progressivamente a cultura, disciplina, razionalità e vita etica."
},
{
"l": 18,
"q": "Quali caratteri presenza la pedagogia di Hegel?",
"a": "La pedagogia hegeliana è storica e sociale: educare significa disciplinare gli impulsi, accedere alla cultura oggettiva e diventare liberi attraverso istituzioni e vita comune."
},
{
"l": 18,
"q": "Quali critiche Herbart muove a Locke e a Rousseau?",
"a": "Herbart critica Locke per l'empirismo riduttivo e Rousseau per l'educazione negativa e l'eccessiva fiducia nella natura; sostiene istruzione sistematica e direzione educativa."
},
{
"l": 18,
"q": "Si analizzi la tripartizione di Herbart.",
"a": "La tripartizione herbartiana comprende governo, che disciplina il comportamento; istruzione, che sviluppa interessi e rappresentazioni; educazione morale, che forma il carattere."
},
{
"l": 18,
"q": "Cosa si intende per teoria dei doni?",
"a": "La teoria dei doni di Froebel usa oggetti semplici, come sfera, cubo e cilindro, per far esplorare al bambino forme, relazioni e leggi della realtà mediante il gioco."
},
{
"l": 19,
"q": "Che differenza intercorre tra interesse conoscitivo ed empatico?",
"a": "L'interesse conoscitivo riguarda il sapere e la comprensione; quello empatico concerne i rapporti con gli altri, la partecipazione e la vita morale."
},
{
"l": 19,
"q": "Quale differenza c'è tra interessi oggettivi e soggettivi?",
"a": "Gli interessi oggettivi derivano dai contenuti e dal mondo conosciuto; quelli soggettivi riguardano il coinvolgimento personale e le inclinazioni dell'allievo."
},
{
"l": 19,
"q": "Che ruolo svolge l'educatore per Herbart?",
"a": "L'educatore dirige e organizza l'ambiente, suscita interessi molteplici e guida la formazione morale, senza limitarsi a trasmettere nozioni."
},
{
"l": 20,
"q": "Cosa si intende per pedagogie borghesi?",
"a": "Sono pedagogie legate alla classe borghese, ai suoi valori di istruzione, disciplina, merito, lavoro e mobilità sociale, rivolte alla formazione del cittadino e del professionista."
},
{
"l": 20,
"q": "Quali conseguenze ebbe la pedagogia di Herbart?",
"a": "La pedagogia di Herbart influenzò la scuola formale e sistematica, valorizzando programmazione, istruzione e formazione morale; talvolta favorì didattica rigida e trasmissiva."
},
{
"l": 20,
"q": "Quali aspetti mise in luce la pedagogia di Herbart?",
"a": "Herbart mise in luce il ruolo dell'interesse, delle rappresentazioni pregresse e della guida docente; collegò didattica e formazione morale del carattere."
},
{
"l": 21,
"q": "Quale nuovo modello fu istituito al posto di quello dell'antico Regime?",
"a": "Dopo l'Ancien Régime si affermò il modello scolastico nazionale e pubblico, promosso dallo Stato, con istruzione di base più ampia e laica."
},
{
"l": 21,
"q": "Com'era il modello educativo dell'Ancient Regime?",
"a": "L'educazione dell'Ancien Régime era gerarchica e diseguale: Chiesa e ceti privilegiati controllavano l'istruzione, mentre la maggioranza aveva accesso limitato."
},
{
"l": 22,
"q": "Quali progressi vi furono con la Rivoluzione industriale?",
"a": "La Rivoluzione industriale aumentò produzione, trasporti e urbanizzazione, introdusse macchine e fabbriche e trasformò lavoro, organizzazione sociale e domanda di competenze."
},
{
"l": 22,
"q": "Quali cambiamenti produsse la Restaurazione?",
"a": "La Restaurazione ripristinò monarchie e autorità tradizionali, rafforzò censura e controllo religioso e limitò alcune riforme liberali, pur senza arrestare le trasformazioni sociali."
},
{
"l": 23,
"q": "Qual'è la differenza tra libertà del citoyen e libertà del bourgeois?",
"a": "Il citoyen gode libertà politiche e partecipa alla sovranità; il bourgeois tutela soprattutto libertà individuali, proprietà e attività economica."
},
{
"l": 23,
"q": "Si analizzino le differenze tra il pensiero di De Maistre e quello di Constant",
"a": "De Maistre difende autorità, tradizione e religione come fondamenti dell'ordine; Constant sostiene libertà individuali, rappresentanza e limiti al potere politico."
},
{
"l": 23,
"q": "Si riassuma la vita e il pensiero di Constant",
"a": "Constant (1767-1830), liberale franco-svizzero, distingue libertà antica e moderna e difende diritti individuali, costituzionalismo e governo rappresentativo contro il dispotismo."
},
{
"l": 24,
"q": "Quali idee vengono esposte nell'opera Nuovi saggi di antropologia?",
"a": "I Nuovi saggi di antropologia di Maine de Biran analizzano l'interiorità, lo sforzo volontario e l'abitudine come esperienze fondamentali per conoscere il soggetto."
},
{
"l": 24,
"q": "Si sintetizzi l'opera di Cousin.",
"a": "Cousin sostiene un eclettismo che seleziona elementi validi delle filosofie, valorizza la ragione e promuove un sistema scolastico statale e morale."
},
{
"l": 24,
"q": "Quali sono gli effetti dell'abitudine secondo Maine de Biran?",
"a": "L'abitudine stabilizza le condotte e rende automatiche le azioni; può facilitare l'apprendimento, ma anche ridurre consapevolezza e libertà se diventa meccanica."
},
{
"l": 25,
"q": "Com'era intesa la cultura ottimale all'epoca di Enrico VIII?",
"a": "Alla corte di Enrico VIII la cultura ottimale univa formazione umanistica, lingue classiche, retorica e abilità pratiche, in funzione religiosa e di governo."
},
{
"l": 26,
"q": "Che tipo di istruzione ricevevano i figli della borghesia benestante?",
"a": "I figli della borghesia benestante ricevevano lezioni private o frequentavano scuole di grammatica; studiavano latino, religione, scrittura e competenze utili alla carriera."
},
{
"l": 26,
"q": "Quali caratteristiche assunsero le petty school?",
"a": "Le petty schools erano scuole elementari locali, spesso di iniziativa privata, per i più piccoli; insegnavano lettura, scrittura, catechismo e primi rudimenti."
},
{
"l": 26,
"q": "Com'era costituito il metodo di insegnamento in Inghilterra nel 1600?",
"a": "L'insegnamento inglese del Seicento era spesso basato su recitazione, disciplina e memorizzazione; scuole di grammatica preparavano ai livelli superiori con il latino."
},
{
"l": 27,
"q": "Quali sono le qualità di Robinson Crusoe?",
"a": "Robinson è intraprendente, laborioso, prudente e capace di adattarsi; organizza risorse e lavoro, incarnando autonomia individuale e spirito borghese."
},
{
"l": 28,
"q": "Quale rivoluzione apporta il pensiero di Defoe?",
"a": "Defoe celebra l'individuo pratico e l'autonomia economica: il successo deriva da lavoro, iniziativa e calcolo, in contrasto con i vincoli aristocratici tradizionali."
},
{
"l": 28,
"q": "Si rifletta sulla figura del mercante enciclopedico.",
"a": "Il mercante enciclopedico possiede competenze ampie: commercio, contabilità, geografia, lingue e conoscenze pratiche; unisce esperienza economica e curiosità intellettuale."
},
{
"l": 28,
"q": "Come Defoe definisce il denaro?",
"a": "Per Defoe il denaro è misura del valore e mezzo per accumulare, scambiare e organizzare la vita economica; esprime anche la responsabilità e il successo individuale."
},
{
"l": 29,
"q": "Come mai la Rivoluzione Industriale avvenne proprio in Inghilterra?",
"a": "L'Inghilterra aveva carbone e risorse, capitali, mercati coloniali, innovazioni, reti commerciali e istituzioni relativamente favorevoli all'impresa e agli investimenti."
},
{
"l": 29,
"q": "Cosa si intende per equazione povertà/colpa?",
"a": "L'equazione povertà/colpa è l'idea che la miseria derivi da vizi e mancanza di volontà individuale, oscurando cause strutturali ed economiche."
},
{
"l": 30,
"q": "Quali furono le iniziative scolastiche adottate nel 1700 in Inghilterra?",
"a": "Nel Settecento si svilupparono scuole di carità e domenicali, istruzione elementare per i poveri e metodi monitoriali; l'accesso restò diseguale."
},
{
"l": 31,
"q": "Con la Rivoluzione industriale che differenze assunsero città e campagna?",
"a": "La città crebbe con fabbriche, popolazione e quartieri operai, mentre la campagna perse manodopera e si riorganizzò verso produzione agricola orientata al mercato."
},
{
"l": 32,
"q": "In che modo nasce l'operaio specializzato?",
"a": "L'operaio specializzato nasce da divisione del lavoro e apprendistato: padroneggia una fase o macchina specifica, acquisendo competenze tecniche nel sistema manifatturiero."
},
{
"l": 33,
"q": "Cosa intendeva Ferguson con l'espressione \"l'ignoranza è la madre dell'operosità come della superstizione\"?",
"a": "Ferguson osserva che la divisione del lavoro rende i lavoratori produttivi ma li può mantenere ignoranti e superstiziosi; l'abilità ripetitiva non garantisce cultura."
},
{
"l": 33,
"q": "Quali cambiamenti avvengono per Engels dalle corporazioni alla manifattura?",
"a": "Per Engels la manifattura sostituisce le corporazioni: concentra lavoratori e suddivide i compiti, riducendo l'autonomia artigiana e preparando la grande industria."
},
{
"l": 33,
"q": "Che cosa garantiva ai giovani il lavoro nelle forme preindustriali?",
"a": "Il lavoro preindustriale garantiva apprendistato, trasmissione di un mestiere e inserimento nella comunità; collegava formazione pratica e vita adulta."
},
{
"l": 34,
"q": "Quali idee espresse Godwin nella sua opera?",
"a": "Godwin critica governo, proprietà e istituzioni coercitive; auspica ragione, libertà e istruzione per superare ignoranza e ingiustizia, favorendo una società cooperativa."
},
{
"l": 34,
"q": "Che cosa impose il dominio della grande industria?",
"a": "La grande industria impose disciplina di fabbrica, divisione estrema dei compiti, orari rigidi e dipendenza salariale, trasformando relazioni sociali e condizioni di vita."
},
{
"l": 34,
"q": "Quali erano i principi base dell'utilitarismo?",
"a": "L'utilitarismo valuta le azioni in base all'utilità e al benessere che producono; promuove riforme razionali orientate al maggior benessere collettivo."
},
{
"l": 35,
"q": "Come funzionava il modello scolastico di Lancaster?",
"a": "Il metodo monitoriale organizzava grandi classi con pochi maestri e alunni monitori che insegnavano ai compagni in piccoli gruppi, sotto la supervisione del docente."
},
{
"l": 36,
"q": "Che tipo di formazione ricevette John Stuart Mill?",
"a": "Mill ricevette dal padre un'educazione precocissima e rigorosa: studiò greco, latino, logica, economia e filosofia, con poco spazio per gioco e socialità."
},
{
"l": 36,
"q": "Di cosa tratta il libro Una nuova visione della società^",
"a": "In Una nuova visione della società Owen illustra le condizioni di New Lanark e sostiene che ambiente e istituzioni formano il carattere; propone riforme educative e sociali."
},
{
"l": 36,
"q": "Cos'è per Owen l'educazione?",
"a": "Per Owen l'educazione forma il carattere attraverso l'ambiente; deve sviluppare ragione, cooperazione e competenze, prevenendo ignoranza e comportamenti dannosi."
},
{
"l": 37,
"q": "In cosa consiste l'originalità di Owen?",
"a": "Owen unì riforma sociale e istruzione: migliorò condizioni dei lavoratori, vietò il lavoro infantile più nocivo e istituì scuole e servizi per le famiglie."
},
{
"l": 37,
"q": "Perchè per Owen è importante la coscienza razionale di sè?",
"a": "La coscienza razionale di sé permette di comprendere come ambiente ed esperienze formino il carattere; favorisce autonomia, autocontrollo e trasformazione consapevole della società."
},
{
"l": 38,
"q": "Quali sono per Owen le conseguenze dannose del lavoro minorile?",
"a": "Il lavoro minorile sottraeva ai bambini istruzione e gioco, danneggiava salute e sviluppo e perpetuava povertà, ignoranza e dipendenza."
},
{
"l": 38,
"q": "Quali soluzioni propone Owen?",
"a": "Owen propose limiti al lavoro minorile, istruzione gratuita, migliori abitazioni e condizioni lavorative, scuole per l'infanzia e riforma dell'ambiente sociale."
},
{
"l": 39,
"q": "Quali prassi abolì Owen negli stabilimenti? Cosa invece introdusse?",
"a": "A New Lanark abolì multe, punizioni e sfruttamento dei bambini; introdusse orari meno gravosi, salari e servizi migliori, istruzione e assistenza."
},
{
"l": 39,
"q": "Perchè Owen ritiene negative le punizioni corporali?",
"a": "Le punizioni corporali producono paura e obbedienza esteriore, non ragione né virtù; peggiorano il carattere e non correggono le cause ambientali della condotta."
},
{
"l": 39,
"q": "Cosa significa l'espressione \"istruitevi e il mondo diverrà felice\"?",
"a": "L'istruzione diffonde ragione e conoscenza, riducendo ignoranza e conflitti; una società educata può diventare più cooperativa, felice e giusta."
},
{
"l": 40,
"q": "I quali ambiti intervenne Owen?",
"a": "Owen intervenne su fabbrica, lavoro, istruzione, abitazioni, assistenza sociale e organizzazione comunitaria, trattandoli come aspetti interdipendenti della formazione umana."
},
{
"l": 40,
"q": "Come si può pr Owen educare con successo?",
"a": "Si educa con successo predisponendo un ambiente sano, istruzione accessibile, buoni esempi e condizioni di vita che favoriscano cooperazione e ragione."
},
{
"l": 41,
"q": "Cosa significa il termine utopia nella pedagogia di Owen?",
"a": "Per Owen utopia è un progetto ideale di società razionale e cooperativa; non una fantasia astratta, ma un modello per riformare concretamente ambiente e istituzioni."
},
{
"l": 41,
"q": "Perchè Owen può essere considerato uno dei precursori dell'educazione permanente?",
"a": "Owen promosse apprendimento e formazione lungo la vita, collegando educazione iniziale, lavoro, benessere sociale e possibilità di miglioramento continuo."
},
{
"l": 42,
"q": "Qual era il compito del monitore?",
"a": "Il monitore affiancava il maestro, guidava esercizi e gruppi di allievi e ripeteva le istruzioni; il sistema permetteva di istruire classi numerose a basso costo."
},
{
"l": 42,
"q": "Perchè divenne irriproducibile l'esperienza di New Lanark?",
"a": "New Lanark dipendeva dall'autorità e dalle risorse personali di Owen; senza la sua direzione e il contesto specifico, il modello integrato era difficile da sostenere."
},
{
"l": 42,
"q": "Quali concetti di Owen saranno ripresi dal neocapitalismo?",
"a": "Il neocapitalismo riprende attenzione a motivazione, formazione sul lavoro, welfare aziendale e organizzazione razionale; spesso però li orienta alla produttività e al controllo."
},
{
"l": 42,
"q": "Quali furono le sostanziali differenze tra Bell e Lancaster?",
"a": "Bell privilegiava una conduzione più centralizzata del maestro e gruppi selezionati; Lancaster sviluppò il sistema monitoriale in modo più ampio, gerarchico e standardizzato."
},
{
"l": 43,
"q": "Come avveniva il passaggio da una classe all'altra?",
"a": "Gli allievi passavano di livello quando dimostravano di aver acquisito le competenze previste, spesso attraverso verifiche rapide e organizzazione monitoriale."
},
{
"l": 44,
"q": "Quali sono i caratteri della pedagogia tolstojana?",
"a": "Tolstoj sostiene una scuola libera, non coercitiva, aperta all'esperienza e ai bisogni degli alunni; rifiuta programmi imposti e difende la libertà di apprendere."
},
{
"l": 45,
"q": "Perchè Tolstoij sosteneva \"istruzione e non educazione\"?",
"a": "Tolstoj distingue istruzione, trasmissione di conoscenze scelta liberamente, da educazione, che implica imporre valori e comportamenti; diffida dell'autorità che plasma l'allievo."
},
{
"l": 45,
"q": "A cosa deve assomigliare la scuola secondo Tolstoij?",
"a": "La scuola deve somigliare a una comunità libera, in cui gli alunni partecipano spontaneamente e il maestro propone senza costringere né imporre un programma rigido."
},
{
"l": 46,
"q": "Cosa venne abolito dall'avvocato generale del Sinodo?",
"a": "Il procuratore del Sinodo Konstantin Pobedonoscev abolì la riforma liberale che limitava il controllo ecclesiastico e ripristinò una sorveglianza più stretta sull'istruzione."
},
{
"l": 46,
"q": "Cosa comportò l'abolizione della servitù della gleba?",
"a": "L'abolizione del 1861 liberò legalmente i servi della gleba, ma non eliminò povertà e disuguaglianze: riscatto delle terre e debiti limitarono l'autonomia contadina."
},
{
"l": 46,
"q": "Perchè il controllo straniero in Russia rinfocolò il malcontento?",
"a": "La presenza e l'influenza di potenze straniere apparivano come imposizione e sfruttamento, alimentando nazionalismo, risentimento e opposizione alle élite filoccidentali."
},
{
"l": 47,
"q": "Quali difficoltà iniziali incontra la pedagogia sovietiva?",
"a": "La pedagogia sovietica affrontò analfabetismo, scarsità di scuole e insegnanti, guerra civile, povertà e conflitto tra libertà educativa e ideologia rivoluzionaria."
},
{
"l": 47,
"q": "Cosa si intendeva per Scuola Unica del lavoro?",
"a": "La Scuola Unica del lavoro era gratuita e comune a tutti, univa istruzione generale e attività produttiva e mirava a superare la divisione di classe."
},
{
"l": 47,
"q": "Cosa si proproneva il nuovo governo bolscevico in materia di istruzione?",
"a": "Il governo bolscevico mirava a sradicare l'analfabetismo, laicizzare l'istruzione, renderla universale e collegarla al lavoro e alla costruzione della società socialista."
},
{
"l": 48,
"q": "Perchè la Scuola unica del lavoro era anche Scuola del lavoro?",
"a": "Era scuola del lavoro perché collegava teoria e attività produttive, impartendo competenze pratiche e una comprensione complessiva dei processi economici e sociali."
},
{
"l": 48,
"q": "Quale differenza indica Lunaciarskij tra educazione ed istruzione?",
"a": "Per Lunaciarskij l'istruzione trasmette conoscenze e abilità; l'educazione forma più ampiamente atteggiamenti, valori e personalità in rapporto alla società."
},
{
"l": 48,
"q": "Cosa si intendeva per istruzione politecnica?",
"a": "L'istruzione politecnica integra scienze, conoscenze tecniche e pratica di più settori produttivi, preparando a comprendere il lavoro e non a una mansione ristretta."
},
{
"l": 49,
"q": "Perchè per Lunaciarskij è importante l'educazione politecnica?",
"a": "Forma persone capaci di comprendere l'intero processo produttivo, riduce la specializzazione alienante e collega formazione scientifica, lavoro e partecipazione sociale."
},
{
"l": 50,
"q": "Cos'era per Blonskij la pedagogia sovietica?",
"a": "Blonskij concepiva la pedagogia sovietica come scienza legata alla vita sociale e al lavoro, capace di organizzare l'educazione in modo collettivo e produttivo."
},
{
"l": 50,
"q": "Perchè Blonskij critica l'educazione libera?",
"a": "Critica l'educazione libera perché priva di direzione e obiettivi sociali condivisi; teme che lasci il bambino alle disuguaglianze dell'ambiente e non offra una formazione sistematica."
},
{
"l": 51,
"q": "Che differenza di posizioni vi era tra libertari e i sostenitori di una pedagogia comunista?",
"a": "I libertari difendono spontaneità e libertà individuale; i comunisti sostengono una scuola coordinata, collettiva e orientata ai fini sociali della rivoluzione."
},
{
"l": 51,
"q": "Su quali posizioni si mantenne la Krupskaija?",
"a": "Krupskaija sostenne una scuola unica, laica e politecnica, collegata al lavoro e alla vita sociale, con istruzione universale e partecipazione collettiva."
},
{
"l": 51,
"q": "Quali furono le indicazioni del documento del Comitato centrale del 1930?",
"a": "Il documento del 1930 chiedeva programmi più definiti, maggiore disciplina didattica, insegnamento sistematico e preparazione tecnica, ridimensionando gli esperimenti troppo liberi."
},
{
"l": 52,
"q": "A quali risultati giunsero i rivoluzionari del 1971 sul piano pedagogico?",
"a": "I rivoluzionari del 1971 puntarono su partecipazione, creatività infantile, scuola comunitaria e critica dell'autoritarismo, cercando forme educative coerenti con la trasformazione sociale."
},
{
"l": 52,
"q": "Cosa si intende per metodo della libera creatività infantile?",
"a": "Il metodo della libera creatività infantile lascia al bambino iniziativa nell'attività, valorizza espressione e interessi e affida all'adulto un ruolo di sostegno, non imposizione."
},
{
"l": 52,
"q": "Cosa tentò di conciliare il Lunaciarskij?",
"a": "Lunaciarskij tentò di conciliare libertà creativa e disciplina collettiva, educazione individuale e obiettivi socialisti, cultura umanistica e formazione tecnico-produttiva."
},
{
"l": 53,
"q": "Su quali aspetti possiamo soffermarci in merito al discorso pedagogico italiano nel Risorgimento?",
"a": "Il dibattito risorgimentale riguarda scuola nazionale, alfabetizzazione, educazione popolare, rapporto tra Chiesa e Stato, formazione del cittadino e riforma politica e sociale."
},
{
"l": 53,
"q": "Cosa si intende con l'espressione pedagogizzare la società?",
"a": "Pedagogizzare la società significa diffondere educazione oltre la scuola, trasformando istituzioni, famiglia e vita pubblica per formare cittadini consapevoli."
},
{
"l": 54,
"q": "Da cosa venne condizionato il pensiero pedagogico italiano dell'Ottocento?",
"a": "Il pensiero pedagogico ottocentesco fu condizionato dal Risorgimento, dal nazionalismo, dal liberalismo, dal cattolicesimo, dall'industrializzazione e dalla questione dell'alfabetizzazione popolare."
},
{
"l": 54,
"q": "Qual era il compito degli insegnanti?",
"a": "Gli insegnanti dovevano alfabetizzare, formare moralmente e civicamente i giovani e contribuire all'unità nazionale, adattando l'insegnamento ai bisogni sociali."
},
{
"l": 55,
"q": "Quali differenze intercorrono tra Cuoco e Gioberti?",
"a": "Cuoco propone un'educazione nazionale graduale e concreta, aderente ai bisogni del popolo; Gioberti fonda il rinnovamento sull'iniziativa morale e politica dei cattolici e sul primato piemontese."
},
{
"l": 55,
"q": "Che funzione svolsero gli oratori di don Bosco?",
"a": "Gli oratori offrivano ai giovani poveri accoglienza, catechesi, gioco, istruzione e avviamento al lavoro, sottraendoli alla strada e accompagnandone la crescita."
},
{
"l": 55,
"q": "Come mai vennero a formarsi nuove agenzie educative come le associazioni e gli oratori?",
"a": "Urbanizzazione, povertà, lavoro minorile e indebolimento delle reti tradizionali crearono bisogni che scuola e famiglia non coprivano; associazioni e oratori offrirono sostegno."
},
{
"l": 56,
"q": "Quali caratteri ebbe l'azione educativa di don Bosco?",
"a": "Don Bosco univa ragione, religione e amorevolezza; educava con presenza costante, dialogo e attività, promuovendo istruzione, formazione professionale e prevenzione."
},
{
"l": 57,
"q": "In cosa consisteva il metodo repressivo?",
"a": "Il metodo repressivo punisce l'infrazione dopo che è avvenuta e controlla tramite paura; è distante dall'allievo e favorisce obbedienza esteriore."
},
{
"l": 57,
"q": "In cosa consisteva il metodo preventivo?",
"a": "Il metodo preventivo accompagna i giovani con ragione, religione e amorevolezza, presenza educativa e dialogo, prevenendo comportamenti problematici invece di punirli."
},
{
"l": 57,
"q": "In cosa si differenziava don Bosco rispetto agli altri?",
"a": "Don Bosco sostituì punizione e distacco con presenza affettuosa, fiducia e prevenzione; integrò educazione religiosa, ricreazione, istruzione e avviamento al lavoro."
},
{
"l": 58,
"q": "Quali furono le intuizioni e i metodi di don Bosco?",
"a": "Intuì l'importanza di stare con i giovani, offrire ambienti accoglienti e unire gioco, studio, religione e professione, con regole spiegate e relazioni positive."
},
{
"l": 58,
"q": "Come intendeva don Bosco il problema del lavoro?",
"a": "Il lavoro era dignitoso e formativo: doveva dare ai giovani un mestiere, autonomia e integrazione sociale, tutelandoli dallo sfruttamento e dall'ozio."
},
{
"l": 58,
"q": "Perché il sistema preventivo può definirsi attuale?",
"a": "È attuale perché valorizza relazione, ascolto, prevenzione, fiducia e ambiente positivo; mira a responsabilità e inclusione, non alla sola punizione."
},
{
"l": 59,
"q": "Quale tesi sostiene Cuoco nel suo Saggio?",
"a": "Nel Saggio Cuoco sostiene che la rivoluzione napoletana fallì perché importata dall'estero e non radicata nei bisogni, nella cultura e nelle condizioni del popolo."
},
{
"l": 59,
"q": "Quale importanza riveste il Saggio storico sulla rivoluzione napoletana?",
"a": "L'opera interpreta la rivoluzione del 1799 e denuncia la distanza tra élite e popolo; propone riforme graduali e una politica fondata sulla realtà nazionale."
},
{
"l": 59,
"q": "Che ruolo ricopre l'educazione per Cuoco?",
"a": "Per Cuoco l'educazione prepara cittadini e rende possibili riforme durevoli; deve essere concreta, diffusa e commisurata alle condizioni della società."
},
{
"l": 60,
"q": "Quale compito affidò Cuoco al Giornale italiano?",
"a": "Il Giornale italiano doveva promuovere conoscenze utili, informare e formare l'opinione pubblica, diffondendo cultura civile e contribuendo all'identità nazionale."
},
{
"l": 60,
"q": "Quali sono le tesi sostenute dal Cuoco ne A Francesco Melzi d'Eril",
"a": "Cuoco sollecita riforme graduali, attenzione ai bisogni reali del popolo e un'istruzione differenziata per livelli, collegata alla vita economica e civile."
},
{
"l": 60,
"q": "Come si poteva intervenire sulla realtà secondo Cuoco?",
"a": "Si interviene attraverso riforme graduali, istruzione e conoscenza dei costumi: le trasformazioni devono nascere dai bisogni del popolo, non essere imposte dall'alto."
},
{
"l": 61,
"q": "Quali sono i punti cardini dei lavori Rapporto al Re G. Murat e",
"a": "I rapporti propongono un'istruzione pubblica estesa e differenziata, scuole adeguate ai bisogni del Regno e formazione di cittadini e funzionari competenti."
},
{
"l": 61,
"q": "Cosa intende Cuoco per amor del lavoro?",
"a": "L'amor del lavoro è disposizione morale a considerare il lavoro utile e dignitoso, fonte di autonomia, benessere collettivo e progresso civile."
},
{
"l": 62,
"q": "Qual è per Cuoco il fine dell'educazione?",
"a": "Il fine è formare persone moralmente autonome e cittadini utili, diffondendo conoscenze pratiche che migliorino società, economia e vita pubblica."
},
{
"l": 63,
"q": "Cosa intende Cuoco con \"dev'esservi un'istruzione per tutti, una per molti, una per pochi\"?",
"a": "Serve un'istruzione elementare per tutti, una più avanzata per molti e studi superiori per pochi: livelli diversi devono rispondere alle necessità sociali."
},
{
"l": 63,
"q": "Qual'è la preoccupazione principale di Cuoco?",
"a": "Cuoco teme l'ignoranza e l'estraneità delle riforme ai bisogni locali; vuole che l'istruzione raggiunga il popolo e sostenga un rinnovamento nazionale concreto."
},
{
"l": 63,
"q": "Quali sono i contenuti della scuola elementare per Cuoco?",
"a": "La scuola elementare deve insegnare lettura, scrittura, calcolo, lingua italiana, principi morali e conoscenze pratiche utili alla vita quotidiana e al lavoro."
},
{
"l": 64,
"q": "Che interventi devono essere posti negli orfanotrofi secondo Cuoco?",
"a": "Gli orfanotrofi dovrebbero offrire cura, istruzione di base, educazione morale e formazione professionale, preparando i minori all'autonomia e al lavoro dignitoso."
},
{
"l": 64,
"q": "Perchè Cuoco può essere considerato il primo educatore del nostro Risorgimento?",
"a": "Cuoco legò educazione e costruzione nazionale, elaborando un programma concreto di istruzione popolare e riforma civile prima dell'Unità d'Italia."
},
{
"l": 64,
"q": "Quali erano i contenuti della Legge Casati?",
"a": "La Legge Casati (1859) organizzò il sistema scolastico: istruzione elementare obbligatoria e gratuita nei primi anni, scuole secondarie e università, con controllo statale e ruolo centrale dei comuni."
},
{
"l": 65,
"q": "Perchè venne istituita una vigilanza all'insegnamento della lingua nazinale?",
"a": "La vigilanza mirava a uniformare l'insegnamento dell'italiano, contrastare dialetti e frammentazione linguistica e sostenere l'identità nazionale dopo l'unificazione."
},
{
"l": 65,
"q": "Quali erano i contenuti della Legge Boncompagni?",
"a": "La Legge Boncompagni del 1848 pose l'istruzione sotto il Ministero della Pubblica Istruzione, regolò scuole e università e ridusse il controllo ecclesiastico."
},
{
"l": 65,
"q": "Quali furono i problemi con l'Unità d'Italia?",
"a": "Dopo l'Unità si affrontarono analfabetismo, divari regionali, scarsità di scuole e insegnanti, differenze linguistiche e difficoltà di applicare leggi uniformi."
},
{
"l": 65,
"q": "In che modo si opposero alle riforme scolastiche i Gesuiti?",
"a": "I Gesuiti contrastarono le riforme difendendo il controllo ecclesiastico, opponendosi alla laicizzazione e promuovendo scuole e testi legati alla tradizione cattolica."
},
{
"l": 65,
"q": "Quale fu il percorso verso la Legge Casati?",
"a": "Dalle riforme piemontesi di Boncompagni e Casati si passò all'estensione nazionale della legge Casati nel 1861, che unificò l'ordinamento scolastico."
},
{
"l": 66,
"q": "A quali studi fece riferimento Ardigò?",
"a": "Ardigò si riferì al positivismo, alla psicologia sperimentale, alle scienze naturali e all'osservazione empirica dei processi di apprendimento."
},
{
"l": 66,
"q": "Quali sono i punti principali della concezione pedagogica di Cattaneo?",
"a": "Cattaneo vuole una scuola laica, scientifica e pratica, collegata alla vita civile; valorizza osservazione, autonomia locale, istruzione tecnica e diffusione del sapere."
},
{
"l": 66,
"q": "Quali erano per Cattaneo le lacune e le mancanze delle scuole Lombardo-Venete?",
"a": "Le scuole erano diseguali e poco coordinate, con istruzione elementare insufficiente, metodi mnemonici, scarsa attenzione a scienze e tecnica e accesso limitato."
},
{
"l": 66,
"q": "Quali sono i presuposti teorici di Cattaneo?",
"a": "Cattaneo fonda il pensiero su razionalismo, positivismo, esperienza, progresso scientifico e ruolo educativo della società e delle istituzioni civili."
},
{
"l": 67,
"q": "Cosa si intende per momento informale e momento formale?",
"a": "Il momento informale è l'apprendimento spontaneo nella vita quotidiana; quello formale è l'istruzione intenzionale e organizzata svolta da scuola e insegnanti."
},
{
"l": 67,
"q": "Quale differenza intercorre tra Ardigò e Spencer?",
"a": "Ardigò fonda la pedagogia su osservazione e psicologia scientifica; Spencer privilegia evoluzione, adattamento e conoscenze utili alla vita e alla sopravvivenza."
},
{
"l": 67,
"q": "Quali sono le basi teoriche del pensiero di Ardigò?",
"a": "Il pensiero di Ardigò si basa su positivismo, empirismo, psicologia sperimentale e sull'idea che l'educazione si sviluppi attraverso esperienze e associazioni."
},
{
"l": 67,
"q": "L'ideale antiegoistico.",
"a": "L'ideale antiegoistico orienta la persona a cooperazione e solidarietà, superando l'interesse individuale attraverso educazione morale e vita sociale."
},
{
"l": 68,
"q": "In quale filone si inserisce Angiulli?",
"a": "Angiulli si inserisce nel positivismo pedagogico: considera l'educazione fenomeno sociale e scientifico, connesso a famiglia, scuola e trasformazione della società."
},
{
"l": 68,
"q": "Quali sono i concetti chiave del pensiero di Angiulli?",
"a": "Angiulli collega pedagogia e sociologia, attribuisce allo Stato un ruolo educativo, sostiene scuola laica e popolare e vede nell'istruzione una leva di progresso civile."
},
{
"l": 68,
"q": "Cosa si intende con l'espressione l'educazione deve essere intesa come la lotta suprema di una civiltà?",
"a": "L'educazione è la lotta suprema di una civiltà perché trasmette conoscenze e valori e prepara le generazioni a superare ignoranza, disuguaglianze e arretratezza."
},
{
"l": 68,
"q": "Quali opere compone Gabelli?",
"a": "Gabelli scrisse Il metodo d'insegnamento nelle scuole elementari d'Italia, L'istruzione in Italia e saggi pedagogici e civili; promosse metodo sperimentale e formazione del pensiero."
},
{
"l": 69,
"q": "Qual'è la concezione di scuola per Gabelli?",
"a": "Per Gabelli la scuola deve formare la testa, cioè capacità di osservare, ragionare e giudicare, oltre a trasmettere conoscenze utili e favorire la vita morale."
},
{
"l": 69,
"q": "Quali indicazioni fornisce Gabelli agli insegnanti?",
"a": "Gabelli invita a partire da osservazione e cose concrete, adattare l'insegnamento ai bambini, evitare puro mnemonismo e sviluppare ragionamento e autonomia."
},
{
"l": 70,
"q": "Qual è lo scopo del libro Cuore?",
"a": "Cuore mira a educare moralmente e civicamente i giovani, diffondendo valori di patria, famiglia, solidarietà, disciplina e dovere attraverso vicende scolastiche."
},
{
"l": 70,
"q": "Qual è il valore di libri quali Pinocchio e Cuore?",
"a": "Pinocchio e Cuore sono romanzi popolari di formazione: raccontano crescita e socializzazione e trasmettono valori, pur con stili e modelli educativi diversi."
},
{
"l": 70,
"q": "Perchè la storia di Pinocchio è un romanzo di formazione?",
"a": "Pinocchio è un romanzo di formazione perché il protagonista attraversa errori e prove, matura responsabilità e disciplina e passa dalla disobbedienza alla vita adulta."
},
{
"l": 71,
"q": "Quali erano le basi del pensiero pedagogico di Siciliani?",
"a": "Siciliani unisce positivismo, evoluzionismo e psicologia; vuole una pedagogia scientifica e comparata, fondata su osservazione, fisiologia e trasformazioni sociali."
},
{
"l": 71,
"q": "Cosa indica De Dominicis nel suo Una scienza comparata dell'educazione?",
"a": "De Dominicis sostiene una scienza dell'educazione comparata: confrontare sistemi e pratiche di paesi diversi permette di individuare leggi, metodi e miglioramenti."
},
{
"l": 72,
"q": "Perchè inizia ad emergere il problema dell'educazione anche in Italia?",
"a": "In Italia il problema emerge con l'alfabetizzazione popolare, la costruzione nazionale e le riforme liberali; scuola e istruzione diventano strumenti di unità e cittadinanza."
},
{
"l": 72,
"q": "Quali cambiamenti culturali avvennero dopo la Rivoluzione francese?",
"a": "Dopo la Rivoluzione francese si diffusero laicità, diritti, sovranità popolare e idee di uguaglianza; si rafforzarono istruzione pubblica e critica dei privilegi."
},
{
"l": 72,
"q": "A cosa Mazzini risponde con l'idea di fede nel dovere?",
"a": "Mazzini risponde alla crisi di valori e all'individualismo: la fede nel dovere fonda responsabilità verso la patria e l'umanità e orienta l'educazione civica."
},
{
"l": 73,
"q": "Perchè in Rosmini la filosofia è al servizio di un ideale pedagogico?",
"a": "Per Rosmini la filosofia chiarisce la verità e i principi morali che devono guidare l'educazione; la formazione dell'intelletto sostiene lo sviluppo integrale della persona."
},
{
"l": 74,
"q": "Cosa intende Rosmini con l'idea di un cattivo modo di ammaestramento?",
"a": "Il cattivo ammaestramento impone parole e nozioni senza far comprendere, sovraccarica la memoria e non sviluppa l'intelligenza autonoma dell'allievo."
},
{
"l": 74,
"q": "In che senso il Rosmini cerca di conciliare il vecchio e il nuovo?",
"a": "Rosmini cerca di unire tradizione cristiana e nuove idee moderne, accogliendo progresso e libertà senza rinunciare a verità, spiritualità e formazione morale."
},
{
"l": 75,
"q": "Perchè è fondamentale per Rosmini una buona educazione?",
"a": "Una buona educazione sviluppa ragione, moralità e libertà; forma persone capaci di orientarsi al bene e impedisce che ignoranza e passioni limitino la dignità."
},
{
"l": 75,
"q": "Per quali uomini simaptizza Rosmini?",
"a": "Rosmini simpatizza per uomini semplici, umili e laboriosi, vicini alla fede e alla vita concreta; critica élite arroganti e intellettualismo distaccato."
},
{
"l": 75,
"q": "Perchè l'opera del Rosmini è il primo squillo di battaglia del nuovo spiritualismo pedagogico italiano?",
"a": "L'opera segna una reazione spiritualista al materialismo e al positivismo, riaffermando coscienza, libertà e dimensione morale come fondamenti dell'educazione."
},
{
"l": 76,
"q": "Perchè Morris sentì la necessità di creare oggetti belli?",
"a": "Morris voleva oggetti belli per reagire alla bruttezza e alla produzione industriale alienante; riteneva che bellezza e qualità del lavoro migliorassero la vita."
},
{
"l": 76,
"q": "Quali sono i punti cardine di Notizie da nessu luogo di Morris?",
"a": "Notizie da nessun luogo immagina una società senza proprietà privata e sfruttamento, fondata su lavoro scelto, cooperazione, comunità e produzione artigianale bella."
},
{
"l": 77,
"q": "Cosa si intende per valore educativo inteso come produzione di bellezza?",
"a": "Produrre bellezza educa perché sviluppa abilità, sensibilità e creatività; un lavoro ben fatto rende l'individuo partecipe e migliora l'ambiente comune."
},
{
"l": 77,
"q": "Perchè per Morris è meno importante lo studio della storia nel mondo pacificato?",
"a": "In una società pacificata e senza conflitti sociali, il passato bellico perde centralità; contano di più attività presenti, arte, lavoro e vita comunitaria."
},
{
"l": 77,
"q": "Quali sono i punti fondamentali della visione educativa di Morris?",
"a": "Morris valorizza lavoro creativo e non alienato, arte accessibile, cooperazione, libertà individuale e formazione attraverso attività pratiche ed estetiche."
},
{
"l": 77,
"q": "Come trasforma Morris la scuola di Eton?",
"a": "Morris trasforma Eton da scuola elitaria e disciplinare in una comunità educativa, con apprendimento pratico, vita condivisa, lavoro e libertà."
},
{
"l": 78,
"q": "Che educazione deriva dalle idee di Labriola?",
"a": "Le idee di Labriola conducono a un'educazione storica e sociale, legata al lavoro e alla realtà concreta, che sviluppa coscienza critica e partecipazione."
},
{
"l": 78,
"q": "Cosa significa che Le idee non cascano dal cielo?",
"a": "Le idee non cadono dal cielo: nascono da condizioni materiali, rapporti sociali e storia; per comprenderle bisogna ricostruire il contesto in cui si formano."
},
{
"l": 78,
"q": "Quali sono i 3 saggi fondamentali di Labriola?",
"a": "I tre saggi sono In memoria del Manifesto dei comunisti, Del materialismo storico e della filosofia della storia e Discorrendo di socialismo e di filosofia."
},
{
"l": 78,
"q": "Quali sono i principi cardine dell'opera L'insegnamento della storia di Labriola?",
"a": "Labriola vuole insegnare la storia come processo concreto, ricostruito nei rapporti economici e sociali; rifiuta cronache isolate e favorisce comprensione critica."
},
{
"l": 78,
"q": "Come evolve il pensiero di Labriola nei Saggi?",
"a": "Nei Saggi Labriola passa dalla critica filosofica all'approfondimento del materialismo storico, trattandolo come metodo di ricerca aperto, non schema rigido."
},
{
"l": 79,
"q": "Cosa si intende per accomodazione sociale?",
"a": "L'accomodazione sociale è l'adattamento dell'individuo alle condizioni e ai rapporti della società; può mantenere l'ordine esistente o preparare trasformazioni."
},
{
"l": 80,
"q": "Cos'è per Labriola l'azione politica?",
"a": "Per Labriola l'azione politica nasce dall'analisi dei rapporti sociali e dall'organizzazione collettiva; mira a trasformare concretamente le condizioni storiche."
},
{
"l": 80,
"q": "Quale metodo elabora Labriola?",
"a": "Labriola elabora il metodo del materialismo storico: interpreta idee e istituzioni in relazione a produzione, lavoro, conflitti e condizioni materiali."
},
{
"l": 80,
"q": "Che ruolo ha il lavoro per Labriola?",
"a": "Il lavoro è fondamento della vita sociale e della storia; educa attraverso pratica e cooperazione e permette di comprendere i rapporti economici e trasformarli."
},
{
"l": 81,
"q": "Qual è per Labriola il fine della pedagogia?",
"a": "Il fine è formare coscienza storica e capacità critica, collegando educazione al lavoro e alla partecipazione per emancipare le persone e trasformare la società."
},
{
"l": 81,
"q": "Di cosa fu anticipatore il Labriola?",
"a": "Labriola anticipò il marxismo teorico italiano e una concezione storico-sociale della pedagogia, legata a lavoro, classe e condizioni materiali."
},
{
"l": 81,
"q": "Perché Labriola sente l'esigenza di riformare le Università?",
"a": "Voleva riformare l'università perché era chiusa, burocratica e poco legata alla ricerca e ai problemi sociali; servivano autonomia e rinnovamento scientifico."
},
{
"l": 82,
"q": "In che ambiente deve crescere il bambino?",
"a": "Il bambino deve crescere in un ambiente familiare, sereno e ordinato, ricco di oggetti quotidiani, natura e relazioni affettive che stimolino autonomia."
},
{
"l": 82,
"q": "Su quale aspetto della pedagogia si focalizzano le sorelle Agazzi?",
"a": "Le Agazzi si concentrano sull'educazione infantile concreta e familiare, sull'ordine, sulle abitudini, sul linguaggio e sulle attività quotidiane del bambino."
},
{
"l": 82,
"q": "Quali provvedimenti operò il fascismo in merito alla scuola?",
"a": "Il fascismo centralizzò e nazionalizzò la scuola, impose programmi e simboli ideologici, rafforzò l'educazione patriottica e giovanile e introdusse la riforma Gentile."
},
{
"l": 82,
"q": "Come mai era data grande importanza al giardinaggio?",
"a": "Il giardinaggio insegna cura, responsabilità e osservazione della natura; coinvolge il bambino in attività concrete, cooperative e collegate alla vita quotidiana."
},
{
"l": 82,
"q": "A cosa serviva il museo?",
"a": "Il museo raccoglieva le \"cianfrusaglie\" portate dai bambini, trasformandole in materiale per osservare, nominare, classificare e imparare dal quotidiano."
},
{
"l": 82,
"q": "Perché la scuola agazziana non distingueva tra gioco e lavoro?",
"a": "Per le Agazzi gioco e lavoro condividono attività concrete e formative; nel gioco il bambino esercita autonomia, linguaggio, abilità e cooperazione."
},
{
"l": 83,
"q": "Quali sono i principi fondamentali dell'insegnamento agazziano?",
"a": "I principi sono ambiente familiare, esperienza concreta, attività spontanee, ordine, educazione sensoriale, linguaggio e uso didattico di oggetti quotidiani e materiali poveri."
},
{
"l": 83,
"q": "Quali sono i 2 principi fondamentali di Durkheim?",
"a": "Durkheim individua la società come realtà morale che educa l'individuo e l'educazione come processo di socializzazione, attraverso il quale si forma l'essere sociale."
},
{
"l": 84,
"q": "In che modo Freud e Durkheim allevano i figli?",
"a": "Freud attribuisce rilievo alla storia affettiva e ai conflitti inconsci nella crescita; Durkheim sottolinea invece la socializzazione e l'interiorizzazione di norme collettive."
},
{
"l": 84,
"q": "Cosa si intende per L'educazione come riproduzione sociale?",
"a": "L'educazione riproduce la società trasmettendo norme, valori, conoscenze e ruoli alle nuove generazioni, assicurando continuità culturale e integrazione sociale."
},
{
"l": 84,
"q": "Si sintetizzi il pensiero pedagogico di Durkheim.",
"a": "Per Durkheim l'educazione è socializzazione metodica delle giovani generazioni: la società forma l'essere sociale, trasmettendo disciplina, norme e ideali comuni."
},
{
"l": 85,
"q": "Cosa intendeva Durkheim con l'espressione l' essere sociale non è precostituito?",
"a": "L'essere sociale non è innato e già formato: si costruisce attraverso l'educazione e l'interiorizzazione di linguaggio, regole, valori e appartenenze collettive."
},
{
"l": 85,
"q": "Cosa intende Durkheim con la frase: E' la società che ci fa uscire dal nostro egocentrismo?",
"a": "La società ci fa uscire dall'egoismo perché ci insegna regole, obblighi e solidarietà; la vita comune limita impulsi individuali e rende possibile la moralità."
},
{
"l": 86,
"q": "Qual è il compito della scuola secondo Dewey?",
"a": "La scuola trasmette conoscenze e valori, socializza il bambino e prepara alla partecipazione democratica; deve collegare apprendimenti ed esperienza reale."
},
{
"l": 87,
"q": "Perché per Dewey l'azione educativa deve essere gratificante e significativa per l'alunno?",
"a": "L'apprendimento è più efficace quando parte da interessi ed esperienze dell'alunno: motivazione e significato favoriscono partecipazione, comprensione e applicazione."
},
{
"l": 88,
"q": "Su quali principi si basano le Scuole Nuove?",
"a": "Le Scuole Nuove si basano su centralità del bambino, attività ed esperienza, contatto con la natura, autonomia, interesse e rapporto tra scuola e vita."
},
{
"l": 88,
"q": "Cosa intende Dewey per lavoro manuale?",
"a": "Il lavoro manuale è un'attività pratica e intelligente, non mero esercizio: collega sapere e fare, sviluppa capacità, cooperazione e comprensione dei processi produttivi."
},
{
"l": 89,
"q": "Perché la pedagogia torna a confrontarsi con la didattica?",
"a": "La pedagogia confronta la teoria con la pratica scolastica; la didattica diventa centrale per tradurre le conoscenze sul bambino in metodi e attività efficaci."
},
{
"l": 89,
"q": "Quali sono i grandi temi dell'attivismo?",
"a": "I temi sono centralità dell'alunno, esperienza, attività, interesse, ambiente, autonomia, cooperazione, scuola-laboratorio e collegamento tra educazione e vita sociale."
},
{
"l": 89,
"q": "Quali sono i due problemi di fondo della Grecia classica che permangono?",
"a": "Restano il rapporto tra individuo e comunità e il problema di formare virtù e conoscenza: come educare alla vita civile e come unire ragione e morale."
},
{
"l": 90,
"q": "Cosa derivò dal fatto che molti studiosi provenivano dall'ambito medico-scientifico?",
"a": "L'apporto medico-scientifico favorì attenzione a sviluppo, igiene, psicologia, osservazione e bisogni individuali, ma rischiò di ridurre l'educazione a diagnosi e adattamento."
},
{
"l": 90,
"q": "Cosa significa che l'educazione deve essere funzionale alla vita del fanciullo?",
"a": "L'educazione deve partire dai bisogni e dalle esperienze concrete del bambino, preparandolo a vivere e agire nel suo ambiente, non imponendo contenuti estranei."
},
{
"l": 91,
"q": "Su quale idea si fondava la scuola aperta da Tolstoij?",
"a": "La scuola di Tolstoj si fondava sulla libertà dell'alunno: la partecipazione e l'apprendimento dovevano nascere spontaneamente, senza obbligo o programma imposto."
},
{
"l": 92,
"q": "Come si strutturò la scuola voluta da Tolstoij?",
"a": "La scuola era aperta e flessibile, con lezioni volontarie, dialogo e contenuti scelti secondo gli interessi; il maestro osservava e proponeva senza coercizione."
},
{
"l": 93,
"q": "Quali valori Freud mette in discussione?",
"a": "Freud mette in discussione moralismo repressivo, autorità familiare e scolastica, educazione punitiva e l'idea che la coscienza razionale governi interamente la condotta."
},
{
"l": 93,
"q": "Perché per Freud è fondamentale la relazione genitoriale?",
"a": "La relazione genitoriale forma legami affettivi e dinamiche inconsce che influenzano personalità e sviluppo; i conflitti infantili possono ripresentarsi nella vita adulta."
},
{
"l": 93,
"q": "Cos'è per Freud la psiche?",
"a": "La psiche comprende processi consci e inconsci; nella seconda topica Freud distingue Es, Io e Super-Io, in tensione tra pulsioni, realtà e norme."
},
{
"l": 93,
"q": "Quali sono secondo Freud le implicazioni psicoanalitiche per la pedagogia?",
"a": "La psicoanalisi invita a comprendere bisogni e conflitti inconsci, evitare repressione eccessiva e considerare affettività, infanzia e relazione educativa nello sviluppo."
},
{
"l": 95,
"q": "Che cos'è per Neill l'educazione?",
"a": "Per Neill educare significa favorire libertà, felicità e autoregolazione, senza imporre autoritarismo; il bambino deve poter scegliere e assumersi responsabilità."
},
{
"l": 95,
"q": "Che tipo di teoria sosteneva il Rogers?",
"a": "Rogers sosteneva una teoria umanistica e centrata sulla persona: fiducia nelle capacità di crescita, apprendimento significativo e relazione empatica non direttiva."
},
{
"l": 96,
"q": "Come si attua la relazione di aiuto?",
"a": "La relazione d'aiuto richiede ascolto empatico, autenticità e accettazione positiva incondizionata; il facilitatore comprende l'altro senza giudicarlo e sostiene la sua crescita."
},
{
"l": 96,
"q": "Cosa si intende con: non deve essere il maestro a cambiare l'alunno, ma è l'alunno stesso che si cambia mentre apprende?",
"a": "L'apprendimento autentico produce cambiamento dall'interno: l'insegnante offre condizioni e risorse, mentre l'allievo attribuisce significato e integra ciò che apprende."
},
{
"l": 96,
"q": "Perché per Rogers bisogna rivedere il ruolo dell'insegnante?",
"a": "Rogers propone l'insegnante come facilitatore, non autorità che impone contenuti; deve creare fiducia, ascoltare e favorire apprendimento autonomo e significativo."
},
{
"l": 96,
"q": "Che caratteristiche ha assunto l'attivismo in Italia?",
"a": "L'attivismo italiano assume forme diverse: le Agazzi valorizzano ambiente familiare e quotidianità; Montessori metodo scientifico e autonomia; Pizzigoni esperienza e contatto con la realtà."
}
];
