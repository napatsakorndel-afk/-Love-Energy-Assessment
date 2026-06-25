// Questions dataset mapping options to:
// A = Agape (ผืนดิน / Earth)
// B = Storge (ต้นไม้ / Tree)
// C = Ludus (สายลม / Wind)
// D = Eros (ดวงตะวัน / Sun)
const questions = [
    {
        id: 1,
        text: "เมื่อเธอตื่นขึ้นมาท่ามกลางผืนป่าธรรมชาติยามเช้าตรู่ สิ่งแรกที่โอบกอดและทำให้หัวใจของเธอรู้สึกอบอุ่นขึ้นมาทันทีคืออะไร?",
        choices: [
            { text: "สัมผัสของผืนดินนุ่มและต้นหญ้าชุ่มน้ำค้างใต้ฝ่าเท้า ที่พร้อมรองรับน้ำหนักตัวของเธออย่างอ่อนโยน", group: "A" },
            { text: "ร่มเงาของกิ่งก้านใบจากต้นไม้ใหญ่ ที่ช่วยบังสายลมหนาวและให้ความรู้สึกปลอดภัยเหมือนบ้าน", group: "B" },
            { text: "สายลมเช้าที่พัดโชยเข้ามาเบาๆ หอบเอาอิสรภาพและกลิ่นอายของฤดูกาลใหม่มาให้สัมผัส", group: "C" },
            { text: "แสงแรกของดวงตะวันส่องทะลุสายหมอกลงมา ปลุกพลังชีวิตในกายให้ตื่นตัวและมีชีวิตชีวา", group: "D" }
        ]
    },
    {
        id: 2,
        text: "หากเธอพบต้นกล้าเล็กๆ ต้นหนึ่งที่กำลังงอกขึ้นมาท่ามกลางทางเดิน เธออยากจะดูแลและประคับประคองชีวิตเล็กๆ นี้อย่างไร?",
        choices: [
            { text: "ยอมแบ่งปันแร่ธาตุและผืนดินรอบตัว คอยอุ้มชูและปกป้องมันไว้ในอ้อมกอดของผืนดินอย่างเงียบๆ เสมอ", group: "A" },
            { text: "คอยรดน้ำพรวนดินทีละนิด เติบโตไปพร้อมๆ กัน เหมือนเพื่อนสนิทที่คอยอยู่เคียงข้างในทุกฤดูกาล", group: "B" },
            { text: "ปล่อยให้สายลมพัดพามันไปเรียนรู้โลกกว้าง ให้อิสระกับมันในการเลือกที่จะเบ่งบานในแบบของตัวเอง", group: "C" },
            { text: "สาดแสงแดดที่อบอุ่นและสว่างไสวที่สุด เพื่อกระตุ้นให้มันเติบโตอย่างรวดเร็วและเปล่งประกายสีสันงดงาม", group: "D" }
        ]
    },
    {
        id: 3,
        text: "เมื่อมีพายุฝนฟ้าคะนองพัดเข้ามาในผืนป่าอย่างกะทันหัน เธอคิดว่าพลังธรรมชาติในตัวเธอจะทำอย่างไร?",
        choices: [
            { text: "กลายเป็นผืนดินที่คอยดูดซับหยาดฝนและโอบอุ้มสิ่งมีชีวิตตัวน้อยให้อบอุ่นปลอดภัย แม้ตัวเองต้องเปียกปอน", group: "A" },
            { text: "แผ่กิ่งก้านและหยั่งรากลึกให้มั่นคง ยืนหยัดเคียงข้างต้นไม้ต้นอื่นๆ เพื่อต้านทานพายุไปด้วยกัน", group: "B" },
            { text: "พริ้วไหวไปตามจังหวะของพายุ ลื่นไหลและเป็นอิสระไปกับกระแสลมโดยไม่ฝืนธรรมชาติ", group: "C" },
            { text: "รวบรวมแสงสว่างและไออุ่นไว้ในใจ เฝ้ารอจังหวะสาดแสงเพื่อขับไล่ความมืดมนและเติมพลังให้ผืนป่าอีกครั้ง", group: "D" }
        ]
    },
    {
        id: 4,
        text: "ในคืนที่ป่าตกอยู่ในความมืดมิดและไร้แสงดาว สิ่งใดที่ช่วยนำทางและทำให้เธอรู้สึกอุ่นใจที่สุดในระหว่างเดินทาง?",
        choices: [
            { text: "ความรู้สึกมั่นคงของผืนแผ่นดินใต้เท้า ที่บอกว่าเธอไม่ได้โดดเดี่ยวและจะไม่ล้มลง", group: "A" },
            { text: "การเดินทางเคียงคู่ไปกับเพื่อนร่วมทางที่คุ้นเคย คอยจับมือและประคองกันไปช้าๆ ตลอดเส้นทาง", group: "B" },
            { text: "เสียงหวีดหวิวของสายลมที่คอยพัดผ่าน กระซิบบอกว่ายังมีหนทางใหม่ๆ และอิสรภาพรออยู่ข้างหน้า", group: "C" },
            { text: "ดวงตะวันดวงเล็กๆ ที่จุดประกายขึ้นในหัวใจของเธอเอง สว่างไสวและเต็มไปด้วยแพสชันที่จะก้าวต่อไป", group: "D" }
        ]
    },
    {
        id: 5,
        text: "หากผืนป่าแห่งนี้ปรารถนาจะมอบของขวัญล้ำค่าเพื่อเยียวยาหัวใจของเธอ เธออยากได้รับสิ่งใดมากที่สุด?",
        choices: [
            { text: "หยาดฝนโปรยปรายลงมาชุบเลี้ยงผืนดินที่เหนื่อยล้า ให้กลับมาชุ่มชื้นและมีแรงดูแลผู้อื่นอีกครั้ง", group: "A" },
            { text: "ผลไม้แสนหวานจากกิ่งก้านที่ค่อยๆ บ่มเพาะผ่านวันเวลามาอย่างยาวนานเพื่อเป็นของขวัญแด่มิตรภาพ", group: "B" },
            { text: "ตั๋วเดินทางไร้ขีดจำกัดไปกับสายลม เพื่อโบยบินไปเห็นโลกกว้างและผจญภัยในดินแดนที่ไม่รู้จัก", group: "C" },
            { text: "แสงแดดอุ่นที่ส่องประกายระยิบระยับ ชวนให้หลงใหลและเติมเต็มจิตวิญญาณด้วยความโรแมนติกอันแสนพิเศษ", group: "D" }
        ]
    },
    {
        id: 6,
        text: "เมื่อฤดูกาลหมุนเวียนเปลี่ยนผัน ปลายทางสุดท้ายของการเติบโตที่เธอปรารถนาจะเป็นในผืนป่าแห่งนี้คืออะไร?",
        choices: [
            { text: "การได้เป็นผืนดินกว้างใหญ่ที่คอยโอบอุ้ม เป็นเซฟโซนที่มั่นคงที่สุดให้สรรพสิ่งได้พักพิงตลอดไป", group: "A" },
            { text: "การเป็นส่วนหนึ่งของป่าใหญ่ที่หยั่งรากลึก เติบโตร่วมกันอย่างอบอุ่นและเป็นปึกแผ่นกับเพื่อนพ้องจนแก่เฒ่า", group: "B" },
            { text: "การเป็นสายลมอิสระที่พัดผ่านไปทุกหนแห่งอย่างไร้ข้อผูกมัด สร้างเสียงหัวเราะและสีสันใหม่ๆ ให้ผืนป่า", group: "C" },
            { text: "การเป็นดวงตะวันสุกใสที่ส่องแสงอบอุ่นนิรันดร์ จุดประกายความรักที่รุ่งโรจน์และมีแพสชันในทุกๆ วัน", group: "D" }
        ]
    }
];

// Profile data for each Love Energy
const elementProfiles = {
    A: {
        name: "พลังแห่งผืนดินอบอุ่น (Agape)",
        icon: "fa-seedling",
        colorRGB: "160, 107, 72",
        themeClass: "theme-earth",
        reflection: "เธอคือผืนดินที่เปี่ยมด้วยความโอบอ้อมอารี ความรักของเธอคือความมั่นคงและการเสียสละอย่างไม่มีเงื่อนไข (Agape) เธอมีความสุขอย่างแท้จริงที่ได้เห็นคนที่เธอรักมีรอยยิ้ม เติบโต และปลอดภัย แม้บางครั้งเธอจะต้องเผชิญหน้ากับความเหนื่อยล้าหรือซ่อนความรู้สึกอ่อนไหวของตัวเองไว้เงียบๆ ก็ตาม ความอบอุ่นที่เธอแผ่ขยายออกไปทำให้คนรอบตัวมองเธอเป็นเสมือนที่พักพิงอันแสนปลอดภัยและพร้อมจะทิ้งตัวลงนอนเคียงข้างเสมอ",
        guidance: "ในฐานะผืนดินที่แสนดี... แม้เธอจะพร้อมเป็นผู้ให้และสนับสนุนผู้อื่นอย่างไม่จำกัด แต่อย่าลืมเปิดรับ 'หยาดฝน' หรือความรักความเอาใจใส่จากคนรอบข้างกลับมาบ้างนะ การปฏิเสธเมื่อไม่ไหว หรือการสื่อสารความรู้สึกที่แท้จริงของเธอก็เป็นเรื่องสำคัญ เพื่อไม่ให้ผืนดินในใจกว้างนี้ต้องแห้งผากหรือเหนื่อยล้าจนเกินไป รักตัวเองให้เท่ากับที่เธอยินดีมอบให้คนอื่นนะเธอ",
        soulMatch: "ต้นไม้ใหญ่ (Storge) - เพราะผืนดินอบอุ่นต้องการรากอันลึกและกิ่งก้านของต้นไม้ใหญ่มาช่วยโอบอุ้ม ยึดโยงหน้าดินให้มั่นคง และให้ร่มเงาที่ชุ่มชื่น ในขณะเดียวกันต้นไม้ใหญ่ก็เติบโตได้งดงามเพราะสารอาหารและความเข้าใจของดิน ทั้งคู่จึงเป็นความสัมพันธ์ที่เกื้อกูลและหยั่งรากลึกไปพร้อมกันอย่างแท้จริง"
    },
    B: {
        name: "พลังแห่งต้นไม้ใหญ่ (Storge)",
        icon: "fa-tree",
        colorRGB: "77, 115, 90",
        themeClass: "theme-tree",
        reflection: "เธอคือต้นไม้ใหญ่ที่แผ่ขยายกิ่งก้านใบอย่างสงบนิ่งและมั่นคง ความรักของเธอไม่ได้เป็นไฟที่ปะทุขึ้นอย่างรวดเร็ว แต่ค่อยๆ เติบโตขึ้นมาจากรากของมิตรภาพ ความจริงใจ ความไว้ใจ และการเรียนรู้ซึ่งกันและกันผ่านกาลเวลา (Storge) เธอชอบความสัมพันธ์ที่เรียบง่าย ยั่งยืน และคุ้นเคยเหมือนบ้านที่ปลอดภัย การได้ก้าวผ่านฤดูกาลแห่งชีวิตไม่ว่าจะร้อน ฝน หรือหนาว เคียงข้างกันไปคือความสุขสูงสุดของเธอ",
        guidance: "การมีรากที่มั่นคงเป็นสิ่งที่ดี... ทว่าในบางครั้ง เมื่อลมพายุแห่งความเปลี่ยนแปลงหรือความขัดแย้งพัดเข้ามา การยอมให้กิ่งก้านลู่ไหวไปตามจังหวะธรรมชาติ และแสดงความเปราะบางในใจออกมาบ้าง จะช่วยปกป้องไม่ให้กิ่งใหญ่ต้องหักสะบั้นลง อย่ากลัวที่จะเปิดเผยความเหนื่อยล้าหรือขอความช่วยเหลือ เพราะนั่นคือการเปิดโอกาสให้คนรักได้ดูแลต้นไม้ใหญ่อย่างเธอเช่นกันนะ",
        soulMatch: "ผืนดินอบอุ่น (Agape) - ต้นไม้ใหญ่ย่อมมองหาผืนดินที่อบอุ่นและกว้างใหญ่เพื่อหยั่งรากลึกลงไป ดินที่ใจดีจะคอยส่งผ่านความมั่นคงและอาหารให้ต้นไม้เติบโต แผ่ใบกว้างใหญ่กลับคืนเป็นร่มเงาโอบอุ้มดูแลหน้าดินไม่ให้แห้งผาก ทั้งสองพลังงานจะสอดผสานเป็นระบบนิเวศแห่งรักที่สมบูรณ์แบบ"
    },
    C: {
        name: "พลังแห่งสายลมอิสระ (Ludus)",
        icon: "fa-wind",
        colorRGB: "101, 178, 209",
        themeClass: "theme-wind",
        reflection: "เธอคือสายลมที่รักในเสรีภาพ พัดพาความสดชื่นและชีวิตชีวาไปสู่ทุกหนแห่ง ความรักสำหรับเธอเปรียบเสมือนการเดินทางสำรวจที่สนุกสนาน มีชีวิตชีวา และไม่มีกฎเกณฑ์ที่คอยรัดรึงให้รู้สึกอึดอัด (Ludus) เธอให้คุณค่ากับพื้นที่ส่วนตัวของตัวเองและคนรักอย่างมาก ชอบความตื่นเต้นและปฏิสัมพันธ์ที่กระตุ้นหัวใจให้พองโต แม้จะรักใครสุดใจแต่เธอก็ยังคงยืนหยัดและพัดปลิวด้วยเสน่ห์เฉพาะตัวที่เป็นอิสระ",
        guidance: "การโบยบินไปกับความสนุกสนานและอิสรภาพเป็นเรื่องที่สวยงาม... แต่ในบางห้วงยาม สายลมก็อาจต้องการ 'ที่พักพิงที่เป็นใจ' เพื่อหยุดพักผ่อนและสะสมความสัมพันธ์ที่ลึกซึ้ง ลองลดความเร็วลงแล้วแบ่งปันความหวัง ความเปราะบาง หรือการวางแผนระยะยาวกับคนรักดูบ้าง เพื่อช่วยให้พวกเขาเกิดความมั่นใจว่าสายลมที่สดใสนี้จะไม่พัดเลยผ่านไปโดยไม่มีวันย้อนกลับคืนมา",
        soulMatch: "ดวงตะวัน (Eros) - ดวงตะวันสาดแสงอุ่นส่องทิศทางและช่วยทำให้อุณหภูมิของสายลมเคลื่อนไหวอย่างตื่นเต้นมีทิศทาง ในขณะที่สายลมโชยจะช่วยพัดกระจายไออุ่นของดวงตะวันให้กว้างไกล ไม่สะสมความร้อนจนแผดเผาตัวเอง ความสัมพันธ์ของคู่นี้จึงมีเสน่ห์ แปลกใหม่ และเติมพลังบวกให้กันอยู่เสมอ"
    },
    D: {
        name: "พลังแห่งดวงตะวันฉาย (Eros)",
        icon: "fa-sun",
        colorRGB: "221, 150, 48",
        themeClass: "theme-sun",
        reflection: "เธอคือดวงตะวันอันสว่างไสวที่สาดส่องพลังความอบอุ่นและเปลวไฟแห่งความกระตือรือร้น ความรักสำหรับเธอคือความรู้สึกที่ชัดเจน ลึกซึ้ง และทรงพลัง (Eros) เธอให้ความสำคัญกับแรงดึงดูดทางสายตา เคมีที่ตรงกัน และความโรแมนติกที่ดึงดูดดั่งมนตร์สะกด เมื่อเธอตกหลุมรักเธอพร้อมจะมอบหัวใจและทุ่มเทแสงสว่างทั้งหมดเพื่อเป็นพลังงานขับเคลื่อนรักให้คงอยู่ชั่วนิรันดร์",
        guidance: "แสงของดวงตะวันนั้นอบอุ่น ทว่าต้องระมัดระวังไม่ให้ความรักที่เปี่ยมแพสชันอันแรงกล้ากลายเป็นไฟที่แผดเผาใจตัวเองหรือคนใกล้ชิดจนอึดอัด ลองปรับระดับความสว่างลงบ้างในวันที่บรรยากาศรอบตัวต้องการความเงียบสงบ เรียนรู้ความงดงามของการก้าวเดินในจังหวะธรรมดาๆ เพราะความรักที่มั่นคงไม่ได้มีเพียงแค่แสงเจิดจ้า แต่การส่องสว่างอุ่นๆ ในยามสลัวก็งดงามไม่แพ้กัน",
        soulMatch: "สายลมอิสระ (Ludus) - เพราะสายลมจะคอยพัดโชยระบายความร้อนรอบๆ ดวงตะวันอย่างนุ่มนวล ช่วยเปลี่ยนไอความร้อนสะสมให้กลายเป็นลมอุ่นสบายที่อบอวลไปด้วยพลังงานแห่งเสรีภาพ ขณะที่ดวงตะวันก็ดึงดูดให้สายลมพัดอย่างมีชีวิตชีวาและเปล่งประกายสีสันในทุกฤดูกาล"
    }
};

// Combined/Tie Profiles content generator
function getCombinedProfile(tiedGroups) {
    // Sort keys alphabetically to keep combinations consistent
    const key = tiedGroups.sort().join("");
    
    // Dual combinations mapping
    const dualProfiles = {
        AB: {
            name: "พลังแห่งผืนดินและผืนป่าอันอุดมสมบูรณ์ (Earth & Tree)",
            icon: "fa-mountain-sun",
            colorRGB: "118, 111, 81",
            reflection: "เธอคือการหลอมรวมอันงดงามของผืนดินอบอุ่น (Agape) และต้นไม้ใหญ่ที่แผ่ร่มเงา (Storge) ความรักของเธอจึงเปี่ยมล้นด้วยความจริงใจ อดทน มั่นคง และพร้อมที่จะปกป้องดูแลคนที่รักอย่างไม่มีเงื่อนไข เธอให้คุณค่าแก่ความสัมพันธ์ที่เติบโตมาจากฐานรากของมิตรภาพ ค่อยๆ สะสมปุ๋ยและสารอาหารทางใจเพื่อถักทอร่มไม้ใหญ่ที่เป็นเซฟโซนที่ดีที่สุดของทุกคน",
            guidance: "การคอยโอบอุ้มและเป็นที่พักพิงที่มั่นคงให้ผู้อื่นนั้นมีคุณค่ามาก... แต่อย่าลืมเปิดใจต้อนรับสิ่งใหม่ๆ หรือเปิดโอกาสให้สายลมพัดใบไม้ปลิวและดอกไม้ได้สั่นไหวอย่างร่าเริงบ้าง ลองผ่อนคลายความตึงเครียดหรือการควบคุม และหันมาตามใจความต้องการเล็กๆ น้อยๆ ของตนเอง เพื่อหล่อเลี้ยงผืนดินและผืนป่าส่วนตัวนี้ให้สดชื่นแจ่มใสอยู่เสมอ",
            soulMatch: "สายลมและดวงตะวัน (Ludus & Eros) - สายลมและแสงแดดจะช่วยพัดโชยนำพาไออุ่นและความขี้เล่นมีชีวิตชีวาเข้ามาสู่ป่าที่อาจเงียบสงบจนเกินไป กระตุ้นให้หัวใจของเธอได้รับการผจญภัยที่เบิกบานและมีความสุขหลากมิติมากขึ้น"
        },
        AC: {
            name: "พลังแห่งผืนดินและสายลมโชย (Earth & Wind)",
            icon: "fa-wind-turbine",
            colorRGB: "130, 142, 140",
            reflection: "ตัวตนของเธอผสานกันอย่างน่าทึ่งระหว่างผืนดินที่มั่นคง (Agape) และสายลมที่เป็นอิสระไร้พรมแดน (Ludus) ในความรัก เธอมีความขัดแย้งที่งดงามในตัวเอง บางครั้งเธอยอมอุทิศตนเสียสละเพื่อดูแลคนที่รักอย่างที่สุด แต่ในอีกมุมหนึ่ง เธอก็ต้องการเวลาส่วนตัวและอิสรภาพในการปลีกตัวไปพัดปลิวตามฝันเพื่อเติมพลังใจโดยปราศจากพันธนาการใดๆ",
            guidance: "การรักษาสมดุลระหว่าง 'การโอบอุ้มผู้อื่น' และ 'การโบยบินเพื่อตนเอง' คือกุญแจสำคัญของเธอ ลองบอกกล่าวความรู้สึกในใจและขอบเขตความต้องการของเธอกับคนรักล่วงหน้า เพื่อให้พวกเขาเข้าใจและพร้อมที่จะเป็นดั่งสถานีอุ่นใจคอยโอบรับเธอทุกครั้งในยามที่สายลมนี้พัดเหนื่อยกลับมานอนพักผ่อนบนผืนดิน",
            soulMatch: "ต้นไม้และดวงตะวัน (Storge & Eros) - ต้นไม้ใหญ่ที่หยั่งรากลึกจะช่วยเป็นจุดหมายที่ดึงดูดให้สายลมปรารถนาที่จะพัดวนกลับมาหา และดวงตะวันจะคอยมอบพลังแห่งการนำทางที่สดใสอุ่นใจ เติมไฟสร้างสรรค์และปลุกเร้าให้หัวใจพองโตอยู่เสมอ"
        },
        AD: {
            name: "พลังแห่งผืนดินอบอุ่นและดวงตะวันฉาย (Earth & Sun)",
            icon: "fa-volcano",
            colorRGB: "190, 128, 60",
            reflection: "เธอคือพลังงานที่อบอุ่นและทรงพลังที่สุดจากการรวมตัวของผืนดิน (Agape) และดวงตะวันอันส่องสว่าง (Eros) ความรักของเธอนั้นเข้มข้น ลึกซึ้ง เต็มไปด้วยการเสียสละและแพสชันอันแรงกล้า เธอทุ่มเทจิตวิญญาณเพื่อดูแลปกป้องคู่รักพร้อมกับพยายามดึงดูดใจพวกเขาด้วยความโรแมนติกที่ตราตรึง ดินที่ยอมและแดดที่อุ่นทำให้ความรักของเธอเปล่งพลังมหาศาล",
            guidance: "ความรักที่ทั้งอบอุ่นและอบอวลไปด้วยไฟรักของเธอนั้นประเสริฐยิ่ง... แต่ต้องระวังไม่ให้ตัวเอง 'หมดพลังงาน' หรือแผดเผาความสุขส่วนตัวไปกับการดูแลจนสูญเสียความสมดุล ลองปรับอุณหภูมิความเอาใจใส่ให้เหมาะสม เรียนรู้ที่จะยอมรักความเป็นไปธรรมดาๆ เพื่อสร้างความสัมพันธ์ที่คอยส่องประกายอุ่นสบายไปยาวนาน",
            soulMatch: "ต้นไม้และสายลม (Storge & Ludus) - ต้นไม้ใหญ่จะช่วยดึงดูดน้ำอุ้มซับพลังงานไม่ให้ผืนดินแตกระแหง และสายลมโชยจะคอยพัดปลิวเกื้อหนุนให้ความอุ่นระบายตัวอย่างผ่อนคลายและสบายใจ ไม่สะสมความกดดันจนเกินขอบเขต"
        },
        BC: {
            name: "พลังแห่งต้นไม้ใหญ่และสายลมโชย (Tree & Wind)",
            icon: "fa-leaf",
            colorRGB: "89, 146, 150",
            reflection: "เธอคือพลังแห่งธรรมชาติที่ไหลลื่นของการผสานกันระหว่างต้นไม้ใหญ่ที่มั่นคง (Storge) และสายลมที่เป็นอิสระ (Ludus) ความรักสำหรับเธอเริ่มต้นจากความเข้าใจ มิตรภาพ และความไว้วางใจที่ค่อยเป็นค่อยไป ขณะเดียวกันเธอก็ให้ความเคารพในพื้นที่อิสระของอีกฝ่ายอย่างจริงใจ เธอพร้อมเป็นร่มเงาที่คอยปกป้อง แต่อธิษฐานให้กิ่งใบได้หยอกล้อกับเสรีภาพอย่างไร้ขีดจำกัด",
            guidance: "ในสมดุลแห่งความไว้ใจและมิตรภาพที่รักษาระยะห่าง บางครั้งอาจทำให้ความสัมพันธ์ดูนิ่งหรือห่างเหินไปโดยไม่ตั้งใจ ลองใส่ฟังก์ชันความเซอร์ไพรส์ เติมคำหวานและความโรแมนติกที่ท้าทายจังหวะชีวิตเดิมๆ ลงไปบ้าง เพื่อกระตุ้นให้กิ่งไม้ก้านงามของเธอได้เริงระบำและสัมผัสเสน่ห์อันน่ารักแปลกใหม่ในโลกส่วนตัวของกันและกัน",
            soulMatch: "ผืนดินและดวงตะวัน (Agape & Eros) - ผืนดินที่มั่นคงและนุ่มนวลจะช่วยเป็นสารอาหารบำรุงต้นไม้ให้งดงาม และดวงตะวันสุกใสจะคอยเติมเปลวไฟความรัก ความดึงดูดใจและความเร่าร้อนให้ความสัมพันธ์มีความกระตือรือร้นงดงามพริ้วไหว"
        },
        BD: {
            name: "พลังแห่งต้นไม้ใหญ่และดวงตะวันอบอุ่น (Tree & Sun)",
            icon: "fa-sun-plant-wilt",
            colorRGB: "149, 132, 69",
            reflection: "ผลลัพธ์ของเธอคือความอบอุ่นของการเป็นต้นไม้ใหญ่ที่แสนอบอุ่น (Storge) สอดประสานกับดวงตะวันผู้ดึงดูดใจ (Eros) ความสัมพันธ์สำหรับเธอมีแกนกลางคือความเข้าใจที่ยั่งยืนยาวนาน ทว่าแต่งแต้มด้วยกลิ่นอายความโรแมนติก ความดึงดูดใจ และการสาดแสงสร้างสัมผัสพิเศษที่สม่ำเสมอ เธอเป็นทั้งที่พึ่งทางใจและคู่ชีวิตที่ส่งพลังส่องสว่างนำพาชีวิตคู่ให้ก้าวเดินไปอย่างงดงาม",
            guidance: "เมื่อเธอสวมบทบาทเป็นทั้งร่มโพธิ์ร่มไทรและแสงอาทิตย์ผู้นำ บางครั้งอาจก่อร่างเป็นความกังวลลึกๆ เมื่อความสัมพันธ์ต้องเผชิญกับความเปลี่ยนแปลง หรือเผลอคาดหวังความสมบูรณ์แบบมากเกินไป ลองฝึกปล่อยวาง ยอมผ่อนคลายกับจุดเล็กๆ และให้ธรรมชาติได้จัดวางทิศทางโชคชะตาอย่างเป็นอิสระบ้างนะเธอนะ",
            soulMatch: "ผืนดินและสายลม (Agape & Ludus) - ผืนดินที่ยินดีโอบรับจะคอยช่วยรองรับแผ่ขยายพลังของต้นไม้ และสายลมอิสระจะช่วยพัดโชยนำพาไอแดดและใบไม้ร่วงหล่นอย่างสนุกสนาน ช่วยคลายความกดดันและเปิดรับเสียงหัวเราะใหม่ๆ ให้สอดคล้องกัน"
        },
        CD: {
            name: "พลังแห่งสายลมและดวงตะวันอันร่าเริง (Wind & Sun)",
            icon: "fa-cloud-sun",
            colorRGB: "161, 164, 128",
            reflection: "เธอคือสายลมที่รักความอิสระสนุกสนาน (Ludus) ผสานกับพลังความดึงดูดและแพสชันอันแรงกล้าของดวงตะวันฉาย (Eros) ความรักของเธอจึงเต็มเปี่ยมไปด้วยความตื่นเต้น สีสัน ความมีชีวิตชีวา และเคมีที่สั่นสะท้านหัวใจได้รวดเร็ว เธอชอบที่จะตกหลุมรักซ้ำๆ กับตัวตนของคู่รักในหลากหลายแง่มุม และปฏิเสธความรักที่มีจังหวะน่าเบื่อหน่วงเหนี่ยวจิตใจ",
            guidance: "ความสัมพันธ์ที่รวดเร็วและตื่นเต้นของเธอเปรียบเสมือนภาพฉายประกายรุ้งอันสวยงามในฟากฟ้า แต่อย่าลืมมองหารากฐานที่แท้จริงและสร้างจุดเชื่อมโยงที่มั่นคงบ้างในบางเวลา ค้นหาจังหวะที่หัวใจเต้นช้าลง คุยกันถึงความผูกพันและมิตรภาพที่นิ่งสงบ เพื่อสะสมพลังไว้เผชิญฤดูหนาวอันหนาวเหน็บอย่างมั่นใจ",
            soulMatch: "ผืนดินและต้นไม้ใหญ่ (Agape & Storge) - ผืนดินที่มั่นคงยอมรับน้ำหนัก และต้นไม้ใหญ่ที่แผ่รากลึกไม่เคยหวั่นไหว จะทำหน้าที่เปรียบเสมือนท่าเรือและขอบป่าอันแสนปลอดภัย คอยรับการกลับมาของสายลมและดวงตะวันได้อย่างอบอุ่นและเข้าอกเข้าใจที่สุด"
        }
    };

    // Return matched dual profile
    if (dualProfiles[key]) {
        return dualProfiles[key];
    }
    
    // Fallback for triple/quadruple tie - The Harmonious Nature (วิญญาณแห่งธรรมชาติอันกลมกลืน)
    return {
        name: "พลังงานแห่งธรรมชาติอันกลมกลืน (Harmonious Nature)",
        icon: "fa-rainbow",
        colorRGB: "101, 140, 115",
        reflection: "เธอคือความสมดุลอันหาได้ยากยิ่ง จิตวิญญาณความรักของเธอผสมผสานระหว่างความโอบอ้อมอารีของผืนดิน (Agape) ความมั่นคงของต้นไม้ใหญ่ (Storge) เสรีภาพของสายลม (Ludus) และความโรแมนติกมีแพสชันของดวงตะวัน (Eros) เธอสามารถปรับตัว ป้อนความอบอุ่น ให้พื้นที่อิสระ หรือหยั่งรากลึกเข้ากับความรู้สึกและสถานการณ์ต่างๆ ได้อย่างลึกซึ้งและมีคุณค่า",
        guidance: "การมีหลากหลายแง่มุมสะท้อนธรรมชาติรอบตัวอันอุดมสมบูรณ์ทำให้เธอนั้นสามารถปรับเข้าหาคนรอบตัวได้อย่างดีเยี่ยม แต่อย่าลืมเว้นที่ว่างให้ใจของตนเองได้หยุดพักเงียบๆ บำรุงจิตวิญญาณที่เหนื่อยล้าจากการประสานงานเพื่อผู้อื่น และโอบกอดตัวตนที่เรียบง่ายของเธอโดยไม่ต้องพยายามเข้าหาใครๆ อยู่ตลอดเวลานะเธอ",
        soulMatch: "บุคคลผู้มีพลังจิตวิญญาณที่อ่อนโยนและเข้าใจธรรมชาติ - ทุกๆ พลังงานธรรมชาติในผืนป่าธรรมชาติแห่งนี้ต่างพร้อมยินดีที่จะก้าวเดิน โอบรับ และเรียนรู้ตัวตนอันแสนหลากหลายและมีคุณค่าของเธอตลอดไป"
    };
}

// Application State
let currentQuestionIndex = 0;
let answers = [];

// DOM Elements
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const questionText = document.getElementById("question-text");
const choicesContainer = document.getElementById("choices-container");

const revealText = document.getElementById("reveal-text");
const elementIconContainer = document.getElementById("element-icon-container");
const elementName = document.getElementById("element-name");
const reflectionContent = document.getElementById("reflection-content");
const guidanceContent = document.getElementById("guidance-content");
const soulmatchContent = document.getElementById("soulmatch-content");

// Initialize Event Listeners
document.addEventListener("DOMContentLoaded", () => {
    startBtn.addEventListener("click", startQuiz);
    restartBtn.addEventListener("click", restartQuiz);
    
    // Initialize falling leaves
    initLeaves();
    
    // Initialize ambient audio controls
    initAudioControl();
});

// Start Quiz function
function startQuiz() {
    welcomeScreen.classList.remove("active");
    setTimeout(() => {
        welcomeScreen.style.display = "none";
        quizScreen.style.display = "block";
        setTimeout(() => {
            quizScreen.classList.add("active");
            loadQuestion();
        }, 50);
    }, 400);
}

// Load Question function
function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    
    // Update Progress
    const progressPercent = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progressPercent}%`;
    progressText.textContent = `คำถามที่ ${currentQuestionIndex + 1} จาก ${questions.length}`;
    
    // Set Question text
    questionText.textContent = currentQuestion.text;
    
    // Render Choices with smooth fade-in
    choicesContainer.innerHTML = "";
    currentQuestion.choices.forEach((choice, index) => {
        const choiceCard = document.createElement("div");
        choiceCard.className = "choice-card";
        choiceCard.style.animation = `fadeInUp 0.3s ease forwards ${index * 0.08}s`;
        choiceCard.style.opacity = "0";
        choiceCard.style.transform = "translateY(10px)";
        
        choiceCard.innerHTML = `
            <span class="choice-index">${String.fromCharCode(65 + index)}</span>
            <span class="choice-text">${choice.text}</span>
        `;
        
        choiceCard.addEventListener("click", () => selectChoice(choice.group));
        choicesContainer.appendChild(choiceCard);
    });
}

// Handle Choice selection
function selectChoice(group) {
    answers.push(group);
    
    // Transition to next question or show result
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        // Fade out current content briefly
        choicesContainer.querySelectorAll(".choice-card").forEach(card => {
            card.style.opacity = "0";
            card.style.transform = "translateY(-10px)";
            card.style.transition = "all 0.25s ease";
        });
        questionText.style.opacity = "0";
        questionText.style.transform = "translateY(-5px)";
        questionText.style.transition = "all 0.25s ease";
        
        setTimeout(() => {
            questionText.style.opacity = "1";
            questionText.style.transform = "translateY(0)";
            loadQuestion();
        }, 300);
    } else {
        // Final progress bar update
        progressBar.style.width = "100%";
        calculateAndShowResult();
    }
}

// Calculate results based on scoring logic
function calculateAndShowResult() {
    // Count frequencies of A, B, C, D
    const counts = { A: 0, B: 0, C: 0, D: 0 };
    answers.forEach(ans => counts[ans]++);
    
    // Find maximum count
    let maxCount = 0;
    for (const key in counts) {
        if (counts[key] > maxCount) {
            maxCount = counts[key];
        }
    }
    
    // Find all groups that have the maximum count (can be multiple in case of ties)
    const topGroups = [];
    for (const key in counts) {
        if (counts[key] === maxCount) {
            topGroups.push(key);
        }
    }
    
    let finalProfile = null;
    let revealMessage = "";
    
    // Check if it's a single element or a blend/tie
    if (topGroups.length === 1) {
        const dominant = topGroups[0];
        finalProfile = elementProfiles[dominant];
        
        // Custom gentle reveal message based on dominant element
        const elementIntroText = {
            A: "สายน้ำเย็นในผืนป่าธรรมชาติพัดพากลิ่นอายความชุ่มชื้นมาสัมผัสและสะท้อนว่า... พลังแห่งความรักของเธอช่างกว้างใหญ่และโอบอ้อมอารีดั่ง",
            B: "เสียงลมพัดผ่านกิ่งไม้ใหญ่ที่แว่วเบา ๆ คอยนำทางและสะท้อนว่า... พลังแห่งความรักของเธอช่างลึกซึ้ง มั่นคง และงดงามดั่ง",
            C: "ลมพัดโชยสบายที่หอบเอาความสดชื่นและอิสระมาโอบล้อมและเผยว่า... พลังแห่งความรักของเธอช่างอิสระ โบยบินและลื่นไหลดั่ง",
            D: "แสงแดดอุ่นที่สาดส่องลงมาทะลุแมกไม้ปลุกพลังชีวิตให้ตื่นตัวและเผยว่า... พลังแห่งความรักของเธอช่างสว่างไสว อบอุ่น และชัดเจนดั่ง"
        };
        revealMessage = `${elementIntroText[dominant] || "พลังงานที่แสนงดงามของคุณก็คือ..."} **${finalProfile.name}**`;
    } else {
        // Handle ties
        finalProfile = getCombinedProfile(topGroups);
        revealMessage = `สายลมแห่งผืนป่าธรรมชาติได้พัดพาคำตอบของเธอมาถักทอประสานพลังงานธรรมชาติเข้าด้วยกัน ก่อเกิดเป็นพลังแห่งความรักที่งดงามและหลากหลายมิติดั่ง... **${finalProfile.name}**`;
    }
    
    // Display results with dynamic styling
    renderResult(finalProfile, revealMessage);
}

// Render results on screen
function renderResult(profile, revealMessage) {
    // 1. Setup Reveal Text
    revealText.innerHTML = revealMessage.replace(/\*\*(.*?)\*\*/g, '<span class="highlight-text">$1</span>');
    
    // 2. Setup Icon
    elementIconContainer.innerHTML = `<i class="fa-solid ${profile.icon} element-main-icon"></i>`;
    
    // 3. Setup Title & Contents
    elementName.textContent = profile.name;
    reflectionContent.textContent = profile.reflection;
    guidanceContent.textContent = profile.guidance;
    soulmatchContent.textContent = profile.soulMatch;
    
    // 4. Setup Dynamic Colors
    const resultCard = resultScreen.querySelector(".result-card");
    
    // Remove previous element theme classes
    resultCard.className = "card glassmorphism result-card";
    if (profile.themeClass) {
        resultCard.classList.add(profile.themeClass);
    }
    
    // Apply dynamic HSL / RGB values directly to element style for custom gradients/shadows
    resultCard.style.setProperty('--theme-color-rgb', profile.colorRGB);
    resultCard.style.setProperty('--theme-color', `rgb(${profile.colorRGB})`);
    resultCard.style.setProperty('--theme-glow', `rgba(${profile.colorRGB}, 0.2)`);
    resultCard.style.setProperty('--theme-light', `rgb(${profile.colorRGB})`);
    resultCard.classList.add("themed");
    
    // Update environmental themes to match result theme
    updateLeafTheme(profile.themeClass);
    updateGlowTheme(profile.themeClass);
    updateSoundscape(profile.themeClass);
    updateSparkleColor(profile.themeClass);
    
    // 5. Hide Quiz, Show Results
    quizScreen.classList.remove("active");
    setTimeout(() => {
        quizScreen.style.display = "none";
        resultScreen.style.display = "block";
        setTimeout(() => {
            resultScreen.classList.add("active");
            resultScreen.scrollIntoView({ behavior: 'smooth' });
        }, 50);
    }, 400);
}

// Restart Quiz function
function restartQuiz() {
    currentQuestionIndex = 0;
    answers = [];
    
    // Reset environmental themes to default
    updateLeafTheme('default');
    updateGlowTheme('default');
    updateSoundscape('default');
    updateSparkleColor('default');
    
    resultScreen.classList.remove("active");
    setTimeout(() => {
        resultScreen.style.display = "none";
        
        // Remove style overrides
        const resultCard = resultScreen.querySelector(".result-card");
        resultCard.classList.remove("themed");
        resultCard.className = "card glassmorphism result-card";
        
        welcomeScreen.style.display = "block";
        setTimeout(() => {
            welcomeScreen.classList.add("active");
        }, 50);
    }, 400);
}

// Falling Leaves Particle System
let leafTypes = ['🍂', '🍁', '🍃', '🌱'];
let leafSpawnInterval = null;

function initLeaves() {
    const leavesContainer = document.getElementById("leaves-container");
    if (!leavesContainer) return;
    
    // Spawn initial bunch of leaves
    for (let i = 0; i < 15; i++) {
        setTimeout(() => spawnLeaf(leavesContainer), Math.random() * 5000);
    }
    
    // Periodically spawn new leaves
    leafSpawnInterval = setInterval(() => spawnLeaf(leavesContainer), 800);
}

function spawnLeaf(container) {
    if (!container) return;
    const leaf = document.createElement("div");
    leaf.className = "leaf";
    
    // Choose random emoji from current allowed types
    const type = leafTypes[Math.floor(Math.random() * leafTypes.length)];
    leaf.textContent = type;
    
    // Randomize initial properties
    const startX = Math.random() * 100; // 0% to 100% of viewport width
    const duration = 6 + Math.random() * 8; // 6s to 14s
    const size = 0.8 + Math.random() * 1.2; // 0.8rem to 2rem
    const opacity = 0.3 + Math.random() * 0.4; // 0.3 to 0.7
    const swayX = -150 + Math.random() * 300; // sway range -150px to 150px
    const rotate = 180 + Math.random() * 540; // rotate 180deg to 720deg
    
    leaf.style.left = `${startX}vw`;
    leaf.style.animationDuration = `${duration}s`;
    leaf.style.fontSize = `${size}rem`;
    leaf.style.setProperty('--leaf-opacity', opacity);
    leaf.style.setProperty('--sway-x', `${swayX}px`);
    leaf.style.setProperty('--rotate-deg', `${rotate}deg`);
    
    container.appendChild(leaf);
    
    // Remove leaf after animation ends
    setTimeout(() => {
        leaf.remove();
    }, duration * 1000);
}

function updateLeafTheme(themeClass) {
    if (themeClass === 'theme-earth') {
        leafTypes = ['🍂', '🍂', '🍁', '🪵']; // Earth elements
    } else if (themeClass === 'theme-tree') {
        leafTypes = ['🍃', '🌱', '🌿', '🍃']; // Tree/Storge elements
    } else if (themeClass === 'theme-wind') {
        leafTypes = ['🍁', '🍃', '🍃', '🍂']; // Wind elements (moving/playful)
    } else if (themeClass === 'theme-sun') {
        leafTypes = ['🍁', '🍂', '✨', '🔥']; // Sun elements (sparkling/fiery)
    } else {
        leafTypes = ['🍂', '🍁', '🍃', '🌱']; // Default mixed
    }
}

// Ambient Background Sound Control
let bgAudio = null;
let isAudioPlaying = false;

function initAudioControl() {
    const audioToggleBtn = document.getElementById("audio-toggle");
    if (!audioToggleBtn) return;
    
    // Instantiate audio object
    bgAudio = new Audio("https://upload.wikimedia.org/wikipedia/commons/e/eb/20090610_0_ambience.ogg");
    bgAudio.loop = true;
    bgAudio.volume = 0.35; // Soft volume so it's not distracting
    
    audioToggleBtn.addEventListener("click", () => {
        if (isAudioPlaying) {
            bgAudio.pause();
            audioToggleBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
            audioToggleBtn.classList.remove("playing");
        } else {
            bgAudio.play().catch(err => {
                console.log("Audio play blocked by browser policy, waiting for user gesture.", err);
            });
            audioToggleBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
            audioToggleBtn.classList.add("playing");
        }
        isAudioPlaying = !isAudioPlaying;
    });
}

// Soundscape Mapping
const soundscapes = {
    default: "https://upload.wikimedia.org/wikipedia/commons/e/eb/20090610_0_ambience.ogg", // General forest birds
    "theme-earth": "https://upload.wikimedia.org/wikipedia/commons/0/08/Rain_on_leaves.ogg", // Earth: Rain on leaves
    "theme-tree": "https://upload.wikimedia.org/wikipedia/commons/e/eb/20090610_0_ambience.ogg", // Tree: Forest birds
    "theme-wind": "https://upload.wikimedia.org/wikipedia/commons/8/87/Wind_in_trees.ogg", // Wind: Breeze in trees
    "theme-sun": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Campfire_sound_ambience.ogg" // Sun: Campfire
};

function updateSoundscape(themeClass) {
    if (!bgAudio) return;
    
    const nextSrc = soundscapes[themeClass] || soundscapes.default;
    
    // Only update and change if the audio source is actually different
    if (bgAudio.src !== nextSrc) {
        const wasPlaying = isAudioPlaying;
        
        if (wasPlaying) {
            bgAudio.pause();
        }
        
        bgAudio.src = nextSrc;
        
        if (wasPlaying) {
            bgAudio.play().catch(err => console.log("Audio play failed on soundscape transition", err));
        }
    }
}

// Dynamic Ambient Glow Shifts
function updateGlowTheme(themeClass) {
    let color1 = 'var(--tree-primary)';
    let color2 = 'var(--earth-primary)';
    let color3 = 'var(--wind-primary)';
    
    if (themeClass === 'theme-earth') {
        color1 = 'hsl(30, 40%, 25%)'; // Dark terracotta glow
        color2 = 'hsl(20, 35%, 20%)'; // Warm brown glow
        color3 = 'hsl(40, 45%, 35%)'; // Clay glow
    } else if (themeClass === 'theme-tree') {
        color1 = 'hsl(145, 30%, 25%)'; // Deep forest green
        color2 = 'hsl(120, 25%, 20%)'; // Leaf green
        color3 = 'hsl(160, 35%, 30%)'; // Emerald glow
    } else if (themeClass === 'theme-wind') {
        color1 = 'hsl(195, 45%, 35%)'; // Sky breeze blue
        color2 = 'hsl(210, 40%, 30%)'; // Deep sea blue
        color3 = 'hsl(180, 35%, 40%)'; // Teal mist glow
    } else if (themeClass === 'theme-sun') {
        color1 = 'hsl(40, 85%, 35%)'; // Solar gold glow
        color2 = 'hsl(20, 80%, 30%)'; // Sunset amber glow
        color3 = 'hsl(10, 75%, 25%)'; // Crimson flame glow
    }
    
    document.documentElement.style.setProperty('--glow-color-1', color1);
    document.documentElement.style.setProperty('--glow-color-2', color2);
    document.documentElement.style.setProperty('--glow-color-3', color3);
}

// Mouse Trail Sparkles
let sparkleColor = 'rgba(209, 161, 83, 0.65)'; // Default Gold

function updateSparkleColor(themeClass) {
    if (themeClass === 'theme-earth') {
        sparkleColor = 'rgba(160, 107, 72, 0.7)'; // Terracotta brown
    } else if (themeClass === 'theme-tree') {
        sparkleColor = 'rgba(77, 115, 90, 0.7)'; // Forest green
    } else if (themeClass === 'theme-wind') {
        sparkleColor = 'rgba(101, 178, 209, 0.7)'; // Breeze blue
    } else if (themeClass === 'theme-sun') {
        sparkleColor = 'rgba(221, 150, 48, 0.8)'; // Solar gold
    } else {
        sparkleColor = 'rgba(209, 161, 83, 0.65)'; // Default Gold
    }
}

// Mousemove listener with distance threshold
let lastMousePos = { x: 0, y: 0 };
document.addEventListener("mousemove", (e) => {
    const distance = Math.hypot(e.clientX - lastMousePos.x, e.clientY - lastMousePos.y);
    if (distance < 18) return;
    lastMousePos = { x: e.clientX, y: e.clientY };
    
    createSparkle(e.clientX, e.clientY);
});

function createSparkle(x, y) {
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";
    sparkle.style.left = `${x}px`;
    sparkle.style.top = `${y}px`;
    
    // Slight drift direction
    const driftX = (Math.random() - 0.5) * 35;
    const driftY = (Math.random() - 0.5) * 35 - 15;
    
    sparkle.style.setProperty('--drift-x', `${driftX}px`);
    sparkle.style.setProperty('--drift-y', `${driftY}px`);
    sparkle.style.setProperty('--sparkle-color', sparkleColor);
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 800);
}
