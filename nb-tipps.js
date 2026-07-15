/*!
 * No Barrier Tipps — das ehrliche Barrierefreiheits-Hilfe-Widget.
 * Zeigt Nutzern die eingebauten Bordmittel ihres Geräts (Lupe, Vorlesen,
 * Kontrast, Diktat …) — verändert die Seite NICHT und ersetzt keine
 * barrierefreie Gestaltung. Kein Tracking, keine Cookies, keine Requests.
 *
 * Einbinden:
 *   <script src="https://younameit.tv/wp-content/uploads/no-barrier/widget/nb-tipps.js" defer></script>
 *
 * Optionen (data-Attribute am Script-Tag):
 *   data-lang="auto|de|en|tr|fr|es|it|pl|ru|uk|ar|zh|hi|ja"   Startsprache (auto = Systemsprache)
 *   data-color="#0f766e"                             Akzentfarbe (Button/Rahmen)
 *   data-position="bottom-left|bottom-right|inline"
 *   data-label="Eigener Buttontext"
 *
 * KOSTENLOS & Open Source (MIT). Bitte die Namensnennung im Fußtext
 * (⌨️ No Barrier Tipps · Sascha Manke, verlinkt) sichtbar lassen.
 * Quelle: github.com/spm231177-coder/no-barrier-tips
 *
 * (c) Sascha Manke / You Name It — younameit.tv/no-barrier — v1.4.0 — MIT-Lizenz
 * v1.1.0: Vorlesen- + Größer-Knopf („Barrierefreiheit in der Barrierefreiheit")
 * v1.2.0: Sprachwahl im Dialog, 10 Sprachen (inkl. RTL für Arabisch), größere Symbole
 * v1.3.0: Mandarin, Hindi, Japanisch — 13 Sprachen
 * v1.3.1: feste Namensnennung + Backlink im Fußtext
 * v1.4.0: MIT-Lizenz, dezenter Spenden-Link (PayPal.me)
 */
(function () {
    'use strict';

    var script = document.currentScript;
    var ds = (script && script.dataset) || {};
    var cfg = {
        lang: ds.lang || 'auto',
        color: ds.color || '#0f766e',
        position: ds.position || 'bottom-left',
        label: ds.label || ''
    };

    /* ---------------- Betriebssystem erkennen ---------------- */
    function pickOS() {
        var ua = navigator.userAgent || '';
        if (/Android/i.test(ua)) { return 'android'; }
        if (/iPhone|iPad|iPod/i.test(ua) || (/Mac/i.test(ua) && navigator.maxTouchPoints > 1)) { return 'ios'; }
        if (/Mac/i.test(ua)) { return 'mac'; }
        return 'windows';
    }

    /* ---------------- Inhalte ----------------
       Je Tipp: { k: ['Taste', …], t: 'Text' } (Tastenkombi) oder { b: 'Fett:', t: 'Text' }.
       Übersetzungen tr/fr/es/it/pl/ru/uk/ar: KI-übersetzt — vor Markt-Einsatz
       von Muttersprachlern prüfen lassen. */
    var LANG_NAMES = {
        de: 'Deutsch', en: 'English', tr: 'Türkçe', fr: 'Français', es: 'Español',
        it: 'Italiano', pl: 'Polski', ru: 'Русский', uk: 'Українська', ar: 'العربية',
        zh: '中文', hi: 'हिन्दी', ja: '日本語'
    };
    var SPEAK_LOCALE = {
        de: 'de-DE', en: 'en-US', tr: 'tr-TR', fr: 'fr-FR', es: 'es-ES',
        it: 'it-IT', pl: 'pl-PL', ru: 'ru-RU', uk: 'uk-UA', ar: 'ar-SA',
        zh: 'zh-CN', hi: 'hi-IN', ja: 'ja-JP'
    };
    // Kurzwort „Spenden" je Sprache (separat, damit nicht 13 I18N-Blöcke wachsen)
    var DONATE_WORD = {
        de: 'Spenden', en: 'Donate', tr: 'Bağış', fr: 'Faire un don', es: 'Donar',
        it: 'Dona', pl: 'Wesprzyj', ru: 'Поддержать', uk: 'Підтримати', ar: 'تبرّع',
        zh: '捐赠', hi: 'दान करें', ja: '寄付'
    };
    var DONATE_URL = 'https://paypal.me/saschapaulmanke';

    var I18N = {
        de: {
            button: 'Barrierefrei-Tipps', title: 'Barrierefrei-Tipps für dein Gerät',
            intro: 'Vieles ist schon eingebaut — man muss nur wissen, wo. Sofort ausprobierbar:',
            close: 'Tipps schließen', read: 'Vorlesen', readStop: 'Stopp',
            readLabel: 'Diese Tipps vorlesen', bigger: 'Größer', biggerLabel: 'Text vergrößern, aktuell {p} Prozent',
            langLabel: 'Sprache wählen',
            footer: 'Dieses Widget ersetzt keine barrierefreie Gestaltung — es zeigt die Bordmittel deines Geräts.',
            footerLink: 'Mehr bei No Barrier',
            sections: {
                windows: { title: 'Windows', items: [
                    { k: ['Win', 'Plus'], t: 'Bildschirmlupe einschalten und vergrößern. Win + Esc beendet sie.' },
                    { k: ['Strg', 'Win', 'Eingabe'], t: 'Sprachausgabe an/aus: Windows liest den Bildschirm vor.' },
                    { k: ['Win', 'Strg', 'C'], t: 'Farbfilter an/aus (z. B. Graustufen). Einmalig freischalten: Einstellungen → Barrierefreiheit → Farbfilter.' },
                    { k: ['Linke Alt', 'Linke Umschalt', 'Druck'], t: 'Hoher Kontrast an/aus.' },
                    { k: ['Win', 'H'], t: 'Diktieren statt tippen — in fast jedem Textfeld.' },
                    { k: ['Strg', 'Mausrad'], t: 'Zoomt in Browser, Office und Explorer.' },
                    { k: ['Win', 'U'], t: 'Öffnet alle Barrierefreiheit-Einstellungen.' }
                ]},
                android: { title: 'Android', items: [
                    { b: 'Lupe:', t: 'dreimal schnell aufs Display tippen. Einmalig aktivieren: Einstellungen → Eingabehilfe → Vergrößerung.' },
                    { b: 'Vorlesen (TalkBack):', t: 'beide Lautstärketasten drei Sekunden gedrückt halten.' },
                    { b: 'Live-Untertitel:', t: 'untertitelt Videos und Sprachnachrichten — Einstellungen → Eingabehilfe → Live-Untertitel.' },
                    { b: 'Markiertes vorlesen:', t: '„Auswählen und sprechen" in der Eingabehilfe aktivieren.' },
                    { b: 'Alles größer:', t: 'Einstellungen → Anzeige → Schriftgröße und Anzeigegröße.' }
                ]},
                ios: { title: 'iPhone & iPad', items: [
                    { b: 'Kurzbefehl:', t: 'Seitentaste dreimal drücken — öffnet Lupe, Zoom oder VoiceOver (einmalig wählbar unter Bedienungshilfen).' },
                    { b: 'Zoom:', t: 'mit drei Fingern doppeltippen (nach Aktivierung unter Bedienungshilfen → Zoom).' },
                    { b: 'Vorlesen:', t: 'mit zwei Fingern vom oberen Rand nach unten streichen („Bildschirm sprechen").' },
                    { b: 'Alles größer:', t: 'Einstellungen → Anzeige & Helligkeit → Textgröße.' }
                ]},
                mac: { title: 'Mac', items: [
                    { k: ['Cmd', 'Wahl', '8'], t: 'Bildschirm-Zoom an/aus.' },
                    { k: ['Cmd', 'F5'], t: 'VoiceOver (Vorlesen) an/aus.' },
                    { k: ['Cmd', 'Plus'], t: 'Vergrößert die Ansicht in Browsern und vielen Apps.' },
                    { b: 'Alle Optionen:', t: 'Apple-Menü → Systemeinstellungen → Bedienungshilfen.' }
                ]}
            }
        },
        en: {
            button: 'Accessibility tips', title: 'Accessibility tips for your device',
            intro: 'A lot is already built in — you just need to know where. Try it right now:',
            close: 'Close tips', read: 'Read aloud', readStop: 'Stop',
            readLabel: 'Read these tips aloud', bigger: 'Bigger', biggerLabel: 'Enlarge text, currently {p} percent',
            langLabel: 'Choose language',
            footer: 'This widget does not replace accessible design — it shows the tools built into your device.',
            footerLink: 'More at No Barrier',
            sections: {
                windows: { title: 'Windows', items: [
                    { k: ['Win', 'Plus'], t: 'Turn on the Magnifier and zoom in. Win + Esc turns it off.' },
                    { k: ['Ctrl', 'Win', 'Enter'], t: 'Narrator on/off: Windows reads the screen aloud.' },
                    { k: ['Win', 'Ctrl', 'C'], t: 'Color filters on/off (e.g. grayscale). Enable once: Settings → Accessibility → Color filters.' },
                    { k: ['Left Alt', 'Left Shift', 'PrtScn'], t: 'High contrast on/off.' },
                    { k: ['Win', 'H'], t: 'Dictate instead of typing — in almost any text field.' },
                    { k: ['Ctrl', 'Mouse wheel'], t: 'Zooms in browsers, Office and Explorer.' },
                    { k: ['Win', 'U'], t: 'Opens all accessibility settings.' }
                ]},
                android: { title: 'Android', items: [
                    { b: 'Magnify:', t: 'triple-tap the screen. Enable once: Settings → Accessibility → Magnification.' },
                    { b: 'Screen reader (TalkBack):', t: 'hold both volume keys for three seconds.' },
                    { b: 'Live Caption:', t: 'captions videos and voice messages — Settings → Accessibility → Live Caption.' },
                    { b: 'Read selection:', t: 'enable "Select to Speak" in Accessibility.' },
                    { b: 'Make it bigger:', t: 'Settings → Display → Font size and Display size.' }
                ]},
                ios: { title: 'iPhone & iPad', items: [
                    { b: 'Shortcut:', t: 'triple-click the side button — opens Magnifier, Zoom or VoiceOver (choose once in Accessibility).' },
                    { b: 'Zoom:', t: 'double-tap with three fingers (after enabling Accessibility → Zoom).' },
                    { b: 'Read aloud:', t: 'swipe down from the top with two fingers ("Speak Screen").' },
                    { b: 'Make it bigger:', t: 'Settings → Display & Brightness → Text Size.' }
                ]},
                mac: { title: 'Mac', items: [
                    { k: ['Cmd', 'Option', '8'], t: 'Screen zoom on/off.' },
                    { k: ['Cmd', 'F5'], t: 'VoiceOver (screen reader) on/off.' },
                    { k: ['Cmd', 'Plus'], t: 'Enlarges the view in browsers and many apps.' },
                    { b: 'All options:', t: 'Apple menu → System Settings → Accessibility.' }
                ]}
            }
        },
        tr: {
            button: 'Erişilebilirlik ipuçları', title: 'Cihazın için erişilebilirlik ipuçları',
            intro: 'Çoğu özellik zaten cihazında var — sadece yerini bilmek gerekiyor. Hemen dene:',
            close: 'İpuçlarını kapat', read: 'Sesli oku', readStop: 'Durdur',
            readLabel: 'Bu ipuçlarını sesli oku', bigger: 'Büyüt', biggerLabel: 'Metni büyüt, şu an yüzde {p}',
            langLabel: 'Dil seç',
            footer: 'Bu araç erişilebilir tasarımın yerini tutmaz — cihazındaki hazır araçları gösterir.',
            footerLink: 'Daha fazlası: No Barrier',
            sections: {
                windows: { title: 'Windows', items: [
                    { k: ['Win', 'Artı'], t: 'Büyüteci aç ve yakınlaştır. Win + Esc kapatır.' },
                    { k: ['Ctrl', 'Win', 'Enter'], t: 'Ekran okuyucu açık/kapalı: Windows ekranı sesli okur.' },
                    { k: ['Win', 'Ctrl', 'C'], t: 'Renk filtreleri açık/kapalı (örn. gri tonlama). Bir kez etkinleştir: Ayarlar → Erişilebilirlik → Renk filtreleri.' },
                    { k: ['Sol Alt', 'Sol Shift', 'PrtScn'], t: 'Yüksek karşıtlık açık/kapalı.' },
                    { k: ['Win', 'H'], t: 'Yazmak yerine dikte et — hemen her metin alanında.' },
                    { k: ['Ctrl', 'Fare tekeri'], t: 'Tarayıcıda, Office\'te ve Gezgin\'de yakınlaştırır.' },
                    { k: ['Win', 'U'], t: 'Tüm erişilebilirlik ayarlarını açar.' }
                ]},
                android: { title: 'Android', items: [
                    { b: 'Büyüteç:', t: 'ekrana üç kez hızlıca dokun. Bir kez etkinleştir: Ayarlar → Erişilebilirlik → Büyütme.' },
                    { b: 'Sesli okuma (TalkBack):', t: 'iki ses tuşunu üç saniye basılı tut.' },
                    { b: 'Canlı Altyazı:', t: 'videolara ve sesli mesajlara otomatik altyazı — Ayarlar → Erişilebilirlik → Canlı Altyazı.' },
                    { b: 'Seçileni oku:', t: 'Erişilebilirlik içinde "Seç ve Seslendir" özelliğini aç.' },
                    { b: 'Her şey daha büyük:', t: 'Ayarlar → Ekran → Yazı tipi boyutu ve Ekran boyutu.' }
                ]},
                ios: { title: 'iPhone & iPad', items: [
                    { b: 'Kısayol:', t: 'yan tuşa üç kez bas — Büyüteç, Yakınlaştırma veya VoiceOver açılır (Erişilebilirlik altında bir kez seç).' },
                    { b: 'Yakınlaştırma:', t: 'üç parmakla çift dokun (Erişilebilirlik → Yakınlaştırma açıldıktan sonra).' },
                    { b: 'Sesli okuma:', t: 'iki parmakla üstten aşağı kaydır ("Ekranı Seslendir").' },
                    { b: 'Her şey daha büyük:', t: 'Ayarlar → Ekran ve Parlaklık → Metin Boyutu.' }
                ]},
                mac: { title: 'Mac', items: [
                    { k: ['Cmd', 'Option', '8'], t: 'Ekran yakınlaştırma açık/kapalı.' },
                    { k: ['Cmd', 'F5'], t: 'VoiceOver (sesli okuma) açık/kapalı.' },
                    { k: ['Cmd', 'Artı'], t: 'Tarayıcıda ve birçok uygulamada görünümü büyütür.' },
                    { b: 'Tüm seçenekler:', t: 'Apple menüsü → Sistem Ayarları → Erişilebilirlik.' }
                ]}
            }
        },
        fr: {
            button: 'Astuces accessibilité', title: 'Astuces accessibilité pour ton appareil',
            intro: 'Beaucoup est déjà intégré — il suffit de savoir où. À essayer tout de suite :',
            close: 'Fermer les astuces', read: 'Lire à voix haute', readStop: 'Stop',
            readLabel: 'Lire ces astuces à voix haute', bigger: 'Plus grand', biggerLabel: 'Agrandir le texte, actuellement {p} pour cent',
            langLabel: 'Choisir la langue',
            footer: 'Ce widget ne remplace pas une conception accessible — il montre les outils intégrés de ton appareil.',
            footerLink: 'Plus sur No Barrier',
            sections: {
                windows: { title: 'Windows', items: [
                    { k: ['Win', 'Plus'], t: 'Activer la Loupe et zoomer. Win + Échap la ferme.' },
                    { k: ['Ctrl', 'Win', 'Entrée'], t: 'Narrateur marche/arrêt : Windows lit l\'écran à voix haute.' },
                    { k: ['Win', 'Ctrl', 'C'], t: 'Filtres de couleur (p. ex. niveaux de gris). Activer une fois : Paramètres → Accessibilité → Filtres de couleur.' },
                    { k: ['Alt gauche', 'Maj gauche', 'Impr'], t: 'Contraste élevé marche/arrêt.' },
                    { k: ['Win', 'H'], t: 'Dicter au lieu de taper — dans presque tout champ de texte.' },
                    { k: ['Ctrl', 'Molette'], t: 'Zoome dans le navigateur, Office et l\'Explorateur.' },
                    { k: ['Win', 'U'], t: 'Ouvre tous les réglages d\'accessibilité.' }
                ]},
                android: { title: 'Android', items: [
                    { b: 'Loupe :', t: 'toucher trois fois l\'écran. Activer une fois : Paramètres → Accessibilité → Agrandissement.' },
                    { b: 'Lecture d\'écran (TalkBack) :', t: 'maintenir les deux touches de volume trois secondes.' },
                    { b: 'Sous-titres instantanés :', t: 'sous-titre vidéos et messages vocaux — Paramètres → Accessibilité.' },
                    { b: 'Lire la sélection :', t: 'activer « Sélectionner pour prononcer » dans l\'accessibilité.' },
                    { b: 'Tout agrandir :', t: 'Paramètres → Affichage → Taille de police et d\'affichage.' }
                ]},
                ios: { title: 'iPhone & iPad', items: [
                    { b: 'Raccourci :', t: 'appuyer trois fois sur le bouton latéral — ouvre Loupe, Zoom ou VoiceOver (à choisir une fois dans Accessibilité).' },
                    { b: 'Zoom :', t: 'toucher deux fois avec trois doigts (après activation dans Accessibilité → Zoom).' },
                    { b: 'Lecture :', t: 'balayer du haut vers le bas avec deux doigts (« Énoncer l\'écran »).' },
                    { b: 'Tout agrandir :', t: 'Réglages → Luminosité et affichage → Taille du texte.' }
                ]},
                mac: { title: 'Mac', items: [
                    { k: ['Cmd', 'Option', '8'], t: 'Zoom écran marche/arrêt.' },
                    { k: ['Cmd', 'F5'], t: 'VoiceOver (lecture d\'écran) marche/arrêt.' },
                    { k: ['Cmd', 'Plus'], t: 'Agrandit l\'affichage dans les navigateurs et beaucoup d\'apps.' },
                    { b: 'Toutes les options :', t: 'Menu Pomme → Réglages Système → Accessibilité.' }
                ]}
            }
        },
        es: {
            button: 'Consejos de accesibilidad', title: 'Consejos de accesibilidad para tu dispositivo',
            intro: 'Mucho ya viene integrado — solo hay que saber dónde. Pruébalo ahora mismo:',
            close: 'Cerrar consejos', read: 'Leer en voz alta', readStop: 'Parar',
            readLabel: 'Leer estos consejos en voz alta', bigger: 'Más grande', biggerLabel: 'Ampliar texto, ahora {p} por ciento',
            langLabel: 'Elegir idioma',
            footer: 'Este widget no sustituye un diseño accesible — muestra las herramientas integradas de tu dispositivo.',
            footerLink: 'Más en No Barrier',
            sections: {
                windows: { title: 'Windows', items: [
                    { k: ['Win', 'Más'], t: 'Activar la Lupa y ampliar. Win + Esc la cierra.' },
                    { k: ['Ctrl', 'Win', 'Intro'], t: 'Narrador sí/no: Windows lee la pantalla en voz alta.' },
                    { k: ['Win', 'Ctrl', 'C'], t: 'Filtros de color (p. ej. escala de grises). Activar una vez: Configuración → Accesibilidad → Filtros de color.' },
                    { k: ['Alt izq.', 'Mayús izq.', 'Impr'], t: 'Contraste alto sí/no.' },
                    { k: ['Win', 'H'], t: 'Dictar en vez de escribir — en casi cualquier campo de texto.' },
                    { k: ['Ctrl', 'Rueda del ratón'], t: 'Amplía en el navegador, Office y el Explorador.' },
                    { k: ['Win', 'U'], t: 'Abre todos los ajustes de accesibilidad.' }
                ]},
                android: { title: 'Android', items: [
                    { b: 'Lupa:', t: 'tocar la pantalla tres veces. Activar una vez: Ajustes → Accesibilidad → Ampliación.' },
                    { b: 'Lector (TalkBack):', t: 'mantener ambas teclas de volumen tres segundos.' },
                    { b: 'Subtítulos instantáneos:', t: 'subtitula vídeos y mensajes de voz — Ajustes → Accesibilidad.' },
                    { b: 'Leer lo seleccionado:', t: 'activar «Seleccionar para hablar» en Accesibilidad.' },
                    { b: 'Todo más grande:', t: 'Ajustes → Pantalla → Tamaño de fuente y de pantalla.' }
                ]},
                ios: { title: 'iPhone & iPad', items: [
                    { b: 'Atajo:', t: 'pulsar tres veces el botón lateral — abre Lupa, Zoom o VoiceOver (se elige una vez en Accesibilidad).' },
                    { b: 'Zoom:', t: 'doble toque con tres dedos (tras activarlo en Accesibilidad → Zoom).' },
                    { b: 'Leer en voz alta:', t: 'deslizar desde arriba con dos dedos («Leer pantalla»).' },
                    { b: 'Todo más grande:', t: 'Ajustes → Pantalla y brillo → Tamaño del texto.' }
                ]},
                mac: { title: 'Mac', items: [
                    { k: ['Cmd', 'Opción', '8'], t: 'Zoom de pantalla sí/no.' },
                    { k: ['Cmd', 'F5'], t: 'VoiceOver (lectura de pantalla) sí/no.' },
                    { k: ['Cmd', 'Más'], t: 'Amplía la vista en navegadores y muchas apps.' },
                    { b: 'Todas las opciones:', t: 'Menú Apple → Ajustes del Sistema → Accesibilidad.' }
                ]}
            }
        },
        it: {
            button: 'Consigli di accessibilità', title: 'Consigli di accessibilità per il tuo dispositivo',
            intro: 'Molto è già integrato — basta sapere dove. Da provare subito:',
            close: 'Chiudi i consigli', read: 'Leggi ad alta voce', readStop: 'Stop',
            readLabel: 'Leggi questi consigli ad alta voce', bigger: 'Più grande', biggerLabel: 'Ingrandisci il testo, ora {p} per cento',
            langLabel: 'Scegli la lingua',
            footer: 'Questo widget non sostituisce un design accessibile — mostra gli strumenti integrati del tuo dispositivo.',
            footerLink: 'Di più su No Barrier',
            sections: {
                windows: { title: 'Windows', items: [
                    { k: ['Win', 'Più'], t: 'Attiva la Lente di ingrandimento e ingrandisci. Win + Esc la chiude.' },
                    { k: ['Ctrl', 'Win', 'Invio'], t: 'Assistente vocale sì/no: Windows legge lo schermo.' },
                    { k: ['Win', 'Ctrl', 'C'], t: 'Filtri colore (es. scala di grigi). Attivare una volta: Impostazioni → Accessibilità → Filtri colore.' },
                    { k: ['Alt sx', 'Maiusc sx', 'Stamp'], t: 'Contrasto elevato sì/no.' },
                    { k: ['Win', 'H'], t: 'Dettare invece di digitare — in quasi ogni campo di testo.' },
                    { k: ['Ctrl', 'Rotellina'], t: 'Ingrandisce nel browser, in Office e in Esplora file.' },
                    { k: ['Win', 'U'], t: 'Apre tutte le impostazioni di accessibilità.' }
                ]},
                android: { title: 'Android', items: [
                    { b: 'Lente:', t: 'tocca lo schermo tre volte. Attivare una volta: Impostazioni → Accessibilità → Ingrandimento.' },
                    { b: 'Lettore (TalkBack):', t: 'tieni premuti entrambi i tasti volume per tre secondi.' },
                    { b: 'Sottotitoli live:', t: 'sottotitola video e messaggi vocali — Impostazioni → Accessibilità.' },
                    { b: 'Leggi la selezione:', t: 'attiva «Seleziona per ascoltare» nell\'Accessibilità.' },
                    { b: 'Tutto più grande:', t: 'Impostazioni → Display → Dimensioni carattere e schermo.' }
                ]},
                ios: { title: 'iPhone & iPad', items: [
                    { b: 'Scorciatoia:', t: 'premi tre volte il tasto laterale — apre Lente, Zoom o VoiceOver (si sceglie una volta in Accessibilità).' },
                    { b: 'Zoom:', t: 'doppio tocco con tre dita (dopo l\'attivazione in Accessibilità → Zoom).' },
                    { b: 'Leggi ad alta voce:', t: 'scorri dall\'alto con due dita («Leggi schermo»).' },
                    { b: 'Tutto più grande:', t: 'Impostazioni → Schermo e luminosità → Dimensione testo.' }
                ]},
                mac: { title: 'Mac', items: [
                    { k: ['Cmd', 'Opzione', '8'], t: 'Zoom schermo sì/no.' },
                    { k: ['Cmd', 'F5'], t: 'VoiceOver (lettura schermo) sì/no.' },
                    { k: ['Cmd', 'Più'], t: 'Ingrandisce la vista nei browser e in molte app.' },
                    { b: 'Tutte le opzioni:', t: 'Menu Apple → Impostazioni di Sistema → Accessibilità.' }
                ]}
            }
        },
        pl: {
            button: 'Wskazówki dostępności', title: 'Wskazówki dostępności dla twojego urządzenia',
            intro: 'Wiele jest już wbudowane — trzeba tylko wiedzieć gdzie. Wypróbuj od razu:',
            close: 'Zamknij wskazówki', read: 'Czytaj na głos', readStop: 'Stop',
            readLabel: 'Przeczytaj te wskazówki na głos', bigger: 'Większy', biggerLabel: 'Powiększ tekst, obecnie {p} procent',
            langLabel: 'Wybierz język',
            footer: 'Ten widżet nie zastępuje dostępnego projektowania — pokazuje narzędzia wbudowane w twoje urządzenie.',
            footerLink: 'Więcej na No Barrier',
            sections: {
                windows: { title: 'Windows', items: [
                    { k: ['Win', 'Plus'], t: 'Włącz Lupę i powiększ. Win + Esc ją zamyka.' },
                    { k: ['Ctrl', 'Win', 'Enter'], t: 'Narrator wł./wył.: Windows czyta ekran na głos.' },
                    { k: ['Win', 'Ctrl', 'C'], t: 'Filtry kolorów (np. skala szarości). Włącz raz: Ustawienia → Ułatwienia dostępu → Filtry kolorów.' },
                    { k: ['Lewy Alt', 'Lewy Shift', 'PrtScn'], t: 'Wysoki kontrast wł./wył.' },
                    { k: ['Win', 'H'], t: 'Dyktuj zamiast pisać — w prawie każdym polu tekstowym.' },
                    { k: ['Ctrl', 'Kółko myszy'], t: 'Powiększa w przeglądarce, Office i Eksploratorze.' },
                    { k: ['Win', 'U'], t: 'Otwiera wszystkie ustawienia ułatwień dostępu.' }
                ]},
                android: { title: 'Android', items: [
                    { b: 'Lupa:', t: 'trzykrotnie dotknij ekranu. Włącz raz: Ustawienia → Ułatwienia dostępu → Powiększenie.' },
                    { b: 'Czytnik (TalkBack):', t: 'przytrzymaj oba przyciski głośności przez trzy sekundy.' },
                    { b: 'Napisy na żywo:', t: 'napisy do filmów i wiadomości głosowych — Ustawienia → Ułatwienia dostępu.' },
                    { b: 'Czytaj zaznaczone:', t: 'włącz „Zaznacz, by odczytać" w ułatwieniach dostępu.' },
                    { b: 'Wszystko większe:', t: 'Ustawienia → Wyświetlacz → Rozmiar czcionki i ekranu.' }
                ]},
                ios: { title: 'iPhone & iPad', items: [
                    { b: 'Skrót:', t: 'naciśnij trzy razy boczny przycisk — otwiera Lupę, Zoom lub VoiceOver (wybierz raz w Dostępności).' },
                    { b: 'Zoom:', t: 'dwukrotnie stuknij trzema palcami (po włączeniu w Dostępność → Zoom).' },
                    { b: 'Czytanie:', t: 'przesuń dwoma palcami z góry w dół („Czytaj ekran").' },
                    { b: 'Wszystko większe:', t: 'Ustawienia → Ekran i jasność → Wielkość tekstu.' }
                ]},
                mac: { title: 'Mac', items: [
                    { k: ['Cmd', 'Option', '8'], t: 'Zoom ekranu wł./wył.' },
                    { k: ['Cmd', 'F5'], t: 'VoiceOver (czytnik ekranu) wł./wył.' },
                    { k: ['Cmd', 'Plus'], t: 'Powiększa widok w przeglądarkach i wielu aplikacjach.' },
                    { b: 'Wszystkie opcje:', t: 'Menu Apple → Ustawienia systemowe → Dostępność.' }
                ]}
            }
        },
        ru: {
            button: 'Подсказки доступности', title: 'Подсказки доступности для твоего устройства',
            intro: 'Многое уже встроено — нужно лишь знать где. Попробуй прямо сейчас:',
            close: 'Закрыть подсказки', read: 'Читать вслух', readStop: 'Стоп',
            readLabel: 'Прочитать эти подсказки вслух', bigger: 'Крупнее', biggerLabel: 'Увеличить текст, сейчас {p} процентов',
            langLabel: 'Выбрать язык',
            footer: 'Этот виджет не заменяет доступный дизайн — он показывает встроенные средства твоего устройства.',
            footerLink: 'Больше на No Barrier',
            sections: {
                windows: { title: 'Windows', items: [
                    { k: ['Win', 'Плюс'], t: 'Включить Лупу и увеличить. Win + Esc закрывает её.' },
                    { k: ['Ctrl', 'Win', 'Enter'], t: 'Экранный диктор вкл/выкл: Windows читает экран вслух.' },
                    { k: ['Win', 'Ctrl', 'C'], t: 'Цветовые фильтры (напр. оттенки серого). Включить один раз: Параметры → Специальные возможности → Цветовые фильтры.' },
                    { k: ['Левый Alt', 'Левый Shift', 'PrtScn'], t: 'Высокая контрастность вкл/выкл.' },
                    { k: ['Win', 'H'], t: 'Диктовка вместо набора — почти в любом текстовом поле.' },
                    { k: ['Ctrl', 'Колесо мыши'], t: 'Масштабирует в браузере, Office и Проводнике.' },
                    { k: ['Win', 'U'], t: 'Открывает все настройки специальных возможностей.' }
                ]},
                android: { title: 'Android', items: [
                    { b: 'Лупа:', t: 'трижды коснись экрана. Включить один раз: Настройки → Спец. возможности → Увеличение.' },
                    { b: 'Чтение экрана (TalkBack):', t: 'удерживай обе кнопки громкости три секунды.' },
                    { b: 'Живые субтитры:', t: 'субтитры к видео и голосовым — Настройки → Спец. возможности.' },
                    { b: 'Читать выделенное:', t: 'включи «Прослушать выбранное» в спец. возможностях.' },
                    { b: 'Всё крупнее:', t: 'Настройки → Экран → Размер шрифта и экрана.' }
                ]},
                ios: { title: 'iPhone & iPad', items: [
                    { b: 'Быстрая команда:', t: 'трижды нажми боковую кнопку — откроется Лупа, Увеличение или VoiceOver (выбирается один раз в Универсальном доступе).' },
                    { b: 'Увеличение:', t: 'дважды коснись тремя пальцами (после включения в Универсальный доступ → Увеличение).' },
                    { b: 'Чтение вслух:', t: 'проведи двумя пальцами сверху вниз («Проговаривание экрана»).' },
                    { b: 'Всё крупнее:', t: 'Настройки → Экран и яркость → Размер текста.' }
                ]},
                mac: { title: 'Mac', items: [
                    { k: ['Cmd', 'Option', '8'], t: 'Увеличение экрана вкл/выкл.' },
                    { k: ['Cmd', 'F5'], t: 'VoiceOver (чтение экрана) вкл/выкл.' },
                    { k: ['Cmd', 'Плюс'], t: 'Увеличивает вид в браузерах и многих программах.' },
                    { b: 'Все настройки:', t: 'Меню Apple → Системные настройки → Универсальный доступ.' }
                ]}
            }
        },
        uk: {
            button: 'Поради з доступності', title: 'Поради з доступності для твого пристрою',
            intro: 'Багато що вже вбудовано — треба лише знати де. Спробуй просто зараз:',
            close: 'Закрити поради', read: 'Читати вголос', readStop: 'Стоп',
            readLabel: 'Прочитати ці поради вголос', bigger: 'Більше', biggerLabel: 'Збільшити текст, зараз {p} відсотків',
            langLabel: 'Вибрати мову',
            footer: 'Цей віджет не замінює доступний дизайн — він показує вбудовані засоби твого пристрою.',
            footerLink: 'Більше на No Barrier',
            sections: {
                windows: { title: 'Windows', items: [
                    { k: ['Win', 'Плюс'], t: 'Увімкнути Лупу та збільшити. Win + Esc закриває її.' },
                    { k: ['Ctrl', 'Win', 'Enter'], t: 'Екранний диктор увімк/вимк: Windows читає екран уголос.' },
                    { k: ['Win', 'Ctrl', 'C'], t: 'Колірні фільтри (напр. відтінки сірого). Увімкнути один раз: Параметри → Спеціальні можливості → Колірні фільтри.' },
                    { k: ['Лівий Alt', 'Лівий Shift', 'PrtScn'], t: 'Високий контраст увімк/вимк.' },
                    { k: ['Win', 'H'], t: 'Диктуй замість набору — майже в будь-якому текстовому полі.' },
                    { k: ['Ctrl', 'Коліщатко миші'], t: 'Масштабує у браузері, Office та Провіднику.' },
                    { k: ['Win', 'U'], t: 'Відкриває всі налаштування спеціальних можливостей.' }
                ]},
                android: { title: 'Android', items: [
                    { b: 'Лупа:', t: 'тричі торкнись екрана. Увімкнути один раз: Налаштування → Спец. можливості → Збільшення.' },
                    { b: 'Читання екрана (TalkBack):', t: 'утримуй обидві кнопки гучності три секунди.' },
                    { b: 'Живі субтитри:', t: 'субтитри до відео та голосових — Налаштування → Спец. можливості.' },
                    { b: 'Читати виділене:', t: 'увімкни «Прослухати вибране» у спец. можливостях.' },
                    { b: 'Все більше:', t: 'Налаштування → Екран → Розмір шрифту та екрана.' }
                ]},
                ios: { title: 'iPhone & iPad', items: [
                    { b: 'Швидка команда:', t: 'тричі натисни бічну кнопку — відкриє Лупу, Збільшення або VoiceOver (вибирається один раз у Доступності).' },
                    { b: 'Збільшення:', t: 'двічі торкнись трьома пальцями (після увімкнення в Доступність → Збільшення).' },
                    { b: 'Читання вголос:', t: 'проведи двома пальцями згори вниз («Промовляння екрана»).' },
                    { b: 'Все більше:', t: 'Параметри → Екран і яскравість → Розмір тексту.' }
                ]},
                mac: { title: 'Mac', items: [
                    { k: ['Cmd', 'Option', '8'], t: 'Збільшення екрана увімк/вимк.' },
                    { k: ['Cmd', 'F5'], t: 'VoiceOver (читання екрана) увімк/вимк.' },
                    { k: ['Cmd', 'Плюс'], t: 'Збільшує вигляд у браузерах і багатьох програмах.' },
                    { b: 'Усі налаштування:', t: 'Меню Apple → Системні параметри → Доступність.' }
                ]}
            }
        },
        ar: {
            dir: 'rtl',
            button: 'نصائح إمكانية الوصول', title: 'نصائح إمكانية الوصول لجهازك',
            intro: 'الكثير مدمج بالفعل — يكفي أن تعرف أين. جرّب الآن:',
            close: 'إغلاق النصائح', read: 'قراءة بصوت عالٍ', readStop: 'إيقاف',
            readLabel: 'اقرأ هذه النصائح بصوت عالٍ', bigger: 'أكبر', biggerLabel: 'تكبير النص، حاليًا {p} بالمئة',
            langLabel: 'اختيار اللغة',
            footer: 'هذه الأداة لا تغني عن التصميم الميسّر — إنها تعرض الأدوات المدمجة في جهازك.',
            footerLink: 'المزيد لدى No Barrier',
            sections: {
                windows: { title: 'Windows', items: [
                    { k: ['Win', '+'], t: 'تشغيل المكبّر والتقريب. Win + Esc يغلقه.' },
                    { k: ['Ctrl', 'Win', 'Enter'], t: 'الراوي تشغيل/إيقاف: يقرأ Windows الشاشة بصوت عالٍ.' },
                    { k: ['Win', 'Ctrl', 'C'], t: 'مرشحات الألوان (مثل التدرج الرمادي). فعّلها مرة واحدة: الإعدادات ← إمكانية الوصول ← مرشحات الألوان.' },
                    { k: ['Alt الأيسر', 'Shift الأيسر', 'PrtScn'], t: 'التباين العالي تشغيل/إيقاف.' },
                    { k: ['Win', 'H'], t: 'الإملاء بدل الكتابة — في أي حقل نص تقريبًا.' },
                    { k: ['Ctrl', 'عجلة الفأرة'], t: 'يقرّب في المتصفح وOffice ومستكشف الملفات.' },
                    { k: ['Win', 'U'], t: 'يفتح كل إعدادات إمكانية الوصول.' }
                ]},
                android: { title: 'Android', items: [
                    { b: 'المكبّر:', t: 'انقر على الشاشة ثلاث مرات. فعّله مرة واحدة: الإعدادات ← إمكانية الوصول ← التكبير.' },
                    { b: 'قارئ الشاشة (TalkBack):', t: 'اضغط مطولًا على زرّي الصوت لثلاث ثوانٍ.' },
                    { b: 'الترجمة الفورية:', t: 'ترجمة للفيديوهات والرسائل الصوتية — الإعدادات ← إمكانية الوصول.' },
                    { b: 'قراءة المحدد:', t: 'فعّل «التحديد للنطق» في إمكانية الوصول.' },
                    { b: 'كل شيء أكبر:', t: 'الإعدادات ← الشاشة ← حجم الخط وحجم العرض.' }
                ]},
                ios: { title: 'iPhone & iPad', items: [
                    { b: 'اختصار:', t: 'اضغط الزر الجانبي ثلاث مرات — يفتح المكبّر أو التكبير أو VoiceOver (يُختار مرة واحدة في تسهيلات الاستخدام).' },
                    { b: 'التكبير:', t: 'انقر مرتين بثلاثة أصابع (بعد التفعيل في تسهيلات الاستخدام ← التكبير).' },
                    { b: 'القراءة بصوت عالٍ:', t: 'اسحب بإصبعين من الأعلى إلى الأسفل («نطق الشاشة»).' },
                    { b: 'كل شيء أكبر:', t: 'الإعدادات ← الشاشة والإضاءة ← حجم النص.' }
                ]},
                mac: { title: 'Mac', items: [
                    { k: ['Cmd', 'Option', '8'], t: 'تكبير الشاشة تشغيل/إيقاف.' },
                    { k: ['Cmd', 'F5'], t: 'VoiceOver (قراءة الشاشة) تشغيل/إيقاف.' },
                    { k: ['Cmd', '+'], t: 'يكبّر العرض في المتصفحات وكثير من التطبيقات.' },
                    { b: 'كل الخيارات:', t: 'قائمة Apple ← إعدادات النظام ← تسهيلات الاستخدام.' }
                ]}
            }
        },
        zh: {
            button: '无障碍小贴士', title: '适合你设备的无障碍小贴士',
            intro: '很多功能已经内置——只需知道在哪里。马上试试：',
            close: '关闭小贴士', read: '朗读', readStop: '停止',
            readLabel: '朗读这些小贴士', bigger: '放大', biggerLabel: '放大文字，当前 {p}%',
            langLabel: '选择语言',
            footer: '此小工具不能替代无障碍设计——它只展示你设备的内置功能。',
            footerLink: '更多请见 No Barrier',
            sections: {
                windows: { title: 'Windows', items: [
                    { k: ['Win', '+'], t: '打开放大镜并放大。Win + Esc 关闭。' },
                    { k: ['Ctrl', 'Win', 'Enter'], t: '讲述人开/关：Windows 朗读屏幕内容。' },
                    { k: ['Win', 'Ctrl', 'C'], t: '颜色滤镜开/关（如灰度）。先启用一次：设置 → 辅助功能 → 颜色滤镜。' },
                    { k: ['左 Alt', '左 Shift', 'PrtScn'], t: '高对比度开/关。' },
                    { k: ['Win', 'H'], t: '语音输入代替打字——几乎适用于所有文本框。' },
                    { k: ['Ctrl', '鼠标滚轮'], t: '在浏览器、Office 和资源管理器中缩放。' },
                    { k: ['Win', 'U'], t: '打开全部辅助功能设置。' }
                ]},
                android: { title: 'Android', items: [
                    { b: '放大镜：', t: '快速点按屏幕三次。先启用一次：设置 → 无障碍 → 放大。' },
                    { b: '屏幕朗读 (TalkBack)：', t: '同时按住两个音量键三秒。' },
                    { b: '实时字幕：', t: '为视频和语音消息生成字幕——设置 → 无障碍 → 实时字幕。' },
                    { b: '朗读所选内容：', t: '在无障碍中启用「随选朗读」。' },
                    { b: '全部放大：', t: '设置 → 显示 → 字体大小和显示大小。' }
                ]},
                ios: { title: 'iPhone & iPad', items: [
                    { b: '快捷方式：', t: '连按三次侧边按钮——打开放大器、缩放或旁白（在辅助功能中选择一次）。' },
                    { b: '缩放：', t: '三指双击（先在 辅助功能 → 缩放 中启用）。' },
                    { b: '朗读：', t: '双指从屏幕顶部向下轻扫（「朗读屏幕」）。' },
                    { b: '全部放大：', t: '设置 → 显示与亮度 → 文字大小。' }
                ]},
                mac: { title: 'Mac', items: [
                    { k: ['Cmd', 'Option', '8'], t: '屏幕缩放开/关。' },
                    { k: ['Cmd', 'F5'], t: '旁白（屏幕朗读）开/关。' },
                    { k: ['Cmd', '+'], t: '在浏览器和许多应用中放大视图。' },
                    { b: '全部选项：', t: '苹果菜单 → 系统设置 → 辅助功能。' }
                ]}
            }
        },
        hi: {
            button: 'सुलभता सुझाव', title: 'आपके डिवाइस के लिए सुलभता सुझाव',
            intro: 'बहुत कुछ पहले से मौजूद है — बस जगह पता होनी चाहिए। अभी आज़माएँ:',
            close: 'सुझाव बंद करें', read: 'ज़ोर से पढ़ें', readStop: 'रोकें',
            readLabel: 'ये सुझाव ज़ोर से पढ़ें', bigger: 'बड़ा करें', biggerLabel: 'टेक्स्ट बड़ा करें, अभी {p} प्रतिशत',
            langLabel: 'भाषा चुनें',
            footer: 'यह विजेट सुलभ डिज़ाइन की जगह नहीं लेता — यह आपके डिवाइस के अंतर्निहित साधन दिखाता है।',
            footerLink: 'No Barrier पर और जानें',
            sections: {
                windows: { title: 'Windows', items: [
                    { k: ['Win', '+'], t: 'मैग्निफ़ायर चालू करें और ज़ूम करें। Win + Esc बंद करता है।' },
                    { k: ['Ctrl', 'Win', 'Enter'], t: 'नैरेटर चालू/बंद: Windows स्क्रीन ज़ोर से पढ़ता है।' },
                    { k: ['Win', 'Ctrl', 'C'], t: 'रंग फ़िल्टर चालू/बंद (जैसे ग्रेस्केल)। एक बार सक्षम करें: सेटिंग्स → सुलभता → रंग फ़िल्टर।' },
                    { k: ['बायाँ Alt', 'बायाँ Shift', 'PrtScn'], t: 'हाई कॉन्ट्रास्ट चालू/बंद।' },
                    { k: ['Win', 'H'], t: 'टाइप करने के बजाय बोलें — लगभग हर टेक्स्ट फ़ील्ड में।' },
                    { k: ['Ctrl', 'माउस व्हील'], t: 'ब्राउज़र, Office और एक्सप्लोरर में ज़ूम।' },
                    { k: ['Win', 'U'], t: 'सभी सुलभता सेटिंग्स खोलता है।' }
                ]},
                android: { title: 'Android', items: [
                    { b: 'मैग्निफ़ायर:', t: 'स्क्रीन पर तीन बार टैप करें। एक बार सक्षम करें: सेटिंग्स → सुलभता → मैग्निफ़िकेशन।' },
                    { b: 'स्क्रीन रीडर (TalkBack):', t: 'दोनों वॉल्यूम बटन तीन सेकंड दबाए रखें।' },
                    { b: 'लाइव कैप्शन:', t: 'वीडियो और वॉइस मैसेज के लिए कैप्शन — सेटिंग्स → सुलभता → लाइव कैप्शन।' },
                    { b: 'चयनित पढ़ें:', t: 'सुलभता में "Select to Speak" चालू करें।' },
                    { b: 'सब बड़ा:', t: 'सेटिंग्स → डिस्प्ले → फ़ॉन्ट साइज़ और डिस्प्ले साइज़।' }
                ]},
                ios: { title: 'iPhone & iPad', items: [
                    { b: 'शॉर्टकट:', t: 'साइड बटन तीन बार दबाएँ — मैग्निफ़ायर, ज़ूम या VoiceOver खुलता है (एक्सेसिबिलिटी में एक बार चुनें)।' },
                    { b: 'ज़ूम:', t: 'तीन उँगलियों से डबल-टैप (एक्सेसिबिलिटी → ज़ूम चालू करने के बाद)।' },
                    { b: 'ज़ोर से पढ़ें:', t: 'दो उँगलियों से ऊपर से नीचे स्वाइप करें ("स्क्रीन बोलें")।' },
                    { b: 'सब बड़ा:', t: 'सेटिंग्स → डिस्प्ले और ब्राइटनेस → टेक्स्ट साइज़।' }
                ]},
                mac: { title: 'Mac', items: [
                    { k: ['Cmd', 'Option', '8'], t: 'स्क्रीन ज़ूम चालू/बंद।' },
                    { k: ['Cmd', 'F5'], t: 'VoiceOver (स्क्रीन रीडर) चालू/बंद।' },
                    { k: ['Cmd', '+'], t: 'ब्राउज़र और कई ऐप्स में व्यू बड़ा करता है।' },
                    { b: 'सभी विकल्प:', t: 'Apple मेनू → सिस्टम सेटिंग्स → एक्सेसिबिलिटी।' }
                ]}
            }
        },
        ja: {
            button: 'アクセシビリティのヒント', title: 'あなたの端末のアクセシビリティのヒント',
            intro: '多くの機能はすでに内蔵されています——場所を知るだけ。今すぐ試せます：',
            close: 'ヒントを閉じる', read: '読み上げ', readStop: '停止',
            readLabel: 'このヒントを読み上げる', bigger: '拡大', biggerLabel: '文字を拡大、現在 {p} パーセント',
            langLabel: '言語を選択',
            footer: 'このウィジェットはアクセシブルなデザインの代わりにはなりません——端末の内蔵機能を紹介するものです。',
            footerLink: '詳しくは No Barrier へ',
            sections: {
                windows: { title: 'Windows', items: [
                    { k: ['Win', '+'], t: '拡大鏡をオンにしてズーム。Win + Esc で終了。' },
                    { k: ['Ctrl', 'Win', 'Enter'], t: 'ナレーターのオン/オフ：Windows が画面を読み上げます。' },
                    { k: ['Win', 'Ctrl', 'C'], t: 'カラーフィルター（例：グレースケール）。最初に有効化：設定 → アクセシビリティ → カラーフィルター。' },
                    { k: ['左 Alt', '左 Shift', 'PrtScn'], t: 'ハイコントラストのオン/オフ。' },
                    { k: ['Win', 'H'], t: '入力の代わりに音声入力——ほぼすべてのテキスト欄で。' },
                    { k: ['Ctrl', 'マウスホイール'], t: 'ブラウザーや Office、エクスプローラーでズーム。' },
                    { k: ['Win', 'U'], t: 'すべてのアクセシビリティ設定を開く。' }
                ]},
                android: { title: 'Android', items: [
                    { b: '拡大：', t: '画面を素早く3回タップ。最初に有効化：設定 → ユーザー補助 → 拡大。' },
                    { b: '読み上げ（TalkBack）：', t: '音量ボタン両方を3秒間長押し。' },
                    { b: '自動字幕起こし：', t: '動画や音声メッセージに字幕——設定 → ユーザー補助 → 自動字幕起こし。' },
                    { b: '選択して読み上げ：', t: 'ユーザー補助で「選択して読み上げ」をオン。' },
                    { b: 'すべて大きく：', t: '設定 → ディスプレイ → フォントサイズと表示サイズ。' }
                ]},
                ios: { title: 'iPhone & iPad', items: [
                    { b: 'ショートカット：', t: 'サイドボタンを3回押す——拡大鏡・ズーム・VoiceOver が開く（アクセシビリティで一度選択）。' },
                    { b: 'ズーム：', t: '3本指でダブルタップ（アクセシビリティ → ズームを有効化後）。' },
                    { b: '読み上げ：', t: '2本指で画面上端から下へスワイプ（「画面の読み上げ」）。' },
                    { b: 'すべて大きく：', t: '設定 → 画面表示と明るさ → 文字サイズ。' }
                ]},
                mac: { title: 'Mac', items: [
                    { k: ['Cmd', 'Option', '8'], t: '画面ズームのオン/オフ。' },
                    { k: ['Cmd', 'F5'], t: 'VoiceOver（読み上げ）のオン/オフ。' },
                    { k: ['Cmd', '+'], t: 'ブラウザーや多くのアプリで表示を拡大。' },
                    { b: 'すべての設定：', t: 'アップルメニュー → システム設定 → アクセシビリティ。' }
                ]}
            }
        }
    };

    function pickLang() {
        if (cfg.lang !== 'auto' && I18N[cfg.lang]) { return cfg.lang; }
        var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
        return I18N[nav] ? nav : 'en';
    }

    var os = pickOS();
    var lang = pickLang();

    /* ---------------- Shadow-Host + Styles ---------------- */
    var host = document.createElement('nb-tipps-widget');
    var root = host.attachShadow({ mode: 'open' });

    var floating = cfg.position !== 'inline';
    var side = cfg.position === 'bottom-right' ? 'right' : 'left';

    var style = document.createElement('style');
    style.textContent =
        ':host{all:initial}' +
        '.nbt-btn{' +
            (floating ? 'position:fixed;bottom:16px;' + side + ':16px;z-index:2147483000;' : 'position:static;') +
            'display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:10px 18px;' +
            'font:600 15px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;' +
            'color:#fff;background:' + cfg.color + ';border:2px solid ' + cfg.color + ';border-radius:999px;' +
            'cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.25);}' +
        '.nbt-btn:focus-visible{outline:3px solid #111;outline-offset:2px;box-shadow:0 0 0 5px #fff;}' +
        'dialog{max-width:640px;width:calc(100vw - 32px);max-height:80vh;padding:0;border:2px solid ' + cfg.color + ';' +
            'border-radius:12px;background:#fff;color:#111;font:400 15px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;}' +
        'dialog::backdrop{background:rgba(0,0,0,.6);}' +
        '.nbt-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 20px;border-bottom:1px solid #ddd;}' +
        '.nbt-head h2{margin:0;font-size:18px;font-weight:700;}' +
        '.nbt-close{min-width:44px;min-height:44px;font-size:22px;line-height:1;cursor:pointer;background:#f3f4f6;color:#111;border:1px solid #d1d5db;border-radius:8px;flex:0 0 auto;}' +
        '.nbt-close:focus-visible,.nbt-body a:focus-visible,summary:focus-visible,.nbt-lang:focus-visible{outline:3px solid ' + cfg.color + ';outline-offset:2px;}' +
        '.nbt-body{padding:4px 20px 20px;overflow-y:auto;max-height:calc(80vh - 80px);font-size:15px;}' +
        '.nbt-actions{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 4px;}' +
        '.nbt-action{flex:1 1 150px;display:inline-flex;align-items:center;justify-content:center;gap:10px;' +
            'min-height:56px;padding:8px 12px;font:700 16px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;' +
            'color:#fff;background:#1f2937;border:2px solid #1f2937;border-radius:10px;cursor:pointer;}' +
        '.nbt-action .ico{font-size:26px;line-height:1;}' +
        '.nbt-action:focus-visible{outline:3px solid ' + cfg.color + ';outline-offset:2px;}' +
        '.nbt-lang{flex:1 1 130px;min-height:56px;padding:8px 10px;font:700 16px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;' +
            'color:#111;background:#f3f4f6;border:2px solid #9ca3af;border-radius:10px;cursor:pointer;}' +
        '.nbt-intro{color:#374151;font-size:.93em;margin:12px 0 4px;}' +
        'details{border:1px solid #e5e7eb;border-radius:8px;margin:10px 0;padding:0 12px;}' +
        'summary{cursor:pointer;font-weight:700;font-size:1em;padding:10px 0;color:#111;}' +
        'ul{list-style:none;margin:0 0 12px;padding:0;}' +
        'li{margin:0 0 10px;font-size:1em;}' +
        'kbd{display:inline-block;padding:1px 7px;margin:0 1px;font-family:ui-monospace,Consolas,monospace;font-size:.87em;' +
            'color:#111;background:#f3f4f6;border:1px solid #9ca3af;border-bottom-width:2px;border-radius:4px;white-space:nowrap;direction:ltr;}' +
        '.nbt-foot{border-top:1px solid #ddd;margin-top:8px;padding-top:12px;font-size:.87em;color:#4b5563;}' +
        '.nbt-foot a{color:#1f2937;text-decoration:underline;}' +
        // Urheber-Nennung: auf fremden Seiten die einzige Stelle mit Name + Link.
        // Sprachneutral (Eigenname + Marke), daher in allen Sprachen identisch.
        '.nbt-credit{display:block;margin-top:8px;font-size:.85em;}' +
        '.nbt-credit a{color:#4b5563;text-decoration:none;}' +
        '.nbt-credit a:hover,.nbt-credit a:focus-visible{text-decoration:underline;}' +
        '.nbt-sep{color:#9ca3af;margin:0 6px;}' +
        '.nbt-donate{color:#4b5563;text-decoration:none;white-space:nowrap;}' +
        '.nbt-donate:hover,.nbt-donate:focus-visible{text-decoration:underline;}' +
        '.nbt-donate .heart{color:#e11d48;}';

    function el(tag, attrs, children) {
        var n = document.createElement(tag);
        if (attrs) { Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); }); }
        (children || []).forEach(function (c) { n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
        return n;
    }

    /* ---------------- Grundgerüst (sprachunabhängig) ---------------- */
    var btn = el('button', { type: 'button', 'class': 'nbt-btn' }, []);
    var title = el('h2', { id: 'nbt-title', tabindex: '-1' }, []);
    var closeBtn = el('button', { type: 'button', 'class': 'nbt-close' }, ['×']);

    var canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
    var icoRead = el('span', { 'class': 'ico', 'aria-hidden': 'true' }, ['🔊']);
    var readTxt = document.createTextNode('');
    var readBtn = el('button', { type: 'button', 'class': 'nbt-action' }, [icoRead, readTxt]);
    var icoBig = el('span', { 'class': 'ico', 'aria-hidden': 'true' }, ['🔍']);
    var bigTxt = document.createTextNode('');
    var bigBtn = el('button', { type: 'button', 'class': 'nbt-action', 'aria-live': 'polite' }, [icoBig, bigTxt]);

    // Sprachwahl: startet auf der Systemsprache, Wechsel rendert den Inhalt neu
    var langSel = el('select', { 'class': 'nbt-lang' }, []);
    Object.keys(LANG_NAMES).forEach(function (code) {
        langSel.appendChild(el('option', { value: code }, [LANG_NAMES[code]]));
    });
    langSel.value = lang;

    var actions = el('div', { 'class': 'nbt-actions' }, canSpeak ? [readBtn, bigBtn, langSel] : [bigBtn, langSel]);
    var intro = el('p', { 'class': 'nbt-intro' }, []);
    var sectionsWrap = el('div', null, []);
    var footTxt = document.createTextNode('');
    var footLink = el('a', { href: 'https://younameit.tv/no-barrier/', target: '_blank', rel: 'noopener noreferrer' }, []);
    // Feste Namensnennung + Backlink, dazu ein dezenter Spenden-Link (klein, im Fuß)
    var donateWord = document.createElement('span');
    var donateLink = el('a', { 'class': 'nbt-donate', href: DONATE_URL, target: '_blank', rel: 'noopener noreferrer' }, [
        el('span', { 'class': 'heart', 'aria-hidden': 'true' }, ['♥']),
        document.createTextNode(' '),
        donateWord
    ]);
    var credit = el('span', { 'class': 'nbt-credit' }, [
        el('a', { href: 'https://younameit.tv/no-barrier/', target: '_blank', rel: 'noopener noreferrer' },
            ['⌨️ No Barrier Tipps · Sascha Manke']),
        el('span', { 'class': 'nbt-sep', 'aria-hidden': 'true' }, ['·']),
        donateLink
    ]);
    var foot = el('p', { 'class': 'nbt-foot' }, [footTxt, footLink, credit]);
    var body = el('div', { 'class': 'nbt-body' }, [actions, intro, sectionsWrap, foot]);
    var dlg = el('dialog', { 'aria-labelledby': 'nbt-title' }, [
        el('div', { 'class': 'nbt-head' }, [title, closeBtn]),
        body
    ]);

    root.appendChild(style);
    root.appendChild(btn);
    root.appendChild(dlg);

    /* ---------------- Sprachabhängiges Rendern ---------------- */
    function renderItem(item) {
        var li = document.createElement('li');
        if (item.k) {
            item.k.forEach(function (key, i) {
                if (i > 0) { li.appendChild(document.createTextNode(' + ')); }
                li.appendChild(el('kbd', null, [key]));
            });
            li.appendChild(document.createTextNode(' — ' + item.t));
        } else {
            li.appendChild(el('strong', null, [item.b + ' ']));
            li.appendChild(document.createTextNode(item.t));
        }
        return li;
    }

    var reading = false;
    var speakGen = 0;
    function render() {
        var L = I18N[lang];
        stopReading();
        dlg.setAttribute('dir', L.dir || 'ltr');
        if (!cfg.label) { btn.textContent = ''; btn.append('⌨️ ', L.button); }
        else if (!btn.textContent) { btn.append('⌨️ ', cfg.label); }
        title.textContent = L.title;
        closeBtn.setAttribute('aria-label', L.close);
        intro.textContent = L.intro;
        readTxt.textContent = ' ' + L.read;
        readBtn.setAttribute('aria-label', L.readLabel);
        var pct = Math.round(scales[scaleIdx] * 100);
        bigTxt.textContent = ' ' + L.bigger + ' ' + pct + ' %';
        bigBtn.setAttribute('aria-label', L.biggerLabel.replace('{p}', pct));
        langSel.setAttribute('aria-label', L.langLabel);
        footTxt.textContent = L.footer + ' ';
        footLink.textContent = L.footerLink;
        var dw = DONATE_WORD[lang] || DONATE_WORD.en;
        donateWord.textContent = dw;
        donateLink.setAttribute('aria-label', dw + ' — PayPal');

        sectionsWrap.textContent = '';
        var order = [os].concat(['windows', 'android', 'ios', 'mac'].filter(function (s) { return s !== os; }));
        order.forEach(function (key, idx) {
            var sec = L.sections[key];
            var ul = document.createElement('ul');
            sec.items.forEach(function (it) { ul.appendChild(renderItem(it)); });
            sectionsWrap.appendChild(el('details', idx === 0 ? { open: '' } : null, [el('summary', null, [sec.title]), ul]));
        });
    }

    /* ---------------- Verhalten ---------------- */
    if (typeof dlg.showModal !== 'function') { return; }

    var scales = [1, 1.25, 1.5, 1.75];
    var scaleIdx = 0;

    btn.addEventListener('click', function () { dlg.showModal(); title.focus(); });
    closeBtn.addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) { dlg.close(); } });
    dlg.addEventListener('close', function () { stopReading(); btn.focus(); });

    bigBtn.addEventListener('click', function () {
        scaleIdx = (scaleIdx + 1) % scales.length;
        var L = I18N[lang];
        var pct = Math.round(scales[scaleIdx] * 100);
        body.style.fontSize = (15 * scales[scaleIdx]) + 'px';
        bigTxt.textContent = ' ' + L.bigger + ' ' + pct + ' %';
        bigBtn.setAttribute('aria-label', L.biggerLabel.replace('{p}', pct));
    });

    langSel.addEventListener('change', function () {
        if (I18N[langSel.value]) { lang = langSel.value; render(); }
    });

    function setReadState(on) {
        reading = on;
        var L = I18N[lang];
        icoRead.textContent = on ? '⏹' : '🔊';
        readTxt.textContent = ' ' + (on ? L.readStop : L.read);
    }
    function stopReading() {
        speakGen++;
        if (canSpeak) { window.speechSynthesis.cancel(); }
        if (reading) { setReadState(false); }
    }
    if (canSpeak) {
        readBtn.addEventListener('click', function () {
            if (reading) { stopReading(); return; }
            var gen = ++speakGen;
            window.speechSynthesis.cancel();
            var L = I18N[lang];
            var parts = [L.title + '.', L.intro];
            sectionsWrap.querySelectorAll('details').forEach(function (det) {
                if (!det.open) { return; }
                parts.push(det.querySelector('summary').textContent + '.');
                det.querySelectorAll('li').forEach(function (li) { parts.push(li.textContent); });
            });
            var chunks = [];
            parts.forEach(function (p) {
                if (chunks.length && (chunks[chunks.length - 1] + ' ' + p).length <= 280) {
                    chunks[chunks.length - 1] += ' ' + p;
                } else { chunks.push(p); }
            });
            var i = 0;
            setReadState(true);
            var next = function () {
                if (gen !== speakGen) { return; }
                if (i >= chunks.length) { setReadState(false); return; }
                var u = new SpeechSynthesisUtterance(chunks[i++]);
                u.lang = SPEAK_LOCALE[lang] || 'en-US';
                var advanced = false;
                var advance = function () { if (!advanced) { advanced = true; next(); } };
                u.onend = advance;
                u.onerror = advance;
                window.speechSynthesis.speak(u);
            };
            setTimeout(next, 100);
        });
    }

    render();

    if (floating) {
        document.body.appendChild(host);
    } else if (script && script.parentNode) {
        script.parentNode.insertBefore(host, script);
    } else {
        document.body.appendChild(host);
    }

    /* Button-Textfarbe aus der TATSÄCHLICHEN Hintergrundfarbe ableiten —
       heller Akzent (z. B. Neongrün) bekommt schwarzen Text statt weißem. */
    function srgb(c) { c = c / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
    try {
        var bg = getComputedStyle(btn).backgroundColor || '';
        var m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
        if (m) {
            var lum = 0.2126 * srgb(+m[1]) + 0.7152 * srgb(+m[2]) + 0.0722 * srgb(+m[3]);
            btn.style.color = ((lum + 0.05) / 0.05) >= (1.05 / (lum + 0.05)) ? '#111' : '#fff';
        }
    } catch (e) { /* Standard bleibt weiß */ }
})();
