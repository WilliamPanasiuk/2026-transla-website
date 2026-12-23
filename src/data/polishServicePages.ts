import type { PageId, contentPage } from '@/i18n';

type PolishServicePage = ReturnType<typeof contentPage> & { parent: PageId; guide?: { url: string; label: string } };

export const polishServicePages: PolishServicePage[] = [{
  parent: 'business',
  path: '/uslugi/dla-firm/tlumaczenie-krs/',
  title: 'Tłumaczenie odpisu KRS online',
  heading: 'Tłumaczenie odpisu KRS i dokumentów spółki',
  eyebrow: 'Tłumaczenia dla firm',
  description: 'Zamów online tłumaczenie aktualnego lub pełnego odpisu KRS. Prześlij PDF i podaj język, aby otrzymać wycenę i termin realizacji.',
  lead: 'Prześlij odpis KRS i podaj język tłumaczenia. Sprawdzimy dokument i podamy cenę oraz termin przed zamówieniem.',
  sections: [
    {
      title: 'Aktualny lub pełny odpis KRS',
      text: 'Tłumaczymy aktualne i pełne odpisy z Krajowego Rejestru Sądowego. Jeśli odbiorca prosi o komplet dokumentów spółki, dołącz do wyceny także umowę spółki, uchwałę lub pełnomocnictwo.',
    },
    {
      title: 'Co wysłać do wyceny',
      text: 'Dołącz PDF odpisu, podaj język docelowy, kraj i nazwę instytucji, do której trafi przekład. Jeśli odbiorca wymaga poświadczenia lub określonej formy doręczenia, dopisz to w formularzu.',
    },
  ],
  faq: [
    ['Ile kosztuje tłumaczenie odpisu KRS?', 'Cena zależy od języka, objętości dokumentu i tego, czy tłumaczenie ma być przysięgłe. Podajemy ją po obejrzeniu pliku.'],
    ['Czy mogę przesłać PDF pobrany z e-KRS?', 'Tak, PDF wystarczy do wyceny. Prześlij cały dokument, a jeśli dołączasz inne dokumenty spółki, wyślij je razem z odpisem.'],
    ['Czy odpis KRS trzeba tłumaczyć przysięgle?', 'O wymaganej formie decyduje odbiorca. Przed zamówieniem zapytaj bank, urząd lub kontrahenta, czy przyjmie tłumaczenie zwykłe, czy wymaga poświadczonego.'],
    ['Ile trwa tłumaczenie KRS?', 'Termin podajemy z wyceną po sprawdzeniu języka i liczby stron. Jeśli masz termin złożenia dokumentów, podaj go w zgłoszeniu.'],
    ['Czy mogę zamówić tłumaczenie całego kompletu dokumentów spółki?', 'Tak. Do wyceny dołącz odpis KRS i pozostałe dokumenty, na przykład umowę spółki lub pełnomocnictwo. Zaznacz, które mają być tłumaczone przysięgle.'],
    ['W jakiej formie otrzymam tłumaczenie?', 'Przy zamówieniu ustalimy formę papierową lub elektroniczną. Jeśli odbiorca wymaga podpisu elektronicznego, podaj tę informację przy wycenie.'],
  ],
}, {
  parent: 'vehicle-documents',
  path: '/dokumenty-standardowe/dowod-rejestracyjny/',
  guide: { url: '/poradnik/rejestracja-samochodu-sprowadzonego-z-zagranicy/', label: 'Rejestracja auta z zagranicy – jakie dokumenty przygotować i kiedy je tłumaczyć?' },
  title: 'Tłumaczenie dowodu rejestracyjnego online',
  heading: 'Tłumaczenie przysięgłe dowodu rejestracyjnego',
  eyebrow: 'Dokumenty samochodowe',
  description: 'Zamów online tłumaczenie dowodu rejestracyjnego. Prześlij skan niemieckiego briefu, francuskiej carte grise lub dowodu z innego kraju.',
  lead: 'Prześlij czytelne zdjęcia lub skany dowodu rejestracyjnego. Podamy cenę i termin przed zamówieniem.',
  sections: [
    {
      title: 'Jak przygotować skany do wyceny?',
      text: 'Zrób zdjęcia przy równym świetle. Przed wysłaniem sprawdź, czy widać wszystkie wpisy.',
      items: [
        'Pokaż obie strony dowodu, razem z krawędziami dokumentu.',
        'Jeśli masz niemiecki brief w dwóch częściach, dołącz Teil I i Teil II.',
        'Przy francuskiej carte grise pokaż także adnotacje i pieczęcie.',
        'Podaj kraj wydania, język przekładu i termin wizyty w urzędzie.',
      ],
    },
    {
      title: 'Ile kosztuje tłumaczenie dowodu i umowy?',
      text: 'Ceny tłumaczeń dokumentów samochodowych zaczynają się od 59 zł za dokument. Jeśli dowód i umowa kupna auta kwalifikują się do stawki podstawowej, przykładowy koszt wynosi 2 × 59 zł = 118 zł. Język, liczba stron i dodatkowe wpisy mogą zmienić cenę. Po sprawdzeniu skanów podamy koszt i termin przed zamówieniem.',
    },
    {
      title: 'Które dokumenty przesłać?',
      text: 'Jeśli urząd prosi tylko o przekład adnotacji, zaznacz to w zapytaniu. Jeśli chcesz też wycenić umowę lub fakturę, dołącz ją do tej samej wiadomości.',
    },
  ],
  faq: [
    ['Ile kosztuje tłumaczenie dowodu rejestracyjnego?', 'Cena zależy od języka, liczby dokumentów i adnotacji. Podamy ją po sprawdzeniu skanów.'],
    ['Czy wystarczą zdjęcia dowodu?', 'Tak, do wyceny. Zrób czytelne zdjęcia wszystkich stron i dopisków. Jeśli odbiorca wymaga przekładu z oryginału, zaznacz to w zgłoszeniu.'],
    ['Czy trzeba przetłumaczyć mały i duży brief?', 'Prześlij obie posiadane części do sprawdzenia zakresu. Jeśli rejestrujesz pojazd, potwierdź w wydziale komunikacji, której części oraz jakich dodatkowych dokumentów wymaga.'],
    ['Czy mogę zamówić przekład umowy kupna lub faktury razem z dowodem?', 'Tak. Dołącz dokumenty do jednego zapytania, żeby otrzymać wycenę kompletu.'],
    ['Ile trwa tłumaczenie dowodu rejestracyjnego?', 'Termin potwierdzamy przy wycenie. Podaj datę wizyty w urzędzie, jeśli zależy Ci na konkretnym dniu.'],
  ],
}, {
  parent: 'documents',
  path: '/dokumenty-standardowe/akt-zgonu/',
  title: 'Tłumaczenie aktu zgonu online',
  heading: 'Tłumaczenie przysięgłe aktu zgonu',
  eyebrow: 'Dokumenty urzędowe',
  description: 'Zamów online tłumaczenie przysięgłe polskiego lub zagranicznego aktu zgonu. Prześlij skan do wyceny i ustalenia terminu.',
  lead: 'Prześlij skan aktu zgonu, podaj język docelowy i napisz, gdzie trafi przekład. Cenę i termin podamy przed zamówieniem.',
  sections: [
    { title: 'Polski lub zagraniczny akt zgonu', text: 'Przekład aktu zgonu bywa potrzebny w sprawach spadkowych, ubezpieczeniowych i urzędowych. Przed zamówieniem potwierdź u odbiorcy wymagany format dokumentu.' },
    { title: 'Co przesłać do wyceny', text: 'Dołącz wszystkie strony odpisu, również te z pieczęciami i dopiskami. Jeśli odbiorca wymaga przekładu dodatkowych dokumentów, prześlij je razem z aktem.' },
  ],
  faq: [
    ['Ile kosztuje tłumaczenie aktu zgonu?', 'Wycena zależy od języka, liczby stron i adnotacji. Cenę potwierdzimy po sprawdzeniu skanu.'],
    ['Czy mogę zamówić tłumaczenie zagranicznego aktu zgonu na polski?', 'Tak. Podaj kraj i język dokumentu oraz nazwę instytucji, do której trafi tłumaczenie.'],
    ['Czy wystarczy skan aktu zgonu?', 'Do wyceny wystarczy czytelny skan wszystkich stron. Jeśli odbiorca wymaga tłumaczenia sporządzonego z oryginału, podaj to w zgłoszeniu.'],
    ['Czy tłumaczenie może objąć też apostille?', 'Jeśli akt ma dołączone apostille, prześlij je do wyceny razem z aktem i zaznacz, czy potrzebujesz tłumaczenia obu dokumentów.'],
    ['Jak szybko otrzymam tłumaczenie aktu zgonu?', 'Termin podajemy z wyceną. Jeśli potrzebujesz papierowego przekładu, uwzględnij czas dostawy.'],
  ],
}, {
  parent: 'specialist',
  path: '/uslugi/specjalistyczne/tlumaczenie-dokumentacji-medycznej/',
  title: 'Tłumaczenie dokumentacji medycznej online',
  heading: 'Tłumaczenie dokumentacji medycznej',
  eyebrow: 'Tłumaczenia specjalistyczne',
  description: 'Zamów tłumaczenie wypisu ze szpitala lub wyników badań. Podaj język i zakres dokumentów, aby ustalić cenę, termin i sposób przekazania plików.',
  lead: 'Tłumaczymy wypisy ze szpitala i wyniki badań. Podaj język, liczbę stron i termin. Ustalimy, jak przekazać dokumenty do wyceny.',
  sections: [
    { title: 'Wypisy ze szpitala i wyniki badań', text: 'Jeśli dokumentacja składa się z wypisu i osobnych wyników, wskaż, które pliki mają być przetłumaczone. Możesz też zamówić wycenę całego kompletu.' },
    { title: 'Przekład dla lekarza, ubezpieczyciela lub urzędu', text: 'Przed zamówieniem sprawdź u odbiorcy, czy potrzebuje całego dokumentu, czy wybranych stron oraz czy wymaga tłumaczenia przysięgłego. Te informacje pomagają ustalić zakres i cenę.' },
  ],
  faq: [
    ['Ile kosztuje tłumaczenie dokumentacji medycznej?', 'Cena zależy od języka, objętości, czytelności i wymaganej formy tłumaczenia. Wyceniamy dokumenty indywidualnie.'],
    ['Czy mogę zamówić tłumaczenie samych wyników badań?', 'Tak. Podaj liczbę stron i język docelowy. Jeśli do dokumentu dołączono opisy lub tabele, uwzględnij je w zgłoszeniu.'],
    ['Czy potrzebuję tłumaczenia przysięgłego wypisu ze szpitala?', 'Zapytaj instytucję, która otrzyma dokument. Wymagania lekarza, ubezpieczyciela i urzędu mogą się różnić.'],
    ['Jak przesłać dokumenty do wyceny?', 'W pierwszym zgłoszeniu wystarczy typ dokumentu, język, liczba stron i oczekiwany termin. Uzgodnimy sposób przekazania plików zawierających dane medyczne.'],
    ['Ile trwa tłumaczenie wypisu albo wyników badań?', 'Termin potwierdzamy wraz z wyceną. Jeśli masz umówioną konsultację lub termin złożenia dokumentów, napisz nam, kiedy potrzebujesz przekładu.'],
  ],
}, {
  parent: 'vehicle-documents',
  path: '/dokumenty-standardowe/umowa-kupna-sprzedazy-samochodu/',
  title: 'Tłumaczenie umowy kupna samochodu z zagranicy',
  heading: 'Tłumaczenie umowy kupna samochodu',
  eyebrow: 'Dokumenty samochodowe',
  description: 'Prześlij zagraniczną umowę kupna samochodu do wyceny tłumaczenia na polski. Sprawdzimy język, pieczęcie i komplet dokumentów.',
  lead: 'Przy rejestracji auta sprowadzonego z zagranicy urząd może potrzebować tłumaczenia umowy potwierdzającej zakup. Prześlij dokument, a ustalimy zakres i termin.',
  sections: [
    { title: 'Umowa, faktura i ciąg własności', text: 'Dołącz wszystkie strony umowy, aneksy, pieczęcie i podpisy. Jeśli auto kupowano przez pośrednika lub kilku właścicieli, warto pokazać cały komplet dokumentów potwierdzających własność.' },
    { title: 'Sprawdź wymogi urzędu przed zamówieniem', text: 'Wydział komunikacji oceni, które dokumenty z Twojej sprawy trzeba przetłumaczyć. Unijny dowód rejestracyjny ma odrębne zasady, więc nie zakładaj, że tłumaczenia wymaga każdy dokument w zestawie.' },
  ],
  faq: [
    ['Czy zagraniczna umowa kupna auta wymaga tłumaczenia przysięgłego?', 'Co do zasady dokumenty w języku obcym składane przy rejestracji pojazdu wymagają tłumaczenia na polski. Przed zamówieniem potwierdź dokładny zakres w swoim wydziale komunikacji.'],
    ['Czy wystarczy zdjęcie umowy?', 'Czytelne zdjęcia wszystkich stron wystarczą do wyceny. Ustal z urzędem, czy wymaga okazania oryginału przy składaniu wniosku.'],
    ['Czy mogę przesłać fakturę i dowód rejestracyjny razem?', 'Tak. Wyceniamy komplet dokumentów, aby łatwiej ustalić potrzebny zakres tłumaczenia.'],
  ],
}, {
  parent: 'diploma',
  path: '/dokumenty-standardowe/suplement-do-dyplomu/',
  title: 'Tłumaczenie suplementu do dyplomu online',
  heading: 'Tłumaczenie suplementu do dyplomu',
  eyebrow: 'Dokumenty o wykształceniu',
  description: 'Tłumaczenie suplementu do dyplomu i wykazu ocen. Prześlij komplet stron i wymagania uczelni lub pracodawcy, aby otrzymać wycenę.',
  lead: 'Suplement opisuje program studiów, oceny i uzyskane kwalifikacje. Prześlij wszystkie strony i napisz, komu przedstawisz dokument.',
  sections: [
    { title: 'Najpierw sprawdź wersję wydaną przez uczelnię', text: 'Wiele uczelni wydaje suplement również po angielsku. Odbiorca może przyjąć taki dokument bez dodatkowego tłumaczenia. Zapytaj go o wymagany język i formę.' },
    { title: 'Zakres zależy od celu', text: 'Uczelnia, pracodawca i podmiot prowadzący nostryfikację mogą oczekiwać różnych dokumentów. W sprawie nostryfikacji tłumaczenie przysięgłe nie jest wymagane automatycznie; może zostać zażądane w szczególnie uzasadnionych przypadkach.' },
  ],
  faq: [
    ['Czy suplement trzeba tłumaczyć przysięgle?', 'Nie zawsze. Przed zamówieniem sprawdź wymagania instytucji, do której składasz dokumenty.'],
    ['Czy mogę przesłać tylko wybrane strony?', 'Do wyceny prześlij cały suplement. Zakres przekładu ustalimy według wymagań odbiorcy.'],
    ['Czy tłumaczenie suplementu wystarczy do uznania dyplomu?', 'Nie. Uznanie wykształcenia jest osobną procedurą; dokumenty i wymogi określa właściwa instytucja.'],
  ],
}];
