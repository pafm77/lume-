import type { CatalogEntry } from '../types/lume';
import { COLORS_SWEETENERS_INGREDIENTS_CATALOG } from './catalog/colorsSweetenersIngredients';
import { PHOSPHATES_AND_TEXTURES_CATALOG } from './catalog/phosphatesAndTextures';
import { PRESERVATIVES_AND_ACIDS_CATALOG } from './catalog/preservativesAndAcids';

const CORE_SCIENTIFIC_CATALOG: CatalogEntry[] = [
  {
    "id": "add-e330",
    "code": "E330",
    "kind": "additive",
    "name": {
      "pt": "Ácido cítrico",
      "en": "Citric acid"
    },
    "synonyms": [
      "acido citrico",
      "citric acid",
      "e330",
      "330"
    ],
    "origin": {
      "pt": "Natural (citrinos) ou produzido por fermentação industrial com Aspergillus niger.",
      "en": "Natural (citrus fruits) or produced via industrial fermentation with Aspergillus niger."
    },
    "technologicalFunction": {
      "pt": "Regulador de acidez e antioxidante",
      "en": "Acidity regulator and antioxidant"
    },
    "whyUsed": {
      "pt": "É o mesmo ácido natural que dá o sabor azedo ao limão e à laranja. Serve para manter o sabor fresco e ajudar a conservar alimentos e bebidas.",
      "en": "It is the same natural acid that makes lemons and oranges taste sour. It keeps flavors fresh and helps preserve foods and drinks."
    },
    "simpleExplanation": {
      "pt": "É o mesmo ácido natural que dá o sabor azedo ao limão e à laranja. Serve para manter o sabor fresco e ajudar a conservar alimentos e bebidas.",
      "en": "It is the same natural acid that makes lemons and oranges taste sour. It keeps flavors fresh and helps preserve foods and drinks."
    },
    "kidsExplanation": {
      "pt": "É o sumo azedo amigo do limão que ajuda a comida a ficar fresca e saborosa!",
      "en": "It is the friendly sour juice from lemons that helps keep food fresh and tasty!"
    },
    "benefits": {
      "pt": "Evita que frutas cortadas escureçam, equilibra o sabor e permite usar menos conservantes mais fortes.",
      "en": "Prevents cut fruit from browning, balances flavor, and reduces the need for stronger preservatives."
    },
    "risks": {
      "pt": "É muito seguro na alimentação. Em bebidas muito ácidas consumidas com frequência pode contribuir para o desgaste do esmalte dos dentes.",
      "en": "Very safe in food. Frequent consumption of very acidic drinks can contribute to dental enamel erosion."
    },
    "relevantQuantities": {
      "pt": "Permitido na quantidade necessária para o efeito tecnológico (Regulamento CE 1333/2008). Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "Allowed at the level needed for the intended technological effect (Regulation EC 1333/2008). Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": null,
      "text": {
        "pt": "Não especificada (quantum satis) — sem limite máximo diário fixo.",
        "en": "Not specified (quantum satis) — no fixed daily maximum limit."
      },
      "thresholdNote": {
        "pt": "Permitido na quantidade necessária para o efeito tecnológico (Regulamento CE 1333/2008).",
        "en": "Allowed at the level needed for the intended technological effect (Regulation EC 1333/2008)."
      },
      "authority": "EFSA / JECFA",
      "reviewYear": 2014
    },
    "hazardVsExposureVsRisk": {
      "pt": "O perigo potencial é a acidez direta (irritação gástrica ou esmalte dentário), mas o risco real nos alimentos comuns é muito baixo.",
      "en": "The potential hazard is direct acidity (dental enamel or mild gastric irritation), while real-world risk in normal foods is very low."
    },
    "populationGroups": {
      "children": null,
      "pregnancy": null,
      "specificSensitivities": null
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": false,
    "regulationNote": "Regulamento (CE) n.º 1333/2008 — Anexo II (Grupo I)",
    "classification": "GENERALLY_BENEFICIAL",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Toxicological evaluation of citric acid and its salts",
        "year": 1974,
        "authority": "WHO / JECFA",
        "studyType": {
          "pt": "Avaliação toxicológica",
          "en": "Toxicological evaluation"
        },
        "url": "https://apps.who.int/food-additives-contaminants-jecfa-database/",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e300",
    "code": "E300",
    "kind": "additive",
    "name": {
      "pt": "Ácido ascórbico (Vitamina C)",
      "en": "Ascorbic acid (Vitamin C)"
    },
    "synonyms": [
      "acido ascorbico",
      "vitamina c",
      "ascorbic acid",
      "e300",
      "300"
    ],
    "origin": {
      "pt": "Natural (frutas e legumes) ou sintetizado a partir de glicose.",
      "en": "Natural (fruits and vegetables) or synthesized from glucose."
    },
    "technologicalFunction": {
      "pt": "Antioxidante",
      "en": "Antioxidant"
    },
    "whyUsed": {
      "pt": "É vitamina C usada para impedir que os alimentos percam a cor e o sabor em contacto com o ar. Ajuda a proteger o pão, sumos e conservas.",
      "en": "It is vitamin C used to stop foods from losing color and flavor when exposed to air. It helps protect bread, juices, and preserves."
    },
    "simpleExplanation": {
      "pt": "É vitamina C usada para impedir que os alimentos percam a cor e o sabor em contacto com o ar. Ajuda a proteger o pão, sumos e conservas.",
      "en": "It is vitamin C used to stop foods from losing color and flavor when exposed to air. It helps protect bread, juices, and preserves."
    },
    "kidsExplanation": {
      "pt": "É a famosa vitamina C das laranjas que protege a comida de estragar!",
      "en": "It is the famous vitamin C from oranges that keeps food fresh!"
    },
    "benefits": {
      "pt": "Contribui como vitamina C essencial e evita oxidação em frutas, farinhas e bebidas sem necessidade de aditivos sintéticos agressivos.",
      "en": "Provides vitamin C activity and prevents oxidation in fruits, flours, and drinks without harsher synthetic preservatives."
    },
    "risks": {
      "pt": "Nas quantidades usadas como aditivo alimentar não representa risco conhecido para a saúde.",
      "en": "At food additive levels, there is no known health risk."
    },
    "relevantQuantities": {
      "pt": "EFSA confirmou segurança em 2015 sem necessidade de fixar uma IDA numérica. Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "EFSA confirmed safety in 2015 with no need for a numerical ADI. Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": null,
      "text": {
        "pt": "Não especificada (sem preocupação de segurança nas utilizações atuais).",
        "en": "Not specified (no safety concern at reported uses)."
      },
      "thresholdNote": {
        "pt": "EFSA confirmou segurança em 2015 sem necessidade de fixar uma IDA numérica.",
        "en": "EFSA confirmed safety in 2015 with no need for a numerical ADI."
      },
      "authority": "EFSA ANS Panel",
      "reviewYear": 2015
    },
    "hazardVsExposureVsRisk": {
      "pt": "Doses muito altas de suplementos (>2000 mg/dia) podem causar desconforto intestinal; como aditivo alimentar, as quantidades são mínimas.",
      "en": "Very high supplement doses (>2000 mg/day) can cause GI upset; as a food additive, amounts are tiny."
    },
    "populationGroups": {
      "children": null,
      "pregnancy": null,
      "specificSensitivities": null
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": false,
    "regulationNote": "Regulamento (CE) n.º 1333/2008 — Anexo II",
    "classification": "GENERALLY_BENEFICIAL",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Scientific Opinion on the re-evaluation of ascorbic acid (E 300), sodium ascorbate (E 301) and calcium ascorbate (E 302) as food additives",
        "year": 2015,
        "authority": "EFSA Journal 2015;13(5):4087",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2015.4087",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e322",
    "code": "E322",
    "kind": "additive",
    "name": {
      "pt": "Lecitinas",
      "en": "Lecithins"
    },
    "synonyms": [
      "lecitina",
      "lecitinas",
      "lecitina de soja",
      "lecitina de girassol",
      "lecithin",
      "e322",
      "322"
    ],
    "origin": {
      "pt": "Extraído habitualmente de soja, girassol, colza ou gema de ovo.",
      "en": "Commonly extracted from soy, sunflower, rapeseed, or egg yolk."
    },
    "technologicalFunction": {
      "pt": "Emulsionante",
      "en": "Emulsifier"
    },
    "whyUsed": {
      "pt": "Ajuda a misturar água e gordura que normalmente se separariam, como no chocolate e nos molhos. Vem habitualmente da soja ou do girassol.",
      "en": "It helps mix water and oil that would normally separate, such as in chocolate and sauces. It usually comes from soy or sunflower."
    },
    "simpleExplanation": {
      "pt": "Ajuda a misturar água e gordura que normalmente se separariam, como no chocolate e nos molhos. Vem habitualmente da soja ou do girassol.",
      "en": "It helps mix water and oil that would normally separate, such as in chocolate and sauces. It usually comes from soy or sunflower."
    },
    "kidsExplanation": {
      "pt": "Funciona como um abraço que junta ingredientes que não costumam misturar-se, como no chocolate.",
      "en": "It works like a glue that brings together ingredients like oil and water, such as in chocolate."
    },
    "benefits": {
      "pt": "Melhora a textura dos alimentos de forma suave e contém fosfolípidos naturalmente presentes nas membranas celulares.",
      "en": "Smoothly improves food texture and contains phospholipids naturally found in cell membranes."
    },
    "risks": {
      "pt": "Segura para a maioria das pessoas. Atenção se for de soja em pessoas com alergia grave à soja (deve estar destacada no rótulo).",
      "en": "Safe for most people. Note soy origin for individuals with soy allergy (must be highlighted on the label)."
    },
    "relevantQuantities": {
      "pt": "EFSA reavaliou E322 em 2017 e não identificou necessidade de IDA numérica. Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "EFSA re-evaluated E322 in 2017 and saw no need for a numerical ADI. Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": null,
      "text": {
        "pt": "Não especificada (sem preocupação de segurança nas doses usuais).",
        "en": "Not specified (no safety concern at reported uses)."
      },
      "thresholdNote": {
        "pt": "EFSA reavaliou E322 em 2017 e não identificou necessidade de IDA numérica.",
        "en": "EFSA re-evaluated E322 in 2017 and saw no need for a numerical ADI."
      },
      "authority": "EFSA ANS Panel",
      "reviewYear": 2017
    },
    "hazardVsExposureVsRisk": {
      "pt": "O principal risco específico é alergia quando deriva de soja ou ovo; a substância em si tem excelente perfil de segurança.",
      "en": "The primary specific risk is allergenicity when derived from soy or egg; lecithins themselves have a strong safety profile."
    },
    "populationGroups": {
      "children": null,
      "pregnancy": null,
      "specificSensitivities": {
        "pt": "Atenção em pessoas com alergia grave à soja ou ao ovo caso a lecitina tenha essa origem (obrigatório destacar no rótulo — Reg. UE 1169/2011).",
        "en": "Note for individuals with severe soy or egg allergy when derived from those sources (mandatory highlight under Reg. EU 1169/2011)."
      }
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (CE) n.º 1333/2008 e Regulamento (UE) n.º 1169/2011 (alergénio se soja/ovo)",
    "classification": "GENERALLY_NEUTRAL",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Re-evaluation of lecithins (E 322) as a food additive",
        "year": 2017,
        "authority": "EFSA Journal 2017;15(4):4742",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2017.4742",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e440",
    "code": "E440",
    "kind": "additive",
    "name": {
      "pt": "Pectinas",
      "en": "Pectins"
    },
    "synonyms": [
      "pectina",
      "pectinas",
      "pectin",
      "e440",
      "440"
    ],
    "origin": {
      "pt": "Polissacarídeo vegetal extraído de cascas de maçã e citrinos.",
      "en": "Plant polysaccharide extracted from apple pomace and citrus peels."
    },
    "technologicalFunction": {
      "pt": "Gelificante e espessante",
      "en": "Gelling agent and thickener"
    },
    "whyUsed": {
      "pt": "É uma fibra natural retirada da casca de maçãs e citrinos. Dá textura firme a compotas, geleias e alguns iogurtes.",
      "en": "It is a natural fiber extracted from apple and citrus peels. It gives a firm texture to jams, jellies, and some yogurts."
    },
    "simpleExplanation": {
      "pt": "É uma fibra natural retirada da casca de maçãs e citrinos. Dá textura firme a compotas, geleias e alguns iogurtes.",
      "en": "It is a natural fiber extracted from apple and citrus peels. It gives a firm texture to jams, jellies, and some yogurts."
    },
    "kidsExplanation": {
      "pt": "Vem da casca das maçãs e ajuda as compotas a ficarem cremosas e fáceis de barrar!",
      "en": "It comes from apple peels and helps jams become thick and easy to spread!"
    },
    "benefits": {
      "pt": "Atua como fibra alimentar solúvel, fermentada pela microbiota intestinal, e permite fazer compotas com menos açúcar.",
      "en": "Acts as soluble dietary fiber fermented by gut microbiota, and allows jams to be made with less sugar."
    },
    "risks": {
      "pt": "Muito segura; quantidades muito elevadas de fibra podem causar ligeiro inchaço abdominal em pessoas sensíveis.",
      "en": "Very safe; very large amounts of fiber may cause mild bloating in sensitive individuals."
    },
    "relevantQuantities": {
      "pt": "EFSA confirmou segurança para maiores de 16 semanas nas doses habituais. Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "EFSA confirmed safety for individuals over 16 weeks of age at typical intakes. Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": null,
      "text": {
        "pt": "Não especificada (sem preocupação de segurança na população geral).",
        "en": "Not specified (no safety concern for the general population)."
      },
      "thresholdNote": {
        "pt": "EFSA confirmou segurança para maiores de 16 semanas nas doses habituais.",
        "en": "EFSA confirmed safety for individuals over 16 weeks of age at typical intakes."
      },
      "authority": "EFSA ANS Panel",
      "reviewYear": 2017
    },
    "hazardVsExposureVsRisk": {
      "pt": "Não há toxicidade conhecida nas doses alimentares. Em lactentes existem recomendações específicas de precaução em fórmulas especiais.",
      "en": "No known toxicity at food levels. Specific precautions apply to infant formulas for special medical purposes."
    },
    "populationGroups": {
      "children": null,
      "pregnancy": null,
      "specificSensitivities": null
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": false,
    "regulationNote": "Regulamento (CE) n.º 1333/2008 — Anexo II",
    "classification": "GENERALLY_BENEFICIAL",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Re-evaluation of pectin (E 440i) and amidated pectin (E 440ii) as food additives",
        "year": 2017,
        "authority": "EFSA Journal 2017;15(7):4866",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2017.4866",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e415",
    "code": "E415",
    "kind": "additive",
    "name": {
      "pt": "Goma xantana",
      "en": "Xanthan gum"
    },
    "synonyms": [
      "goma xantana",
      "xantana",
      "xanthan gum",
      "e415",
      "415"
    ],
    "origin": {
      "pt": "Polissacarídeo obtido por fermentação bacteriana (Xanthomonas campestris).",
      "en": "Polysaccharide obtained by bacterial fermentation (Xanthomonas campestris)."
    },
    "technologicalFunction": {
      "pt": "Espessante e estabilizador",
      "en": "Thickener and stabilizer"
    },
    "whyUsed": {
      "pt": "É uma fibra feita por fermentação natural que engrossa molhos, gelados e pão sem glúten. Evita que os líquidos se separem.",
      "en": "It is a fiber made by natural fermentation that thickens sauces, ice cream, and gluten-free bread. It stops liquids from separating."
    },
    "simpleExplanation": {
      "pt": "É uma fibra feita por fermentação natural que engrossa molhos, gelados e pão sem glúten. Evita que os líquidos se separem.",
      "en": "It is a fiber made by natural fermentation that thickens sauces, ice cream, and gluten-free bread. It stops liquids from separating."
    },
    "kidsExplanation": {
      "pt": "É um pozinho que torna molhos e batidos mais cremosos, sem deixar tudo líquido.",
      "en": "It is a harmless thickener that keeps sauces and smoothies creamy."
    },
    "benefits": {
      "pt": "Permite obter boa textura em produtos sem glúten e reduz a necessidade de gordura para espessar molhos.",
      "en": "Enables good texture in gluten-free baking and reduces the need for fat to thicken sauces."
    },
    "risks": {
      "pt": "É segura para adultos e crianças mais velhas; em excesso pode causar gases ou fezes mais moles.",
      "en": "Safe for adults and older children; excessive intake can cause gas or softer stools."
    },
    "relevantQuantities": {
      "pt": "Sem toxicidade sistémica detetada pela EFSA em 2017. Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "No systemic toxicity identified by EFSA in 2017. Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": null,
      "text": {
        "pt": "Não especificada para a população geral.",
        "en": "Not specified for the general population."
      },
      "thresholdNote": {
        "pt": "Sem toxicidade sistémica detetada pela EFSA em 2017.",
        "en": "No systemic toxicity identified by EFSA in 2017."
      },
      "authority": "EFSA ANS Panel",
      "reviewYear": 2017
    },
    "hazardVsExposureVsRisk": {
      "pt": "Não é absorvida pelo organismo. O risco em alimentos comuns é muito baixo; apenas lactentes prematuros devem evitar espessantes com xantana.",
      "en": "It is not absorbed by the body. Risk in everyday foods is very low; only premature infants should avoid xanthan-based thickeners."
    },
    "populationGroups": {
      "children": {
        "pt": "Não recomendada em fórmulas para lactentes com menos de 12 semanas sem indicação médica (EFSA 2017).",
        "en": "Not recommended in formulas for infants under 12 weeks without medical advice (EFSA 2017)."
      },
      "pregnancy": null,
      "specificSensitivities": null
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (CE) n.º 1333/2008",
    "classification": "GENERALLY_NEUTRAL",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Re-evaluation of xanthan gum (E 415) as a food additive",
        "year": 2017,
        "authority": "EFSA Journal 2017;15(7):4909",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2017.4909",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e412",
    "code": "E412",
    "kind": "additive",
    "name": {
      "pt": "Goma de guar",
      "en": "Guar gum"
    },
    "synonyms": [
      "goma de guar",
      "goma guar",
      "guar gum",
      "e412",
      "412"
    ],
    "origin": {
      "pt": "Fibra vegetal extraída das sementes da leguminosa Cyamopsis tetragonoloba (guar).",
      "en": "Plant fiber extracted from guar bean seeds (Cyamopsis tetragonoloba)."
    },
    "technologicalFunction": {
      "pt": "Espessante e estabilizador",
      "en": "Thickener and stabilizer"
    },
    "whyUsed": {
      "pt": "É uma fibra natural obtida das sementes da planta de guar. Serve para dar cremosidade a iogurtes, sopas e gelados.",
      "en": "It is a natural fiber obtained from guar plant seeds. It adds creaminess to yogurts, soups, and ice cream."
    },
    "simpleExplanation": {
      "pt": "É uma fibra natural obtida das sementes da planta de guar. Serve para dar cremosidade a iogurtes, sopas e gelados.",
      "en": "It is a natural fiber obtained from guar plant seeds. It adds creaminess to yogurts, soups, and ice cream."
    },
    "kidsExplanation": {
      "pt": "É uma fibra de uma plantinha que deixa os iogurtes e gelados bem cremosos.",
      "en": "It is a fiber from a small bean plant that keeps yogurts and ice cream creamy."
    },
    "benefits": {
      "pt": "Ajuda a melhorar a textura com menos açúcar ou gordura e funciona como fibra alimentar solúvel.",
      "en": "Helps improve texture with less sugar or fat and acts as soluble dietary fiber."
    },
    "risks": {
      "pt": "Geralmente bem tolerada; doses elevadas podem causar desconforto intestinal ou inchaço abdominal.",
      "en": "Generally well tolerated; high doses can cause mild bloating or abdominal discomfort."
    },
    "relevantQuantities": {
      "pt": "EFSA recomenda apenas atenção ao desconforto abdominal em exposições muito elevadas. Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "EFSA only noted mild abdominal discomfort at very high exposure levels. Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": null,
      "text": {
        "pt": "Não especificada (sem preocupação de segurança nas doses habituais).",
        "en": "Not specified (no safety concern at usual food levels)."
      },
      "thresholdNote": {
        "pt": "EFSA recomenda apenas atenção ao desconforto abdominal em exposições muito elevadas.",
        "en": "EFSA only noted mild abdominal discomfort at very high exposure levels."
      },
      "authority": "EFSA ANS Panel",
      "reviewYear": 2017
    },
    "hazardVsExposureVsRisk": {
      "pt": "O efeito indesejado depende da quantidade total ingerida no dia; em doses normais de alimentos é considerada segura.",
      "en": "Unwanted GI effects depend on total daily dose; at normal food levels it is considered safe."
    },
    "populationGroups": {
      "children": null,
      "pregnancy": null,
      "specificSensitivities": null
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (CE) n.º 1333/2008",
    "classification": "GENERALLY_NEUTRAL",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Re-evaluation of guar gum (E 412) as a food additive",
        "year": 2017,
        "authority": "EFSA Journal 2017;15(2):4669",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2017.4669",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e471",
    "code": "E471",
    "kind": "additive",
    "name": {
      "pt": "Mono e diglicéridos de ácidos gordos",
      "en": "Mono- and diglycerides of fatty acids"
    },
    "synonyms": [
      "e471",
      "471",
      "mono e digliceridos",
      "monogliceridos",
      "digliceridos"
    ],
    "origin": {
      "pt": "Obtido a partir de glicerol e ácidos gordos (geralmente de óleos vegetais; raramente origem animal).",
      "en": "Produced from glycerol and fatty acids (usually vegetable oils; occasionally animal fats)."
    },
    "technologicalFunction": {
      "pt": "Emulsionante",
      "en": "Emulsifier"
    },
    "whyUsed": {
      "pt": "São derivados de gorduras que ajudam o pão embalado a ficar macio e evitam que a margarina se separe. São muito comuns em alimentos industriais.",
      "en": "They are fat-derived emulsifiers that keep packaged bread soft and prevent margarine from separating. Very common in industrial foods."
    },
    "simpleExplanation": {
      "pt": "São derivados de gorduras que ajudam o pão embalado a ficar macio e evitam que a margarina se separe. São muito comuns em alimentos industriais.",
      "en": "They are fat-derived emulsifiers that keep packaged bread soft and prevent margarine from separating. Very common in industrial foods."
    },
    "kidsExplanation": {
      "pt": "Ajudam os bolos e pães de pacote a ficarem fofinhos por mais dias, mas costumam aparecer em comida muito processada.",
      "en": "They keep packaged bread and cakes soft longer, though they often signal ultra-processed foods."
    },
    "benefits": {
      "pt": "Aumenta a durabilidade da textura macia e ajuda a misturar ingredientes em pastelaria e gelados.",
      "en": "Extends soft texture shelf life and helps blend ingredients in baked goods and ice creams."
    },
    "risks": {
      "pt": "Considerado seguro pela EFSA em 2017. Estudos observacionais recentes investigam possíveis ligações entre alto consumo de emulsionantes e saúde metabólica, mas não provam causalidade.",
      "en": "Deemed safe by EFSA in 2017. Recent observational studies explore possible links between high emulsifier intake and metabolic health, though causality is not proven."
    },
    "relevantQuantities": {
      "pt": "EFSA acompanhou em 2021 recomendações de limite para impurezas (glicidol/3-MCPD) durante o fabrico. Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "EFSA followed up in 2021 on keeping manufacturing impurities (glycidol/3-MCPD) low. Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": null,
      "text": {
        "pt": "Não especificada pela EFSA para a população geral.",
        "en": "Not specified by EFSA for the general population."
      },
      "thresholdNote": {
        "pt": "EFSA acompanhou em 2021 recomendações de limite para impurezas (glicidol/3-MCPD) durante o fabrico.",
        "en": "EFSA followed up in 2021 on keeping manufacturing impurities (glycidol/3-MCPD) low."
      },
      "authority": "EFSA ANS / FAF Panel",
      "reviewYear": 2021
    },
    "hazardVsExposureVsRisk": {
      "pt": "A presença isolada de E471 não indica perigo direto; funciona sobretudo como pista de produto ultraprocessado (NOVA 4).",
      "en": "E471 alone is not a direct hazard; it mainly acts as a marker of ultra-processed food (NOVA 4)."
    },
    "populationGroups": {
      "children": null,
      "pregnancy": null,
      "specificSensitivities": null
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (CE) n.º 1333/2008",
    "classification": "GENERALLY_NEUTRAL",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Re-evaluation of mono- and diglycerides of fatty acids (E 471) as food additives",
        "year": 2017,
        "authority": "EFSA Journal 2017;15(11):5045",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2017.5045",
        "evidenceLevel": "HIGH"
      },
      {
        "title": "Food additive emulsifiers and risk of cardiovascular disease in the NutriNet-Santé cohort",
        "year": 2023,
        "authority": "BMJ / PubMed",
        "studyType": {
          "pt": "Estudo observacional de coorte",
          "en": "Observational cohort study"
        },
        "url": "https://pubmed.ncbi.nlm.nih.gov/37673430/",
        "evidenceLevel": "MODERATE"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e202",
    "code": "E202",
    "kind": "additive",
    "name": {
      "pt": "Sorbato de potássio",
      "en": "Potassium sorbate"
    },
    "synonyms": [
      "sorbato de potassio",
      "potassium sorbate",
      "e202",
      "202"
    ],
    "origin": {
      "pt": "Sal de potássio do ácido sórbico (produzido sinteticamente; o ácido sórbico ocorre naturalmente na sorveira).",
      "en": "Potassium salt of sorbic acid (synthetically produced; sorbic acid occurs naturally in rowan berries)."
    },
    "technologicalFunction": {
      "pt": "Conservante",
      "en": "Preservative"
    },
    "whyUsed": {
      "pt": "Impede o crescimento de bolores e leveduras em queijos, molhos, doces e bebidas. Ajuda a evitar desperdício alimentar.",
      "en": "Prevents mold and yeast growth in cheeses, sauces, jams, and drinks. Helps reduce food waste."
    },
    "simpleExplanation": {
      "pt": "Impede o crescimento de bolores e leveduras em queijos, molhos, doces e bebidas. Ajuda a evitar desperdício alimentar.",
      "en": "Prevents mold and yeast growth in cheeses, sauces, jams, and drinks. Helps reduce food waste."
    },
    "kidsExplanation": {
      "pt": "É um guardião contra o bolor que ajuda o queijo e os molhos a durarem mais tempo sem estragar.",
      "en": "It guards against mold so cheese and sauces stay safe to eat longer."
    },
    "benefits": {
      "pt": "Protege contra micotoxinas produzidas por bolores e prolonga a segurança alimentar.",
      "en": "Protects against mold toxins (mycotoxins) and extends food safety."
    },
    "risks": {
      "pt": "Bem tolerado dentro da dose diária aceitável. Raros casos de sensibilidade cutânea ligeira.",
      "en": "Well tolerated within the acceptable daily intake. Rare cases of mild skin sensitivity."
    },
    "relevantQuantities": {
      "pt": "Para um adulto de 70 kg equivale a cerca de 770 mg/dia; numa criança de 20 kg cerca de 220 mg/dia. Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "For a 70 kg adult that equals ~770 mg/day; for a 20 kg child ~220 mg/day. Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": 11.0,
      "text": {
        "pt": "11 mg/kg de peso corporal por dia (grupo E200–E202).",
        "en": "11 mg/kg body weight per day (group ADI E200–E202)."
      },
      "thresholdNote": {
        "pt": "Para um adulto de 70 kg equivale a cerca de 770 mg/dia; numa criança de 20 kg cerca de 220 mg/dia.",
        "en": "For a 70 kg adult that equals ~770 mg/day; for a 20 kg child ~220 mg/day."
      },
      "authority": "EFSA FAF Panel",
      "reviewYear": 2019
    },
    "hazardVsExposureVsRisk": {
      "pt": "O risco depende da ingestão total diária face ao peso corporal; raramente é ultrapassada numa dieta variada.",
      "en": "Risk depends on total daily intake relative to body weight; rarely exceeded in a varied diet."
    },
    "populationGroups": {
      "children": null,
      "pregnancy": null,
      "specificSensitivities": null
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": false,
    "regulationNote": "Regulamento (CE) n.º 1333/2008",
    "classification": "GENERALLY_NEUTRAL",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Follow-up of the re-evaluation of sorbic acid (E 200) and potassium sorbate (E 202) as food additives",
        "year": 2019,
        "authority": "EFSA Journal 2019;17(3):5625",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2019.5625",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e211",
    "code": "E211",
    "kind": "additive",
    "name": {
      "pt": "Benzoato de sódio",
      "en": "Sodium benzoate"
    },
    "synonyms": [
      "benzoato de sodio",
      "sodium benzoate",
      "e211",
      "211"
    ],
    "origin": {
      "pt": "Sal de sódio do ácido benzoico (produzido sinteticamente; ácido benzoico existe em pequenas quantidades em frutos silvestres).",
      "en": "Sodium salt of benzoic acid (synthetically produced; benzoic acid occurs naturally in small amounts in berries)."
    },
    "technologicalFunction": {
      "pt": "Conservante",
      "en": "Preservative"
    },
    "whyUsed": {
      "pt": "Conservante usado sobretudo em refrigerantes, sumos ácidos e molhos para travar bactérias e fungos. Em crianças, foi estudado junto com certos corantes.",
      "en": "Preservative mainly used in soft drinks, acidic juices, and sauces to stop bacteria and fungi. Studied alongside certain dyes in children."
    },
    "simpleExplanation": {
      "pt": "Conservante usado sobretudo em refrigerantes, sumos ácidos e molhos para travar bactérias e fungos. Em crianças, foi estudado junto com certos corantes.",
      "en": "Preservative mainly used in soft drinks, acidic juices, and sauces to stop bacteria and fungi. Studied alongside certain dyes in children."
    },
    "kidsExplanation": {
      "pt": "Mantém os refrigerantes sem bactérias, mas aparece sobretudo em bebidas que é melhor beber só de vez em quando.",
      "en": "Keeps sodas free of germs, though it mostly appears in drinks best enjoyed occasionally."
    },
    "benefits": {
      "pt": "Muito eficaz a conservar alimentos ácidos sem necessidade de refrigeração constante.",
      "en": "Very effective at preserving acidic foods without constant refrigeration."
    },
    "risks": {
      "pt": "Quando combinado com vitamina C (E300) sob calor/luz pode formar vestígios de benzeno (controlado por normas da UE). O estudo de Southampton associou misturas com corantes a maior agitação em algumas crianças.",
      "en": "When combined with vitamin C (E300) under heat/light, trace benzene can form (monitored under EU limits). The Southampton study linked mixtures with dyes to increased hyperactivity in some children."
    },
    "relevantQuantities": {
      "pt": "Para uma criança de 20 kg equivale a 100 mg/dia; refrigerantes podem aproximar-se deste valor com vários copos. Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "For a 20 kg child that equals 100 mg/day; several glasses of soda can approach this level. Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": 5.0,
      "text": {
        "pt": "5 mg/kg de peso corporal por dia (grupo E210–E213).",
        "en": "5 mg/kg body weight per day (group ADI E210–E213)."
      },
      "thresholdNote": {
        "pt": "Para uma criança de 20 kg equivale a 100 mg/dia; refrigerantes podem aproximar-se deste valor com vários copos.",
        "en": "For a 20 kg child that equals 100 mg/day; several glasses of soda can approach this level."
      },
      "authority": "EFSA ANS Panel",
      "reviewYear": 2016
    },
    "hazardVsExposureVsRisk": {
      "pt": "O perigo de benzeno é controlado por limites industriais; o risco para crianças e adultos depende do consumo frequente de refrigerantes.",
      "en": "Benzene hazard is controlled by manufacturing standards; risk depends on frequent consumption of soft drinks."
    },
    "populationGroups": {
      "children": {
        "pt": "Estudado em conjunto com corantes 'Southampton' quanto a efeitos na atenção e atividade em algumas crianças (McCann et al., 2007). Evitar excesso de refrigerantes.",
        "en": "Studied alongside 'Southampton' dyes for effects on attention and activity in some children (McCann et al., 2007). Limit soft drinks."
      },
      "pregnancy": null,
      "specificSensitivities": null
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (CE) n.º 1333/2008",
    "classification": "CONTEXTUAL_CONCERN",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Scientific Opinion on the re-evaluation of benzoic acid (E 210), sodium benzoate (E 211), potassium benzoate (E 212) and calcium benzoate (E 213)",
        "year": 2016,
        "authority": "EFSA Journal 2016;14(3):4433",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2016.4433",
        "evidenceLevel": "HIGH"
      },
      {
        "title": "Food additives and hyperactive behaviour in 3-year-old and 8/9-year-old children in the community",
        "year": 2007,
        "authority": "The Lancet / PubMed",
        "studyType": {
          "pt": "Ensaio aleatorizado controlado",
          "en": "Randomized controlled trial"
        },
        "url": "https://pubmed.ncbi.nlm.nih.gov/17825405/",
        "evidenceLevel": "MODERATE"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e250",
    "code": "E250",
    "kind": "additive",
    "name": {
      "pt": "Nitrito de sódio",
      "en": "Sodium nitrite"
    },
    "synonyms": [
      "nitrito de sodio",
      "sodium nitrite",
      "e250",
      "250",
      "nitrito"
    ],
    "origin": {
      "pt": "Sal mineral inorgânico (nitrito de sódio) produzido industrialmente.",
      "en": "Industrially produced inorganic mineral salt (sodium nitrite)."
    },
    "technologicalFunction": {
      "pt": "Conservante",
      "en": "Preservative"
    },
    "whyUsed": {
      "pt": "Usado em carnes processadas (fiambre, salsichas, chouriço) para evitar uma bactéria mortal chamada botulismo e dar cor rosada. Em excesso pode formar nitrosaminas.",
      "en": "Used in processed meats (ham, sausages, cured meats) to prevent deadly botulism bacteria and keep a pink color. Excess intake can form nitrosamines."
    },
    "simpleExplanation": {
      "pt": "Usado em carnes processadas (fiambre, salsichas, chouriço) para evitar uma bactéria mortal chamada botulismo e dar cor rosada. Em excesso pode formar nitrosaminas.",
      "en": "Used in processed meats (ham, sausages, cured meats) to prevent deadly botulism bacteria and keep a pink color. Excess intake can form nitrosamines."
    },
    "kidsExplanation": {
      "pt": "Protege o fiambre e as salsichas de bactérias más, mas como tem riscos se comermos muito, é melhor comer carnes processadas poucas vezes.",
      "en": "It protects ham and sausages from bad germs, but eating too much isn't great, so enjoy processed meats occasionally."
    },
    "benefits": {
      "pt": "Altamente eficaz contra a bactéria Clostridium botulinum em produtos curados.",
      "en": "Highly effective against Clostridium botulinum in cured meat products."
    },
    "risks": {
      "pt": "A EFSA confirmou em 2023 que certas nitrosaminas formadas a partir de nitritos aumentam o risco de cancro. A IARC classifica a carne processada como carcinogénica (Grupo 1).",
      "en": "EFSA confirmed in 2023 that certain nitrosamines formed from nitrites raise cancer risk. IARC classifies processed meat as carcinogenic (Group 1)."
    },
    "relevantQuantities": {
      "pt": "Dose muito baixa: para um adulto de 70 kg equivale a 4,9 mg/dia; crianças atingem o limite mais facilmente com charcutaria diária. Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "Very low limit: 4.9 mg/day for a 70 kg adult; children can approach this easily with daily deli meats. Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": 0.07,
      "text": {
        "pt": "0,07 mg/kg de peso corporal por dia (expresso em ião nitrito).",
        "en": "0.07 mg/kg body weight per day (expressed as nitrite ion)."
      },
      "thresholdNote": {
        "pt": "Dose muito baixa: para um adulto de 70 kg equivale a 4,9 mg/dia; crianças atingem o limite mais facilmente com charcutaria diária.",
        "en": "Very low limit: 4.9 mg/day for a 70 kg adult; children can approach this easily with daily deli meats."
      },
      "authority": "EFSA ANS / CONTAM",
      "reviewYear": 2023
    },
    "hazardVsExposureVsRisk": {
      "pt": "O perigo existe quando nitritos reagem com proteínas (especialmente em altas temperaturas). O risco aumenta com o consumo diário/elevado de carnes processadas.",
      "en": "Hazard arises when nitrites react with proteins (especially at high heat). Risk increases with frequent consumption of processed meats."
    },
    "populationGroups": {
      "children": {
        "pt": "DGS e EFSA aconselham moderar fortemente o consumo de carnes processadas (fiambre, salsichas) na infância.",
        "en": "DGS and EFSA advise strongly moderating processed meat intake in childhood."
      },
      "pregnancy": {
        "pt": "Na gravidez, limitar carnes processadas; produtos não cozinhados ou curados a frio têm também risco microbiológico (Listeria/Toxoplasma — DGS).",
        "en": "During pregnancy, limit processed meats; cold-cured/uncooked meats also carry microbiological risks (Listeria/Toxoplasma — DGS)."
      },
      "specificSensitivities": null
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": false,
    "regulationNote": "Regulamento (CE) n.º 1333/2008 (limites máximos reduzidos pela UE em 2023)",
    "classification": "CONTEXTUAL_CONCERN",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Risk assessment of N-nitrosamines in food",
        "year": 2023,
        "authority": "EFSA Journal 2023;21(3):e07884",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2023.7884",
        "evidenceLevel": "HIGH"
      },
      {
        "title": "Re-evaluation of potassium nitrite (E 249) and sodium nitrite (E 250) as food additives",
        "year": 2017,
        "authority": "EFSA Journal 2017;15(6):4786",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2017.4786",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e220",
    "code": "E220",
    "kind": "additive",
    "name": {
      "pt": "Dióxido de enxofre",
      "en": "Sulphur dioxide"
    },
    "synonyms": [
      "dioxido de enxofre",
      "sulfito",
      "sulfitos",
      "sulphur dioxide",
      "sulfur dioxide",
      "e220",
      "220"
    ],
    "origin": {
      "pt": "Gás inorgânico (dióxido de enxofre) usado como conservante e antioxidante.",
      "en": "Inorganic gas (sulphur dioxide) used as a preservative and antioxidant."
    },
    "technologicalFunction": {
      "pt": "Conservante e antioxidante",
      "en": "Preservative and antioxidant"
    },
    "whyUsed": {
      "pt": "Impede que frutos secos, vinhos e sumos escureçam ou ganhem bolor. É um alergénio obrigatório a destacar no rótulo acima de 10 mg/kg.",
      "en": "Prevents dried fruits, wines, and juices from browning or molding. It is a mandatory allergen to highlight on labels above 10 mg/kg."
    },
    "simpleExplanation": {
      "pt": "Impede que frutos secos, vinhos e sumos escureçam ou ganhem bolor. É um alergénio obrigatório a destacar no rótulo acima de 10 mg/kg.",
      "en": "Prevents dried fruits, wines, and juices from browning or molding. It is a mandatory allergen to highlight on labels above 10 mg/kg."
    },
    "kidsExplanation": {
      "pt": "Evita que a fruta seca fique castanha, mas algumas pessoas (sobretudo com asma) podem sentir alergia ou tosse.",
      "en": "Keeps dried fruit from turning brown, though some people (especially with asthma) may react to it."
    },
    "benefits": {
      "pt": "Conservação muito eficaz de frutos secos e bebidas fermentadas.",
      "en": "Very effective preservation of dried fruits and fermented drinks."
    },
    "risks": {
      "pt": "Pode desencadear reações de hipersensibilidade ou broncospasmo em pessoas asmáticas sensíveis. Em 2022 a EFSA baixou a margem de referência por precaução.",
      "en": "Can trigger hypersensitivity or bronchospasm in sensitive asthmatics. In 2022 EFSA lowered its safety reference level as a precaution."
    },
    "relevantQuantities": {
      "pt": "Rotulagem obrigatória como alergénio quando > 10 mg/kg ou 10 mg/l (Regulamento UE 1169/2011). Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "Mandatory allergen labeling when > 10 mg/kg or 10 mg/L (EU Regulation 1169/2011). Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": 0.7,
      "text": {
        "pt": "0,7 mg/kg de peso corporal por dia (IDA temporária revista pela EFSA em 2022 como margem de exposição).",
        "en": "0.7 mg/kg body weight per day (historical ADI; EFSA moved to Margin of Exposure in 2022)."
      },
      "thresholdNote": {
        "pt": "Rotulagem obrigatória como alergénio quando > 10 mg/kg ou 10 mg/l (Regulamento UE 1169/2011).",
        "en": "Mandatory allergen labeling when > 10 mg/kg or 10 mg/L (EU Regulation 1169/2011)."
      },
      "authority": "EFSA FAF Panel",
      "reviewYear": 2022
    },
    "hazardVsExposureVsRisk": {
      "pt": "Para pessoas sensíveis aos sulfitos ou com asma, o risco começa em doses baixas; na população geral, o risco depende do consumo cumulativo.",
      "en": "For sulphite-sensitive or asthmatic individuals, risk starts at low doses; in the general population, risk depends on cumulative intake."
    },
    "populationGroups": {
      "children": {
        "pt": "Atenção especial em crianças com asma ou sensibilidade a sulfitos.",
        "en": "Special caution for children with asthma or sulphite sensitivity."
      },
      "pregnancy": null,
      "specificSensitivities": {
        "pt": "Alergénio de declaração obrigatória acima de 10 mg/kg ou 10 mg/L. Pode desencadear broncoespasmo em pessoas com asma sensível a sulfitos.",
        "en": "Mandatory allergen above 10 mg/kg or 10 mg/L. May trigger bronchospasm in sulphite-sensitive asthma."
      }
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": false,
    "regulationNote": "Regulamento (UE) n.º 1169/2011 (alergénio) e Regulamento (CE) n.º 1333/2008",
    "classification": "CONTEXTUAL_CONCERN",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Follow-up of the re-evaluation of sulfur dioxide (E 220)–potassium metabisulfite (E 228) as food additives",
        "year": 2022,
        "authority": "EFSA Journal 2022;20(11):e07594",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2022.7594",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e102",
    "code": "E102",
    "kind": "additive",
    "name": {
      "pt": "Tartrazina",
      "en": "Tartrazine"
    },
    "synonyms": [
      "tartrazina",
      "tartrazine",
      "e102",
      "102",
      "amarelo 5",
      "yellow 5"
    ],
    "origin": {
      "pt": "Corante azo sintético (tartrazina).",
      "en": "Synthetic azo dye (tartrazine)."
    },
    "technologicalFunction": {
      "pt": "Corante alimentar sintético",
      "en": "Synthetic food dye"
    },
    "whyUsed": {
      "pt": "É um corante amarelo forte usado em gomas, doces e refrigerantes apenas para dar cor. Na UE exige aviso obrigatório sobre atividade em crianças.",
      "en": "A bright yellow dye used in candies, sweets, and soft drinks purely for color. Requires a mandatory EU label warning on activity in children."
    },
    "simpleExplanation": {
      "pt": "É um corante amarelo forte usado em gomas, doces e refrigerantes apenas para dar cor. Na UE exige aviso obrigatório sobre atividade em crianças.",
      "en": "A bright yellow dye used in candies, sweets, and soft drinks purely for color. Requires a mandatory EU label warning on activity in children."
    },
    "kidsExplanation": {
      "pt": "É uma tinta amarela para comida ficar bonita, mas pode deixar algumas crianças mais agitadas. Não é preciso na comida!",
      "en": "It is a bright yellow food paint just for looks, and it can make some kids extra restless."
    },
    "benefits": {
      "pt": "Apenas estético — não acrescenta sabor nem valor nutricional.",
      "en": "Purely cosmetic — adds no flavor or nutritional value."
    },
    "risks": {
      "pt": "Integrante dos '6 de Southampton'. Pode afetar negativamente a atividade e a atenção das crianças (aviso legal UE obrigatório).",
      "en": "One of the 'Southampton Six'. May have an adverse effect on activity and attention in children (mandatory EU label warning)."
    },
    "relevantQuantities": {
      "pt": "No rótulo exige a frase: 'Pode causar efeitos negativos na atividade e na atenção das crianças.' Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "Label must state: 'May have an adverse effect on activity and attention in children.' Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": 7.5,
      "text": {
        "pt": "7,5 mg/kg de peso corporal por dia.",
        "en": "7.5 mg/kg body weight per day."
      },
      "thresholdNote": {
        "pt": "No rótulo exige a frase: 'Pode causar efeitos negativos na atividade e na atenção das crianças.'",
        "en": "Label must state: 'May have an adverse effect on activity and attention in children.'"
      },
      "authority": "EFSA ANS Panel",
      "reviewYear": 2009
    },
    "hazardVsExposureVsRisk": {
      "pt": "O efeito comportamental varia entre indivíduos e tem evidência moderada. Como não é essencial, é fácil de evitar.",
      "en": "Behavioral effects vary between individuals and carry moderate evidence. Since it is cosmetic, it is easy to avoid."
    },
    "populationGroups": {
      "children": {
        "pt": "Corante 'Southampton 6': aviso obrigatório na UE — pode afetar a atividade e a atenção das crianças (Regulamento CE 1333/2008).",
        "en": "'Southampton 6' dye: mandatory EU warning — may affect activity and attention in children (Regulation EC 1333/2008)."
      },
      "pregnancy": null,
      "specificSensitivities": null
    },
    "isSouthamptonSix": true,
    "isSweetener": false,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (CE) n.º 1333/2008 — Anexo V (aviso obrigatório)",
    "classification": "CONTEXTUAL_CONCERN",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Scientific Opinion on the re-evaluation Tartrazine (E 102)",
        "year": 2009,
        "authority": "EFSA Journal 2009;7(11):1331",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2009.1331",
        "evidenceLevel": "HIGH"
      },
      {
        "title": "Food additives and hyperactive behaviour in 3-year-old and 8/9-year-old children",
        "year": 2007,
        "authority": "The Lancet / PubMed",
        "studyType": {
          "pt": "Ensaio aleatorizado controlado",
          "en": "Randomized controlled trial"
        },
        "url": "https://pubmed.ncbi.nlm.nih.gov/17825405/",
        "evidenceLevel": "MODERATE"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e129",
    "code": "E129",
    "kind": "additive",
    "name": {
      "pt": "Vermelho allura AC",
      "en": "Allura Red AC"
    },
    "synonyms": [
      "vermelho allura",
      "allura red",
      "e129",
      "129",
      "red 40"
    ],
    "origin": {
      "pt": "Corante azo sintético (vermelho allura AC).",
      "en": "Synthetic azo dye (allura red AC)."
    },
    "technologicalFunction": {
      "pt": "Corante alimentar sintético",
      "en": "Synthetic food dye"
    },
    "whyUsed": {
      "pt": "Dá uma cor vermelha viva a doces, gelados e bebidas açucaradas. Faz parte dos corantes com aviso legal para crianças na União Europeia.",
      "en": "Gives a vivid red color to candies, ice creams, and sugary drinks. Part of the dyes with a mandatory EU warning for children."
    },
    "simpleExplanation": {
      "pt": "Dá uma cor vermelha viva a doces, gelados e bebidas açucaradas. Faz parte dos corantes com aviso legal para crianças na União Europeia.",
      "en": "Gives a vivid red color to candies, ice creams, and sugary drinks. Part of the dyes with a mandatory EU warning for children."
    },
    "kidsExplanation": {
      "pt": "É uma tinta vermelha para doces e refrigerantes. Como pode agitar algumas crianças, melhor escolher cores naturais!",
      "en": "It is a bright red dye for sweets and sodas. Because it can make some kids restless, natural colors are better!"
    },
    "benefits": {
      "pt": "Apenas estético — não traz benefícios nutricionais.",
      "en": "Purely aesthetic — provides no nutritional benefits."
    },
    "risks": {
      "pt": "Integrante dos '6 de Southampton'. Pode causar efeitos negativos na atividade e atenção em algumas crianças.",
      "en": "Part of the 'Southampton Six'. May affect activity and attention in some children."
    },
    "relevantQuantities": {
      "pt": "Exige aviso obrigatório no rótulo sobre atividade e atenção em crianças (Anexo V). Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "Requires mandatory label warning on activity and attention in children (Annex V). Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": 7.0,
      "text": {
        "pt": "7 mg/kg de peso corporal por dia.",
        "en": "7 mg/kg body weight per day."
      },
      "thresholdNote": {
        "pt": "Exige aviso obrigatório no rótulo sobre atividade e atenção em crianças (Anexo V).",
        "en": "Requires mandatory label warning on activity and attention in children (Annex V)."
      },
      "authority": "EFSA ANS Panel",
      "reviewYear": 2009
    },
    "hazardVsExposureVsRisk": {
      "pt": "Dentro da IDA não apresenta toxicidade aguda, mas o aviso preventivo aplica-se a todas as crianças na UE.",
      "en": "Within ADI it shows no acute toxicity, yet the precautionary warning applies across the EU for children."
    },
    "populationGroups": {
      "children": {
        "pt": "Corante 'Southampton 6': aviso obrigatório na UE — pode afetar a atividade e atenção das crianças.",
        "en": "'Southampton 6' dye: mandatory EU warning — may affect activity and attention in children."
      },
      "pregnancy": null,
      "specificSensitivities": null
    },
    "isSouthamptonSix": true,
    "isSweetener": false,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (CE) n.º 1333/2008 — Anexo V",
    "classification": "CONTEXTUAL_CONCERN",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Scientific Opinion on the re-evaluation of Allura Red AC (E 129) as a food additive",
        "year": 2009,
        "authority": "EFSA Journal 2009;7(11):1327",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2009.1327",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e110",
    "code": "E110",
    "kind": "additive",
    "name": {
      "pt": "Amarelo sunset FCF",
      "en": "Sunset Yellow FCF"
    },
    "synonyms": [
      "amarelo sunset",
      "amarelo sol",
      "sunset yellow",
      "e110",
      "110"
    ],
    "origin": {
      "pt": "Corante azo sintético (amarelo-sol FCF).",
      "en": "Synthetic azo dye (sunset yellow FCF)."
    },
    "technologicalFunction": {
      "pt": "Corante alimentar sintético",
      "en": "Synthetic food dye"
    },
    "whyUsed": {
      "pt": "Corante laranja-amarelado usado em refrigerantes, gelados e gomas. A União Europeia exige aviso sobre efeitos na atenção das crianças.",
      "en": "Yellow-orange dye used in soft drinks, ice cream, and gummies. The EU requires a warning about attention effects in children."
    },
    "simpleExplanation": {
      "pt": "Corante laranja-amarelado usado em refrigerantes, gelados e gomas. A União Europeia exige aviso sobre efeitos na atenção das crianças.",
      "en": "Yellow-orange dye used in soft drinks, ice cream, and gummies. The EU requires a warning about attention effects in children."
    },
    "kidsExplanation": {
      "pt": "É uma tinta cor-de-laranja usada em doces que pode deixar algumas crianças mais irrequietas.",
      "en": "It is an orange dye used in sweets that can make some kids feel extra restless."
    },
    "benefits": {
      "pt": "Apenas estético — substitui a cor natural da fruta.",
      "en": "Purely cosmetic — imitates natural fruit color."
    },
    "risks": {
      "pt": "Integrante dos '6 de Southampton'. EFSA fixou uma IDA mais baixa (4 mg/kg/dia) em 2014.",
      "en": "One of the 'Southampton Six'. EFSA established a lower ADI of 4 mg/kg/day in 2014."
    },
    "relevantQuantities": {
      "pt": "Para uma criança de 20 kg equivale a 80 mg/dia; exige aviso no rótulo (Anexo V). Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "For a 20 kg child that equals 80 mg/day; requires label warning (Annex V). Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": 4.0,
      "text": {
        "pt": "4 mg/kg de peso corporal por dia.",
        "en": "4 mg/kg body weight per day."
      },
      "thresholdNote": {
        "pt": "Para uma criança de 20 kg equivale a 80 mg/dia; exige aviso no rótulo (Anexo V).",
        "en": "For a 20 kg child that equals 80 mg/day; requires label warning (Annex V)."
      },
      "authority": "EFSA ANS Panel",
      "reviewYear": 2014
    },
    "hazardVsExposureVsRisk": {
      "pt": "Crianças que consomem regularmente bebidas e doces coloridos têm maior probabilidade de se aproximar da IDA.",
      "en": "Children who regularly consume colored drinks and sweets are more likely to approach the ADI."
    },
    "populationGroups": {
      "children": {
        "pt": "Corante 'Southampton 6': aviso obrigatório na UE — pode afetar a atividade e atenção das crianças.",
        "en": "'Southampton 6' dye: mandatory EU warning — may affect activity and attention in children."
      },
      "pregnancy": null,
      "specificSensitivities": null
    },
    "isSouthamptonSix": true,
    "isSweetener": false,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (CE) n.º 1333/2008 — Anexo V",
    "classification": "CONTEXTUAL_CONCERN",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Reconsideration of the temporary ADI and refined exposure assessment for Sunset Yellow FCF (E 110)",
        "year": 2014,
        "authority": "EFSA Journal 2014;12(7):3765",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2014.3765",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e120",
    "code": "E120",
    "kind": "additive",
    "name": {
      "pt": "Cochonilha / Ácido carmínico",
      "en": "Cochineal / Carminic acid"
    },
    "synonyms": [
      "cochonilha",
      "acido carminico",
      "carmim",
      "cochineal",
      "carmine",
      "e120",
      "120"
    ],
    "origin": {
      "pt": "Corante natural de origem animal extraído do inseto cochonilha (Dactylopius coccus).",
      "en": "Natural animal-derived dye extracted from cochineal insects (Dactylopius coccus)."
    },
    "technologicalFunction": {
      "pt": "Corante natural de origem animal",
      "en": "Natural animal-derived food dye"
    },
    "whyUsed": {
      "pt": "É um corante vermelho natural extraído de pequenos insetos (cochonilha). Não é adequado para dietas vegan ou vegetarianas.",
      "en": "A natural red dye extracted from small scale insects (cochineal). Not suitable for vegan or vegetarian diets."
    },
    "simpleExplanation": {
      "pt": "É um corante vermelho natural extraído de pequenos insetos (cochonilha). Não é adequado para dietas vegan ou vegetarianas.",
      "en": "A natural red dye extracted from small scale insects (cochineal). Not suitable for vegan or vegetarian diets."
    },
    "kidsExplanation": {
      "pt": "É uma cor vermelha retirada de um inseto pequenino. Para quem não come animais, é bom evitar!",
      "en": "It is a red color made from tiny insects. Avoid if you eat vegetarian or vegan!"
    },
    "benefits": {
      "pt": "Alternativa natural estável aos corantes sintéticos vermelhos.",
      "en": "Stable natural alternative to synthetic red dyes."
    },
    "risks": {
      "pt": "Raramente pode causar reações alérgicas em pessoas sensíveis às proteínas residuais do inseto.",
      "en": "Rarely can trigger allergic reactions in people sensitive to residual insect proteins."
    },
    "relevantQuantities": {
      "pt": "EFSA reavaliou em 2015 mantendo a IDA baseada no ácido carmínico. Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "EFSA re-evaluated in 2015 keeping the ADI based on carminic acid. Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": 2.5,
      "text": {
        "pt": "2,5 mg de ácido carmínico/kg de peso corporal por dia.",
        "en": "2.5 mg carminic acid/kg body weight per day."
      },
      "thresholdNote": {
        "pt": "EFSA reavaliou em 2015 mantendo a IDA baseada no ácido carmínico.",
        "en": "EFSA re-evaluated in 2015 keeping the ADI based on carminic acid."
      },
      "authority": "EFSA ANS Panel",
      "reviewYear": 2015
    },
    "hazardVsExposureVsRisk": {
      "pt": "Segurança geral elevada dentro da IDA; o risco relevante é alergia rara e restrição alimentar ética/religiosa.",
      "en": "Generally safe within the ADI; main issues are rare allergies and vegetarian/vegan dietary restrictions."
    },
    "populationGroups": {
      "children": null,
      "pregnancy": null,
      "specificSensitivities": {
        "pt": "Não adequado a dietas vegetarianas ou veganas. Casos raros de reações alérgicas reportados.",
        "en": "Not suitable for vegetarian or vegan diets. Rare allergic reactions have been reported."
      }
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (CE) n.º 1333/2008",
    "classification": "GENERALLY_NEUTRAL",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Scientific Opinion on the re-evaluation of cochineal, carminic acid, carmines (E 120) as a food additive",
        "year": 2015,
        "authority": "EFSA Journal 2015;13(11):4288",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2015.4288",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e150d",
    "code": "E150d",
    "kind": "additive",
    "name": {
      "pt": "Caramelo de sulfito de amónia",
      "en": "Sulphite ammonia caramel"
    },
    "synonyms": [
      "e150d",
      "150d",
      "caramelo de sulfito",
      "caramel iv"
    ],
    "origin": {
      "pt": "Caramelo obtido por aquecimento de açúcares com compostos de sulfito e amónio.",
      "en": "Caramel produced by heating sugars with sulphite and ammonium compounds."
    },
    "technologicalFunction": {
      "pt": "Corante",
      "en": "Food color"
    },
    "whyUsed": {
      "pt": "É o corante castanho usado em refrigerantes de cola e alguns molhos industriais. Não é o mesmo que açúcar derretido em casa.",
      "en": "It is the brown color used in cola soft drinks and some industrial sauces. It is not the same as homemade caramelized sugar."
    },
    "simpleExplanation": {
      "pt": "É o corante castanho usado em refrigerantes de cola e alguns molhos industriais. Não é o mesmo que açúcar derretido em casa.",
      "en": "It is the brown color used in cola soft drinks and some industrial sauces. It is not the same as homemade caramelized sugar."
    },
    "kidsExplanation": {
      "pt": "É o que deixa os refrigerantes castanhos, mas não é caramelo caseiro de bolo.",
      "en": "It turns cola drinks brown, though it is not the homemade caramel used on desserts."
    },
    "benefits": {
      "pt": "Apenas estético — confere cor castanha escura estável em bebidas ácidas.",
      "en": "Purely aesthetic — gives stable dark brown color in acidic drinks."
    },
    "risks": {
      "pt": "Pode conter vestígios de 4-MEI, composto monitorizado pela EFSA. Aparece sobretudo em bebidas açucaradas ou com adoçantes (NOVA 4).",
      "en": "May contain trace amounts of 4-MEI, monitored by EFSA. Appears mainly in sugary or artificially sweetened drinks (NOVA 4)."
    },
    "relevantQuantities": {
      "pt": "EFSA recomenda reduzir a exposição ao subproduto 4-MEI sempre que tecnologicamente possível. Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "EFSA recommends keeping the by-product 4-MEI as low as technologically feasible. Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": 100.0,
      "text": {
        "pt": "100 mg/kg de peso corporal por dia (dentro da IDA de grupo de 300 mg/kg para E150a-d).",
        "en": "100 mg/kg body weight per day (within the 300 mg/kg group ADI for E150a-d)."
      },
      "thresholdNote": {
        "pt": "EFSA recomenda reduzir a exposição ao subproduto 4-MEI sempre que tecnologicamente possível.",
        "en": "EFSA recommends keeping the by-product 4-MEI as low as technologically feasible."
      },
      "authority": "EFSA ANS Panel",
      "reviewYear": 2011
    },
    "hazardVsExposureVsRisk": {
      "pt": "A EFSA exige manter o 4-MEI o mais baixo possível; dentro da IDA o risco é baixo, mas o consumo elevado de colas é desaconselhado.",
      "en": "EFSA advises keeping 4-MEI as low as achievable; within ADI risk is low, though heavy cola intake is discouraged."
    },
    "populationGroups": {
      "children": {
        "pt": "Habitualmente presente em refrigerantes de cola com açúcar ou cafeína — limitar nas crianças (DGS).",
        "en": "Typically found in cola drinks containing sugar or caffeine — limit in children (DGS)."
      },
      "pregnancy": null,
      "specificSensitivities": null
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (CE) n.º 1333/2008",
    "classification": "CONTEXTUAL_CONCERN",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Scientific Opinion on the re-evaluation of caramel colours (E 150 a,b,c,d) as food additives",
        "year": 2011,
        "authority": "EFSA Journal 2011;9(3):2004",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2011.2004",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e951",
    "code": "E951",
    "kind": "additive",
    "name": {
      "pt": "Aspartamo",
      "en": "Aspartame"
    },
    "synonyms": [
      "aspartamo",
      "aspartame",
      "e951",
      "951"
    ],
    "origin": {
      "pt": "Edulcorante intenso sintético composto por dois aminoácidos (fenilalanina e ácido aspártico).",
      "en": "Synthetic intense sweetener composed of two amino acids (phenylalanine and aspartic acid)."
    },
    "technologicalFunction": {
      "pt": "Edulcorante (adoçante)",
      "en": "Sweetener"
    },
    "whyUsed": {
      "pt": "É um adoçante cerca de 200 vezes mais doce que o açúcar, quase sem calorias. Deve ser evitado por pessoas com fenilcetonúria (PKU).",
      "en": "A sweetener roughly 200 times sweeter than sugar with almost no calories. Must be avoided by people with phenylketonuria (PKU)."
    },
    "simpleExplanation": {
      "pt": "É um adoçante cerca de 200 vezes mais doce que o açúcar, quase sem calorias. Deve ser evitado por pessoas com fenilcetonúria (PKU).",
      "en": "A sweetener roughly 200 times sweeter than sugar with almost no calories. Must be avoided by people with phenylketonuria (PKU)."
    },
    "kidsExplanation": {
      "pt": "É um pó muito doce que substitui o açúcar, mas as crianças não precisam de bebidas com adoçantes no dia a dia.",
      "en": "It is a super-sweet sugar substitute, but kids are better off with water instead of diet drinks."
    },
    "benefits": {
      "pt": "Reduz açúcar e calorias em bebidas para adultos que querem substituir refrigerantes açucarados.",
      "en": "Reduces sugar and calories for adults transitioning away from sugary drinks."
    },
    "risks": {
      "pt": "Em 2023 a OMS/IARC classificou o aspartamo como 'possivelmente carcinogénico' (Grupo 2B, evidência limitada), mantendo a JECFA a IDA de 40 mg/kg/dia. A OMS também não recomenda adoçantes para controlo de peso a longo prazo.",
      "en": "In 2023 WHO/IARC classified aspartame as 'possibly carcinogenic' (Group 2B, limited evidence), while JECFA reaffirmed the 40 mg/kg/day ADI. WHO also advises against non-sugar sweeteners for long-term weight control."
    },
    "relevantQuantities": {
      "pt": "Não se aplica a pessoas com fenilcetonúria (PKU) — rótulo deve indicar 'contém uma fonte de fenilalanina'. Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "Not safe for people with PKU — label must state 'contains a source of phenylalanine'. Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": 40.0,
      "text": {
        "pt": "40 mg/kg de peso corporal por dia.",
        "en": "40 mg/kg body weight per day."
      },
      "thresholdNote": {
        "pt": "Não se aplica a pessoas com fenilcetonúria (PKU) — rótulo deve indicar 'contém uma fonte de fenilalanina'.",
        "en": "Not safe for people with PKU — label must state 'contains a source of phenylalanine'."
      },
      "authority": "EFSA (2013) / WHO JECFA (2023)",
      "reviewYear": 2023
    },
    "hazardVsExposureVsRisk": {
      "pt": "Exemplo clássico: a IARC avalia perigo (possibilidade em abstrato); a EFSA/JECFA avalia risco (dose real). Para um adulto de 70 kg, a IDA corresponde a cerca de 9–14 latas de refrigerante light por dia.",
      "en": "Classic example: IARC evaluates hazard (theoretical potential); EFSA/JECFA evaluates risk (real dose). For a 70 kg adult, ADI equals ~9–14 cans of diet soda per day."
    },
    "populationGroups": {
      "children": {
        "pt": "Evitar refrigerantes e alimentos com adoçantes em crianças pequenas; prefere água e fruta inteira (DGS / OMS).",
        "en": "Avoid sweetened diet drinks and foods for young children; prefer water and whole fruit (DGS / WHO)."
      },
      "pregnancy": {
        "pt": "A DGS recomenda moderação no uso de edulcorantes na gravidez e amamentação; seguro apenas abaixo da IDA (EFSA), exceto em PKU.",
        "en": "DGS recommends moderation with sweeteners during pregnancy and breastfeeding; safe only below ADI (EFSA), except in PKU."
      },
      "specificSensitivities": {
        "pt": "Contraindicado em pessoas com fenilcetonúria (PKU) — o rótulo deve avisar 'Contém uma fonte de fenilalanina'.",
        "en": "Contraindicated in phenylketonuria (PKU) — labels must state 'Contains a source of phenylalanine'."
      }
    },
    "isSouthamptonSix": false,
    "isSweetener": true,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (CE) n.º 1333/2008 e Regulamento (UE) n.º 1169/2011 (aviso fenilalanina)",
    "classification": "CONTEXTUAL_CONCERN",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Scientific Opinion on the re-evaluation of aspartame (E 951) as a food additive",
        "year": 2013,
        "authority": "EFSA Journal 2013;11(12):3496",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2013.3496",
        "evidenceLevel": "HIGH"
      },
      {
        "title": "Aspartame hazard and risk assessment results released",
        "year": 2023,
        "authority": "WHO / IARC / JECFA",
        "studyType": {
          "pt": "Avaliação conjunta OMS",
          "en": "Joint WHO assessment"
        },
        "url": "https://www.who.int/news/item/14-07-2023-aspartame-hazard-and-risk-assessment-results-released",
        "evidenceLevel": "MODERATE"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e950",
    "code": "E950",
    "kind": "additive",
    "name": {
      "pt": "Acessulfame K",
      "en": "Acesulfame K"
    },
    "synonyms": [
      "acessulfame k",
      "acessulfame-k",
      "acesulfame k",
      "e950",
      "950"
    ],
    "origin": {
      "pt": "Edulcorante intenso sintético (acessulfame de potássio).",
      "en": "Synthetic intense sweetener (acesulfame potassium)."
    },
    "technologicalFunction": {
      "pt": "Edulcorante (adoçante)",
      "en": "Sweetener"
    },
    "whyUsed": {
      "pt": "Adoçante sem calorias usado muitas vezes em conjunto com aspartamo ou sucralose em bebidas zero e iogurtes magros.",
      "en": "Zero-calorie sweetener often paired with aspartame or sucralose in zero-sugar drinks and light yogurts."
    },
    "simpleExplanation": {
      "pt": "Adoçante sem calorias usado muitas vezes em conjunto com aspartamo ou sucralose em bebidas zero e iogurtes magros.",
      "en": "Zero-calorie sweetener often paired with aspartame or sucralose in zero-sugar drinks and light yogurts."
    },
    "kidsExplanation": {
      "pt": "É um adoçante artificial que engana a língua para parecer açúcar. Água é sempre melhor escolha para crianças!",
      "en": "An artificial sweetener that tastes like sugar. Water is always the best choice for kids!"
    },
    "benefits": {
      "pt": "Ajuda a reduzir açúcar e calorias em bebidas destinadas a adultos.",
      "en": "Helps lower sugar and calories in drinks aimed at adults."
    },
    "risks": {
      "pt": "A OMS (2023) desaconselha adoçantes sem açúcar para perda de peso duradoura e alerta para possíveis associações observacionais a longo prazo.",
      "en": "WHO (2023) advises against non-sugar sweeteners for long-term weight control and notes possible observational associations."
    },
    "relevantQuantities": {
      "pt": "No Nutri-Score 2023 para bebidas, a presença de edulcorantes penaliza automaticamente a nota. Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "Under Nutri-Score 2023 for beverages, sweeteners automatically add penalty points. Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": 9.0,
      "text": {
        "pt": "9 mg/kg de peso corporal por dia (SCF UE).",
        "en": "9 mg/kg body weight per day (EU SCF)."
      },
      "thresholdNote": {
        "pt": "No Nutri-Score 2023 para bebidas, a presença de edulcorantes penaliza automaticamente a nota.",
        "en": "Under Nutri-Score 2023 for beverages, sweeteners automatically add penalty points."
      },
      "authority": "SCF / EFSA",
      "reviewYear": 2000
    },
    "hazardVsExposureVsRisk": {
      "pt": "Autorizado e considerado seguro abaixo da IDA; o risco está ligado sobretudo ao consumo excessivo e hábito por sabores muito doces.",
      "en": "Approved and considered safe below the ADI; risk relates mainly to high intake and reinforcing a strong sweet tooth."
    },
    "populationGroups": {
      "children": {
        "pt": "Bebidas com adoçantes não são recomendadas para crianças (DGS / OMS 2023).",
        "en": "Sweetened diet drinks are not recommended for children (DGS / WHO 2023)."
      },
      "pregnancy": {
        "pt": "Usar com moderação durante a gravidez e amamentação (DGS).",
        "en": "Use in moderation during pregnancy and breastfeeding (DGS)."
      },
      "specificSensitivities": null
    },
    "isSouthamptonSix": false,
    "isSweetener": true,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (CE) n.º 1333/2008",
    "classification": "GENERALLY_NEUTRAL",
    "evidenceLevel": "MODERATE",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Use of non-sugar sweeteners: WHO guideline",
        "year": 2023,
        "authority": "WHO (2023)",
        "studyType": {
          "pt": "Norma / Revisão sistemática",
          "en": "Guideline / Systematic review"
        },
        "url": "https://www.who.int/publications/i/item/9789240073616",
        "evidenceLevel": "MODERATE"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e955",
    "code": "E955",
    "kind": "additive",
    "name": {
      "pt": "Sucralose",
      "en": "Sucralose"
    },
    "synonyms": [
      "sucralose",
      "e955",
      "955"
    ],
    "origin": {
      "pt": "Edulcorante intenso sintético obtido por cloração seletiva da sacarose.",
      "en": "Synthetic intense sweetener derived by selective chlorination of sucrose."
    },
    "technologicalFunction": {
      "pt": "Edulcorante (adoçante)",
      "en": "Sweetener"
    },
    "whyUsed": {
      "pt": "É um adoçante cerca de 600 vezes mais doce que o açúcar, estável ao calor. Muito usado em bebidas zero, barras proteicas e iogurtes.",
      "en": "A sweetener about 600 times sweeter than sugar and heat-stable. Widely used in zero-sugar drinks, protein bars, and yogurts."
    },
    "simpleExplanation": {
      "pt": "É um adoçante cerca de 600 vezes mais doce que o açúcar, estável ao calor. Muito usado em bebidas zero, barras proteicas e iogurtes.",
      "en": "A sweetener about 600 times sweeter than sugar and heat-stable. Widely used in zero-sugar drinks, protein bars, and yogurts."
    },
    "kidsExplanation": {
      "pt": "É muito mais doce do que açúcar normal. Nas crianças, vale mais evitar adoçantes no dia a dia.",
      "en": "It is far sweeter than normal sugar. For kids, it is best to avoid sweeteners day to day."
    },
    "benefits": {
      "pt": "Não provoca cáries nem sobe diretamente a glicemia em adultos com diabetes.",
      "en": "Does not cause cavities or directly spike blood glucose in adults with diabetes."
    },
    "risks": {
      "pt": "A evidência sobre efeitos na microbiota intestinal em humanos é mista e fraca/moderada. OMS (2023) recomenda moderação.",
      "en": "Evidence on gut microbiota effects in humans is mixed (weak/moderate). WHO (2023) recommends moderation."
    },
    "relevantQuantities": {
      "pt": "Equivale a cerca de 1050 mg/dia para um adulto de 70 kg (muito acima do consumo habitual). Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "Equals ~1050 mg/day for a 70 kg adult (well above typical consumption). Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": 15.0,
      "text": {
        "pt": "15 mg/kg de peso corporal por dia.",
        "en": "15 mg/kg body weight per day."
      },
      "thresholdNote": {
        "pt": "Equivale a cerca de 1050 mg/dia para um adulto de 70 kg (muito acima do consumo habitual).",
        "en": "Equals ~1050 mg/day for a 70 kg adult (well above typical consumption)."
      },
      "authority": "SCF / EFSA",
      "reviewYear": 2000
    },
    "hazardVsExposureVsRisk": {
      "pt": "Seguro dentro da IDA diária. A incerteza científica prende-se com consumo frequente e aquecimento industrial extremo.",
      "en": "Safe within daily ADI. Scientific questions focus on frequent intake and extreme industrial heating."
    },
    "populationGroups": {
      "children": {
        "pt": "Evitar consumo habitual de alimentos e bebidas com adoçantes em crianças (OMS 2023 / DGS).",
        "en": "Avoid habitual intake of sweetened foods and drinks in children (WHO 2023 / DGS)."
      },
      "pregnancy": {
        "pt": "Limitar o consumo excessivo de adoçantes na gravidez e amamentação (DGS).",
        "en": "Limit excess sweetener intake during pregnancy and breastfeeding (DGS)."
      },
      "specificSensitivities": null
    },
    "isSouthamptonSix": false,
    "isSweetener": true,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (CE) n.º 1333/2008",
    "classification": "GENERALLY_NEUTRAL",
    "evidenceLevel": "MODERATE",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Use of non-sugar sweeteners: WHO guideline",
        "year": 2023,
        "authority": "WHO (2023)",
        "studyType": {
          "pt": "Norma / Revisão sistemática",
          "en": "Guideline / Systematic review"
        },
        "url": "https://www.who.int/publications/i/item/9789240073616",
        "evidenceLevel": "MODERATE"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e621",
    "code": "E621",
    "kind": "additive",
    "name": {
      "pt": "Glutamato monossódico (GMS)",
      "en": "Monosodium glutamate (MSG)"
    },
    "synonyms": [
      "glutamato monossodico",
      "gms",
      "msg",
      "monosodium glutamate",
      "e621",
      "621"
    ],
    "origin": {
      "pt": "Sal de sódio do ácido glutâmico, produzido habitualmente por fermentação de açúcares vegetais.",
      "en": "Sodium salt of glutamic acid, typically produced by fermentation of plant sugars."
    },
    "technologicalFunction": {
      "pt": "Intensificador de sabor",
      "en": "Flavour enhancer"
    },
    "whyUsed": {
      "pt": "Intensifica o sabor salgado/umami em sopas instantâneas, batatas fritas e molhos. É o sal de um aminoácido que já existe naturalmente no tomate e no queijo.",
      "en": "Enhances savory umami flavor in instant soups, chips, and sauces. It is the salt of an amino acid naturally found in tomatoes and cheese."
    },
    "simpleExplanation": {
      "pt": "Intensifica o sabor salgado/umami em sopas instantâneas, batatas fritas e molhos. É o sal de um aminoácido que já existe naturalmente no tomate e no queijo.",
      "en": "Enhances savory umami flavor in instant soups, chips, and sauces. It is the salt of an amino acid naturally found in tomatoes and cheese."
    },
    "kidsExplanation": {
      "pt": "Dá mais sabor a sopas e salgadinhos de pacote, fazendo querer comer mais. Comer de vez em quando é seguro.",
      "en": "Adds extra savory punch to instant soups and crisps, making them very easy to overeat."
    },
    "benefits": {
      "pt": "Pode permitir reduzir um pouco o sal (sódio) mantendo sabor em alguns pratos.",
      "en": "Can allow slight sodium reduction while keeping savory taste in some dishes."
    },
    "risks": {
      "pt": "A EFSA definiu uma IDA de grupo em 2017 porque alguns grupos populacionais (incluindo crianças) podem excedê-la com muitos snacks ultraprocessados.",
      "en": "EFSA set a group ADI in 2017 because certain groups (including children) may exceed it with frequent ultra-processed snacks."
    },
    "relevantQuantities": {
      "pt": "EFSA alertou em 2017 que crianças consumidoras habituais de sopas instantâneas e snacks podem ultrapassar a IDA. Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "EFSA warned in 2017 that children who regularly eat instant soups and snacks can exceed the ADI. Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": 30.0,
      "text": {
        "pt": "30 mg/kg de peso corporal por dia (IDA de grupo E620–E625, como ácido glutâmico).",
        "en": "30 mg/kg body weight per day (group ADI E620–E625, as glutamic acid)."
      },
      "thresholdNote": {
        "pt": "EFSA alertou em 2017 que crianças consumidoras habituais de sopas instantâneas e snacks podem ultrapassar a IDA.",
        "en": "EFSA warned in 2017 that children who regularly eat instant soups and snacks can exceed the ADI."
      },
      "authority": "EFSA ANS Panel",
      "reviewYear": 2017
    },
    "hazardVsExposureVsRisk": {
      "pt": "O risco depende da soma total de glutamatos adicionados (E620–E625). As alegações históricas de reação grave ('síndrome do restaurante chinês') não foram confirmadas em ensaios duplamente cegos rigorosos.",
      "en": "Risk depends on total added glutamates (E620–E625). Historical claims of severe reactions were not confirmed in rigorous double-blind trials."
    },
    "populationGroups": {
      "children": {
        "pt": "Crianças atingem facilmente a IDA de 30 mg/kg com snacks salgados e sopas instantâneas (EFSA 2017).",
        "en": "Children easily reach the 30 mg/kg ADI with savory snacks and instant soups (EFSA 2017)."
      },
      "pregnancy": null,
      "specificSensitivities": null
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (CE) n.º 1333/2008",
    "classification": "GENERALLY_NEUTRAL",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Re-evaluation of glutamic acid (E 620) and its salts (E 621–E 625) as food additives",
        "year": 2017,
        "authority": "EFSA Journal 2017;15(7):4910",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2017.4910",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e960",
    "code": "E960",
    "kind": "additive",
    "name": {
      "pt": "Glicosídeos de esteviol (Estévia)",
      "en": "Steviol glycosides (Stevia)"
    },
    "synonyms": [
      "stevia",
      "estevia",
      "glicosideos de esteviol",
      "steviol glycosides",
      "e960",
      "e960a",
      "960"
    ],
    "origin": {
      "pt": "Glicosídeos de esteviol purificados das folhas da planta Stevia rebaudiana.",
      "en": "Steviol glycosides purified from leaves of the Stevia rebaudiana plant."
    },
    "technologicalFunction": {
      "pt": "Edulcorante de origem vegetal",
      "en": "Plant-derived sweetener"
    },
    "whyUsed": {
      "pt": "Adoçante sem calorias extraído das folhas da planta estévia. Mais doce que o açúcar e com boa segurança dentro da dose recomendada.",
      "en": "Zero-calorie sweetener extracted from stevia plant leaves. Much sweeter than sugar with good safety within the recommended dose."
    },
    "simpleExplanation": {
      "pt": "Adoçante sem calorias extraído das folhas da planta estévia. Mais doce que o açúcar e com boa segurança dentro da dose recomendada.",
      "en": "Zero-calorie sweetener extracted from stevia plant leaves. Much sweeter than sugar with good safety within the recommended dose."
    },
    "kidsExplanation": {
      "pt": "Vem de uma folha doce chamada estévia. Mesmo sendo natural, água e fruta fresca são melhores para o dia a dia.",
      "en": "Comes from a sweet leaf called stevia. Even though it is plant-derived, water and fresh fruit are better every day."
    },
    "benefits": {
      "pt": "Não tem calorias nem afeta a glicemia; alternativa vegetal a adoçantes sintéticos.",
      "en": "Zero calories and no glycemic spike; plant-based alternative to synthetic sweeteners."
    },
    "risks": {
      "pt": "Tal como outros adoçantes sem açúcar, a OMS (2023) não recomenda o seu uso para emagrecimento a longo prazo.",
      "en": "Like other non-sugar sweeteners, WHO (2023) does not recommend it for long-term weight management."
    },
    "relevantQuantities": {
      "pt": "No Nutri-Score 2023 para bebidas, a presença de estévia também penaliza a pontuação. Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "Under Nutri-Score 2023 for beverages, stevia also incurs sweetener penalty points. Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": 4.0,
      "text": {
        "pt": "4 mg/kg de peso corporal por dia (em equivalentes de esteviol).",
        "en": "4 mg/kg body weight per day (as steviol equivalents)."
      },
      "thresholdNote": {
        "pt": "No Nutri-Score 2023 para bebidas, a presença de estévia também penaliza a pontuação.",
        "en": "Under Nutri-Score 2023 for beverages, stevia also incurs sweetener penalty points."
      },
      "authority": "EFSA ANS / FAF Panel",
      "reviewYear": 2020
    },
    "hazardVsExposureVsRisk": {
      "pt": "Autorizado e seguro dentro da IDA de 4 mg/kg/dia (expressa em equivalentes de esteviol).",
      "en": "Approved and safe within the 4 mg/kg/day ADI (expressed as steviol equivalents)."
    },
    "populationGroups": {
      "children": {
        "pt": "Preferir alimentos naturalmente pouco doces na infância, mesmo quando o adoçante é de origem vegetal (OMS 2023).",
        "en": "Favor naturally low-sweetness foods in childhood, even with plant-derived sweeteners (WHO 2023)."
      },
      "pregnancy": {
        "pt": "Moderação recomendada tal como com outros edulcorantes (DGS).",
        "en": "Moderation recommended as with other sweeteners (DGS)."
      },
      "specificSensitivities": null
    },
    "isSouthamptonSix": false,
    "isSweetener": true,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (CE) n.º 1333/2008",
    "classification": "GENERALLY_NEUTRAL",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Scientific Opinion on the safety of steviol glycosides for the proposed uses as a food additive",
        "year": 2010,
        "authority": "EFSA Journal 2010;8(4):1537",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2010.1537",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "add-e104",
    "code": "E104",
    "kind": "additive",
    "name": {
      "pt": "Amarelo de quinoleína",
      "en": "Quinoline Yellow"
    },
    "synonyms": [
      "amarelo de quinoleina",
      "quinoline yellow",
      "e104",
      "104"
    ],
    "origin": {
      "pt": "Corante sintético derivado da quinolina (amarelo de quinoleína).",
      "en": "Synthetic quinoline-derived dye (quinoline yellow)."
    },
    "technologicalFunction": {
      "pt": "Corante alimentar sintético",
      "en": "Synthetic food dye"
    },
    "whyUsed": {
      "pt": "Corante amarelo-esverdeado usado em algumas bebidas, pastilhas e doces. É um dos seis corantes com aviso legal para crianças na UE.",
      "en": "Greenish-yellow dye used in some drinks, lozenges, and sweets. One of the six dyes carrying a mandatory EU warning for children."
    },
    "simpleExplanation": {
      "pt": "Corante amarelo-esverdeado usado em algumas bebidas, pastilhas e doces. É um dos seis corantes com aviso legal para crianças na UE.",
      "en": "Greenish-yellow dye used in some drinks, lozenges, and sweets. One of the six dyes carrying a mandatory EU warning for children."
    },
    "kidsExplanation": {
      "pt": "É uma tinta amarela para doces que pode agitar algumas crianças e não traz nenhuma vitamina.",
      "en": "A yellow dye for sweets that can make some kids restless and adds no vitamins."
    },
    "benefits": {
      "pt": "Apenas estético — dá cor brilhante sem valor nutricional.",
      "en": "Purely aesthetic — adds bright color with zero nutritional value."
    },
    "risks": {
      "pt": "Integrante dos '6 de Southampton'. EFSA reduziu drasticamente a IDA em 2009 para 0,5 mg/kg/dia.",
      "en": "One of the 'Southampton Six'. EFSA sharply reduced the ADI in 2009 to 0.5 mg/kg/day."
    },
    "relevantQuantities": {
      "pt": "Exige aviso obrigatório no rótulo sobre atividade e atenção das crianças. Nota: a presença no rótulo não indica a quantidade exata no produto.",
      "en": "Requires mandatory label warning on activity and attention in children. Note: listing on a label does not disclose the exact quantity in the product."
    },
    "adi": {
      "mgPerKgBwDay": 0.5,
      "text": {
        "pt": "0,5 mg/kg de peso corporal por dia.",
        "en": "0.5 mg/kg body weight per day."
      },
      "thresholdNote": {
        "pt": "Exige aviso obrigatório no rótulo sobre atividade e atenção das crianças.",
        "en": "Requires mandatory label warning on activity and attention in children."
      },
      "authority": "EFSA ANS Panel",
      "reviewYear": 2009
    },
    "hazardVsExposureVsRisk": {
      "pt": "Devido à IDA muito baixa, o consumo frequente de doces coloridos aproxima-se mais depressa do limite diário.",
      "en": "Because the ADI is very low, frequent intake of colored sweets approaches the daily threshold quickly."
    },
    "populationGroups": {
      "children": {
        "pt": "Corante 'Southampton 6': aviso obrigatório na UE — pode afetar a atividade e atenção das crianças.",
        "en": "'Southampton 6' dye: mandatory EU warning — may affect activity and attention in children."
      },
      "pregnancy": null,
      "specificSensitivities": null
    },
    "isSouthamptonSix": true,
    "isSweetener": false,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (CE) n.º 1333/2008 — Anexo V",
    "classification": "CONTEXTUAL_CONCERN",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Scientific Opinion on the re-evaluation of Quinoline Yellow (E 104) as a food additive",
        "year": 2009,
        "authority": "EFSA Journal 2009;7(11):1329",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2009.1329",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-01-15: Ficha inicial curada com referências EFSA/OMS/JECFA (v1.0.0).",
      "2026-12-23: Enriquecida com origem, quantidades relevantes e metadados LUME Science (v2.0.0)."
    ]
  },
  {
    "id": "ing-sugar",
    "code": "ING-AÇÚCAR",
    "kind": "ingredient",
    "name": {
      "pt": "Açúcar (sacarose)",
      "en": "Sugar (sucrose)"
    },
    "synonyms": [
      "acucar",
      "açúcar",
      "sacarose",
      "sugar",
      "sucrose",
      "acucar de cana",
      "cane sugar"
    ],
    "origin": {
      "pt": "Extraído da beterraba sacarina ou da cana-de-açúcar.",
      "en": "Extracted from sugar beet or sugar cane."
    },
    "technologicalFunction": {
      "pt": "Adoçante calórico, conservante e agente de textura",
      "en": "Caloric sweetener, preservative, and texture agent"
    },
    "whyUsed": {
      "pt": "Confere sabor doce, ajuda a conservar compotas e influencia a cor e textura na pastelaria.",
      "en": "Provides sweetness, helps preserve jams, and contributes to browning and texture in baking."
    },
    "simpleExplanation": {
      "pt": "Hidrato de carbono simples de absorção rápida. Seguro em pequenas quantidades, mas o consumo excessivo e frequente de açúcares livres aumenta o risco de cáries dentárias e excesso de peso.",
      "en": "A rapidly absorbed simple carbohydrate. Safe in small amounts, but frequent excess intake of free sugars increases the risk of dental caries and weight gain."
    },
    "kidsExplanation": {
      "pt": "Dá sabor doce à comida, mas em excesso pode estragar os dentes e dar energia rápida demais.",
      "en": "Makes food taste sweet, but too much can harm teeth and add excess empty energy."
    },
    "benefits": {
      "pt": "Fornece energia rápida e desempenha papel tecnológico na conservação e fermentação de alimentos.",
      "en": "Provides quick energy and plays a technological role in preservation and fermentation."
    },
    "risks": {
      "pt": "O excesso regular de açúcares livres associa-se a cáries dentárias, ganho ponderal e maior risco cardiometabólico.",
      "en": "Regular excess intake of free sugars is associated with dental caries, weight gain, and higher cardiometabolic risk."
    },
    "relevantQuantities": {
      "pt": "A OMS recomenda manter os açúcares livres abaixo de 10% da energia diária total (idealmente abaixo de 5%, cerca de 25 g/dia num adulto de 2000 kcal). Confirma os gramas de açúcares por 100 g na tabela nutricional.",
      "en": "WHO recommends keeping free sugars below 10% of total daily energy (ideally below 5%, around 25 g/day for a 2000 kcal diet). Check sugars per 100 g in the nutrition table."
    },
    "adi": {
      "mgPerKgBwDay": null,
      "text": {
        "pt": "Sem IDA toxicológica; referência OMS < 10% da energia diária (ideal < 5%).",
        "en": "No toxicological ADI; WHO guideline < 10% of daily energy (conditional < 5%)."
      },
      "thresholdNote": {
        "pt": "EFSA (2022) concluiu que o consumo de açúcares adicionados/livres deve ser tão baixo quanto possível numa dieta nutricionalmente adequada.",
        "en": "EFSA (2022) concluded intake of added/free sugars should be as low as possible within a nutritionally adequate diet."
      },
      "authority": "OMS (2015) / EFSA (2022)",
      "reviewYear": 2022
    },
    "hazardVsExposureVsRisk": {
      "pt": "O açúcar não é uma substância tóxica aguda; o risco depende diretamente da quantidade total e frequência de consumo ao longo do dia.",
      "en": "Sugar is not an acute toxin; risk depends directly on total amount and frequency of intake across the diet."
    },
    "populationGroups": {
      "children": {
        "pt": "A OMS e a DGS recomendam limitar fortemente açúcares livres na infância (evitar açúcares adicionados abaixo dos 2 anos).",
        "en": "WHO and DGS strongly advise limiting free sugars in childhood (avoid added sugars under age 2)."
      },
      "pregnancy": {
        "pt": "Atenção redobrada em caso de diabetes gestacional, seguindo orientação clínica.",
        "en": "Extra attention is warranted in gestational diabetes, following clinical guidance."
      },
      "specificSensitivities": {
        "pt": "Pessoas com diabetes devem monitorizar a quantidade total de hidratos de carbono e açúcares.",
        "en": "People with diabetes should monitor total carbohydrate and sugar intake."
      }
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": false,
    "regulationNote": "Regulamento (UE) n.º 1169/2011 (declaração obrigatória na tabela nutricional)",
    "classification": "CONTEXTUAL_CONCERN",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Guideline: Sugars intake for adults and children",
        "year": 2015,
        "authority": "WHO",
        "studyType": {
          "pt": "Norma / Revisão sistemática",
          "en": "Guideline / Systematic review"
        },
        "url": "https://www.who.int/publications/i/item/9789241549028",
        "evidenceLevel": "HIGH"
      },
      {
        "title": "Tolerable upper intake level for dietary sugars",
        "year": 2022,
        "authority": "EFSA Journal 2022;20(2):7074",
        "studyType": {
          "pt": "Parecer científico / Revisão sistemática",
          "en": "Scientific opinion / Systematic review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2022.7074",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-12-23: Entrada criada com referências OMS (2015) e EFSA (2022)."
    ]
  },
  {
    "id": "ing-salt",
    "code": "ING-SAL",
    "kind": "ingredient",
    "name": {
      "pt": "Sal (cloreto de sódio)",
      "en": "Salt (sodium chloride)"
    },
    "synonyms": [
      "sal",
      "sal marinho",
      "cloreto de sodio",
      "salt",
      "sea salt",
      "sodium chloride"
    ],
    "origin": {
      "pt": "Mineral natural obtido de salinas marinhas ou minas de sal-gema.",
      "en": "Natural mineral obtained from sea evaporation pans or rock salt mines."
    },
    "technologicalFunction": {
      "pt": "Intensificador de sabor e conservante tradicional",
      "en": "Flavor enhancer and traditional preservative"
    },
    "whyUsed": {
      "pt": "Realça o sabor, controla a fermentação (ex.: pão e queijo) e inibe o crescimento de microrganismos.",
      "en": "Enhances flavor, regulates fermentation (e.g., bread and cheese), and inhibits microbial growth."
    },
    "simpleExplanation": {
      "pt": "O sódio é essencial ao organismo em pequenas quantidades, mas o consumo habitual elevado de sal aumenta a pressão arterial e o risco cardiovascular.",
      "en": "Sodium is essential in small amounts, but habitual high salt intake raises blood pressure and cardiovascular risk."
    },
    "kidsExplanation": {
      "pt": "Dá sabor à comida, mas sal em excesso faz o coração trabalhar demais.",
      "en": "Adds flavor to food, but too much salt makes the heart work harder."
    },
    "benefits": {
      "pt": "Fornece sódio e cloro essenciais ao equilíbrio hídrico e permite conservação segura tradicional.",
      "en": "Provides sodium and chloride essential for fluid balance and enables traditional preservation."
    },
    "risks": {
      "pt": "O consumo crónico acima de 5 g/dia está fortemente associado a hipertensão arterial e acidente vascular cerebral.",
      "en": "Chronic intake above 5 g/day is strongly linked to hypertension and stroke."
    },
    "relevantQuantities": {
      "pt": "A OMS recomenda menos de 5 g de sal por dia em adultos (< 2 g de sódio). Um alimento com ≥ 1,5 g de sal por 100 g é considerado elevado em sal (referência DGS).",
      "en": "WHO recommends under 5 g of salt per day for adults (< 2 g sodium). Foods with ≥ 1.5 g salt per 100 g are considered high in salt."
    },
    "adi": {
      "mgPerKgBwDay": null,
      "text": {
        "pt": "Referência OMS: < 5 g de sal/dia em adultos (2 g de sódio).",
        "en": "WHO guideline: < 5 g salt/day for adults (2 g sodium)."
      },
      "thresholdNote": {
        "pt": "A EFSA (2019) definiu 2,0 g/dia de sódio como ingestão segura e adequada para adultos.",
        "en": "EFSA (2019) set 2.0 g/day sodium as safe and adequate intake for adults."
      },
      "authority": "OMS (2012) / EFSA (2019)",
      "reviewYear": 2019
    },
    "hazardVsExposureVsRisk": {
      "pt": "Essencial em pequenas quantidades; o risco resulta da exposição acumulada diária através de alimentos processados e sal adicionado.",
      "en": "Essential in small amounts; risk arises from cumulative daily exposure via processed foods and added salt."
    },
    "populationGroups": {
      "children": {
        "pt": "Limites diários inferiores em crianças; evitar sal adicionado em bebés com menos de 12 meses (DGS).",
        "en": "Lower daily limits apply to children; avoid added salt for infants under 12 months."
      },
      "pregnancy": {
        "pt": "Moderar o consumo conforme recomendação geral e vigilância da tensão arterial.",
        "en": "Moderate intake in line with general guidance and blood pressure monitoring."
      },
      "specificSensitivities": {
        "pt": "Pessoas com hipertensão ou doença renal devem seguir a restrição definida pelo médico.",
        "en": "People with hypertension or kidney disease should follow clinician-advised sodium limits."
      }
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": false,
    "regulationNote": "Regulamento (UE) n.º 1169/2011 (sal = sódio × 2,5)",
    "classification": "CONTEXTUAL_CONCERN",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Guideline: Sodium intake for adults and children",
        "year": 2012,
        "authority": "WHO",
        "studyType": {
          "pt": "Norma / Revisão sistemática",
          "en": "Guideline / Systematic review"
        },
        "url": "https://www.who.int/publications/i/item/9789241504836",
        "evidenceLevel": "HIGH"
      },
      {
        "title": "Dietary reference values for sodium",
        "year": 2019,
        "authority": "EFSA Journal 2019;17(9):5778",
        "studyType": {
          "pt": "Parecer científico",
          "en": "Scientific opinion"
        },
        "url": "https://doi.org/10.2903/j.efsa.2019.5778",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-12-23: Entrada criada com referências OMS (2012) e EFSA (2019)."
    ]
  },
  {
    "id": "ing-palm-oil",
    "code": "ING-PALMA",
    "kind": "ingredient",
    "name": {
      "pt": "Óleo de palma",
      "en": "Palm oil"
    },
    "synonyms": [
      "oleo de palma",
      "óleo de palma",
      "gordura de palma",
      "palm oil",
      "palm fat"
    ],
    "origin": {
      "pt": "Óleo vegetal extraído da polpa do fruto da palmeira Elaeis guineensis.",
      "en": "Vegetable oil extracted from the pulp of oil palm fruit (Elaeis guineensis)."
    },
    "technologicalFunction": {
      "pt": "Gordura vegetal estruturante (cremosidade e estabilidade térmica)",
      "en": "Structuring vegetable fat (creaminess and thermal stability)"
    },
    "whyUsed": {
      "pt": "É semissólido à temperatura ambiente, evita gorduras trans parcialmente hidrogenadas e resiste bem à oxidação.",
      "en": "Semi-solid at room temperature, avoids partially hydrogenated trans fats, and resists oxidation."
    },
    "simpleExplanation": {
      "pt": "Óleo vegetal rico em gorduras saturadas (cerca de 50%). Não contém gorduras trans industriais, mas o consumo excessivo de gorduras saturadas eleva o colesterol LDL.",
      "en": "Vegetable oil high in saturated fats (~50%). Free of industrial trans fats, but excess saturated fat intake raises LDL cholesterol."
    },
    "kidsExplanation": {
      "pt": "É uma gordura vegetal muito usada em bolachas e cremes para ficarem macios; convém não exagerar.",
      "en": "A vegetable fat often used in biscuits and spreads for smoothness; best eaten in moderation."
    },
    "benefits": {
      "pt": "Permitiu substituir gorduras parcialmente hidrogenadas (trans) mantendo textura semissólida em produtos de padaria.",
      "en": "Enabled replacement of partially hydrogenated trans fats while maintaining semi-solid texture."
    },
    "risks": {
      "pt": "Teor elevado de gordura saturada (ácido palmítico). A refinação a altas temperaturas pode gerar contaminantes de processo (3-MCPD e ésteres glicidílicos), regulados por limites máximos na UE.",
      "en": "High saturated fat content (palmitic acid). High-temperature refining can generate process contaminants (3-MCPD and glycidyl esters), subject to EU legal maximum limits."
    },
    "relevantQuantities": {
      "pt": "A OMS recomenda manter gorduras saturadas abaixo de 10% da energia diária total. A quantidade exata de óleo de palma raramente é indicada no rótulo; consultar gorduras saturadas por 100 g.",
      "en": "WHO recommends keeping saturated fat under 10% of daily energy. Exact palm oil percentage is rarely declared; check saturated fat per 100 g."
    },
    "adi": {
      "mgPerKgBwDay": null,
      "text": {
        "pt": "Sem IDA para o óleo; limites legais UE para ésteres glicidílicos e 3-MCPD (Reg. UE 2023/915).",
        "en": "No ADI for the oil itself; EU legal limits apply to glycidyl esters and 3-MCPD (Reg. EU 2023/915)."
      },
      "thresholdNote": {
        "pt": "A EFSA definiu uma IDT de 2 µg/kg peso corporal/dia para 3-MCPD (2018).",
        "en": "EFSA established a TDI of 2 µg/kg bw/day for 3-MCPD (2018)."
      },
      "authority": "EFSA (2018) / OMS (2023)",
      "reviewYear": 2023
    },
    "hazardVsExposureVsRisk": {
      "pt": "Os contaminantes térmicos representam um perigo controlado por limites regulamentares na UE; o principal fator nutricional quotidiano é a exposição acumulada a gorduras saturadas.",
      "en": "Thermal refining contaminants are managed via EU regulatory limits; the main everyday nutritional factor is cumulative saturated fat exposure."
    },
    "populationGroups": {
      "children": {
        "pt": "A UE impõe limites ainda mais restritos para contaminantes de refinação em fórmulas infantis.",
        "en": "The EU enforces stricter legal limits for refining contaminants in infant formula."
      },
      "pregnancy": null,
      "specificSensitivities": null
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": false,
    "regulationNote": "Regulamento (UE) n.º 1169/2011 (origem vegetal específica obrigatória) e Reg. (UE) 2023/915",
    "classification": "CONTEXTUAL_CONCERN",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Update of the risk assessment on 3-monochloropropane diol and its fatty acid esters",
        "year": 2018,
        "authority": "EFSA Journal 2018;16(1):5083",
        "studyType": {
          "pt": "Avaliação de risco",
          "en": "Risk assessment"
        },
        "url": "https://doi.org/10.2903/j.efsa.2018.5083",
        "evidenceLevel": "HIGH"
      },
      {
        "title": "Saturated fatty acid and trans-fatty acid intake for adults and children: WHO guideline",
        "year": 2023,
        "authority": "WHO",
        "studyType": {
          "pt": "Norma / Revisão sistemática",
          "en": "Guideline / Systematic review"
        },
        "url": "https://www.who.int/publications/i/item/9789240073630",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-12-23: Entrada criada com referências EFSA (2018) e OMS (2023)."
    ]
  },
  {
    "id": "ing-glucose-fructose-syrup",
    "code": "ING-XAROPE",
    "kind": "ingredient",
    "name": {
      "pt": "Xarope de glicose-frutose",
      "en": "Glucose-fructose syrup"
    },
    "synonyms": [
      "xarope de glicose-frutose",
      "xarope de glicose",
      "xarope de frutose",
      "glucose-fructose syrup",
      "glucose syrup",
      "hfcs"
    ],
    "origin": {
      "pt": "Produzido industrialmente por hidrólise enzimática de amido (habitualmente milho ou trigo).",
      "en": "Industrially produced via enzymatic hydrolysis of starch (typically maize or wheat)."
    },
    "technologicalFunction": {
      "pt": "Adoçante líquido, humectante e agente anticristalizante",
      "en": "Liquid sweetener, humectant, and anti-crystallizing agent"
    },
    "whyUsed": {
      "pt": "Dissolve-se facilmente, mantém bolos macios, evita cristalização em gelados e reduz custos industriais.",
      "en": "Dissolves easily, keeps baked goods moist, prevents crystallization in ice cream, and lowers industrial costs."
    },
    "simpleExplanation": {
      "pt": "Mistura líquida de açúcares livres (glicose e frutose) obtida a partir de amido. É um marcador clássico de alimentos ultraprocessados (NOVA 4) e conta como açúcar livre na dieta.",
      "en": "Liquid blend of free sugars (glucose and fructose) made from starch. It is a classic marker of ultra-processed foods (NOVA 4) and counts as free sugar."
    },
    "kidsExplanation": {
      "pt": "É um açúcar líquido industrial usado em muitos doces e bolachas; convém reservar para ocasiões especiais.",
      "en": "An industrial liquid sugar used in many sweets and snacks; best kept for occasional treats."
    },
    "benefits": {
      "pt": "Vantagens estritamente tecnológicas de textura, humidade e estabilidade em pastelaria e bebidas.",
      "en": "Strictly technological advantages for moisture retention, texture, and stability."
    },
    "risks": {
      "pt": "Contribui para ingestão elevada de açúcares livres, associada a excesso ponderal, cáries e risco metabólico quando consumido frequentemente.",
      "en": "Contributes to high free sugar intake, associated with weight gain, dental caries, and metabolic risk when consumed frequently."
    },
    "relevantQuantities": {
      "pt": "Contabilizado nos açúcares totais da tabela nutricional. A OMS recomenda < 10% da energia diária em açúcares livres.",
      "en": "Counted under total sugars in the nutrition table. WHO recommends < 10% of daily energy from free sugars."
    },
    "adi": {
      "mgPerKgBwDay": null,
      "text": {
        "pt": "Sem IDA; incluído no limite OMS de açúcares livres (< 10% energia/dia).",
        "en": "No ADI; included within WHO free sugars limit (< 10% energy/day)."
      },
      "thresholdNote": {
        "pt": "Metabolicamente semelhante à sacarose em proporções equivalentes de glicose/frutose; o risco decorre do excesso calórico e de açúcares livres (EFSA 2022).",
        "en": "Metabolically comparable to sucrose at equivalent glucose/fructose ratios; risk stems from excess free sugars and energy (EFSA 2022)."
      },
      "authority": "EFSA (2022) / OMS (2015)",
      "reviewYear": 2022
    },
    "hazardVsExposureVsRisk": {
      "pt": "Não é um veneno agudo; o risco real deriva da exposição frequente e elevada em produtos ultraprocessados densos em calorias.",
      "en": "Not an acute poison; real-world risk stems from frequent high exposure in energy-dense ultra-processed foods."
    },
    "populationGroups": {
      "children": {
        "pt": "Limitar alimentos ricos em xaropes de açúcares livres na alimentação infantil.",
        "en": "Limit foods high in free-sugar syrups in children's diets."
      },
      "pregnancy": null,
      "specificSensitivities": {
        "pt": "Pode causar desconforto gastrointestinal em pessoas com má absorção de frutose.",
        "en": "May cause gastrointestinal discomfort in people with fructose malabsorption."
      }
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (UE) n.º 1169/2011 e Diretiva 2001/111/CE (açúcares)",
    "classification": "CONTEXTUAL_CONCERN",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Tolerable upper intake level for dietary sugars",
        "year": 2022,
        "authority": "EFSA Journal 2022;20(2):7074",
        "studyType": {
          "pt": "Parecer científico",
          "en": "Scientific opinion"
        },
        "url": "https://doi.org/10.2903/j.efsa.2022.7074",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-12-23: Entrada criada com referência EFSA (2022)."
    ]
  },
  {
    "id": "ing-caffeine",
    "code": "ING-CAFEÍNA",
    "kind": "ingredient",
    "name": {
      "pt": "Cafeína",
      "en": "Caffeine"
    },
    "synonyms": [
      "cafeina",
      "cafeína",
      "caffeine",
      "guarana",
      "guaraná"
    ],
    "origin": {
      "pt": "Alcaloide natural presente no café, chá, cacau e guaraná, ou produzido sinteticamente para bebidas.",
      "en": "Natural alkaloid found in coffee, tea, cocoa, and guarana, or synthetically produced for beverages."
    },
    "technologicalFunction": {
      "pt": "Aromatizante amargo e composto estimulante",
      "en": "Bitter flavoring and stimulant compound"
    },
    "whyUsed": {
      "pt": "Confere perfil de sabor característico e efeito estimulante temporário sobre o estado de alerta.",
      "en": "Provides characteristic bitter notes and temporary alertness stimulation."
    },
    "simpleExplanation": {
      "pt": "Estimulante do sistema nervoso central. Seguro para a maioria dos adultos até 400 mg/dia, mas requer limites mais baixos na gravidez, amamentação e crianças.",
      "en": "Central nervous system stimulant. Safe for most adults up to 400 mg/day, but stricter limits apply in pregnancy, breastfeeding, and children."
    },
    "kidsExplanation": {
      "pt": "É a substância do café que tira o sono; as crianças são mais sensíveis e devem evitá-la.",
      "en": "The substance in coffee that keeps people awake; children are more sensitive and should avoid it."
    },
    "benefits": {
      "pt": "Em adultos saudáveis e doses moderadas, pode aumentar temporariamente o estado de alerta e a concentração.",
      "en": "In healthy adults at moderate doses, may temporarily enhance alertness and concentration."
    },
    "risks": {
      "pt": "Doses elevadas podem causar insónia, ansiedade, palpitações e aumento temporário da pressão arterial.",
      "en": "High doses can cause insomnia, anxiety, palpitations, and temporary blood pressure elevation."
    },
    "relevantQuantities": {
      "pt": "EFSA (2015): até 400 mg/dia em adultos saudáveis (máx. 200 mg numa dose); até 200 mg/dia na gravidez/amamentação; em crianças/adolescentes até 3 mg/kg de peso corporal/dia.",
      "en": "EFSA (2015): up to 400 mg/day in healthy adults (max 200 mg single dose); up to 200 mg/day in pregnancy/breastfeeding; children/adolescents up to 3 mg/kg bw/day."
    },
    "adi": {
      "mgPerKgBwDay": 3.0,
      "text": {
        "pt": "Adultos: até 400 mg/dia · Gravidez: ≤ 200 mg/dia · Crianças: ≤ 3 mg/kg/dia.",
        "en": "Adults: up to 400 mg/day · Pregnancy: ≤ 200 mg/day · Children: ≤ 3 mg/kg/day."
      },
      "thresholdNote": {
        "pt": "Na UE, bebidas com > 150 mg/L de cafeína devem apresentar o aviso 'Teor elevado de cafeína. Não recomendado a crianças nem a grávidas ou lactantes'.",
        "en": "In the EU, drinks with > 150 mg/L caffeine must display 'High caffeine content. Not recommended for children or pregnant or breast-feeding women'."
      },
      "authority": "EFSA NDA Panel (2015)",
      "reviewYear": 2015
    },
    "hazardVsExposureVsRisk": {
      "pt": "O efeito depende diretamente da dose acumulada de todas as fontes (café, chá, refrigerantes, chocolate, bebidas energéticas) e da sensibilidade individual.",
      "en": "Effects depend directly on cumulative dose across all sources (coffee, tea, colas, chocolate, energy drinks) and individual sensitivity."
    },
    "populationGroups": {
      "children": {
        "pt": "Evitar bebidas energéticas e limitar cafeína (EFSA: máximo 3 mg/kg peso corporal/dia).",
        "en": "Avoid energy drinks and limit caffeine (EFSA: max 3 mg/kg bw/day)."
      },
      "pregnancy": {
        "pt": "Limitar a ingestão total de cafeína de todas as fontes a um máximo de 200 mg/dia (EFSA 2015 / DGS).",
        "en": "Limit total caffeine intake from all sources to a maximum of 200 mg/day (EFSA 2015 / DGS)."
      },
      "specificSensitivities": {
        "pt": "Pessoas com ansiedade, arritmias ou insónia podem sentir sintomas mesmo em doses baixas.",
        "en": "People with anxiety, arrhythmias, or insomnia may notice symptoms even at lower doses."
      }
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": false,
    "regulationNote": "Regulamento (UE) n.º 1169/2011 — Anexo III (aviso obrigatório > 150 mg/L)",
    "classification": "CONTEXTUAL_CONCERN",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Scientific Opinion on the safety of caffeine",
        "year": 2015,
        "authority": "EFSA Journal 2015;13(5):4102",
        "studyType": {
          "pt": "Parecer científico / Avaliação de risco",
          "en": "Scientific opinion / Risk assessment"
        },
        "url": "https://doi.org/10.2903/j.efsa.2015.4102",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-12-23: Entrada criada com parecer EFSA (2015)."
    ]
  },
  {
    "id": "ing-modified-starch",
    "code": "ING-AMIDO-MOD",
    "kind": "ingredient",
    "name": {
      "pt": "Amido modificado",
      "en": "Modified starch"
    },
    "synonyms": [
      "amido modificado",
      "amido de milho modificado",
      "modified starch",
      "modified maize starch",
      "e1422",
      "e1442"
    ],
    "origin": {
      "pt": "Amido vegetal (milho, batata, tapioca ou trigo) tratado física, enzimática ou quimicamente.",
      "en": "Plant starch (maize, potato, tapioca, or wheat) modified physically, enzymatically, or chemically."
    },
    "technologicalFunction": {
      "pt": "Espessante e estabilizante",
      "en": "Thickener and stabilizer"
    },
    "whyUsed": {
      "pt": "Evita que molhos, sobremesas e iogurtes se separem com o calor, congelação ou acidez.",
      "en": "Prevents sauces, desserts, and yogurts from separating under heat, freezing, or acidity."
    },
    "simpleExplanation": {
      "pt": "Amido adaptado para resistir melhor à confeção industrial e manter uma textura cremosa. A EFSA concluiu não haver preocupação de segurança nos usos alimentares autorizados.",
      "en": "Starch adapted to withstand industrial processing and maintain smooth texture. EFSA concluded there is no safety concern at authorized food uses."
    },
    "kidsExplanation": {
      "pt": "É um tipo de farinha especial que ajuda os molhos e sobremesas a ficarem cremosos.",
      "en": "A specially prepared plant starch that helps sauces and desserts stay creamy."
    },
    "benefits": {
      "pt": "Melhora estabilidade e reduz desperdício alimentar sem alterar o sabor.",
      "en": "Improves stability and reduces food waste without altering flavor."
    },
    "risks": {
      "pt": "Sem toxicidade identificada nos níveis alimentares; é contudo um indicador frequente de alimento industrialmente formulado (NOVA 4).",
      "en": "No toxicity identified at food use levels; however, it is a common indicator of industrially formulated foods (NOVA 4)."
    },
    "relevantQuantities": {
      "pt": "Autorizado segundo quantum satis (quantidade necessária para o efeito tecnológico). A presença no rótulo não revela a percentagem exata.",
      "en": "Authorized at quantum satis (amount needed for technological effect). Label listing does not disclose exact percentage."
    },
    "adi": {
      "mgPerKgBwDay": null,
      "text": {
        "pt": "Não especificada (sem necessidade de IDA numérica — EFSA 2017).",
        "en": "Not specified (no numerical ADI needed — EFSA 2017)."
      },
      "thresholdNote": {
        "pt": "EFSA reavaliou 12 amidos modificados (E1404–E1451) em 2017 e concluiu ausência de preocupação de segurança nos usos reportados.",
        "en": "EFSA re-evaluated 12 modified starches (E1404–E1451) in 2017 and found no safety concern at reported uses."
      },
      "authority": "EFSA ANS Panel (2017)",
      "reviewYear": 2017
    },
    "hazardVsExposureVsRisk": {
      "pt": "Sem perigo toxicológico relevante nas quantidades alimentares; a sua presença deve ser interpretada sobretudo no contexto do grau de processamento do produto global.",
      "en": "No relevant toxicological hazard at food levels; its presence is mainly relevant as context for overall food processing level."
    },
    "populationGroups": {
      "children": null,
      "pregnancy": null,
      "specificSensitivities": {
        "pt": "Se derivado de trigo contendo glúten, a origem deve ser indicada no rótulo (Reg. UE 1169/2011).",
        "en": "If derived from gluten-containing wheat, the source must be stated on the label (Reg. EU 1169/2011)."
      }
    },
    "isSouthamptonSix": false,
    "isSweetener": false,
    "isUltraProcessingMarker": true,
    "regulationNote": "Regulamento (CE) n.º 1333/2008 (E1404–E1451)",
    "classification": "GENERALLY_NEUTRAL",
    "evidenceLevel": "HIGH",
    "validationStatus": "CURATED_PRIMARY_SOURCES",
    "references": [
      {
        "title": "Re-evaluation of oxidised starch (E 1404) and other modified starches as food additives",
        "year": 2017,
        "authority": "EFSA Journal 2017;15(10):4911",
        "studyType": {
          "pt": "Parecer científico / Revisão",
          "en": "Scientific opinion / Review"
        },
        "url": "https://doi.org/10.2903/j.efsa.2017.4911",
        "evidenceLevel": "HIGH"
      }
    ],
    "lastReviewed": "2026-12-23",
    "changelog": [
      "2026-12-23: Entrada criada com parecer EFSA (2017)."
    ]
  }
];

export const SCIENTIFIC_CATALOG: CatalogEntry[] = [
  ...CORE_SCIENTIFIC_CATALOG,
  ...PRESERVATIVES_AND_ACIDS_CATALOG,
  ...PHOSPHATES_AND_TEXTURES_CATALOG,
  ...COLORS_SWEETENERS_INGREDIENTS_CATALOG
];

export const CATALOG_METADATA = {
  version: '2.1.0',
  lastUpdated: '2026-12-23',
  entryCount: SCIENTIFIC_CATALOG.length,
  sources: ['EFSA', 'WHO / OMS', 'JECFA', 'EUR-Lex', 'PubMed', 'DGS', 'ASAE']
} as const;

export function findCatalogEntryByIdOrCode(idOrCode: string): CatalogEntry | undefined {
  const key = idOrCode.trim().toLowerCase();
  return SCIENTIFIC_CATALOG.find(
    (item) => item.id.toLowerCase() === key || item.code.toLowerCase() === key
  );
}
