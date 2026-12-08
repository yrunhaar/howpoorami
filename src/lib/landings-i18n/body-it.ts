import type { LandingBody } from "./types";

/** Long-form body per landing, in LANDING_ORDER. Placeholders: {min} {max} {p90} {us}. */
export const BODY_IT: readonly LandingBody[] = [
  { s: [
    ["Che cosa significa «ricco» nei dati", "I ricercatori non definiscono «ricco» con una cifra unica. Ordinano tutti gli adulti dal meno al più facoltoso e chiedono dove ti collochi. Il 10% più alto è un riferimento comune di agiatezza e l'1% più alto indica i molto ricchi. Entrambe le soglie variano molto da un paese all'altro, perché differiscono i livelli di ricchezza, i prezzi e i mercati immobiliari. Qui ricchezza significa patrimonio netto: ciò che possiedi (casa, risparmi, pensioni, azioni) meno ciò che devi. Chi ha una casa di valore e un grosso mutuo può avere poco patrimonio netto, mentre chi ha risparmi modesti e nessun debito può collocarsi più in alto del previsto. Per questo la sensazione di benessere e la posizione nella distribuzione spesso non coincidono."],
    ["Perché forse non ti senti ricco", "La maggior parte delle persone si confronta con vicini, colleghi e amici, non con l'intero paese. Molte persone del 10% più alto si definiscono classe media, perché quelle che incontrano ogni giorno sono simili a loro. La distribuzione offre un quadro più ampio, e la cima è più lontana di quanto si immagini. Un limite: le indagini sulle famiglie tendono a non cogliere le famiglie più ricche, perciò la WID combina indagini, dati fiscali e conti nazionali. Le sue stime sono tra le più accurate disponibili, ma restano stime. Per confrontarti in base al reddito anziché al patrimonio, vedi il calcolatore del percentile di reddito."],
  ], f: [
    ["Sono ricco?", "Dipende dal tuo patrimonio netto e dal tuo paese. Inseriscilo nel calcolatore: se rientri nel 10% più alto degli adulti, sei agiato in confronto, e nell'1% più alto sei molto facoltoso."],
    ["Che cosa conta come ricco nel mio paese?", "Non esiste una soglia ufficiale. Mostriamo la quota di adulti che hanno meno di te e la quota della ricchezza totale detenuta dal 10% e dall'1% più alti, così puoi giudicare da solo."],
    ["Quanto sono ricco rispetto al mondo?", "Scegli la vista mondiale nel calcolatore. La ricchezza globale è molto più concentrata che all'interno della maggior parte dei paesi, quindi una posizione ordinaria nel tuo paese può risultare alta a livello mondiale."],
    ["È meglio misurare il reddito o il patrimonio?", "Rispondono a domande diverse. Il reddito è ciò che ricevi in un anno, il patrimonio ciò che possiedi. Il patrimonio è distribuito in modo molto più diseguale del reddito."],
    ["Perché non mi sento ricco?", "Di solito ci si confronta con chi ci sta intorno, e il patrimonio è per lo più immobilizzato in case e pensioni anziché in contanti. Sensazione e posizione sono cose diverse."],
    ["Quanto è accurato?", "È una stima basata sui dati della World Inequality Database per l'anno indicato, non una consulenza finanziaria. Il tuo risultato è calcolato nel browser e non viene inviato da nessuna parte."],
  ] },
  { s: [
    ["Come calcolare il tuo patrimonio netto", "Somma ciò che possiedi: il valore della casa, risparmi e investimenti, fondi pensione a cui potrai accedere e il valore di un'attività. Poi sottrai ciò che devi: mutui, prestiti, carte di credito e debiti per gli studi. Il risultato è il tuo patrimonio netto, che può essere negativo se i debiti superano le attività. Usa il valore stimato attuale di ogni voce e conta solo ciò che è tuo. La WID misura il patrimonio per adulto: se una coppia possiede tutto in comune, dividi il totale per due prima di inserirlo."],
    ["Leggere la scala dei percentili", "La salita lungo la scala non è uniforme. Nella maggior parte dei paesi la distanza tra il 10° e il 50° percentile si misura in decine di migliaia, mentre quella tra il 90° e il 99° è molto più grande. I percentili descrivono la posizione, non la distanza: guarda quindi anche le quote. La metà inferiore degli adulti, insieme, detiene nella maggior parte dei paesi soltanto pochi punti percentuali della ricchezza."],
  ], f: [
    ["Che cos'è il patrimonio netto?", "Tutto ciò che possiedi meno tutto ciò che devi. Può essere negativo."],
    ["Qual è un buon patrimonio netto per la mia età?", "Il patrimonio netto di norma cresce con l'età e raggiunge il massimo intorno alla pensione. Confrontati prima con l'adulto tipico, poi consulta la nostra guida su come si misura la ricchezza per gli effetti dell'età."],
    ["La mia casa conta?", "Sì. Per la maggior parte delle famiglie la casa, al netto del mutuo, è l'attività più grande."],
    ["Le pensioni contano?", "I fondi pensione privati contano. I diritti alla pensione pubblica non rientrano nella misura di ricchezza della WID."],
    ["Il patrimonio netto può essere negativo?", "Sì. Se i debiti superano le attività, è inferiore a zero. In alcuni paesi, come il Sudafrica, perfino la metà inferiore ha complessivamente una quota di ricchezza negativa."],
    ["È per adulto o per famiglia?", "La WID misura il patrimonio per adulto, ripartendo in parti uguali la ricchezza della famiglia tra i suoi membri adulti."],
  ] },
  { s: [
    ["Come funzionano i percentili di reddito", "Ordina tutti gli adulti per reddito, dal più basso al più alto. Il tuo percentile è il punto su quella fila. Al 70° percentile, il 70% degli adulti guadagna meno di te e il 30% guadagna di più. La WID pubblica il reddito nazionale al lordo delle imposte per percentile, che comprende salari, lavoro autonomo e redditi da capitale, prima di imposte e trasferimenti. Il reddito al lordo e quello disponibile danno risposte diverse, perché imposte e prestazioni riducono il divario. Indichiamo quale usa ogni cifra e mostriamo l'anno dei dati accanto a ogni numero."],
    ["Perché i risultati differiscono da altri calcolatori", "Altri calcolatori possono usare il reddito familiare, il reddito al netto delle imposte, un anno diverso o un'indagine che non coglie la parte alta. Il nostro usa il reddito per adulto della WID, aggiornato all'ultimo anno, e rimanda alla fonte. Se due strumenti non concordano, confronta prima le definizioni: individuale o familiare, lordo o netto, e quale anno."],
  ], f: [
    ["Al lordo o al netto delle imposte?", "I percentili usano il reddito nazionale al lordo delle imposte della WID. Il reddito disponibile compare nelle pagine dei paesi dove esiste una fonte."],
    ["Individuale o familiare?", "Il reddito WID è per adulto. Inserisci il tuo reddito, non il totale della famiglia."],
    ["Quale reddito segna il 10% più alto nel mio paese?", "Dipende dal paese e dall'anno. Seleziona il tuo paese nel calcolatore o apri la sua pagina per la soglia."],
    ["Perché il mio percentile differisce da altri calcolatori?", "Per definizioni e anni di dati diversi. Vedi la sezione precedente per sapere che cosa confrontare."],
    ["Tiene conto del costo della vita?", "I risultati per paese usano la valuta locale. I confronti tra paesi usano la parità di potere d'acquisto della Banca mondiale; la nostra guida alla PPA spiega come."],
  ] },
  { s: [
    ["Due modi di definire il centro", "I ricercatori usano due definizioni principali. Una prende il 40% centrale della distribuzione, tra il 50° e il 90° percentile. L'altra, usata dall'OCSE, conta le famiglie con un reddito dal 75% al 200% della mediana. Nessuna è un giudizio sullo stile di vita o sullo status, solo una posizione. Molte persone del 10% più alto si definiscono classe media perché si confrontano con chi hanno vicino. Il calcolatore mostra in quale fascia ti trovi davvero."],
    ["La classe media si sta riducendo?", "In molti paesi il centro detiene dagli anni Ottanta una quota decrescente del reddito e della ricchezza nazionali, mentre la parte alta ha guadagnato terreno. È un'affermazione sulle quote, non sul fatto che le persone del centro stiano peggio in termini assoluti. Entrambe le cose possono essere vere insieme."],
  ], f: [
    ["Che cos'è la classe media?", "Non esiste una definizione unica. Usiamo il 40% centrale degli adulti per reddito e citiamo l'intervallo OCSE, dal 75% al 200% del reddito mediano."],
    ["Quale reddito è di classe media nel mio paese?", "Dipende dal paese. Sceglilo nel calcolatore per vedere la fascia tra il 50° e il 90° percentile."],
    ["Perché tante persone si credono di classe media?", "Ci si confronta con i propri simili e pochi vedono l'intera distribuzione."],
    ["La classe media si sta riducendo?", "La sua quota di reddito e ricchezza è diminuita in molti paesi dagli anni Ottanta. Vedi l'andamento nelle pagine dei paesi."],
    ["Conta la dimensione della famiglia?", "Sì. La WID misura per adulto. Una famiglia con più percettori o persone a carico richiede un confronto diverso."],
  ] },
  { s: [
    ["L'1% più alto per reddito o per ricchezza?", "Rientrare nell'1% più alto per reddito e nell'1% più alto per ricchezza sono due cose diverse. Chi guadagna molto può ancora possedere poco, e una persona in pensione può detenere grande ricchezza con un reddito modesto. Usa il calcolatore per entrambi e confronta. Le soglie dipendono anche dal paese, dall'anno e dalla definizione: per questo mostriamo quote da un'unica fonte (WID) ed evitiamo cifre mondiali uniche in dollari, che nasconderebbero queste differenze."],
    ["La sua quota è cresciuta?", "In molti paesi la quota di ricchezza dell'1% più alto è aumentata dagli anni Ottanta. I ricercatori la collegano alle politiche fiscali, del lavoro e dei prezzi delle attività. Le pagine dei paesi mostrano l'andamento dal 1980 con fonte e anno per ogni cifra. I dati d'indagine non colgono il vertice, perciò le quote reali possono essere più alte. Conta anche come usi questa pagina: le quote rispondono a «quanto è detenuto in alto», il calcolatore a «dove sono io». Inserisci la tua cifra per il tuo paese e confrontala con la tabella: la distanza tra la tua posizione e l'1% più alto è spesso maggiore di quanto ci si aspetti, ed è questo divario, più che il rango, l'oggetto della ricerca."],
  ], f: [
    ["Quanto serve per essere nell'1% più alto nel mio paese?", "Dipende dal paese. Il calcolatore stima la tua posizione; le pagine dei paesi mostrano le quote detenute."],
    ["Che cos'è l'1% più alto globale?", "Scegli la vista mondiale nel calcolatore. L'1% globale sta ben al di sopra dell'1% nazionale nella maggior parte dei paesi più poveri."],
    ["L'1% più alto per reddito o per ricchezza?", "Sono diversi. Questa pagina mostra entrambe le quote per ogni paese."],
    ["Quanto possiede l'1% più alto?", "Tra il {min} e il {max} della ricchezza privata nei paesi dei nostri dati (WID, 2024)."],
    ["La quota dell'1% più alto è cresciuta?", "In molti paesi sì, dagli anni Ottanta. Vedi la serie nella pagina di ciascun paese."],
  ] },
  { s: [
    ["Un bilancio del patrimonio in cinque minuti", "Elenca le tue attività: valore di mercato della casa, contanti e risparmi, investimenti, valore di una pensione di cui puoi disporre e di un'attività o un veicolo che potresti vendere. Poi elenca i debiti: mutuo, prestiti per gli studi, finanziamento dell'auto, carte di credito. Attività meno debiti è il tuo patrimonio netto. Sii realista sui valori: usa quanto ricaveresti oggi dalla vendita, non quanto hai pagato né quanto speri. Escludi ciò che non potresti realisticamente vendere, come un diritto alla pensione pubblica, e non contare ciò che appartiene solo al tuo partner."],
    ["Perché il numero cambia", "Il patrimonio netto oscilla con i prezzi delle case, i mercati azionari e i cambi, quindi una singola lettura è un'istantanea. I giovani adulti sono spesso vicini a zero perché debiti e attività si equivalgono, poi salgono man mano che i mutui calano e le pensioni crescono. Un risultato negativo è comune all'inizio della vita adulta e dice poco sul futuro. Le soglie qui sono stime ricavate dalla forma della distribuzione pubblicata, in dollari statunitensi ai cambi di mercato. Usale per capire in quale intervallo ti trovi, non per leggere un rango preciso."],
  ], f: [
    ["Come calcolo il mio patrimonio netto?", "Somma tutto ciò che possiedi al valore di vendita attuale e sottrai tutto ciò che devi. Il risultato è il tuo patrimonio netto."],
    ["Devo includere la mia casa?", "Sì, al valore di mercato meno il mutuo residuo. Per la maggior parte delle famiglie è la voce singola più grande."],
    ["E se il mio patrimonio netto è negativo?", "È normale dopo un mutuo o prestiti per gli studi recenti. Inserisci zero o il valore negativo e il calcolatore ti collocherà vicino alla base, da cui partono molti giovani adulti."],
    ["I miei numeri vengono inviati da qualche parte?", "No. Il calcolo avviene nel browser e nulla di ciò che scrivi viene salvato o trasmesso."],
    ["È una consulenza finanziaria?", "No. Ti confronta con statistiche pubblicate e non valuta le tue finanze né raccomanda nulla."],
  ] },
  { s: [
    ["Ricco è un rango, e l'asticella dipende dal paese", "Una somma fissa non può definire «ricco», perché lo stesso importo permette vite molto diverse e dà ranghi molto diversi nei vari paesi. Un approccio comune è scegliere un rango, come il 10% più alto, e chiedersi che cosa serva per raggiungerlo. Questa domanda ha una risposta in ogni paese. La tabella mostra i punti d'ingresso stimati. Ciò che conta sono le distanze tra i gradini: dal 10% all'1% più alto la distanza è molto maggiore che dalla mediana al 10% più alto."],
    ["Essere ricchi o sentirsi ricchi", "La maggior parte del patrimonio è in case e pensioni, che non si possono spendere, perciò una famiglia del 10% più alto sulla carta può sentirsi ordinaria. Inoltre le persone si confrontano con chi le circonda. Essere ricchi per rango descrive una posizione in una distribuzione, non un tenore di vita né un giudizio. Se la tua domanda riguarda il reddito, risponde il calcolatore del percentile di reddito, e i due spesso divergono: chi guadagna molto a inizio carriera può avere poco patrimonio, e un proprietario in pensione molto patrimonio con un reddito modesto."],
  ], f: [
    ["Quanti soldi servono per essere ricchi?", "Dipende dal paese e dal rango che consideri ricco. La tabella dà i punti d'ingresso per il 10%, l'1% e lo 0,1% più alti."],
    ["Un milione di dollari è essere ricchi?", "In molti paesi un patrimonio netto di un milione di dollari rientra nel 10% più alto o oltre, ma nei paesi più ricchi è più vicino agli ultimi decili. Controlla la tabella del tuo paese."],
    ["Queste cifre sono esatte?", "No. Sono stime costruite dalla distribuzione WID pubblicata, con la coda superiore adattata da una curva di Pareto standard."],
    ["Perché si usano dollari statunitensi?", "Per confrontare i paesi in un'unica tabella. Il calcolatore accetta la valuta locale e la converte."],
    ["Gli immobili contano?", "Sì. La ricchezza è netta: immobili, risparmi, pensioni e azioni meno i debiti."],
  ] },
  { s: [
    ["Che cosa significa il 10% più alto per il reddito", "Il 10% più alto è il gruppo sopra il 90° percentile: nove adulti su dieci guadagnano meno. È il confine abituale tra agiatezza e grande agiatezza nella ricerca sulla distribuzione, ed è molto inferiore all'1% più alto. La soglia è il reddito più basso all'interno del gruppo, non la media. Il reddito medio del 10% più alto è maggiore perché i redditi più elevati lo trascinano in alto."],
    ["Lordo, individuale e familiare", "Queste cifre sono per adulto e prima di imposte e trasferimenti, quindi non coincideranno con un dato familiare al netto delle imposte. Una coppia con due percettori nel 10% più alto può collocarsi ben sopra la soglia familiare di un'indagine. Se guadagni meno della soglia, la tua famiglia può comunque superarla sommando i redditi. Per un confronto corretto, usa il tuo reddito al lordo delle imposte, dello stesso anno dei dati, e scegli il paese in cui vivi."],
  ], f: [
    ["Quale reddito è il 10% più alto?", "Dipende dal paese. Usa il calcolatore o la tabella per la soglia al lordo delle imposte in dollari."],
    ["È al lordo o al netto delle imposte?", "Al lordo. La WID riporta il reddito nazionale al lordo delle imposte per adulto."],
    ["È reddito individuale o familiare?", "Per adulto. Usa il tuo reddito, non il totale della famiglia."],
    ["In che cosa differisce dall'1% più alto?", "L'1% più alto è un'asticella molto più alta. Vedi la pagina dell'1% più alto per le quote di ricchezza e reddito a quel livello."],
    ["Quanto sono aggiornati i dati?", "L'anno del reddito è indicato accanto a ogni cifra. I valori sono in dollari statunitensi ai cambi di mercato di quell'anno."],
  ] },
  { s: [
    ["Perché il divario conta", "Una media molto superiore alla mediana indica ricchezza concentrata: più grande è il rapporto, più la media sopravvaluta ciò che ha una persona tipica. Se un titolo dice che la famiglia media detiene una grande somma, verifica se si tratta di media o mediana prima di trarre conclusioni sulla tua posizione. Confronta i rapporti tra le righe. I paesi con un rapporto modesto ripartiscono la ricchezza in modo più uniforme, mentre un rapporto grande indica che la parte alta detiene la maggior parte del totale."],
    ["Usare tu stesso la mediana", "Inserisci il tuo patrimonio netto nel calcolatore per il tuo paese. Se sei sopra la mediana, possiedi più della metà degli adulti. Ricorda che le età differiscono: l'adulto mediano sulla ventina detiene molto meno di quello sulla cinquantina, perciò confrontati, quando puoi, con la tua fascia d'età."],
  ], f: [
    ["Che cos'è il patrimonio netto mediano?", "L'importo sotto il quale si trova metà degli adulti e sopra il quale si trova l'altra metà."],
    ["Perché la media è molto più alta?", "Perché un piccolo gruppo detiene patrimoni molto grandi, che alzano il totale diviso per il numero di adulti."],
    ["Il patrimonio netto è per adulto o per famiglia?", "Per adulto. La WID ripartisce in parti uguali la ricchezza della famiglia tra i suoi membri adulti."],
    ["Gli importi sono in valuta locale?", "La tabella mostra ogni paese nella propria valuta, quindi confronta il rapporto, non gli importi."],
    ["Quale misura è migliore?", "La mediana per la persona tipica, la media per la dimensione del totale nazionale."],
  ] },
  { s: [
    ["Come leggere il coefficiente di Gini", "Il Gini riassume l'intera distribuzione in un numero, il che rende facile ordinare i paesi ma nasconde dove sta il divario. Due paesi possono avere lo stesso Gini e differire in quanto detengono l'1% più alto e il centro. Le quote nella tabella mostrano la forma che il numero singolo nasconde. Un Gini della ricchezza molto alto non significa che un paese sia povero. Significa che la ricchezza è concentrata, qualunque sia il livello."],
    ["Avvertenze", "Le indagini non colgono le famiglie più ricche, perciò la WID le combina con dati fiscali e conti nazionali. Le stime per i paesi con pochi dati fiscali poggiano su più ipotesi. Confronta paesi con lo stesso anno di dati e tratta le piccole differenze tra vicini come rumore. La ricchezza è inoltre misurata per adulto, non per famiglia, e al netto dei debiti. Un paese con un grande mercato dei mutui può mostrare una quota della metà inferiore più bassa di quanto suggerisca il suo reddito, il che dice più su come si finanzia la casa che su come vivono le persone. Usa la tabella per vedere la forma di ogni distribuzione, poi apri la pagina di un paese per l'andamento dal 1980 e le fonti di ogni cifra."],
  ], f: [
    ["Quale paese ha la maggiore disuguaglianza di ricchezza?", "La graduatoria per Gini e per quota dell'1% più alto può differire. La tabella elenca i dieci più alti per Gini nei nostri dati."],
    ["Che cos'è il coefficiente di Gini della ricchezza?", "Un numero da 0 a 1 che riassume quanto è diseguale la ripartizione della ricchezza. Più è alto, più è concentrata."],
    ["La ricchezza è più diseguale del reddito?", "Sì, in ogni paese dei nostri dati. I Gini della ricchezza sono molto più alti di quelli del reddito."],
    ["Da dove vengono questi numeri?", "Dalla World Inequality Database, con l'anno dei dati accanto a ogni cifra."],
    ["Posso vedere il mio paese?", "Sceglilo nel calcolatore o apri la sua pagina per la distribuzione completa e l'andamento."],
  ] },
  { s: [
    ["Un mondo di adulti, in graduatoria", "Qui tutti gli adulti della Terra sono ordinati dal meno al più facoltoso, a prescindere dal paese. Ciò mescola livelli di prezzo e valute molto diversi, perciò il risultato parla di patrimoni ai cambi di mercato, non di tenore di vita. Poiché la ricchezza dei paesi ricchi è grande rispetto al resto del mondo, un adulto a metà della distribuzione di un paese ricco rientra spesso nel 10% più alto mondiale."],
    ["Perché la vista mondiale sorprende", "Un confronto globale mostra quanta parte della distanza tra le persone sia distanza tra paesi. Un gruzzolo modesto in un paese ad alto reddito può collocarsi in alto a livello mondiale, mentre lo stesso potere d'acquisto reale in un paese a basso reddito appare molto più grande a livello locale. Non è un argomento perché qualcuno si senta ricco o in colpa. È un motivo per guardare entrambe le viste: come ti confronti con chi ti sta vicino e come ti confronti con tutti."],
  ], f: [
    ["Quanto sono ricco rispetto al mondo?", "Inserisci il tuo patrimonio netto nel calcolatore qui sopra, impostato sulla distribuzione mondiale, e leggi il tuo percentile."],
    ["Quale patrimonio netto mi colloca nel 10% più alto mondiale?", "Circa {p90} di patrimonio netto, stimato dalla distribuzione globale della WID."],
    ["Perché la ricchezza mondiale è così concentrata?", "La ricchezza è concentrata all'interno dei paesi e i paesi più ricchi detengono la maggior parte del totale."],
    ["Le valute vengono convertite?", "Sì, ai cambi di mercato. Non c'è correzione per i prezzi locali."],
    ["In che cosa differisce dalla vista per paese?", "La vista per paese ti colloca tra i tuoi connazionali. La vista mondiale ti colloca tra tutti gli adulti."],
  ] },
  { s: [
    ["Che cos'è la metà inferiore", "Il 50% più basso comprende tutti gli adulti sotto la mediana. Per definizione contiene metà degli adulti, quindi farne parte è comune e non dice nulla su impegno o carattere. Ciò che cambia tra i paesi è quanta parte del totale riceve questa metà. Per il reddito la metà inferiore riceve in genere ben meno di un quarto del totale, per la ricchezza solo pochi punti percentuali."],
    ["Perché la quota di ricchezza può essere negativa", "La ricchezza è attività meno debiti. In alcuni paesi i debiti complessivi della metà inferiore superano le sue attività, perciò la sua quota combinata di ricchezza è inferiore a zero. Deriva soprattutto da mutui e prestiti per gli studi di persone con poche attività, e può convivere con un reddito alto più avanti. Un rango basso oggi è un'istantanea. L'età conta moltissimo e molte persone salgono nella distribuzione nel corso della carriera."],
  ], f: [
    ["Sono nel 50% più basso?", "Se il tuo reddito è sotto la mediana del tuo paese, sì. Usa il calcolatore per il tuo percentile."],
    ["La metà inferiore è povera?", "Non necessariamente. È un rango, non una soglia di povertà. Le soglie di povertà usano importi fissi."],
    ["Quanto possiede il 50% più basso?", "Negli Stati Uniti circa il {us} della ricchezza privata. La tabella mostra nove grandi paesi."],
    ["La ricchezza della metà inferiore può essere negativa?", "Sì, dove i suoi debiti superano le attività, come in Svezia o in Sudafrica."],
    ["L'età conta?", "Moltissimo. I giovani adulti sono spesso nella metà inferiore per la ricchezza e salgono con l'età."],
  ] },
];
