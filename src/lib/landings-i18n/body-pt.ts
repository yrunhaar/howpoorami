import type { LandingBody } from "./types";

/** Long-form body per landing, in LANDING_ORDER. Placeholders: {min} {max} {p90} {us}. */
export const BODY_PT: readonly LandingBody[] = [
  { s: [
    ["O que «rico» significa nos dados", "Os investigadores não definem «rico» por um único valor. Alinham todos os adultos, do menos ao mais abastado, e perguntam onde você se situa. Os 10% de cima são uma referência comum de desafogo, e o 1% de cima marca os muito ricos. Ambos os limiares variam muito entre países, porque diferem os níveis de riqueza, os preços e os mercados de habitação. Riqueza aqui significa património líquido: o que possui (casa, poupança, pensões, ações) menos o que deve. Quem tem uma casa valiosa e um grande empréstimo pode ter pouco património líquido, enquanto quem tem poupanças modestas e nenhuma dívida pode ficar mais bem posicionado do que se espera. Por isso a sensação de conforto e a posição na distribuição muitas vezes não coincidem."],
    ["Por que talvez você não se sinta rico", "A maioria das pessoas compara-se com vizinhos, colegas e amigos, não com o país inteiro. Muitas pessoas dos 10% de cima descrevem-se como classe média, porque as pessoas com quem convivem são parecidas. A distribuição mostra um quadro mais amplo, e o topo está mais longe do que quase todos imaginam. Um limite: os inquéritos às famílias tendem a falhar as famílias mais ricas, por isso a WID combina inquéritos com registos fiscais e contas nacionais. As suas estimativas estão entre as mais cuidadosas disponíveis, mas continuam a ser estimativas. Para se comparar pelo rendimento em vez do património, veja a calculadora de percentil de rendimento."],
  ], f: [
    ["Sou rico?", "Depende do seu património líquido e do seu país. Introduza-o na calculadora: se estiver nos 10% de cima dos adultos, está em boa situação em comparação, e no 1% de cima é muito abastado."],
    ["O que conta como rico no meu país?", "Não há uma linha oficial. Mostramos a proporção de adultos que têm menos do que você e a parte de toda a riqueza detida pelos 10% e pelo 1% de cima, para que possa julgar."],
    ["Quão rico sou em comparação com o mundo?", "Escolha a vista mundial na calculadora. A riqueza global é muito mais concentrada do que dentro da maioria dos países, pelo que uma posição comum no seu país pode ser elevada à escala mundial."],
    ["O rendimento ou o património é a melhor medida?", "Respondem a perguntas diferentes. O rendimento é o que recebe num ano, o património é o que detém. O património reparte-se de forma muito mais desigual do que o rendimento."],
    ["Por que não me sinto rico?", "As pessoas costumam comparar-se com quem as rodeia, e a maior parte do património está em casas e pensões, não em dinheiro. Sensação e posição são coisas diferentes."],
    ["Qual a precisão?", "É uma estimativa a partir de dados da World Inequality Database para o ano indicado, não aconselhamento financeiro. O seu resultado é calculado no seu navegador e nunca é enviado para lado nenhum."],
  ] },
  { s: [
    ["Como somar o seu património líquido", "Some o que possui: o valor da casa, poupanças e investimentos, planos de pensões a que poderá aceder e o valor de um negócio. Depois subtraia o que deve: hipotecas, empréstimos, cartões de crédito e dívida de estudos. O resultado é o seu património líquido, que pode ser negativo se as dívidas excederem os ativos. Use o valor estimado atual de cada item e conte apenas o que é seu. A WID mede o património por adulto; se um casal possui tudo em conjunto, divida o total por dois antes de o introduzir."],
    ["Como ler a escada de percentis", "A subida na escada não é uniforme. Na maioria dos países, a distância entre o percentil 10 e o 50 mede-se em dezenas de milhares, enquanto a que separa o 90 do 99 é muito maior. Os percentis descrevem a posição, não a distância; veja por isso também as proporções: a metade inferior dos adultos detém em conjunto apenas alguns pontos percentuais da riqueza na maioria dos países."],
  ], f: [
    ["O que é património líquido?", "Tudo o que possui menos tudo o que deve. Pode ser negativo."],
    ["Que património líquido é bom para a minha idade?", "O património líquido costuma subir com a idade e atinge o máximo perto da reforma. Compare-se primeiro com o adulto típico e consulte depois o nosso guia sobre como se mede a riqueza para os efeitos da idade."],
    ["A minha casa conta?", "Sim. Para a maioria das famílias a casa, líquida da hipoteca, é o maior ativo."],
    ["As pensões contam?", "Os fundos de pensões privados contam. Os direitos à pensão pública não entram na medida de riqueza da WID."],
    ["O património líquido pode ser negativo?", "Sim. Se as dívidas excederem os ativos, fica abaixo de zero. Em alguns países, como a África do Sul, até a metade inferior tem em conjunto uma parte negativa da riqueza."],
    ["É por adulto ou por agregado?", "A WID mede o património por adulto, repartindo por igual a riqueza do agregado entre os seus membros adultos."],
  ] },
  { s: [
    ["Como funcionam os percentis de rendimento", "Alinhe todos os adultos por rendimento, do menor ao maior. O seu percentil é o ponto nessa fila. No percentil 70, 70% dos adultos ganham menos do que você e 30% ganham mais. A WID publica o rendimento nacional antes de impostos por percentil, que inclui salários, trabalho por conta própria e rendimentos do capital, antes de impostos e transferências. O rendimento antes de impostos e o disponível dão respostas diferentes, porque impostos e prestações reduzem a distância. Indicamos qual é usado em cada valor e mostramos o ano dos dados junto a cada número."],
    ["Por que os resultados diferem de outras calculadoras", "Outras calculadoras podem usar o rendimento do agregado, o rendimento após impostos, outro ano ou um inquérito que falha o topo. A nossa usa o rendimento por adulto da WID, atualizado para o último ano, e liga à fonte. Se duas ferramentas discordam, compare primeiro as definições: individual ou agregado, bruto ou líquido, e que ano."],
  ], f: [
    ["Antes ou depois de impostos?", "Os percentis usam o rendimento nacional antes de impostos da WID. O rendimento disponível aparece nas páginas dos países onde existe fonte."],
    ["Individual ou do agregado?", "O rendimento da WID é por adulto. Introduza o seu próprio rendimento, não o total do agregado."],
    ["Que rendimento marca os 10% de cima no meu país?", "Depende do país e do ano. Selecione o seu país na calculadora ou abra a sua página para ver o limiar."],
    ["Por que o meu percentil difere do de outras calculadoras?", "Por definições e anos de dados diferentes. Veja a secção acima para saber o que comparar."],
    ["Ajusta-se ao custo de vida?", "Os resultados por país usam a moeda local. As comparações entre países usam a paridade de poder de compra do Banco Mundial; o nosso guia de PPC explica como."],
  ] },
  { s: [
    ["Duas formas de definir o meio", "Os investigadores usam duas definições principais. Uma toma os 40% do meio da distribuição, entre os percentis 50 e 90. A outra, usada pela OCDE, conta os agregados com 75% a 200% do rendimento mediano. Nenhuma é um juízo sobre estilo de vida ou estatuto, apenas uma posição. Muitas pessoas dos 10% de cima descrevem-se como classe média porque se comparam com quem está perto. A calculadora mostra em que faixa se encontra realmente."],
    ["A classe média está a encolher?", "Em muitos países, o meio detém desde os anos 1980 uma parte cada vez menor do rendimento e da riqueza nacionais, enquanto o topo ganhou terreno. É uma afirmação sobre proporções, não sobre se as pessoas do meio estão pior em termos absolutos. Ambas podem ser verdade ao mesmo tempo."],
  ], f: [
    ["O que é classe média?", "Não há uma definição única. Usamos os 40% do meio dos adultos por rendimento e mencionamos o intervalo da OCDE, de 75% a 200% do rendimento mediano."],
    ["Que rendimento é de classe média no meu país?", "Depende do país. Escolha-o na calculadora para ver a faixa entre os percentis 50 e 90."],
    ["Por que tanta gente se julga de classe média?", "As pessoas comparam-se com os seus pares e poucas veem a distribuição completa."],
    ["A classe média está a encolher?", "A sua parte do rendimento e da riqueza diminuiu em muitos países desde os anos 1980. Veja a tendência nas páginas dos países."],
    ["O tamanho do agregado importa?", "Sim. A WID mede por adulto. Um agregado com vários rendimentos ou dependentes pede outra comparação."],
  ] },
  { s: [
    ["1% de cima em rendimento ou em riqueza?", "Estar no 1% de cima em rendimento e estar no 1% de cima em riqueza são coisas diferentes. Quem ganha muito pode ainda possuir pouco, e uma pessoa reformada pode deter grande riqueza com rendimento modesto. Use a calculadora para ambos e compare. Os limiares dependem também do país, do ano e da definição, por isso mostramos proporções de uma única fonte (WID) e evitamos valores únicos em dólares para o mundo inteiro, que escondiam essas diferenças."],
    ["A sua parte aumentou?", "Em muitos países, a parte do 1% de cima na riqueza subiu desde os anos 1980. Os investigadores relacionam-no com a política fiscal, laboral e de preços dos ativos. As páginas dos países mostram a tendência desde 1980 com a fonte e o ano de cada valor. Os dados de inquérito falham o topo, pelo que as partes reais podem ser maiores. Também importa como usa esta página: as proporções respondem a «quanto está detido no topo», a calculadora a «onde estou eu». Introduza o seu valor para o seu país e compare-o com a tabela: a distância entre a sua posição e o 1% de cima é muitas vezes maior do que se espera, e é essa distância, mais do que o lugar, que a investigação estuda."],
  ], f: [
    ["De quanto preciso para estar no 1% de cima no meu país?", "Depende do país. A calculadora estima a sua posição; as páginas dos países mostram as proporções detidas."],
    ["O que é o 1% de cima mundial?", "Escolha a vista mundial na calculadora. O 1% de cima global fica muito acima do 1% nacional na maioria dos países mais pobres."],
    ["1% de cima em rendimento ou em riqueza?", "São diferentes. Esta página mostra ambas as partes para cada país."],
    ["Quanto possui o 1% de cima?", "Entre {min} e {max} da riqueza privada nos países dos nossos dados (WID, 2024)."],
    ["A parte do 1% de cima aumentou?", "Em muitos países, sim, desde os anos 1980. Veja a série na página de cada país."],
  ] },
  { s: [
    ["Um balanço de património em cinco minutos", "Liste os seus ativos: valor de mercado da casa, dinheiro e poupanças, investimentos, valor de qualquer pensão de que possa dispor e o de um negócio ou veículo que pudesse vender. Depois liste as dívidas: hipoteca, empréstimos de estudos, financiamento automóvel, cartões de crédito. Ativos menos dívidas é o seu património líquido. Seja realista com os valores: use o que cada bem renderia hoje numa venda, não o que pagou nem o que espera. Deixe de fora o que não poderia vender de forma realista, como um direito a pensão pública, e não conte o que pertence só ao seu parceiro."],
    ["Por que o número se mexe", "O património líquido oscila com os preços da habitação, os mercados bolsistas e as taxas de câmbio, pelo que uma leitura é um retrato do momento. Os jovens adultos estão muitas vezes perto de zero porque as dívidas igualam os ativos, e depois sobem à medida que as hipotecas diminuem e as pensões crescem. Um resultado negativo é comum no início da vida e diz pouco sobre o futuro. Os limiares aqui são estimativas a partir da forma da distribuição publicada, em dólares a taxas de mercado. Use-os para ver em que intervalo está, não para ler uma posição exata."],
  ], f: [
    ["Como calculo o meu património líquido?", "Some tudo o que possui ao valor de venda atual e subtraia tudo o que deve. O resultado é o seu património líquido."],
    ["Devo incluir a minha casa?", "Sim, ao valor de mercado menos a hipoteca em dívida. Para a maioria das famílias é o maior item."],
    ["E se o meu património líquido for negativo?", "É normal após uma hipoteca ou empréstimos de estudos recentes. Introduza zero ou o valor negativo e a calculadora colocá-lo-á perto da base, onde começam muitos jovens adultos."],
    ["Os meus números são enviados para algum lado?", "Não. O cálculo corre no seu navegador e nada do que escreve é guardado ou transmitido."],
    ["Isto é aconselhamento financeiro?", "Não. Compara-o com estatísticas publicadas e não avalia as suas finanças nem recomenda nada."],
  ] },
  { s: [
    ["Ser rico é uma posição, e a fasquia depende do país", "Uma quantia fixa não define o que é ser rico, porque o mesmo valor dá vidas muito diferentes e ocupa posições muito diferentes consoante o país. Uma abordagem comum é escolher uma posição, como os 10% de cima, e perguntar o que é preciso para lá chegar. Essa pergunta tem resposta em cada país. A tabela mostra os pontos de entrada estimados. O que importa são as distâncias entre degraus: dos 10% de cima ao 1% de cima a distância é muito maior do que da mediana aos 10% de cima."],
    ["Ser rico versus sentir-se rico", "A maior parte do património está em casas e pensões, que não se podem gastar, pelo que um agregado dos 10% de cima no papel pode sentir-se comum. Além disso, as pessoas comparam-se com quem as rodeia. Ser rico por posição descreve um lugar numa distribuição, não um nível de vida nem um juízo. Se a sua pergunta é sobre rendimento, a calculadora de percentil de rendimento responde-lhe, e as duas divergem muitas vezes: quem ganha muito no início da carreira pode ter pouco património, e um proprietário reformado pode ter muito património com rendimento modesto."],
  ], f: [
    ["Quanto dinheiro é preciso para ser rico?", "Depende do país e da posição que considera rica. A tabela dá os pontos de entrada dos 10%, 1% e 0,1% de cima."],
    ["Um milhão de dólares é ser rico?", "Em muitos países, um património líquido de um milhão de dólares está nos 10% de cima ou acima, mas nos países mais ricos fica mais perto dos últimos decis. Consulte a tabela do seu país."],
    ["Estes valores são exatos?", "Não. São estimativas construídas a partir da distribuição publicada pela WID, com a cauda superior ajustada por uma curva de Pareto padrão."],
    ["Por que se usam dólares americanos?", "Para comparar países numa só tabela. A calculadora aceita moeda local e converte-a."],
    ["Os imóveis contam?", "Sim. A riqueza é líquida: imóveis, poupanças, pensões e ações menos dívidas."],
  ] },
  { s: [
    ["O que significam os 10% de cima em rendimento", "Os 10% de cima são o grupo acima do percentil 90: nove em cada dez adultos ganham menos. É a fronteira habitual entre a situação confortável e a de grande desafogo na investigação sobre distribuição, e fica muito abaixo do 1% de cima. O limiar é o rendimento mais baixo dentro do grupo, não a média. O rendimento médio dos 10% de cima é maior porque os que mais ganham o puxam para cima."],
    ["Antes de impostos, individual e do agregado", "Estes valores são por adulto e antes de impostos e transferências, pelo que não coincidem com um valor de agregado após impostos. Um casal com dois rendimentos nos 10% de cima pode ficar muito acima do limiar de agregado de um inquérito. Se ganha menos do que o limiar, o seu agregado pode ainda ultrapassá-lo ao somar os rendimentos. Para se comparar com justiça, use o seu rendimento antes de impostos, do mesmo ano dos dados, e escolha o país onde vive."],
  ], f: [
    ["Que rendimento são os 10% de cima?", "Depende do país. Use a calculadora ou a tabela para ver o limiar antes de impostos em dólares."],
    ["É antes ou depois de impostos?", "Antes de impostos. A WID publica o rendimento nacional antes de impostos por adulto."],
    ["É rendimento individual ou do agregado?", "Por adulto. Use o seu próprio rendimento, não o total do agregado."],
    ["Em que difere do 1% de cima?", "O 1% de cima é uma fasquia muito mais alta. Veja a página do 1% de cima para as partes de riqueza e rendimento a esse nível."],
    ["Quão atuais são os dados?", "O ano do rendimento aparece junto a cada valor. Os montantes estão em dólares a taxas de câmbio de mercado desse ano."],
  ] },
  { s: [
    ["Por que a diferença importa", "Uma média muito acima da mediana indica riqueza concentrada: quanto maior o rácio, mais a média sobrestima o que tem uma pessoa típica. Se um título diz que o agregado médio detém uma grande quantia, verifique se é a média ou a mediana antes de concluir algo sobre a sua posição. Compare os rácios entre linhas. Os países com rácio moderado repartem a riqueza de forma mais equilibrada, e um rácio grande indica que o topo detém a maior parte do total."],
    ["Usar a mediana por si", "Introduza o seu património líquido na calculadora para o seu país. Se estiver acima da mediana, possui mais do que metade dos adultos. Lembre-se de que as idades diferem: o adulto mediano na casa dos vinte detém muito menos do que o da casa dos cinquenta, por isso compare-se, quando puder, com o seu grupo etário."],
  ], f: [
    ["O que é o património líquido mediano?", "O valor abaixo do qual está metade dos adultos e acima do qual está a outra metade."],
    ["Por que a média é tão superior?", "Porque um pequeno grupo detém fortunas muito grandes, que elevam o total dividido pelo número de adultos."],
    ["O património líquido é por adulto ou por agregado?", "Por adulto. A WID reparte por igual a riqueza do agregado entre os seus membros adultos."],
    ["Os montantes estão em moeda local?", "A tabela mostra cada país na sua moeda, por isso compare o rácio, não os montantes."],
    ["Qual é a melhor medida?", "A mediana para a pessoa típica, a média para a dimensão do total nacional."],
  ] },
  { s: [
    ["Como ler o coeficiente de Gini", "O Gini resume toda a distribuição num número, o que facilita a ordenação mas esconde onde está a diferença. Dois países podem ter o mesmo Gini e diferir no quanto detêm o 1% de cima e o meio. As proporções da tabela mostram a forma que o número único oculta. Um Gini de riqueza muito alto não significa que um país seja pobre. Significa que a riqueza está concentrada, seja qual for o nível."],
    ["Ressalvas", "Os inquéritos falham as famílias mais ricas, por isso a WID combina-os com registos fiscais e contas nacionais. As estimativas para países com poucos dados fiscais assentam em mais pressupostos. Compare países com o mesmo ano de dados e trate pequenas diferenças entre vizinhos como ruído. A riqueza é ainda medida por adulto, não por agregado, e líquida de dívidas. Um país com um grande mercado hipotecário pode mostrar uma parte da metade inferior menor do que o seu rendimento sugere, o que diz mais sobre o financiamento da habitação do que sobre a vida das pessoas. Use a tabela para ver a forma de cada distribuição e abra depois a página de um país para a tendência desde 1980 e as fontes de cada valor."],
  ], f: [
    ["Que país tem a maior desigualdade de riqueza?", "A ordem por Gini e por parte do 1% de cima pode diferir. A tabela lista os dez mais altos por Gini nos nossos dados."],
    ["O que é o coeficiente de Gini da riqueza?", "Um número de 0 a 1 que resume quão desigual é a repartição da riqueza. Quanto mais alto, mais concentrada."],
    ["A riqueza é mais desigual do que o rendimento?", "Sim, em todos os países dos nossos dados. Os Gini de riqueza são muito mais altos do que os de rendimento."],
    ["De onde vêm estes números?", "Da World Inequality Database, com o ano dos dados junto a cada valor."],
    ["Posso ver o meu próprio país?", "Escolha-o na calculadora ou abra a sua página para a distribuição completa e a tendência."],
  ] },
  { s: [
    ["Um mundo de adultos, ordenados", "Aqui todos os adultos do planeta são alinhados do menos ao mais abastado, independentemente do país. Isso mistura níveis de preços e moedas muito diferentes, pelo que o resultado fala de haveres a taxas de câmbio de mercado, não de níveis de vida. Como a riqueza dos países ricos é grande face ao resto do mundo, um adulto no meio da distribuição de um país rico está muitas vezes nos 10% de cima mundiais."],
    ["Por que a vista mundial surpreende", "Uma comparação global mostra quanto da distância entre as pessoas é distância entre países. Um pecúlio modesto num país de rendimento elevado pode ficar bem posicionado a nível mundial, enquanto o mesmo poder de compra real num país de rendimento baixo parece muito maior localmente. Isto não é um argumento para ninguém se sentir rico ou culpado. É uma razão para olhar para ambas as vistas: como se compara com os vizinhos e como se compara com todos."],
  ], f: [
    ["Quão rico sou em comparação com o mundo?", "Introduza o seu património líquido na calculadora acima, que está na distribuição mundial, e leia o seu percentil."],
    ["Que património líquido me coloca nos 10% de cima mundiais?", "Aproximadamente {p90} de património líquido, estimado a partir da distribuição global da WID."],
    ["Por que a riqueza mundial é tão concentrada?", "A riqueza está concentrada dentro dos países, e os países mais ricos detêm a maior parte do total."],
    ["As moedas são convertidas?", "Sim, a taxas de câmbio de mercado. Não há ajuste aos preços locais."],
    ["Em que difere da vista por país?", "A vista por país ordena-o entre os seus compatriotas. A vista mundial ordena-o entre todos os adultos."],
  ] },
  { s: [
    ["O que é a metade inferior", "Os 50% de baixo são todos os adultos abaixo da mediana. Por definição contêm metade dos adultos, por isso estar neles é comum e nada diz sobre esforço ou carácter. O que muda entre países é quanto do total essa metade recebe. No rendimento, a metade inferior recebe tipicamente bem menos de um quarto do total, e na riqueza detém apenas alguns pontos percentuais."],
    ["Por que a parte da riqueza pode ser negativa", "Riqueza é ativos menos dívidas. Em alguns países, as dívidas totais da metade inferior excedem os seus ativos, pelo que a sua parte conjunta da riqueza fica abaixo de zero. Vem sobretudo de hipotecas e empréstimos de estudos de pessoas com poucos ativos, e pode coexistir com um rendimento elevado mais tarde. Uma posição baixa hoje é um retrato do momento. A idade conta muito, e muitas pessoas sobem na distribuição ao longo da carreira."],
  ], f: [
    ["Estou nos 50% de baixo?", "Se o seu rendimento está abaixo da mediana do seu país, sim. Use a calculadora para o seu percentil."],
    ["A metade inferior é pobre?", "Não necessariamente. É uma posição, não um limiar de pobreza. Os limiares de pobreza usam montantes fixos."],
    ["Quanto possuem os 50% de baixo?", "Nos Estados Unidos, cerca de {us} da riqueza privada. A tabela mostra nove grandes países."],
    ["A riqueza da metade inferior pode ser negativa?", "Sim, quando as suas dívidas excedem os ativos, como na Suécia ou na África do Sul."],
    ["A idade importa?", "Muitíssimo. Os jovens adultos estão muitas vezes na metade inferior em riqueza e sobem com a idade."],
  ] },
];
