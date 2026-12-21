# Lume · MVP 0.4

PWA estática em português de Portugal e inglês. Sem servidor de aplicação, subscrições, anúncios ou ferramentas de análise. Os exemplos e as embalagens ilustrativas são fictícios. Os dados nutricionais de exemplo servem exclusivamente para testar o cálculo.

## Executar e instalar

1. Na pasta que contém este ficheiro executa `python3 -m http.server 8080 --directory dist`.
2. Abre http://localhost:8080/ no mesmo dispositivo. Não abras o HTML diretamente. Em Android usa o endereço HTTPS da aplicação e o menu do Chrome para a adicionar ao ecrã principal. A câmara e o service worker exigem um contexto seguro.
3. Para testar com Node 22 ou posterior executa `node --test tests/*.cjs`. Os testes de API simulam respostas e não publicam nada.
4. Para outro alojamento estático HTTPS, serve o conteúdo de dist, mantendo as subpastas. Não há compilação nem variáveis secretas. Garante que o alojamento serve os modelos .gz intactos e permite workers, WASM e pedidos HTTPS a world.openfoodfacts.org. Incrementa a versão da cache em sw.js em cada atualização.

## Arquitetura

| Caminho | Responsabilidade |
|---|---|
| dist/index.html, style.css | Estrutura semântica, tema, adaptação ao ecrã |
| dist/app.js | Navegação, câmaras, análise de texto, comparação, consentimento e preferências |
| dist/off.js | Cliente Open Food Facts v2, validação GTIN, pesquisa de alternativas e envio de imagens |
| dist/score.js | Regras locais de 2023, marcadores de processamento e referências |
| dist/data.json | 20 fichas revistas para este protótipo, sem geração dinâmica |
| dist/info.js | Privacidade, termos, fontes e avisos oficiais nos dois idiomas |
| dist/vendor | Inter, Lucide, ZXing Browser, Tesseract.js 6 e modelos por/eng locais |
| dist/app.webmanifest, sw.js | Instalação e cache dos ficheiros estáticos. Os pedidos externos não ficam na cache do worker |
| tests | Casos de fronteira, dados, perfil, classificação e integração simulada |
| licenses | Licenças de bibliotecas. Modelos do Tesseract distribuídos sob Apache 2.0 |

O adaptador normaliza o produto em id, name, brand, ing, data, grade, nova, adds, all, trace e cats. Os campos em data usam kJ para energia, percentagem para plantas elegíveis e gramas nos outros nutrientes por 100 g/ml. Confirma a categoria, a base de preparação e os ingredientes elegíveis antes de interpretar os pontos. Um código de barras é validado antes da consulta. A pesquisa considera até 30 resultados da categoria mais específica e mostra até três com melhoria simultânea. Não garante disponibilidade em Portugal.

## Ficha de ingrediente

Cada elemento de data.json tem code único e aliases para pesquisa. name, role, summary, benefits, risks, dose e assessment são objetos com pt e en. attention é booleano. children e pregnancy aceitam texto bilingue ou null quando não há aviso específico na ficha. studies contém title, year, url, type e evidence. Os últimos dois são bilingues. O nível editorial exprime confiança na avaliação citada. Não equivale a uma revisão GRADE. Os benefícios tecnológicos não são alegações de saúde. A IDA não é um limiar de toxicidade. A presença de um aditivo não revela a dose consumida.

A tradução usa t(pt,en), tr(objeto), info[idioma] e o idioma local do OCR. Para acrescentar idiomas, expandir estes seletores, os dicionários, o modelo OCR, a lista de ficheiros em cache, a pesquisa e as regras de identificação. Os nomes fornecidos pela comunidade e rótulos já guardados conservam a língua original.

## Dados e segurança

O perfil é opcional e exige consentimento de adulto. A aplicação grava preferências, histórico até 30 produtos e favoritos em localStorage sob o prefixo lume. Os dados locais não são cifrados. Definições permite apagá-los. A imagem de OCR não é enviada. O OCR é falível e exige revisão. A contribuição é separada e requer autenticação do Open Food Facts. Uma foto de cada vez é recodificada em JPEG sem metadados originais. A exclusão de dados pessoais visíveis depende da revisão pelo utilizador, sem deteção automática garantida. Uma resposta incerta deve ser confirmada no Open Food Facts antes de repetir. Documentação em https://openfoodfacts.github.io/openfoodfacts-server/api/tutorial-uploading-photo-to-a-product/

## Validação antes de disponibilizar ao público

- Rever fontes, traduções, terminologia e avisos com especialista. Para ingredientes fora do catálogo há informação limitada. A correspondência textual não certifica dietas, alergénios nem ausência de risco.
- Validar as categorias especiais, arredondamentos e exceções com vetores oficiais. O Nutri-Score é representado por escala informativa própria. Confirmar o registo e as condições de uso da marca antes de usar o logótipo oficial. O resultado NOVA estimado depende de indícios textuais.
- Completar a identificação e contacto do responsável, verificar registos e retenção do alojamento e rever as minutas legais, acessibilidade WCAG 2.1 AA e aplicabilidade da legislação. Não foi feita certificação.
- Testar câmara, instalação, cache e permissões em Android e iOS, verificar restrições do alojamento e validar a escrita autenticada em ambiente de testes autorizado. Não houve submissão pública. A consulta e as alternativas dependem da API, da rede, de CORS e da qualidade dos dados.
