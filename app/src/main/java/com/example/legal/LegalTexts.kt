package com.example.legal

import com.example.domain.model.AppLanguage

object LegalTexts {
    fun privacyPolicy(lang: AppLanguage): String = if (lang == AppLanguage.EN) {
        """
Lume — Privacy Policy (GDPR Compliant)
Last updated: January 2026

1. Zero Tracking & Data Minimization
Lume is free, ad-free, and contains no analytics trackers, behavioral profiling, or advertising SDKs. No account is required to scan, search, or compare products.

2. Local-Only Health & Profile Data
All sensitive preferences — including allergies, intolerances, diets, Kids Mode, and Pregnancy/Breastfeeding Mode — are stored exclusively on your device using Android DataStore and Room. This data never leaves your phone and is never sent to Lume servers.

3. Camera & On-Device OCR
Camera access is used solely in real time on your device (via Google ML Kit) to decode barcodes and recognize ingredient text. Images scanned in Barcode or OCR mode are not uploaded or retained remotely.

4. Network Requests
When you look up a barcode, search foods, or request healthier alternatives, Lume sends only the barcode or search query directly to the public Open Food Facts API.

5. Community Contributions (Optional & Explicit Consent)
If you choose to submit photos or product details to Open Food Facts, those photos and data become publicly available under the Open Database License (ODbL). You must provide explicit consent before submitting. Never include faces or personal data.

6. Your Rights Under GDPR
You can export, view, or permanently delete all local history, favorites, and profile settings at any time inside Settings > "Clear local history & profile", or by uninstalling the app.

7. Not a Medical Device
Lume provides educational information only and is not a medical device, diagnostic tool, or personalized nutrition prescription.
        """.trimIndent()
    } else {
        """
Lume — Política de Privacidade (RGPD)
Última atualização: Janeiro de 2026

1. Zero rastreadores e minimização de dados
A Lume é gratuita, sem publicidade e sem rastreadores, perfis comerciais ou SDKs de anúncios. Não é necessária qualquer conta para digitalizar, pesquisar ou comparar produtos.

2. Perfil e dados sensíveis só no dispositivo
Todas as preferências — incluindo alergias, intolerâncias, dietas, Modo Crianças e Modo Grávidas/Amamentação — ficam guardadas exclusivamente no seu telemóvel através de armazenamento local (Android DataStore e Room). Estes dados nunca saem do dispositivo.

3. Câmara e OCR no próprio telemóvel
A câmara é utilizada apenas localmente no dispositivo (via Google ML Kit) para ler códigos de barras e reconhecer texto de rótulos. As imagens do leitor não são enviadas nem guardadas em servidores.

4. Pedidos de rede
Ao pesquisar um código de barras, um alimento ou alternativas mais saudáveis, a app envia apenas o código ou termo de pesquisa diretamente para a API pública do Open Food Facts.

5. Contribuições da comunidade (opcional e com consentimento)
Se optar por submeter fotos ou dados de um produto para o Open Food Facts, essas informações tornam-se públicas sob a licença Open Database License (ODbL). O envio exige consentimento explícito prévio. Nunca inclua rostos ou dados pessoais nas fotografias.

6. Os seus direitos ao abrigo do RGPD
Pode eliminar permanentemente todo o histórico local, favoritos e perfil em qualquer altura em Definições > "Apagar histórico e perfil locais", ou desinstalando a aplicação.

7. Não é um dispositivo médico
A Lume disponibiliza apenas informação educativa. Não constitui dispositivo médico, diagnóstico nem prescrição nutricional.
        """.trimIndent()
    }

    fun termsOfUse(lang: AppLanguage): String = if (lang == AppLanguage.EN) {
        """
Lume — Terms of Use
Last updated: January 2026

1. Educational Purpose
Lume helps consumers understand food labels, additives, Nutri-Score (2023), and NOVA classification. Information is educational and does not replace advice from a physician or registered dietitian.

2. Data Accuracy & Open Food Facts (ODbL)
Product details are sourced from Open Food Facts, an open collaborative database licensed under ODbL. Although Lume applies the official 2023 Nutri-Score algorithm locally when needed and transparently flags estimated NOVA levels, manufacturers may change recipes at any time. Always verify the physical package label, especially for allergies.

3. Curated Additives Database
Additive explanations are stored in a curated JSON file citing verifiable public authorities (EFSA, WHO/JECFA, European Commission, ASAE, DGS, PubMed). They are not generated on the fly by generative AI.

4. Community Submissions
By submitting a product or photo to Open Food Facts, you confirm you hold the right to share those images, that they contain no personal data or faces, and that you agree to release them under the ODbL license.

5. Special Modes (Children & Pregnancy)
Warnings shown in Kids Mode and Pregnancy/Breastfeeding Mode summarize official public health guidance (DGS, EFSA, WHO). Always consult a qualified healthcare professional for individual needs.
        """.trimIndent()
    } else {
        """
Lume — Termos de Utilização
Última atualização: Janeiro de 2026

1. Finalidade educativa
A Lume ajuda os consumidores a compreender rótulos de alimentos, aditivos, Nutri-Score (2023) e classificação NOVA. Toda a informação é educativa e não substitui o aconselhamento de um médico ou nutricionista.

2. Exatidão dos dados e Open Food Facts (ODbL)
Os dados dos produtos provêm do Open Food Facts, base colaborativa aberta sob licença ODbL. Quando falta a nota oficial, a Lume calcula localmente o Nutri-Score 2023 ou estima a NOVA com indicação explícita. Os fabricantes podem alterar receitas sem aviso prévio: confirme sempre o rótulo físico, especialmente em caso de alergia.

3. Base curada de aditivos
As fichas de aditivos encontram-se num ficheiro JSON curado com fontes verificáveis (EFSA, OMS/JECFA, Comissão Europeia, ASAE, DGS, PubMed) e não são geradas em tempo real por IA.

4. Contribuições da comunidade
Ao enviar um produto ou foto para o Open Food Facts, declara que pode partilhar as imagens, que estas não contêm rostos nem dados pessoais, e aceita publicá-las sob a licença ODbL.

5. Modos especiais (Crianças e Grávidas)
Os avisos dos modos Crianças e Grávidas/Amamentação resumem orientações oficiais de saúde pública (DGS, EFSA, OMS). Consulte sempre o médico ou nutricionista para decisões individuais.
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
