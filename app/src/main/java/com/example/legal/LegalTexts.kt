package com.example.legal

import com.example.domain.model.AppLanguage

object LegalTexts {
    fun privacyPolicy(lang: AppLanguage): String = if (lang == AppLanguage.EN) {
        """
Lume · Privacy policy
Test version updated 23 December 2026. Controller (individual): Pedro Machado (machadopafm@gmail.com). Lume requires no account and uses no ads or trackers. Hosting or network services may receive technical data such as IP address when serving the app.

On this device
With your explicit consent, the optional profile uses allergies, intolerances, diet and selected mode to tailor alerts. These details may reveal health information. Lume keeps your profile, history and favourites locally on this device (Android DataStore and Room) and does not send them to Open Food Facts. Others with access to this device may see them.

View and change your profile in the app. To withdraw consent and delete everything, clear local data in Settings or clear the app’s storage / uninstall it. Until then, data and cached files may remain on the device. Withdrawal does not affect previous use.

Camera and external requests
Text recognition (OCR) runs on your device (Google ML Kit) and may make mistakes. Always check the text. You can revoke camera access in Android system settings. Looking up products or alternatives sends the barcode or category and technical details like your IP to Open Food Facts. External sites apply their own policies.

Public contributions
Only separately authorised photos are sent for publication (re-encoded to JPEG without original EXIF metadata). Clearing your device does not delete public contributions. To manage them, see Open Food Facts (https://world.openfoodfacts.org/terms-of-use).

Your rights under GDPR
Where applicable, you may contact machadopafm@gmail.com to request access, correction, deletion, restriction or portability and complain to CNPD (https://www.cnpd.pt/).
GDPR (2016/679): https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679
Technical log retention periods depend on the final distribution/hosting provider and must be confirmed before public launch.
        """.trimIndent()
    } else {
        """
Lume · Política de privacidade
Versão de teste atualizada em 23 de dezembro de 2026. Responsável (enquanto particular): Pedro Machado (machadopafm@gmail.com). A Lume funciona sem conta, publicidade ou rastreadores. Os serviços de alojamento ou rede podem receber dados técnicos, como o endereço IP, ao servir pedidos da aplicação.

Neste dispositivo
Com o teu consentimento explícito, o perfil opcional usa alergias, intolerâncias, dieta e modo escolhido para adaptar os avisos. Estes dados podem revelar informação de saúde. A Lume mantém o perfil, histórico e favoritos localmente neste dispositivo (Android DataStore e Room), sem os enviar ao Open Food Facts. Outras pessoas com acesso ao dispositivo podem vê-los.

Consulta e altera o perfil na aplicação. Para retirar o consentimento e eliminar tudo, apaga os dados locais nas Definições ou limpa o armazenamento/desinstala a aplicação. Até lá, os dados e os ficheiros em cache podem permanecer no dispositivo. A retirada não afeta a utilização anterior.

Câmara e pedidos externos
A leitura automática de texto (OCR) decorre no dispositivo (Google ML Kit) e pode falhar. Confere sempre o texto. Podes retirar a permissão de câmara nas definições do Android. A consulta de produtos ou alternativas comunica o código ou a categoria e dados técnicos como o IP ao Open Food Facts. Abrir uma ligação externa aplica as regras do respetivo site.

Contribuições públicas
Só com autorização específica são enviadas fotos para publicação (recodificadas em JPEG sem metadados EXIF originais). Limpar o dispositivo não elimina contribuições públicas. Para as gerir, consulta Open Food Facts (https://world.openfoodfacts.org/terms-of-use).

Os teus direitos (RGPD)
Quando aplicável, podes contactar machadopafm@gmail.com para pedir acesso, retificação, apagamento, limitação ou portabilidade e reclamar junto da CNPD (https://www.cnpd.pt/).
RGPD (2016/679): https://eur-lex.europa.eu/legal-content/PT/TXT/?uri=CELEX:32016R0679
Os prazos dos registos técnicos dependem do fornecedor final de distribuição/alojamento e serão confirmados antes do lançamento público.
        """.trimIndent()
    }

    fun termsOfUse(lang: AppLanguage): String = if (lang == AppLanguage.EN) {
        """
Lume · Terms of use
Free test version dated 19 December 2026. Educational information. It does not replace advice from a healthcare professional.

Lume explains labels. It does not diagnose, prescribe diets or act as a medical device. Use child mode with an adult. Community data may be incomplete or outdated. Always verify ingredients, allergens and traces on the pack. No alert does not guarantee safety.

Public contributions
Only submit your own photos that you have permission to share. Exclude faces, names, addresses, receipts and other personal data. Check every image before consenting. Published photos and data may be copied and reused, including commercially, under the terms of Open Food Facts (https://world.openfoodfacts.org/terms-of-use). Database under ODbL (https://opendatacommons.org/licenses/odbl/1-0/). Photos under CC BY-SA. Follow each licence’s attribution and share-alike requirements. Third parties may hold rights to the packaging.

External services may be unavailable. Trademarks belong to their owners. Your statutory consumer rights are preserved.
        """.trimIndent()
    } else {
        """
Lume · Termos de utilização
Versão de teste gratuita de 19 de dezembro de 2026. Informação educativa. Não substitui aconselhamento de um profissional de saúde.

A Lume explica rótulos. Não diagnostica, prescreve dietas nem funciona como dispositivo médico. Usa o modo crianças com um adulto. Os dados comunitários podem estar incompletos ou desatualizados. Confirma sempre ingredientes, alergénios e vestígios na embalagem. A ausência de alerta não garante segurança.

Contribuições públicas
Envia apenas fotografias tuas que possas partilhar. Exclui rostos, nomes, moradas, recibos e outros dados pessoais. Confere cada imagem antes de dar consentimento. Fotos e dados publicados podem ser copiados e reutilizados, inclusive comercialmente, segundo as condições do Open Food Facts (https://world.openfoodfacts.org/terms-of-use). Base de dados sob ODbL (https://opendatacommons.org/licenses/odbl/1-0/). Fotografias sob CC BY-SA. A reutilização exige atribuição e partilha nas mesmas condições, conforme a licença. Os direitos sobre as embalagens podem pertencer a terceiros.

Os serviços externos podem falhar. As marcas pertencem aos respetivos titulares. Estas condições preservam os direitos legais obrigatórios do consumidor.
        """.trimIndent()
    }

    fun sourcesAndRegulations(lang: AppLanguage): String = if (lang == AppLanguage.EN) {
        """
Primary Scientific & Legal Sources

• EFSA (European Food Safety Authority) — Re-evaluations of food additives, Acceptable Daily Intakes (ADI/IDA), and nitrosamines (2009–2023).
• WHO / JECFA / IARC — Toxicological evaluations, non-sugar sweeteners guideline (2023), and aspartame evaluation (2023).
• DGS (Direção-Geral da Saúde, Portugal) — Guidance on Nutri-Score, ultra-processed foods, childhood nutrition, and pregnancy nutrition.
• ASAE (Autoridade de Segurança Alimentar e Económica, Portugal) — Food safety and labeling oversight.
• FAO — Ultra-processed foods, diet quality, and health using the NOVA classification system.
• Open Food Facts — Collaborative product database (ODbL license). Attribution: openfoodfacts.org.

European & Portuguese Regulations Applied
• Regulation (EU) No 1169/2011 — Food information to consumers & mandatory allergen labeling.
• Regulation (EC) No 1333/2008 — Food additives & Annex V warning for Southampton Six dyes.
• Regulation (EC) No 1924/2006 — Nutrition and health claims terminology.
• GDPR (Regulation EU 2016/679) — Privacy by design and local-only profile storage.
• European Accessibility Act (Directive EU 2019/882) — WCAG 2.1 AA contrast, scalable font, icons + text (never color-only).
• EU AI Act (Regulation EU 2024/1689) — Full transparency on automated processing.
        """.trimIndent()
    } else {
        """
Fontes Científicas e Legais Principais

• EFSA (Autoridade Europeia para a Segurança dos Alimentos) — Reavaliações de aditivos, IDA/ADI e nitrosaminas (2009–2023).
• OMS / JECFA / IARC — Avaliações toxicológicas, norma sobre adoçantes sem açúcar (2023) e avaliação do aspartamo (2023).
• DGS (Direção-Geral da Saúde, Portugal) — Recomendações sobre Nutri-Score, alimentação infantil, gravidez e ultraprocessados.
• ASAE (Autoridade de Segurança Alimentar e Económica) — Controlo de segurança alimentar e rotulagem em Portugal.
• FAO — Relatórios sobre a classificação NOVA e alimentos ultraprocessados.
• Open Food Facts — Base colaborativa aberta (licença ODbL). Atribuição: openfoodfacts.org.

Regulamentos UE e PT Aplicados
• Regulamento (UE) n.º 1169/2011 — Informação alimentar e destaque obrigatório de alergénios.
• Regulamento (CE) n.º 1333/2008 — Aditivos alimentares e aviso obrigatório do Anexo V (corantes Southampton).
• Regulamento (CE) n.º 1924/2006 — Terminologia oficial de alegações nutricionais e de saúde.
• RGPD (Regulamento UE 2016/679) — Privacidade desde a conceção e perfil guardado só no dispositivo.
• Lei Europeia da Acessibilidade (Diretiva UE 2019/882) — Contraste WCAG 2.1 AA, texto ajustável, ícones e texto (nunca só cor).
• Regulamento da IA da UE (Regulamento UE 2024/1689) — Transparência sobre processamento automatizado.
        """.trimIndent()
    }

    fun aiTransparencyNote(lang: AppLanguage): String = if (lang == AppLanguage.EN) {
        """
In compliance with EU AI Act transparency principles:
• Lume does NOT use generative AI / LLMs to invent ingredient explanations, health advice, or risk scores.
• All additive explanations come from a static, human-curated JSON database with cited official sources.
• On-device Google ML Kit is used strictly for optical barcode decoding and optical character recognition (OCR).
• Nutri-Score (2023) is calculated deterministically using the official public algorithm, and NOVA estimates list the exact matching ingredients.
        """.trimIndent()
    } else {
        """
Em cumprimento dos princípios de transparência do Regulamento da IA da UE:
• A Lume NÃO utiliza IA generativa / LLMs para inventar explicações de ingredientes, conselhos de saúde ou notas de risco.
• Todas as fichas de aditivos provêm de um ficheiro JSON curado e estático com fontes oficiais verificáveis.
• O Google ML Kit corre localmente no dispositivo apenas para ler códigos de barras e reconhecer texto (OCR).
• O Nutri-Score (2023) é calculado de forma determinística pelo algoritmo oficial público e as estimativas NOVA indicam exatamente os ingredientes que ativaram a classificação.
        """.trimIndent()
    }
}
