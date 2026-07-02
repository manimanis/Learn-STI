import cssutils
from pathlib import Path

# Désactive les messages d'avertissement de cssutils
cssutils.log.setLevel("FATAL")


def extract_rules(css_rules, context="GLOBAL"):
    """
    Extrait récursivement toutes les règles CSS.

    Retourne :
    {
        (contexte, selecteur): {
            propriete: valeur,
            ...
        }
    }
    """

    rules_dict = {}

    for rule in css_rules:

        # Règle CSS classique
        if rule.type == rule.STYLE_RULE:

            properties = {}

            for prop in rule.style:
                properties[prop.name.strip()] = prop.value.strip()

            key = (context, rule.selectorText.strip())
            rules_dict[key] = properties

        # Media query
        elif rule.type == rule.MEDIA_RULE:

            media_context = f"{context} > @media {rule.media.mediaText}"

            nested_rules = extract_rules(
                rule.cssRules,
                media_context
            )

            rules_dict.update(nested_rules)

    return rules_dict


def load_css_file(css_file):

    with open(css_file, "r", encoding="utf-8") as f:
        content = f.read()

    sheet = cssutils.parseString(content)

    return extract_rules(sheet.cssRules)


def compare_css(file1, file2):

    rules1 = load_css_file(file1)
    rules2 = load_css_file(file2)

    identical = []
    different = []
    only_file1 = []
    only_file2 = []

    keys1 = set(rules1.keys())
    keys2 = set(rules2.keys())

    common_keys = keys1 & keys2

    for key in sorted(common_keys):
        if rules1[key] == rules2[key]:
            identical.append(key)
        else:
            different.append(key)

    only_file1 = sorted(keys1 - keys2)
    only_file2 = sorted(keys2 - keys1)

    print("RÈGLES IDENTIQUES (dans les deux fichiers) : {}".format(len(identical)))
    print("=" * 80)
    for context, selector in identical:
        print(selector, rules1[context, selector])

    print("\n")
    print("RÈGLES DIFFÉRENTES")
    print("=" * 80)
    for context, selector in different:
        print(selector)
        print(rules1[context, selector])
        print(rules2[context, selector])
        print()


    # print("\n" + "=" * 80)
    # print("RÈGLES DIFFÉRENTES")
    # print("=" * 80)

    # for context, selector in different:

    #     print(f"\n[{context}] {selector}")

    #     props1 = rules1[(context, selector)]
    #     props2 = rules2[(context, selector)]

    #     all_props = sorted(set(props1.keys()) | set(props2.keys()))

    #     for prop in all_props:

    #         value1 = props1.get(prop, "<absent>")
    #         value2 = props2.get(prop, "<absent>")

    #         if value1 != value2:

    #             print(f"\n  Propriété : {prop}")
    #             print(f"     CSS1 : {value1}")
    #             print(f"     CSS2 : {value2}")

    # print(f"\nTotal : {len(different)}")

    # print("\n" + "=" * 80)
    # print(f"RÈGLES UNIQUEMENT DANS {Path(file1).name}")
    # print("=" * 80)

    # for context, selector in only_file1:
    #     print(f"[{context}] {selector}")

    # print(f"\nTotal : {len(only_file1)}")

    # print("\n" + "=" * 80)
    # print(f"RÈGLES UNIQUEMENT DANS {Path(file2).name}")
    # print("=" * 80)

    # for context, selector in only_file2:
    #     print(f"[{context}] {selector}")

    # print(f"\nTotal : {len(only_file2)}")


if __name__ == "__main__":

    compare_css(
        "css/CSS_Rapel.css",
        "css/css-rappel.css"
    )
