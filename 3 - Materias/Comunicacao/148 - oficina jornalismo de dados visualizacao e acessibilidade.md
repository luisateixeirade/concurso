---
articleId: "art-8b4e2d7c1a9f6035"
articleAliases: ["3 - Materias/Comunicacao/148 - oficina jornalismo de dados visualizacao e acessibilidade.md"]
title: "Oficina de jornalismo de dados e visualização crítica — energia e infraestrutura"
type: "conceito"
status: "ativo"
created: 2026-11-26
updated: 2026-11-26
---

# Oficina de jornalismo de dados e visualização crítica — energia e infraestrutura

**Treino de aprendizagem — questões autorais em cinco alternativas, com raciocínio próximo ao estilo Cesgranrio.** Não são questões oficiais nem estimativa de desempenho na prova.

Esta oficina complementa, sem repetir, [[3 - Materias/Comunicacao/132 - arquitetura da informacao usabilidade e infografia jornalistica|#132 — arquitetura da informação, usabilidade e infografia]]. A nota #132 cobre arquitetura, UX e fundamentos de infografia; aqui o foco é o trabalho jornalístico com o dado antes, durante e depois da visualização: proveniência, metadados, limpeza, comparabilidade, incerteza, escolha da representação, acessibilidade e prestação de contas.

Os exemplos de terminais e valores identificados como hipotéticos são didáticos. Não descrevem operações, resultados ou indicadores reais da Transpetro.

## 1. Jornalismo de dados: método e responsabilidade

Jornalismo de dados não é sinônimo de transformar uma planilha em gráfico. É uma prática de reportagem em que dados são fontes a localizar, compreender, testar, contextualizar e confrontar. O dado não fala sozinho: foi produzido por uma instituição, com categorias, regras de coleta, lacunas, revisões e decisões de mensuração.

O fluxo editorial pode ser organizado em nove movimentos:

1. **Pergunta pública:** definir o que se quer descobrir, para quem a resposta importa e qual unidade de análise responde à pergunta.
2. **Hipótese provisória:** formular uma explicação testável, sem converter a hipótese em conclusão antecipada.
3. **Busca e avaliação das fontes:** localizar a base primária, documentação metodológica, responsáveis, versões e fontes independentes.
4. **Preservação:** guardar o arquivo original, URL, data de obtenção, versão, parâmetros de consulta e documentação disponível.
5. **Preparação:** inspecionar campos, tipos, códigos, ausências, duplicidades, unidades, datas, limites e mudanças de definição.
6. **Análise:** calcular somente o que a pergunta permite; testar alternativas, denominadores, recortes e explicações concorrentes.
7. **Visualização:** escolher a forma gráfica conforme a relação que precisa ser percebida e oferecer informação equivalente em texto/tabela.
8. **Reportagem e verificação:** entrevistar responsáveis, especialistas e pessoas afetadas; confrontar documentos e não confundir correlação com causa.
9. **Publicação e correção:** informar fonte, método, período, limitações, versão e data de atualização; corrigir a visualização e o texto quando a base ou a interpretação mudar.

A cadeia é iterativa. Uma inconsistência descoberta na análise pode exigir nova pergunta, pedido de metadados ou entrevista. A visualização é uma etapa da apuração, não um substituto para ela.

## 2. Proveniência, metadados e cobertura

**Proveniência** responde de onde veio o dado, quem o produziu, em que processo e sob qual responsabilidade. **Metadados** descrevem a base e tornam seus valores interpretáveis. **Cobertura** delimita o universo observado.

Antes de analisar, registre:

| Campo | Pergunta editorial |
|---|---|
| Produtor e responsável | Quem coleta, consolida, valida e publica? |
| Objeto e unidade | Cada linha representa poço, instalação, viagem, tonelada, evento, pessoa ou mês? |
| Universo e cobertura | Quais territórios, instalações, operadores, períodos e registros entram ou ficam fora? |
| Método | O dado é medido, declarado, estimado, imputado, amostrado ou modelado? |
| Unidade e escala | m³, barris, toneladas, horas, tCO₂e, percentual, índice ou taxa? |
| Tempo | Data do evento, período de referência, coleta e publicação são iguais? |
| Geografia | Município, estado, bacia, campo, instalação, porto ou área de influência? |
| Revisão | A série pode ser corrigida? Qual versão foi consultada? |
| Limitações | Há supressões, atraso, não resposta, mudança de cobertura ou quebra metodológica? |

Uma fonte oficial não é automaticamente adequada a qualquer pergunta. A ANP disponibiliza dados abertos de produção de petróleo e gás por estado e localização, com metadados e atualização mensal. Seus painéis de produção distinguem dados mensais consolidados, baseados em declarações das operadoras, de dados diários calculados a partir de volumes medidos enviados pelas operadoras. São produtos úteis, mas não devem ser fundidos como se tivessem o mesmo processo, frequência e estatuto de mensuração.

A ANTAQ disponibiliza indicadores do Estatístico Aquaviário e manual metodológico de cálculo. A EPE publica o Balanço Energético Nacional e séries históricas em tabelas, inclusive em formato tabular apropriado a processamento. O SIDRA/IBGE permite consultar estatísticas por recortes e períodos. Cada fonte exige leitura de sua própria documentação: a autoridade do produtor não elimina a necessidade de conferir o que exatamente foi medido.

## 3. Ingestão, preservação e rastreabilidade

A primeira cópia obtida deve ser preservada sem alterações. Trabalhe sobre uma cópia derivada e mantenha registro das operações. Uma trilha mínima contém URL, instituição, nome da base, data/hora de obtenção, parâmetros ou endpoint, nome e versão do arquivo, período de referência, data de atualização indicada pelo produtor, dicionário de dados, unidades, transformações, regras de exclusão, conversões, junções e arquivos finais.

**Snapshot** é uma cópia datada da base no estado em que foi consultada. **Versionamento** permite comparar snapshots e identificar revisões. **Linhagem (data lineage)** descreve o caminho entre a fonte original e o número publicado. O objetivo não é apenas reproduzir o gráfico: é explicar de onde veio cada número e qual operação o transformou.

Uma API pode devolver dados atualizados entre duas consultas. Por isso, registrar somente o endereço da API é insuficiente: guarde parâmetros, resposta obtida, horário e metadados disponíveis. Quando licença e condições de acesso permitirem, preserve a resposta original. Se não for possível redistribuir o arquivo, registre referência, método de obtenção e identificação necessária para auditoria.

## 4. Limpeza, ausências e junções

Limpeza não significa apagar tudo o que parece estranho. Significa identificar problemas, testar hipóteses e documentar decisões.

- **Duplicidade:** pode ser repetição técnica, atualização do mesmo registro ou dois eventos legítimos. Defina a chave e investigue antes de remover.
- **Campo ausente:** pode significar não coletado, não informado, não aplicável, suprimido por confidencialidade ou falha de extração.
- **Zero:** é valor observado ou registrado como zero, não sinônimo de dado ausente.
- **Outlier:** pode ser erro de unidade, digitação, duplicação, evento extraordinário ou mudança real. Verifique fonte, período, unidade e contexto.
- **Categoria:** códigos e rótulos podem mudar. Não presuma que categorias de anos diferentes são equivalentes.
- **Junção (join):** combina bases por chaves. Nomes textuais podem variar; prefira códigos estáveis e documente cardinalidade, registros sem correspondência e duplicações geradas.

Uma junção muitos-para-muitos pode multiplicar linhas e inflar somas. Antes de agregar, confira se a chave deveria ser única em cada base. Depois da junção, compare número de linhas, totais e registros sem correspondência com os originais.

**Regra de ouro:** nunca substituir silenciosamente ausência por zero, eliminar outlier sem justificativa ou descartar registros sem registrar a regra. Se uma decisão analítica altera o resultado, ela é parte da história e precisa ser explicada.

## 5. Comparabilidade: unidade, denominador e escala

Uma comparação só é válida quando as grandezas são compatíveis. Pergunte se numerador, denominador, unidade, período, limites territoriais, universo e método são equivalentes; verifique também se houve mudança de definição, coleta, instrumento ou cobertura.

**Valor absoluto** descreve o volume total. **Taxa ou intensidade** relaciona esse volume a um denominador. Os dois respondem a perguntas diferentes.

Exemplo inteiramente hipotético: um terminal movimenta 1,2 milhão de toneladas em 60 escalas; outro movimenta 800 mil toneladas em 20 escalas. O primeiro tem maior volume total; o segundo tem maior média de toneladas por escala. Isso não prova que o segundo seja mais eficiente: tipo de carga, porte dos navios, tempo de operação, infraestrutura, janela operacional e critérios de contagem podem diferir.

Outro exemplo hipotético: emissões totais sobem de 10 mil para 10,8 mil tCO₂e, enquanto a intensidade cai de 2,0 para 1,8 tCO₂e por mil toneladas transportadas. Não se deve anunciar simplesmente “redução de emissões”: o total aumentou, a intensidade caiu e a interpretação depende da atividade e do escopo medido. Apresente ambos, com unidade, denominador, período e método.

Não some diretamente m³, barris, toneladas e tep. Conversões dependem de propriedades e fatores documentados, como densidade ou poder calorífico. Um percentual sem denominador, base e escopo não é autoexplicativo.

## 6. Incerteza, revisão e causalidade

A qualidade de uma conclusão depende da qualidade da medição e do desenho analítico.

- **Erro de medição:** diferença entre valor observado e grandeza de interesse.
- **Erro de cobertura:** parte do universo não entra na base.
- **Não resposta:** unidades elegíveis não fornecem informação.
- **Imputação:** valor estimado para preencher ausência; precisa ser identificada.
- **Revisão:** valor anterior é corrigido ou substituído após nova informação ou crítica.
- **Incerteza amostral:** decorre da seleção de uma amostra; margem de erro não cobre automaticamente todos os erros não amostrais.

Uma série pode mudar porque o fenômeno mudou ou porque o método mudou. Procure quebras de série, alterações de unidade, revisões, novos operadores, novos limites territoriais e mudança na regra de coleta. Se a comparabilidade não puder ser restabelecida, apresente segmentos separados e explique a descontinuidade.

**Correlação não prova causalidade.** Duas séries que sobem juntas podem compartilhar tendência temporal, sazonalidade, escala ou causa externa. Uma alegação causal exige hipótese de mecanismo, temporalidade, comparação adequada e tratamento de fatores concorrentes. Em reportagem, descreva a associação observada e atribua a interpretação causal à fonte que a sustenta, sem transformar hipótese em fato.

## 7. Escolha do gráfico e integridade visual

Escolha o gráfico pela pergunta, não pela aparência:

| Pergunta | Representação geralmente adequada | Cuidado principal |
|---|---|---|
| Como varia ao longo do tempo? | Linha | Frequência, lacunas e quebras da série |
| Qual categoria tem maior valor? | Barras | Mesma unidade e escala; base zero em barras |
| Como se compõe o total? | Barras empilhadas ou 100% empilhadas | Diferenciar volume de participação |
| Há associação entre duas medidas? | Dispersão | Não sugerir causalidade |
| Como se distribui no território? | Mapa | Denominador, limites e cobertura espacial |
| Quais são os valores exatos? | Tabela | Ordenação, unidade e legibilidade |
| Como um evento se desenvolveu? | Linha do tempo | Distinguir horário do fato, registro e publicação |

**Integridade visual:**

- Em barras, a escala deve permitir comparação honesta; truncamento pode exagerar diferenças. Se indispensável, sinalize-o explicitamente.
- Não use eixo duplo para sugerir correlação entre grandezas com unidades diferentes sem justificativa.
- Evite 3D, perspectiva, áreas ou volumes decorativos que distorçam magnitude.
- Mostre zero, ausência, estimativa e projeção de formas distintas.
- Identifique fonte, unidade, período, universo, método e data de atualização.
- Em séries temporais, mantenha intervalos e critérios consistentes; não conecte lacunas como se houvesse observação contínua.
- Não oculte denominadores nem escolha apenas o recorte que favorece a narrativa.

O título deve dizer o que o gráfico efetivamente mostra. “Aumentou o volume movimentado no recorte analisado” é mais preciso que “a operação ficou mais eficiente” quando só há dado de volume. A conclusão pode ser relevante sem extrapolar a evidência.

## 8. Cartografia e leitura territorial

Mapas podem revelar concentração, distância, distribuição e desigualdade espacial, mas também induzir erro.

**Mapa coroplético** colore áreas segundo uma variável agregada por unidade territorial. É apropriado para taxas, proporções ou índices comparáveis; usar contagens absolutas sem considerar população, extensão, exposição ou atividade pode destacar áreas maiores ou mais populosas apenas por seu tamanho.

**Símbolos proporcionais** podem representar quantidades absolutas em pontos, desde que área visual e valor tenham relação coerente e a legenda explique a escala. Mapas de pontos não provam localização exata se a fonte só fornece município ou região.

Verifique projeção, escala, unidade territorial, limites atualizados, dados ausentes, áreas sem observação e denominador. Uma área sem cor pode significar zero, ausência, supressão ou falta de cobertura; a legenda deve distinguir essas situações.

Em pauta de energia e infraestrutura, não confunda localização de campo produtor, instalação, terminal, porto, município de origem e rota logística. Uma correlação espacial entre instalação e indicador socioeconômico não demonstra que a primeira causou o segundo.

## 9. Acessibilidade, UX e leitura multimodal

Uma visualização acessível não depende exclusivamente de cor, hover ou interação. A pessoa deve recuperar o argumento principal por mais de uma via.

- Título descritivo, legenda clara, unidade, período e fonte visíveis.
- Texto alternativo que comunique finalidade e achado principal, sem repetir apenas “gráfico”.
- Tabela de dados ou descrição textual equivalente para gráficos complexos.
- Padrões, rótulos ou símbolos além da cor para distinguir séries.
- Contraste suficiente entre elementos gráficos essenciais e o fundo; texto incorporado à imagem deve continuar legível.
- Navegação por teclado e foco perceptível nos controles interativos.
- Filtros com rótulos, estado atual e indicação de quando não há resultados.
- Layout responsivo, sem depender de rolagem horizontal desnecessária para ler o conteúdo essencial.

A WCAG 2.2 inclui alternativa textual para conteúdo não textual e contraste não textual para elementos gráficos necessários à compreensão. Para uma infografia extensa, uma descrição longa e uma tabela acessível podem ser necessárias além do texto alternativo breve.

## 10. Narrativa, título e prestação de contas

A narrativa orienta o leitor por pergunta, evidência, comparação e limite:

1. Apresenta a pergunta e o achado principal, com escopo.
2. Explica o que foi medido e por que a fonte é adequada.
3. Mostra a comparação e o denominador.
4. Contextualiza variações, revisões e incertezas.
5. Inclui explicações concorrentes, fontes técnicas e pessoas afetadas.
6. Explicita o que os dados não permitem concluir.
7. Disponibiliza metodologia, fonte e versão quando possível.

**Transparência metodológica** não é despejar uma planilha sem explicação. A publicação deve permitir que outro profissional localize a fonte, entenda a transformação e critique a conclusão. Também não é necessário expor dados pessoais para demonstrar transparência: aplique finalidade, necessidade, minimização e avaliação de risco, sobretudo em grupos pequenos.

## 11. Laboratório setorial: energia e infraestrutura

Considere uma pauta hipotética sobre variação da movimentação de cargas em dois terminais. Antes de construir mapa ou ranking:

- Identifique se o dado é de movimentação, capacidade instalada, produção, armazenamento, transporte ou número de operações.
- Confira se a unidade é tonelada, m³, barril, hora, escala, viagem ou taxa.
- Diferencie período de referência de data de divulgação.
- Leia o dicionário e o manual metodológico do produtor.
- Verifique se a base cobre todos os terminais e tipos de operação ou somente um subconjunto.
- Não associe automaticamente produção de petróleo a movimentação portuária ou desempenho de uma empresa específica.
- Não atribua variação a investimento, política ou evento sem evidência temporal e causal adequada.
- Ouça fontes técnicas independentes, trabalhadores, comunidades e órgãos reguladores quando o tema afetar seus interesses.

**Fontes públicas para exercício de apuração:** ANP (produção e dados abertos); ANTAQ (Estatístico Aquaviário e metodologia de indicadores); EPE (Balanço Energético Nacional e séries históricas); IBGE (SIDRA e metadados). Elas oferecem ângulos diferentes do sistema energético e logístico, não uma base única que possa ser somada sem harmonização.

## 12. Questões para aplicação

Aplique os conceitos desta oficina no [[3 - Materias/Comunicacao/149 - simulado jornalismo de dados e visualizacao critica|Simulado #149 — jornalismo de dados e visualização crítica]]. As questões são autorais, de treino de aprendizagem; o gabarito comentado está no próprio simulado.

## 13. Fontes e limites

- [ANP — Dados abertos](https://www.gov.br/anp/pt-br/centrais-de-conteudo/dados-abertos/dados-abertos): inventário e bases públicas.
- [ANP — Produção de petróleo e gás por estado e localização](https://www.gov.br/anp/pt-br/centrais-de-conteudo/dados-abertos/producao-de-petroleo-e-gas-natural-por-estado-e-localizacao): unidades, séries e metadados.
- [ANP — Painéis dinâmicos de produção](https://www.gov.br/anp/pt-br/assuntos/exploracao-e-producao-de-oleo-e-gas/paineis-dinamicos-de-producao-de-petroleo-e-gas-natural): distinção entre dados mensais e diários.
- [ANTAQ — Manual de cálculo dos indicadores do Estatístico Aquaviário](https://www.gov.br/antaq/pt-br/central-de-conteudos/noticias/2025/manual-com-calculo-dos-indicadores-do-estatistico-aquaviario-esta-disponivel-no-site-da-antaq): metodologia e interpretação dos indicadores.
- [EPE — Dados abertos do Balanço Energético Nacional](https://www.epe.gov.br/pt/publicacoes-dados-abertos/dados-abertos/dados-abertos-do-balanco-energetico-nacional-ben): matrizes, séries e dicionário de dados.
- [IBGE — SIDRA e metadados](https://www.ibge.gov.br/metadados/sidra): consulta estatística e documentação.
- [Data Journalism Handbook 2 — Towards a Critical Data Practice](https://datajournalism.com/read/handbook/two): jornalismo de dados como prática crítica.
- [W3C — WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/): alternativas textuais e critérios de acessibilidade.
- [W3C — Understanding SC 1.4.11: Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast): contraste de objetos gráficos essenciais.
- [Lei nº 13.709/2018 — LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm): princípios, finalidade e tratamento de dados pessoais.

**Limite editorial:** as bases citadas são fontes públicas de naturezas diferentes. Não compõem automaticamente uma série única, nem demonstram por si sós desempenho de uma empresa, impacto local ou causalidade. As questões são autorais, de treino de aprendizagem, e não foram apresentadas como prova real ou benchmark estatístico da Cesgranrio.
