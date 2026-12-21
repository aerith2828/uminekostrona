export interface PostData {
  title: string;
  date: Date;
  author?: string;
  // link do podgladu przy poscie: YouTube (player), post z X (film/zdjecie) albo dowolny adres (karta)
  embed?: string;
  content: string;
}

export const posts: PostData[] = [
    {
    title: 'Radio Uminepol',
    author: 'Administracja',
    date: new Date('2026-12-16'),
    embed: 'https://www.youtube.com/watch?v=aNPD4f3tqoo',
    content: 'Inicjatywą naszych adminów Blackguna i Hilosiaka powstało radio Uminepol, które będzie spekulowało oraz rozgadywało się na temat świata 07th Expansion oraz visual novelek! Zapraszamy uprzejmie na seans :)',
  },
  {
    title: 'Nowe anime Higurashi',
    author: 'Niveorum',
    date: new Date('2026-06-22'),
    embed: 'https://www.youtube.com/watch?v=Tlv6sDFoljg',
    content: 'W dobę odwiedzin Ryukishiego na Pyrkonie w Poznaniu została potwierdzona produkcja nowego [anime Higurashi](https://x.com/higu_anime/status/2068667853247823909) od znanego z pierwszych adaptacji tej serii studia Dean!. Dostaliśmy również krótki [preview](https://x.com/higu_anime/status/2068667811258622165).'
  },
  {
    title: 'Przyszłość UminekoPOLu',
    author: 'Niveorum',
    date: new Date('2026-06-22'),
    content: 'Po długim okresie "zamrożenia" z radością ogłaszamy, że UminekoPOL wraca do formy! Jak widzicie strona została poddana gruntownej zmianie, a w najbliższym czasie planujemy dodać nowe treści, takie jak najświeższe newsy ze świata visual novelek oraz uniwersum 07th Expansion, przegląd najróżniejszych VNek, oraz galerię, która ma być interaktywna z naszym golden-landem <ahaha.wav>. Zarówno co do kwestii serwera, od dłuższego czasu zostali powołani Sędziowie, pełniący zadania administracyjne oraz trzymania porządku na chacie. Planujemy również organizowanie najróżniejszych aktywności wśród naszej społeczności.  Po wszelakie aktualności, sugestie, pomysły lub jeśli dostałeś się tutaj znikąd, zapraszamy na naszego [discorda](https://discord.gg/y8RYpCRYdw)!',
  },
  {
    title: 'Witamy na stronie!',
    author: 'Niveorum',
    date: new Date('2023-10-03'),
    content: 'Bardzo serdecznie witam fanów 07th Expansion!',
  },
];
