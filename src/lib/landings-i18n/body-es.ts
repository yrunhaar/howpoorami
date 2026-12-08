import type { LandingBody } from "./types";

/** Long-form body per landing, in LANDING_ORDER. Placeholders: {min} {max} {p90} {us}. */
export const BODY_ES: readonly LandingBody[] = [
  { s: [
    ["Qué significa ser rico según los datos", "Los investigadores no definen «rico» con una cifra única. Ordenan a todos los adultos, del menos al más acomodado, y preguntan dónde te sitúas tú. El 10% superior es una referencia habitual de holgura económica y el 1% superior marca a los muy ricos. Ambos umbrales varían mucho entre países, porque difieren los niveles de riqueza, los precios y los mercados de vivienda. Aquí riqueza significa patrimonio neto: lo que posees (vivienda, ahorros, pensiones, acciones) menos lo que debes. Quien tiene una casa valiosa y una hipoteca grande puede tener poco patrimonio neto, y quien tiene ahorros modestos y ninguna deuda puede quedar mejor situado de lo esperado. Por eso la sensación de comodidad y la posición en la distribución con frecuencia no coinciden."],
    ["Por qué quizá no te sientas rico", "La mayoría de las personas se compara con vecinos, compañeros y amigos, no con todo el país. Muchas personas del 10% superior se describen como clase media porque las personas que ven a diario se les parecen. La distribución ofrece una imagen más amplia, y la cima está más lejos de lo que casi todos imaginamos. Una limitación: las encuestas de hogares tienden a omitir a los hogares más ricos, por lo que WID combina encuestas con registros fiscales y cuentas nacionales. Sus estimaciones figuran entre las más rigurosas disponibles, pero siguen siendo estimaciones. Para comparar tus ingresos en lugar de tu patrimonio, consulta la calculadora de percentil de ingresos."],
  ], f: [
    ["¿Soy rico?", "Depende de tu patrimonio neto y de tu país. Introdúcelo en la calculadora: si estás en el 10% superior de los adultos, tu situación es holgada en comparación, y en el 1% superior eres muy rico."],
    ["¿Qué se considera rico en mi país?", "No existe una línea oficial. Mostramos la proporción de adultos que tienen menos que tú y la parte de toda la riqueza que posee el 10% y el 1% superiores, para que puedas juzgarlo."],
    ["¿Qué tan rico soy frente al mundo?", "Elige la vista mundial en la calculadora. La riqueza global está mucho más concentrada que la de la mayoría de los países, de modo que una posición corriente en tu país puede ser alta a escala mundial."],
    ["¿Es mejor medida el ingreso o el patrimonio?", "Responden preguntas distintas. El ingreso es lo que recibes en un año y el patrimonio es lo que acumulas. El patrimonio se reparte de forma mucho más desigual que el ingreso."],
    ["¿Por qué no me siento rico?", "Solemos compararnos con quienes nos rodean, y la mayor parte del patrimonio está en viviendas y pensiones, no en efectivo. La sensación y la posición son cosas distintas."],
    ["¿Qué precisión tiene?", "Es una estimación a partir de datos de la World Inequality Database para el año indicado, no asesoramiento financiero. Tu resultado se calcula en tu navegador y no se envía a ninguna parte."],
  ] },
  { s: [
    ["Cómo calcular tu patrimonio neto", "Suma lo que posees: el valor de tu vivienda, ahorros e inversiones, los planes de pensiones a los que podrás acceder y el valor de un negocio. Después resta lo que debes: hipotecas, préstamos, tarjetas de crédito y deuda estudiantil. El resultado es tu patrimonio neto, que puede ser negativo si las deudas superan a los activos. Usa el valor estimado actual de cada partida y cuenta solo lo que es tuyo. WID mide el patrimonio por adulto, así que, si una pareja posee todo en común, divide el total entre dos antes de introducirlo."],
    ["Cómo leer la escalera de percentiles", "Subir en la escalera no es uniforme. En la mayoría de los países la distancia entre el percentil 10 y el 50 se mide en decenas de miles, mientras que la que separa el percentil 90 del 99 es mucho mayor. Los percentiles describen la posición, no la distancia, así que conviene mirar también las proporciones: la mitad inferior de los adultos, en conjunto, posee solo unos pocos puntos porcentuales de la riqueza en casi todos los lugares."],
  ], f: [
    ["¿Qué es el patrimonio neto?", "Todo lo que posees menos todo lo que debes. Puede ser negativo."],
    ["¿Qué patrimonio neto es bueno para mi edad?", "El patrimonio neto suele crecer con la edad y alcanza su máximo en torno a la jubilación. Compárate primero con el adulto típico y consulta después nuestra guía sobre cómo se mide la riqueza para los efectos de la edad."],
    ["¿Cuenta mi vivienda?", "Sí. Para la mayoría de los hogares la vivienda es el mayor activo, descontada la hipoteca."],
    ["¿Cuentan las pensiones?", "Los fondos de pensiones privados cuentan. Los derechos a la pensión pública no entran en la medida de riqueza de WID."],
    ["¿Puede ser negativo el patrimonio neto?", "Sí. Si las deudas superan a los activos, el patrimonio neto es inferior a cero. En algunos países, como Sudáfrica, incluso la mitad inferior en conjunto tiene una participación negativa en la riqueza."],
    ["¿Se mide por adulto o por hogar?", "WID mide el patrimonio por adulto y reparte a partes iguales la riqueza del hogar entre sus miembros adultos."],
  ] },
  { s: [
    ["Cómo funcionan los percentiles de ingresos", "Ordena a todos los adultos por ingresos, del menor al mayor. Tu percentil es el punto de esa fila. Si estás en el percentil 70, el 70% de los adultos gana menos que tú y el 30% gana más. WID publica el ingreso nacional antes de impuestos por percentil, que incluye salarios, trabajo autónomo y rentas del capital, antes de impuestos y transferencias. El ingreso antes de impuestos y el disponible dan respuestas distintas, porque los impuestos y las prestaciones reducen la brecha. Indicamos cuál usa cada cifra y mostramos el año de los datos junto a cada número."],
    ["Por qué los resultados difieren de otras calculadoras", "Otras calculadoras pueden usar ingresos del hogar, ingresos después de impuestos, otro año o una encuesta que no capta a los más ricos. La nuestra usa el ingreso por adulto de WID, actualizado al último año, y enlaza la fuente. Si dos herramientas discrepan, compara primero las definiciones: individual u hogar, bruto o neto, y qué año."],
  ], f: [
    ["¿Antes o después de impuestos?", "Los percentiles usan el ingreso nacional antes de impuestos de WID. El ingreso disponible aparece en las páginas de país donde existe una fuente."],
    ["¿Individual o del hogar?", "El ingreso de WID es por adulto. Introduce tus propios ingresos, no el total del hogar."],
    ["¿Qué ingreso marca el 10% superior en mi país?", "Depende del país y del año. Selecciona tu país en la calculadora o abre su página para ver el umbral."],
    ["¿Por qué mi percentil difiere del de otras calculadoras?", "Por las distintas definiciones y años de los datos. Consulta la sección anterior para saber qué comparar."],
    ["¿Se ajusta al coste de la vida?", "Los resultados por país usan la moneda local. Las comparaciones entre países usan la paridad de poder adquisitivo del Banco Mundial; nuestra guía de PPA explica cómo."],
  ] },
  { s: [
    ["Dos maneras de definir el centro", "Los investigadores usan dos definiciones principales. Una toma el 40% central de la distribución, entre los percentiles 50 y 90. La otra, empleada por la OCDE, cuenta los hogares con entre el 75% y el 200% de la renta mediana. Ninguna es un juicio sobre el estilo de vida o el estatus, solo una posición. Muchas personas del 10% superior se describen como clase media porque se comparan con quienes tienen cerca. La calculadora muestra en qué banda te encuentras realmente."],
    ["¿Se está reduciendo la clase media?", "En muchos países el centro de la distribución concentra una parte cada vez menor de la renta y la riqueza nacionales desde la década de 1980, mientras que la cima ha ganado terreno. Es una afirmación sobre proporciones, no sobre si las personas del centro viven peor en términos absolutos. Ambas cosas pueden ser ciertas a la vez."],
  ], f: [
    ["¿Qué es la clase media?", "No hay una definición única. Usamos el 40% central de los adultos por ingresos y mencionamos el rango de la OCDE, del 75% al 200% de la renta mediana."],
    ["¿Qué ingreso es de clase media en mi país?", "Depende del país. Elígelo en la calculadora para ver la banda entre los percentiles 50 y 90."],
    ["¿Por qué tanta gente cree ser de clase media?", "Las personas se comparan con sus semejantes y pocas ven la distribución completa."],
    ["¿Se está reduciendo la clase media?", "Su parte de la renta y la riqueza ha disminuido en muchos países desde la década de 1980. Consulta la tendencia en las páginas de país."],
    ["¿Importa el tamaño del hogar?", "Sí. WID mide por adulto. Un hogar con varios perceptores o dependientes requiere otra comparación."],
  ] },
  { s: [
    ["¿El 1% superior en ingresos o en riqueza?", "Estar en el 1% superior de ingresos y en el 1% superior de riqueza son cosas distintas. Quien gana mucho puede aún poseer poco, y una persona jubilada puede tener un gran patrimonio con ingresos modestos. Usa la calculadora para ambos y compáralos. Los umbrales dependen además del país, del año y de la definición, por eso mostramos proporciones de una única fuente (WID) y evitamos cifras únicas en dólares para todo el mundo, que ocultarían esas diferencias."],
    ["¿Ha crecido su parte?", "En muchos países la participación del 1% superior en la riqueza aumentó desde la década de 1980. Los investigadores la relacionan con la política fiscal, laboral y de precios de los activos. Las páginas de país muestran la tendencia desde 1980 con la fuente y el año de cada cifra. Los datos de encuesta no captan la cima, por lo que las participaciones reales pueden ser mayores. Importa también cómo uses esta página: las proporciones responden a «cuánto se concentra arriba», mientras que la calculadora responde a «dónde estoy yo». Introduce tu cifra para tu país y compárala con la tabla: la distancia entre tu posición y el 1% superior suele ser mayor de lo que se espera, y es esa brecha, más que el rango, lo que estudia la investigación."],
  ], f: [
    ["¿Cuánto hace falta para estar en el 1% superior de mi país?", "Depende del país. La calculadora estima tu posición; las páginas de país muestran las proporciones que se poseen."],
    ["¿Qué es el 1% superior mundial?", "Elige la vista mundial en la calculadora. El 1% superior global queda muy por encima del 1% superior nacional en la mayoría de los países de menor renta."],
    ["¿1% superior en ingresos o en riqueza?", "Son distintos. Esta página muestra ambas participaciones para cada país."],
    ["¿Cuánto posee el 1% superior?", "Entre el {min} y el {max} de la riqueza privada en los países de nuestros datos (WID, 2024)."],
    ["¿Ha crecido la parte del 1% superior?", "En muchos países, sí, desde la década de 1980. Consulta la serie en la página de cada país."],
  ] },
  { s: [
    ["Un balance de patrimonio en cinco minutos", "Enumera tus activos: el valor de mercado de tu vivienda, el efectivo y los ahorros, las inversiones, el valor de cualquier pensión de la que puedas disponer y el de un negocio o vehículo que podrías vender. Después enumera tus deudas: hipoteca, préstamos estudiantiles, financiación del coche, tarjetas de crédito. Activos menos deudas es tu patrimonio neto. Sé realista con los valores: usa lo que obtendrías hoy por vender cada bien, no lo que pagaste ni lo que esperas. Deja fuera lo que no podrías vender razonablemente, como un derecho a pensión pública, y no cuentes lo que pertenece solo a tu pareja."],
    ["Por qué la cifra se mueve", "El patrimonio neto oscila con los precios de la vivienda, los mercados bursátiles y los tipos de cambio, de modo que una sola lectura es una instantánea. Los adultos jóvenes suelen estar cerca de cero porque las deudas igualan a los activos, y luego suben a medida que se amortizan las hipotecas y crecen las pensiones. Un resultado negativo es habitual al comienzo de la vida adulta y dice poco sobre el futuro. Los umbrales de aquí son estimaciones a partir de la forma de la distribución publicada, expresadas en dólares a tipos de mercado. Úsalos para ver en qué rango estás, no para leer un puesto exacto."],
  ], f: [
    ["¿Cómo calculo mi patrimonio neto?", "Suma todo lo que posees a su valor de venta actual y resta todo lo que debes. El resultado es tu patrimonio neto."],
    ["¿Debo incluir mi vivienda?", "Sí, a su valor de mercado menos la hipoteca pendiente. Para la mayoría de los hogares es la partida más grande."],
    ["¿Y si mi patrimonio neto es negativo?", "Es normal tras una hipoteca o préstamos estudiantiles recientes. Introduce cero o el valor negativo y la calculadora te situará cerca de la parte baja, donde empiezan muchos adultos jóvenes."],
    ["¿Se envían mis cifras a algún sitio?", "No. El cálculo se hace en tu navegador y nada de lo que escribes se guarda ni se transmite."],
    ["¿Es esto asesoramiento financiero?", "No. Te compara con estadísticas publicadas y no evalúa tus finanzas ni recomienda nada."],
  ] },
  { s: [
    ["Ser rico es un rango, y el listón depende del país", "Una suma fija no puede definir lo rico, porque la misma cantidad da vidas muy distintas y ocupa posiciones muy distintas según el país. Un enfoque habitual es elegir un rango, como el 10% superior, y preguntar qué hace falta para alcanzarlo. Esa pregunta tiene respuesta en cada país. La tabla muestra los puntos de entrada estimados. Lo importante son las distancias entre escalones: del 10% superior al 1% superior hay mucha más distancia que de la mediana al 10% superior."],
    ["Ser rico frente a sentirse rico", "La mayor parte del patrimonio está en viviendas y pensiones, que no se pueden gastar, así que un hogar del 10% superior sobre el papel puede sentirse corriente. Además, las personas se comparan con quienes las rodean. Ser rico por rango describe una posición en una distribución, no un nivel de vida ni un juicio. Si tu pregunta se refiere a los ingresos, la calculadora de percentil de ingresos la responde, y ambas suelen discrepar: quien gana mucho al inicio de su carrera puede tener poco patrimonio, y un propietario jubilado puede tener mucho patrimonio con ingresos modestos."],
  ], f: [
    ["¿Cuánto dinero hace falta para ser rico?", "Depende del país y del rango que consideres rico. La tabla da los puntos de entrada del 10%, el 1% y el 0,1% superiores."],
    ["¿Es un millón de dólares ser rico?", "En muchos países un patrimonio neto de un millón de dólares está dentro del 10% superior o más arriba, pero en los países de mayor riqueza queda más cerca de los últimos deciles. Consulta la tabla de tu país."],
    ["¿Son cifras exactas?", "No. Son estimaciones construidas a partir de la distribución publicada por WID, con la cola superior ajustada mediante una curva de Pareto estándar."],
    ["¿Por qué se usan dólares estadounidenses?", "Para poder comparar países en una sola tabla. La calculadora acepta moneda local y la convierte."],
    ["¿Cuenta la propiedad inmobiliaria?", "Sí. La riqueza es neta: inmuebles, ahorros, pensiones y acciones menos deudas."],
  ] },
  { s: [
    ["Qué significa el 10% superior en ingresos", "El 10% superior es el grupo por encima del percentil 90: nueve de cada diez adultos ganan menos. Es el límite habitual entre una situación cómoda y una holgada en la investigación sobre distribución, y queda muy por debajo del 1% superior. El umbral es el ingreso más bajo dentro del grupo, no el promedio. El ingreso medio del 10% superior es mayor porque los que más ganan lo elevan."],
    ["Antes de impuestos, individual y del hogar", "Estas cifras son por adulto y antes de impuestos y transferencias, por lo que no coincidirán con una cifra de hogar después de impuestos. Una pareja con dos perceptores en el 10% superior puede situarse muy por encima del umbral de hogar de una encuesta. Si ganas menos que el umbral, tu hogar aún puede superarlo al sumar los ingresos. Para compararte de forma justa, usa tus ingresos antes de impuestos, del mismo año que los datos, y elige el país en el que resides."],
  ], f: [
    ["¿Qué ingreso marca el 10% superior?", "Depende del país. Usa la calculadora o la tabla para ver el umbral antes de impuestos en dólares."],
    ["¿Es antes o después de impuestos?", "Antes de impuestos. WID publica el ingreso nacional antes de impuestos por adulto."],
    ["¿Es ingreso individual o del hogar?", "Por adulto. Usa tus propios ingresos, no el total del hogar."],
    ["¿En qué se diferencia del 1% superior?", "El 1% superior es un listón mucho más alto. Consulta la página del 1% superior para ver las proporciones de riqueza e ingresos a ese nivel."],
    ["¿Qué actualidad tienen los datos?", "El año de los ingresos aparece junto a cada cifra. Los valores están en dólares a tipos de cambio de mercado de ese año."],
  ] },
  { s: [
    ["Por qué importa la diferencia", "Una media muy superior a la mediana indica que la riqueza está concentrada: cuanto mayor es el cociente, más sobrestima la media lo que tiene una persona típica. Si un titular dice que el hogar medio posee una gran suma, comprueba si es la media o la mediana antes de sacar conclusiones sobre tu propia posición. Compara los cocientes entre filas. Los países con un cociente moderado reparten la riqueza de forma más pareja, y un cociente grande indica que la cima posee la mayor parte del total."],
    ["Cómo usar la mediana", "Introduce tu patrimonio neto en la calculadora para tu país. Si estás por encima de la mediana, posees más que la mitad de los adultos. Recuerda que las edades difieren: el adulto mediano de veinte años posee mucho menos que el de cincuenta, así que, cuando puedas, compárate con tu propio grupo de edad."],
  ], f: [
    ["¿Qué es el patrimonio neto mediano?", "La cantidad por debajo de la cual está la mitad de los adultos y por encima de la cual está la otra mitad."],
    ["¿Por qué la media es mucho mayor?", "Porque un grupo pequeño posee fortunas muy grandes, que elevan el total dividido entre el número de adultos."],
    ["¿El patrimonio neto es por adulto o por hogar?", "Por adulto. WID reparte la riqueza del hogar a partes iguales entre sus miembros adultos."],
    ["¿Las cantidades están en moneda local?", "La tabla muestra cada país en su propia moneda, así que compara el cociente, no los importes."],
    ["¿Cuál es la mejor medida?", "La mediana para la persona típica y la media para el tamaño del total nacional."],
  ] },
  { s: [
    ["Cómo leer el coeficiente de Gini", "El Gini resume toda la distribución en un número, lo que facilita ordenar los países pero oculta dónde está la brecha. Dos países pueden compartir el mismo Gini y diferir en cuánto poseen el 1% superior y el centro. Las proporciones de la tabla muestran la forma que el número único esconde. Un Gini de riqueza muy alto no significa que un país sea pobre. Significa que la riqueza está concentrada, sea cual sea su nivel."],
    ["Salvedades", "Las encuestas omiten a los hogares más ricos, por eso WID las combina con registros fiscales y cuentas nacionales. Las estimaciones de países con pocos datos fiscales se apoyan en más supuestos. Compara países con el mismo año de datos y trata las diferencias pequeñas entre vecinos como ruido. Además, la riqueza se mide por adulto, no por hogar, y es neta de deudas. Un país con un gran mercado hipotecario puede mostrar una participación de la mitad inferior menor de lo que sugiere su ingreso, lo cual dice más sobre cómo se financia la vivienda que sobre cómo vive la gente. Usa la tabla para ver la forma de cada distribución y abre después la página de un país para ver su tendencia desde 1980 y las fuentes de cada cifra."],
  ], f: [
    ["¿Qué país tiene la mayor desigualdad de riqueza?", "El orden por Gini y por participación del 1% superior puede diferir. La tabla enumera los diez más altos según el Gini en nuestros datos."],
    ["¿Qué es el coeficiente de Gini de riqueza?", "Un número de 0 a 1 que resume lo desigual que es el reparto de la riqueza. Cuanto más alto, más concentrada."],
    ["¿Es la riqueza más desigual que el ingreso?", "Sí, en todos los países de nuestros datos. Los Gini de riqueza son mucho más altos que los de ingreso."],
    ["¿De dónde proceden estas cifras?", "De la World Inequality Database, con el año de los datos junto a cada cifra."],
    ["¿Puedo ver mi propio país?", "Elígelo en la calculadora o abre su página para ver la distribución completa y la tendencia."],
  ] },
  { s: [
    ["Un mundo de adultos, ordenados", "Aquí se ordena a todos los adultos del planeta, del menos al más acomodado, sin importar el país. Eso mezcla niveles de precios y monedas muy distintos, de modo que el resultado habla de patrimonios a tipos de cambio de mercado, no de niveles de vida. Como la riqueza de los países ricos es grande frente al resto del mundo, un adulto situado en el centro de la distribución de un país rico suele estar en el 10% superior mundial."],
    ["Por qué la vista mundial sorprende", "Una comparación global muestra cuánta de la distancia entre las personas es distancia entre países. Un patrimonio modesto en un país de renta alta puede ocupar un lugar elevado a escala mundial, mientras que el mismo poder adquisitivo real en un país de renta baja parece mucho mayor a nivel local. No es un argumento para que nadie se sienta rico o culpable. Es una razón para mirar ambas vistas: cómo te comparas con tus vecinos y cómo te comparas con todos."],
  ], f: [
    ["¿Qué tan rico soy comparado con el mundo?", "Introduce tu patrimonio neto en la calculadora de arriba, que está en la distribución mundial, y lee tu percentil."],
    ["¿Qué patrimonio neto me sitúa en el 10% superior mundial?", "Aproximadamente {p90} de patrimonio neto, según la distribución global de WID."],
    ["¿Por qué la riqueza mundial está tan concentrada?", "La riqueza está concentrada dentro de los países y los países más ricos poseen la mayor parte del total."],
    ["¿Se convierten las monedas?", "Sí, a tipos de cambio de mercado. No se ajustan por los precios locales."],
    ["¿En qué se diferencia de la vista por país?", "La vista por país te ordena entre tus compatriotas. La vista mundial te ordena entre todos los adultos."],
  ] },
  { s: [
    ["Qué es la mitad inferior", "El 50% inferior son todos los adultos por debajo de la mediana. Por definición contiene a la mitad de los adultos, así que estar en él es habitual y no dice nada del esfuerzo ni del carácter. Lo que cambia entre países es cuánto recibe esa mitad del total. En ingresos, la mitad inferior suele recibir bastante menos de una cuarta parte del total, y en riqueza solo posee unos pocos puntos porcentuales."],
    ["Por qué la participación en la riqueza puede ser negativa", "La riqueza son activos menos deudas. En unos pocos países las deudas totales de la mitad inferior superan sus activos, de modo que su participación conjunta en la riqueza es inferior a cero. Procede sobre todo de hipotecas y préstamos estudiantiles de personas con pocos activos, y puede convivir con ingresos altos más adelante. Un rango bajo hoy es una instantánea. La edad importa mucho, y muchas personas ascienden en la distribución a lo largo de su carrera."],
  ], f: [
    ["¿Estoy en el 50% inferior?", "Si tus ingresos están por debajo de la mediana de tu país, sí. Usa la calculadora para ver tu propio percentil."],
    ["¿Es pobre la mitad inferior?", "No necesariamente. Es un rango, no un umbral de pobreza. Los umbrales de pobreza usan cantidades fijas."],
    ["¿Cuánto posee el 50% inferior?", "En Estados Unidos, alrededor del {us} de la riqueza privada. La tabla muestra nueve grandes países."],
    ["¿Puede ser negativa la riqueza de la mitad inferior?", "Sí, cuando sus deudas superan a sus activos, como en Suecia o Sudáfrica."],
    ["¿Importa la edad?", "Muchísimo. Los adultos jóvenes suelen estar en la mitad inferior en riqueza y suben con la edad."],
  ] },
];
