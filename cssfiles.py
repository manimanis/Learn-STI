import cssutils
import os

curdir = os.path.dirname(os.path.abspath(__file__))
cssdir = os.path.join(curdir, "css")

def get_css_content(filename):
    with open(os.path.join(cssdir, filename), "r", encoding="utf-8") as f:
        css_content = f.read()
        return cssutils.parseString(css_content, encoding="utf-8", validate=False)

css_content = get_css_content("CSS_Rapel.css")

for rule in css_content:
    print(rule)
