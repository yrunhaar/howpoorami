import type { LandingBody } from "./types";

/** Long-form body per landing, in LANDING_ORDER. Placeholders: {min} {max} {p90} {us}. */
export const BODY_DE: readonly LandingBody[] = [
  { s: [
    ["Was „reich“ in den Daten bedeutet", "Die Forschung definiert „reich“ nicht über einen einzigen Betrag. Sie reiht alle Erwachsenen vom am wenigsten bis zum am meisten vermögenden auf und fragt, wo Sie stehen. Die oberen 10 % gelten als gängige Marke für Wohlhabenheit, die oberen 1 % kennzeichnen die sehr Vermögenden. Beide Schwellen unterscheiden sich stark zwischen den Ländern, weil Vermögensniveaus, Preise und Wohnungsmärkte verschieden sind. Vermögen bedeutet hier Nettovermögen: was Sie besitzen, etwa Immobilie, Ersparnisse, Altersvorsorge und Aktien, abzüglich Ihrer Schulden. Wer eine wertvolle Immobilie mit hoher Hypothek hält, kann wenig Nettovermögen haben, während jemand mit bescheidenen Ersparnissen ohne Schulden weiter oben landen kann als erwartet. Deshalb weichen das Gefühl von Wohlstand und die Position in der Verteilung oft voneinander ab."],
    ["Warum Sie sich vielleicht nicht reich fühlen", "Die meisten Menschen vergleichen sich mit Nachbarn, Kollegen und Freunden, nicht mit dem ganzen Land. Viele aus den oberen 10 % bezeichnen sich als Mittelschicht, weil die Menschen in ihrem Alltag ähnlich sind. Die Verteilung zeigt ein weiteres Bild, und die Spitze ist ferner, als die meisten denken. Eine Einschränkung: Haushaltsbefragungen erfassen die reichsten Haushalte schlecht, weshalb WID Befragungen mit Steuerdaten und volkswirtschaftlichen Gesamtrechnungen verbindet. Die Schätzungen gehören zu den sorgfältigsten, die verfügbar sind, bleiben aber Schätzungen. Wie Sie beim Einkommen statt beim Vermögen stehen, zeigt der Einkommens-Perzentil-Rechner."],
  ], f: [
    ["Bin ich reich?", "Das hängt von Ihrem Nettovermögen und Ihrem Land ab. Geben Sie es im Rechner ein: Gehören Sie zu den oberen 10 % der Erwachsenen, sind Sie im Vergleich wohlhabend, bei den oberen 1 % sehr vermögend."],
    ["Was gilt in meinem Land als reich?", "Es gibt keine offizielle Grenze. Wir zeigen den Anteil der Erwachsenen mit weniger Vermögen als Sie sowie den Anteil am Gesamtvermögen, den die oberen 10 % und 1 % halten, damit Sie selbst urteilen können."],
    ["Wie reich bin ich im Vergleich zur Welt?", "Wählen Sie im Rechner die Weltansicht. Das globale Vermögen ist weit stärker konzentriert als in den meisten einzelnen Ländern, daher kann eine im Inland durchschnittliche Position weltweit weit oben liegen."],
    ["Ist Einkommen oder Vermögen das bessere Maß?", "Sie beantworten verschiedene Fragen. Einkommen ist, was Sie in einem Jahr erhalten, Vermögen ist, was Sie besitzen. Vermögen ist sehr viel ungleicher verteilt als Einkommen."],
    ["Warum fühle ich mich nicht reich?", "Menschen vergleichen sich meist mit ihrem Umfeld, und Vermögen steckt überwiegend in Immobilien und Altersvorsorge statt in Bargeld. Gefühl und Position sind zweierlei."],
    ["Wie genau ist das?", "Es ist eine Schätzung auf Basis der World Inequality Database für das angegebene Jahr, keine Finanzberatung. Ihr Ergebnis wird im Browser berechnet und nirgendwohin gesendet."],
  ] },
  { s: [
    ["So ermitteln Sie Ihr Nettovermögen", "Addieren Sie, was Sie besitzen: den Wert Ihrer Immobilie, Ersparnisse und Geldanlagen, später verfügbare Altersvorsorge und den Wert eines Unternehmens. Ziehen Sie dann ab, was Sie schulden: Hypotheken, Kredite, Kreditkarten und Studienschulden. Das Ergebnis ist Ihr Nettovermögen; es kann negativ sein, wenn die Schulden die Vermögenswerte übersteigen. Setzen Sie für jeden Posten den heutigen geschätzten Wert an und zählen Sie nur, was Ihnen gehört. WID misst Vermögen je Erwachsenem; gehört einem Paar alles gemeinsam, teilen Sie die Summe vor der Eingabe durch zwei."],
    ["Die Perzentilleiter richtig lesen", "Der Aufstieg auf der Leiter verläuft nicht gleichmäßig. In den meisten Ländern liegen zwischen dem 10. und dem 50. Perzentil einige Zehntausend, zwischen dem 90. und dem 99. aber ein weit größerer Abstand. Perzentile beschreiben den Rang, nicht den Abstand; schauen Sie deshalb auch auf die Anteile: Die untere Hälfte der Erwachsenen besitzt zusammen meist nur wenige Prozent des Vermögens."],
  ], f: [
    ["Was ist Nettovermögen?", "Alles, was Sie besitzen, abzüglich allem, was Sie schulden. Es kann negativ sein."],
    ["Was ist ein gutes Nettovermögen für mein Alter?", "Das Nettovermögen steigt in der Regel mit dem Alter und erreicht um den Ruhestand seinen Höhepunkt. Vergleichen Sie sich zuerst mit dem typischen Erwachsenen; Alterseffekte erklärt unser Leitfaden zur Messung von Vermögen."],
    ["Zählt meine Immobilie?", "Ja. Für die meisten Haushalte ist die Immobilie, abzüglich der Hypothek, der größte Posten."],
    ["Zählt die Altersvorsorge?", "Private Rentenfonds zählen. Ansprüche an die gesetzliche Rente gehören nicht zum Vermögensbegriff von WID."],
    ["Kann das Nettovermögen negativ sein?", "Ja. Übersteigen die Schulden die Vermögenswerte, liegt es unter null. In manchen Ländern, etwa Südafrika, hat sogar die untere Hälfte zusammen einen negativen Vermögensanteil."],
    ["Gilt das je Erwachsenem oder je Haushalt?", "WID misst das Vermögen je Erwachsenem und teilt das Haushaltsvermögen gleichmäßig auf die erwachsenen Mitglieder auf."],
  ] },
  { s: [
    ["Wie Einkommensperzentile funktionieren", "Reihen Sie alle Erwachsenen nach Einkommen vom niedrigsten zum höchsten. Ihr Perzentil ist der Punkt auf dieser Reihe. Liegen Sie beim 70. Perzentil, verdienen 70 % der Erwachsenen weniger als Sie und 30 % mehr. WID veröffentlicht das Nationaleinkommen vor Steuern nach Perzentilen; es umfasst Löhne, Selbstständigeneinkommen und Kapitaleinkommen vor Steuern und Transfers. Einkommen vor Steuern und verfügbares Einkommen führen zu verschiedenen Ergebnissen, weil Steuern und Leistungen den Abstand verringern. Wir geben an, welche Größe jede Zahl verwendet, und nennen das Datenjahr neben jedem Wert."],
    ["Warum Ergebnisse von anderen Rechnern abweichen", "Andere Rechner nutzen womöglich Haushaltseinkommen, Einkommen nach Steuern, ein anderes Jahr oder eine Erhebung, die die Spitze verfehlt. Unser Rechner verwendet das Einkommen je Erwachsenem von WID, auf das neueste Jahr hochgerechnet, und verlinkt die Quelle. Weichen zwei Werkzeuge ab, vergleichen Sie zuerst die Definitionen: individuell oder Haushalt, brutto oder netto, und welches Jahr."],
  ], f: [
    ["Vor oder nach Steuern?", "Die Perzentile beruhen auf dem Nationaleinkommen vor Steuern von WID. Das verfügbare Einkommen zeigen wir auf Länderseiten, wo eine Quelle vorliegt."],
    ["Individuell oder Haushalt?", "Das WID-Einkommen gilt je Erwachsenem. Geben Sie Ihr eigenes Einkommen ein, nicht das des Haushalts."],
    ["Welches Einkommen markiert die oberen 10 % in meinem Land?", "Das hängt von Land und Jahr ab. Wählen Sie Ihr Land im Rechner oder öffnen Sie dessen Länderseite für die Schwelle."],
    ["Warum weicht mein Perzentil von anderen Rechnern ab?", "Wegen anderer Definitionen und Datenjahre. Was zu vergleichen ist, steht im Abschnitt darüber."],
    ["Wird die Kaufkraft berücksichtigt?", "Länderergebnisse nutzen die Landeswährung. Ländervergleiche verwenden die Kaufkraftparität der Weltbank; unser PPP-Leitfaden erklärt das."],
  ] },
  { s: [
    ["Zwei Wege, die Mitte zu definieren", "Die Forschung kennt zwei Hauptdefinitionen. Die eine nimmt die mittleren 40 % der Verteilung zwischen dem 50. und 90. Perzentil. Die andere, von der OECD verwendet, zählt Haushalte mit 75 % bis 200 % des Medianeinkommens. Beide sind kein Urteil über Lebensstil oder Status, sondern nur eine Position. Viele aus den oberen 10 % nennen sich Mittelschicht, weil sie sich mit Menschen in ihrer Nähe vergleichen. Der Rechner zeigt, in welchem Band Sie tatsächlich liegen."],
    ["Schrumpft die Mittelschicht?", "In vielen Ländern hält die Mitte seit den 1980er-Jahren einen schrumpfenden Anteil an Einkommen und Vermögen, während die Spitze zugelegt hat. Das ist eine Aussage über Anteile, nicht darüber, ob es den Menschen in der Mitte absolut schlechter geht. Beides kann zugleich zutreffen."],
  ], f: [
    ["Was ist Mittelschicht?", "Eine einheitliche Definition gibt es nicht. Wir nutzen die mittleren 40 % der Erwachsenen nach Einkommen und nennen die OECD-Spanne von 75 % bis 200 % des Medianeinkommens."],
    ["Welches Einkommen gilt in meinem Land als Mittelschicht?", "Das hängt vom Land ab. Wählen Sie es im Rechner, um das Band zwischen dem 50. und 90. Perzentil zu sehen."],
    ["Warum halten sich so viele für Mittelschicht?", "Menschen vergleichen sich mit ihresgleichen, und nur wenige überblicken die ganze Verteilung."],
    ["Schrumpft die Mittelschicht?", "Ihr Anteil an Einkommen und Vermögen ist in vielen Ländern seit den 1980er-Jahren gesunken. Den Verlauf zeigen die Länderseiten."],
    ["Spielt die Haushaltsgröße eine Rolle?", "Ja. WID misst je Erwachsenem. Ein Haushalt mit mehreren Verdienenden oder Angehörigen braucht einen anderen Vergleich."],
  ] },
  { s: [
    ["Obere 1 % beim Einkommen oder beim Vermögen?", "Zu den oberen 1 % beim Einkommen und zu den oberen 1 % beim Vermögen zu gehören, sind zwei verschiedene Dinge. Wer viel verdient, besitzt womöglich noch wenig, und ein Ruheständler kann bei bescheidenem Einkommen großes Vermögen halten. Nutzen Sie den Rechner für beide und vergleichen Sie. Schwellen hängen zudem von Land, Jahr und Definition ab; deshalb zeigen wir Anteile aus einer einzigen Quelle (WID) und vermeiden weltweit einheitliche Dollarbeträge, die diese Unterschiede verdecken würden."],
    ["Ist der Anteil gewachsen?", "In vielen Ländern stieg der Vermögensanteil der oberen 1 % seit den 1980er-Jahren. Die Forschung bringt das mit Steuer-, Arbeitsmarkt- und Vermögenspreispolitik in Verbindung. Die Länderseiten zeigen den Verlauf seit 1980 mit Quelle und Jahr für jede Zahl. Befragungsdaten verfehlen die Spitze, die tatsächlichen Anteile können also höher liegen. Auch Ihre Nutzung zählt: Die Anteile beantworten „Wie viel liegt oben?“, der Rechner beantwortet „Wo stehe ich?“. Geben Sie Ihren Wert für Ihr Land ein und vergleichen Sie ihn mit der Tabelle: Der Abstand zwischen Ihrer Position und den oberen 1 % ist oft größer als erwartet, und die Forschung richtet sich auf diesen Abstand, nicht auf den Rang."],
  ], f: [
    ["Wie viel brauche ich für die oberen 1 % in meinem Land?", "Das hängt vom Land ab. Der Rechner schätzt Ihre Position; die Länderseiten zeigen die gehaltenen Anteile."],
    ["Was sind die globalen oberen 1 %?", "Wählen Sie im Rechner die Weltansicht. Die globalen oberen 1 % liegen in den meisten ärmeren Ländern weit über den nationalen oberen 1 %."],
    ["Obere 1 % beim Einkommen oder beim Vermögen?", "Beides unterscheidet sich. Diese Seite zeigt für jedes Land beide Anteile."],
    ["Wie viel besitzen die oberen 1 %?", "Zwischen {min} und {max} des privaten Vermögens in den Ländern unserer Daten (WID, 2024)."],
    ["Ist der Anteil der oberen 1 % gewachsen?", "In vielen Ländern ja, seit den 1980er-Jahren. Die Zeitreihe zeigt die jeweilige Länderseite."],
  ] },
  { s: [
    ["Eine Vermögensbilanz in fünf Minuten", "Listen Sie Ihre Vermögenswerte auf: Marktwert der Immobilie, Bargeld und Ersparnisse, Geldanlagen, Wert einer Altersvorsorge, auf die Sie zugreifen können, sowie den Wert eines Unternehmens oder Fahrzeugs, das Sie verkaufen könnten. Listen Sie dann Ihre Schulden auf: Hypothek, Studienkredite, Autofinanzierung, Kreditkarten. Vermögenswerte minus Schulden ergeben Ihr Nettovermögen. Seien Sie nüchtern beim Wert: Maßgeblich ist, was ein Gegenstand heute beim Verkauf einbrächte, nicht der Kaufpreis oder die Hoffnung. Lassen Sie weg, was Sie realistisch nicht verkaufen könnten, etwa einen gesetzlichen Rentenanspruch, und zählen Sie nicht, was nur Ihrem Partner gehört."],
    ["Warum die Zahl schwankt", "Das Nettovermögen schwankt mit Immobilienpreisen, Börsen und Wechselkursen; ein einzelner Wert ist eine Momentaufnahme. Junge Erwachsene liegen oft nahe null, weil Schulden und Vermögenswerte sich ausgleichen, und steigen dann, wenn Hypotheken sinken und Vorsorge wächst. Ein negatives Ergebnis ist früh im Leben häufig und sagt wenig über die Zukunft. Die Schwellen hier sind Schätzungen aus der Form der veröffentlichten Verteilung, in US-Dollar zu Marktkursen. Nutzen Sie sie, um Ihren Bereich zu erkennen, nicht um einen genauen Rang abzulesen."],
  ], f: [
    ["Wie berechne ich mein Nettovermögen?", "Addieren Sie alles, was Sie besitzen, zum heutigen Verkaufswert, und ziehen Sie alles ab, was Sie schulden. Das Ergebnis ist Ihr Nettovermögen."],
    ["Soll ich meine Immobilie einbeziehen?", "Ja, mit dem Marktwert abzüglich der offenen Hypothek. Für die meisten Haushalte ist sie der größte Einzelposten."],
    ["Was, wenn mein Nettovermögen negativ ist?", "Das ist nach einer frischen Hypothek oder Studienkrediten normal. Geben Sie null oder den negativen Wert ein; der Rechner ordnet Sie nahe dem unteren Ende ein, wo viele junge Erwachsene starten."],
    ["Werden meine Zahlen irgendwohin gesendet?", "Nein. Die Berechnung läuft im Browser, nichts davon wird gespeichert oder übertragen."],
    ["Ist das eine Finanzberatung?", "Nein. Es vergleicht Sie mit veröffentlichten Statistiken und bewertet weder Ihre Finanzen noch gibt es Empfehlungen."],
  ] },
  { s: [
    ["Reichtum ist ein Rang, und die Messlatte hängt vom Land ab", "Ein fester Betrag kann „reich“ nicht definieren, denn dieselbe Summe ermöglicht sehr unterschiedliche Leben und bedeutet in jedem Land einen anderen Rang. Üblich ist, einen Rang zu wählen, etwa die oberen 10 %, und zu fragen, was man dafür braucht. Diese Frage hat in jedem Land eine Antwort. Die Tabelle zeigt die geschätzten Einstiegspunkte. Auf die Abstände zwischen den Stufen kommt es an: Von den oberen 10 % zu den oberen 1 % ist der Weg viel weiter als vom Median zu den oberen 10 %."],
    ["Reich sein und sich reich fühlen", "Der Großteil des Vermögens steckt in Immobilien und Altersvorsorge, die sich nicht ausgeben lassen; ein Haushalt der oberen 10 % kann sich auf dem Papier gewöhnlich anfühlen. Zudem vergleichen sich Menschen mit ihrem Umfeld. Reich nach Rang beschreibt eine Position in einer Verteilung, keinen Lebensstandard und kein Urteil. Geht es Ihnen um Einkommen, beantwortet das der Einkommens-Perzentil-Rechner, und beide weichen oft ab: Wer früh in der Laufbahn viel verdient, hat womöglich wenig Vermögen, ein Rentner mit Eigentum viel Vermögen bei bescheidenem Einkommen."],
  ], f: [
    ["Wie viel Geld braucht man, um reich zu sein?", "Das hängt vom Land ab und davon, welchen Rang Sie als reich ansehen. Die Tabelle nennt die Einstiegspunkte für die oberen 10 %, 1 % und 0,1 %."],
    ["Ist eine Million Dollar reich?", "In vielen Ländern liegt ein Nettovermögen von einer Million Dollar bei den oberen 10 % oder höher, in den vermögendsten Ländern eher bei den obersten Dezilen. Prüfen Sie die Tabelle für Ihr Land."],
    ["Sind diese Zahlen exakt?", "Nein. Es sind Schätzungen aus der veröffentlichten WID-Verteilung, wobei der obere Rand mit einer üblichen Pareto-Kurve angepasst wird."],
    ["Warum US-Dollar?", "Damit sich Länder in einer Tabelle vergleichen lassen. Der Rechner akzeptiert die Landeswährung und rechnet um."],
    ["Zählt Immobilienbesitz?", "Ja. Vermögen ist netto: Immobilien, Ersparnisse, Altersvorsorge und Aktien abzüglich Schulden."],
  ] },
  { s: [
    ["Was die oberen 10 % beim Einkommen bedeuten", "Die oberen 10 % sind die Gruppe über dem 90. Perzentil: Neun von zehn Erwachsenen verdienen weniger. In der Verteilungsforschung ist das die übliche Grenze zum Wohlhabenden, und sie liegt deutlich unter den oberen 1 %. Die Schwelle ist das niedrigste Einkommen innerhalb der Gruppe, nicht der Durchschnitt. Das Durchschnittseinkommen der oberen 10 % ist höher, weil die Spitzenverdiener es anheben."],
    ["Vor Steuern, individuell und Haushalt", "Diese Werte gelten je Erwachsenem und vor Steuern und Transfers; sie passen daher nicht zu einem Haushaltswert nach Steuern. Ein Paar mit zwei Verdienenden in den oberen 10 % kann weit über der Haushaltsschwelle einer Erhebung liegen. Verdienen Sie weniger als die Schwelle, kann Ihr Haushalt sie durch Addition der Einkommen dennoch überschreiten. Für einen fairen Vergleich nutzen Sie Ihr Einkommen vor Steuern im selben Jahr wie die Daten und wählen das Land, in dem Sie leben."],
  ], f: [
    ["Welches Einkommen gehört zu den oberen 10 %?", "Das hängt vom Land ab. Nutzen Sie den Rechner oder die Tabelle für die Schwelle vor Steuern in US-Dollar."],
    ["Gilt das vor oder nach Steuern?", "Vor Steuern. WID weist das Nationaleinkommen vor Steuern je Erwachsenem aus."],
    ["Ist es Individual- oder Haushaltseinkommen?", "Je Erwachsenem. Verwenden Sie Ihr eigenes Einkommen, nicht die Haushaltssumme."],
    ["Wie unterscheidet sich das von den oberen 1 %?", "Die oberen 1 % sind eine viel höhere Hürde. Die Seite zu den oberen 1 % zeigt die Vermögens- und Einkommensanteile auf dieser Stufe."],
    ["Wie aktuell sind die Daten?", "Das Einkommensjahr steht neben jedem Wert. Die Beträge sind US-Dollar zu Marktkursen dieses Jahres."],
  ] },
  { s: [
    ["Warum die Lücke wichtig ist", "Ein Mittelwert weit über dem Median zeigt Vermögenskonzentration: Je größer das Verhältnis, desto stärker überschätzt der Durchschnitt, was eine typische Person hat. Meldet eine Schlagzeile, der durchschnittliche Haushalt halte eine große Summe, prüfen Sie, ob Mittelwert oder Median gemeint ist, bevor Sie Schlüsse auf Ihre Lage ziehen. Vergleichen Sie die Verhältnisse zwischen den Zeilen. Länder mit moderatem Verhältnis verteilen Vermögen gleichmäßiger, ein großes Verhältnis zeigt, dass die Spitze den größten Teil des Gesamtbestands hält."],
    ["Den Median selbst nutzen", "Geben Sie Ihr Nettovermögen im Rechner für Ihr Land ein. Liegen Sie über dem Median, besitzen Sie mehr als die Hälfte der Erwachsenen. Bedenken Sie das Alter: Der mediane Erwachsene in den Zwanzigern besitzt viel weniger als der in den Fünfzigern; vergleichen Sie sich nach Möglichkeit mit Ihrer eigenen Altersgruppe."],
  ], f: [
    ["Was ist das mediane Nettovermögen?", "Der Betrag, bei dem die Hälfte der Erwachsenen weniger und die andere Hälfte mehr besitzt."],
    ["Warum ist der Mittelwert so viel höher?", "Weil eine kleine Gruppe sehr große Vermögen hält, die die durch die Zahl der Erwachsenen geteilte Summe anheben."],
    ["Gilt das Nettovermögen je Erwachsenem oder je Haushalt?", "Je Erwachsenem. WID teilt das Haushaltsvermögen gleichmäßig auf die erwachsenen Mitglieder auf."],
    ["Sind die Beträge in Landeswährung?", "Die Tabelle zeigt jedes Land in seiner eigenen Währung; vergleichen Sie also das Verhältnis, nicht die Beträge."],
    ["Welches Maß ist besser?", "Der Median für die typische Person, der Mittelwert für die Größe des nationalen Gesamtbestands."],
  ] },
  { s: [
    ["So lesen Sie den Gini-Koeffizienten", "Der Gini fasst die gesamte Verteilung in einer Zahl zusammen, was das Ranking erleichtert, aber verbirgt, wo der Abstand liegt. Zwei Länder können denselben Gini haben und sich darin unterscheiden, wie viel die oberen 1 % im Vergleich zur Mitte halten. Die Anteile in der Tabelle zeigen die Form, die die einzelne Zahl verdeckt. Ein sehr hoher Vermögens-Gini heißt nicht, dass ein Land arm ist. Er heißt, dass das Vermögen konzentriert ist, gleich auf welchem Niveau."],
    ["Einschränkungen", "Erhebungen verfehlen die reichsten Haushalte, weshalb WID sie mit Steuerdaten und volkswirtschaftlichen Gesamtrechnungen verbindet. Schätzungen für Länder mit wenigen Steuerdaten beruhen auf mehr Annahmen. Vergleichen Sie Länder mit demselben Datenjahr und behandeln Sie kleine Unterschiede zwischen Nachbarn als Rauschen. Vermögen wird zudem je Erwachsenem, nicht je Haushalt, und netto nach Schulden gemessen. Ein Land mit großem Hypothekenmarkt kann einen niedrigeren Anteil der unteren Hälfte zeigen, als sein Einkommen vermuten lässt; das sagt mehr über die Wohnungsfinanzierung als über das Leben der Menschen. Nutzen Sie die Tabelle für die Form jeder Verteilung und öffnen Sie dann eine Länderseite für den Verlauf seit 1980 und die Quellen jeder Zahl."],
  ], f: [
    ["Welches Land hat die höchste Vermögensungleichheit?", "Die Rangfolge nach Gini und nach Anteil der oberen 1 % kann abweichen. Die Tabelle listet die zehn höchsten nach Gini in unseren Daten."],
    ["Was ist ein Vermögens-Gini-Koeffizient?", "Eine Zahl von 0 bis 1, die zusammenfasst, wie ungleich Vermögen verteilt ist. Höher heißt stärker konzentriert."],
    ["Ist Vermögen ungleicher verteilt als Einkommen?", "Ja, in jedem Land unserer Daten. Vermögens-Ginis liegen weit über den Einkommens-Ginis."],
    ["Woher stammen diese Zahlen?", "Aus der World Inequality Database, mit dem Datenjahr neben jedem Wert."],
    ["Kann ich mein eigenes Land sehen?", "Wählen Sie es im Rechner oder öffnen Sie die Länderseite für Verteilung und Verlauf."],
  ] },
  { s: [
    ["Eine Welt von Erwachsenen, aufgereiht", "Hier werden alle Erwachsenen der Erde unabhängig vom Land vom am wenigsten bis zum am meisten vermögenden aufgereiht. Das mischt sehr verschiedene Preisniveaus und Währungen; das Ergebnis sagt also etwas über Besitz zu Marktkursen, nicht über Lebensstandard. Weil das Vermögen in reichen Ländern im Vergleich zum Rest der Welt groß ist, gehört ein Erwachsener aus der Mitte der Verteilung eines reichen Landes oft zu den globalen oberen 10 %."],
    ["Warum die Weltansicht überrascht", "Ein globaler Vergleich zeigt, wie viel vom Abstand zwischen Menschen ein Abstand zwischen Ländern ist. Ein bescheidenes Polster in einem Hocheinkommensland kann global weit oben liegen, während dieselbe reale Kaufkraft in einem Land mit niedrigem Einkommen lokal viel größer wirkt. Das ist kein Argument, sich reich oder schuldig zu fühlen. Es ist ein Grund, beide Sichten zu betrachten: den Vergleich mit den Nachbarn und den Vergleich mit allen."],
  ], f: [
    ["Wie reich bin ich im Vergleich zur Welt?", "Geben Sie Ihr Nettovermögen im Rechner oben ein, der auf die Weltverteilung eingestellt ist, und lesen Sie Ihr Perzentil ab."],
    ["Welches Nettovermögen gehört zu den globalen oberen 10 %?", "Etwa {p90} Nettovermögen, geschätzt aus der globalen WID-Verteilung."],
    ["Warum ist das globale Vermögen so konzentriert?", "Vermögen ist innerhalb der Länder konzentriert, und die reichsten Länder halten den größten Teil des Gesamtbestands."],
    ["Werden Währungen umgerechnet?", "Ja, zu Marktwechselkursen. Lokale Preise werden nicht angepasst."],
    ["Wie unterscheidet sich das von der Länderansicht?", "Die Länderansicht reiht Sie unter Ihren Landsleuten ein, die Weltansicht unter allen Erwachsenen."],
  ] },
  { s: [
    ["Was die untere Hälfte ist", "Die unteren 50 % sind alle Erwachsenen unterhalb des Medians. Per Definition enthalten sie die Hälfte aller Erwachsenen; dazuzugehören ist also üblich und sagt nichts über Einsatz oder Charakter. Zwischen den Ländern unterscheidet sich, wie viel vom Gesamten diese Hälfte erhält. Beim Einkommen bekommt die untere Hälfte typischerweise deutlich weniger als ein Viertel, beim Vermögen hält sie nur wenige Prozent."],
    ["Warum der Vermögensanteil negativ sein kann", "Vermögen ist Vermögenswerte minus Schulden. In einigen Ländern übersteigen die Schulden der unteren Hälfte insgesamt ihre Vermögenswerte, sodass ihr gemeinsamer Anteil unter null liegt. Das kommt vor allem von Hypotheken und Studienkrediten bei Menschen mit wenigen Vermögenswerten und kann mit einem hohen Einkommen später im Leben zusammengehen. Ein niedriger Rang heute ist eine Momentaufnahme. Das Alter spielt eine große Rolle, und viele steigen im Lauf der Laufbahn in der Verteilung auf."],
  ], f: [
    ["Gehöre ich zu den unteren 50 %?", "Liegt Ihr Einkommen unter dem Median Ihres Landes, ja. Ihr Perzentil zeigt der Rechner."],
    ["Ist die untere Hälfte arm?", "Nicht unbedingt. Es ist ein Rang, keine Armutsgrenze. Armutsgrenzen beruhen auf festen Beträgen."],
    ["Wie viel besitzen die unteren 50 %?", "In den Vereinigten Staaten etwa {us} des privaten Vermögens. Die Tabelle zeigt neun große Länder."],
    ["Kann das Vermögen der unteren Hälfte negativ sein?", "Ja, wo ihre Schulden die Vermögenswerte übersteigen, wie in Schweden oder Südafrika."],
    ["Spielt das Alter eine Rolle?", "Eine große. Junge Erwachsene gehören beim Vermögen oft zur unteren Hälfte und steigen mit dem Alter auf."],
  ] },
];
