export type SonipatPlaceCategory =
  | "Industrial Estate"
  | "Urban Sector & Locality"
  | "Nangal Village"
  | "Tehsil Village";

export interface SonipatPlace {
  slug: string;
  name: string;
  category: SonipatPlaceCategory;
  tehsilOrZone: string;
  details: string;
}

interface RawPlaceSeed {
  name: string;
  category: SonipatPlaceCategory;
  tehsilOrZone: string;
  details: string;
  preferredSlug?: string;
}

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[/(),.]+/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildUniquePlaces(seeds: RawPlaceSeed[]): SonipatPlace[] {
  const used = new Set<string>();
  return seeds.map((seed) => {
    const base = seed.preferredSlug ? toSlug(seed.preferredSlug) : toSlug(seed.name);
    let candidate = base;
    if (used.has(candidate)) {
      candidate = `${base}-${toSlug(seed.tehsilOrZone)}`;
    }
    let suffix = 2;
    while (used.has(candidate)) {
      candidate = `${base}-${toSlug(seed.tehsilOrZone)}-${suffix}`;
      suffix += 1;
    }
    used.add(candidate);
    return {
      slug: candidate,
      name: seed.name,
      category: seed.category,
      tehsilOrZone: seed.tehsilOrZone,
      details: seed.details,
    };
  });
}

// 1. Industrial Estates & Zones (11)
const INDUSTRIAL_SEEDS: RawPlaceSeed[] = [
  {
    name: "IMT Kharkhoda",
    category: "Industrial Estate",
    tehsilOrZone: "KMP Expressway, Kharkhoda",
    details:
      "Flagship ~3,200–3,300 acre greenfield HSIIDC township anchored by the Maruti Suzuki manufacturing campus, auto-components, footwear, general manufacturing, pharma, and mechanical units.",
  },
  {
    name: "Industrial Area Rai",
    category: "Industrial Estate",
    tehsilOrZone: "Sector 38 (Phases I, II, V), Rai",
    details:
      "Adjacent to Rajiv Gandhi Education City; houses major manufacturing units, a Food Park / Mega Food Park, and an IT Park zone.",
  },
  {
    name: "HSIIDC Kundli",
    category: "Industrial Estate",
    tehsilOrZone: "Sectors 53, 56, 57 (Phases I–V), NH-44",
    details:
      "Encompasses the Export Promotion Industrial Park (EPIP) Kundli, Theme Park Kundli, and Electronic Hardware Technology Park Kundli.",
  },
  {
    name: "Industrial Estate Barhi",
    category: "Industrial Estate",
    tehsilOrZone: "Barhi, Ganaur Tehsil (Sectors 18, 21/21A, 23)",
    details:
      "Phases I, II, and III on NH-44; includes the Sector 23 Mega Food Park / Barhi Food Park Phase III and the Apparel Park Barhi.",
  },
  {
    name: "Murthal Industrial Estate",
    category: "Industrial Estate",
    tehsilOrZone: "Murthal Khas, NH-44",
    details: "HSVP-transferred Category A industrial estate operated under HSIIDC.",
  },
  {
    name: "Atlas Road Industrial Area & Subhash Chowk",
    category: "Industrial Estate",
    tehsilOrZone: "Sonipat City",
    details:
      "Established city industrial and commercial belt along Atlas Road and Subhash Chowk near Sonipat POPSK.",
  },
  {
    name: "Bahalgarh",
    category: "Industrial Estate",
    tehsilOrZone: "NH-44 Logistics & Manufacturing Corridor",
    details:
      "Key NH-44 logistics, warehousing, and manufacturing pocket in Rai Sub-Tehsil serving Sonipat and NCR.",
  },
  {
    name: "Piou Maniyari",
    category: "Industrial Estate",
    tehsilOrZone: "Kundli–Narela Road Border Belt",
    details:
      "Border industrial and warehouse belt connecting Kundli with Narela along the Delhi–Haryana corridor.",
  },
  {
    name: "Sonipat ICD",
    category: "Industrial Estate",
    tehsilOrZone: "Barhi / Ganaur NH-44 Corridor",
    details:
      "Inland Container Depot export-import logistics hub near the Barhi and Ganaur industrial corridor.",
  },
  {
    name: "Sisana",
    category: "Industrial Estate",
    tehsilOrZone: "Kharkhoda / KMP Corridor",
    details:
      "Private land and CLU-based industrial pocket including KMP Expressway-adjacent sites in Kharkhoda block.",
  },
  {
    name: "Mohana",
    category: "Industrial Estate",
    tehsilOrZone: "Sonipat / KMP Corridor",
    details:
      "Private land and CLU-based industrial pocket including KMP-adjacent sites in Sonipat Tehsil.",
  },
];

// 2. Urban Sectors, Townships, Colonies, Mandis & Institutions
const HSVP_SECTORS = [
  "Sector 1",
  "Sector 2",
  "Sector 3",
  "Sector 6",
  "Sector 7 (incl. Part II)",
  "Sector 9",
  "Sector 12",
  "Sector 13",
  "Sector 14",
  "Sector 15 (incl. Part IV)",
  "Sector 16 (incl. Part I)",
  "Sector 19",
  "Sector 20",
  "Sector 22",
  "Sector 23",
  "Sector 26",
  "Sector 26A",
  "Sector 27",
  "Sector 33",
  "Sector 34",
  "Sector 35",
  "Sector 42",
  "Sector 53 (Kundli)",
  "Sector 56 (Kundli)",
  "Sector 57 (Kundli)",
  "Sector 58",
  "Sector 59 (Nangal Kalan)",
  "Sector 62/63",
];

const URBAN_SEEDS: RawPlaceSeed[] = [
  ...HSVP_SECTORS.map((sec) => ({
    name: sec,
    category: "Urban Sector & Locality" as const,
    tehsilOrZone: sec.includes("Kundli") || sec.includes("58") || sec.includes("59")
      ? "Sonipat–Kundli Urban Estate (HSVP)"
      : "Sonipat Urban Estate (HSVP)",
    details: `HSVP / Urban Estate residential and commercial sector (${sec}) under the Sonipat–Kundli Development Plan 2031.`,
  })),
  // Major Integrated Townships & Commercial Hubs
  {
    name: "TDI City Kundli",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Kundli, NH-44",
    details:
      "Major integrated residential and commercial township in Kundli including Emperor Square, Rodeo Drive, and TDI Mall.",
  },
  {
    name: "Mapsko City (Sector 27)",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Sector 27, Sonipat",
    details: "Integrated residential township in Sector 27, Sonipat with direct access to Model Town POPSK.",
  },
  {
    name: "Tuscan City (Sector 58)",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Sector 58, Kundli–Sonipat",
    details: "Integrated residential township in Sector 58 along the Sonipat–Kundli corridor.",
  },
  {
    name: "Siddharth Enclave (Sector 2)",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Sector 2, Sonipat",
    details: "Established residential enclave in Sector 2, Sonipat.",
  },
  {
    name: "Omaxe Plaza",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Sonipat Urban Hub",
    details: "Major commercial hub and business complex in Sonipat.",
  },
  {
    name: "Ansal Roman Court",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Kundli–Sonipat Corridor",
    details: "Integrated residential complex serving Kundli and southern Sonipat applicants.",
  },
  // Established City Colonies & Markets
  {
    name: "Model Town (8 Marla)",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Central Sonipat (Beside POPSK)",
    details:
      "Central Sonipat residential colony and market directly adjacent to the Post Office Passport Seva Kendra (POPSK) on Old DC Road.",
  },
  {
    name: "Ashok Nagar",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Central Sonipat",
    details: "Established residential colony in central Sonipat near Old DC Road and POPSK.",
  },
  {
    name: "Kacche Quarter",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Sonipat City",
    details: "Historic central market and residential locality in Sonipat city.",
  },
  {
    name: "Jeevan Nagar",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Sonipat City",
    details: "Established city residential locality in Sonipat.",
  },
  {
    name: "Mohanpura",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Sonipat City",
    details: "Established residential locality in Sonipat city.",
  },
  {
    name: "Prem Nagar",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Sonipat City",
    details: "Established residential locality in Sonipat city.",
  },
  {
    name: "Atlas Road",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Sonipat City",
    details: "Major city commercial and residential arterial road in Sonipat.",
  },
  {
    name: "M.C. Colony",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Sonipat City",
    details: "Municipal residential colony inside Sonipat city limits.",
  },
  {
    name: "Railway Quarters",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Sonipat Junction Area",
    details: "Residential quarters near Sonipat Railway Station with quick access to Model Town POPSK.",
  },
  {
    name: "Mayur Vihar (Gohana Road)",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Gohana Road, Sonipat",
    details: "Residential colony along Gohana Road in Sonipat city.",
  },
  {
    name: "Balmiki Basti",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Sonipat City",
    details: "Established city residential locality in Sonipat.",
  },
  {
    name: "Saipuram",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Sonipat City",
    details: "Established residential colony in Sonipat.",
  },
  {
    name: "Rathdhana / Friends Park",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Sonipat Urban Belt",
    details: "Residential locality encompassing Rathdhana Road and Friends Park in Sonipat.",
  },
  // Key Town Mandis (Anaj Mandis)
  {
    name: "Sonipat Anaj Mandi",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Sonipat Town",
    details: "Primary grain market and commercial trading hub in Sonipat town.",
  },
  {
    name: "Ganaur Anaj Mandi",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Ganaur Town",
    details: "Key agricultural grain market and trading hub in Ganaur.",
  },
  {
    name: "Gohana Anaj Mandi",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Gohana Town",
    details: "Key agricultural grain market and trading hub in Gohana.",
  },
  {
    name: "Kharkhoda Anaj Mandi",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Kharkhoda Town",
    details: "Key agricultural grain market and trading hub in Kharkhoda.",
  },
  // Notable Institutions & Special Zones
  {
    name: "CRPF Camp Khewra",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Khewra, Rai Sub-Tehsil",
    details: "Central Reserve Police Force camp and residential zone in Khewra near Rai.",
  },
  {
    name: "Rajiv Gandhi Education City",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Rai, Sector 35–38 Belt",
    details: "Major university and institutional education hub in Rai serving students and faculty.",
  },
  {
    name: "NIFTEM",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Kundli, Sector 56",
    details: "National Institute of Food Technology Entrepreneurship and Management campus in Kundli.",
  },
  {
    name: "BPSMV Khanpur Kalan",
    category: "Urban Sector & Locality",
    tehsilOrZone: "Khanpur Kalan Sub-Tehsil",
    details: "Bhagat Phool Singh Mahila Vishwavidyalaya university hub in Khanpur Kalan.",
  },
];

// 3. Both Nangal Villages (2)
const NANGAL_SEEDS: RawPlaceSeed[] = [
  {
    name: "Nangal Kalan (Sector 59, PIN 131023)",
    category: "Nangal Village",
    tehsilOrZone: "Rai Sub-Tehsil (Rai Block)",
    details:
      "Large revenue village in Rai Sub-Tehsil (Sector 59, PIN 131023) on the southern industrial corridor near Kundli and Rai.",
    preferredSlug: "nangal-kalan",
  },
  {
    name: "Nangal Khurd",
    category: "Nangal Village",
    tehsilOrZone: "Sonipat Tehsil",
    details:
      "Revenue village in Sonipat Tehsil located north-east of the city toward the Murthal / NH-44 belt.",
    preferredSlug: "nangal-khurd",
  },
];

// 4. All 6 Revenue Units (Complete Village Lists from PDF Pages 3-4)
const SONIPAT_TEHSIL_VILLAGES = [
  "Abbaspur (228)", "Abdulapur (94)", "Ahmadpur", "Asadpur (22)", "Badshahpur Machhri (178)",
  "Bagru (194)", "Baiyanpur Khurd", "Bakhtawarpur (18)", "Bandepur (part, OG)", "Banyapur / Bayyanpur (207) (CT)",
  "Baroli (24)", "Barwasni (202)", "Basaudi (25)", "Bhadana (190)", "Bhadi (146)",
  "Bhatana Jafrabad (176)", "Bhatgaon Dungran (197)", "Bhatgaon Malyan (196)", "Bhonwapur (211)", "Bindroli (213)",
  "Bohla (150)", "Chatia Aulia (165)", "Chatia Deva (153)", "Chhatehara Bahadurpur (229)", "Chitana (200)",
  "Devru (93)", "Dhaturi (100)", "Dheki (231)", "Dipalpur (28)", "Dodwah (148)",
  "Dubeta (145)", "Fatehpur (214)", "Fazilpur (81) (CT)", "Garhi Bala (223)", "Garhi Brahmnan",
  "Garhi Hakikat", "Garh Shahjanpur", "Guhna (184)", "Halalpur (235)", "Harsana Kalan (208)",
  "Harsana Khurd (209)", "Hasamabad (85)", "Hasanyarpur Tihara Kalan (195)", "Hassangarh (30)", "Hassanpur (99)",
  "Hullaheri (201)", "Jagdishpur (34)", "Jagdishpur (63)", "Jahari / Jawahri (part) (172)", "Jaji (179)",
  "Jamalpur Kalan", "Jamalpur Khurd", "Jatmalpur Lohari Tibba (180)", "Joshi Chohan (86)", "Juan (177)",
  "Juan II", "Kabirpur", "Kakroi (192)", "Kalupur", "Kami (95)",
  "Karewri (198)", "Khizarpur Jat Majra (199)", "Kilorad (175)", "Kishora (87)", "Kurar Ibrahimpur (92)",
  "Ladpur (212)", "Lehrara (part, OG)", "Liwan (65)", "Machhraula (21)", "Mahandipur (20)",
  "Mahipur (185)", "Mahlana (193)", "Mahra (157)", "Majri (128)", "Malha Majra (230)",
  "Malikpur (13)", "Mimarpur (12)", "Mohamdabad (222)", "Mohana (181)", "Moi (144)",
  "Mukimpur (27)", "Murshidpur (26)", "Murthal (91)", "Nahra (227)", "Nahri (232)",
  "Naina Tatarpur (151)", "Nandnaur (23)", "Nangal Khurd (89)", "Nasirpur Bangar (210)", "Nasirpur Khadar (15)",
  "Nisf Garhi Bakhtawarpur (19)", "Pinana (149)", "Qumaspur / Kamashpur (88)", "Rahmana (154)", "Raipur (84)",
  "Rathdhana (64)", "Rewali (90)", "Rohat (215)", "Rolad Latifpur (147)", "Salarpur Majra (182)",
  "Salimpur Turali (152)", "Salimsar Majra (186)", "Sandal Kalan (166)", "Sandal Kalan Niwada", "Sandal Khurd (167)",
  "Shadipur", "Shahpur Turak (83)", "Shahzadpur (168)", "Shahzanpur (82)", "Sitawali / Shatawli (155)",
  "Sonipat Patti Muslman", "Sonipat Patti Jatan", "Sultanpur", "Tajpur (14)", "Tajpur Tihara Khurd (191)",
  "Tanda (34)", "Tharia (169)", "Tharu (170)", "Tikola (16)", "Toki",
  "Uldaipur (171)", "Zainpur (17)",
];

const RAI_SUB_TEHSIL_VILLAGES = [
  "Akbarpur Barota (62)", "Asawarpur (71)", "Aterna (44)", "Aurangabad (38)", "Badkhalsa (41)",
  "Bad Malik (68) (CT)", "Bahalgarh (73)", "Bakipur (47)", "Basantpur (50)", "Bazidpur Saboli (57)",
  "Bhera (49)", "Dahisara (51)", "Ferozepur Khadar (70)", "Hansapur / Hassanpur (45)", "Jajal (33)",
  "Jakhauli (37)", "Janti Kalan (52)", "Janti Khurd (53)", "Jatheri (66)", "Jhundpur (34)",
  "Joshi Jat (75)", "Kharampur / Khurrampur (48)", "Khatkar (46)", "Kheri Mana Jat (61)", "Khewara (72)",
  "Kundli (55) (CT)", "Liwaspur (74)", "Manoli (35)", "Mirakpur (30)", "Munirpur (59)",
  "Nangal Kalan (43)", "Nathupur (56)", "Pabsra (36)", "Palra (29)", "Palri Kalan (32)",
  "Palri Khurd (31)", "Patla (40)", "Pritampura (67)", "Rai (69)", "Rasoi (42)",
  "Sersa (54)", "Sevali / Sewli (39)", "Shafiabad Kheri Manajat (60)", "Shafiabad Pana Paposhian (58)",
];

const GANAUR_TEHSIL_VILLAGES = [
  "Agwanpur (160)", "Ahulana (121)", "Atail (120)", "Bain (105)", "Bajana Kalan (126)",
  "Bajana Khurd (125)", "Balli Qutabpur (122)", "Baraut (106)", "Bari / Barhi (4)", "Bega (1)",
  "Bhakherpur (113)", "Bhanwar (136)", "Bharet (162)", "Bhighan / Bhagan (98)", "Bhogipur (161)",
  "Bhora Rasulpur (116)", "Bhuri (96)", "Bulandpur (132)", "Chandauli (8)", "Chirsami (112)",
  "Dabarpur (156)", "Datauli (110)", "Garhi Gulama (114)", "Garhi Kalan (114)", "Ghasauli (2)",
  "Gumar (139)", "Gyaspur (10)", "Jalalabad (137)", "Kailana (143)", "Kheri Gujjar (133)",
  "Kheri Taga (109)", "Khizarpur Ahir (138)", "Khubru (130)", "Lalheri (102)", "Larsauli (101)",
  "Machhrauli (140)", "Manak Majra (119)", "Miana (134)", "Mohammadpur Majra (129)", "Nayabans (131)",
  "Pabnera (9)", "Panchi Gujran (114)", "Panchi Jatan (164)", "Patti Barahmnan (111)", "Pipli Khera (5)",
  "Pirgarhi (1)", "Pogthala (124)", "Purkhas Dhiran (159)", "Purkhas Rathi (158)", "Rajlu (103)",
  "Rajpur (97)", "Ramnagar (6)", "Rasulpur (11)", "Sanpera (3)", "Sardhana (123)",
  "Shahpur Taga (108)", "Shamashpur (135)", "Sheikhupura (141)", "Siha Khera (142)", "Teha (107)",
  "Teori (127)", "Udesipur (163)", "Umedgarh (7)", "Zafarpur (115)",
];

const GOHANA_TEHSIL_VILLAGES = [
  "Ahmadpur Majra (27)", "Ahulana (10)", "Anwali (71)", "Bali / Bali Brahmnan (80)", "Banwasa (13)",
  "Baroda Mor (12)", "Baroda Thuthan (11)", "Barota (37)", "Bhainswal Kalan Bawala (67)", "Bhainswal Kalan Mithan (68)",
  "Bhainswan Khurd (83)", "Bhanderi (8)", "Bhawar (2)", "Bichpari (22)", "Bidhal (66)",
  "Bilbilan (72)", "Butana Khetlan (20)", "Butana Kundu (21)", "Chhapra (6)", "Chhatehara (25)",
  "Chhichhrana (88)", "Dhanana Aladadpur (5)", "Gangana (19)", "Gangesar (29)", "Garhi Sarai Namdar Khan (38)",
  "Garhi Ujale Khan (39)", "Gharwal (3)", "Gharwal Pana Tihai (3)", "Giwana (74)", "Gohana (rural, part) (32)",
  "Gudha (part) (33)", "Ishapur Kheri (16)", "Jagsi Sehrawat (23)", "Jasrana (73)", "Jauli (61)",
  "Kailana Taluka Mahmudpur (43)", "Kathura (89)", "Katwal (69)", "Kehlpa / Kahalpa (7)", "Khandrai (part) (30)",
  "Khanpur Khurd (31)", "Kheri Damkan (63)", "Kohla (14)", "Lath (65)", "Madina (9)",
  "Mahmudpur (28)", "Mahra (35)", "Matand (24)", "Mirzapur Kheri (87)", "Moi Hooda (79)",
  "Nagar (36)", "Nayat / Niat (62)", "Nizampur (1)", "Nuran Khera (15)", "Puthi (82)",
  "Rabhra (81)", "Ranakheri (18)", "Rindhana (4)", "Rindhana Jisrthan Pana (4)", "Riwara (70)",
  "Rukhi (84)", "Rukhi Pana (84)", "Sikanderpur Majra (64)", "Siwanka (26)", "Thaska (34)",
  "Tihar (183)",
];

const KHANPUR_KALAN_VILLAGES = [
  "Badhoti Khas (49)", "Bhadauti Taluka Busana (48)", "Bhadauti Taluka Mundlana (47)", "Busana (46)", "Chidana (52)",
  "Dhurana (51)", "Gamri / Ganwari (40)", "Jawahra (50)", "Kailana Khas (42)", "Kakana Bhadri / Bahadari (57)",
  "Kasanda (58)", "Kasandi (59)", "Khanpur Kalan (56)", "Mundlana (45)", "Patti Kailana Taluka Khanpur Kalan (41)",
  "Saragthal (60)", "Sarsadh (44)", "Shamri Buran (53)", "Shamri Lochab Barren / Bairan (54)", "Shamri Sisan (55)",
];

const KHARKHODA_TEHSIL_VILLAGES = [
  "Anandpur (219)", "Ashrafpur Matindu (25r)", "Barona (22r)", "Bidhlan (6r)", "Chhanauli / Chhinauli (24r)",
  "Farmana (2r)", "Ferozepur / Firozpur Bangar (237)", "Garhi Sisana (27r)", "Gopalpur (13r)", "Gorar (52r)",
  "Jataula (236)", "Jharont / Jharaut (218)", "Jharonti / Jharauti (217)", "Jinjholi / Jhinjauli (234)", "Kanwali (216)",
  "Katlupur (233)", "Khanda (9r)", "Kheri Dahiya (189)", "Khurampur (21r)", "Kirauli / Karhouli (16r)",
  "Kundal (241)", "Mandaura (225)", "Mandauri (226)", "Maujam Nagar / Muzzam Nagar (3r)", "Nakloi (187)",
  "Nasirpur Cholka (8r)", "Nirthan (188)", "Nizampur Khurd (238)", "Nizampur Majra (1r)", "Pahladpur (15r)",
  "Pai (20r)", "Pipli (12r)", "Rampur (240)", "Ridhau / Ridhad (4r)", "Rohna (23)",
  "Saidpur (239)", "Sehri (7r)", "Silana (5r)", "Sisana (26r)", "Sohti / Sahoti (14r)",
  "Thana Kalan (220)", "Thana Khurd (221)", "Turakpur (224)",
];

function makeVillageSeeds(
  entries: string[],
  tehsilOrZone: string
): RawPlaceSeed[] {
  return entries.map((entry) => {
    const cleanName = entry.replace(/\s*\([^)]*\)/g, "").trim();
    const hadbastMatch = entry.match(/\(([^)]+)\)/);
    const hadbastNote = hadbastMatch ? ` (Directory entry: ${entry})` : "";
    return {
      name: cleanName,
      category: "Tehsil Village" as const,
      tehsilOrZone,
      details: `Revenue village / population area under ${tehsilOrZone}, Sonipat District${hadbastNote}.`,
      preferredSlug: entry,
    };
  });
}

export const SONIPAT_PLACES: SonipatPlace[] = buildUniquePlaces([
  ...INDUSTRIAL_SEEDS,
  ...URBAN_SEEDS,
  ...NANGAL_SEEDS,
  ...makeVillageSeeds(SONIPAT_TEHSIL_VILLAGES, "Sonipat Tehsil"),
  ...makeVillageSeeds(RAI_SUB_TEHSIL_VILLAGES, "Rai Sub-Tehsil"),
  ...makeVillageSeeds(GANAUR_TEHSIL_VILLAGES, "Ganaur Tehsil"),
  ...makeVillageSeeds(GOHANA_TEHSIL_VILLAGES, "Gohana Tehsil"),
  ...makeVillageSeeds(KHANPUR_KALAN_VILLAGES, "Khanpur Kalan Sub-Tehsil"),
  ...makeVillageSeeds(KHARKHODA_TEHSIL_VILLAGES, "Kharkhoda Tehsil"),
]);

export const SONIPAT_PLACES_BY_SLUG: Record<string, SonipatPlace> =
  Object.fromEntries(SONIPAT_PLACES.map((p) => [p.slug, p]));

export interface SonipatFaqItem {
  q: string;
  a: string;
}

export const DEFAULT_SONIPAT_FAQS: SonipatFaqItem[] = [
  {
    q: "Where is your office located relative to the Sonipat POPSK?",
    a: "Our Sonipat headquarters is located at Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001. You can walk in directly for file checking, affidavits, or appointment guidance.",
  },
  {
    q: "How fast can I get a Tatkaal passport in Sonipat?",
    a: "Under the Tatkaal scheme, once your 3-of-13 MEA documents are verified and your PSK slot (such as PSK Jhandewalan, PSK Shalimar Place, or PSK Ambala) is completed, dispatch typically takes 1 to 3 working days.",
  },
  {
    q: "Do you assist applicants from HUDA Sectors, Kundli, Murthal, and Rai?",
    a: "Yes. We serve all central HUDA sectors (12, 13, 14, 15, 23, 7, 8, 26, 27), Model Town, Adarsh Nagar, as well as Murthal, Bahalgarh, Gohana Road, Rohtak Road, Rajiv Gandhi Education City (Sectors 33–35), Rai, Kundli/TDI City, and Ganaur.",
  },
  {
    q: "Can I get my documents verified on WhatsApp before visiting the office?",
    a: "Yes! Send clear photos of your Aadhaar, PAN, and 10th certificate or old passport on WhatsApp (+91-70829-42901). Our Sonipat desk audits every detail for mismatches before you visit the POPSK or our Model Town office.",
  },
];

export const REVENUE_UNIT_COUNTS = {
  sonipatTehsil: SONIPAT_TEHSIL_VILLAGES.length,
  raiSubTehsil: RAI_SUB_TEHSIL_VILLAGES.length,
  ganaurTehsil: GANAUR_TEHSIL_VILLAGES.length,
  gohanaTehsil: GOHANA_TEHSIL_VILLAGES.length,
  khanpurKalanSubTehsil: KHANPUR_KALAN_VILLAGES.length,
  kharkhodaTehsil: KHARKHODA_TEHSIL_VILLAGES.length,
};
