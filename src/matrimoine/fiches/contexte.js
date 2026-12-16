// Contexte historique de chaque héroïne (FR / EN) et niveau de fiabilité du récit
// statut : "etabli" = faits documentés · "mixte" = faits documentés et tradition orale · "oral" = récit transmis oralement

export const STATUT = {
  pokou: "oral",
  kahina: "mixte",
  amina: "mixte",
  sarraounia: "mixte",
  yennenga: "oral",
  nandi: "mixte",
  hangbe: "mixte",
  saba: "legende",
};

export const STATUT_LABEL = {
  etabli: { fr: "📜 Faits historiques documentés", en: "📜 Documented historical facts" },
  mixte: { fr: "📜🗣️ Faits historiques et tradition orale", en: "📜🗣️ Historical facts and oral tradition" },
  oral: { fr: "🗣️ Récit de la tradition orale", en: "🗣️ Story from oral tradition" },
  legende: { fr: "📖 Légende et textes religieux", en: "📖 Legend and religious texts" },
};

export const CONTEXTE = {
  fr: {
    // Souveraines
    nzinga: "Au XVIIe siècle, les Portugais, installés à Luanda depuis 1575, veulent contrôler l'intérieur de l'Angola pour y capturer des esclaves envoyés au Brésil. Les royaumes du Ndongo et du Matamba sont en première ligne.",
    taytu: "À la fin du XIXe siècle, les pays européens se partagent l'Afrique, notamment lors de la conférence de Berlin (1884-1885). L'Italie, déjà installée en Érythrée, veut faire de l'Éthiopie son protectorat.",
    hatchepsout: "Il y a environ 3 500 ans, l'Égypte du Nouvel Empire est l'une des plus grandes puissances du monde. Le pharaon est vu comme l'intermédiaire entre les dieux et les humains, un rôle presque toujours tenu par des hommes.",
    ndate: "Au XIXe siècle, la France fait de Saint-Louis, à l'embouchure du fleuve Sénégal, sa base pour avancer vers l'intérieur des terres. Le Waalo, tout proche, subit aussi les raids venus du nord et les rivalités entre familles royales.",
    ellen: "Le Liberia, fondé au XIXe siècle par d'anciens esclaves venus des États-Unis, a connu entre 1989 et 2003 deux guerres civiles qui ont fait environ 250 000 morts et détruit écoles, routes et hôpitaux.",
    joyce_banda: "Indépendant depuis 1964, le Malawi a vécu trente ans sous un parti unique avant le retour du multipartisme en 1994. C'est l'un des pays les plus pauvres du monde, où beaucoup de filles quittent l'école tôt et se marient jeunes.",
    okonjo_iweala: "De 1967 à 1970, la guerre du Biafra oppose le gouvernement nigérian à la région du sud-est, qui a proclamé son indépendance. Le blocus provoque une terrible famine. Le Nigeria deviendra ensuite l'une des premières économies d'Afrique, mais très endetté.",
    sahle_work: "L'Éthiopie, le seul pays africain à ne jamais avoir été colonisé durablement, a connu l'empire, puis le régime militaire du Derg (1974-1991), puis une république fédérale. Le président y a surtout un rôle de représentation : le pouvoir est entre les mains du Premier ministre.",

    // Résistantes
    yaa: "Au XIXe siècle, l'empire ashanti, riche en or, est l'un des États les plus puissants d'Afrique de l'Ouest. Les Britanniques, installés sur la côte, l'affrontent dans plusieurs guerres et finissent par l'annexer à leur colonie de Côte-de-l'Or.",
    sarraounia: "En 1899, la France envoie des colonnes militaires vers le lac Tchad pour relier ses colonies. La mission Voulet-Chanoine se distingue par une violence extrême contre les villages, au point de faire scandale jusqu'en France.",
    kahina: "Au VIIe siècle, les armées arabes omeyyades, parties d'Arabie, conquièrent l'Afrique du Nord en quelques décennies. Les peuples berbères (amazighs) de la région résistent pendant des années avant d'être intégrés au nouvel empire.",
    lalla: "La France conquiert l'Algérie à partir de 1830. Pendant plus de vingt ans, des résistances éclatent partout, comme celle de l'émir Abdelkader. La Kabylie, région de montagnes, est l'une des dernières à tomber.",
    djamila: "Après 130 ans de colonisation, les Algériens musulmans n'ont pas les mêmes droits que les colons européens. En 1954, le FLN lance la guerre d'indépendance, qui dure jusqu'en 1962 et fait des centaines de milliers de morts.",
    muthoni: "Au Kenya colonial, les Britanniques réservent les meilleures terres du centre du pays, les « White Highlands », aux colons blancs. Dans les années 1950, les combattants Mau Mau se soulèvent. La répression est très dure : des dizaines de milliers de Kényans sont enfermés dans des camps.",
    amina: "Au XVIe siècle, le nord de l'actuel Nigeria compte plusieurs cités-États haoussa, comme Kano, Katsina et Zazzau. Elles sont reliées par le commerce transsaharien du sel, de l'or, du cuir et des tissus.",
    zohra_drif: "Pendant la guerre d'Algérie, la bataille d'Alger (1956-1957) oppose le FLN aux parachutistes français. L'armée française y pratique la torture à grande échelle, et les attentats font des victimes des deux côtés.",

    // Gardiennes
    pokou: "Au début du XVIIIe siècle, l'empire ashanti s'agrandit sous le roi Osei Tutu. À sa mort, les querelles pour le trône poussent plusieurs groupes akan à migrer vers l'ouest, sur le territoire de l'actuelle Côte d'Ivoire.",
    aline: "Pendant la Seconde Guerre mondiale, l'administration coloniale française exige des paysans africains du riz, du bétail et des hommes pour soutenir l'effort de guerre. En Casamance, ces réquisitions menacent la survie des familles diola.",
    nehanda: "À la fin du XIXe siècle, Cecil Rhodes et sa British South Africa Company s'emparent des terres situées entre le Limpopo et le Zambèze, qui prendront le nom de Rhodésie. Les Shona et les Ndébélé y perdent leurs terres et leur bétail.",
    kimpa: "Le royaume du Kongo, devenu chrétien à la fin du XVe siècle, entretient des relations avec le Portugal. Mais après la bataille de Mbwila (1665), il éclate en factions rivales, et la traite des esclaves ravage le pays.",
    wangari: "Après l'indépendance du Kenya en 1963, les forêts sont massivement coupées pour l'agriculture et le bois. De 1978 à 2002, le pays vit sous le pouvoir de Daniel arap Moi, qui tolère mal les critiques.",
    lolosoli: "Chez les Samburu, peuple d'éleveurs du nord du Kenya, les femmes ne peuvent traditionnellement posséder ni terre ni bétail. Les mariages précoces, l'excision et les violences restent fréquents, et peu de filles vont à l'école.",
    aicha_chenna: "Au Maroc, avoir un enfant hors mariage a longtemps été puni par la loi et très mal vu. Les mères célibataires étaient souvent rejetées par leur famille, et leurs enfants avaient du mal à obtenir des papiers. La réforme du Code de la famille, en 2004, a renforcé certains droits des femmes.",

    // Mobilisatrices
    marie_kore: "Après la Seconde Guerre mondiale, le Rassemblement démocratique africain (RDA), fondé en 1946 et représenté en Côte d'Ivoire par le PDCI de Félix Houphouët-Boigny, conteste le pouvoir colonial. En 1949, l'administration française arrête de nombreux militants.",
    funmilayo: "Dans le Nigeria colonial, les Britanniques gouvernent en s'appuyant sur les rois locaux. À Abeokuta, les femmes du marché, très nombreuses, paient de lourds impôts sans avoir le droit de vote ni leur mot à dire dans les décisions.",
    bibi_titi: "Ancienne colonie allemande, le Tanganyika passe sous administration britannique après la Première Guerre mondiale. En 1954, Julius Nyerere fonde la TANU pour réclamer l'indépendance, obtenue sans guerre en 1961.",
    huda: "Au début du XXe siècle, l'Égypte est sous occupation britannique. Dans les familles aisées, les femmes vivent souvent à l'écart, sans accès à l'école ni à la vie publique. En 1919, une révolution nationaliste éclate.",
    aoua: "Dans les années 1930 à 1950, le Soudan français (actuel Mali) fait partie de l'Afrique-Occidentale française. Très peu de filles vont à l'école, et beaucoup de mères et de bébés meurent pendant l'accouchement.",
    leymah: "Les deux guerres civiles du Liberia (1989-2003) ont été marquées par l'enrôlement d'enfants soldats et par des violences massives contre les femmes. Le chef de guerre Charles Taylor, devenu président, est au cœur du conflit.",
    graca: "Le Mozambique reste une colonie portugaise jusqu'en 1975, après dix ans de guerre de libération menée par le FRELIMO. À l'indépendance, plus de 90 % des habitants ne savent ni lire ni écrire. Une guerre civile suit jusqu'en 1992.",
    gambo_sawaba: "Dans le Nigeria colonial, le Nord, majoritairement musulman, est gouverné à travers les émirs. Les femmes du Sud obtiennent le droit de vote dans les années 1950, mais celles du Nord en restent privées pendant encore une vingtaine d'années.",

    // Voix libres
    mariama: "Le Sénégal devient indépendant en 1960. Dans les années 1970, la société change vite, mais la polygamie, les mariages arrangés et le poids des castes pèsent encore sur la vie des femmes.",
    makeba: "De 1948 au début des années 1990, l'Afrique du Sud applique l'apartheid : les Noirs sont séparés des Blancs dans les quartiers, les écoles et les transports, et privés de droits politiques. Beaucoup d'opposants sont emprisonnés ou forcés à l'exil.",
    chimamanda: "Le Nigeria, pays le plus peuplé d'Afrique, garde la mémoire douloureuse de la guerre du Biafra (1967-1970), qui a durement touché le peuple igbo. Au XXIe siècle, une nouvelle génération d'écrivains africains se fait connaître dans le monde entier.",
    nawal: "Au XXe siècle en Égypte, l'excision touche la grande majorité des filles et le sujet est tabou. Sous les présidents Nasser, Sadate puis Moubarak, critiquer le pouvoir ou les autorités religieuses peut mener en prison.",
    awa: "Dans les années 1970, le féminisme se développe en Europe et en Amérique, mais les femmes africaines y sont rarement écoutées. L'excision et les mariages forcés restent des sujets dont on parle très peu en public.",
    mabel_dove: "La Côte-de-l'Or (actuel Ghana) est une colonie britannique. Dans les années 1950, Kwame Nkrumah et son parti mènent le pays vers l'indépendance, obtenue en 1957 : le Ghana est le premier pays d'Afrique de l'Ouest à devenir indépendant.",
    angelique_kidjo: "De 1972 à 1990, le Bénin vit sous le régime militaire marxiste-léniniste de Mathieu Kérékou, où la liberté d'expression est limitée. En 1990, une conférence nationale ouvre la voie à la démocratie.",

    // Savantes
    fatou_sow: "Après les indépendances des années 1960, les universités africaines se développent. Mais la recherche reste dominée par les hommes, et la vie des femmes y est rarement étudiée.",
    tawhida: "La Tunisie est un protectorat français de 1881 à 1956. Au début du XXe siècle, très peu de filles musulmanes poursuivent des études, et aucune Tunisienne n'exerce encore la médecine.",
    aminata: "Dans les années 1980 et 1990, beaucoup de pays africains très endettés doivent appliquer des « plans d'ajustement structurel » demandés par le FMI et la Banque mondiale : baisse des dépenses publiques, privatisations et recul des services sociaux.",
    maxeke: "À la fin du XIXe siècle, la découverte de diamants et d'or en Afrique du Sud attire des milliers d'Européens. Des lois de plus en plus dures limitent les droits, les terres et les déplacements des Noirs.",
    fatima_mernissi: "Le Maroc est un protectorat français de 1912 à 1956. Dans les grandes familles traditionnelles de Fès, les femmes vivent souvent dans la maison familiale sans pouvoir sortir librement. Les nationalistes ouvrent alors des écoles, y compris pour les filles.",
    casely_hayford: "Freetown, en Sierra Leone, a été fondée à la fin du XVIIIe siècle pour accueillir des esclaves libérés. Leurs descendants, les Krio, forment une élite instruite, mais l'école des filles sert surtout à en faire de « bonnes épouses ».",
    dagri_diabate: "Après l'indépendance de 1960, la Côte d'Ivoire de Félix Houphouët-Boigny connaît une forte croissance, surnommée le « miracle ivoirien ». Les femmes restent pourtant rares à l'université et aux postes de pouvoir. Le multipartisme revient en 1990.",
    yennenga: "Au nord du Ghana actuel, le royaume de Dagbon est dirigé par des chefs guerriers. L'histoire de Yennenga vient de la tradition orale mossi, qui la situe selon les versions entre le XIe et le XVe siècle.",
    nandi: "À la fin du XVIIIe siècle, au sud-est de l'Afrique, de nombreux clans nguni vivent côte à côte et se disputent terres et troupeaux. Les Zoulous ne forment alors qu'un petit clan.",
    ranavalona: "À la fin du XIXe siècle, le royaume merina contrôle une grande partie de Madagascar depuis Antananarivo. La France, déjà installée dans l'océan Indien, veut faire de l'île une colonie.",
    hangbe: "Au début du XVIIIe siècle, le royaume du Dahomey, gouverné depuis Abomey, s'agrandit par la guerre face à ses voisins. Ce que l'on sait de cette période vient en grande partie de la tradition orale.",
    saba: "Il y a environ 3 000 ans, le royaume de Saba, au sud de la péninsule Arabique (Yémen actuel), s'enrichit grâce au commerce de l'encens et des épices. L'Éthiopie, de l'autre côté de la mer Rouge, a des liens très anciens avec cette région.",
    muhumusa: "Au début du XXe siècle, la région des Grands Lacs est partagée entre colons allemands et britanniques. Au Rwanda, le roi Musinga s'appuie sur les Allemands, et beaucoup d'habitants se tournent vers le culte de Nyabingi.",
  },

  en: {
    nzinga: "In the 17th century, the Portuguese, based in Luanda since 1575, wanted to control the Angolan interior to capture people and ship them as slaves to Brazil. The kingdoms of Ndongo and Matamba were on the front line.",
    taytu: "At the end of the 19th century, European countries were carving up Africa, notably at the Berlin Conference (1884-1885). Italy, already established in Eritrea, wanted to make Ethiopia its protectorate.",
    hatchepsout: "About 3,500 years ago, New Kingdom Egypt was one of the greatest powers in the world. The pharaoh was seen as the link between the gods and humans, a role almost always held by men.",
    ndate: "In the 19th century, France used Saint-Louis, at the mouth of the Senegal River, as its base to push inland. Nearby Waalo also suffered raids from the north and rivalries between royal families.",
    ellen: "Liberia, founded in the 19th century by formerly enslaved people from the United States, went through two civil wars between 1989 and 2003 that killed around 250,000 people and destroyed schools, roads and hospitals.",
    joyce_banda: "Independent since 1964, Malawi lived for thirty years under a one-party state before multiparty politics returned in 1994. It is one of the poorest countries in the world, where many girls leave school early and marry young.",
    okonjo_iweala: "From 1967 to 1970, the Biafran war pitted Nigeria's government against the south-eastern region that had declared independence. The blockade caused a terrible famine. Nigeria later became one of Africa's largest economies, but heavily in debt.",
    sahle_work: "Ethiopia, the only African country never colonised for long, went from empire to the Derg military regime (1974-1991) and then to a federal republic. The president's role is mainly ceremonial: power lies with the prime minister.",

    yaa: "In the 19th century, the gold-rich Asante empire was one of the most powerful states in West Africa. The British, based on the coast, fought it in several wars and eventually annexed it to their Gold Coast colony.",
    sarraounia: "In 1899, France sent military columns towards Lake Chad to link up its colonies. The Voulet-Chanoine mission stood out for its extreme violence against villages, causing a scandal even in France.",
    kahina: "In the 7th century, the Umayyad Arab armies, setting out from Arabia, conquered North Africa within a few decades. The region's Berber (Amazigh) peoples resisted for years before being absorbed into the new empire.",
    lalla: "France began conquering Algeria in 1830. For more than twenty years, resistance broke out everywhere, such as that led by Emir Abdelkader. Mountainous Kabylia was one of the last regions to fall.",
    djamila: "After 130 years of colonisation, Muslim Algerians did not have the same rights as European settlers. In 1954, the FLN launched the war of independence, which lasted until 1962 and killed hundreds of thousands of people.",
    muthoni: "In colonial Kenya, the British reserved the best land in the centre of the country, the \"White Highlands\", for white settlers. In the 1950s, Mau Mau fighters rose up. The repression was brutal: tens of thousands of Kenyans were held in camps.",
    amina: "In the 16th century, what is now northern Nigeria was home to several Hausa city-states, such as Kano, Katsina and Zazzau. They were linked by trans-Saharan trade in salt, gold, leather and cloth.",
    zohra_drif: "During the Algerian war, the Battle of Algiers (1956-1957) pitted the FLN against French paratroopers. The French army used torture on a large scale, and bombings killed people on both sides.",

    pokou: "In the early 18th century, the Asante empire expanded under King Osei Tutu. After his death, quarrels over the throne pushed several Akan groups to migrate west, into what is now Côte d'Ivoire.",
    aline: "During the Second World War, the French colonial administration demanded rice, cattle and men from African farmers to support the war effort. In Casamance, these requisitions threatened the survival of Diola families.",
    nehanda: "At the end of the 19th century, Cecil Rhodes and his British South Africa Company seized the land between the Limpopo and the Zambezi, which became Rhodesia. The Shona and the Ndebele lost their land and cattle.",
    kimpa: "The Kingdom of Kongo, Christian since the late 15th century, had ties with Portugal. But after the Battle of Mbwila (1665), it split into rival factions, and the slave trade devastated the country.",
    wangari: "After Kenya's independence in 1963, forests were cut down on a massive scale for farming and timber. From 1978 to 2002, the country was ruled by Daniel arap Moi, who did not tolerate criticism well.",
    lolosoli: "Among the Samburu, a herding people in northern Kenya, women traditionally could not own land or cattle. Early marriage, FGM and violence remain common, and few girls go to school.",
    aicha_chenna: "In Morocco, having a child outside marriage was long punishable by law and strongly frowned upon. Single mothers were often rejected by their families, and their children struggled to get official papers. The 2004 reform of the Family Code strengthened some of women's rights.",

    marie_kore: "After the Second World War, the African Democratic Rally (RDA), founded in 1946 and represented in Côte d'Ivoire by Félix Houphouët-Boigny's PDCI, challenged colonial rule. In 1949, the French administration arrested many activists.",
    funmilayo: "In colonial Nigeria, the British ruled through local kings. In Abeokuta, the many market women paid heavy taxes without the right to vote or any say in decisions.",
    bibi_titi: "A former German colony, Tanganyika came under British administration after the First World War. In 1954, Julius Nyerere founded TANU to demand independence, which was won without war in 1961.",
    huda: "In the early 20th century, Egypt was under British occupation. In wealthy families, women often lived apart, with no access to school or public life. In 1919, a nationalist revolution broke out.",
    aoua: "From the 1930s to the 1950s, French Sudan (today's Mali) was part of French West Africa. Very few girls went to school, and many mothers and babies died in childbirth.",
    leymah: "Liberia's two civil wars (1989-2003) were marked by the use of child soldiers and massive violence against women. Warlord Charles Taylor, who became president, was at the heart of the conflict.",
    graca: "Mozambique remained a Portuguese colony until 1975, after ten years of liberation war led by FRELIMO. At independence, more than 90% of the population could not read or write. A civil war followed until 1992.",
    gambo_sawaba: "In colonial Nigeria, the mostly Muslim North was governed through the emirs. Women in the South won the vote in the 1950s, but women in the North were denied it for about twenty more years.",

    mariama: "Senegal became independent in 1960. In the 1970s, society was changing fast, but polygamy, arranged marriages and caste still weighed heavily on women's lives.",
    makeba: "From 1948 to the early 1990s, South Africa enforced apartheid: Black people were separated from white people in neighbourhoods, schools and transport, and denied political rights. Many opponents were jailed or forced into exile.",
    chimamanda: "Nigeria, Africa's most populous country, still carries the painful memory of the Biafran war (1967-1970), which hit the Igbo people hard. In the 21st century, a new generation of African writers became known around the world.",
    nawal: "In 20th-century Egypt, FGM affected the great majority of girls and the subject was taboo. Under Presidents Nasser, Sadat and then Mubarak, criticising the government or religious authorities could lead to prison.",
    awa: "In the 1970s, feminism was growing in Europe and America, but African women were rarely listened to. FGM and forced marriage were subjects hardly ever discussed in public.",
    mabel_dove: "The Gold Coast (today's Ghana) was a British colony. In the 1950s, Kwame Nkrumah and his party led the country to independence, won in 1957: Ghana was the first country in West Africa to become independent.",
    angelique_kidjo: "From 1972 to 1990, Benin lived under Mathieu Kérékou's Marxist-Leninist military regime, where freedom of expression was limited. In 1990, a national conference opened the way to democracy.",

    fatou_sow: "After independence in the 1960s, African universities grew. But research remained dominated by men, and women's lives were rarely studied.",
    tawhida: "Tunisia was a French protectorate from 1881 to 1956. In the early 20th century, very few Muslim girls continued their studies, and no Tunisian woman yet practised medicine.",
    aminata: "In the 1980s and 1990s, many heavily indebted African countries had to apply \"structural adjustment programmes\" required by the IMF and the World Bank: lower public spending, privatisation and cuts to social services.",
    maxeke: "At the end of the 19th century, the discovery of diamonds and gold in South Africa drew thousands of Europeans. Increasingly harsh laws restricted Black people's rights, land and movement.",
    fatima_mernissi: "Morocco was a French protectorate from 1912 to 1956. In the great traditional families of Fez, women often lived in the family home without being free to go out. Nationalists then opened schools, including for girls.",
    casely_hayford: "Freetown, in Sierra Leone, was founded in the late 18th century to take in freed slaves. Their descendants, the Krio, formed an educated elite, but girls' schooling mainly aimed to make them \"good wives\".",
    dagri_diabate: "After independence in 1960, Félix Houphouët-Boigny's Côte d'Ivoire enjoyed strong growth, nicknamed the \"Ivorian miracle\". Yet women remained rare at university and in positions of power. Multiparty politics returned in 1990.",
    yennenga: "In what is now northern Ghana, the kingdom of Dagbon is ruled by warrior chiefs. Yennenga's story comes from Mossi oral tradition, which places her, depending on the version, between the 11th and 15th centuries.",
    nandi: "In the late 18th century, in south-eastern Africa, many Nguni clans live side by side and compete for land and cattle. The Zulu are then only a small clan.",
    ranavalona: "In the late 19th century, the Merina kingdom controls much of Madagascar from Antananarivo. France, already present in the Indian Ocean, wants to turn the island into a colony.",
    hangbe: "In the early 18th century, the kingdom of Dahomey, ruled from Abomey, grows through war against its neighbours. Much of what we know about this period comes from oral tradition.",
    saba: "About 3,000 years ago, the kingdom of Saba, in the south of the Arabian Peninsula (today's Yemen), grows rich from the trade in incense and spices. Ethiopia, across the Red Sea, has very old ties with this region.",
    muhumusa: "In the early 20th century, the Great Lakes region is divided between German and British colonisers. In Rwanda, King Musinga relies on the Germans, and many people turn to the cult of Nyabingi.",
  },
};
