/* ==============================================
   CHESS VAULT — CHAMPIONS LOGIC & MODAL
   1 рядок на 1 людину, квадратні портрети
   Модалка 1 в 1 як для книги з переходом на модалку твору
   ============================================== */

const CHAMPIONS_I18N = {
    "sindarov": {
        "name": "Javokhir Sindarov",
        "country": "Uzbekistan",
        "years": "2026 — present",
        "bio": "19th World Chess Champion and the first classical World Champion in history from Uzbekistan. Born on December 8, 2005, in Tashkent, Javokhir learned the game from his grandfather at age four and a half. In October 2018, at 12 years, 10 months, and 8 days old, he became one of the youngest Grandmasters in chess history.\n\nHis meteoric rise saw him anchor Uzbekistan's historic gold medal run at the 2022 Chennai Chess Olympiad, triumph at the 2025 FIDE World Cup (defeating Wei Yi in the final), and win the 2026 Candidates Tournament. In Geneva 2026 — the youngest World Championship match by combined age ever — Sindarov defeated defending champion Gukesh Dommaraju 7½–5½, landing a decisive blow with Black in Game 12 on his 21st birthday before sealing the crown in Game 13.",
        "facts": [
            "Awarded the Grandmaster title in 2018 at 12 years, 10 months, and 8 days old.",
            "Won the 2025 FIDE World Cup, becoming the youngest and first Uzbek winner in tournament history.",
            "Won Game 12 with Black on his 21st birthday (December 8, 2026) during the Geneva World Championship match.",
            "Led Uzbekistan to Chess Olympiad team gold medals in 2022 and 2026.",
            "Reached his peak classical FIDE rating of 2782 and world No. 4 ranking in 2026."
        ],
        "timeline": [
            {
                "year": "2005",
                "event": "Born December 8 in Tashkent, Uzbekistan"
            },
            {
                "year": "2018",
                "event": "Earned the Grandmaster title at age 12 years, 10 months"
            },
            {
                "year": "2022",
                "event": "Won team gold with Uzbekistan at the 44th Chess Olympiad in Chennai"
            },
            {
                "year": "2025",
                "event": "Won the 2025 FIDE World Cup (defeating Wei Yi in the final)"
            },
            {
                "year": "2026",
                "event": "Won the Candidates Tournament and defeated Gukesh 7½–5½ in Geneva to become 19th World Champion"
            }
        ]
    },
    "gukesh": {
        "name": "Gukesh Dommaraju",
        "country": "India",
        "years": "2024 — 2026",
        "bio": "18th World Chess Champion and the youngest undisputed world chess champion in history. Born May 29, 2006, in Chennai, India, to a surgeon and a microbiologist, Gukesh earned the Grandmaster title in January 2019 at just 12 years, 7 months, and 17 days.\n\nAfter astonishing the chess world by winning the 2024 Candidates Tournament in Toronto at age 17, he defeated Ding Liren 7½–6½ in Singapore (December 2024) at age 18, shattering Garry Kasparov's longstanding age record. Earlier that year he posted a monumental 3056 performance rating to spearhead India to Olympiad gold in Budapest. He held the world title until the 2026 Geneva match against Javokhir Sindarov.",
        "facts": [
            "Became the youngest undisputed World Champion ever at age 18 years, 195 days in Singapore 2024.",
            "Won the 2024 Candidates Tournament in Toronto at just 17 years old.",
            "Scored 9/10 on board one at the 2024 Budapest Olympiad with a staggering 3056 performance rating.",
            "Famously trained heavily without chess engines in his early years to sharpen raw calculation.",
            "Reached a peak FIDE classical rating of 2794 and broke into the world top 3."
        ],
        "timeline": [
            {
                "year": "2006",
                "event": "Born May 29 in Chennai, India"
            },
            {
                "year": "2019",
                "event": "Earned Grandmaster title at age 12 years, 7 months"
            },
            {
                "year": "2024",
                "event": "Won Candidates Toronto, Olympiad gold, and defeated Ding Liren 7½–6½ in Singapore at age 18"
            },
            {
                "year": "2025",
                "event": "Entered the top 3 of the official FIDE world rankings"
            },
            {
                "year": "2026",
                "event": "Contested the World Championship match in Geneva against Javokhir Sindarov (5½–7½)"
            }
        ]
    },
    "ding": {
        "name": "Ding Liren",
        "country": "China",
        "years": "2023 — 2024",
        "bio": "17th World Chess Champion and the first Chinese male world chess champion in history. Born October 24, 1992, in Wenzhou — known as China's 'Chess City' — Ding stunned the national elite at age 16 by winning his first Chinese Championship in 2009.\n\nA law graduate of Peking University, Ding built a reputation for supreme positional accuracy and resilience, going 100 consecutive classical games undefeated between August 2017 and November 2018. In the dramatic 2023 Astana World Championship tiebreak against Ian Nepomniachtchi, he boldly declined a draw by repetition with 46...Rg6! to seize the crown.",
        "facts": [
            "Went 100 straight classical games without defeat between 2017 and 2018.",
            "Qualified for the 2022 Candidates at the last minute by playing 28 rated games across China inside a single month.",
            "In Game 4 of the 2023 Astana tiebreaks, self-pinned his rook with 46...Rg6! to play for a win instead of taking a safe draw.",
            "First Chinese player to surpass 2800 Elo, reaching a peak of 2816.",
            "Holds a law degree from Peking University."
        ],
        "timeline": [
            {
                "year": "1992",
                "event": "Born October 24 in Wenzhou, China"
            },
            {
                "year": "2009",
                "event": "Became the youngest Chinese Chess Champion at age 16"
            },
            {
                "year": "2017–18",
                "event": "Set a 100-game classical unbeaten streak and crossed 2800 Elo"
            },
            {
                "year": "2023",
                "event": "Defeated Ian Nepomniachtchi on tiebreaks in Astana to become 17th World Champion"
            },
            {
                "year": "2024",
                "event": "Played the World Championship match in Singapore against Gukesh Dommaraju"
            }
        ]
    },
    "carlsen": {
        "name": "Magnus Carlsen",
        "country": "Norway",
        "years": "2013 — 2023",
        "bio": "16th World Chess Champion and widely regarded as one of the greatest and most universal players of all time. Born November 30, 1990, in Tønsberg, Norway, Carlsen memorized flags and populations of countries before turning five and drew Garry Kasparov in rapid chess at age 13.\n\nHe became World No. 1 at 19 and achieved the highest FIDE classical rating in history (2882 in May 2014). After dethroning Viswanathan Anand in 2013, he defended the classical crown four times (Anand 2014, Karjakin 2016, Caruana 2018, Nepomniachtchi 2021) before choosing not to defend in 2023 while continuing to dominate Rapid and Blitz.",
        "facts": [
            "Achieved the all-time highest FIDE classical rating of 2882 in May 2014.",
            "Set the top-level classical unbeaten streak record at 125 consecutive games (2018–2020).",
            "First player in history to hold the World Championship Triple Crown (Classical, Rapid, Blitz) simultaneously.",
            "Captured 6 World Rapid titles and a record 9 World Blitz titles through 2025.",
            "Held the World No. 1 FIDE ranking continuously for well over a decade."
        ],
        "timeline": [
            {
                "year": "1990",
                "event": "Born November 30 in Tønsberg, Norway"
            },
            {
                "year": "2004",
                "event": "Became Grandmaster at age 13 and drew Garry Kasparov in Reykjavik"
            },
            {
                "year": "2010",
                "event": "Became the youngest World No. 1 in FIDE rankings at age 19"
            },
            {
                "year": "2013",
                "event": "Defeated Viswanathan Anand 6½–3½ in Chennai to become 16th World Champion"
            },
            {
                "year": "2014–21",
                "event": "Defended the title 4 times, hit peak Elo 2882, and went 125 games unbeaten"
            },
            {
                "year": "2022–25",
                "event": "Continued winning multiple World Rapid and Blitz Championships"
            }
        ]
    },
    "anand": {
        "name": "Viswanathan Anand",
        "country": "India",
        "years": "2000 — 2002, 2007 — 2013",
        "bio": "15th World Chess Champion, affectionately known as the 'Tiger of Madras', and India's first-ever Grandmaster (1988), whose legacy sparked India's modern chess renaissance. Born December 11, 1969, he earned the nickname 'Lightning Kid' for playing entire grandmaster games in just 15 minutes.\n\nAnand is the only champion to win the world title in every major format: knockout (2000), double round-robin tournament (Mexico City 2007), and classical matches (defeating Kramnik 2008, Topalov 2010, and Gelfand 2012). He also captured two World Rapid Championships (2003, 2017) and remains active as FIDE Deputy President.",
        "facts": [
            "Became India's very first Grandmaster in 1988.",
            "Nicknamed the 'Lightning Kid' in his youth for blazing through classical games.",
            "Only player to win the World Championship across knockout, round-robin tournament, and match formats.",
            "Won six Chess Oscars and reached a peak classical rating of 2817.",
            "Won the 2017 World Rapid Championship in Riyadh undefeated at age 48."
        ],
        "timeline": [
            {
                "year": "1969",
                "event": "Born December 11 in Mayiladuthurai, Tamil Nadu, India"
            },
            {
                "year": "1988",
                "event": "Became India’s first chess Grandmaster"
            },
            {
                "year": "2000",
                "event": "Won the FIDE World Championship in Tehran against Alexei Shirov"
            },
            {
                "year": "2007",
                "event": "Won the Mexico City tournament to become 15th undisputed World Champion"
            },
            {
                "year": "2008–12",
                "event": "Successfully defended the title against Kramnik, Topalov, and Gelfand"
            },
            {
                "year": "2017",
                "event": "Won the World Rapid Championship in Riyadh"
            }
        ]
    },
    "kramnik": {
        "name": "Vladimir Kramnik",
        "country": "Russia",
        "years": "2006 — 2007 (об'єднаний)",
        "bio": "14th Classical World Chess Champion who ended Garry Kasparov's 15-year reign. Born June 25, 1975, in Tuapse, Kramnik studied at the elite Botvinnik–Kasparov chess school. At just 16, before even holding the GM title, Kasparov championed his selection for the 1992 Russian Olympiad team, where Kramnik scored an astonishing 8½/9.\n\nIn London 2000, Kramnik defeated Kasparov 8½–6½ without losing a single game, famously deploying the Berlin Defense and reshaping modern opening theory for decades. In 2006 he defeated Veselin Topalov in the Elista reunification match, ending the 13-year split in the World Championship.",
        "facts": [
            "Scored 8½/9 on the 1992 Chess Olympiad gold-medal team while still a FIDE Master.",
            "Went undefeated across 15 games to dethrone Garry Kasparov in London 2000.",
            "Revived the Berlin Wall Defense, transforming elite opening theory on 1.e4 e5.",
            "Defeated Topalov in the 2006 Elista match to reunify the fractured World Championship.",
            "Drew 4–4 against chess supercomputer Deep Fritz in Bahrain (2002)."
        ],
        "timeline": [
            {
                "year": "1975",
                "event": "Born June 25 in Tuapse"
            },
            {
                "year": "1992",
                "event": "Gold at Manila Olympiad with a 2958 performance at age 17"
            },
            {
                "year": "2000",
                "event": "Defeated Garry Kasparov 8½–6½ in London to become 14th Classical Champion"
            },
            {
                "year": "2004",
                "event": "Retained the title by drawing 7–7 against Peter Leko in Brissago"
            },
            {
                "year": "2006",
                "event": "Defeated Veselin Topalov in Elista to reunify the World Championship"
            }
        ]
    },
    "topalov": {
        "name": "Veselin Topalov",
        "country": "Bulgaria",
        "years": "2005 — 2006",
        "bio": "FIDE World Champion (2005–2006), Bulgaria's greatest chess player, and one of modern chess's fiercest attacking tacticians. Born March 15, 1975, in Ruse, Topalov won the World Under-14 Championship in 1989 and quickly gained a reputation for rejecting quiet draws in favor of sharp tactical battles.\n\nHis crowning achievement came at the 2005 FIDE World Championship in San Luis, Argentina, where he started with an astonishing 6½/7 and finished undefeated with 10/14. Earlier in 2005 he defeated Garry Kasparov in Kasparov's final professional game before retirement.",
        "facts": [
            "Dominated San Luis 2005 undefeated with 10/14, including 6½/7 in the first half.",
            "Defeated Garry Kasparov in Linares 2005 — Kasparov's final tournament game.",
            "Winner of the 2005 Chess Oscar and reached a peak FIDE rating of 2816.",
            "Challenged Viswanathan Anand for the unified world title in Sofia 2010 (5½–6½).",
            "Famous for his fighting spirit and refusal to agree to quick grandmaster draws."
        ],
        "timeline": [
            {
                "year": "1975",
                "event": "Born March 15 in Ruse, Bulgaria"
            },
            {
                "year": "1989",
                "event": "World Under-14 Chess Champion"
            },
            {
                "year": "2005",
                "event": "Won the San Luis FIDE World Championship (10/14) and Chess Oscar"
            },
            {
                "year": "2006",
                "event": "Reached World No. 1 and played the Elista reunification match against Kramnik"
            },
            {
                "year": "2010",
                "event": "World Championship match challenger against Anand in Sofia"
            }
        ]
    },
    "kasimdzhanov": {
        "name": "Rustam Kasimdzhanov",
        "country": "Uzbekistan",
        "years": "2004 — 2005",
        "bio": "FIDE World Champion (2004–2005) and trailblazer of Uzbekistan's elite chess generation. Born December 5, 1979, in Tashkent, Rustam Kasimdzhanov won the Asian Championship in 1998 before achieving his greatest triumph as a dramatic underdog.\n\nSeeded 54th in the 128-player 2004 FIDE World Championship knockout in Tripoli, Libya, he knocked out Ivanchuk, Grischuk, and Topalov before defeating Michael Adams in rapid tiebreaks to win the title. He later became one of the most sought-after seconds in modern chess, helping Viswanathan Anand win three consecutive World Championship matches.",
        "facts": [
            "Won the 128-player 2004 FIDE knockout championship in Tripoli starting as the 54th seed.",
            "Eliminated Ivanchuk, Grischuk, Topalov, and Michael Adams on his way to the title.",
            "Key second in Viswanathan Anand's successful World Championship defenses (2008, 2010, 2012).",
            "Later coached Fabiano Caruana and Uzbekistan's golden Olympiad generation.",
            "Asian Games 2010 individual gold medalist and 1998 Asian Champion."
        ],
        "timeline": [
            {
                "year": "1979",
                "event": "Born December 5 in Tashkent, Uzbekistan"
            },
            {
                "year": "1998",
                "event": "Won the Asian Chess Championship"
            },
            {
                "year": "2004",
                "event": "Won the FIDE World Championship in Tripoli against Michael Adams"
            },
            {
                "year": "2008–12",
                "event": "Lead second for Viswanathan Anand in three World Championship matches"
            },
            {
                "year": "2015",
                "event": "Reached peak classical rating of 2715"
            }
        ]
    },
    "ponomariov": {
        "name": "Ruslan Ponomariov",
        "country": "Ukraine",
        "years": "2002 — 2004",
        "bio": "FIDE World Champion (2002–2004) and a cornerstone of Ukraine's golden chess generation. Born October 11, 1983, in Horlivka and raised in Kramatorsk, Ruslan Ponomariov earned his Grandmaster title in 1998 at just 14 years and 17 days old — then a world record.\n\nAt age 18 in Moscow (January 2002), he defeated compatriot Vasyl Ivanchuk 4½–2½ in an all-Ukrainian final to become the youngest FIDE World Champion in history. A two-time Chess Olympiad gold medalist with Ukraine (2004, 2010), he also reached the FIDE World Cup final in 2005 and 2009.",
        "facts": [
            "Became the world's youngest Grandmaster at the time in 1998 at age 14 years, 17 days.",
            "Won the 2002 FIDE World Championship in Moscow at age 18 against Vasyl Ivanchuk.",
            "Two-time Chess Olympiad team gold medalist with Ukraine (2004, 2010).",
            "Two-time FIDE World Cup finalist (2005, 2009) and 2010 Dortmund Sparkassen winner.",
            "Achieved a peak classical FIDE rating of 2764 in July 2011."
        ],
        "timeline": [
            {
                "year": "1983",
                "event": "Born October 11 in Horlivka, Ukraine"
            },
            {
                "year": "1998",
                "event": "Became the youngest Grandmaster in the world at age 14"
            },
            {
                "year": "2002",
                "event": "Defeated Vasyl Ivanchuk in Moscow at age 18 to win the FIDE World title"
            },
            {
                "year": "2004, 2010",
                "event": "Led Ukraine to Chess Olympiad team gold medals"
            },
            {
                "year": "2011",
                "event": "Reached peak Elo 2764 and won the Ukrainian Championship"
            }
        ]
    },
    "khalifman": {
        "name": "Alexander Khalifman",
        "country": "Russia",
        "years": "1999 — 2000",
        "bio": "FIDE World Champion (1999–2000), prolific opening theoretician, and founder of the St. Petersburg Grandmaster Chess School. Born January 18, 1966, in Leningrad, Alexander Khalifman won the USSR Junior Championship in 1982 and the Russian Championship in 1996.\n\nIn August 1999 in Las Vegas, Khalifman triumphed in the 100-player FIDE World Championship knockout by defeating Vladimir Akopian 3½–2½ in the final. Beyond tournament play, he authored the monumental multi-volume encyclopedic opening series 'Opening for White According to Anand' and 'According to Kramnik' (over 30 volumes in Chess Vault).",
        "facts": [
            "Won the 1999 FIDE World Championship knockout in Las Vegas, defeating Vladimir Akopian 3½–2½.",
            "Authored the encyclopedic multi-volume opening series 'According to Anand' and 'According to Kramnik'.",
            "Over 30 of his theoretical books and monographs are archived in Chess Vault.",
            "Founder of the renowned St. Petersburg Grandmaster Chess Academy.",
            "Three-time Chess Olympiad team gold medalist (1992, 2000, 2002)."
        ],
        "timeline": [
            {
                "year": "1966",
                "event": "Born January 18 in Leningrad"
            },
            {
                "year": "1990",
                "event": "Awarded Grandmaster title and won the New York Open"
            },
            {
                "year": "1996",
                "event": "Russian Chess Champion"
            },
            {
                "year": "1999",
                "event": "Won the Las Vegas FIDE World Chess Championship"
            },
            {
                "year": "2003–10",
                "event": "Published his monumental opening encyclopedia series"
            }
        ]
    },
    "karpov": {
        "name": "Anatoly Karpov",
        "country": "USSR / Russia",
        "years": "1975 — 1985, 1993 — 1999",
        "bio": "12th World Chess Champion (1975–1985), three-time FIDE World Champion (1993–1999), and the greatest master of prophylactic positional play ('The Boa Constrictor'). Born May 23, 1951, in Zlatoust, Karpov tore through Polugaevsky, Spassky, and Korchnoi in the 1974 Candidates before being crowned World Champion in 1975 when Bobby Fischer forfeited.\n\nDetermined to prove his worth as an active champion, Karpov amassed a record 160+ first-place tournament finishes, highlighted by Linares 1994 (11/13, ~2985 performance). His five titanic championship matches against Garry Kasparov (totaling 144 games) define chess history. He also won the inaugural 1988 FIDE World Active (Rapid) Championship.",
        "facts": [
            "Holds the all-time chess record for most tournament first-place finishes (over 160).",
            "Posted one of history's greatest tournament performances at Linares 1994 (11/13, ~2985 performance).",
            "Fought five World Championship matches against Garry Kasparov totaling 144 games.",
            "Won the inaugural 1988 World Active (Rapid) Championship in Mazatlán.",
            "Nine-time Chess Oscar winner."
        ],
        "timeline": [
            {
                "year": "1951",
                "event": "Born May 23 in Zlatoust"
            },
            {
                "year": "1969",
                "event": "World Junior Chess Champion in Stockholm"
            },
            {
                "year": "1975",
                "event": "Crowned 12th World Champion after Bobby Fischer forfeited"
            },
            {
                "year": "1978, 1981",
                "event": "Defended the crown twice against Viktor Korchnoi (Baguio and Merano)"
            },
            {
                "year": "1984–90",
                "event": "Contested five epic World Championship matches against Garry Kasparov"
            },
            {
                "year": "1993–99",
                "event": "Three-time FIDE World Champion and historic Linares 1994 triumph"
            }
        ]
    },
    "kasparov": {
        "name": "Garry Kasparov",
        "country": "USSR / Russia",
        "years": "1985 — 1993",
        "bio": "13th World Chess Champion and a titan of dynamic attacking chess. Born Garik Weinstein on April 13, 1963, in Baku, he adopted his mother's surname after his father died when Garry was seven and rose through Mikhail Botvinnik's legendary school.\n\nAfter the unprecedented 48-game aborted 1984 match against Anatoly Karpov, Kasparov won the 1985 rematch (13–11) at age 22 to become the youngest undisputed champion at the time. Ranked World No. 1 for a record 255 months overall, his 1996–1997 battles with IBM Deep Blue electrified the globe, and his five-volume 'My Great Predecessors' stands as a literary monument.",
        "facts": [
            "Ranked World No. 1 for a record 255 months overall from 1984 to retirement in 2005.",
            "Won 15 consecutive super-tournaments (1981–1990) and a record 11 Chess Oscars.",
            "Fought the infamous 48-game 1984–85 marathon match against Karpov before FIDE halted it.",
            "Played the landmark 1996 and 1997 man-vs-machine matches against IBM Deep Blue.",
            "Peak rating of 2851 (1999) stood as the world record for over 13 years.",
            "Author of the acclaimed five-volume series 'My Great Predecessors'."
        ],
        "timeline": [
            {
                "year": "1963",
                "event": "Born April 13 in Baku"
            },
            {
                "year": "1980",
                "event": "World Junior Champion and Grandmaster at age 17"
            },
            {
                "year": "1985",
                "event": "Defeated Karpov 13–11 at age 22 to become 13th World Champion"
            },
            {
                "year": "1993",
                "event": "Split with FIDE, formed PCA, and defeated Nigel Short in London"
            },
            {
                "year": "1996–97",
                "event": "Famous matches against IBM supercomputer Deep Blue"
            },
            {
                "year": "2005",
                "event": "Retired from professional chess after winning his 9th Linares title"
            }
        ]
    },
    "fischer": {
        "name": "Robert (Bobby) Fischer",
        "country": "USA",
        "years": "1972 — 1975",
        "bio": "11th World Chess Champion and one of chess history's most iconic, enigmatic figures. Born March 9, 1943, in Chicago and raised in Brooklyn, Bobby Fischer taught himself chess from an instruction booklet inside a $1 set at age six. At 14 he won the US Championship (going a legendary 11–0 at age 20 in 1963/64), and at 15 became the youngest GM of his era.\n\nHis 1970–1972 blitzkrieg remains unmatched: a 20-game winning streak against top GMs including back-to-back 6–0 Candidates sweeps of Mark Taimanov and Bent Larsen, culminating in defeating Boris Spassky 12½–8½ in Reykjavik 1972 ('Match of the Century'). Though fiercely distrustful of Soviet players, Fischer maintained a genuine friendship with Mikhail Tal, famously visiting him in hospital during Curaçao 1962.",
        "facts": [
            "Posted an 11–0 clean sweep in the 1963/64 US Chess Championship.",
            "Scored an astonishing 20 consecutive wins against top opposition, including 6–0 sweeps of Taimanov and Larsen.",
            "Shared a genuine personal friendship with Mikhail Tal, visiting him in hospital during Curaçao 1962.",
            "Invented Fischer Random Chess (Chess960) and the modern digital increment chess clock.",
            "Forfeited the crown in 1975 over match format disputes, returning briefly for a 1992 exhibition rematch against Spassky.",
            "His 'My 60 Memorable Games' is revered as one of the greatest chess books ever written."
        ],
        "timeline": [
            {
                "year": "1943",
                "event": "Born March 9 in Chicago"
            },
            {
                "year": "1957–58",
                "event": "Won US Championship at 14 and became youngest GM at 15"
            },
            {
                "year": "1963–64",
                "event": "Historic 11–0 sweep of the US Chess Championship"
            },
            {
                "year": "1970–71",
                "event": "20-game winning streak and 6–0 sweeps against Taimanov and Larsen"
            },
            {
                "year": "1972",
                "event": "Defeated Boris Spassky 12½–8½ in Reykjavik — 11th World Champion"
            },
            {
                "year": "1992",
                "event": "Returned for a rematch with Spassky and pioneered Chess960"
            }
        ]
    },
    "spassky": {
        "name": "Boris Spassky",
        "country": "USSR / France",
        "years": "1969 — 1972",
        "bio": "10th World Chess Champion and chess history's quintessential sportsman. Born January 30, 1937, in Leningrad and evacuated from the wartime siege as a young boy, Boris Spassky won the 1955 World Junior Championship at 18 and became known for an adaptable, universal style equally dangerous in the King's Gambit and deep endgame grinds.\n\nAfter falling short against Tigran Petrosian in 1966, Spassky won a second consecutive Candidates cycle and defeated Petrosian 12½–10½ in 1969. During the 1972 Match of the Century in Reykjavik, after losing the immortal Game 6, Spassky famously stood up and applauded Bobby Fischer alongside the audience.",
        "facts": [
            "Evacuated as a child from the Siege of Leningrad during World War II.",
            "Learned chess at age five on an evacuation train watching older children play.",
            "Famously stood and applauded Bobby Fischer after losing Game 6 in Reykjavik 1972.",
            "The last classical World Champion to regularly deploy the romantic King's Gambit against top opposition.",
            "Emigrated to France in 1976 and later represented France on top board at three Olympiads."
        ],
        "timeline": [
            {
                "year": "1937",
                "event": "Born January 30 in Leningrad"
            },
            {
                "year": "1955",
                "event": "World Junior Champion in Antwerp and youngest GM at the time"
            },
            {
                "year": "1966",
                "event": "First World Championship challenge against Tigran Petrosian"
            },
            {
                "year": "1969",
                "event": "Defeated Petrosian 12½–10½ to become 10th World Champion"
            },
            {
                "year": "1972",
                "event": "Played Bobby Fischer in the Reykjavik Match of the Century"
            },
            {
                "year": "1976–88",
                "event": "Moved to France and led the French Olympiad team"
            }
        ]
    },
    "petrosian": {
        "name": "Tigran Petrosian",
        "country": "USSR",
        "years": "1963 — 1969",
        "bio": "9th World Chess Champion, famously dubbed 'Iron Tigran' for his near-impenetrable defensive intuition and prophylactic mastery. Born June 17, 1929, in Tbilisi, Petrosian lost both parents during World War II and worked as a street sweeper as a teenager while studying Aron Nimzowitsch's 'Chess Praxis'.\n\nPetrosian transformed defense into an offensive art form through trademark positional exchange sacrifices that snuffed out opponents' initiative long before tactics began. After dethroning Mikhail Botvinnik in 1963, he successfully defended his crown against Boris Spassky in 1966.",
        "facts": [
            "Orphaned during WWII in Tbilisi, he worked as a street sweeper while studying Nimzowitsch.",
            "Lost only a single game out of 129 played across ten consecutive Chess Olympiads (1958–1978)!",
            "Became the first champion since Alekhine to successfully win a title defense match (1966 vs Spassky).",
            "Pioneered the positional exchange sacrifice to paralyze opponents' dynamic play.",
            "Served as editor-in-chief of '64' magazine (1968–1977) and earned a PhD in philosophy."
        ],
        "timeline": [
            {
                "year": "1929",
                "event": "Born June 17 in Tbilisi, Georgia"
            },
            {
                "year": "1959, 1961",
                "event": "Won USSR Championships and rose to top world contender"
            },
            {
                "year": "1962",
                "event": "Won the Curaçao Candidates Tournament undefeated"
            },
            {
                "year": "1963",
                "event": "Defeated Mikhail Botvinnik 12½–9½ to become 9th World Champion"
            },
            {
                "year": "1966",
                "event": "Successfully defended the world crown against Boris Spassky"
            }
        ]
    },
    "tal": {
        "name": "Mikhail Tal",
        "country": "USSR",
        "years": "1960 — 1961",
        "bio": "8th World Chess Champion, the unforgettable 'Magician from Riga', and the greatest romantic attacking genius of the modern era. Born November 9, 1936, in Riga with ectrodactyly (three fingers on his right hand, which did not stop him from playing piano), Mikhail Tal dethroned Mikhail Botvinnik 12½–8½ in 1960 at age 23 to become the youngest World Champion of his era.\n\nBattling severe chronic kidney illness throughout his adult life, Tal remained beloved worldwide for his dazzling sacrifices, razor-sharp wit, and unquenchable passion. During Curaçao 1962, when Tal was hospitalized, a 19-year-old Bobby Fischer broke through Cold War barriers to visit him — forging a warm lifelong bond. Most famously, in late May 1992 — just one month before passing away — a critically ill Tal slipped out of his Moscow hospital bed to play the Moscow Blitz Championship and defeated World Champion Garry Kasparov!",
        "facts": [
            "In May 1992 — one month before his death — escaped his Moscow hospital bed to enter the Moscow Blitz Championship and defeated Garry Kasparov.",
            "Shared a warm personal friendship with Bobby Fischer, who famously visited Tal in the hospital during Curaçao 1962.",
            "Won the inaugural 1988 World Blitz Championship in Saint John, Canada.",
            "Recorded an astonishing 95-game undefeated streak in classical chess across 1973–1974.",
            "Born with three fingers on his right hand, yet played piano skillfully.",
            "Served for a decade as editor-in-chief of the iconic Latvian magazine 'Shakhmaty (Riga)'."
        ],
        "timeline": [
            {
                "year": "1936",
                "event": "Born November 9 in Riga, Latvia"
            },
            {
                "year": "1957–58",
                "event": "Back-to-back USSR Championships launching his meteoric rise"
            },
            {
                "year": "1960",
                "event": "Defeated Botvinnik 12½–8½ at age 23 to become 8th World Champion"
            },
            {
                "year": "1962",
                "event": "Hospitalized during Curaçao Candidates; visited by friend Bobby Fischer"
            },
            {
                "year": "1973–74",
                "event": "95-game classical unbeaten streak"
            },
            {
                "year": "1988",
                "event": "Won the inaugural World Blitz Championship in Saint John"
            },
            {
                "year": "1992",
                "event": "Slipped out of Moscow hospital to defeat Kasparov in blitz a month before passing away"
            }
        ]
    },
    "smyslov": {
        "name": "Vasily Smyslov",
        "country": "USSR",
        "years": "1957 — 1958",
        "bio": "7th World Chess Champion, acclaimed as the 'Mozart of Chess' for effortless positional harmony, and a trained operatic baritone. Born March 24, 1921, in Moscow, Vasily Smyslov famously auditioned for the Bolshoi Theatre in 1950 before choosing chess, though he recorded vocal recitals throughout his life.\n\nSmyslov contested three consecutive World Championship matches against Mikhail Botvinnik: drawing 12–12 in 1954, winning the crown 12½–9½ in 1957, and dropping the 1958 return match. Decades later, at age 62 in 1984, he stunned the chess world by advancing all the way to the Candidates Final against 20-year-old Garry Kasparov.",
        "facts": [
            "Auditioned successfully for the Bolshoi Theatre as an operatic baritone in 1950 before committing to chess.",
            "Reached the Candidates Final at age 62 in 1984 against a 20-year-old Garry Kasparov.",
            "Won 17 Chess Olympiad medals across his career, including 9 team golds.",
            "Co-authored the timeless endgame classic 'Rook Endings' with Grigory Levenfish.",
            "Recorded classical opera arias even after retiring from top competition."
        ],
        "timeline": [
            {
                "year": "1921",
                "event": "Born March 24 in Moscow"
            },
            {
                "year": "1948",
                "event": "Finished 2nd in the 1948 World Championship match-tournament"
            },
            {
                "year": "1953–54",
                "event": "Won Zurich 1953 and drew 12–12 in his first match with Botvinnik"
            },
            {
                "year": "1957",
                "event": "Defeated Botvinnik 12½–9½ to become 7th World Champion"
            },
            {
                "year": "1984",
                "event": "Reached the Candidates Final at age 62 against Garry Kasparov"
            }
        ]
    },
    "botvinnik": {
        "name": "Mikhail Botvinnik",
        "country": "USSR",
        "years": "1948 — 1957, 1958 — 1960, 1961 — 1963",
        "bio": "6th World Chess Champion, Patriarch of the Soviet chess school, Doctor of Technical Sciences, and a founding pioneer of computer chess. Born August 17, 1911, near St. Petersburg, Mikhail Botvinnik famously beat reigning champion José Raúl Capablanca in a 1925 simultaneous exhibition at age 14.\n\nDuring World War II, Botvinnik served as a senior electrical engineer in Perm maintaining high-voltage power grids while studying positional chess between shifts. Winning the 1948 World Championship tournament after Alekhine's death, he twice reclaimed the world title in return matches against Smyslov (1958) and Tal (1961). His legendary school mentored Karpov, Kasparov, and Kramnik.",
        "facts": [
            "Defeated reigning World Champion Capablanca in a 1925 simultaneous exhibition at age 14.",
            "Trained under simulated tobacco smoke and blaring radio noise to build tournament concentration.",
            "Worked as a high-voltage electrical engineer in the Urals during World War II.",
            "Pioneered early chess AI algorithms with his Soviet computer program 'Pioneer'.",
            "Mentored future World Champions Anatoly Karpov, Garry Kasparov, and Vladimir Kramnik.",
            "Over 44 works authored by or featuring Botvinnik are digitized in Chess Vault."
        ],
        "timeline": [
            {
                "year": "1911",
                "event": "Born August 17 near St. Petersburg"
            },
            {
                "year": "1925",
                "event": "Defeated Capablanca in a simultaneous display at age 14"
            },
            {
                "year": "1948",
                "event": "Won the The Hague–Moscow match-tournament — 6th World Champion"
            },
            {
                "year": "1951, 1954",
                "event": "Retained the crown via 12–12 draws against Bronstein and Smyslov"
            },
            {
                "year": "1958, 1961",
                "event": "Reclaimed the title twice in return matches against Smyslov and Tal"
            },
            {
                "year": "1963–95",
                "event": "Led the Botvinnik Chess School and developed the Pioneer engine"
            }
        ]
    },
    "euwe": {
        "name": "Max Euwe",
        "country": "Netherlands",
        "years": "1935 — 1937",
        "bio": "5th World Chess Champion, PhD mathematician, high-school teacher, and President of FIDE (1970–1978). Born May 20, 1901, in Amsterdam, Max Euwe achieved top-flight chess excellence alongside an academic and teaching career in mathematics and later computer science.\n\nIn 1935, Euwe pulled off one of chess history's greatest upsets by defeating reigning champion Alexander Alekhine 15½–14½ across a 30-game match across the Netherlands. After graciously conceding the 1937 return match, Euwe declined Nazi-era tournament invitations during WWII and later, as FIDE President, personally salvaged the 1972 Fischer–Spassky match.",
        "facts": [
            "Defeated Alexander Alekhine in 1935 while working full-time as a mathematics teacher.",
            "Won the Dutch Chess Championship a record 12 times and boxed competitively in his youth.",
            "Refused to participate in German-organized wartime events during WWII occupation.",
            "As FIDE President (1970–1978), diplomatically rescued the 1972 Fischer–Spassky match.",
            "Authored more than 70 influential chess books and theoretical manuals."
        ],
        "timeline": [
            {
                "year": "1901",
                "event": "Born May 20 in Amsterdam, Netherlands"
            },
            {
                "year": "1926",
                "event": "Earned his PhD in mathematics"
            },
            {
                "year": "1935",
                "event": "Upset Alexander Alekhine 15½–14½ to become 5th World Champion"
            },
            {
                "year": "1937",
                "event": "Returned the crown to Alekhine in the 1937 rematch"
            },
            {
                "year": "1970–78",
                "event": "Served as FIDE President and safeguarded the 1972 World Championship"
            }
        ]
    },
    "alekhine": {
        "name": "Alexander Alekhine",
        "country": "France / Russian Empire",
        "years": "1927 — 1935, 1937 — 1946",
        "bio": "4th World Chess Champion and one of history's most ferocious attacking combinations artists — whose turbulent life spanned both World Wars. Born October 31, 1892, into a wealthy Moscow family, Alexander Alekhine was leading the 1914 Mannheim tournament when World War I broke out. Briefly interned in Germany, he returned to Russia and served in a Red Cross medical unit on the Austrian front, rescuing wounded soldiers under fire (earning two Crosses of St. George) before suffering severe shell shock.\n\nIn Buenos Aires 1927, Alekhine shocked the world by dethroning José Raúl Capablanca (+6 -3 =25). Surviving two World Wars and marrying four times (Alexandra Batayeva, Swiss journalist Anneliese Rüegg, Nadezhda Fabritzky, and artist Grace Wishaar), Alekhine later faced intense post-WWII ostracism and was banned from the 1946 London Victory Tournament over wartime articles published under his name. He died alone in Estoril, Portugal, on March 24, 1946 — the only champion ever to die still holding the World Championship.",
        "facts": [
            "Survived both World Wars; served in a WWI Red Cross unit on the Austrian front, earning two St. George Crosses and suffering shell shock.",
            "Married four times across his life: Alexandra Batayeva, Anneliese Rüegg, Nadezhda Fabritzky, and Grace Wishaar.",
            "Boycotted and barred from the 1946 London Victory Tournament due to post-WWII controversies over wartime articles.",
            "The only reigning World Chess Champion in history to die while still holding the title (March 24, 1946).",
            "Played a then-record 32 blindfold games simultaneously in Chicago in 1933 (+19 -4 =9).",
            "Earned a Sorbonne Law Doctorate and famously brought his Siamese cat named 'Chess' to major tournaments."
        ],
        "timeline": [
            {
                "year": "1892",
                "event": "Born October 31 in Moscow"
            },
            {
                "year": "1914–16",
                "event": "Interned in Mannheim; served in WWI Red Cross medical detachment"
            },
            {
                "year": "1921–25",
                "event": "Emigrated to France and completed a Law thesis at the Sorbonne"
            },
            {
                "year": "1927",
                "event": "Dethroned Capablanca in Buenos Aires to become 4th World Champion"
            },
            {
                "year": "1930–37",
                "event": "San Remo 14/15 sweep, lost title to Euwe (1935), and reclaimed crown (1937)"
            },
            {
                "year": "1945–46",
                "event": "Barred from London 1946 amid post-war boycott; died in Estoril holding the title"
            }
        ]
    },
    "capablanca": {
        "name": "José Raúl Capablanca",
        "country": "Cuba",
        "years": "1921 — 1927",
        "bio": "3rd World Chess Champion, famously dubbed the 'Chess Machine' for crystal-clear positional intuition and virtually flawless endgame technique. Born November 19, 1888, in Havana, Cuba, Capablanca allegedly learned chess at age four simply by watching his father play — catching an illegal knight move on the third day and promptly beating him.\n\nServing internationally as a Cuban diplomat, Capablanca went eight consecutive years (1916–1924) spanning 63 serious games without suffering a single defeat. In 1921 in Havana he dethroned Emanuel Lasker without losing a game (+4 =10), and remains revered for his immortal textbook 'Chess Fundamentals'.",
        "facts": [
            "Learned chess at age four purely by watching his father and defeated him the same day.",
            "Went eight uninterrupted years (1916–1924) across 63 serious games without a single defeat.",
            "Captured the world title from Emanuel Lasker in Havana 1921 without losing a game.",
            "Served as a Cuban diplomat alongside his legendary chess career.",
            "Advocated 'Capablanca Chess' on a 10×8 board to prevent grandmaster draws."
        ],
        "timeline": [
            {
                "year": "1888",
                "event": "Born November 19 in Havana, Cuba"
            },
            {
                "year": "1909–11",
                "event": "Crushed Frank Marshall (+8 -1) and shocked the elite by winning San Sebastián 1911"
            },
            {
                "year": "1916–24",
                "event": "Unbeaten for 8 consecutive years across 63 serious games"
            },
            {
                "year": "1921",
                "event": "Dethroned Emanuel Lasker in Havana without a loss — 3rd World Champion"
            },
            {
                "year": "1927",
                "event": "Dominated New York 1927 before falling to Alekhine in Buenos Aires"
            },
            {
                "year": "1942",
                "event": "Passed away March 8 after collapsing at the Manhattan Chess Club"
            }
        ]
    },
    "lasker": {
        "name": "Emanuel Lasker",
        "country": "Germany",
        "years": "1894 — 1921",
        "bio": "2nd World Chess Champion, holding the crown for an unmatched 27 consecutive years (1894–1921). Born December 24, 1868, in Berlinchen, Prussia, Emanuel Lasker was simultaneously a world-class mathematician and philosopher whose 1905 primary decomposition work laid a cornerstone for the Lasker–Noether theorem in commutative algebra.\n\nDethroning Wilhelm Steinitz in 1894 at age 25, Lasker successfully defended his crown in six matches over nearly three decades, pioneering psychological warfare at the board. Forced to flee Nazi Germany in the 1930s — spending time in Moscow before settling in New York — Lasker was a close friend and intellectual sparring partner of Albert Einstein.",
        "facts": [
            "Held the World Chess Championship for an all-time record 27 consecutive years (1894–1921).",
            "Earned a PhD in mathematics and proved the foundational Lasker–Noether theorem.",
            "Maintained a lifelong friendship with Albert Einstein, who wrote the foreword to his biography.",
            "Placed 3rd undefeated in the grueling 1935 Moscow International Tournament at age 66.",
            "Pioneered psychological chess — deliberately steering into uncomfortable positions for each rival."
        ],
        "timeline": [
            {
                "year": "1868",
                "event": "Born December 24 in Berlinchen, Prussia"
            },
            {
                "year": "1894",
                "event": "Defeated Wilhelm Steinitz to become 2nd World Champion"
            },
            {
                "year": "1902–05",
                "event": "Earned Mathematics PhD and published the Lasker–Noether theorem"
            },
            {
                "year": "1907–10",
                "event": "Defended crown against Marshall, Tarrasch, Janowski, and Schlechter"
            },
            {
                "year": "1921",
                "event": "Conceded the world crown to Capablanca in Havana"
            },
            {
                "year": "1933–41",
                "event": "Fled Nazi Germany for the USSR and later settled in New York"
            }
        ]
    },
    "steinitz": {
        "name": "Wilhelm Steinitz",
        "country": "Austria / USA",
        "years": "1886 — 1894",
        "bio": "1st Official World Chess Champion and founding father of modern positional chess theory. Born May 14, 1836, in Prague to a large Jewish family, Wilhelm Steinitz studied in Vienna before launching a legendary career in London and later New York.\n\nThough originally dubbed the 'Austrian Morphy' for wild gambit play, Steinitz revolutionized chess in the 1870s by formulating systematic laws of positional balance, weak squares, center control, and the two-bishop advantage. By defeating Johannes Zukertort in 1886 (+10 -5 =5), he claimed the first official World Chess Championship.",
        "facts": [
            "Defeated Johannes Zukertort in 1886 across New York, St. Louis, and New Orleans to become the 1st Official World Champion.",
            "Formulated the principle that an attack is only justified when backed by an objective positional advantage.",
            "Proved that the King is a strong fighting piece in the endgame (and even in the Steinitz Gambit).",
            "Won 25 consecutive serious games between 1873 and 1882.",
            "Edited the influential 'International Chess Magazine' and championed chess journalism."
        ],
        "timeline": [
            {
                "year": "1836",
                "event": "Born May 14 in Prague"
            },
            {
                "year": "1866",
                "event": "Defeated Adolf Anderssen 8–6 in London"
            },
            {
                "year": "1873",
                "event": "Won Vienna 1873 and unveiled his revolutionary positional principles"
            },
            {
                "year": "1886",
                "event": "Won the inaugural official World Championship against Zukertort"
            },
            {
                "year": "1889–92",
                "event": "Successfully defended the title against Chigorin (twice) and Gunsberg"
            },
            {
                "year": "1894",
                "event": "Conceded the world crown to Emanuel Lasker"
            }
        ]
    },
    "carlsen_rapid": {
        "name": "Magnus Carlsen",
        "country": "Norway",
        "years": "2014, 2015, 2019, 2022, 2023, 2025",
        "badge": "6× World Rapid Champion",
        "bio": "The all-time record holder in rapid chess with six FIDE World Rapid Championship crowns (2014, 2015, 2019, 2022, 2023, 2025). Under the demanding 15+10 time control, Magnus Carlsen's unmatched intuition and relentless endgame squeezing consistently break elite opposition.\n\nHe first captured the rapid crown in Dubai 2014 (securing the historic Triple Crown) and defended it in Berlin 2015. After a dramatic triumph in Moscow 2019, he swept back-to-back titles in Almaty 2022 and Samarkand 2023 before adding a record sixth gold in Doha 2025.",
        "facts": [
            "Record 6-time FIDE World Rapid Champion (2014, 2015, 2019, 2022, 2023, 2025).",
            "First player ever to successfully defend the FIDE World Rapid title (Berlin 2015).",
            "Surpassed the 2900 mark in official FIDE Rapid ratings (peaking at 2919)."
        ],
        "timeline": [
            {
                "year": "2014",
                "event": "First World Rapid title in Dubai, completing the Triple Crown"
            },
            {
                "year": "2015",
                "event": "Defended the title undefeated in Berlin (11½/15)"
            },
            {
                "year": "2019",
                "event": "Won Moscow 2019 (11½/15) for a second Triple Crown"
            },
            {
                "year": "2022–23",
                "event": "Back-to-back titles in Almaty and Samarkand"
            },
            {
                "year": "2025",
                "event": "Record sixth World Rapid gold in Doha"
            }
        ]
    },
    "murzin": {
        "name": "Volodar Murzin",
        "country": "FIDE",
        "years": "2024 (New York)",
        "badge": "2024 World Rapid Champion",
        "bio": "The 18-year-old sensation who stunned Wall Street at the 2024 FIDE World Rapid Championship in New York. Born July 18, 2006, in Nizhny Tagil, Volodar Murzin earned his Grandmaster title in 2022 at age 16.\n\nEntering the 2024 World Rapid Championship seeded just 59th, Murzin went undefeated across 13 brutal rounds (10/13, +7 =6 -0), toppling Fabiano Caruana, Jan-Krzysztof Duda, and R Praggnanandhaa to become the second-youngest World Rapid Champion in history after Nodirbek Abdusattorov.",
        "facts": [
            "Won the 2024 New York World Rapid Championship undefeated (10/13) as the 59th seed.",
            "Became the second-youngest World Rapid Champion ever (18 years, 5 months).",
            "Defeated elite top seeds including Fabiano Caruana and Jan-Krzysztof Duda on his title run."
        ],
        "timeline": [
            {
                "year": "2006",
                "event": "Born July 18"
            },
            {
                "year": "2022",
                "event": "Earned the Grandmaster title at age 16"
            },
            {
                "year": "2024",
                "event": "Won the 2024 World Rapid Championship in New York undefeated (10/13)"
            }
        ]
    },
    "abdusattorov": {
        "name": "Nodirbek Abdusattorov",
        "country": "Uzbekistan",
        "years": "2021 (Warsaw)",
        "badge": "2021 World Rapid Champion",
        "bio": "The youngest World Rapid Chess Champion in history, capturing the crown in Warsaw 2021 at just 17 years and 3 months old. Born September 18, 2004, in Tashkent, Nodirbek Abdusattorov earned the GM title in 2017 at age 13.\n\nIn Warsaw 2021 he stunned the chess world by defeating Magnus Carlsen and Fabiano Caruana before besting Ian Nepomniachtchi in the rapid playoff. Six months later he anchored board one as Uzbekistan won historic Chess Olympiad gold in Chennai 2022.",
        "facts": [
            "Youngest World Rapid Champion in history at age 17 years, 3 months (Warsaw 2021).",
            "Defeated Magnus Carlsen head-to-head and beat Ian Nepomniachtchi in the Warsaw playoff.",
            "Anchored board one for Uzbekistan's historic 2022 Chess Olympiad gold medal."
        ],
        "timeline": [
            {
                "year": "2004",
                "event": "Born September 18 in Tashkent, Uzbekistan"
            },
            {
                "year": "2017",
                "event": "Earned Grandmaster title at age 13 years, 1 month"
            },
            {
                "year": "2021",
                "event": "Won the World Rapid Championship in Warsaw at age 17"
            },
            {
                "year": "2022",
                "event": "Led Uzbekistan to Chess Olympiad team gold in Chennai"
            }
        ]
    },
    "dubov": {
        "name": "Daniil Dubov",
        "country": "Russia",
        "years": "2018 (St. Petersburg)",
        "badge": "2018 World Rapid Champion",
        "bio": "2018 World Rapid Champion renowned for fearless, hyper-creative opening ideas and romantic sacrifices. Born April 18, 1996, in Moscow, Daniil Dubov earned his Grandmaster title at age 14.\n\nIn St. Petersburg 2018, Dubov stormed through 15 rapid rounds undefeated (11/15) to edge out Mamedyarov, Nakamura, Artemiev, and Carlsen. His original tactical vision also made him a prized second in Magnus Carlsen's 2018 and 2021 World Championship teams.",
        "facts": [
            "Won the 2018 World Rapid Championship undefeated (11/15) ahead of Carlsen and Nakamura.",
            "Served as a creative opening second for Magnus Carlsen in the 2018 and 2021 World Championships.",
            "Earned the Grandmaster title at age 14."
        ],
        "timeline": [
            {
                "year": "1996",
                "event": "Born April 18 in Moscow"
            },
            {
                "year": "2011",
                "event": "Became a Grandmaster at age 14"
            },
            {
                "year": "2018",
                "event": "Won the 2018 World Rapid Championship in St. Petersburg (11/15)"
            },
            {
                "year": "2020–21",
                "event": "Won the Lindores Abbey Rapid Challenge and Russian Superfinal"
            }
        ]
    },
    "anand_rapid": {
        "name": "Viswanathan Anand",
        "country": "India",
        "years": "2003 (Cap d'Agde), 2017 (Riyadh)",
        "badge": "2× World Rapid Champion",
        "bio": "Two-time FIDE World Rapid Champion separated by 14 years — proving that the 'Lightning Kid' of Madras never lost his intuitive speed. Anand captured his first FIDE World Rapid title at Cap d'Agde in 2003 by defeating Vladimir Kramnik in the final.\n\nFourteen years later at Riyadh 2017, a 48-year-old Anand stunned younger rivals by going undefeated (10½/15), beating Magnus Carlsen along the way and defeating Vladimir Fedoseev in a tiebreak playoff.",
        "facts": [
            "Won his two World Rapid titles 14 years apart (2003 and 2017).",
            "In Riyadh 2017 at age 48, defeated Magnus Carlsen and went undefeated across all 15 rounds.",
            "Also won the famed Chess Classic rapid tournament in Mainz a record 11 times."
        ],
        "timeline": [
            {
                "year": "2003",
                "event": "Defeated Vladimir Kramnik in Cap d'Agde to win the FIDE World Rapid Championship"
            },
            {
                "year": "1997–2008",
                "event": "Record 11-time winner of the Frankfurt/Mainz Chess Classic rapid"
            },
            {
                "year": "2017",
                "event": "Undefeated World Rapid victory in Riyadh at age 48"
            }
        ]
    },
    "ivanchuk_rapid": {
        "name": "Vasyl Ivanchuk",
        "country": "Ukraine",
        "years": "2016 (Doha)",
        "badge": "2016 World Rapid Champion",
        "bio": "Ukraine's beloved chess genius ('Chucky'), a rare champion to hold world titles in both Blitz (2007) and Rapid (2016). Born March 18, 1969, in Kopychyntsi, Ukraine, Vasyl Ivanchuk is celebrated by fellow world champions for boundless creativity and encyclopedic recall.\n\nAt the 2016 World Rapid Championship in Doha, a 47-year-old Ivanchuk felled Magnus Carlsen, Viswanathan Anand, and Ian Nepomniachtchi to clinch gold ahead of Grischuk and Carlsen on tiebreaks (11/15) — before famously drifting off to play draughts right after winning the crown.",
        "facts": [
            "Defeated both Magnus Carlsen and Viswanathan Anand during his triumphant 2016 World Rapid campaign in Doha.",
            "Won both the World Blitz Championship (2007) and World Rapid Championship (2016).",
            "Four-time Chess Olympiad team gold medalist (including leading Ukraine in 2004 and 2010).",
            "Three-time Linares super-tournament champion and author of the Linares tournament monograph in Chess Vault."
        ],
        "timeline": [
            {
                "year": "1969",
                "event": "Born March 18 in Kopychyntsi, Ukraine"
            },
            {
                "year": "1989–95",
                "event": "Won three Linares super-tournaments, besting Kasparov and Karpov"
            },
            {
                "year": "2004, 2010",
                "event": "Won Chess Olympiad gold medals with Team Ukraine"
            },
            {
                "year": "2007",
                "event": "Won the World Blitz Championship in Moscow"
            },
            {
                "year": "2016",
                "event": "Won the World Rapid Championship in Doha"
            }
        ]
    },
    "mamedyarov": {
        "name": "Shakhriyar Mamedyarov",
        "country": "Azerbaijan",
        "years": "2013 (Khanty-Mansiysk)",
        "badge": "2013 World Rapid Champion",
        "bio": "2013 FIDE World Rapid Champion and one of modern chess's boldest dynamic attackers. Born April 12, 1985, in Sumgayit, Azerbaijan, Shakhriyar Mamedyarov comes from a remarkable family in which he and both sisters (Zeinab and Turkan) earned Grandmaster titles.\n\nAt the 2013 World Rapid Championship in Khanty-Mansiysk, Mamedyarov scored an electrifying 5½/6 closing sprint to finish clear first with 11½/15 ahead of Nepomniachtchi and Grischuk. He later soared to World No. 2 with a classical peak Elo of 2820.",
        "facts": [
            "Closed the 2013 World Rapid Championship with 5½/6 to win clear gold with 11½/15.",
            "Reached an elite peak classical Elo of 2820 in September 2018.",
            "The only two-time World Junior (U20) Champion in history (2003, 2005)."
        ],
        "timeline": [
            {
                "year": "1985",
                "event": "Born April 12 in Sumgayit, Azerbaijan"
            },
            {
                "year": "2003, 2005",
                "event": "Only two-time World Junior Chess Champion"
            },
            {
                "year": "2009–17",
                "event": "Three-time European Team Champion with Azerbaijan"
            },
            {
                "year": "2013",
                "event": "Won the World Rapid Championship in Khanty-Mansiysk (11½/15)"
            },
            {
                "year": "2018",
                "event": "Hit peak classical rating of 2820 and World No. 2"
            }
        ]
    },
    "karjakin_rapid": {
        "name": "Sergey Karjakin",
        "country": "Russia",
        "years": "2012 (Astana)",
        "badge": "2012 World Rapid Champion",
        "bio": "Winner of the inaugural modern annual FIDE World Rapid Championship in Astana 2012 (and later the 2016 World Blitz Championship in Doha). Born January 12, 1990, in Simferopol, Sergey Karjakin held the world record as youngest Grandmaster in history (12 years, 7 months) for nearly 19 years.\n\nIn Astana 2012 he scored 11½/15 to edge out Magnus Carlsen by a full point, later facing Carlsen in the dramatic 2016 Classical World Championship match in New York.",
        "facts": [
            "Held the world record for youngest Grandmaster (12 years, 7 months) from 2002 until 2021.",
            "Won the 2012 World Rapid Championship in Astana ahead of Magnus Carlsen.",
            "Also captured the 2016 World Blitz Championship title in Doha."
        ],
        "timeline": [
            {
                "year": "1990",
                "event": "Born January 12 in Simferopol"
            },
            {
                "year": "2002",
                "event": "Became the youngest Grandmaster in chess history (12 years, 7 months)"
            },
            {
                "year": "2012",
                "event": "Won the 2012 World Rapid Championship in Astana"
            },
            {
                "year": "2016",
                "event": "Challenged Carlsen in New York and won the 2016 World Blitz Championship"
            }
        ]
    },
    "kasparov_rapid": {
        "name": "Garry Kasparov",
        "country": "USSR / Russia",
        "years": "2001 (Cannes)",
        "badge": "2001 FIDE Rapid Champion",
        "bio": "13th Classical World Champion Garry Kasparov proved equally lethal at rapid time controls, winning the 2001 FIDE World Cup of Rapid Chess in Cannes, France, by defeating Evgeny Bareev 1½–½ in the final.",
        "facts": [
            "Won the 2001 FIDE World Cup of Rapid Chess in Cannes, defeating Evgeny Bareev in the final.",
            "Dominated rapid exhibition matches and Amber rapid tournaments throughout his prime."
        ],
        "timeline": [
            {
                "year": "1985–2000",
                "event": "Classical World Champion and World No. 1"
            },
            {
                "year": "2001",
                "event": "Won the FIDE World Cup of Rapid Chess in Cannes"
            }
        ]
    },
    "karpov_rapid": {
        "name": "Anatoly Karpov",
        "country": "USSR / Russia",
        "years": "1988 (Mazatlán)",
        "badge": "1988 Inaugural Rapid Champion",
        "bio": "12th Classical World Champion Anatoly Karpov also made history as the winner of the inaugural 1988 FIDE World Active (Rapid) Chess Championship in Mazatlán, Mexico, outlasting Viktor Gavrikov in sudden-death tiebreaks after a 61-player event.",
        "facts": [
            "Captured the first-ever FIDE World Active (Rapid) Championship in Mazatlán, December 1988.",
            "Defeated Viktor Gavrikov in a tense sudden-death playoff in the final."
        ],
        "timeline": [
            {
                "year": "1975–85",
                "event": "12th Classical World Champion and record tournament winner"
            },
            {
                "year": "1988",
                "event": "Won the inaugural FIDE World Active (Rapid) Championship in Mazatlán"
            }
        ]
    },
    "carlsen_blitz": {
        "name": "Magnus Carlsen",
        "country": "Norway",
        "years": "2009, 2014, 2017–2019, 2022–2025",
        "badge": "9× World Blitz Champion",
        "bio": "The undisputed king of speed chess with a staggering nine FIDE World Blitz Championship crowns (2009, 2014, 2017, 2018, 2019, 2022, 2023, 2024*, and 2025). First capturing blitz gold in Moscow 2009 at age 18 by a three-point margin over Anand, Carlsen went on to dominate the format across two decades.\n\nIn New York 2024, Carlsen and Ian Nepomniachtchi famously agreed to share the blitz crown after three sudden-death draws — the first shared world title in FIDE history — before Carlsen claimed an outright ninth crown in Doha 2025.",
        "facts": [
            "All-time record 9-time FIDE World Blitz Champion (2009–2025).",
            "Completed the World Rapid & Blitz double in the same year five times (2014, 2019, 2022, 2023, 2025).",
            "Reached a peak FIDE Blitz rating of 2986."
        ],
        "timeline": [
            {
                "year": "2009",
                "event": "Won first World Blitz Championship in Moscow at age 18"
            },
            {
                "year": "2014",
                "event": "Dubai blitz gold completing the first Triple Crown"
            },
            {
                "year": "2017–19",
                "event": "Three consecutive World Blitz titles (Riyadh, St. Petersburg, Moscow)"
            },
            {
                "year": "2022–24",
                "event": "Three straight titles in Almaty, Samarkand, and New York (shared with Nepomniachtchi)"
            },
            {
                "year": "2025",
                "event": "Record ninth World Blitz gold in Doha"
            }
        ]
    },
    "nepomniachtchi": {
        "name": "Ian Nepomniachtchi",
        "country": "FIDE",
        "years": "2024 (New York, shared with Carlsen)",
        "badge": "2024* World Blitz Co-Champion",
        "bio": "2024 World Blitz Co-Champion, two-time Candidates Tournament winner (2020–21 and 2022), and one of modern chess's fastest natural tacticians. Born July 14, 1990, in Bryansk, Ian Nepomniachtchi challenged for the Classical World Championship in both 2021 and 2023.\n\nIn the 2024 New York World Blitz final, Nepomniachtchi fought back from 0–2 down against Magnus Carlsen to level the match and force sudden death; after three thrilling ties, both players agreed to share the title in a historic first.",
        "facts": [
            "Rallied from 0–2 down in the 2024 New York Blitz final against Carlsen to share the world title.",
            "Won consecutive Candidates Tournaments in 2020–21 and 2022.",
            "Famous for lightning-fast intuition even in classical World Championship matches."
        ],
        "timeline": [
            {
                "year": "1990",
                "event": "Born July 14 in Bryansk"
            },
            {
                "year": "2010",
                "event": "Won the European Individual Chess Championship"
            },
            {
                "year": "2021, 2023",
                "event": "Two-time Candidates winner and Classical World Championship challenger"
            },
            {
                "year": "2024",
                "event": "Shared the 2024 World Blitz Championship crown with Magnus Carlsen in New York"
            }
        ]
    },
    "mvl": {
        "name": "Maxime Vachier-Lagrave",
        "country": "France",
        "years": "2021 (Warsaw)",
        "badge": "2021 World Blitz Champion",
        "bio": "2021 World Blitz Champion, France's highest-rated player in modern history ('MVL'), and a fearless specialist of the Sicilian Najdorf and Grünfeld Defense. Born October 21, 1990, in Nogent-sur-Marne, Maxime Vachier-Lagrave earned his GM title at 14 years old.\n\nAt Warsaw 2021, MVL scored 15/21 to tie for first alongside Jan-Krzysztof Duda and Alireza Firouzja, then edged Duda in an electrifying blitz playoff to clinch the World Blitz crown.",
        "facts": [
            "Defeated Jan-Krzysztof Duda in a sudden-death blitz playoff to win Warsaw 2021.",
            "Achieved a peak classical FIDE rating of 2819 in August 2016.",
            "Champion of the 2021 Grand Chess Tour and lifelong Najdorf/Grünfeld specialist."
        ],
        "timeline": [
            {
                "year": "1990",
                "event": "Born October 21 in Nogent-sur-Marne, France"
            },
            {
                "year": "2005",
                "event": "Earned Grandmaster title at age 14"
            },
            {
                "year": "2016",
                "event": "Hit peak classical rating of 2819 (World No. 2)"
            },
            {
                "year": "2021",
                "event": "Won the World Blitz Championship in Warsaw and the Grand Chess Tour"
            }
        ]
    },
    "karjakin_blitz": {
        "name": "Sergey Karjakin",
        "country": "Russia",
        "years": "2016 (Doha)",
        "badge": "2016 World Blitz Champion",
        "bio": "Just one month after losing his classical World Championship tiebreak to Magnus Carlsen in New York, Sergey Karjakin turned the tables in Doha 2016 — defeating Carlsen head-to-head and edging him out on tiebreaks (16½/21) to win the 2016 World Blitz Championship.",
        "facts": [
            "One of the rare players to capture both the World Rapid (2012) and World Blitz (2016) titles.",
            "Defeated Carlsen in their Doha 2016 encounter and finished ahead on tiebreaks (16½/21)."
        ],
        "timeline": [
            {
                "year": "2012",
                "event": "Won the World Rapid Championship in Astana"
            },
            {
                "year": "2016",
                "event": "Won the World Blitz Championship in Doha ahead of Magnus Carlsen"
            }
        ]
    },
    "grischuk": {
        "name": "Alexander Grischuk",
        "country": "Russia",
        "years": "2006, 2012, 2015",
        "badge": "3× World Blitz Champion",
        "bio": "Three-time FIDE World Blitz Champion (2006, 2012, 2015), trailing only Magnus Carlsen in total blitz titles. Born October 31, 1983, in Moscow, Alexander Grischuk is famously prone to deep time trouble in classical chess — ironically making him one of the deadliest practical decision-makers in the world when down to mere seconds.\n\nHe captured the inaugural modern FIDE World Blitz title in Rishon LeZion 2006, won again in Astana 2012, and claimed his third gold in Berlin 2015 ahead of Vachier-Lagrave and Kramnik.",
        "facts": [
            "Three-time FIDE World Blitz Champion (2006, 2012, 2015).",
            "Renowned for thriving under severe clock pressure despite classical time scrambles.",
            "Reached a peak classical Elo of 2810 and played five Candidates cycles."
        ],
        "timeline": [
            {
                "year": "1983",
                "event": "Born October 31 in Moscow"
            },
            {
                "year": "2006",
                "event": "Won the 2006 FIDE World Blitz Championship in Rishon LeZion"
            },
            {
                "year": "2012",
                "event": "Captured a second World Blitz title in Astana"
            },
            {
                "year": "2015",
                "event": "Won his third World Blitz crown in Berlin"
            }
        ]
    },
    "le_quang_liem": {
        "name": "Lê Quang Liêm",
        "country": "Vietnam",
        "years": "2013 (Khanty-Mansiysk)",
        "badge": "2013 World Blitz Champion",
        "bio": "Vietnam's first-ever World Chess Champion, claiming the 2013 FIDE World Blitz crown in Khanty-Mansiysk. Born March 13, 1991, in Ho Chi Minh City, Lê Quang Liêm announced his elite arrival by winning the prestigious Aeroflot Open twice in a row (2010, 2011).\n\nScoring 20½/30 at the 2013 World Blitz Championship ahead of Grischuk, Ponomariov, and Nepomniachtchi, he later graduated summa cum laude from Webster University in the US and became its head chess coach while remaining a top-20 GM.",
        "facts": [
            "Vietnam's first-ever World Chess Champion (2013 FIDE World Blitz).",
            "First player to win the famously tough Aeroflot Open back-to-back (2010, 2011).",
            "Head coach of the Webster University chess program while maintaining a 2741 peak rating."
        ],
        "timeline": [
            {
                "year": "1991",
                "event": "Born March 13 in Ho Chi Minh City, Vietnam"
            },
            {
                "year": "2010–11",
                "event": "Won back-to-back Aeroflot Open titles in Moscow"
            },
            {
                "year": "2013",
                "event": "Won the World Blitz Championship in Khanty-Mansiysk (20½/30)"
            },
            {
                "year": "2021–24",
                "event": "Head coach at Webster University and multi-time Biel Grandmaster winner"
            }
        ]
    },
    "aronian": {
        "name": "Levon Aronian",
        "country": "Armenia / USA",
        "years": "2010 (Moscow)",
        "badge": "2010 World Blitz Champion",
        "bio": "2010 World Blitz Champion, three-time Chess Olympiad gold medalist for Armenia, and the fourth highest-rated player in chess history (peak Elo 2830). Born October 6, 1982, in Yerevan, Levon Aronian was named Armenian Athlete of the Year multiple times.\n\nIn Moscow 2010 he tallied 24½/38 to claim the World Blitz crown ahead of Teimour Radjabov and Magnus Carlsen. He is also one of the few two-time FIDE World Cup winners (2005, 2017).",
        "facts": [
            "Reached a peak classical Elo of 2830 in March 2014 — fourth highest ever.",
            "Won the 2010 World Blitz Championship in Moscow ahead of Radjabov and Carlsen.",
            "Led Armenia to three Chess Olympiad gold medals (2006, 2008, 2012) and won two FIDE World Cups."
        ],
        "timeline": [
            {
                "year": "1982",
                "event": "Born October 6 in Yerevan, Armenia"
            },
            {
                "year": "2005, 2017",
                "event": "Two-time FIDE World Cup champion"
            },
            {
                "year": "2006–12",
                "event": "Won three Chess Olympiad team gold medals with Armenia"
            },
            {
                "year": "2010",
                "event": "Won the World Blitz Championship in Moscow"
            },
            {
                "year": "2014",
                "event": "Reached peak classical rating of 2830"
            }
        ]
    },
    "dominguez": {
        "name": "Leinier Domínguez",
        "country": "Cuba / USA",
        "years": "2008 (Almaty)",
        "badge": "2008 World Blitz Champion",
        "bio": "2008 FIDE World Blitz Champion and the strongest Cuban-born chess player since José Raúl Capablanca. Born September 23, 1983, in Havana, Leinier Domínguez won five Cuban Championships before transferring federations to represent the United States.\n\nAt Almaty 2008, Domínguez tore through a 15-round round-robin undefeated (11½/15), edging out defending champion Vasyl Ivanchuk and Peter Svidler to bring Cuba its first world chess crown since Capablanca in 1921.",
        "facts": [
            "Won Almaty 2008 undefeated (11½/15), bringing Cuba its first world chess gold since Capablanca.",
            "Five-time Cuban Chess Champion and FIDE Grand Prix winner.",
            "Consistently ranked among the world top 15 after moving to the United States (peak Elo 2768)."
        ],
        "timeline": [
            {
                "year": "1983",
                "event": "Born September 23 in Havana, Cuba"
            },
            {
                "year": "2002–16",
                "event": "Five-time Cuban Chess Champion"
            },
            {
                "year": "2008",
                "event": "Won the World Blitz Championship in Almaty undefeated (11½/15)"
            },
            {
                "year": "2014–24",
                "event": "Hit peak Elo 2768 and became a core US Championship contender"
            }
        ]
    },
    "ivanchuk_blitz": {
        "name": "Vasyl Ivanchuk",
        "country": "Ukraine",
        "years": "2007 (Moscow)",
        "badge": "2007 World Blitz Champion",
        "bio": "A breathtaking triumph for Ukrainian genius Vasyl Ivanchuk at the 2007 FIDE World Blitz Championship in Moscow. Over 38 intense blitz rounds against 19 elite players, Ivanchuk surged to 25½/38, famously crushing reigning Classical Champion Viswanathan Anand with Black in the decisive final round.",
        "facts": [
            "Defeated reigning Classical World Champion Viswanathan Anand with Black in the final round to clinch Moscow 2007.",
            "Complemented his 2007 blitz crown by winning the 2016 World Rapid Championship."
        ],
        "timeline": [
            {
                "year": "2007",
                "event": "Won the World Blitz Championship in Moscow (25½/38)"
            },
            {
                "year": "2016",
                "event": "Added the World Rapid Championship title in Doha"
            }
        ]
    },
    "tal_blitz": {
        "name": "Mikhail Tal",
        "country": "USSR / Latvia",
        "years": "1988 (Saint John)",
        "badge": "1988 Inaugural Blitz Champion",
        "bio": "Late in his illustrious career, 8th Classical World Champion Mikhail Tal became the inaugural official World Blitz Champion! At Saint John 1988 in Canada — an elite knockout featuring Kasparov and Karpov — the 51-year-old Magician from Riga swept past Ehlvest, Yusupov, Chernin, and crushed Rafael Vaganian 3½–½ in the final.\n\nFour years later in May 1992, just weeks before passing away, a critically ill Tal famously slipped out of a Moscow hospital to play one final blitz tournament and defeated Garry Kasparov!",
        "facts": [
            "Won the inaugural 1988 World Blitz Championship at age 51 by defeating Rafael Vaganian 3½–½ in the final.",
            "Escaped a Moscow hospital in May 1992 just before his death to beat Garry Kasparov in the Moscow Blitz Championship."
        ],
        "timeline": [
            {
                "year": "1960",
                "event": "Crowned 8th Classical World Chess Champion"
            },
            {
                "year": "1988",
                "event": "Won the inaugural World Blitz Championship in Saint John"
            },
            {
                "year": "1992",
                "event": "Slipped out of hospital to defeat Kasparov in the Moscow Blitz Championship"
            }
        ]
    },
    "nihal_bullet": {
        "name": "Nihal Sarin",
        "country": "India",
        "years": "2026 (Bullet Chess Championship)",
        "badge": "2026 Bullet Chess Champion",
        "bio": "2026 Bullet Chess Championship winner and one of the fastest 1+0 players of his generation. Born July 13, 2004, in Thrissur, Kerala, India, Nihal memorized the flags and capitals of 190 countries at age three and became a Grandmaster at age 14 in 2018.\n\nIn the 2026 Bullet Chess Championship grand final, Nihal stormed back from the losers bracket against three-time champion Alireza Firouzja, winning the first set 15½–7½ — fueled by a jaw-dropping 15-game winning streak — before closing out the bracket reset 9½–4½.",
        "facts": [
            "Won the 2026 Bullet Chess Championship by reeling off 15 consecutive wins against Alireza Firouzja in 1+0 bullet.",
            "Earned the Grandmaster title at age 14 in 2018 and crossed 2600 Elo the same year.",
            "Recognized flags and capitals of 190 countries at age three before learning to read fluently.",
            "Reached a peak FIDE classical rating of 2723 in April 2026."
        ],
        "timeline": [
            {
                "year": "2004",
                "event": "Born July 13 in Thrissur, India"
            },
            {
                "year": "2018",
                "event": "Earned the Grandmaster title at age 14"
            },
            {
                "year": "2022–24",
                "event": "Consistent top-six contender in global bullet and rapid events"
            },
            {
                "year": "2026",
                "event": "Won the Bullet Chess Championship, dethroning Firouzja with a 15-game win streak"
            }
        ]
    },
    "firouzja_bullet": {
        "name": "Alireza Firouzja",
        "country": "France",
        "years": "2021, 2024, 2025",
        "badge": "3× Bullet Chess Champion",
        "bio": "Three-time Bullet Chess Champion (2021, 2024, 2025) and the youngest player in chess history to cross 2800 classical Elo (at age 18 years, 5 months). Born June 18, 2003, in Babol, Iran, Firouzja moved to France and began representing the French federation in 2021.\n\nRenowned for pre-move dexterity and lethal tactical reflexes under extreme time pressure, Firouzja captured his first Bullet crown in 2021, defeated Hikaru Nakamura in the 2024 grand final, and successfully defended his title against Oleksandr Bortnyk in 2025.",
        "facts": [
            "Youngest player in history to surpass 2800 FIDE classical Elo (December 2021, age 18 years 5 months), breaking Carlsen's record.",
            "Three-time Bullet Chess Championship winner (2021, 2024, 2025).",
            "Winner of the 2021 FIDE Grand Swiss and Sinquefield Cup, plus two-time Candidates participant.",
            "Regularly exceeded 3300 rating in elite online 1+0 bullet pools."
        ],
        "timeline": [
            {
                "year": "2003",
                "event": "Born June 18 in Babol, Iran"
            },
            {
                "year": "2021",
                "event": "Broke 2800 Elo, won the FIDE Grand Swiss, and captured his first Bullet Chess Championship"
            },
            {
                "year": "2024",
                "event": "Defeated Hikaru Nakamura in the grand final to reclaim the Bullet crown"
            },
            {
                "year": "2025",
                "event": "Defended the Bullet Chess Championship title against Oleksandr Bortnyk"
            }
        ]
    },
    "nakamura_bullet": {
        "name": "Hikaru Nakamura",
        "country": "USA",
        "years": "2019, 2020, 2022, 2023",
        "badge": "4× Bullet Chess Champion",
        "bio": "The trailblazing four-time Bullet Chess Championship winner (2019, 2020, 2022, 2023) who elevated 60-second chess into an art form and co-authored the definitive manual 'Bullet Chess: One Minute to Mate'. Born December 9, 1987, in Hirakata, Japan, Nakamura grew up in New York and broke Bobby Fischer's record as the youngest American GM at age 15.\n\nBeyond his four Bullet titles, he won five consecutive Chess.com Speed Chess Championships (2018–2022), five U.S. Chess Championships, six FIDE World Rapid & Blitz medals, and the 2022 FIDE World Fischer Random Championship.",
        "facts": [
            "Four-time Bullet Chess Championship winner (2019, 2020, 2022, 2023).",
            "Won five consecutive Chess.com Speed Chess Championships (2018–2022).",
            "Co-author of the classic manual 'Bullet Chess: One Minute to Mate' with Bruce Harper.",
            "Five-time U.S. Chess Champion (2005, 2009, 2012, 2015, 2019) with a peak classical Elo of 2816.",
            "2022 FIDE World Fischer Random Chess Champion in Reykjavík."
        ],
        "timeline": [
            {
                "year": "1987",
                "event": "Born December 9 in Hirakata, Japan; raised in the United States"
            },
            {
                "year": "2003–05",
                "event": "Youngest American GM at 15 and won his first U.S. Championship"
            },
            {
                "year": "2009",
                "event": "Co-authored 'Bullet Chess: One Minute to Mate' and won Mainz Chess960"
            },
            {
                "year": "2018–22",
                "event": "Won five straight Speed Chess Championships and three Bullet titles"
            },
            {
                "year": "2023",
                "event": "Captured his fourth Bullet Chess Championship crown"
            }
        ]
    },
    "carlsen_fischer": {
        "name": "Magnus Carlsen",
        "country": "Norway",
        "years": "2026 (Weissenhaus)",
        "badge": "2026 FIDE Freestyle Chess World Champion",
        "bio": "Winner of the 2026 FIDE Freestyle Chess World Championship in Weissenhaus — adding Chess960 / Freestyle gold to his 20 prior world titles! Freed from opening memorization, Magnus Carlsen has long championed Fischer Random Chess as the purest test of chess understanding.\n\nAfter finishing runner-up in the inaugural 2019 FIDE World Fischer Random Championship and winning the 2025 Freestyle Chess Grand Slam Tour overall title, Carlsen defeated Fabiano Caruana 2½–1½ in the February 2026 Weissenhaus final — turning around a lost Game 3 to clinch the crown.",
        "facts": [
            "Defeated Fabiano Caruana 2½–1½ at Weissenhaus in February 2026 for his 21st career world championship title.",
            "Won the overall 2025 Freestyle Chess Grand Slam Tour standings.",
            "Holds world records across Classical (2882 Elo), Rapid (6 titles), Blitz (9 titles), and Freestyle Chess."
        ],
        "timeline": [
            {
                "year": "2019",
                "event": "Runner-up at the inaugural FIDE World Fischer Random Championship in Bærum"
            },
            {
                "year": "2025",
                "event": "Won the overall Freestyle Chess Grand Slam Tour"
            },
            {
                "year": "2026",
                "event": "Defeated Fabiano Caruana 2½–1½ in Weissenhaus to win the FIDE Freestyle Chess World Championship"
            }
        ]
    },
    "nakamura_fischer": {
        "name": "Hikaru Nakamura",
        "country": "USA",
        "years": "2009 (Mainz), 2022 (Reykjavík)",
        "badge": "2022 FIDE World Fischer Random Champion",
        "bio": "A world champion in both eras of Chess960! In 2009 at the famed Mainz Chess Classic, a young Hikaru Nakamura captured the FiNet Chess960 World Championship — and 13 years later triumphed under the official FIDE banner.\n\nAt the 2022 FIDE World Fischer Random Chess Championship in Reykjavík, Nakamura navigated an elite field and defeated Ian Nepomniachtchi in an Armageddon tiebreaker in the final to claim official FIDE World Champion gold.",
        "facts": [
            "Defeated Ian Nepomniachtchi in Armageddon to win the 2022 FIDE World Fischer Random Championship in Reykjavík.",
            "Won the 2009 FiNet Chess960 World Championship at the Mainz Chess Classic.",
            "Five-time U.S. Chess Champion and four-time Bullet Chess Championship winner.",
            "Co-author of 'Bullet Chess: One Minute to Mate'."
        ],
        "timeline": [
            {
                "year": "2009",
                "event": "Won the FiNet Chess960 World Championship in Mainz"
            },
            {
                "year": "2015",
                "event": "Reached peak FIDE classical rating of 2816"
            },
            {
                "year": "2022",
                "event": "Defeated Nepomniachtchi in Reykjavík to become FIDE World Fischer Random Champion"
            }
        ]
    },
    "so_fischer": {
        "name": "Wesley So",
        "country": "USA",
        "years": "2019 (Bærum)",
        "badge": "2019 Inaugural FIDE Fischer Random Champion",
        "bio": "Inaugural official FIDE World Fischer Random Chess Champion (2019), three-time U.S. Champion, and one of the most rock-solid super-grandmasters of the modern era. Born October 9, 1993, in Bacoor, Philippines, Wesley So became a GM at age 14 and has represented the United States since 2014.\n\nAt the 2019 FIDE World Fischer Random Championship in Bærum, Norway, So delivered one of the most stunning finals in world championship history, routing home favorite Magnus Carlsen 13½–2½ without losing a single game.",
        "facts": [
            "Routed Magnus Carlsen 13½–2½ undefeated in the final of the 2019 FIDE World Fischer Random Championship in Bærum.",
            "Reached a peak FIDE classical rating of 2822 (February 2017), ranking World No. 2.",
            "Three-time U.S. Chess Champion (2017, 2020, 2021) and winner of the Sinquefield Cup and Grand Chess Tour.",
            "Led Team USA to its first Chess Olympiad gold medal in 40 years at Baku 2016."
        ],
        "timeline": [
            {
                "year": "1993",
                "event": "Born October 9 in Bacoor, Philippines"
            },
            {
                "year": "2016–17",
                "event": "Won Baku Olympiad team gold, first U.S. Championship, and hit 2822 peak Elo"
            },
            {
                "year": "2019",
                "event": "Defeated Magnus Carlsen 13½–2½ in Bærum to become inaugural FIDE Fischer Random Champion"
            }
        ]
    },
    "aronian_fischer": {
        "name": "Levon Aronian",
        "country": "Armenia / USA",
        "years": "2006, 2007 (Mainz)",
        "badge": "2× Chess960 World Champion (Mainz)",
        "bio": "Two-time FiNet Chess960 World Champion (2006, 2007) — one of chess's greatest creative minds, whose pure board vision excelled when opening theory was removed on move one.\n\nIn Mainz 2006 Aronian ended Peter Svidler's three-year reign, then successfully defended the crown in 2007 against Viswanathan Anand. Nearly two decades later, he proved his enduring mastery by winning multiple legs of the 2025 Freestyle Chess Grand Slam Tour.",
        "facts": [
            "Won back-to-back FiNet Chess960 World Championships in Mainz (2006 vs. Svidler, 2007 vs. Anand).",
            "Also 2010 FIDE World Blitz Champion, three-time Olympic champion with Armenia, and two-time World Cup winner.",
            "Holds the fourth-highest classical rating in history (2830)."
        ],
        "timeline": [
            {
                "year": "2006",
                "event": "Dethroned three-time champion Peter Svidler at Mainz Chess960"
            },
            {
                "year": "2007",
                "event": "Defended the Mainz Chess960 crown against Viswanathan Anand"
            },
            {
                "year": "2010",
                "event": "Won the FIDE World Blitz Championship in Moscow"
            },
            {
                "year": "2025",
                "event": "Won multiple Freestyle Chess Grand Slam Tour legs"
            }
        ]
    },
    "svidler_fischer": {
        "name": "Peter Svidler",
        "country": "Russia",
        "years": "2003, 2004, 2005 (Mainz)",
        "badge": "3× Chess960 World Champion (Mainz)",
        "bio": "First three-time Chess960 World Champion (2003, 2004, 2005) and defining star of the legendary Mainz Chess Classic. Born June 17, 1976, in Leningrad, Svidler won a record eight Russian Chess Championships alongside the 2011 FIDE World Cup.\n\nIn Mainz 2003 he defeated inaugural champion Peter Leko 4½–3½, then defended his Chess960 crown twice more — edging Levon Aronian 4½–3½ in 2004 and defeating Zoltán Almási 5–3 in 2005.",
        "facts": [
            "Only player to hold the Mainz Chess960 World Championship three consecutive years (2003–2005), defeating Leko, Aronian, and Almási.",
            "Record eight-time Russian Chess Champion (1994–2017).",
            "Winner of the 2011 FIDE World Cup and five-time Chess Olympiad team gold medalist.",
            "Celebrated as one of the foremost Grünfeld Defense experts and chess commentators."
        ],
        "timeline": [
            {
                "year": "1976",
                "event": "Born June 17 in Leningrad"
            },
            {
                "year": "2003",
                "event": "Defeated Peter Leko 4½–3½ in Mainz to win the Chess960 World Championship"
            },
            {
                "year": "2004–05",
                "event": "Defended his Chess960 crown against Levon Aronian (4½–3½) and Zoltán Almási (5–3)"
            },
            {
                "year": "2011–13",
                "event": "Won the FIDE World Cup (2011) and reached peak rating 2769 (World No. 4)"
            }
        ]
    },
    "leko_fischer": {
        "name": "Peter Leko",
        "country": "Hungary",
        "years": "2001 (Mainz)",
        "badge": "2001 Inaugural Chess960 World Champion",
        "bio": "The very first Chess960 / Fischer Random World Champion in chess history! Born September 8, 1979, in Subotica and raised in Szeged, Hungary, Peter Leko earned his Grandmaster title in 1994 at age 14, becoming the youngest GM in the world at that time.\n\nIn the historic 2001 Mainz match, Leko defeated Michael Adams 4½–3½ to capture the inaugural Chess960 world crown. Three years later in Brissago 2004, he came within a single game of winning the Classical World Championship, drawing 7–7 against Vladimir Kramnik.",
        "facts": [
            "Crowned the inaugural Chess960 World Champion in Mainz 2001 by defeating Michael Adams 4½–3½.",
            "Became the world's youngest Grandmaster in 1994 at age 14.",
            "Led Vladimir Kramnik going into the final game of the 2004 Classical World Championship match in Brissago (ending 7–7).",
            "Reached a peak FIDE rating of 2763 (World No. 4) and won Dortmund three times plus Wijk aan Zee."
        ],
        "timeline": [
            {
                "year": "1979",
                "event": "Born September 8 in Subotica; grew up in Hungary"
            },
            {
                "year": "1994",
                "event": "Became the world's youngest Grandmaster at age 14"
            },
            {
                "year": "2001",
                "event": "Defeated Michael Adams 4½–3½ in Mainz to win the first Chess960 World Championship"
            },
            {
                "year": "2004–05",
                "event": "Drew the Classical World Championship match vs. Kramnik (7–7), won Wijk aan Zee, hit 2763 Elo"
            }
        ]
    }
};

function getChampData(champ, isEn) {
    if (isEn && typeof CHAMPIONS_I18N !== 'undefined' && CHAMPIONS_I18N[champ.id]) {
        const trans = CHAMPIONS_I18N[champ.id];
        return {
            name: trans.name || champ.name,
            country: trans.country || champ.country || '',
            years: trans.years || champ.years,
            badge: trans.badge || champ.badge || '',
            bio: trans.bio || champ.bio,
            facts: (trans.facts && trans.facts.length > 0) ? trans.facts : (champ.facts || []),
            timeline: (trans.timeline && trans.timeline.length > 0) ? trans.timeline : (champ.timeline || [])
        };
    }
    return {
        name: champ.name,
        country: champ.country || '',
        years: champ.years,
        badge: champ.badge || '',
        bio: champ.bio,
        facts: champ.facts || [],
        timeline: champ.timeline || []
    };
}

let activeChampCategory = 'classical';

function getActiveChampionsList() {
    if (activeChampCategory === 'rapid' && typeof WORLD_RAPID_CHAMPIONS_DATA !== 'undefined') {
        return WORLD_RAPID_CHAMPIONS_DATA;
    }
    if (activeChampCategory === 'blitz' && typeof WORLD_BLITZ_CHAMPIONS_DATA !== 'undefined') {
        return WORLD_BLITZ_CHAMPIONS_DATA;
    }
    if (activeChampCategory === 'bullet' && typeof WORLD_BULLET_CHAMPIONS_DATA !== 'undefined') {
        return WORLD_BULLET_CHAMPIONS_DATA;
    }
    if (activeChampCategory === 'fischer' && typeof WORLD_FISCHER_CHAMPIONS_DATA !== 'undefined') {
        return WORLD_FISCHER_CHAMPIONS_DATA;
    }
    return (typeof WORLD_CHAMPIONS_DATA !== 'undefined') ? WORLD_CHAMPIONS_DATA : [];
}

function getAllChampionsPools() {
    return [
        ...(typeof WORLD_CHAMPIONS_DATA !== 'undefined' ? WORLD_CHAMPIONS_DATA : []),
        ...(typeof WORLD_RAPID_CHAMPIONS_DATA !== 'undefined' ? WORLD_RAPID_CHAMPIONS_DATA : []),
        ...(typeof WORLD_BLITZ_CHAMPIONS_DATA !== 'undefined' ? WORLD_BLITZ_CHAMPIONS_DATA : []),
        ...(typeof WORLD_BULLET_CHAMPIONS_DATA !== 'undefined' ? WORLD_BULLET_CHAMPIONS_DATA : []),
        ...(typeof WORLD_FISCHER_CHAMPIONS_DATA !== 'undefined' ? WORLD_FISCHER_CHAMPIONS_DATA : [])
    ];
}

function switchChampionCategory(cat) {
    if (!['classical', 'rapid', 'blitz', 'bullet', 'fischer'].includes(cat)) return;
    activeChampCategory = cat;
    document.querySelectorAll('.champions-subtab-btn').forEach(btn => {
        const isAct = btn.getAttribute('data-champ-cat') === cat;
        btn.classList.toggle('active', isAct);
        btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    renderChampionsList();
}
window.switchChampionCategory = switchChampionCategory;

document.addEventListener('DOMContentLoaded', () => {
    initChampionsSection();
});

function initChampionsSection() {
    if (typeof WORLD_CHAMPIONS_DATA === 'undefined') {
        console.warn('WORLD_CHAMPIONS_DATA is not loaded');
        return;
    }

    const cEl = document.getElementById('champ-count-classical');
    const rEl = document.getElementById('champ-count-rapid');
    const bEl = document.getElementById('champ-count-blitz');
    const buEl = document.getElementById('champ-count-bullet');
    const fEl = document.getElementById('champ-count-fischer');
    if (cEl) cEl.textContent = String(WORLD_CHAMPIONS_DATA.length);
    if (rEl && typeof WORLD_RAPID_CHAMPIONS_DATA !== 'undefined') rEl.textContent = String(WORLD_RAPID_CHAMPIONS_DATA.length);
    if (bEl && typeof WORLD_BLITZ_CHAMPIONS_DATA !== 'undefined') bEl.textContent = String(WORLD_BLITZ_CHAMPIONS_DATA.length);
    if (buEl && typeof WORLD_BULLET_CHAMPIONS_DATA !== 'undefined') buEl.textContent = String(WORLD_BULLET_CHAMPIONS_DATA.length);
    if (fEl && typeof WORLD_FISCHER_CHAMPIONS_DATA !== 'undefined') fEl.textContent = String(WORLD_FISCHER_CHAMPIONS_DATA.length);

    renderChampionsList();
    setupChampionModal();
}

// Допоміжна функція для прапора
function getFlagHtml(champ) {
    if (!champ.flag) return '';
    if (champ.flag.endsWith('.svg') || champ.flag.includes('/')) {
        return `<img src="${champ.flag}" alt="${champ.country || ''}" class="champ-flag-img">`;
    }
    return `<span class="champ-flag-emoji">${champ.flag}</span>`;
}

function getResolvedChampBooks(bookList) {
    if (!Array.isArray(bookList) || bookList.length === 0) return [];
    if (typeof window.findCachedBook !== 'function' || !Array.isArray(window.CHESS_BOOKS_CACHE) || window.CHESS_BOOKS_CACHE.length === 0) {
        return bookList;
    }
    const seen = new Set();
    const out = [];
    for (const fn of bookList) {
        const found = window.findCachedBook(fn);
        if (found && found.id && found.inArchive !== false) {
            const key = found.id.normalize('NFC').toLowerCase();
            if (!seen.has(key)) {
                seen.add(key);
                out.push(found.id);
            }
        }
    }
    return out;
}

// 1. РЕНДЕР СПИСКУ ЧЕМПІОНІВ (1 рядок на 1 людину)
function renderChampionsList() {
    const listContainer = document.getElementById('champions-list');
    if (!listContainer) return;

    const isEn = window.i18n && window.i18n.currentLang === 'en';
    const authPillText = isEn ? 'auth.' : 'авт.';
    const aboutPillText = isEn ? 'about' : 'про нього';
    const authPillTitle = isEn ? 'Authored books' : 'Книг авторства';
    const aboutPillTitle = isEn ? 'Books about him or game collections' : 'Книг про нього або збірок партій';

    const activeList = getActiveChampionsList();
    const rowIcon = activeChampCategory === 'rapid' ? '⚡'
        : activeChampCategory === 'blitz' ? '🔥'
        : activeChampCategory === 'bullet' ? '🚀'
        : activeChampCategory === 'fischer' ? '🎲'
        : '👑';

    listContainer.innerHTML = activeList.map(champ => {
        const cd = getChampData(champ, isEn);
        const authList = getResolvedChampBooks(champ.authorBooks);
        const aboutList = getResolvedChampBooks(champ.aboutBooks);
        const authCount = authList.length;
        const aboutCount = aboutList.length;
        const authorPillClass = authCount > 0 ? 'has-books' : '';
        const aboutPillClass = aboutCount > 0 ? 'has-books' : '';
        const flagHtml = getFlagHtml(champ);
        const countryHtml = cd.country ? `<span class="champ-country">${flagHtml} <span>${cd.country}</span></span><span class="champ-dot">•</span>` : '';

        return `
            <div class="champion-row" data-champ-id="${champ.id}">
                <div class="champ-row-portrait-wrap">
                    <img src="${champ.portrait}" alt="${escapeHtml(cd.name)}" class="champ-row-portrait" loading="lazy" onerror="this.src='img/black_king.png'">
                </div>
                <div class="champ-row-main">
                    <h4 class="champ-row-name">${escapeHtml(cd.name)}</h4>
                    <div class="champ-row-reign">
                        ${countryHtml}
                        <span>${rowIcon} ${cd.years}</span>
                    </div>
                </div>
                <div class="champ-row-stats">
                    <span class="champ-pill ${authorPillClass}" title="${authPillTitle}">
                        ✍️ ${authCount} ${authPillText}
                    </span>
                    <span class="champ-pill ${aboutPillClass}" title="${aboutPillTitle}">
                        📖 ${aboutCount} ${aboutPillText}
                    </span>
                </div>
                <span class="champ-row-arrow">›</span>
            </div>
        `;
    }).join('');

    // Прив'язка кліку до рядків
    listContainer.querySelectorAll('.champion-row[data-champ-id]').forEach(row => {
        row.addEventListener('click', () => {
            const id = row.getAttribute('data-champ-id');
            const champ = activeList.find(c => c.id === id);
            if (champ) {
                openChampionModal(champ);
            }
        });
    });
}

// 2. МОДАЛЬНЕ ВІКНО ЧЕМПІОНА
let championModalOverlay = null;

function setupChampionModal() {
    championModalOverlay = document.getElementById('champion-modal-overlay');
    if (!championModalOverlay) {
        championModalOverlay = document.createElement('div');
        championModalOverlay.id = 'champion-modal-overlay';
        championModalOverlay.innerHTML = `
            <div id="champion-modal-card">
                <button type="button" id="champion-modal-close">✕</button>
                <div id="champion-modal-body"></div>
            </div>
        `;
        document.body.appendChild(championModalOverlay);
    }

    if (championModalOverlay.dataset.chmBound === '1') return;
    championModalOverlay.dataset.chmBound = '1';

    const closeBtn = document.getElementById('champion-modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeChampionModal);
    }

    championModalOverlay.addEventListener('click', (e) => {
        if (e.target === championModalOverlay) {
            closeChampionModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' || e.key === 'Esc') {
            // Якщо відкрита модалка книги, закриваємо спочатку її
            const bookOverlay = document.getElementById('book-detail-overlay');
            if (bookOverlay && bookOverlay.classList.contains('active')) {
                if (typeof closeBookModal === 'function') closeBookModal();
                e.stopImmediatePropagation();
                return;
            }
            if (championModalOverlay && championModalOverlay.classList.contains('active')) {
                closeChampionModal();
                e.stopImmediatePropagation();
                return;
            }
        }
    });
}

function findWorldChampionByAuthor(authorQuery) {
    if (!authorQuery || typeof WORLD_CHAMPIONS_DATA === 'undefined') return null;
    const raw = String(authorQuery).normalize('NFC').toLowerCase().replace(/ё/g, 'е').trim();
    if (!raw) return null;

    // Direct id match
    const byId = WORLD_CHAMPIONS_DATA.find(c => c.id === raw);
    if (byId) return byId;

    // Surname aliases covering Russian/Ukrainian/English spellings
    const surnameAliases = {
        steinitz: ['стейниц', 'стейніц', 'steinitz'],
        lasker: ['ласкер', 'lasker'],
        capablanca: ['капабланка', 'capablanca'],
        alekhine: ['алехин', 'альохін', 'алехін', 'alekhine'],
        euwe: ['эйве', 'ейве', 'euwe'],
        botvinnik: ['ботвинник', 'ботвиннік', 'botvinnik'],
        smyslov: ['смыслов', 'смислов', 'smyslov'],
        tal: ['таль', 'tal'],
        petrosian: ['петросян', 'petrosian'],
        spassky: ['спасский', 'спаський', 'spassky'],
        fischer: ['фишер', 'фішер', 'fischer'],
        karpov: ['карпов', 'karpov'],
        kasparov: ['каспаров', 'kasparov'],
        khalifman: ['халифман', 'халіфман', 'khalifman'],
        anand: ['ананд', 'anand'],
        ponomariov: ['пономарев', 'пономарьов', 'ponomariov'],
        kasimdzhanov: ['касымджанов', 'касимджанов', 'kasimdzhanov'],
        topalov: ['топалов', 'topalov'],
        kramnik: ['крамник', 'крамнік', 'kramnik'],
        carlsen: ['карлсен', 'carlsen'],
        ding: ['дин лижэнь', 'дін ліжень', 'ding liren'],
        gukesh: ['гукеш', 'gukesh'],
        sindarov: ['синдаров', 'сіндаров', 'sindarov'],
        ivanchuk_rapid: ['иванчук', 'іванчук', 'ivanchuk'],
        abdusattorov: ['абдусатторов', 'abdusattorov'],
        mamedyarov: ['мамедьяров', 'мамед\'яров', 'mamedyarov'],
        karjakin_rapid: ['карякин', 'карякін', 'karjakin'],
        dubov: ['дубов', 'dubov'],
        murzin: ['мурзин', 'мурзін', 'murzin'],
        grischuk: ['грищук', 'гріщук', 'grischuk'],
        aronian: ['аронян', 'aronian'],
        mvl: ['вашье-лаграв', 'vachier-lagrave'],
        nepomniachtchi: ['непомнящий', 'nepomniachtchi'],
        le_quang_liem: ['ле куанг льем', 'le quang liem'],
        dominguez: ['домингес', 'dominguez'],
        nakamura_fischer: ['накамура', 'nakamura'],
        firouzja_bullet: ['фируджа', 'фіруджа', 'firouzja'],
        nihal_bullet: ['нихал сарин', 'ніхал сарін', 'nihal sarin'],
        so_fischer: ['уэсли со', 'веслі со', 'wesley so'],
        svidler_fischer: ['свидлер', 'свідлер', 'svidler'],
        leko_fischer: ['леко', 'leko']
    };

    const parts = raw.split(',').map(p => p.trim()).filter(Boolean);
    const candidates = parts.length ? [parts[0], ...parts] : [raw];
    const allPools = getAllChampionsPools();

    for (const part of candidates) {
        const words = part.split(/[\s.()]+/).filter(Boolean);
        for (const [id, keys] of Object.entries(surnameAliases)) {
            if (keys.some(k => k.includes(' ') ? part.includes(k) : words.includes(k))) {
                const found = allPools.find(c => c.id === id);
                if (found) return found;
            }
        }
    }
    return null;
}

let currentlyOpenChamp = null;

function formatChampBookItem(filename, icon = '📄') {
    const cached = (typeof window.findCachedBook === 'function') ? window.findCachedBook(filename) : null;
    const clean = filename.replace(/\.[^/.]+$/, '');
    const ext = filename.split('.').pop() || 'PDF';
    const format = (cached && cached.format) ? cached.format.toUpperCase() : ext.toUpperCase();

    let year = (cached && cached.year && cached.year !== '---') ? cached.year : '';
    if (!year) {
        const yearMatch = clean.match(/\((\d{4})\)/);
        if (yearMatch) year = yearMatch[1];
    }

    let title = (cached && cached.title) ? cached.title : clean;
    let author = (cached && cached.author) ? cached.author : '';

    if (!cached) {
        const dashMatch = clean.match(/^(.*?)\s*[-—]\s*(.*)$/);
        if (dashMatch) {
            author = dashMatch[1].trim();
            title = dashMatch[2].replace(/\(\d{4}\)/, '').trim();
        } else {
            title = clean.replace(/\(\d{4}\)/, '').trim();
        }
    }

    return `
        <button type="button" class="chm-book-item" data-book-filename="${encodeURIComponent(filename)}">
            <span class="chm-book-icon">${icon}</span>
            <div class="chm-book-details">
                <span class="chm-book-title">${escapeHtml(title || clean)}</span>
                <div class="chm-book-meta">
                    ${author ? `<span class="chm-book-author">👤 ${escapeHtml(author)}</span>` : ''}
                    ${year ? `<span class="chm-book-year">📅 ${year}</span>` : ''}
                    <span class="chm-book-format">${escapeHtml(format)}</span>
                </div>
            </div>
            <span class="chm-book-arrow">›</span>
        </button>
    `;
}

function openChampionModal(champOrId) {
    if (!championModalOverlay) {
        setupChampionModal();
    }
    if (!championModalOverlay) return;

    let champ = champOrId;
    if (typeof champOrId === 'string') {
        const allPools = getAllChampionsPools();
        champ = allPools.find(c => c.id === champOrId) || findWorldChampionByAuthor(champOrId);
    }
    if (!champ || typeof champ !== 'object') return;

    const modalBody = document.getElementById('champion-modal-body');
    if (!modalBody) return;

    currentlyOpenChamp = champ;
    const isEn = window.i18n && window.i18n.currentLang === 'en';
    const cd = getChampData(champ, isEn);

    const isRapid = String(champ.number || '').includes('Рапід') || champ.id.includes('_rapid') || ['murzin', 'abdusattorov', 'dubov', 'mamedyarov'].includes(champ.id);
    const isBlitz = String(champ.number || '').includes('Бліц') || champ.id.includes('_blitz') || ['nepomniachtchi', 'mvl', 'grischuk', 'le_quang_liem', 'aronian', 'dominguez'].includes(champ.id);
    const isBullet = String(champ.number || '').includes('Куля') || champ.id.includes('_bullet');
    const isFischer = String(champ.number || '').includes('Фішер') || champ.id.includes('_fischer');
    const badgeIcon = isRapid ? '⚡' : (isBlitz ? '🔥' : (isBullet ? '🚀' : (isFischer ? '🎲' : '👑')));

    const numDisplay = cd.badge
        ? cd.badge
        : (typeof champ.number === 'number'
            ? (isEn ? `${champ.number}th World Champion` : `${champ.number}-й Чемпіон Світу`)
            : (isEn ? `World Champion (${champ.number})` : `Чемпіон Світу (${champ.number})`));

    const bioParagraphsHtml = String(cd.bio || '')
        .split(/\n{2,}/)
        .filter(Boolean)
        .map(p => `<p>${escapeHtml(p.trim())}</p>`)
        .join('');

    const timelineTitle = (window.i18n && window.i18n.t && window.i18n.t('champ_timeline_title') !== 'champ_timeline_title')
        ? window.i18n.t('champ_timeline_title')
        : (isEn ? 'Career Chronology' : 'Хронологія кар’єри');

    const timelineHtml = (Array.isArray(cd.timeline) && cd.timeline.length > 0)
        ? `
        <div class="chm-section">
            <h3 class="chm-section-title">⏳ ${escapeHtml(timelineTitle)}</h3>
            <div class="chm-timeline-table" role="table" aria-label="${escapeHtml(timelineTitle)}">
                ${cd.timeline.map(row => `
                    <div class="chm-timeline-row" role="row">
                        <span class="chm-timeline-year" role="cell">${escapeHtml(row.year)}</span>
                        <span class="chm-timeline-event" role="cell">${escapeHtml(row.event)}</span>
                    </div>
                `).join('')}
            </div>
        </div>`
        : '';

    const factsHtml = cd.facts.map(f => `<li>${escapeHtml(f)}</li>`).join('');

    const resolvedAuthorBooks = getResolvedChampBooks(champ.authorBooks);
    const resolvedAboutBooks = getResolvedChampBooks(champ.aboutBooks);
    const authBooksCount = resolvedAuthorBooks.length;
    const aboutBooksCount = resolvedAboutBooks.length;

    // Генерація списку авторських книг
    let authorBooksHtml = isEn 
        ? '<p class="chm-empty-books">No separate authored books in vault yet.</p>'
        : '<p class="chm-empty-books">У сховищі поки немає окремих видань авторства.</p>';
    if (resolvedAuthorBooks.length > 0) {
        authorBooksHtml = `
            <div class="chm-books-scroll-list">
                ${resolvedAuthorBooks.map(b => formatChampBookItem(b, '📄')).join('')}
            </div>
        `;
    }

    // Генерація списку книг про нього
    let aboutBooksHtml = isEn
        ? '<p class="chm-empty-books">No separate books about this player in vault yet.</p>'
        : '<p class="chm-empty-books">У сховищі поки немає окремих книг про цього шахіста.</p>';
    if (resolvedAboutBooks.length > 0) {
        aboutBooksHtml = `
            <div class="chm-books-scroll-list">
                ${resolvedAboutBooks.map(b => formatChampBookItem(b, '📖')).join('')}
            </div>
        `;
    }

    const reignLabel = (isRapid || isBlitz || isBullet || isFischer)
        ? (isEn ? 'Titles' : 'Титули')
        : (isEn ? 'Reign' : 'Час правління');
    const peakEloLabel = isEn ? 'Peak rating:' : 'Піковий рейтинг:';
    const authorBooksLabel = isEn ? 'Authored books:' : 'Авторських книг:';
    const aboutBooksLabel = isEn ? 'Books about him:' : 'Книг про нього:';
    const aboutChampTitle = isEn ? 'About Champion' : 'Про шахіста';
    const factsTitle = isEn ? 'Interesting Facts' : 'Цікаві факти';
    const authorColTitle = isEn ? `Authored Books (${authBooksCount})` : `Книги авторства (${authBooksCount})`;
    const aboutColTitle = isEn ? `Books About Him & Matches (${aboutBooksCount})` : `Книги про нього та матчі (${aboutBooksCount})`;
    const booksFrameTitle = isEn ? 'Champion Library' : 'Бібліотека книг';
    const authTabLabel = isEn ? 'Authored' : 'Авторські';
    const aboutTabLabel = isEn ? 'About Him' : 'Про нього';
    const allTabLabel = isEn ? 'All Books' : 'Всі книги';
    const totalBooksCount = authBooksCount + aboutBooksCount;
    const booksCountWord = isEn ? 'books' : 'книг';

    const defaultTab = (authBooksCount === 0 && aboutBooksCount > 0) ? 'about' : 'author';

    const eloDigits = champ.peakElo || (champ.peakEloDisplay ? String(champ.peakEloDisplay).replace(/\D+/g, '') : '');

    modalBody.innerHTML = `
        <!-- ВЕРХНЯ ЧАСТИНА: фото 200x280 (як обкладинка книги) + інформація -->
        <div class="chm-top">
            <div class="chm-photo-wrap">
                <img src="${champ.portrait}" alt="${escapeHtml(cd.name)}" class="chm-photo" onerror="this.src='img/black_king.png'">
            </div>
            <div class="chm-hero-info">
                <div class="chm-badge-row">
                    <span class="chm-number-badge">${badgeIcon} ${escapeHtml(numDisplay)}</span>
                    ${cd.country ? `<span class="chm-country-badge">${getFlagHtml(champ)} <span>${escapeHtml(cd.country)}</span></span>` : ''}
                </div>
                <h2 class="chm-name">${escapeHtml(cd.name)}</h2>
                <div class="chm-reign-badge">
                    <span>${reignLabel}: <strong>${escapeHtml(cd.years)}</strong></span>
                </div>
                <div class="chm-counts-summary">
                    ${eloDigits ? `
                    <div class="chm-count-pill" title="${peakEloLabel} ${eloDigits}">
                        <span>⚡ ${peakEloLabel}</span>
                        <strong class="chm-elo-val">${eloDigits}</strong>
                    </div>` : ''}
                    <div class="chm-count-pill">
                        <span>✍️ ${authorBooksLabel}</span>
                        <strong>${authBooksCount}</strong>
                    </div>
                    <div class="chm-count-pill">
                        <span>📖 ${aboutBooksLabel}</span>
                        <strong>${aboutBooksCount}</strong>
                    </div>
                </div>
            </div>
        </div>

        <!-- ОПИС, ХРОНОЛОГІЯ ТА ЦІКАВІ ФАКТИ -->
        <div class="chm-section">
            <h3 class="chm-section-title">📖 ${aboutChampTitle}</h3>
            <div class="chm-bio-text">${bioParagraphsHtml}</div>
        </div>

        ${timelineHtml}

        <div class="chm-section">
            <h3 class="chm-section-title">⚡ ${factsTitle}</h3>
            <ul class="chm-facts-list">
                ${factsHtml}
            </ul>
        </div>

        <!-- ВИДІЛЕНЕ ПРОСТІР / РАМКА ДЛЯ КНИГ ЧЕМПІОНА (ЯК У БІБЛІОТЕЦІ) -->
        <div class="chm-books-frame">
            <div class="chm-books-frame-header">
                <div class="chm-books-title-group">
                    <h3 class="chm-books-frame-title">📚 ${booksFrameTitle}</h3>
                    <span class="chm-books-total-pill">${totalBooksCount} ${booksCountWord}</span>
                </div>
                <div class="chm-books-tabs">
                    <button type="button" class="chm-tab-btn ${defaultTab === 'author' ? 'active' : ''}" data-chm-tab="author">
                        <span class="chm-tab-icon">✍️</span>
                        <span class="chm-tab-text">${authTabLabel}</span>
                        <span class="chm-tab-badge">${authBooksCount}</span>
                    </button>
                    <button type="button" class="chm-tab-btn ${defaultTab === 'about' ? 'active' : ''}" data-chm-tab="about">
                        <span class="chm-tab-icon">📖</span>
                        <span class="chm-tab-text">${aboutTabLabel}</span>
                        <span class="chm-tab-badge">${aboutBooksCount}</span>
                    </button>
                    <button type="button" class="chm-tab-btn ${defaultTab === 'all' ? 'active' : ''}" data-chm-tab="all">
                        <span class="chm-tab-icon">📚</span>
                        <span class="chm-tab-text">${allTabLabel}</span>
                        <span class="chm-tab-badge">${totalBooksCount}</span>
                    </button>
                </div>
            </div>

            <div class="chm-books-columns" data-active-tab="${defaultTab}">
                <div class="chm-books-block" data-chm-pane="author">
                    <h4 class="chm-block-subtitle">✍️ ${authorColTitle}</h4>
                    ${authorBooksHtml}
                </div>

                <div class="chm-books-block" data-chm-pane="about">
                    <h4 class="chm-block-subtitle">📖 ${aboutColTitle}</h4>
                    ${aboutBooksHtml}
                </div>
            </div>
        </div>
    `;

    // Прив'язка вкладок у рамці книг для мобільної версії
    const tabBtns = modalBody.querySelectorAll('.chm-tab-btn');
    const booksColumns = modalBody.querySelector('.chm-books-columns');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const targetTab = btn.getAttribute('data-chm-tab');
            tabBtns.forEach(b => b.classList.toggle('active', b === btn));
            if (booksColumns) {
                booksColumns.setAttribute('data-active-tab', targetTab);
            }
        });
    });

    // Прив'язуємо клік на книги → відкриваємо модалку книги (1 в 1 як у My Account / Бібліотеці)
    modalBody.querySelectorAll('.chm-book-item[data-book-filename]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const filename = decodeURIComponent(btn.getAttribute('data-book-filename'));
            openBookModalFromFilename(filename);
        });
    });

    if (championModalOverlay) {
        championModalOverlay.scrollTop = 0;
    }
    championModalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('champion-modal-open');
    document.documentElement.classList.add('champion-modal-open');
}

function closeChampionModal() {
    if (!championModalOverlay) return;
    window._championModalClosedAt = Date.now();
    championModalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    document.body.classList.remove('champion-modal-open');
    document.documentElement.classList.remove('champion-modal-open');
    currentlyOpenChamp = null;
}

// 3. ВІДКРИТТЯ МОДАЛКИ КНИГИ З ІМЕНІ ФАЙЛУ (як на сторінці Мій Аккаунт)
function openBookModalFromFilename(filename) {
    if (!filename) return;

    const normFilename = (typeof filename === 'string') ? filename.normalize('NFC') : filename;
    const cleanName = normFilename.replace(/\.[^/.]+$/, '');
    const match = cleanName.match(/(.*?)\s*-\s*(.*)\s*\((\d{4})\)/);
    let author = '—';
    let title = cleanName;
    let year = '---';

    if (match) {
        author = match[1].trim();
        title = match[2].trim();
        year = match[3];
    } else {
        const parts = cleanName.split(/\s*-\s*/);
        if (parts.length > 1) {
            author = parts[0].trim();
            title = parts.slice(1).join(' - ').trim();
        }
    }

    const format = normFilename.split('.').pop().toLowerCase() || 'pdf';

    const cachedBook = (typeof window.findCachedBook === 'function')
        ? window.findCachedBook(normFilename)
        : (window.CHESS_BOOKS_CACHE && window.CHESS_BOOKS_CACHE.find(b =>
            b && b.id && (
                b.id === normFilename ||
                b.id.toLowerCase() === normFilename.toLowerCase() ||
                (b.id.normalize && b.id.normalize('NFC').toLowerCase() === normFilename.toLowerCase())
            )
        ));

    const canonicalId = cachedBook ? (cachedBook.id.normalize ? cachedBook.id.normalize('NFC') : cachedBook.id) : normFilename;

    const pages = (cachedBook && cachedBook.pages)
        || (window.CHESS_PAGE_COUNTS && (window.CHESS_PAGE_COUNTS[canonicalId] || window.CHESS_PAGE_COUNTS[canonicalId.toLowerCase()]))
        || (window.CHESS_DESCRIPTIONS && (window.CHESS_DESCRIPTIONS[canonicalId]?.pages || window.CHESS_DESCRIPTIONS[canonicalId.toLowerCase()]?.pages))
        || null;

    const sizeDisplay = cachedBook ? cachedBook.sizeDisplay : '—';
    const sizeRaw = cachedBook ? cachedBook.sizeRaw : 0;

    const hasCacheLoaded = Array.isArray(window.CHESS_BOOKS_CACHE) && window.CHESS_BOOKS_CACHE.length > 0;
    const inArchive = cachedBook ? cachedBook.inArchive !== false : !hasCacheLoaded;
    const bookObj = {
        id: canonicalId,
        title: (cachedBook && cachedBook.title) ? cachedBook.title : (title || cleanName),
        author: (cachedBook && cachedBook.author) ? cachedBook.author : (author || '—'),
        year: (cachedBook && cachedBook.year && cachedBook.year !== '---') ? cachedBook.year : (year !== '---' ? year : '---'),
        pages: pages ? parseInt(pages, 10) : (cachedBook ? cachedBook.pages : null),
        format: (cachedBook && cachedBook.format) ? cachedBook.format : format,
        sizeDisplay: sizeDisplay,
        sizeRaw: sizeRaw,
        inArchive: inArchive,
        url: cachedBook ? (cachedBook.url || '') : (inArchive ? `https://archive.org/download/1971_20260223/${encodeURIComponent(canonicalId)}` : '')
    };

    if (typeof openBookModal === 'function') {
        openBookModal(bookObj);
    } else {
        console.error('openBookModal is not defined. Make sure book-modal.js is loaded.');
    }
}

function escapeHtml(str) {
    if (!str) return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

window.openChampionModal = openChampionModal;
window.closeChampionModal = closeChampionModal;
window.findWorldChampionByAuthor = findWorldChampionByAuthor;
window.openBookModalFromFilename = openBookModalFromFilename;

window.addEventListener('chessVaultLanguageChanged', () => {
    if (typeof renderChampionsList === 'function') {
        renderChampionsList();
    }
    if (currentlyOpenChamp && championModalOverlay && championModalOverlay.classList.contains('active')) {
        openChampionModal(currentlyOpenChamp);
    }
});

