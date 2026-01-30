import { Phone, CheckCircle, Target, BookOpen, Mail, Video, Calendar, Sparkles, Brain, MapPin, ArrowRight, Clock, MessageCircle, Smile, Award, Zap, TrendingUp, GraduationCap, Database, FolderOpen, Lightbulb, Users, Languages, FileText, Globe, Star } from 'lucide-react';

interface HeroProps {
  language: 'pl' | 'en';
}

export default function Hero({ language }: HeroProps) {
  const content = {
    pl: {
      badge: 'Filologia Angielska (UŚ) | 11+ lat doświadczenia',
      mainHeadline: 'TWÓJ spersonalizowany, szybki PROGRES językowy!',
      subHeadline: 'Język angielski ogólny oraz specjalistyczny, branżowy',
      speaking: 'Poziomy A0-C2',
      speakingDesc: 'Płynne i poprawne MÓWIENIE, swobodna komunikacja, egzaminy, bieżąca nauka i inne',
      learnEffectively: 'Ucz się skutecznie najlepszymi metodami',
      aboutMe: 'Jestem absolwentem filologii angielskiej na Uniwersytecie Śląskim z ponad 11-letnim doświadczeniem w nauczaniu języka angielskiego. Pracuję z osobami na każdym poziomie (A0-C2), w różnym wieku (9-63 lata) - zarówno prywatnie jak i stale współpracuję ze szkołami językowymi, przygotowuję do egzaminów i pomagam osiągać cele językowe.',
      studentsInfo: 'Lekcje są dla dorosłych i osób w wieku szkolnym (10+).',
      travelInfo: 'Dojeżdżam głównie w Katowicach i pobliskich miastach oraz do odległych miast w Polsce na życzenie. Do stawki za zajęcia doliczona zostanie opłata za dojazd.',
      topPromise: 'W każdym potrafię dostrzec to co najlepsze, cenne zasoby i potencjał, które zawsze staram się rozwijać i pomnażać.',
      transformation: 'Twój angielski, zakres umiejętności i arsenał metod przejdzie istną transformację nawet w kilka miesięcy. To możliwe. Intensywność pracy na lekcji i między nimi zależy od Ciebie.',
      nlpQuestions: [
        'Uczysz się latami, ale wciąż nie mówisz swobodnie?',
        'Zaczynasz od nowa i znów tracisz motywację?',
        'Metody, które stosujesz, nie dają efektów?',
        'Trudny egzamin, rozmowa o pracę?',
        'Chcesz dogadać się w podróży lub po prostu nauczyć się angielskiego dla siebie?',
        'Czy wiesz, że możesz zacząć się dogadywać i znacznie podnieść płynność mówienia nawet w pół roku?'
      ],
      mainPromise: 'Ze mną w końcu się nauczysz - i to szybciej i skuteczniej niż na standardowych lekcjach.',
      timePassage: 'Czas i tak minie. W pół roku zyskasz cenne umiejętności które możesz z powodzeniem wykorzystywać w życiu zawodowym, prywatnym jak i nauce innych języków :)',
      betterThanStandard: 'Rozwiniesz się bardziej niż na standardowych lekcjach, czy w szkołach językowych.',
      conversationsNote: 'Standardowe konwersacje nie dają satysfakcjonujących efektów i z reguły jest to za mało i czysty marketing.',
      nativeNote: 'Native speaker lub Sztuczna Inteligencja nie nawiąże relacji ani nie wyłapie, nie poprawi i nie wyjaśni zagadnień i ewentualnych błędów tak skutecznie i w sposób dopasowany do ucznia jak prywatny nauczyciel z krwi i kości z unikalnymi promptami do powtórek.',
      intro: 'Skuteczne i profesjonalne lekcje angielskiego z doświadczonym lektorem prowadzone skutecznymi metodami i technikami nauczania języków obcych oraz moją autorską metodyką z jakościowymi materiałami audiowizualnymi, edukacyjnymi, napisanymi od podstaw przeze mnie działami tematycznymi i opracowaniami w trakcie lekcji.',
      notStandard: 'To nie są standardowe lekcje szkolne.',
      methodsApproach: 'Przekazuję wiedzę w sposób skuteczny, nowoczesny i kompleksowy, nie-szkolny, zawsze dostosowany do ucznia i jego/jej celu językowego.\n\nBez powielania nieskutecznych metod, obietnic i zabiegów marketingowych bez pokrycia ;)',
      methodsNote: 'Metody i materiały oraz moje podejście są wynikiem przeszło 11+ lat doświadczenia w nauczaniu osób na każdym poziomie zaawansowania, w różnym wieku (9-63) i bogatej wiedzy językowej, metodycznej i interdyscyplinarnej (m.in. językowej, psychologicznej).',
      onlyWhatWorks: 'Czyli tylko To, co działa i daje Tobie jako uczniowi/kursantowi widoczne, trwałe i realne efekty już od pierwszych zajęć, a nie jest stratą czasu i pieniędzy.\n\nMotywacja, wsparcie, a nie frustracja.\nZnaczne przyspieszenie procesu nauki języka od 1 lekcji!',
      forWhoTitle: 'Dla kogo?',
      forWho: [
        'Dla każdego, niezależnie od poziomu',
        'Dla ambitnych i wymagających',
        'Dla osób z blokadą językową lub brakiem motywacji',
        'Dla osób, które chcą jeszcze raz spróbować',
        'Dla osób 50+',
        'Dla osób pracujących w biznesie i na wysokich stanowiskach',
        'Dla osób z problemami w nauce lub złymi doświadczeniami',
        'Na życzenie zajęcia PREMIUM (do uzgodnienia)'
      ],
      methodsIntro: 'Autorska metodyka - to nie są wszystkie metody, ale jedne z tych, które wdrażam i są bardzo skuteczne oraz pozwolą Ci nabrać samodzielności w nauce:',
      selectedMethods: 'Wybrane metody, które stosuję:',
      methods: [
        {
          title: 'Pałac Pamięci (metoda loci)',
          desc: 'Starożytna technika mnemoniczna. Jedna z najbardziej skutecznych metod zapamiętywania.'
        },
        {
          title: 'Shadowing - Technika zawodowych tłumaczy',
          desc: 'Bardzo skuteczna metoda stosowana przez profesjonalnych tłumaczy do nauki języka.'
        },
        {
          title: 'Back-translation',
          desc: 'Metoda polegająca na tłumaczeniu zwrotnym w obie strony i nadpisywania schematów błędów i złych nawyków.'
        },
        {
          title: 'Zdania programujące',
          desc: 'Technika wykorzystująca specjalnie skonstruowane zdania do odruchowego i intuicyjnego budowania struktur zdaniowych.'
        },
        {
          title: 'Nauka przestrzenna czasów',
          desc: 'Innowacyjne podejście do nauki czasów gramatycznych z wizualizacją i kontekstem przestrzennym.'
        },
        {
          title: 'Skuteczna nauka z filmów i seriali',
          desc: 'Wykorzystanie autentycznych materiałów audiowizualnych do nauki w kontekście.'
        },
        {
          title: 'Diagnostyka językowa',
          desc: 'Szczegółowa analiza poziomu i potrzeb na start, aby dobrać optymalne metody.'
        },
        {
          title: 'Tutor AI i narzędzia technologiczne',
          desc: 'Wykorzystanie najnowszych narzędzi AI wspierających proces nauki i powtórek. Każdy kursant dostaje unikalne prompty AI.'
        }
      ],
      supportSection: {
        title: 'Co otrzymujesz:',
        items: [
          'Lekcje przez Teams lub Google Meet lub inny wybrany komunikator',
          'Nauka bieżąca i wsparcie między zajęciami',
          'Stały dostęp do potężnej bazy materiałów w Google Drive',
          'Materiały online wliczone w cenę - niezależnie czy zajęcia online czy stacjonarnie!',
          'Sposoby na prokrastynację i odkładanie nauki',
          'Transkrypty materiałów audio i wideo',
          'Spersonalizowane materiały do powtórek oparte o Twoje potrzeby',
          'Opracowania wypowiedzi kursanta w czasie rzeczywistym - staram się zapisać każde zdanie i słowo kursanta (ogromny atut doceniany przez kursantów i przewaga na rynku)',
          'Unikalne prompty AI dla każdego kursanta',
          'Indywidualny folder w Google Drive dla każdego kursanta',
          'Na życzenie tygodniowy newsletter z materiałami',
          'Duże zniżki na płatne jakościowe materiały, PDF-y, pliki audio i kursy online w moim sklepie online'
        ]
      },
      flexibilitySection: {
        title: 'Elastyczność i możliwości',
        items: [
          'Możliwość płatności za kilka lekcji z góry',
          'Możliwość przenoszenia zajęć',
          'Bez zobowiązań - można zrezygnować w każdej chwili',
          'Mówienie od pierwszych zajęć (w zależności od celu kursanta)'
        ]
      },
      additionalServices: {
        title: 'Dodatkowa oferta',
        items: [
          'Kurs wymowy brytyjskiej',
          'Korekty tekstów i stron internetowych',
          'Sklep online z płatnymi materiałami (PDF-y, pliki audio, kursy) - duże zniżki dla moich kursantów!'
        ]
      },
      studentsValue: 'Kursanci doceniają:',
      appreciation: [
        'Empatia i cierpliwość',
        'Dostrojenie do kursanta',
        'Nieszablonowe lekcje',
        'Fachowość',
        'Poczucie humoru',
        'Sumienność',
        'Wysokie wyniki',
        'Autorskie materiały'
      ],
      examsNote: 'Wszyscy moi kursanci przygotowujący się do egzaminów zdają pomyślnie.',
      testimonialsStats: 'Przeszło kilkuset zadowolonych kursantów | 50+ pozytywnych opinii i poleceń',
      whyJoin: {
        title: 'Dlaczego Warto zapisać się właśnie na te zajęcia?',
        intro: 'Bo to, za co płacisz, to wszystko co potrzebne:',
        subtitle: 'Cały EKOSYSTEM NAUKI języka na najwyższym poziomie, dużo WSPARCIA i SKUTECZNOŚĆ poparta doświadczeniem - a nie tylko godzina lekcji',
        content: [
          {
            title: 'BOGATA BAZA MATERIAŁÓW',
            text: 'Unikalna, niezwykle skuteczna Metodyka dostępna tylko na tych zajęciach zgodna z najlepszymi standardami i metodami nauki języków na świecie, bez szkolnej sztampy (która kładzie na głowę standardowe lekcje czy konwersacje etc.) i jakościowe działy tematyczne i materiały napisane przez lektora.'
          },
          {
            title: 'PRZEMYŚLANY KURS',
            text: 'Wszystko w formie przemyślanego i konkretnego kursu dostosowanego do celu językowego kursanta (niezależnie czy jest to nauka bieżąca, na studiach, egzamin czy język ogólny/specjalistyczny) oraz jego zainteresowań, wyzwań, historii nauki języka.'
          },
          {
            title: 'WSZYSTKO CO POTRZEBNE',
            text: 'Tu otrzymujesz wszystko co potrzebne, żeby nauczyć się języka angielskiego od podstaw na wysokim poziomie i zrealizować dowolny cel językowy, i znacznie więcej niż na standardowych zajęciach!'
          },
          {
            title: 'REALNY PROGRES',
            text: 'Tu jako kursant otrzymujesz doświadczenie, Realny Progres, solidne przygotowanie i duże zaangażowanie ze strony lektora, wsparcie, motywację, wyrozumiałość, cierpliwość i poczucie humoru, a przede wszystkim skuteczność popartą doświadczeniem a nie tylko godzinę lekcji.'
          },
          {
            title: 'WIODĄCA METODOLOGIA',
            text: 'Poznasz wiodącą na świecie i autorską metodologię, unikalne narzędzia edukacyjne, i powtórki do nauki we własnym zakresie, dużo regularnego wsparcia oraz porad i wskazówek w ramach treningu językowego.'
          },
          {
            title: 'INDYWIDUALNE PODEJŚCIE',
            text: 'Zawsze otrzymujesz Lekcję indywidualną 1/1 ze mną Doświadczonym Lektorem + PLUS Diagnostykę językową, test poziomujący (w razie potrzeby) i dostęp do potężnej bazy materiałów (+11 lat doświadczenia) i bonusów na start.'
          }
        ]
      },
      firstLesson: {
        title: 'Pierwsza lekcja organizacyjno-zapoznawcza',
        desc: 'Szczegółowa analiza Twoich umiejętności i wyzwań językowych, obszarów do poprawy. Metodyka i coaching językowy dostosowane do Ciebie. Określamy poziom, cele i dobieramy metody. Bez zobowiązań - możesz w każdej chwili sprawdzić i zrezygnować.',
        benefits: ['Test poziomujący dla kontynuujących', 'Dostęp do bazy materiałów', 'Opracowania i notatki z lekcji']
      },
      pricing: {
        lessons: {
          title: 'Lekcje 60 min',
          price: '140 zł',
          sub: 'Online, stacjonarnie lub hybrydowo',
          benefits: ['Wszystkie materiały w cenie', 'Opracowania i notatki na bieżąco', 'Mówienie od 1 zajęć', 'Stały dostęp do bazy w Google Drive']
        },
        short: {
          title: '45 min',
          price: '110 zł',
          sub: 'Krótsze sesje',
          benefits: ['Wszystkie materiały w cenie', 'Notatki z korektami', 'Wsparcie między zajęciami']
        }
      },
      customization: 'Zakres tematyczny, metody, plan i podejście są dostosowane do ucznia, jego celów językowych, aktualnego poziomu, np. wytycznych danego egzaminu, programu w szkole i na studiach, jak również indywidualnych predyspozycji w przemyślany i elegancki sposób.',
      cooperation: 'Nawiązując współpracę ze mną, otrzymują Państwo profesjonalne, wszechstronne lekcje. Prowadzę skuteczne zajęcia z przeszło 11 letnim doświadczeniem dopasowane do potrzeb i celów językowych ucznia na każdym poziomie zaawansowania (A0-C2).',
      ctaMain: 'Zadzwoń lub napisz dziś',
      ctaSubtext: 'Odpowiem tego samego dnia. Rozmowa do niczego nie zobowiązuje.',
      ctaSecondary: 'Zobacz dostępne terminy',
      phone: '530 324 882',
      resultsIntro: 'Będziesz',
      results: 'mówić od pierwszych lekcji. Nauczysz się języka i zbudujesz cenne umiejętności - nie tylko samą teorię i wiedzę. Zrealizujesz dowolny cel niezależnie od poziomu.',
      youWillLearnIntro: 'Ze mną',
      youWillLearn: 'poznasz język na poziomie praktyki i wiedzy. Niezależnie ile razy zaczynałeś - w końcu się nauczysz.',
      locations: {
        online: 'Zajęcia online',
        onlineDesc: 'Teams lub Google Meet',
        stationary: 'Stacjonarnie / Hybrydowo',
        stationaryDesc: 'Centrum Katowic z dojazdem'
      }
    },
    en: {
      badge: 'English Philology (University of Silesia) | 11+ years experience',
      mainHeadline: 'YOUR personalized, fast language PROGRESS!',
      subHeadline: 'General and specialized, industry-specific English',
      speaking: 'Levels A0-C2',
      speakingDesc: 'Fluent and correct SPEAKING, free communication, exams, ongoing learning',
      learnEffectively: 'Learn effectively with the best methods',
      aboutMe: 'I am a graduate of English Philology at the University of Silesia with over 11 years of experience in teaching English. I work with people at all levels (A0-C2), of different ages (9-63 years) - both privately and in regular cooperation with language schools, prepare for exams and help achieve language goals.',
      studentsInfo: 'Lessons are for adults and school-age students (10+).',
      travelInfo: 'I travel mainly in Katowice and nearby cities, and to distant cities in Poland upon request. A travel fee will be added to the lesson rate.',
      topPromise: 'In everyone I can see the best, valuable resources and potential that I try to develop and multiply.',
      transformation: 'Your English, skill range and method arsenal will undergo a real transformation even in a few months. This is possible. Work intensity depends on you.',
      nlpQuestions: [
        'Learning for years but still not speaking fluently?',
        'Starting over and losing motivation again?',
        'Methods you use are not giving results?',
        'Difficult exam, job interview?',
        'Want to communicate while traveling or simply learn English for yourself?',
        'Did you know you can start communicating and significantly improve speaking fluency in just six months?'
      ],
      mainPromise: 'With me, you will finally learn - faster and more effectively than in standard lessons.',
      timePassage: 'Time will pass anyway. In six months you will gain valuable skills that you can successfully use in professional, private life and learning other languages :)',
      betterThanStandard: 'You will develop more than in standard lessons or language schools.',
      conversationsNote: 'Standard conversations do not give satisfactory results and usually it is not enough and pure marketing.',
      nativeNote: 'A native speaker or Artificial Intelligence will not build relationships or catch, correct and explain issues and possible errors as effectively and tailored to the student as a private teacher in person with unique review prompts.',
      intro: 'Effective and professional English lessons with an experienced instructor using effective methods and foreign language teaching techniques, along with my proprietary methodology and quality audiovisual, educational materials written from scratch and lesson elaborations.',
      notStandard: 'These are not standard school lessons.',
      methodsApproach: 'I convey knowledge in an effective, modern and comprehensive, non-school way, always adapted to the student and their language goal.\n\nNo repetition of ineffective methods, promises and marketing tricks without coverage ;)',
      methodsNote: 'Methods, materials and my approach are the result of over 11+ years of experience teaching people at all levels, of different ages (9-63) and rich linguistic, methodological and interdisciplinary knowledge.',
      onlyWhatWorks: 'Only what works and gives you as a student visible, lasting and real results from the first lessons, not a waste of time and money.\n\nMotivation, support, not frustration.\nSignificant acceleration of the language learning process from lesson 1!',
      forWhoTitle: 'Who is this for?',
      forWho: [
        'For everyone, regardless of level',
        'For ambitious and demanding students',
        'For those with language blocks or lack of motivation',
        'For those who want to try again',
        'For people 50+',
        'For people working in business and senior positions',
        'For those with learning problems or bad experiences',
        'PREMIUM lessons available on request'
      ],
      methodsIntro: 'Proprietary methodology - these are not all methods, but some of those I implement and are very effective and allow you to gain independence in learning:',
      selectedMethods: 'Selected methods I use:',
      methods: [
        {
          title: 'Memory Palace (method of loci)',
          desc: 'Ancient mnemonic technique. One of the most effective memorization methods.'
        },
        {
          title: 'Shadowing - Professional translators technique',
          desc: 'Highly effective method used by professional translators for language learning.'
        },
        {
          title: 'Back-translation',
          desc: 'Method of reverse translation in both directions and overwriting error patterns and bad habits.'
        },
        {
          title: 'Programming sentences',
          desc: 'Technique using specially constructed sentences for reflexive and intuitive building of sentence structures.'
        },
        {
          title: 'Spatial tense learning',
          desc: 'Innovative approach to learning grammar tenses with visualization and spatial context.'
        },
        {
          title: 'Effective learning from movies and series',
          desc: 'Using authentic audiovisual materials for learning in context.'
        },
        {
          title: 'Language diagnostics',
          desc: 'Detailed analysis of your level and needs at the start to select optimal methods.'
        },
        {
          title: 'AI Tutor and technological tools',
          desc: 'Using the latest AI tools supporting the learning process and reviews. Each student receives unique AI prompts.'
        }
      ],
      supportSection: {
        title: 'What you receive:',
        items: [
          'Lessons via Teams or Google Meet or other chosen communicator',
          'Ongoing learning and support between lessons',
          'Constant access to powerful materials database in Google Drive',
          'Online materials included in price - whether lessons are online or in-person!',
          'Ways to overcome procrastination',
          'Transcripts of audio and video materials',
          'Personalized review materials based on your needs',
          'Real-time transcription of student speech - I try to write down every sentence and word (huge advantage appreciated by students and market edge)',
          'Unique AI prompts for each student',
          'Individual Google Drive folder for each student',
          'Weekly newsletter with materials on request',
          'Big discounts on paid quality materials, PDFs, audio files and online courses in my online shop'
        ]
      },
      flexibilitySection: {
        title: 'Flexibility and options',
        items: [
          'Payment for several lessons in advance possible',
          'Possibility to reschedule lessons',
          'No commitment - you can resign at any time',
          'Speaking from first lessons (depending on student\'s goal)'
        ]
      },
      additionalServices: {
        title: 'Additional services',
        items: [
          'British pronunciation course',
          'Text and website corrections',
          'Online shop with paid materials (PDFs, audio files, courses) - big discounts for my students!'
        ]
      },
      studentsValue: 'Students appreciate:',
      appreciation: [
        'Empathy and patience',
        'Attunement to student',
        'Non-standard lessons',
        'Expertise',
        'Sense of humor',
        'Diligence',
        'High results',
        'Proprietary materials'
      ],
      examsNote: 'All my students preparing for exams pass successfully.',
      testimonialsStats: 'Over several hundred satisfied students | 50+ positive opinions and recommendations',
      whyJoin: {
        title: 'Why Join These Classes?',
        intro: 'Because what you pay for is everything you need:',
        subtitle: 'Complete LANGUAGE LEARNING ECOSYSTEM at the highest level, lots of SUPPORT and EFFECTIVENESS backed by experience - not just an hour of class',
        content: [
          {
            title: 'RICH MATERIALS BASE',
            text: 'Unique, highly effective Methodology available only in these classes, aligned with the best standards and language learning methods in the world, without school template (which turns standard lessons or conversations upside down) and quality thematic sections and materials written by the instructor.'
          },
          {
            title: 'THOUGHTFUL COURSE',
            text: 'Everything in the form of a thoughtful and concrete course tailored to the student\'s language goal (whether it\'s ongoing learning, university, exam or general/specialized language) and their interests, challenges, language learning history.'
          },
          {
            title: 'EVERYTHING YOU NEED',
            text: 'Here you get everything you need to learn English from scratch at a high level and achieve any language goal, and much more than in standard classes!'
          },
          {
            title: 'REAL PROGRESS',
            text: 'Here as a student you receive experience, Real Progress, solid preparation and great commitment from the instructor, support, motivation, understanding, patience and sense of humor, and above all effectiveness backed by experience and not just an hour of class.'
          },
          {
            title: 'LEADING METHODOLOGY',
            text: 'You will learn leading world and proprietary methodology, unique educational tools, and reviews for self-study, lots of regular support and advice and guidance as part of language training.'
          },
          {
            title: 'INDIVIDUAL APPROACH',
            text: 'You always get a 1/1 individual Lesson with me as an Experienced Instructor + PLUS Language diagnostics, level test (if needed) and access to a powerful materials base (+11 years of experience) and bonuses at the start.'
          }
        ]
      },
      firstLesson: {
        title: 'First introductory lesson',
        desc: 'Detailed analysis of your language skills and challenges, areas for improvement. Methodology and language coaching tailored to you. We determine level, goals and choose methods. No commitment - you can check and resign at any time.',
        benefits: ['Level test for continuing students', 'Access to materials database', 'Study materials and lesson notes']
      },
      pricing: {
        lessons: {
          title: '60 min lessons',
          price: '140 PLN',
          sub: 'Online, in-person or hybrid',
          benefits: ['All materials included', 'Real-time study materials', 'Speaking from lesson 1', 'Constant Google Drive access']
        },
        short: {
          title: '45 min',
          price: '110 PLN',
          sub: 'Shorter sessions',
          benefits: ['All materials included', 'Notes with corrections', 'Support between lessons']
        }
      },
      customization: 'Scope, methods, plan and approach are tailored to the student, their language goals, current level, exam guidelines, school program, as well as individual predispositions in a thoughtful and elegant way.',
      cooperation: 'By starting cooperation with me, you receive professional, comprehensive lessons. I conduct effective classes with over 11 years of experience tailored to the student\'s needs and language goals at any proficiency level (A0-C2).',
      ctaMain: 'Call or write today',
      ctaSubtext: 'I will respond the same day. The conversation is not binding.',
      ctaSecondary: 'See available times',
      phone: '530 324 882',
      resultsIntro: "You'll",
      results: 'speak from the first lessons. Learn the language and build valuable skills - not just theory and knowledge. Achieve any goal regardless of level.',
      youWillLearnIntro: 'With me',
      youWillLearn: 'you will master the language at practice and knowledge level. No matter how many times you started - you will finally learn.',
      locations: {
        online: 'Online classes',
        onlineDesc: 'Teams or Google Meet',
        stationary: 'In-person / Hybrid',
        stationaryDesc: 'Katowice center + travel'
      }
    }
  };

  const t = content[language];

  return (
    <section className="relative min-h-screen overflow-hidden bg-white pt-4 pb-16">
      <div className="absolute inset-0 opacity-[0.16]" style={{ maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 40%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0) 100%)', WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 40%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0) 100%)' }}>
        <img
          src="/2dead9d81d3d2ed7855efa8cd99f1ed7.jpg"
          alt="UK Flag"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 lg:hidden opacity-[0.22]" style={{ maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.8) 30%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0) 100%)', WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.8) 30%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0) 100%)' }}>
        <img
          src="/bez_tytulu.jpg"
          alt="Wojciech Ignatowski"
          className="w-full h-full object-cover object-top scale-110"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-white/95 lg:from-white/80 lg:via-white/55 lg:to-white/90"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-[1.4fr,0.6fr] gap-10 items-start">
          <div className="space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 text-slate-600 text-sm">
                <Award className="w-4 h-4 text-sky-500" />
                <span className="font-medium">{t.badge}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-sky-100 text-sky-700 px-3 py-1.5 rounded-full text-sm font-semibold flex items-center gap-2">
                  <span className="flex items-center gap-1">
                    <svg className="w-5 h-3.5 rounded-sm shadow-sm" viewBox="0 0 60 30">
                      <clipPath id="ukClip"><rect width="60" height="30"/></clipPath>
                      <g clipPath="url(#ukClip)">
                        <rect width="60" height="30" fill="#012169"/>
                        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6"/>
                        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4" clipPath="url(#ukClip)"/>
                        <path d="M30,0 V30 M0,15 H60" stroke="#fff" strokeWidth="10"/>
                        <path d="M30,0 V30 M0,15 H60" stroke="#C8102E" strokeWidth="6"/>
                      </g>
                    </svg>
                    <svg className="w-5 h-3.5 rounded-sm shadow-sm" viewBox="0 0 190 100">
                      <rect width="190" height="100" fill="#B22234"/>
                      <g fill="#fff">
                        <rect y="7.69" width="190" height="7.69"/>
                        <rect y="23.08" width="190" height="7.69"/>
                        <rect y="38.46" width="190" height="7.69"/>
                        <rect y="53.85" width="190" height="7.69"/>
                        <rect y="69.23" width="190" height="7.69"/>
                        <rect y="84.62" width="190" height="7.69"/>
                      </g>
                      <rect width="76" height="53.85" fill="#3C3B6E"/>
                    </svg>
                  </span>
                  {t.speaking}
                </span>
                <span className="text-slate-600 text-sm">{t.subHeadline}</span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                {t.mainHeadline}
              </h1>

              <p className="text-base text-slate-600">{t.speakingDesc}</p>

              <p className="text-base font-semibold text-sky-700 flex items-center space-x-2">
                <Lightbulb className="w-5 h-5" />
                <span>{t.learnEffectively}</span>
              </p>

              <p className="text-sm text-sky-700 font-medium bg-sky-50/70 px-4 py-3 rounded-lg flex items-start space-x-2">
                <TrendingUp className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>
                  {language === 'pl' ? (
                    <>
                      Twój angielski, zakres umiejętności i arsenał metod <span className="text-sky-600 font-semibold">językowych</span> przejdzie istną <span className="text-cyan-700 font-bold">transformację</span> nawet w <span className="text-teal-700 font-bold">kilka miesięcy</span>. To <span className="text-emerald-600 font-semibold">możliwe</span>. Intensywność pracy na lekcji i między nimi zależy od Ciebie.
                    </>
                  ) : (
                    <>
                      Your English, skill range and method arsenal <span className="text-sky-600 font-semibold">of languages</span> will undergo a real <span className="text-cyan-700 font-bold">transformation</span> even in <span className="text-teal-700 font-bold">a few months</span>. This is <span className="text-emerald-600 font-semibold">possible</span>. Work intensity depends on you.
                    </>
                  )}
                </span>
              </p>

              <div className="space-y-2 py-2">
                {t.nlpQuestions.map((question, index) => (
                  <p key={index} className="text-sm text-slate-700 flex items-start space-x-2">
                    <ArrowRight className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />
                    <span>{question}</span>
                  </p>
                ))}
              </div>

              <div className="bg-sky-50 border border-sky-200 p-4 rounded-xl">
                <p className="text-base font-medium text-slate-700 flex items-start space-x-2">
                  <Smile className="w-5 h-5 flex-shrink-0 mt-0.5 text-sky-500" />
                  <span>
                    {language === 'pl' ? (
                      <>
                        Ze mną <span className="text-sky-700 font-semibold">w końcu się nauczysz</span> - i to <span className="text-emerald-600 font-semibold">szybciej i skuteczniej</span> niż na standardowych lekcjach.
                      </>
                    ) : (
                      <>
                        With me, you will <span className="text-sky-700 font-semibold">finally learn</span> - <span className="text-emerald-600 font-semibold">faster and more effectively</span> than in standard lessons.
                      </>
                    )}
                  </span>
                </p>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 p-4 rounded-xl space-y-2">
                <p className="text-sm text-slate-700 font-medium">{t.timePassage}</p>
                <p className="text-sm text-emerald-700 font-semibold">{t.betterThanStandard}</p>
              </div>

              <div className="bg-slate-50 border-l-4 border-slate-400 p-3 rounded space-y-2">
                <p className="text-base text-slate-800 font-medium">{t.conversationsNote}</p>
                <p className="text-sm text-slate-800">{t.nativeNote}</p>
              </div>
            </div>

            <div className="bg-sky-50/50 p-3 rounded-lg">
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                {language === 'pl' ? (
                  <>
                    Jestem absolwentem <span className="text-teal-700 font-semibold">filologii angielskiej na Uniwersytecie Śląskim</span> z ponad <span className="text-amber-600 font-bold">11-letnim doświadczeniem</span> w nauczaniu języka angielskiego. Pracuję z osobami na <span className="text-emerald-600 font-semibold">każdym poziomie (A0-C2)</span>, w różnym wieku <span className="text-sky-600 font-semibold">(9-63 lata)</span> - zarówno prywatnie jak i stale współpracuję ze szkołami językowymi, przygotowuję do egzaminów i pomagam osiągać cele językowe.
                  </>
                ) : (
                  <>
                    I am a graduate of <span className="text-teal-700 font-semibold">English Philology at the University of Silesia</span> with over <span className="text-amber-600 font-bold">11 years of experience</span> in teaching English. I work with people at <span className="text-emerald-600 font-semibold">all levels (A0-C2)</span>, of different ages <span className="text-sky-600 font-semibold">(9-63 years)</span> - both privately and in regular cooperation with language schools, prepare for exams and help achieve language goals.
                  </>
                )}
              </p>
            </div>

            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border-l-4 border-teal-500 p-4 rounded-lg space-y-2">
              <p className="text-sm text-slate-800 font-semibold flex items-start space-x-2">
                <Users className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                <span>{t.studentsInfo}</span>
              </p>
              <p className="text-sm text-slate-800 font-semibold flex items-start space-x-2">
                <MapPin className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                <span>{t.travelInfo}</span>
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-sm text-slate-700 leading-snug text-justify">{t.intro}</p>
              <p className="text-sm font-semibold text-sky-700">{t.notStandard}</p>
              <p className="text-sm text-slate-700 leading-snug whitespace-pre-line text-justify">{t.methodsApproach}</p>
              <p className="text-sm text-slate-700 leading-snug text-justify">{t.methodsNote}</p>
              <p className="text-sm text-slate-700 leading-snug whitespace-pre-line text-justify">{t.onlyWhatWorks}</p>
            </div>

            <p className="text-sm text-slate-700 leading-snug bg-sky-50/50 p-3 rounded-lg">{t.cooperation}</p>

            <p className="text-sm text-slate-700 leading-snug italic bg-slate-50/70 p-2 rounded">{t.customization}</p>

            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h3 className="font-semibold text-slate-900 text-base">{t.forWhoTitle}</h3>
                  {t.forWho.map((item, index) => (
                    <p key={index} className="text-sm text-slate-700 flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </p>
                  ))}
                </div>
                <div className="bg-sky-50/70 rounded-lg p-4 space-y-2">
                  <h3 className="font-semibold text-slate-900 text-sm flex items-center space-x-2">
                    <Database className="w-4 h-4 text-sky-600" />
                    <span>{t.supportSection.title}</span>
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {t.supportSection.items.map((item, index) => (
                      <p key={index} className="text-sm text-slate-800 flex items-start space-x-2">
                        <CheckCircle className="w-3 h-3 text-sky-500 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
              <div className="bg-slate-50/70 rounded-lg p-4 space-y-2">
                <h3 className="font-bold text-slate-900 text-base flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-amber-600" />
                  <span>{t.flexibilitySection.title}</span>
                </h3>
                <div className="grid sm:grid-cols-2 gap-2">
                  {t.flexibilitySection.items.map((item, index) => (
                    <p key={index} className="text-sm text-slate-800 flex items-start space-x-2">
                      <CheckCircle className="w-3 h-3 text-amber-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-400 p-4 rounded-lg">
              <p className="text-sm md:text-base font-semibold text-slate-800">
                <span className="italic">
                  {language === 'pl' ? (
                    <>
                      W każdym potrafię dostrzec to co <span className="text-emerald-700 font-bold">najlepsze, cenne zasoby i potencjał</span>, które zawsze staram się <span className="text-amber-700 font-bold">rozwijać i pomnażać</span>.
                    </>
                  ) : (
                    <>
                      In everyone I can see the <span className="text-emerald-700 font-bold">best, valuable resources and potential</span> that I try to <span className="text-amber-700 font-bold">develop and multiply</span>.
                    </>
                  )}
                </span>
              </p>
            </div>

            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-3 flex items-center space-x-2">
                <Sparkles className="w-6 h-6 text-amber-500" />
                <span className="text-sky-700">{t.selectedMethods}</span>
              </h3>
              <p className="text-base text-slate-700 mb-4 italic font-medium">{t.methodsIntro}</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {t.methods.map((method, index) => (
                  <div key={index} className="bg-gradient-to-br from-amber-50 to-orange-50/50 border border-amber-200/50 rounded-lg p-5 hover:shadow-md transition-shadow">
                    <h4 className="text-lg font-bold text-teal-700 mb-2">{method.title}</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">{method.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-50/70 rounded-xl p-5 space-y-3 border border-slate-200">
              <p className="text-sm text-slate-700 font-semibold">{t.studentsValue}</p>
              <div className="flex flex-wrap gap-2">
                {t.appreciation.map((item, index) => (
                  <span key={index} className="text-xs bg-white text-slate-600 px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">{item}</span>
                ))}
              </div>
              <p className="text-sm text-emerald-600 font-medium flex items-center space-x-2 pt-2">
                <GraduationCap className="w-4 h-4" />
                <span>{t.examsNote}</span>
              </p>
            </div>

            <div className="bg-slate-50/70 rounded-lg p-4 space-y-2">
              <h3 className="font-semibold text-slate-900 text-sm flex items-center space-x-2">
                <Languages className="w-4 h-4 text-slate-600" />
                <span>{t.additionalServices.title}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {t.additionalServices.items.map((item, index) => (
                  <span key={index} className="text-sm bg-white text-slate-600 px-3 py-1.5 rounded border border-slate-200">{item}</span>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-sky-50 via-sky-100/50 to-cyan-50 rounded-2xl p-6 md:p-8 space-y-5 border-2 border-sky-200/50 shadow-lg">
              <div className="text-center space-y-2">
                <h3 className="font-bold text-slate-900 text-xl md:text-2xl flex items-center justify-center space-x-2">
                  <Target className="w-6 h-6 text-sky-600" />
                  <span>{t.whyJoin.title}</span>
                </h3>
                <p className="text-sm text-slate-700 font-medium">{t.whyJoin.intro}</p>
                <p className="text-base md:text-lg text-sky-700 font-bold leading-relaxed">{t.whyJoin.subtitle}</p>
              </div>

              <div className="space-y-4">
                {t.whyJoin.content.map((item, index) => (
                  <div key={index} className="bg-white/60 backdrop-blur-sm rounded-xl p-4 md:p-5 space-y-2 border border-sky-200/30">
                    <h4 className="text-sm md:text-base font-bold text-sky-700 flex items-center space-x-2">
                      <Star className="w-4 h-4 text-amber-500" />
                      <span>{item.title}</span>
                    </h4>
                    <p className="text-sm md:text-base text-slate-800 leading-relaxed pl-6">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white border-2 border-slate-200 rounded-xl p-4 shadow-md">
                <div className="flex items-center space-x-2 mb-2">
                  <BookOpen className="w-5 h-5 text-sky-600" />
                  <span className="font-semibold text-slate-900 text-base">{t.pricing.lessons.title}</span>
                </div>
                <p className="text-2xl font-bold text-sky-600 mb-2">{t.pricing.lessons.price}</p>
                <p className="text-sm text-slate-500 mb-3">{t.pricing.lessons.sub}</p>
                <div className="space-y-2 pt-3 border-t border-slate-200">
                  {t.pricing.lessons.benefits.map((item, index) => (
                    <p key={index} className="text-sm text-slate-800 flex items-start space-x-2">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </p>
                  ))}
                </div>
              </div>
              <div className="bg-white border-2 border-slate-200 rounded-xl p-4 shadow-md">
                <div className="flex items-center space-x-2 mb-2">
                  <Clock className="w-5 h-5 text-sky-600" />
                  <span className="font-semibold text-slate-900 text-base">{t.pricing.short.title}</span>
                </div>
                <p className="text-2xl font-bold text-sky-600 mb-2">{t.pricing.short.price}</p>
                <p className="text-sm text-slate-500 mb-3">{t.pricing.short.sub}</p>
                <div className="space-y-2 pt-3 border-t border-slate-200">
                  {t.pricing.short.benefits.map((item, index) => (
                    <p key={index} className="text-sm text-slate-800 flex items-start space-x-2">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-sky-50 rounded-xl p-5 space-y-4 border border-sky-200">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-sky-600" />
                <h3 className="font-bold text-slate-900 text-base">{t.firstLesson.title}</h3>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{t.firstLesson.desc}</p>
              <div className="flex flex-wrap gap-2">
                {t.firstLesson.benefits.map((item, index) => (
                  <span key={index} className="text-xs bg-white text-slate-600 px-3 py-1.5 rounded shadow-sm">{item}</span>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="tel:530324882" className="flex-1 bg-sky-500 hover:bg-sky-600 text-white px-5 py-3 rounded-lg font-bold text-base transition flex items-center justify-center space-x-2 shadow-md">
                  <Phone className="w-5 h-5" />
                  <span>{t.ctaMain}</span>
                </a>
                <a href="#schedule" className="flex-1 bg-white hover:bg-slate-50 text-slate-700 px-5 py-3 rounded-lg font-medium text-base transition border-2 border-slate-200 flex items-center justify-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>{t.ctaSecondary}</span>
                </a>
              </div>
              <p className="text-sm text-slate-600 text-center">{t.ctaSubtext}</p>
            </div>

            <div className="bg-gradient-to-r from-sky-500 to-sky-600 rounded-xl p-5 text-white shadow-lg">
              <p className="text-base leading-relaxed">
                <span className="text-xl font-bold">{t.youWillLearnIntro}</span> {t.youWillLearn}
              </p>
              <p className="text-base leading-relaxed mt-3">
                <span className="text-xl font-bold flex items-center space-x-2 inline-flex"><Smile className="w-5 h-5" /><span>{t.resultsIntro}</span></span> {t.results}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a href="tel:530324882" className="flex items-center space-x-2 bg-slate-700 hover:bg-slate-600 text-white px-5 py-3 rounded-lg transition text-lg font-bold shadow-md">
                <Phone className="w-6 h-6" />
                <span>{t.phone}</span>
              </a>
              <a href="https://www.instagram.com/englishwithwojtek/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 bg-gradient-to-r from-pink-400 via-rose-400 to-orange-400 text-white px-4 py-2.5 rounded-lg transition text-base font-medium shadow-md">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                <span>Instagram</span>
              </a>
              <a href="https://www.messenger.com/t/wojtek.ignatowski" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 bg-sky-500 hover:bg-sky-600 text-white px-4 py-2.5 rounded-lg transition text-base font-medium shadow-md">
                <MessageCircle className="w-5 h-5" />
                <span>Messenger</span>
              </a>
              <a href="mailto:contact@example.com" className="flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2.5 rounded-lg transition text-base font-medium border border-slate-300">
                <Mail className="w-5 h-5" />
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="sticky top-28">
              <div className="relative">
                <div className="absolute -inset-6 bg-gradient-to-br from-sky-300/30 via-sky-200/20 to-cyan-300/30 rounded-full blur-3xl opacity-70"></div>
                <div className="absolute -inset-3 bg-gradient-to-br from-sky-400/20 via-transparent to-cyan-400/20 rounded-2xl blur-2xl"></div>
                <img
                  src="/bez_tytulu.jpg"
                  alt="Wojciech Ignatowski"
                  className="relative rounded-2xl w-full object-cover shadow-2xl max-w-md mx-auto border-2 border-white/50"
                  style={{
                    transform: 'scale(1.0)',
                    maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 90%, rgba(0,0,0,0) 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 90%, rgba(0,0,0,0) 100%)'
                  }}
                />
              </div>

              <div className="mt-6 space-y-3">
                <div className="bg-white rounded-lg p-4 border-2 border-slate-200 shadow-md">
                  <div className="flex items-center space-x-2 mb-2">
                    <Video className="w-5 h-5 text-sky-500" />
                    <span className="font-medium text-slate-900 text-base">{t.locations.online}</span>
                  </div>
                  <p className="text-sm text-slate-500">{t.locations.onlineDesc}</p>
                </div>
                <div className="bg-white rounded-lg p-4 border-2 border-slate-200 shadow-md">
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="w-5 h-5 text-emerald-500" />
                    <span className="font-medium text-slate-900 text-base">{t.locations.stationary}</span>
                  </div>
                  <p className="text-sm text-slate-500">{t.locations.stationaryDesc}</p>
                </div>
                <a href="#schedule" className="block bg-sky-500 hover:bg-sky-600 text-white px-5 py-3 rounded-lg font-bold text-base transition text-center shadow-md">
                  {language === 'pl' ? 'Sprawdź terminy' : 'Check availability'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
