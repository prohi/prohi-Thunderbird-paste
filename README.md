# Paste Cleaner (Thunderbird)

Egy gombnyomással (vagy `Alt+Shift+K`) eltávolítja a beillesztett szövegből a háttérszínt és a betűszínt.
Ha van kijelölés, csak azt tisztítja, különben az egész levelet (az aláírást nem bántja).
A formázás többi része (táblázat, félkövér, listák, behúzás) megmarad.

## Telepítés

Thunderbird 115 alatt tesztelve.

1. Építés: `python build.py` → `paste-cleaner.xpi`
2. Az aláíratlan kiegészítőhöz a Thunderbirdben: `about:config` → `xpinstall.signatures.required` = `false`
3. Eszközök → Kiegészítők és témák → fogaskerék → *Kiegészítő telepítése fájlból…* → `paste-cleaner.xpi`

Ideiglenes betöltés (fejlesztéshez, újraindításig él, nem kell hozzá beállítás):
Kiegészítők → fogaskerék → *Kiegészítők hibakeresése* → *Ideiglenes kiegészítő betöltése…* → `manifest.json`

A gomb az írás-ablak eszköztárán jelenik meg. A billentyűparancs a Kiegészítők → fogaskerék →
*Kiegészítő-gyorsbillentyűk kezelése* alatt módosítható.

## Licenc

MIT
