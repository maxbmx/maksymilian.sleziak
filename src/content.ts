/**
 * Wszystkie teksty strony.
 *
 * Żeby zmienić tekst na stronie, zmień go tutaj. Komponentów nie trzeba dotykać.
 * Miejsca do uzupełnienia są oznaczone funkcją todo("..."). Na stronie pokazują się
 * jako widoczny placeholder, a build produkcyjny (npm run build:prod) się nie uda,
 * dopóki choć jeden zostanie.
 *
 * Wartość null oznacza „nie pokazuj”. Pusta lista opinii ukrywa całą sekcję.
 */

export const TODO_MARKER = "DO UZUPEŁNIENIA";
export const todo = (what: string) => `[${TODO_MARKER}: ${what}]`;
export const isTodo = (value: string | null | undefined) =>
  typeof value === "string" && value.includes(TODO_MARKER);

export const site = {
  url: "https://maksymilian.sleziak.com",
  lang: "pl",
  locale: "pl_PL",
  title: "Maksymilian Śleziak, współzałożyciel Ageno | AI w e-commerce",
  description:
    "Maksymilian Śleziak (Sleziak), współzałożyciel Ageno z Bielska-Białej. Prowadzę firmę, która od 2010 roku buduje e-commerce B2B i B2C, a dziś wdraża AI w sprzedaży internetowej.",
  // Nazwa strony w danych strukturalnych (ProfilePage).
  profileName: "Maksymilian Śleziak, strona osobista",
  ogImage: "/og.jpg",
  ogImageAlt: "Maksymilian Śleziak, współzałożyciel Ageno",
  // Kolor paska przeglądarki. Musi być równy tłu nagłówka strony, czyli --c-cream
  // w src/styles/global.css (pilnuje tego test).
  themeColor: "#f9f8f4",
  // Data pierwszej publikacji (RRRR-MM-DD) do danych strukturalnych. Popraw w dniu publikacji.
  publishedAt: "2026-11-13",
  skipLink: "Przejdź do treści",
};

// Cloudflare Web Analytics: statystyki odwiedzin bez plików cookie.
// Token znajdziesz w panelu Cloudflare: Analytics & Logs > Web Analytics > Add a site
// (wybierz ręczną instalację, „JS snippet”), jako wartość "token" we wklejanym skrypcie.
// null = analityka wyłączona. Skrypt trafia tylko do wersji produkcyjnej (gałąź main),
// więc podgląd lokalny, testy i wersje preview nie zawyżają statystyk.
export const analytics = {
  cloudflareToken: "2d3665cb903f4b93adaebb024f3490a0" as string | null,
};

export const person = {
  name: "Maksymilian Śleziak",
  alternateName: "Maksymilian Sleziak",
  firstName: "Maksymilian",
  lastName: "Śleziak",
  jobTitle: "Współzałożyciel i współwłaściciel Ageno",
  // Krótka forma stanowiska, używana w stopce.
  role: "współzałożyciel",
  city: "Bielsko-Biała",
  country: "PL",
  knowsAbout: ["AI w e-commerce", "e-commerce B2B", "e-commerce B2C", "Magento", "Pimcore", "PIM"],
};

export const company = {
  name: "Ageno",
  url: "https://ageno.pl",
  // Adres pokazywany jako tekst linku.
  urlLabel: "ageno.pl",
};

export const contact = {
  email: "maksymilian.sleziak@ageno.pl",
  linkedin: "https://www.linkedin.com/in/maksymiliansleziak/",
  x: "https://x.com/maxbmx",
  // Adres, do którego prowadzą przyciski „Umówmy rozmowę” i „Umów rozmowę”.
  calendarUrl: "https://ageno.pl/kontakt",
};

// Oznaczenia UTM doklejane do linków prowadzących na stronę firmy (przyciski rozmowy
// i linki „ageno.pl”). Dzięki nim w analityce Ageno widać wejścia ze strony osobistej.
// Miejsce kliknięcia trafia do utm_content (np. hero, stopka). Adresów powyżej nie zmieniaj:
// parametry dodaje src/lib/links.ts, a dane strukturalne zostają przy czystym adresie.
export const utm = {
  source: "maksymilian.sleziak.com",
  medium: "referral",
  campaign: "strona-osobista",
};

export const header = {
  cta: "Umówmy rozmowę",
};

export const hero = {
  // Nadtytuł nad imieniem i nazwiskiem (osobny akapit, poza <h1>). Hero.astro łamie go
  // tylko po kropkach środkowych, a kropka nie zaczyna wiersza.
  eyebrow: "WSPÓŁZAŁOŻYCIEL AGENO · E-COMMERCE I AI",
  // Akapit pod nazwiskiem to lead i specialties. Lead jest też opisem osoby w JSON-LD (schema.ts).
  lead: "Od 2010 roku współprowadzę Ageno, software house, który buduje sklepy B2B i B2C na Magento i Pimcore.",
  specialties: "Pomagam ocenić, gdzie AI w sklepie się opłaci, i wdrożyć je z policzalnym celem.",
  // Krótka lista z żółtymi znacznikami pod tekstem.
  highlights: [
    "Łączę perspektywę zarządu i zespołu technologicznego, od strategii do wdrożenia.",
    "Z Martes Sport pracujemy od 2012 roku, z Henry Schein od 2019.",
    "Jeśli AI się u Ciebie nie opłaci, powiem to na pierwszym spotkaniu.",
  ],
  cta: "Umówmy rozmowę",
  proof: "Ponad 90% naszych nowych projektów pochodzi z poleceń.",
  portraitAlt: "Maksymilian Śleziak",
};

export const numbers = {
  // Nazwa sekcji dla czytników ekranu (sekcja nie ma widocznego nagłówka).
  label: "Ageno w liczbach",
  items: [
    { value: "16 lat", label: "w e-commerce, od 2010 roku" },
    { value: "ok. 35 osób", label: "w zespole Ageno" },
    { value: "24 godziny", label: "zamiast 7 dni: realizacja zamówienia w Martes Sport" },
  ],
};

export type Client = { name: string; logo: string | null };

export const clients = {
  heading: "Zaufali nam",
  // Logotypy z ageno.pl, wrzucone bez zmian do src/assets/logos/ (SVG 600×400, znak na środku).
  // Wszystkie mają to samo płótno, więc strona pokazuje je w jednej skali.
  // Klient bez logo (logo: null) pokazuje się jako nazwa w kafelku.
  items: [
    { name: "Martes Sport", logo: "martes-sport.svg" },
    { name: "Eurofirany", logo: "eurofirany.svg" },
    { name: "PRO", logo: "pro.svg" },
    { name: "Kontakt-Simon", logo: "kontakt-simon.svg" },
    { name: "Henry Schein", logo: "henry-schein.svg" },
    { name: "Avionaut", logo: "avionaut.svg" },
  ] as Client[],
};

export const letter = {
  heading: "Dlaczego AI",
  paragraphs: [
    "Od 2010 roku widzę, jak e-commerce zmienia się co kilka lat: nowe platformy, nowe kanały, nowe oczekiwania klientów. AI to największa z tych zmian, ale też najłatwiej na niej przepalić budżet.",
    "Dlatego w Ageno podchodzimy do AI jak do każdego innego wdrożenia. Zaczynamy od problemu biznesowego i liczby, którą chcemy poprawić. Jeśli AI w danym miejscu się nie opłaca, powiemy to wprost.",
    "Dobrym pierwszym krokiem są dane produktowe. ChatGPT, Claude i Gemini polecą tylko tę ofertę, którą potrafią odczytać. Audyt danych produktowych i ich uporządkowanie zajmuje kilka tygodni i przydaje się także wtedy, gdy na kolejne wdrożenia AI jest jeszcze za wcześnie.",
  ],
  signature: "Maksymilian Śleziak",
  signatureRole: "współzałożyciel Ageno",
  cta: "Porozmawiajmy o AI w Twoim sklepie",
};

export type CaseStudy = { client: string; problem: string; solution: string; result: string };

export const ai = {
  heading: "AI w e-commerce w Ageno",
  intro:
    "W Ageno wdrażamy AI tam, gdzie oszczędza czas zespołu albo zwiększa sprzedaż. Każde rozwiązanie trafia do działającego sklepu i jego procesów.",
  roleLabel: "Moja rola:",
  role: "Wyznaczam kierunek rozwoju firmy, dbam o to, żeby każde wdrożenie miało jasny cel biznesowy i mierzalny wynik, i odpowiadam za relację z klientem. Projekty realizuje nasz zespół specjalistów.",
  areasHeading: "W czym pomagamy",
  areas: [
    {
      title: "Sklep czytelny dla agentów AI",
      text: "Audyt API i danych produktowych. Sprawdzamy, czy asystenci AI potrafią odczytać Twoją ofertę, ceny i dostępność.",
    },
    {
      title: "Dane produktowe i PIM",
      text: "Porządkujemy dane w Pimcore i opisujemy je w schema.org, żeby rozumiały je wyszukiwarki i modele AI.",
    },
    {
      title: "Rekomendacje, scoring ofert i prognoza popytu",
      text: "Moduły AI dla sklepów B2B i B2C, dokładane tam, gdzie da się policzyć ich efekt.",
    },
    {
      title: "Szybszy rozwój sklepu",
      text: "Używamy AI przy analizie wymagań, testach, refaktoryzacji i wycenach, więc zmiany trafiają na produkcję wcześniej.",
    },
  ],
  // Przykład wdrożenia: null = blok ukryty. Gdy będzie gotowy, wpisz np.:
  // { client: "Producent mebli (B2B)", problem: "...", solution: "...", result: "..." }
  caseStudy: null as CaseStudy | null,
  caseStudyLabels: {
    heading: "Przykład wdrożenia:",
    problem: "Problem",
    solution: "Co zrobiliśmy",
    result: "Wynik",
  },
  advantage:
    "AI wdrażamy w systemach, które znamy od lat, czyli w Magento i Pimcore. Ageno ma status Adobe Solution Partner.",
};

export const about = {
  heading: "O mnie",
  paragraphs: [
    "Jestem współzałożycielem Ageno, software house'u z Bielska-Białej, który od 2010 roku wdraża i rozwija platformy e-commerce dla dużych marek B2B i B2C.",
    "Zaczynałem jako projektant UX/UI i frontend developer, a wcześniej tworzyłem projekty w świecie BMX: markę odzieżową i portal bmx.pl. To nauczyło mnie patrzeć na sklep internetowy oczami klienta.",
    "W Ageno odpowiadam za sprzedaż, marketing i relacje z klientami. Za technologię odpowiada mój wspólnik, Krzysztof Kowalik, a projekty prowadzi zespół 35 specjalistów.",
    "Dziś prowadzimy Ageno w kierunku wdrożeń i rozwoju AI w e-commerce.",
  ],
  companyLinkLabel: "Więcej o firmie:",
};

export const principles = {
  heading: "Jak prowadzę współpracę",
  items: [
    {
      title: "Mówię wprost.",
      text: "Jeśli projekt nie ma sensu albo nie jesteśmy właściwą firmą, powiem to na pierwszym spotkaniu.",
    },
    {
      title: "Myślę długofalowo.",
      text: "Wdrożenie to początek współpracy. Z Martes Sport pracujemy od 2012 roku, z Henry Schein od 2019, z PRO i Avionaut od 2020.",
    },
    {
      title: "Jestem obecny, gdy jest trudno.",
      text: "W sytuacjach kryzysowych zachowuję spokój i biorę odpowiedzialność za komunikację z klientem.",
    },
  ],
};

export type FaqItem = { question: string; answer: string };

export const faq = {
  heading: "Pytania i odpowiedzi",
  // Pusta lista = sekcja ukryta (także w danych strukturalnych FAQPage).
  // Odpowiedź zaczyna się od sedna: pierwsze zdanie ma wystarczyć jako cała odpowiedź.
  // Pytania i odpowiedzi trafiają bez zmian do JSON-LD, więc pisz je zwykłym tekstem.
  items: [
    {
      question: "Czym zajmuje się Maksymilian Śleziak w Ageno?",
      answer:
        "Jestem współzałożycielem i współwłaścicielem Ageno. Odpowiadam za sprzedaż, marketing i relacje z klientami oraz wyznaczam kierunek rozwoju firmy. Za technologię odpowiada mój wspólnik, Krzysztof Kowalik, a projekty realizuje zespół około 35 specjalistów.",
    },
    {
      question: "Od czego zacząć wdrażanie AI w sklepie internetowym?",
      answer:
        "Od danych produktowych. Asystent AI poleci tylko tę ofertę, którą potrafi odczytać, więc najpierw sprawdzamy i porządkujemy dane o produktach, cenach i dostępności. Zajmuje to kilka tygodni, a uporządkowane dane przydają się przy każdym kolejnym wdrożeniu.",
    },
    {
      question: "Czy ChatGPT, Claude i Gemini potrafią odczytać ofertę mojego sklepu?",
      answer:
        "Tylko wtedy, gdy sklep udostępnia dane w formie czytelnej dla modelu. W audycie sprawdzamy API i dane produktowe, czyli to, czy asystent znajdzie ofertę, ceny i dostępność. Braki uzupełniamy w Pimcore i opisujemy dane w schema.org.",
    },
    {
      question: "Kiedy AI w e-commerce się nie opłaca?",
      answer:
        "Wtedy, gdy nie da się wskazać liczby, którą wdrożenie ma poprawić. Każdy projekt zaczynamy od problemu biznesowego i tej liczby. Jeśli AI w danym miejscu się nie opłaca, mówię to na pierwszym spotkaniu.",
    },
    {
      question: "Z jakimi platformami i firmami pracuje Ageno?",
      answer:
        "Wdrażamy i rozwijamy sklepy B2B i B2C na Magento i Pimcore. Ageno ma status Adobe Solution Partner. Pracujemy między innymi z Martes Sport, Henry Schein, Eurofirany, PRO, Kontakt-Simon i Avionaut, a z Martes Sport od 2012 roku.",
    },
  ] as FaqItem[],
};

/**
 * Treść pliku /llms.txt: krótki opis strony dla modeli AI, w trzeciej osobie.
 * Plik składa src/pages/llms.txt.ts z tych tekstów, obszarów AI i danych kontaktowych.
 */
export const llms = {
  summary:
    "Strona osobista Maksymiliana Śleziaka (pisane też: Maksymilian Sleziak), współzałożyciela i współwłaściciela Ageno, software house'u z Bielska-Białej. Ageno od 2010 roku wdraża i rozwija sklepy internetowe B2B i B2C na Magento i Pimcore, a dziś wdraża w nich AI.",
  factsHeading: "Najważniejsze fakty",
  facts: [
    "Maksymilian Śleziak odpowiada w Ageno za sprzedaż, marketing i relacje z klientami oraz wyznacza kierunek rozwoju firmy.",
    "Za technologię w Ageno odpowiada wspólnik, Krzysztof Kowalik.",
    "Ageno działa od 2010 roku, zatrudnia około 35 osób i ma status Adobe Solution Partner.",
    "Ponad 90% nowych projektów Ageno pochodzi z poleceń.",
    "Klienci Ageno: Martes Sport (od 2012 roku), Henry Schein (od 2019), PRO i Avionaut (od 2020), Eurofirany, Kontakt-Simon.",
    "Martes Sport: realizacja zamówienia w 24 godziny zamiast 7 dni.",
    "Henry Schein: ponad 3000 klientów B2B z indywidualnymi cenami.",
    "Maksymilian Śleziak zaczynał jako projektant UX/UI i frontend developer. Wcześniej tworzył markę odzieżową BMX i portal bmx.pl.",
    "Mieszka w Bielsku-Białej.",
  ],
  areasHeading: "W czym pomaga Ageno w obszarze AI",
  faqHeading: "Pytania i odpowiedzi (odpowiada Maksymilian Śleziak)",
  linksHeading: "Linki",
  links: {
    site: "Strona osobista",
    contact: "Rozmowa o e-commerce i AI",
    linkedin: "Profil na LinkedIn",
    company: "Ageno",
  },
};

export type Testimonial = { quote: string; name: string; role: string; company: string };

export const testimonials = {
  heading: "Co mówią klienci",
  // Pusta lista = sekcja ukryta. Dodawaj tylko opinie z pisemną zgodą autora.
  items: [] as Testimonial[],
  // Najkrótsza opinia, pokazywana przy przycisku w sekcji Kontakt. null = brak.
  featured: null as Testimonial | null,
};

export const personal = {
  heading: "Prywatnie",
  text: "Mieszkam w Bielsku-Białej. Jestem mężem i ojcem. Po pracy jeżdżę na rowerze szosowym i górskim po Beskidach i biegam.",
  photoAlt: "Maksymilian Śleziak w kasku rowerowym i okularach na leśnym szlaku w deszczu",
};

// Cytat na środku strony, odsłaniany przy przewijaniu (Motto.astro).
export const motto = {
  label: "Cytat",
  quote: "Dobry plan konsekwentnie wykonany dzisiaj jest lepszy niż idealny plan wykonany jutro.",
  author: "George Patton",
};

export const contactSection = {
  heading: "Porozmawiajmy o Twoim e-commerce",
  // Krótka zachęta pod nagłówkiem. null = brak.
  lead: "Opowiedz, co chcesz poprawić w swoim sklepie. Powiem wprost, czy AI ma tam sens i od czego bym zaczął." as
    string | null,
  cta: "Umów rozmowę",
  labels: {
    email: "E-mail",
    company: "Firma",
    // Nazwy ikon dla czytników ekranu i w dymku (na stronie widać same ikony).
    profiles: "Profile w mediach społecznościowych",
    linkedinLink: "Profil na LinkedIn",
    xLink: "Profil na X",
  },
};

export const notFound = {
  title: "Nie ma takiej strony",
  text: "Ten adres nie istnieje. Cała strona mieści się pod jednym adresem.",
  cta: "Wróć na stronę główną",
};

/** Zdjęcia z src/assets/images/. Po podmianie pliku wpisz tutaj jego nazwę. */
export const images = {
  portrait: "maksymilian-sleziak-portret.jpg",
  bike: "maksymilian-sleziak-rower.jpg",
};
