export interface Guide {
  slug: string;
  title: string;
  description: string;
  lead: string;
  category: string;
  sections: { title: string; paragraphs?: string[]; list?: string[] }[];
  sources: { label: string; url: string }[];
  services: { label: string; url: string }[];
}

export const guides: Guide[] = [
  {
    slug: 'rejestracja-samochodu-sprowadzonego-z-zagranicy',
    title: 'Rejestracja samochodu z zagranicy: dokumenty i tłumaczenia',
    description: 'Jak przygotować dokumenty do rejestracji auta sprowadzonego z UE lub spoza UE i kiedy potrzebne jest tłumaczenie przysięgłe.',
    lead: 'Zanim zamówisz tłumaczenie całego kompletu, sprawdź kraj pochodzenia auta i listę dokumentów wymaganych przez swój wydział komunikacji.',
    category: 'Samochód',
    sections: [
      { title: 'Co przygotować do rejestracji', paragraphs: ['Zwykle potrzebujesz wniosku, dokumentu potwierdzającego własność (umowy lub faktury), zagranicznego dowodu rejestracyjnego, tablic albo oświadczenia o ich braku oraz dokumentów dotyczących badania technicznego i ubezpieczenia. Zakres zależy od kraju pochodzenia i historii pojazdu.'], list: ['Auto z UE: sprawdź, czy potrzebny jest dokument dotyczący akcyzy lub zwolnienia z niej.', 'Auto spoza UE: urząd może wymagać dokumentu odprawy celnej.', 'Jeśli kupowałeś auto od pośrednika, przygotuj dokumenty pokazujące kolejne przeniesienia własności.'] },
      { title: 'Które dokumenty tłumaczyć', paragraphs: ['Dokumenty w języku obcym składane przy rejestracji co do zasady dołącza się z tłumaczeniem na polski. Wyjątkiem jest dowód rejestracyjny wydany przez państwo UE. Urząd może jednak poprosić o tłumaczenie krajowych wpisów, których nie opisują wspólne unijne kody.', 'Nie zlecaj z góry tłumaczenia unijnego dowodu w całości. Prześlij do wyceny także umowę, fakturę i adnotacje, a zakres potwierdź w wydziale komunikacji.'] },
      { title: 'Termin i kolejność', paragraphs: ['Właściciel ma zwykle 30 dni na złożenie wniosku o rejestrację po nabyciu lub sprowadzeniu pojazdu. Zacznij od sprawdzenia dokumentów, aby tłumaczenie nie opóźniło wizyty w urzędzie. Aktualną listę załączników i sposób złożenia wniosku znajdziesz na stronie gov.pl.'] },
    ],
    sources: [
      { label: 'Gov.pl — zarejestruj pojazd', url: 'https://www.gov.pl/web/gov/zarejestruj-pojazd' },
      { label: 'Rozporządzenie o rejestracji pojazdów, § 5', url: 'https://api.sejm.gov.pl/eli/acts/DU/2024/1709/text.html' },
    ],
    services: [{ label: 'Tłumaczenie dowodu rejestracyjnego – skany i przykładowa wycena', url: '/dokumenty-standardowe/dowod-rejestracyjny/' }, { label: 'Tłumaczenie dokumentów samochodowych', url: '/dokumenty-standardowe/dokumenty-samochodowe/' }, { label: 'Tłumaczenie umowy kupna auta', url: '/dokumenty-standardowe/umowa-kupna-sprzedazy-samochodu/' }],
  },
  {
    slug: 'przerejestrowanie-samochodu-kupionego-w-polsce',
    title: 'Przerejestrowanie samochodu kupionego w Polsce',
    description: 'Co przygotować po zakupie używanego auta w Polsce, jaki jest termin rejestracji i kiedy może przydać się tłumaczenie.',
    lead: 'Po zakupie auta zarejestrowanego w Polsce nowy właściciel składa wniosek o rejestrację. Samo zgłoszenie nabycia nie zastępuje tego kroku.',
    category: 'Samochód',
    sections: [
      { title: 'Dokumenty dla nowego właściciela', paragraphs: ['Przygotuj umowę sprzedaży lub fakturę, dowód rejestracyjny, tablice oraz pozostałe dokumenty wskazane przez właściwy urząd. Sprawdź aktualność badania technicznego i OC. Jeśli prawo własności wynika z kilku umów, zabierz cały ciąg dokumentów.'] },
      { title: 'Termin i zgłoszenie sprzedaży', paragraphs: ['Dla pojazdów nabytych od 1 stycznia 2024 r. nowy właściciel co do zasady składa wniosek o rejestrację w ciągu 30 dni. Osobne zgłoszenie nabycia dotyczy starszych zakupów. Sprzedający ma odrębny obowiązek zgłoszenia zbycia pojazdu.'] },
      { title: 'Kiedy w ogóle potrzebny jest tłumacz', paragraphs: ['Jeśli wszystkie dokumenty są po polsku, tłumaczenie zwykle nie jest częścią tej sprawy. Może być potrzebne, gdy dokument potwierdzający własność lub inny załącznik jest w języku obcym. Zakres potwierdź w wydziale komunikacji.'] },
    ],
    sources: [{ label: 'Gov.pl — zarejestruj pojazd', url: 'https://www.gov.pl/web/gov/zarejestruj-pojazd' }, { label: 'Gov.pl — zgłoś zbycie lub nabycie pojazdu', url: 'https://www.gov.pl/web/gov/zglos-zbycie-lub-nabycie-pojazdu-na-przyklad-sprzedaz-kupno-darowizne' }],
    services: [{ label: 'Tłumaczenie umowy kupna auta', url: '/dokumenty-standardowe/umowa-kupna-sprzedazy-samochodu/' }],
  },
  {
    slug: 'dowod-rejestracyjny-z-ue-czy-trzeba-tlumaczyc',
    title: 'Dowód rejestracyjny z UE: czy trzeba go tłumaczyć?',
    description: 'Wyjaśniamy wyjątek dla unijnych dowodów rejestracyjnych i sytuacje, w których urząd może poprosić o tłumaczenie wpisów.',
    lead: 'Odpowiedź brzmi: zwykle nie w całości. Warto jednak pokazać urzędowi dodatkowe wpisy i cały komplet dokumentów.',
    category: 'Samochód',
    sections: [
      { title: 'Wyjątek dla dokumentów z UE', paragraphs: ['Polskie przepisy zwalniają z obowiązku tłumaczenia dowód rejestracyjny wydany przez organ państwa członkowskiego UE. Wspólne kody pól są zrozumiałe bez pełnego przekładu dokumentu.'] },
      { title: 'Kiedy urząd może chcieć tłumaczenia', paragraphs: ['Jeżeli dowód zawiera krajowe adnotacje bez unijnych kodów i urząd ma wątpliwości co do ich znaczenia, może wymagać tłumaczenia tych informacji. Dotyczy to na przykład nietypowych uwag o pojeździe. Nie oznacza to automatycznie konieczności przetłumaczenia obu stron dokumentu.'] },
      { title: 'Umowa i faktura to osobne dokumenty', paragraphs: ['Wyjątek dla unijnego dowodu rejestracyjnego nie obejmuje automatycznie obcojęzycznej umowy sprzedaży czy faktury. Przed zamówieniem sprawdź w wydziale komunikacji, które załączniki w Twojej sprawie muszą mieć przekład.'] },
    ],
    sources: [{ label: 'Rozporządzenie o rejestracji pojazdów, § 5', url: 'https://api.sejm.gov.pl/eli/acts/DU/2024/1709/text.html' }, { label: 'Gov.pl — zarejestruj pojazd', url: 'https://www.gov.pl/web/gov/zarejestruj-pojazd' }],
    services: [{ label: 'Tłumaczenie dowodu rejestracyjnego', url: '/dokumenty-standardowe/dowod-rejestracyjny/' }, { label: 'Tłumaczenie umowy kupna auta', url: '/dokumenty-standardowe/umowa-kupna-sprzedazy-samochodu/' }],
  },
  {
    slug: 'zagraniczny-akt-urodzenia-w-polsce',
    title: 'Zagraniczny akt urodzenia w Polsce: transkrypcja i tłumaczenie',
    description: 'Kiedy zagraniczny akt urodzenia trzeba wpisać do polskiego rejestru i kiedy formularz wielojęzyczny zastępuje tłumaczenie.',
    lead: 'Wpisanie zagranicznego aktu do polskiego rejestru stanu cywilnego to transkrypcja. Potrzebne dokumenty zależą od kraju, w którym wydano akt.',
    category: 'Akty stanu cywilnego',
    sections: [
      { title: 'Zacznij od sprawdzenia odpisu', paragraphs: ['Do sprawy przygotuj zagraniczny odpis aktu urodzenia. Urząd stanu cywilnego lub konsulat poda wymagania dla Twojej sytuacji, w tym informacje o rodzicach i ewentualnych dodatkowych załącznikach.'] },
      { title: 'Dokument z UE i formularz wielojęzyczny', paragraphs: ['Dla dokumentu publicznego wydanego w państwie UE możesz poprosić organ wydający o wielojęzyczny formularz standardowy. To pomoc w tłumaczeniu dołączana do dokumentu, a nie samodzielny akt. W wielu sprawach pozwala uniknąć tłumaczenia przysięgłego. Dokumenty objęte unijnym rozporządzeniem nie wymagają apostille przy przedstawieniu w innym państwie UE.'] },
      { title: 'Gdy formularza nie ma', paragraphs: ['Urząd może wymagać tłumaczenia aktu na polski przez tłumacza przysięgłego. Prześlij do wyceny całość dokumentu, łącznie z pieczęciami i adnotacjami. Przed zamówieniem sprawdź również, czy potrzebne jest poświadczenie autentyczności dokumentu z danego kraju.'] },
    ],
    sources: [{ label: 'Unijny portal e-Justice — dokumenty publiczne', url: 'https://online-forms.e-justice.europa.eu/public-documents_en' }, { label: 'Gov.pl — przykład instrukcji transkrypcji aktu urodzenia', url: 'https://www.gov.pl/attachment/cb01ccd8-49ec-4c1f-8c83-078472d727a3' }],
    services: [{ label: 'Tłumaczenie aktu urodzenia', url: '/dokumenty-standardowe/akt-urodzenia/' }],
  },
  {
    slug: 'polski-akt-urodzenia-za-granica',
    title: 'Polski akt urodzenia za granicą: formularz, tłumaczenie, apostille',
    description: 'Jak przygotować polski akt urodzenia do użycia w innym kraju UE lub poza Unią i o co zapytać urząd odbierający.',
    lead: 'Najpierw zapytaj zagraniczny urząd, jaki odpis i jaką formę językową przyjmuje. To może oszczędzić koszt niepotrzebnego tłumaczenia.',
    category: 'Akty stanu cywilnego',
    sections: [
      { title: 'Użycie aktu w innym kraju UE', paragraphs: ['W sprawach objętych przepisami UE polski akt urodzenia może być przedstawiony z wielojęzycznym formularzem standardowym wydanym przez właściwy urząd. Formularz towarzyszy aktowi i często zastępuje tłumaczenie. Takie dokumenty publiczne nie wymagają apostille w innym państwie UE.'] },
      { title: 'Poza UE lub przy szczególnych wymaganiach', paragraphs: ['Sprawdź, czy państwo docelowe wymaga apostille, legalizacji, tłumaczenia przysięgłego albo określonej postaci odpisu. Sama pieczęć apostille potwierdza pochodzenie dokumentu; nie zastępuje tłumaczenia jego treści.'] },
      { title: 'Co przekazać do wyceny', paragraphs: ['Wyślij czytelny skan odpisu i ewentualnego apostille. Podaj kraj, urząd docelowy i jego wymagania co do formy tłumaczenia.'] },
    ],
    sources: [{ label: 'Your Europe — uznawanie dokumentów publicznych w UE', url: 'https://europa.eu/youreurope/citizens/family/couple/getting-public-documents-accepted/' }, { label: 'Gov.pl — potwierdź polski dokument do użycia za granicą', url: 'https://www.gov.pl/web/gov/potwierdz-polski-dokument-aby-uzywac-go-za-granica' }],
    services: [{ label: 'Tłumaczenie aktu urodzenia', url: '/dokumenty-standardowe/akt-urodzenia/' }],
  },
  {
    slug: 'uznanie-zagranicznego-dyplomu-w-polsce',
    title: 'Uznanie zagranicznego dyplomu w Polsce: kiedy nostryfikacja?',
    description: 'Jak sprawdzić, czy dyplom z zagranicy jest uznawany w Polsce i kiedy potrzebna jest nostryfikacja oraz tłumaczenie.',
    lead: 'Nostryfikacja nie jest pierwszym krokiem w każdej sprawie. Najpierw sprawdź status dyplomu w NAWA i wymagania uczelni albo pracodawcy.',
    category: 'Wykształcenie',
    sections: [
      { title: 'Sprawdź, czy dyplom jest już uznawany', paragraphs: ['Uznanie wykształcenia może wynikać z przepisów lub umowy międzynarodowej. W bazie KWALIFIKATOR prowadzonej przez NAWA sprawdzisz zasady dotyczące państwa i rodzaju dyplomu. Osobne reguły dotyczą dostępu do zawodu regulowanego.'] },
      { title: 'Gdy potrzebna jest nostryfikacja', paragraphs: ['Postępowanie prowadzi uprawniona uczelnia. Sprawdza dokumenty potwierdzające ukończenie studiów i program kształcenia. Lista załączników zależy od uczelni i sytuacji wnioskodawcy. Nie myl tej procedury z uznawaniem świadectwa szkolnego — to inna ścieżka.'] },
      { title: 'Czy trzeba od razu zamawiać tłumaczenie przysięgłe?', paragraphs: ['Nie. Według NAWA przepisy nie nakazują go automatycznie przy uznawaniu dyplomu. W postępowaniu nostryfikacyjnym podmiot może zażądać tłumaczenia przysięgłego w szczególnie uzasadnionych przypadkach. Jeśli uczelnia wydała dokumenty także po angielsku, zapytaj odbiorcę, czy przyjmie tę wersję.'] },
    ],
    sources: [{ label: 'NAWA — dyplom z innego kraju', url: 'https://www.nawa.gov.pl/uznawalnosc/podjecie-pracy-w-polsce/dyplom-z-innego-kraju' }, { label: 'NAWA — KWALIFIKATOR', url: 'https://www.nawa.gov.pl/uznawalnosc/system-kwalifikator' }, { label: 'NAWA — zasady tłumaczenia dokumentów o wykształceniu', url: 'https://nawa.gov.pl/images/Uznawalnosc/Zasady-tlumaczenia-dokumentow-o-wyksztalceniu.pdf' }],
    services: [{ label: 'Tłumaczenie dyplomu', url: '/dokumenty-standardowe/dyplom-studiow/' }, { label: 'Tłumaczenie suplementu', url: '/dokumenty-standardowe/suplement-do-dyplomu/' }],
  },
  {
    slug: 'apostille-a-tlumaczenie-przysiegle',
    title: 'Apostille a tłumaczenie przysięgłe: czym się różnią?',
    description: 'Kiedy potrzebujesz apostille lub legalizacji dokumentu, a kiedy jego tłumaczenia. Prosty przewodnik przed złożeniem dokumentów.',
    lead: 'Apostille potwierdza pochodzenie dokumentu urzędowego. Tłumaczenie przekazuje jego treść w innym języku. Odbiorca może wymagać jednego, obu albo żadnego z tych kroków.',
    category: 'Formalności',
    sections: [
      { title: 'Dwa różne cele', paragraphs: ['Apostille jest poświadczeniem autentyczności podpisu, pieczęci lub funkcji osoby podpisującej dokument. Nie potwierdza prawdziwości treści i jej nie tłumaczy. Tłumaczenie przysięgłe służy do przedstawienia treści dokumentu w wymaganym języku.'] },
      { title: 'Sprawdź kraj i rodzaj dokumentu', paragraphs: ['W relacjach między państwami UE część dokumentów publicznych, w tym akty stanu cywilnego, korzysta ze zwolnienia z apostille. Poza tym zakresem mogą obowiązywać inne zasady zależne od kraju, rodzaju dokumentu i umów międzynarodowych. Zapytaj instytucję odbierającą o pełny zestaw wymogów.'] },
      { title: 'Kolejność przed tłumaczeniem', paragraphs: ['Jeśli potrzebujesz apostille i przekładu, ustal najpierw, czy odbiorca chce również tłumaczenia samej klauzuli. Prześlij tłumaczowi cały komplet, który zamierzasz złożyć.'] },
    ],
    sources: [{ label: 'Gov.pl — potwierdź polski dokument do użycia za granicą', url: 'https://www.gov.pl/web/gov/potwierdz-polski-dokument-aby-uzywac-go-za-granica' }, { label: 'Unijny portal e-Justice — dokumenty publiczne', url: 'https://online-forms.e-justice.europa.eu/public-documents_en' }],
    services: [{ label: 'Tłumaczenia dokumentów', url: '/uslugi/dokumenty/' }],
  },
  {
    slug: 'zaswiadczenie-o-niekaralnosci-za-granica',
    title: 'Zaświadczenie o niekaralności za granicą: formularz czy tłumaczenie?',
    description: 'Jak uzyskać polskie zaświadczenie z KRK do użycia za granicą i kiedy formularz wielojęzyczny może zastąpić przekład.',
    lead: 'Najpierw ustal, w jakim kraju i w jakiej instytucji przedstawisz zaświadczenie. W części spraw w UE możesz zamówić urzędowy formularz wielojęzyczny.',
    category: 'Niekaralność',
    sections: [
      { title: 'Jak otrzymać dokument z KRK', paragraphs: ['Informację o osobie z Krajowego Rejestru Karnego można zamówić przez internet, w punkcie informacyjnym lub listownie. Przed złożeniem wniosku sprawdź, czy odbiorca wymaga dokumentu papierowego, czy przyjmie dokument elektroniczny.'], list: ['Zapytaj odbiorcę, jak świeże ma być zaświadczenie.', 'Sprawdź, czy potrzebuje samej informacji o niekaralności, czy także innych dokumentów.', 'Jeśli dokument będzie używany poza Polską, potwierdź wymogi dotyczące języka i poświadczenia autentyczności.'] },
      { title: 'Formularz wielojęzyczny w UE', paragraphs: ['Obywatel polski, który przedstawia w innym państwie UE zaświadczenie stwierdzające niekaralność, może wystąpić do KRK o wielojęzyczny formularz standardowy. Formularz jest wydawany jako załącznik do zaświadczenia i tylko do informacji o niefigurowaniu w kartotece karnej. Nie jest samodzielnym zaświadczeniem.'], },
      { title: 'Kiedy zamówić tłumaczenie', paragraphs: ['Jeśli nie spełniasz warunków uzyskania formularza, potrzebujesz języka spoza zakresu formularza albo odbiorca wymaga innej formy, zapytaj o tłumaczenie przysięgłe. Poza UE mogą obowiązywać dodatkowe wymogi, na przykład apostille. Prześlij do wyceny całe zaświadczenie wraz z dodatkowymi pieczęciami.'] },
    ],
    sources: [{ label: 'Gov.pl — uzyskaj zaświadczenie z KRK', url: 'https://www.gov.pl/web/gov/uzyskaj-zaswiadczenie-z-krajowego-rejestru-karnego' }, { label: 'KRK — formularz wielojęzyczny', url: 'https://www.gov.pl/web/krajowy-rejestr-karny/wydawanie-wielojezycznych-standardowych-formularzy-jako-zalacznikow-do-zaswiadczen-z-krajowego-rejestru-karnego2' }],
    services: [{ label: 'Tłumaczenie zaświadczenia o niekaralności', url: '/dokumenty-standardowe/zaswiadczenie-o-niekaralnosci/' }],
  },
  {
    slug: 'zagraniczne-zaswiadczenie-o-niekaralnosci-w-polsce',
    title: 'Zagraniczne zaświadczenie o niekaralności w polskim urzędzie',
    description: 'Jak przygotować zagraniczny dokument o niekaralności do złożenia w Polsce i kiedy potrzebny jest przekład.',
    lead: 'Nie ma jednej listy dokumentów dla wszystkich spraw. Sprawdź najpierw, czy polska instytucja rzeczywiście wymaga zaświadczenia z zagranicznego rejestru.',
    category: 'Niekaralność',
    sections: [
      { title: 'Ustal, jaki dokument jest wymagany', paragraphs: ['Polski pracodawca, urząd lub organizator postępowania może określić kraj, z którego ma pochodzić informacja o niekaralności, jej zakres i dopuszczalny wiek dokumentu. Nie zamawiaj przekładu przed sprawdzeniem tych wymogów.'] },
      { title: 'Dokument w obcym języku', paragraphs: ['W wielu polskich postępowaniach obcojęzyczny dokument składany jako dowód wymaga tłumaczenia na polski. Na przykład w sprawach pobytowych dokumenty obcojęzyczne służące za dowód składa się z tłumaczeniem przysięgłym. W innych sprawach potwierdź regułę u odbiorcy.'], list: ['Do wyceny prześlij wszystkie strony i załączniki.', 'Pokaż pieczęcie oraz ewentualne apostille.', 'Podaj nazwę instytucji i cel złożenia dokumentu.'] },
      { title: 'Pamiętaj o oryginale', paragraphs: ['Tłumaczenie nie zastępuje zagranicznego zaświadczenia. Urząd może chcieć zobaczyć jego oryginał lub odpowiednio poświadczoną kopię.'] },
    ],
    sources: [{ label: 'Ustawa o cudzoziemcach — dokumenty obcojęzyczne', url: 'https://api.sejm.gov.pl/eli/acts/DU/2024/769/text.html' }, { label: 'Mazowiecki Urząd Wojewódzki — dokumenty w sprawie pobytu', url: 'https://www.gov.pl/web/uw-mazowiecki/uzupelnianie-brakujacych-dokumentow-w-sprawie-pobyt-czasowy' }],
    services: [{ label: 'Tłumaczenie zaświadczenia o niekaralności', url: '/dokumenty-standardowe/zaswiadczenie-o-niekaralnosci/' }],
  },
  {
    slug: 'uznanie-zagranicznego-swiadectwa-szkolnego',
    title: 'Zagraniczne świadectwo szkolne w Polsce: uznanie i tłumaczenie',
    description: 'Jak sprawdzić, czy zagraniczne świadectwo szkolne wymaga uznania, kto rozpatruje sprawę i jakie tłumaczenie dołączyć.',
    lead: 'Świadectwo szkolne to nie dyplom uczelni. Inne zasady obowiązują przy kontynuowaniu nauki w szkole, a inne przy potwierdzaniu wykształcenia lub rekrutacji na studia.',
    category: 'Wykształcenie',
    sections: [
      { title: 'Najpierw określ cel', paragraphs: ['Jeśli uczeń chce kontynuować naukę w polskiej szkole, może nie być potrzebne osobne postępowanie o uznanie świadectwa. W innych sytuacjach świadectwo może być uznawane z mocy prawa albo w postępowaniu prowadzonym przez kuratora oświaty. Dla ubiegania się o przyjęcie na studia pierwszego stopnia lub jednolite magisterskie właściwe informacje wydaje NAWA.'] },
      { title: 'Postępowanie u kuratora', paragraphs: ['Kurator ustala, czy zagraniczny dokument potwierdza określony poziom wykształcenia lub uprawnienie do dalszej nauki. Aktualne przepisy przewidują przedstawienie dokumentów wraz z tłumaczeniem na polski. Wskazują, kto może je sporządzić lub poświadczyć; nie ogranicza się to wyłącznie do tłumacza przysięgłego wpisanego w Polsce.'], list: ['Przygotuj świadectwo i dokumenty o programie nauczania, jeśli są wymagane.', 'Sprawdź wymogi dotyczące oryginału, apostille lub legalizacji.', 'Poproś właściwe kuratorium o listę dokumentów dla konkretnego kraju i celu.'] },
      { title: 'Co przesłać tłumaczowi', paragraphs: ['Prześlij świadectwo, wykaz ocen i wszystkie wymagane załączniki, także pieczęcie i dopiski. Podaj, czy dokument trafi do kuratorium, uczelni czy pracodawcy.'] },
    ],
    sources: [{ label: 'MEN — wykształcenie uzyskane w zagranicznym systemie oświaty', url: 'https://www.gov.pl/web/edukacja/wyksztalcenie-uzyskane-w-zagranicznym-systemie-oswiaty' }, { label: 'Rozporządzenie z 22 grudnia 2025 r. — uznawanie świadectw', url: 'https://eli.gov.pl/api/acts/DU/2025/1848/text.pdf' }],
    services: [{ label: 'Tłumaczenie świadectwa szkolnego', url: '/dokumenty-standardowe/swiadectwo-szkolne/' }],
  },
  {
    slug: 'polskie-swiadectwo-szkolne-za-granica',
    title: 'Polskie świadectwo szkolne za granicą: apostille i przekład',
    description: 'Jak przygotować polskie świadectwo lub dokument maturalny do przedstawienia za granicą i dlaczego kolejność formalności ma znaczenie.',
    lead: 'Zagraniczna szkoła lub uczelnia określi, jaki dokument przyjmie. Zanim zamówisz tłumaczenie, sprawdź wymagania dotyczące apostille i formy dokumentu.',
    category: 'Wykształcenie',
    sections: [
      { title: 'Sprawdź rodzaj dokumentu', paragraphs: ['Inną instytucją poświadczającą może być właściwa dla szkoły kuratoria oświaty, a inną okręgowa komisja egzaminacyjna w przypadku dokumentów wydanych przez OKE. Na gov.pl można wybrać rodzaj dokumentu i sprawdzić, gdzie uzyskać wymagane poświadczenie.'] },
      { title: 'Apostille nie tłumaczy treści', paragraphs: ['Apostille potwierdza pochodzenie dokumentu; odbiorca może dodatkowo wymagać tłumaczenia. Przed zleceniem przekładu sprawdź, czy klauzula apostille również ma być przetłumaczona i czy instytucja przyjmie tłumaczenie elektroniczne.'] },
      { title: 'Do wyceny przygotuj komplet', paragraphs: ['Wyślij świadectwo, aneksy, wykaz ocen i otrzymane poświadczenia. Wskaż państwo, szkołę lub uczelnię docelową oraz oczekiwaną formę przekładu.'] },
    ],
    sources: [{ label: 'Gov.pl — potwierdź polski dokument do użycia za granicą', url: 'https://www.gov.pl/web/gov/potwierdz-polski-dokument-aby-uzywac-go-za-granica' }, { label: 'Przepisy o poświadczaniu szkolnych dokumentów', url: 'https://www.dziennikustaw.gov.pl/D2023000112001.pdf' }],
    services: [{ label: 'Tłumaczenie świadectwa szkolnego', url: '/dokumenty-standardowe/swiadectwo-szkolne/' }],
  },
  {
    slug: 'dokumenty-do-karty-pobytu-tlumaczenie',
    title: 'Dokumenty do karty pobytu: co trzeba tłumaczyć?',
    description: 'Jak przygotować obcojęzyczne dokumenty do sprawy pobytowej w Polsce i dlaczego lista załączników zależy od podstawy pobytu.',
    lead: 'W sprawie pobytowej tłumaczenia wymagają obcojęzyczne dokumenty składane jako dowód. Lista dokumentów zależy jednak od rodzaju wniosku i wezwania urzędu.',
    category: 'Pobyt w Polsce',
    sections: [
      { title: 'Nie ma jednego zestawu dla wszystkich', paragraphs: ['Przy pobycie związanym z pracą, rodziną lub nauką urząd może wymagać różnych dokumentów. Najpierw sprawdź listę załączników dla swojej podstawy pobytu oraz treść ewentualnego wezwania do uzupełnienia sprawy.'] },
      { title: 'Kiedy potrzebny jest tłumacz przysięgły', paragraphs: ['Dokumenty sporządzone w języku obcym, które służą jako dowód w postępowaniu pobytowym, składa się z tłumaczeniem na język polski wykonanym przez tłumacza przysięgłego. Nie oznacza to, że trzeba tłumaczyć każdy dokument, jaki masz w domu — tylko wymagane załączniki.'] },
      { title: 'Sprawdź formę dokumentów', paragraphs: ['Urząd może wymagać okazania oryginału albo kopii poświadczonej za zgodność. Prześlij do wyceny cały dokument z pieczęciami i adnotacjami, a przy składaniu sprawy kieruj się instrukcją właściwego urzędu wojewódzkiego.'] },
    ],
    sources: [{ label: 'Ustawa o cudzoziemcach — dokumenty obcojęzyczne', url: 'https://api.sejm.gov.pl/eli/acts/DU/2024/769/text.html' }, { label: 'Mazowiecki Urząd Wojewódzki — uzupełnianie dokumentów', url: 'https://www.gov.pl/web/uw-mazowiecki/uzupelnianie-brakujacych-dokumentow-w-sprawie-pobyt-czasowy' }],
    services: [{ label: 'Tłumaczenia dokumentów', url: '/uslugi/dokumenty/' }],
  },
  {
    slug: 'zagraniczny-akt-malzenstwa-w-polsce',
    title: 'Zagraniczny akt małżeństwa w Polsce: kiedy tłumaczenie?',
    description: 'Jak przygotować zagraniczny akt małżeństwa do wpisania do polskiego rejestru stanu cywilnego i kiedy wystarczy formularz wielojęzyczny.',
    lead: 'Przy transkrypcji zagranicznego aktu małżeństwa sprawdź najpierw, czy możesz uzyskać urzędowy odpis lub formularz wielojęzyczny.',
    category: 'Akty stanu cywilnego',
    sections: [
      { title: 'Czego dotyczy transkrypcja', paragraphs: ['To wpisanie treści zagranicznego aktu do polskiego rejestru stanu cywilnego. Do wniosku dołącza się zagraniczny odpis i inne dokumenty wymagane w konkretnej sprawie. Sprawdź instrukcję właściwego urzędu stanu cywilnego lub konsulatu.'] },
      { title: 'Dokument wydany w UE', paragraphs: ['Jeśli odpis wystawił urząd w państwie UE, możesz poprosić ten sam urząd o wielojęzyczny formularz standardowy. W określonych przypadkach zastąpi on tłumaczenie poświadczone. Formularz musi być poprawnie wypełniony i dołączony do aktu; urząd może poprosić o przekład, jeśli formularz nie wystarcza do zrozumienia treści.'] },
      { title: 'Nazwiska i dodatkowe wpisy', paragraphs: ['Niektóre zagraniczne akty nie wskazują nazwisk noszonych po ślubie. Konsulat wyjaśnia, że w takiej sytuacji mogą być potrzebne dodatkowe oświadczenia. Tłumaczenie samo nie uzupełni brakujących danych w oryginalnym akcie.'] },
    ],
    sources: [{ label: 'Gov.pl — transkrypcja zagranicznego aktu małżeństwa', url: 'https://www.gov.pl/web/hiszpania/transkrypcja-zagranicznego-aktu-malzenstwa' }, { label: 'Unijny portal e-Justice — dokumenty publiczne', url: 'https://online-forms.e-justice.europa.eu/public-documents_en' }],
    services: [{ label: 'Tłumaczenie aktu małżeństwa', url: '/dokumenty-standardowe/akt-malzenstwa/' }],
  },
];
