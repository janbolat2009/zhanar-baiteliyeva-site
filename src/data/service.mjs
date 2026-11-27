// Teaching, grants, research activity and service, transferred from the 2026 CV.
// Items repeated in the CV (poster, roundtable, video lectures) appear once.
// Names of individual students in recommendation-letter entries are intentionally
// left out of the public site.

export const courses = [
  { code: "", title: "The Culture of Speech" },
  { code: "", title: "Kazakh Literature" },
  { code: "KAZ 111", title: "Intermediate Kazakh" },
  { code: "KAZ 121", title: "Upper-intermediate Kazakh" },
  { code: "KAZ 212", title: "Academic Kazakh" },
  { code: "KAZ 199", title: "Intensive Kazakh" },
  { code: "KAZ 372", title: "Language and ethnicity" },
  { code: "KAZ 349", title: "Kazakh Mythology" },
  { code: "KAZ 311", title: "Professional Academic Communication" },
  { code: "KAZ 150", title: "Basic Kazakh" },
];

// The NU project, as listed on the NU Research Portal.
export const mainProject = {
  title: "Public speaking in Kazakh and ways to improve students’ elocution",
  period: "1 January 2021 – 31 December 2024",
  status: "Completed",
  program: "Faculty Development Competitive Research Grant Program 2021–2023",
  unit: "Department of Kazakh Language and Turkic Studies, Nazarbayev University",
  team: [
    { name: "Zhanar Baiteliyeva", role: "Principal Investigator (PI)" },
    { name: "Zhainagul Duisebekova", role: "Co-Principal Investigator (Co-PI)" },
    { name: "Kuralai Kuderinova", role: "Other participant" },
  ],
  aim: "To propose ways to improve Kazakh students’ public speaking skills by analysing the quality of youth’s elocution, identifying the linguistic and non-linguistic causes of positive and negative processes, and examining the Kazakh national context of expressing an opinion.",
  note: "The CV gives the grant-programme period 2021–2023; the NU Research Portal gives the project dates above. The CV spells the third name “Kuderinova K.” and records the role as “Principle Investor”.",
  portal: "https://research.nu.edu.kz/ru/projects/public-speaking-in-kazakh-and-ways-to-improve-students-elocution/",
  // Items that the CV itself ties to the project.
  outputs: [
    "Scientific seminar “Public speaking of multilingual Kazakh youth” in the KazLT department, 28 November 2023, where the project results were discussed",
    "Poster with the results of the grant at the NU Research Days (2023)",
    "Fieldwork: scientific expedition to the Bayan-Ölgii region of Mongolia, 22–31 August 2022 (“according to my project”, as the CV puts it)",
  ],
  // Same topic and the same co-authors. The CV does not call these project outputs.
  related: [
    "Kazakh Public Speaking and Kazakh Youngs, monograph with K. Kuderinova (2023)",
    "Kazakh Youth and Public Speaking, with K. Kuderinova and Zh. Duisebekova (Language, Individual & Society, 2021)",
    "Linguistic and Non-linguistic Causes for Positive and Negative Processes in the Speech of Kazakh Youth, with K. Kuderinova (Journal of Research Administration, 2024)",
  ],
};

// "Grant Activities" table of the CV, in CV order.
export const grants = [
  {
    period: "January–May 2024",
    title: "UNT Assessment System Improvement",
    org: "Ginger Sofreco & NFER International",
    role: "Expert",
  },
  {
    period: "2021–2023",
    title: "Public speaking in Kazakh and ways to improve students’ elocution",
    org: "Faculty-development competitive research grants program for 2021–2023",
    role: "Principal Investigator",
    main: true,
  },
  {
    period: "2014–2016",
    title: "Linguistic basis of the Kazakh language: communicative and functional syntax, applied grammar",
    org: "Kazakh Language, Literature and Culture Department, Nazarbayev University",
    role: "Organization; writing an Intermediate Kazakh textbook",
  },
  {
    period: "2009–2010",
    title: "Imitative theory and processes of formation of ancient lexical basis of the Kazakh language",
    org: "Ethnolinguistics department of Linguistics Institute, National Science Academy named after A. Baitursynuly",
    role: "Scientific researcher",
  },
  {
    period: "2007–2009",
    title: "National idea – a key to the development of Kazakhstan",
    org: "Ethnolinguistics department of Linguistics Institute, National Science Academy named after A. Baitursynuly",
    role: "Organization",
  },
  {
    period: "2007–2008",
    title: "The Scientific and Theoretical Principles of Etymology of the Kazakh Language",
    org: "Ethnolinguistics department of Linguistics Institute, National Science Academy named after A. Baitursynuly",
    role: "Scientific researcher",
  },
  {
    period: "2006–2007",
    title: "“The Name of the Land – The Letter of Your State” under the project 2006–2007 “Cultural Heritage”",
    org: "“Adamar Press”",
    role: "Scientific researcher, author",
  },
];

// "Other Research Activities" of the CV that concern fieldwork, ethics and corpora.
export const fieldwork = [
  {
    date: "22–31 August 2022",
    text: "Organized a scientific expedition to the Bayan-Ölgii region of Mongolia as part of the project.",
  },
  {
    date: "15 April 2022",
    text: "Received permission from the Institutional Research Ethics Committee to interview respondents and make audio recordings of ethnic Kazakhs in Mongolia.",
  },
  {
    date: "25 March 2021",
    text: "Received permission from the Institutional Research Ethics Committee for student surveys, discussions and video/audio recordings.",
  },
  {
    date: "November–December 2024",
    text: "Took part in the project “Oral Corpus of the Kazakh Language” of the Institute of Linguistics named after A. Baitursynuly: entered 100 thousand words into the corpus.",
  },
];

// Course development and teaching materials (also shown on the Books page).
export const materials = [
  {
    year: 2023,
    title: "KAZ 311 – Professional Academic Communication",
    text: "New course developed for bachelor students of Nazarbayev University. Twenty video lectures were recorded for it in November 2023 (with Prof. K. Kuderinova).",
  },
  {
    year: 2023,
    title: "Durys soile",
    text: "Mobile application and Telegram bot of an orthoepic audio dictionary, Nazarbayev University.",
  },
  {
    year: 2023,
    title: "Video collection of public speaking in Kazakh",
    text: "A collection of the best examples of public speaking in Kazakh, Nazarbayev University.",
  },
  {
    year: 2020,
    title: "Kazakh C1 online course",
    text: "Online course for learning Kazakh at C1 level on the platform tilqural.kz (Astana, 2020).",
    link: ["tilqural.kz", "https://tilqural.kz/"],
  },
];

export const mentoring = [
  {
    date: "Fall 2024 – May 2026",
    text: "Wrote recommendation letters for students who applied to Master’s, medical and residency programmes after taking her courses.",
  },
  {
    date: "12 April 2023",
    text: "Prepared four students of the course KAZ 372 for the republican competition «Халық даналығы», organized by the Institute of Linguistics named after A. Baitursynuly.",
  },
  {
    date: "October 2023",
    text: "Co-authored a conference paper and presentation with two students of the course KAZ 372 (see Publications and Conferences).",
  },
  {
    date: "6 April 2018",
    text: "Scientific adviser of a student who won first place in her section at the scientific-practical conference “Modernization of public consciousness: literature and culture are the spiritual roots of the people”, Nazarbayev University.",
  },
];

export const serviceGroups = [
  {
    id: "review",
    title: "Peer review and refereeing",
    items: [
      { date: "2025", text: "Reviewer of an article for the Bulletin of the Eurasian Humanities Institute, Philology series." },
      { date: "4 July 2025", text: "Official reviewer at a dissertation council (Zhubanov University) of a doctoral dissertation on “Linguocultural and cognitive-comparative characteristics of animalistic vocabulary”." },
      { date: "May 2024", text: "Reviewer of the article “Cognitive-abstract nature of the concept of «prayer»” for the Bulletin of the Karaganda University, Philology series." },
      { date: "May 2024", text: "Reviewer of a Master’s thesis (ENU, Astana) «Қазақ және моңғол тілдеріндегі мал шаруашылығына қатысты лексемалар»." },
      { date: "2023", text: "Reviewer for the Journal of the Eurasian Humanitarian University, Astana (as recorded on the NU Research Portal)." },
      { date: "2022", text: "Reviewer for the Bulletin of Shokan Ualikhanov Kokshetau University (as recorded on the NU Research Portal)." },
      { date: "9 January 2021", text: "Official reviewer of a doctoral student of L.N. Gumilyov ENU in the specialty of Turkology, Astana." },
    ],
  },
  {
    id: "expertise",
    title: "Textbook and publication expertise",
    items: [
      { date: "1–13 December 2025", text: "Chair of the expert committee for the review of textbooks, Republican Center for Evaluation of the Content of Scientific and Practical Education." },
      { date: "October 2025", text: "Review of the textbook «Қазақ тілі» for the 3rd grade of comprehensive school (authors A.Zh. Khazimova, B.U. Salykhova, M.Zh. Beisebekova)." },
      { date: "September 2025", text: "Review of the monograph «Қазақ тілін шет тілі ретінде оқытуда ашық білім беру платформасын пайдаланудың ғылыми-әдістемелік негіздері» (“Scientific and methodological foundations of using an open educational platform in teaching Kazakh as a foreign language”) by R. Abnasyrova." },
      { date: "January 2025", text: "Review of the dictionary «Қазақ тілінің мәдени-танымдық сөздігі»." },
      { date: "April 2024", text: "Review of the textbook «Мәтіндер арқылы айтылым дағдысын дамыту»." },
      { date: "December 2023", text: "Chair of the expert committee for the review of textbooks, Republican Center for Evaluation of the Content of Scientific and Practical Education." },
      { date: "March 2023", text: "Review of the textbook «Қазақша сөйлейміз»." },
      { date: "October 2022", text: "Review of the electronic textbooks for grades 5, 6, 8, 9 and 10." },
      { date: "July 2022", text: "Review of the textbook «Қазақ тілі мен әдебиеті» (for Russian schools) for grades 5, 6, 8, 9 and 10." },
      { date: "August 2021", text: "Review of the textbook «Қазақ тілі мен әдебиеті» (for Russian schools) for grades 5, 7 and 11." },
      { date: "April 2021", text: "Review of the document describing the assessment criteria of the textbook “Alippe”." },
      { date: "December 2018", text: "Expert of the textbook Kazakh for C1 level (authors Sh. Kurmanbayeva, M. Ahmetova, M. Muhametkali), published by the Kaztest centre, Astana." },
      { date: "Ongoing", text: "Permanent expert of the Republican Center for Evaluation of the Content of Scientific and Practical Education." },
    ],
  },
  {
    id: "testing",
    title: "Language testing and assessment",
    items: [
      { date: "May 2026", text: "Expert of the writing part of KAZTEST at the National Testing Centre, Astana." },
      { date: "September and December 2024", text: "Expert of the writing part of KAZTEST at the National Testing Centre, Astana." },
      { date: "September 2023 and February 2024", text: "Expert of the writing part of KAZTEST at the National Testing Centre, Astana." },
      { date: "2018–2022", text: "Expert of the writing part of KAZTEST at the National Testing Centre, Astana: 18–20 June, 17–19 September 2018; 23–26 September 2019; 8–11 June, October 2020; July, 11–14 October 2021; 22–25 February 2022." },
      { date: "January–May 2024", text: "Training in Unified National Test item development, review, piloting and expertise within the “UNT Assessment System Improvement” (Ginger Sofreco & NFER International, 180 hours); Expert on the project." },
      { date: "Fall 2025", text: "Analysed the vocabulary and grammar sections of the previous year’s Placement test (levels B1 and B2), identified easy and difficult questions and reworked them." },
      { date: "2024", text: "Organized the compilation of test assignments and compiled 40 test tasks for B2 and C1 level Kazakh grammar." },
      { date: "2018", text: "Wrote a Placement test task (level B2: grammar part 50+, reading part 10); monitored and edited teachers’ grammar tests and prepared two test variants (April–June); observed the Placement testing on 6–7 August; organized a KAZTEST workshop on 30 March." },
      { date: "Ongoing", text: "Permanent expert of Kaztest at the National Testing Centre." },
    ],
  },
  {
    id: "conferences",
    title: "Conference organization and moderation",
    items: [
      { date: "November 2025 – March 2026", text: "Organizing committee, International scientific and theoretical conference «Social and Humanitarian Sciences: Public Discourse #2»: responsible for the conference mail, collected the abstracts, organized the review process and prepared the programme in Kazakh." },
      { date: "25 April 2025", text: "Organizing committee and moderator, International scientific-practical Conference «Kazakh linguistics: integration of theory and practice», Nazarbayev University; prepared the proceedings and moderated the section “Kazakh linguistics: tradition and innovation. Functional and communicative grammar”." },
      { date: "11 April 2025", text: "Moderator and discussant, republican scientific conference of students «Жас ғалым – VI», Nazarbayev University (date as given in the service section of the CV)." },
      { date: "12 April 2024", text: "Scientific advisor and discussant, republican scientific conference of students «Жас ғалым – VI», Nazarbayev University (the CV’s awards section dates the same conference to 12 April 2024)." },
      { date: "December 2024 – 24 January 2025", text: "Organizing committee and moderator, International scientific and theoretical conference «Social and Humanitarian Sciences: Public Discourse»: responsible for the conference mail, abstracts, review process and the programme in Kazakh; moderator of the section “Cultural and historical continuity in Turkology”." },
      { date: "17 October 2023", text: "Prepared the collection of conference abstracts “Modern Trends in Education and Language Learning”, Nazarbayev University." },
      { date: "7–8 April 2023", text: "Moderator and discussant, republican scientific conference of students «Жас ғалым – V», Nazarbayev University." },
      { date: "20 February – 4 March 2023", text: "Organizing committee, International seminar “Oriented language education: integration, innovation, technology” (International Association of Kazakh Language Teachers, Nazarbayev University, Kazakh Ablai Khan University of International Relations and World Languages)." },
      { date: "6–10 December 2021", text: "Organizing committee, International webinar “Oriented language education: integration, innovation, technology” (International Association of Kazakh Language Teachers, Süleyman Demirel University, Nazarbayev University)." },
      { date: "8–9 October 2020", text: "Organizing and editorial committee (responsible for programme and certificates), expert, and moderator of the section “Content of New Educational Programs: Lingua-Ecological Problems”, International Forum «Abai and Humanism» in honour of the 175th anniversary of Abai Qunanbaiuly, Nazarbayev University." },
      { date: "20–23 June 2019", text: "One of the organizers and a moderator, 5th International Symposium on Asian Languages and Literatures: Intersection of Cultures, Nazarbayev University." },
      { date: "18–19 January 2019", text: "Prepared the programme of the training seminar “Teaching language in STEAM: technologies and skills” (International Association of Kazakh Language Teachers)." },
      { date: "3–5 September 2018", text: "Member of the scientific and referee committee, International Congress on Turkish Geography Social Sciences Research III, Almaty." },
      { date: "6 April 2018", text: "Moderator, scientific-practical conference “Modernization of public consciousness: literature and culture are the spiritual roots of the people”, Nazarbayev University." },
      { date: "2017–2019", text: "Member of the conference committee ADES." },
    ],
  },
  {
    id: "committees",
    title: "University and department committees",
    items: [
      { date: "2023–2026", text: "Member of the Placement test committee, the Conference committee and the Research committee; organized all Test committee meetings and wrote their minutes." },
      { date: "15 June 2022", text: "Member of the Graduation Speakers Audition Committee, Nazarbayev University." },
      { date: "2019 and 2020", text: "Member of the Awarding Commission of students for academic work." },
      { date: "20 September 2024", text: "Guest speaker at the student club “Shyraq”.", link: ["Instagram post", "https://www.instagram.com/p/DADf1IHuLY1/"] },
    ],
  },
  {
    id: "national",
    title: "National commissions, competitions and consultations",
    items: [
      { date: "January 2025", text: "Prepared a proposal in response to the assignment «Қазақ тілінің ұлттық корпусын қалыптастыру және жүргізу қағидалары» from the Ministry of Higher Education and Science, Language Policy Committee." },
      { date: "7 September 2022", text: "Chair of the commission at the competition organized by the General Prosecutor’s Office on the 150th anniversary of the birth of A. Baitursynuly." },
      { date: "16 September 2020", text: "Member of the commission at the Republican Olympiad “TIL SHEBER”, organized by Center Til Qazyna." },
      { date: "19 October 2018", text: "Member of the commission at the Republican Olympiad “TILDARYN”, organized by Center Til Qazyna." },
      { date: "22 September 2018", text: "Grammarian (grammar expert) in a student competition organized by the Toastmasters student club." },
      { date: "27 September 2018", text: "Interviewed about online resources in the Kazakh language during Open Access Week.", link: ["YouTube", "https://www.youtube.com/watch?v=vOxbysKFEOA&t=840s"] },
    ],
  },
];

// "Professional Development (trainings, seminars and courses)". Newest first.
export const development = [
  { date: "18 June 2025", text: "Lecture «Серікбол Қондыбайдың абақ таңба мен абырой концепциясы», Institute of Linguistics named after A. Baitursynuly." },
  { date: "29 March 2025", text: "Workshop “Conducting a bibliometric analysis”, organized by post-doc of GSE Laura Ibrayeva." },
  { date: "5 September 2024", text: "Lectures “Akhmet okhulary”, Institute of Linguistics named after A. Baitursynuly." },
  { date: "18–22 June 2024", text: "“The Introduction to Qualitative Research Methods Course” (40 contact hours), Graduate School of Education, Nazarbayev University, Astana." },
  { date: "January–May 2024", text: "Training programme on Unified National Test item development, review, piloting and expertise within “UNT Assessment System Improvement”, Ginger Sofreco & NFER International (180 hours)." },
  { date: "May 2024", text: "Master classes on the history of neural networks, artificial intelligence and its prospects, and the features of “TRIZ” technology, organized by the “School of Blockchain and Artificial intelligence”." },
  { date: "14 April 2023", text: "Seminar «Қазақ тілінің интеллектуалдық даму өрісі: Ғылым және мәдениет», Institute of Linguistics named after A. Baitursynuly." },
  { date: "3 April 2023", text: "Seminar «Алтайтанудың заманауи мәселелері: трансеуразиялық этнолингвомәдени ортақтық – миф пен ақиқат», Institute of Linguistics named after A. Baitursynuly." },
  { date: "20 February – 4 March 2023", text: "«Бағдарлы тілдік білім: Интеграция. Инновация. Технология», International Association of Kazakh Language Teachers, Nazarbayev University and Kazakh Ablai Khan University of International Relations and World Languages." },
  { date: "11–15 July 2022", text: "Symposium “Standard setting of CEFR levels in the monitoring system for languages, Kazakh”, signed on behalf of Cito; organized by Nazarbayev Intellectual Schools, Astana." },
  { date: "6–10 December 2021", text: "Seminar «Бағдарлы тілдік білім: Интеграция. Инновация. Технология», IATKL." },
  { date: "2021", text: "Lecture series “Postcolonial/Decolonial thought in the Turkic World”, Department of Kazakh Language and Turkic Studies, Nazarbayev University." },
  { date: "August–September 2021", text: "72-hour training for Textbooks and TLMs Evaluation Experts within the Education Modernization Project of the Ministry of Education and Science of RK with the support of the World Bank (P153496)." },
  { date: "16 June 2021", text: "Conference “Kazakh Language and Business”, Institute of Linguistics named after A. Baitursynuly." },
  { date: "February–April 2021", text: "English language learning courses, University of Wisconsin–Madison." },
  { date: "17–18 February 2021", text: "Seminar «Ғылым және ғылыми басылым: ізденіс платформасы», IATKL." },
  { date: "2021", text: "All seminars of the department’s professional development committee, NU, KazLT." },
  { date: "8 December 2020", text: "Round table “Tiltanymdykh mektep: A. Yskhakhov”, Institute of Linguistics named after A. Baitursynuly." },
  { date: "12 November 2020", text: "Round table “Tiltanymdykh mektep: H. Omiraliyev”, Institute of Linguistics named after A. Baitursynuly." },
  { date: "2–3 November 2020", text: "Refresher course “Language proficiency assessment: theory and methodology”, KAZTEST." },
  { date: "8 October 2020", text: "Round table “Tiltanymdykh mektep: E. Zhanpeysov”, Institute of Linguistics named after A. Baitursynuly." },
  { date: "1–4 September 2020", text: "Lectures “Akhmet okhulary”, Institute of Linguistics named after A. Baitursynuly." },
  { date: "29 April 2020", text: "Webinar training “Research Preparation; Writing for Research & Publication Process”, Elsevier Turkey, ME and Central Asia (Director Tayfun Basal)." },
  { date: "Spring 2020", text: "English course, Department of Lifelong Learning at NU." },
  { date: "2019", text: "All seminars of the department’s professional development committee, NU, KazLT." },
  { date: "November–December 2019", text: "Seminar for advanced training of faculty in conditions of transition to Latin (240 hours)." },
  { date: "12–13 November 2019", text: "Course “The new format of the Kaztest system: prospects for development”, Kaztest." },
  { date: "15 February 2019", text: "Lecture on Latinization script by Dr Anar Fazylzhan." },
  { date: "18–19 January 2019", text: "Training seminar “Teaching language in STEAM: technologies and skills”, IATKL, Astana." },
  { date: "5–6 December 2018", text: "Lecture on the Latinization issue by Dr Anar Salkynbai." },
  { date: "Fall 2018", text: "English courses at the Center for Preparatory Studies of Nazarbayev University." },
  { date: "29 November 2018", text: "Lecture “Kazakh, Turkish, Russian and English multilingual: vocabulary knowledge in structural different languages” by Dr Michael Daller, University of Reading, UK, Nazarbayev University." },
  { date: "15–16 November 2018", text: "Refresher course “Language proficiency assessment: theory and methodology”, KAZTEST." },
  { date: "18 June 2018", text: "“Great Steppe” III International Humanities Forum, International Turkic Academy, Astana." },
  { date: "28–29 May and 4–6 June 2018", text: "Series of seminars on classroom management and receptive skills: CEFR and ACTFL proficiency guidelines, led by Deanne Zygadlo." },
  { date: "May 2018", text: "English language courses at the Center for Preparatory Studies of Nazarbayev University; certificate of English for professional purposes." },
  { date: "12 March 2018", text: "International workshop on professional development of the IAAR (European Quality Assurance Register for Higher Education) experts." },
  { date: "27–28 April 2018", text: "Training seminar “Teaching language in STEAM: technologies and skills”, IATKL, Astana." },
  { date: "16 March 2018", text: "Lecture “Actual problems of Turkic linguistics” by Professor Magripa Eskeeva, L.N. Gumilyov ENU, Astana." },
  { date: "December 2017", text: "English language courses at the Center for Preparatory Studies of Nazarbayev University; certificate of English for professional purposes." },
  { date: "11 December 2017", text: "Online seminar “Syllabi and Constructing Academic Content for Courses” by Russell Zanca, The University of Chicago." },
  { date: "4 November 2017", text: "Scientific seminar “Guidance from Great Personalities in the Turkic world – 1: Abdul-Rashid Ibrahim”, lecture by Professor Hisao Komatsu (Japan), Turkic Academy, Astana." },
  { date: "15 and 19 September 2017", text: "Seminars by Russell Zanca and Lenore A. Grenoble, The University of Chicago." },
  { date: "June 2017", text: "Online seminar on Clarivate Analytics resources for research, Moscow, 23–29 June." },
  { date: "May 2017", text: "English language courses at the Center for Preparatory Studies of Nazarbayev University; certificate of English for professional purposes." },
  { date: "10–14 May 2017", text: "Seminar by Lauren Rosen, Director, UW System Collaborative Language Program: “Instructional Technology Workshop: Communication and Collaboration: Google & Google-Inspired Technologies”, Astana." },
  { date: "November 2016", text: "English courses at the “Capital Education” Language Training Center; certificate of Elementary level." },
  { date: "28–30 June 2016", text: "18-hour master class on using the SAMR model to enhance technology integration, trainer Peter Holly, Cambridge University Press, Astana." },
  { date: "11–13 May 2016", text: "Pedagogical workshops by Professor Richard Young (UWM, USA): “What is Interactional Competence?”, “Global Languages and Local Identities”, “Personal Moments of Schooling in the History of Persons”, Astana." },
  { date: "May 2016", text: "English courses at the “Capital Education” Language Training Center; certificate of Elementary level." },
  { date: "15–16 April 2016", text: "Seminar by Lauren Rosen, UW System Collaborative Language Program: “Using 21st Century Technologies to Engage Language Learners” and “Flip it! Increase Communicative Practice and Opportunities for Differentiation with a Flipped learning Approach”, Astana." },
  { date: "8–9 February 2016", text: "International scientific and practical seminar “Current condition of education system and shift of paradigms in multilanguage situation”, KAZGUU University, Astana." },
  { date: "24 March 2015", text: "Passed the CITI Program and received IREC approval at Nazarbayev University." },
  { date: "21–23 April 2015", text: "Republican professional development training “Teaching Kazakh as the second language and improvement of KAZTEST tasks”, Kaztest Centre, Astana." },
  { date: "15 April 2015", text: "International conference “Development of multilingual education policy within the framework of modernization of education content”, Cambridge University Press and the centre “Study Innovations”, Astana." },
  { date: "8–10 December 2014", text: "Republican professional development training “Teaching Kazakh as the second language”, Kaztest Centre, Astana." },
  { date: "10–14 November 2014", text: "Professional development visit to UW–Madison, Madison, Wisconsin, USA." },
  { date: "14–15 October 2014", text: "Republican seminar training “Teaching programs and content, improvement of teaching technologies”, Karaganda." },
  { date: "30 June – 12 July 2014", text: "International professional development training “Topical Issues of Humanities and Social Sciences”, Ustka, Poland." },
  { date: "21–23 April 2014", text: "Republican professional development training “Teaching Kazakh as the second language and improvement of KAZTEST tasks”, Kaztest Centre, Astana." },
  { date: "29 November 2013", text: "International conference “Important issues of state language policy”, KazNU." },
  { date: "23–26 April 2013", text: "Republican professional development training “Teaching Kazakh as the second language and improvement of KAZTEST tasks”, Kaztest Centre, Astana." },
  { date: "5 March 2013", text: "Republican scientific and methodical seminar “Teaching Kazakh: Innovative methods & Practices”, Nazarbayev University, Astana." },
  { date: "December 2012", text: "Republican professional development training “Teaching Kazakh as the second language”, Kaztest Centre, Astana." },
  { date: "23 December 2011", text: "Scientific practical seminar “The Problems of the Republic of Kazakhstan’s Language Policy Implications in Technical Higher Education Institutions: The Principle Tendencies of Teaching State and Russian Languages”, KBTU, Almaty." },
  { date: "20 May 2011", text: "Seminar-training “The Organizing of Teaching Kazakh as an Intercultural Communication Tool on the Basis of Innovative Technologies”, Abylaikhan Kazakh International Relations and World Languages University, Almaty." },
  { date: "11–15 January 2011", text: "Certificate of participation (36 hours) in “Interactive Technologies in Teaching Humanity Disciplines at Higher Education Institutions”, Institute of Knowledge Assessment and Development of Abai Kazakh National Pedagogical University, Almaty." },
  { date: "15 January 2011", text: "Methodological seminar “Topical Problems of Teaching Translation”, SDU, Almaty." },
  { date: "12 October 2010", text: "Scientific practical seminar “The Increasing the Quality of Learning Kazakh Language: fast, useful, productive”, KIMEP Languages Centre certificate, Almaty." },
  { date: "3 April 2010", text: "Scientific methodological seminar “The Use of Innovative Technologies in Teaching Kazakh Language and Literature”, SDU, Almaty." },
];

// "Other Research Activities": outputs and academic events not covered elsewhere.
export const otherActivities = [
  { date: "2023", text: "Presented the project results as a poster at the NU Research Days (16–17 October)." },
  { date: "24 November 2023", text: "Guest speaker at the roundtable «Ғылымда өшпес із қалдырған», dedicated to the 55th anniversary of the ethnographer Serikbol Kondybay, National Museum of Kazakhstan." },
  { date: "12 April 2024", text: "Discussant of the republican scientific conference of students «Жас ғалым – VI», Nazarbayev University." },
];
