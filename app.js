const FREQ_API = "https://superagent-57ffc587.base44.app/functions/freqLead";
/* מבחן התדר 2.0 - לוגיקה */
"use strict";

// ---------- תוכן דו-לשוני ----------
const T = {
  he: {
    intro: { badge:"מבחן חינמי · 3 דקות", h1:'באיזה תדר {אתה/את} {נמצא/נמצאת} <span class="gold">כרגע</span>?',
      sub:"12 שאלות שממפות את האנרגיה שלך עכשיו. בסוף: התדר האישי שלך, הארכיטיפ התדרי שלך, מפת האנרגיה ותוכנית 7 ימים להעלאה שלו - הכל חינם.",
      cta:"להתחיל את המבחן", tiny:"בלי תשלום. בלי הפתעות בסוף. הכל נשאר שלך.", genderQ:"אני...", genderM:"בן", genderF:"בת" },
    interlude: { h:"איך זה עובד?",
      p1:"הכל רוטט - מהמחשבה שלך, דרך הגוף, ועד הרגש. <b>תדר נמוך</b> מרגיש כמו כבדות: פחד, עייפות, לחץ. <b>תדר גבוה</b> מרגיש כמו קלות: בהירות, שקט, זרימה.",
      p2:"התדר שלך לא קבוע - הוא זז כל הזמן לפי איך ש{אתה/את} {ישן/ישנה}, {אוכל/אוכלת}, {נושם/נושמת} ו{חושב/חושבת}. עוד כמה שאלות ונדע בדיוק איפה {אתה/את} {נמצא/נמצאת}.",
      low:"כבדות · 150Hz", high:"קלות · 620Hz", cta:"להמשיך" },
    insight: { label:"עוד צעד אישי", hint:"{בחר/בחרי} עד 2 תשובות", next:"להמשיך",
      drainQ:"מה מרוקן לך את האנרגיה הכי הרבה?",
      fillQ:"מה ממלא לך את הסוללה?",
      drainOpts:["סקרול אינסופי וחדשות","עבודה ולחץ","אנשים מסוימים","דאגות שרצות בראש","לא {מצליח/מצליחה} לשים את האצבע"],
      fillOpts:["טבע","מוזיקה","תנועה וספורט","זמן עם אנשים אהובים","שקט לבד","יצירה"],
      insightText:"לפי מה שסימנת, הדבר שמרוקן אותך הכי הרבה הוא {drain} - והדבר שממלא אותך הוא {fill}. הפרדוקס המוכר: מה שממלא אותך בדרך כלל לא מקבל ממך זמן. בתוכנית שבנינו לך למטה, חזרנו אליו בכוונה." },
    reg: { h:"כמעט שם.<br>איפה לשלוח את התוצאה?",
      sub:"ההרשמה חינמית - שם ומייל בלבד. מיד אחרי זה נפתח לך: התדר האישי, הארכיטיפ שלך, מפת האנרגיה ותוכנית 7 הימים - הכל נשמר אצלך במכשיר, בלי לזוז לשום מקום.",
      name:"השם שלך", email:"האימייל שלך", cta:"לחשוף את התדר שלי",
      privacy:"הפרטים נשמרים אצלנו בלבד. בלי ספאם. אפשר להסיר בכל רגע.",
      errName:"נשמח לשם - איך לפנות אליך?", errEmail:"צריך מייל תקין כדי שהתוצאה שלך תישמר.", errServer:"משהו נתקע. {נסה/נסי} שוב בעוד רגע." },
    res: { head:"התדר שלך עכשיו", low:"כבדות", high:"קלות",
      whatH:"מה זה אומר עלייך", archH:"הארכיטיפ התדרי שלך",
      dimsH:"מפת האנרגיה שלך", tipsH:"טיפים להעלאת התדר",
      planH:"תוכנית 7 ימים להעלאת התדר",
      planSub:"בנויה לפי נקודת המוקד שלך. לוחצים על כל יום לפירוט מלא של איך עושים אותו, ומסמנים עם הסיום - ההתקדמות נשמרת במכשיר שלך.",
      focusH:"נקודת המוקד שלך",
      sent:"התוצאה שלך נשמרה והיא כאן, במכשיר שלך ✨",
      share:"לשתף את התדר שלי",
      shareMsg:"בדקתי את התדר שלי במבחן התדר ויצא לי {hz}Hz - {band}! בדקו גם אתם:",
      disclaimer:"מבחן התדר הוא כלי להתבוננות עצמית, לא אבחון רפואי או פסיכולוגי.",
      waExTitle:"רוצים להעמיק בתוצאה?",
      waExText:"התדר שלכם הוא רק ההתחלה. אפשר לדבר איתי אישית על המפה שלכם, על מה שעולה ולאן הלאה - שיחה פשוטה, בלי התחייבות.",
      waExBtn:"להסבר מורחב בוואטסאפ",
      waExNote:"שיחה פרטית עם מיכאלה · בלי עלות ובלי התחייבות",
      waMsg:"היי! עשיתי את מבחן התדרים והתוצאה שלי: {hz} ({band}). אשמח להסבר מורחב על התוצאה שלי",
      premTitle:"המשך הדרך ✨",
      premText:"סיימת את תוכנית ה-7 ימים ו{מרגיש/מרגישה} שזה מתחיל לעבוד? זו ההצעה היחידה בדף הזה: מנוי שקט למי שרוצה להעמיק.",
      premF:["יומן תדר אישי - מעקב יומי אחרי האנרגיה שלך","סשן מודרך באודיו פעם בשבוע - נשימה, מדיטציה, תדרים","ספריית סאונדים ותדרים להורדה - מתעדכנת כל חודש","ליווי אישי בשאלות וברגעי תקיעה"],
      premPrice:"29 ₪ בחודש. בלי מחויבות, אפשר לעצור מתי שרוצים.",
      premBtn:"להצטרפות - 29 ₪ בחודש",
      premNote:"אופציונלי לגמרי - התוכנית החינמית נשארת חינמית תמיד.",
      premDone:"נפתח עמוד תשלום מאובטח בטאב חדש ✨ נשמח לראותך בפנים",
      commTitle:"קבוצת «עולים בתדר» 🌿",
      commText:"רוצה להעלות תדר בפועל, לא רק לקרוא? בקבוצה שלנו נשלח טיפ יומי קצר ומעשי: תזונה, תרגילי נשימה, מדיטציות, סאונדים ותדרים, ועוד כלים לעלייה בתדר. מי שרוצה מצטרף - לא חובה.",
      commBtn:"להצטרף לקבוצה", commNote:"קבוצת ווטסאפ · טיפים יומיים · אפשר לצאת מתי שרוצים",
      day:"יום" },
    dims: { energy:"אנרגיה וגוף", calm:"שקט פנימי", connection:"חיבור וקרבה", meaning:"משמעות והשראה" },
    focusTips: {
      energy:"המוקד שלך: אנרגיה וגוף. התדר שלך נקבע המון בשעות הקטנות - מים כשקמים, אור בוקר, שינה בשעה קבועה. {תתחיל/תתחילי} מלילה אחד טוב, ו{תרגיש/תרגישי} את ההבדל כבר מחר.",
      calm:"המוקד שלך: שקט פנימי. הראש שלך עובד שעות נוספות בלי שביקשת. נשימה של 60 שניות לפני שמגיבים למשהו - ארבע שניות פנימה, שש החוצה - מורידה את העומס הזה יותר מכל כלי אחר.",
      connection:"המוקד שלך: חיבור. תדר עולה במחיצת אנשים. מספיקה שיחה אחת אמיתית בשבוע, בלי טלפון באמצע, כדי להזיז את המחט.",
      meaning:"המוקד שלך: משמעות והשראה. בלי רגע של השראה ביום, התדר מתקלקל לאט. {תקבע/תקבעי} עשר דקות ביום שהן רק שלך - מוזיקה, טבע, יצירה - ו{תשמור/תשמרי} עליהן כמו פגישה."
    },
    tips: [
      ["🥗 תזונה עולה","מים עם לימון מיד כשקמים. אוכל אמיתי שמכין את הגוף: ירוקים, אגוזים, פירות. פחות סוכר ומזון מעובד - הם מורידים את התדר מהר מכל דבר אחר."],
      ["🌬️ נשימה","תרגיל 4-7-8: שאיפה 4 שניות, החזקה 7, נשיפה ארוכה 8. שלושה סבבים מורידים מתח בפועל ומחזירים את המערכת למצב רגוע."],
      ["🧘 מדיטציה","עשר דקות ביום של מדיטציה מודרכת. אפילו חמש משנות את היום. המפתח הוא זמן קבוע ביום, לא אורך."],
      ["🎵 סאונדים ותדרים","האזנה לתדרי 432Hz או 528Hz בזמן עבודה או לפני שינה. מוזיקה איטית בלי מילים מאטה את גלי המוח ומרגיעה את מערכת העצבים."],
      ["😴 שינה","שעת לילה קבועה ומסך שנכבה שעה לפני. השינה היא טעינת התדר הראשית שלך - בלעדיה כל השאר פחות משפיע."],
      ["🙏 הכרת תודה","לפני השינה: שלושה דברים קטנים שהיו טובים היום. שבוע של תרגול מזיז את נקודת המוקד של המוח מחוסר לשפע."],
      ["🏃 תנועה","20 דקות הליכה ביום, עדיף באור יום. תנועה היא הדרך הפיזית המהירה להעלאת תדר - היא מנקה סטרס מהגוף."],
      ["📵 ניקוי דיגיטלי","פחות חדשות, פחות סקרול, פחות תוכן שמריד לך את האנרגיה. התדר שלך הוא הממוצע של מה ש{אתה/את} {מכניס/מכניסה} לראש."]
    ],
    plans: {
      energy: [["מים + אור","מיד כשקמים: כוס מים עם לימון ו-10 דקות ליד חלון או בחוץ. הגוף מתעורר מאור, לא מקפאין.","איך עושים: מיד עם הקימה, לפני כל קפאין - כוס מים פושטים עם פרוסת לימון סחוטה. אחר כך 10 דקות ליד חלון פתוח או בחוץ, בלי מסך. האור של הבוקר מכוון את השעון הביולוגי ומסייע גם לשינה בלילה."],
        ["הליכה קצרה","20 דקות הליכה בקצב נעים. לא אימון - פשוט להזיז את הגוף.","איך עושים: יוצאים מהבית ל-20 דקות בקצב שנעים לדבר בו. בלי מטרה ובלי מדידה - שתי הליכות של 10 דקות שוות לאותו דבר. עדיף באור יום."],
        ["לילה טוב אחד","מסך כבה שעה לפני השינה, שעת כיבוי קבועה. רק הלילה הזה - ו{תרגיש/תרגישי} את ההבדל מחר.","איך עושים: שעה לפני השינה מכבים מסכים (או מורידים בהירות למינימום), קובעים שעת כיבוי ומתמידים בה גם אם לא נרדמים מיד. מחליפים מסך בספר, מוזיקה שקטה או מקלחת חמה."],
        ["ארוחה נקייה","ארוחה אחת ביום בלי סוכר ומעובד. ירקות, חלבון, שומן טוב.","איך עושים: בוחרים ארוחה אחת היום (עדיף בערב) בלי סוכר ומזון מעובד: ירקות, חלבון כמו ביצה, עוף, דג או קטניות, ושומן טוב כמו זית, אבוקדו או טחינה. זו לא דיאטה - ארוחה אחת בלבד."],
        ["מתיחות בוקר","5 דקות מתיחות מיד אחרי הקימה. הגוף נפתח, האנרגיה זורמת.","איך עושים: 5 דקות מיד אחרי הקימה - סיבובי צוואר עדינים, מתיחת חתול-פרה, ידיים למעלה עם נשימה עמוקה, קיפול קדימה לכיוון הרגליים. נושמים נשימה ארוכה בתוך כל מתיחה, בלי לקפוץ לקצה."],
        ["קפאין עד הצהריים","קפה/תה בפעם האחרונה עד השעה 12:00. תנו לשינה של הלילה להתחיל בלי הפרעות.","איך עושים: הכוס האחרונה של קפה או תה לפני השעה 12:00. אחר הצהריים עוברים למים, מים עם נענע או חליטת צמחים ללא קפאין - כך הקפאין לא מפריע לשינה בלילה."],
        ["טבע + שינה","20 דקות בטבע או בפארק במהלך היום, ולילה של 8 שעות לסיום. {השווה/השווי} מחר איך הגוף מרגיש.","איך עושים: 20 דקות במקום ירוק במהלך היום, בלי אוזניות. בלילה - 8 שעות במיטה גם אם לא נרדמים מיד: אורות כבויים, מסך בחוץ, שקט. בבוקר משווים איך הגוף מרגיש לעומת אתמול."]],
      calm: [["נשימת 4-7-8","שלושה סבבים ברגע שקט ביום. זה כל התרגיל - 90 שניות.","מה זה 4-7-8: שאיפה דרך האף 4 שניות, עצירה והחזקת האוויר 7 שניות, ונשיפה איטית דרך הפה 8 שניות - זה סבב אחד. עושים 3 סבבים רצופים, בישיבה נוחה, עיניים עצומות. הנשיפה הארוכה היא זו שמרגיעה את מערכת העצבים."],
        ["פינוי ראש","לפני השינה: לכתוב על דף כל מה שרץ בראש. מה שנכתב - יכול להשאיר אותך.","איך עושים: לפני השינה, דף ועט (לא טלפון). כותבים כל מה שרץ בראש - מטלות, דאגות, רעיונות - בלי סדר ובלי סינון, 5 דקות. מה שנכתב יכול להישאר על הדף במקום להסתובב בראש."],
        ["מדיטציה 5 דקות","מדיטציה מודרכת קצרה בזמן קבוע. אפליקציה, יוטיוב - מה שנוח.","איך עושים: מריצים מדיטציה מודרכת קצרה - באפליקציה או ביוטיוב (מחפשים 'מדיטציה מודרכת 5 דקות'). יושבים בנוח, עוצמים עיניים ועוקבים אחרי הקול. אם הראש בורח - זה טבעי, פשוט חוזרים לקול."],
        ["הליכה בלי אוזניות","15 דקות הליכה בשקט. לא מוזיקה, לא פודקאסט - רק {אתה/את} והרחוב.","איך עושים: 15 דקות הליכה בלי מוזיקה, פודקאסט או שיחה. פשוט מסתכלים סביב ונושמים. השקט נותן לראש מקום להתרוקן מגירויים."],
        ["עצירה לפני תגובה","כל פעם שמשהו מתסכל היום: 60 שניות נשימה לפני שמגיבים.","איך עושים: ברגע שמשהו מתסכל - לפני שעונים בהודעה או בקול - 60 שניות: נשימה עמוקה פנימה דרך האף, ונשיפה כפולה באורכה החוצה. רק אחר כך מגיבים."],
        ["מדיטציה 10 דקות","מעלים את אתמול - 10 דקות היום בזמן הקבוע שלך.","איך עושים: אותו תרגיל כמו אתמול, רק 10 דקות, באותה שעה קבועה. כדאי לקבוע תזכורת ביומן כדי שלא יתפספס."],
        ["סיכום שבוע","5 דקות: מה עזר לך השבוע? לקחת את זה איתך לשבוע הבא.","איך עושים: 5 דקות עם עצמך: איזה תרגיל מהשבוע הזיז הכי הרבה? מה היה קל לשלב ביום? בוחרים תרגיל אחד ולוקחים אותו לשבוע הבא."]],
      connection: [["הודעה אמיתית","הודעה לאדם אחד שאכפת לך ממנו - בלי סיבה, סתם כדי לשאול מה שלומו.","איך עושים: בוחרים אדם אחד שחשוב. שולחים הודעה אחת בלי סיבה: 'חשבתי עלייך היום, מה שלומך?'. לא צריך דין וחשבון ארוך - עצם הפנייה היא המתנה."],
        ["שיחת טלפון","10 דקות שיחה קולית במקום הודעות. הקול מחבר יותר מטקסט.","איך עושים: במקום הודעות, מתקשרים למישהו קרוב ל-10 דקות שיחה. אם עדיף לתאם מראש - שולחים 'אפשר שיחה קצרה הערב?'. הקול מעביר חום שטקסט לא מצליח להעביר."],
        ["מחמה","לומר למישהו משהו טוב שחשבת עליו ולא אמרת.","איך עושים: נזכרים במשהו טוב שחשבתם על מישהו ולא יצא מהפה - ואומרים אותו היום, בקול או בכתב. ספציפי עדיף: לא 'אתה מקסים' אלא 'הדרך שעשית את זה הרשימה אותי'."],
        ["הקשבה מלאה","בשיחה אחת היום: טלפון הפוך, עיניים בעיניים, בלי לקטוע.","איך עושים: בשיחה אחת היום: טלפון הפוך על השולחן, עיניים בעיניים, בלי לקטוע ובלי לחשוב על התשובה הבאה. שואלים עוד שאלה אחת לפני שעוברים לדבר על עצמך."],
        ["זמן משותף","לקבוע מפגש קצר עם מישהו טוב - קפה, הליכה, שיחה.","איך עושים: קובעים ביומן מפגש קצר (30-45 דקות) עם מישהו טוב: קפה, הליכה משותפת או ישיבה בשקט. העיקר שזה נכנס ליומן ולא נשאר ב'נדבר'."],
        ["בקשה קטנה","לבקש עזרה במשהו קטן. לתת למישהו להרגיש שהוא חשוב לך.","איך עושים: מבקשים עזרה במשהו קטן - טרמפ, עצה, להרים משהו. זה נותן לצד השני להרגיש שיש לו מה לתת, ומקרב יותר ממתנה."],
        ["סיכום שבוע","5 דקות: איזו שיחה הזיזה לך הכי הרבה? לעשות מזה הרגל.","איך עושים: 5 דקות: איזו שיחה השבוע הזיזה הכי הרבה? מה בה עשה את זה? בוחרים איך להפוך את זה להרגל קבוע - שיחה שבועית, למשל."]],
      meaning: [["עשר דקות שלך","מוזיקה, ציור, כתיבה - משהו שמזיז את הנשמה. רק {אתה/את} וזה.","איך עושים: קובעים 10 דקות שהן רק שלך: מוזיקה באוזניות, ציור, כתיבה, נגינה. בלי מסך ובלי מטרה - לא צריך להיות טוב בזה, רק לעשות."],
        ["טבע","20 דקות במקום ירוק. בלי טלפון, עדיף לבד.","איך עושים: 20 דקות במקום ירוק - פארק, שמורה, חוף. טלפון בכיס על שקט, עדיף לבד. עוצרים פעם אחת, מסתכלים על משהו ירוק ונושמים שלוש נשימות איטיות."],
        ["שלוש תודות","ערב: שלושה דברים קטנים שהיו טובים היום. בקול או בכתיבה.","איך עושים: בערב לפני השינה, שלושה דברים קטנים מהיום שהיו טובים - קפה טוב, שיחה, שקיעה. אומרים בקול או כותבים. קטן זה מושלם; לא צריך דברים גדולים."],
        ["למידה","15 דקות בנושא שמסקרן אותך. סקרנות היא תדר גבוה.","איך עושים: 15 דקות בנושא שמסקרן: כתבה, סרטון או פרק מספר. הסקרנות עצמה היא תדר גבוה - היא פותחת את הראש למשהו חדש."],
        ["יומן חלומות","לכתוב חלום אחד קטן שמתגעגעים אליו - בלי לשפוט אותו.","איך עושים: כותבים חלום אחד קטן שמתגעגעים אליו - משהו שתמיד רציתם לעשות. בלי שיפוט ובלי תוכנית פעולה. סתם נותנים לו מקום על הדף."],
        ["יצירה קטנה","ליצור משהו גרוע בכוונה - וליהנות מזה. הכיף הוא המטרה.","איך עושים: יוצרים משהו גרוע בכוונה - ציור ילדותי, בישול ניסיוני, מנגינה על קופסה. המטרה היא הכיף שבעשייה, לא התוצאה. זה מתרגל לשחרר שליטה."],
        ["כוונה לשבוע","5 דקות: מה {אתה/את} {לוקח/לוקחת} איתך מהשבוע הזה לשבוע הבא?","איך עושים: 5 דקות בכתיבה: מה לוקחים מהשבוע הזה לשבוע הבא - הרגל אחד, תובנה אחת. כותבים ושמים במקום שתראו אותו."]]
    }
  },
  en: {
    intro: { badge:"Free test · 3 minutes", h1:'What frequency are you at <span class="gold">right now</span>?',
      sub:"12 questions that map your energy today. At the end: your personal frequency, your frequency archetype, your energy map and a 7-day plan to raise it - all free.",
      cta:"Start the test", tiny:"No payment. No catch at the end. Everything stays yours.", genderQ:"I am...", genderM:"Male", genderF:"Female" },
    interlude: { h:"How does this work?",
      p1:"Everything vibrates - from your thoughts, through your body, to your emotions. A <b>low frequency</b> feels heavy: fear, exhaustion, pressure. A <b>high frequency</b> feels light: clarity, calm, flow.",
      p2:"Your frequency isn't fixed - it shifts constantly with how you sleep, eat, breathe and think. A few more questions and we'll know exactly where you stand.",
      low:"Heavy · 150Hz", high:"Light · 620Hz", cta:"Continue" },
    insight: { label:"One more personal step", hint:"Choose up to 2 answers", next:"Continue",
      drainQ:"What drains your energy the most?",
      fillQ:"What fills your battery?",
      drainOpts:["Endless scrolling and news","Work and pressure","Certain people","Thoughts running in circles","Can't quite name it"],
      fillOpts:["Nature","Music","Movement and sport","Time with loved ones","Quiet alone time","Creating"],
      insightText:"Based on what you marked, your biggest drain is {drain} - and what fills you is {fill}. The familiar paradox: what fills you rarely gets your time. That's exactly why we brought it back in your plan below." },
    reg: { h:"Almost there.<br>Where should we send your result?",
      sub:"Registration is free - just a name and email. Right after: your personal frequency, archetype, energy map and 7-day plan open up - saved right on your device, no detours.",
      name:"Your name", email:"Your email", cta:"Reveal my frequency",
      privacy:"Your details stay with us only. No spam. You can opt out anytime.",
      errName:"We'd love your name - how should we address you?", errEmail:"A valid email is needed so your result is saved.", errServer:"Something got stuck. Please try again in a moment." },
    res: { head:"Your frequency right now", low:"Heavy", high:"Light",
      whatH:"What this says about you", archH:"Your frequency archetype",
      dimsH:"Your energy map", tipsH:"Tips to raise your frequency",
      planH:"Your 7-day frequency plan",
      planSub:"Built around your focus point. Check off day by day - progress is saved on your device.",
      focusH:"Your focus point",
      sent:"Your result is saved - right here, on your device ✨",
      share:"Share my frequency",
      shareMsg:"I took the frequency test and got {hz}Hz - {band}! Take it too:",
      disclaimer:"The frequency test is a self-reflection tool, not a medical or psychological diagnosis.",
      waExTitle:"Want to go deeper into your result?",
      waExText:"Your frequency is only the beginning. You can talk with me personally about your map, what came up and where to go from here - a simple conversation, no strings.",
      waExBtn:"Extended explanation on WhatsApp",
      waExNote:"A private chat with Michaela · free, no commitment",
      waMsg:"Hi! I took the frequency test and my result is {hz} ({band}). I'd love an extended explanation of my result",
      premTitle:"The Journey Continues ✨",
      premText:"Finished the 7-day plan and feeling it start to work? This is the only offer on this page: a quiet subscription for those who want to go deeper.",
      premF:["Personal frequency journal - track your energy daily","Weekly guided audio session - breath, meditation, frequencies","Downloadable sounds & frequencies library - updated monthly","Personal guidance for questions and stuck moments"],
      premPrice:"$8.99/month. No commitment, cancel anytime.",
      premBtn:"Join - monthly subscription",
      premNote:"Completely optional - the free plan stays free, always.",
      premDone:"A secure checkout page opened in a new tab ✨ See you inside",
      commTitle:"The «Rising Frequency» community 🌿",
      commText:"Want to actually raise your frequency, not just read about it? In our group you'll get one short daily tip: nutrition, breathing exercises, meditations, sounds and frequencies, and more practical tools for everyday. Join if you want - no obligation.",
      commBtn:"Join the group", commNote:"WhatsApp group · daily tips · leave anytime",
      day:"Day" },
    dims: { energy:"Energy & body", calm:"Inner calm", connection:"Connection & love", meaning:"Meaning & inspiration" },
    focusTips: {
      energy:"Your focus: energy & body. Your frequency is shaped in the small hours - water on waking, morning light, a consistent bedtime. Start with one good night and you'll feel the difference tomorrow.",
      calm:"Your focus: inner calm. Your mind works overtime without asking. 60 seconds of breathing before reacting - four counts in, six out - lowers that load more than any other tool.",
      connection:"Your focus: connection. Frequency rises in good company. One real conversation a week, phone away, moves the needle.",
      meaning:"Your focus: meaning & inspiration. Without a moment of inspiration in your day, the frequency slowly drains. Block ten minutes a day that are only yours - music, nature, creating - and protect them like a meeting."
    },
    tips: [
      ["🥗 Raising nutrition","Lemon water right after waking. Real food that serves your body: greens, nuts, fruit. Less sugar and processed food - nothing drops your frequency faster."],
      ["🌬️ Breathing","The 4-7-8 exercise: inhale 4 seconds, hold 7, release 8. Three rounds measurably lower cortisol and return your system to calm."],
      ["🧘 Meditation","Ten minutes of guided meditation a day. Even five changes the day. The key is a fixed time, not length."],
      ["🎵 Sounds & frequencies","Listen to 432Hz or 528Hz frequencies while working or before sleep. Slow instrumental music slows brain waves and calms the nervous system."],
      ["😴 Sleep","A fixed bedtime and screens off an hour before. Sleep is your main frequency charger - without it, everything else matters less."],
      ["🙏 Gratitude","Before bed: three small things that went well today. A week of practice shifts your mind's baseline from lack to abundance."],
      ["🏃 Movement","A 20-minute daily walk, ideally in daylight. Movement is the fastest physical way to raise frequency - it clears stress from the body."],
      ["📵 Digital cleanse","Less news, less scrolling, less content that drains you. Your frequency is the average of what you put into your head."]
    ],
    plans: {
      energy: [["Water + light","Right after waking: a glass of lemon water and 10 minutes near a window or outside. Bodies wake from light, not caffeine.","How: right after waking, before any caffeine - a glass of room-temperature water with squeezed lemon. Then 10 minutes by an open window or outside, no screen. Morning light sets your biological clock and helps tonight's sleep too."],
        ["A short walk","20 minutes at a pleasant pace. Not a workout - just moving the body.","How: head out for 20 minutes at a pace where you can comfortably talk. No goal, no tracking - two 10-minute walks count just the same. Daylight is best."],
        ["One good night","Screens off an hour before bed, a fixed lights-out time. Just tonight - feel the difference tomorrow.","How: an hour before bed, screens off (or brightness to minimum). Set a lights-out time and stick to it even if you don't fall asleep right away. Swap the screen for a book, calm music or a warm shower."],
        ["One clean meal","One meal today without sugar or processed food. Vegetables, protein, good fat.","How: pick one meal today (evening is ideal) with no sugar or processed food: vegetables, protein like eggs, chicken, fish or legumes, and good fat like olives, avocado or tahini. Not a diet - just one meal."],
        ["Morning stretch","5 minutes of stretching right after getting up. The body opens, energy flows.","How: 5 minutes right after getting up - gentle neck rolls, cat-cow stretch, arms up with a deep breath, a forward fold toward the legs. Breathe long inside each stretch, no bouncing."],
        ["Caffeine curfew","Last coffee/tea by 12:00. Let tonight's sleep start undisturbed.","How: your last cup of coffee or tea before 12:00. In the afternoon switch to water, mint water or caffeine-free herbal tea, so caffeine doesn't disturb tonight's sleep."],
        ["Nature + sleep","20 minutes in a park during the day, and an 8-hour night to finish. Compare how your body feels tomorrow.","How: 20 minutes somewhere green during the day, no headphones. At night - 8 hours in bed even if sleep takes time: lights off, phone out, quiet. In the morning, compare how your body feels to yesterday."]],
      calm: [["4-7-8 breathing","Three rounds in a quiet moment. That's the whole exercise - 90 seconds.","What 4-7-8 means: inhale through the nose for 4 seconds, hold the air for 7, exhale slowly through the mouth for 8 - that's one round. Do 3 rounds in a row, seated, eyes closed. The long exhale is what calms the nervous system."],
        ["Head dump","Before sleep: write everything running in your head onto paper. What's written can stay there.","How: before sleep, pen and paper (not your phone). Write everything running through your head - tasks, worries, ideas - no order, no filtering, 5 minutes. What's written can stay on the page instead of circling your head."],
        ["5-minute meditation","A short guided meditation at a fixed time. App, YouTube - whatever works.","How: play a short guided meditation - an app or YouTube (search '5 minute guided meditation'). Sit comfortably, close your eyes, follow the voice. If your mind wanders - that's natural, just return to the voice."],
        ["Silent walk","15 minutes with no headphones. No music, no podcast - just you and the street.","How: 15 minutes of walking with no music, podcast or conversation. Just look around and breathe. The quiet gives your head room to drain of stimulation."],
        ["Pause before reacting","Every time something frustrating comes up today: 60 seconds of breathing before responding.","How: the moment something frustrates you today - before replying in a message or out loud - take 60 seconds: a deep breath in through the nose, and an exhale twice as long. Only then respond."],
        ["10-minute meditation","Level up from yesterday - 10 minutes at your fixed time.","How: same practice as yesterday, just 10 minutes, at the same fixed time. Set a calendar reminder so it doesn't slip."],
        ["Week review","5 minutes: what helped you this week? Take it into next week.","How: 5 minutes with yourself: which practice moved you most this week? What was easy to fit into your day? Pick one and take it into next week."]],
      connection: [["A real message","Message one person you care about - no reason, just ask how they are.","How: choose one person who matters. Send a single message for no reason: 'Thought about you today - how are you?'. No long updates needed - the reaching out itself is the gift."],
        ["A phone call","10 minutes of voice instead of texts. Voice connects more than text.","How: instead of texting, call someone close for a 10-minute conversation. If it helps to schedule first, send 'Can we have a short call tonight?'. Voice carries warmth text can't."],
        ["A compliment","Tell someone something good you thought about them and didn't say.","How: recall something good you thought about someone and never said - and say it today, out loud or in writing. Specific beats generic: not 'you're amazing' but 'the way you handled that impressed me'."],
        ["Full listening","In one conversation today: phone face-down, eye to eye, no interrupting.","How: in one conversation today: phone face-down, eye to eye, no interrupting, not rehearsing your reply. Ask one more question before switching to talk about yourself."],
        ["Shared time","Set a short meetup with someone good - coffee, a walk, a talk.","How: put a short meetup (30-45 minutes) in your calendar with someone good: coffee, a shared walk, or just sitting. The point is it lands in the calendar, not in 'let's talk soon'."],
        ["A small ask","Ask for help with something small. Let someone matter to you.","How: ask for help with something small - a ride, an opinion, carrying something. It lets the other person feel they have something to give, and it bonds more than a gift."],
        ["Week review","5 minutes: which conversation moved you most? Make it a habit.","How: 5 minutes: which conversation this week moved you most? What about it did it? Choose how to turn it into a fixed habit - a weekly call, for example."]],
      meaning: [["Ten minutes of yours","Music, drawing, writing - something that moves your soul. Just you and it.","How: set 10 minutes that are only yours: music in headphones, drawing, writing, playing. No screen, no goal - you don't need to be good at it, just do it."],
        ["Nature","20 minutes in a green place. No phone, ideally alone.","How: 20 minutes somewhere green - a park, a trail, a beach. Phone in your pocket on silent, ideally alone. Stop once, look at something green and breathe three slow breaths."],
        ["Three gratitudes","Evening: three small things that went well today. Out loud or in writing.","How: in the evening before bed, three small things from today that were good - a good coffee, a conversation, a sunset. Say them out loud or write them down. Small is perfect."],
        ["Learning","15 minutes on a topic that fascinates you. Curiosity is a high frequency.","How: 15 minutes on something that fascinates you: an article, a video, a chapter. Curiosity itself is a high frequency - it opens the head to something new."],
        ["Dream journal","Write down one small dream you miss - without judging it.","How: write down one small dream you miss - something you've always wanted to do. No judgment, no action plan. Just give it a place on the page."],
        ["Small creation","Create something intentionally imperfect - and enjoy it. Fun is the goal.","How: create something intentionally imperfect - a childish drawing, an experimental dish, a tune on a box. The goal is the fun of doing, not the result. It trains letting go of control."],
        ["Intention for the week","5 minutes: what do you take from this week into the next?","How: 5 minutes of writing: what do you take from this week into the next - one habit, one insight. Write it down and put it somewhere you'll see."]]
    }
  }
};

// ---------- שאלות ----------
const BAND_MUSIC = {
  survival: { f1:174, f2:285, he_goal:"מרגיעות ומייצבות את המערכת", en_goal:"calm and steady the system", q:"174 Hz solfeggio healing music" },
  recovery: { f1:285, f2:396, he_goal:"מחדשות אנרגיה ומשחררות מתח", en_goal:"renew energy and release tension", q:"285 Hz solfeggio healing music" },
  growth: { f1:396, f2:417, he_goal:"משחררות מה שעוצר ותומכות בשינוי", en_goal:"release what's stuck and support change", q:"396 Hz solfeggio healing music" },
  flow: { f1:528, f2:639, he_goal:"מחזקות זרימה ופתיחות של הלב", en_goal:"strengthen flow and openness of the heart", q:"528 Hz healing music" },
  serenity: { f1:639, f2:852, he_goal:"מעמיקות בהירות וחיבור פנימי", en_goal:"deepen clarity and inner connection", q:"852 Hz solfeggio music" }
};
const MUSIC = {
  he: { title:"🎵 הפסקול שמעלה אותך",
    intro:"התדר שלך עכשיו: {hz}Hz. כדי להעלות אותו מומלץ להאזין לתדרי {f1}Hz ו{f2}Hz - תדרים ממסורת הסולפג'יו ש{goal}.",
    body:"איך עושים: 15-20 דקות ביום, ווליום נעים - בזמן עבודה, מקלחת או לפני השינה. אוזניות עדיפות אבל לא חובה. זו הזמנה להאטה, לא טיפול.",
    btn:"להאזין עכשיו לתדר {f1}Hz", note:"חינם ביוטיוב · אפשר לשמור לפלייליסט" },
  en: { title:"🎵 The soundtrack that raises you",
    intro:"Your frequency right now: {hz}Hz. To raise it, listen to {f1}Hz and {f2}Hz - solfeggio frequencies that {goal}.",
    body:"How: 15-20 minutes a day at a pleasant volume - while working, in the shower, or before sleep. Headphones are better but optional. This is an invitation to slow down, not a treatment.",
    btn:"Listen now to {f1}Hz", note:"Free on YouTube · easy to save to a playlist" }
};
function renderMusic() {
  const M = MUSIC[lang], B = BAND_MUSIC[(result && result.band && result.band.key) || "survival"] || BAND_MUSIC.survival;
  const el = $("musicCard");
  if (!el || !result) return;
  const goal = lang === "he" ? B.he_goal : B.en_goal;
  el.innerHTML = "<h3>" + M.title + "</h3><p>" + M.intro.replace("{hz}", result.hz).replace("{f1}", B.f1).replace("{f2}", B.f2).replace("{goal}", goal) + "</p><p>" + M.body + "</p><a class=\"btn-primary music-btn\" target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/results?search_query=" + encodeURIComponent(B.q) + "\">" + M.btn.replace("{f1}", B.f1) + "</a><p class=\"tiny\">" + M.note + "</p>";
}

const QUESTIONS = [
  { dim:"energy", he:"איך {אתה/את} {מרגיש/מרגישה} פיזית כש{אתה/את} {קם/קמה} בבוקר?", en:"How do you feel physically when you wake up?",
    he_opts:["{כבד, מתוח, עייף/כבדה, מתוחה, עייפה}","{עייף/עייפה} אבל {מתאושש/מתאוששת}","די {רענן/רעננה}","{מלא/מלאה} אנרגיה"],
    en_opts:["Heavy, tense, exhausted","Tired but recovering","Fairly refreshed","Full of energy"] },
  { dim:"energy", he:"איך נראית השינה שלך בלילה טיפוסי?", en:"What does your typical night's sleep look like?",
    he_opts:["פחות מ-6 שעות, שינה קטועה","6-7 שעות, נרדם מאוחר","7-8 שעות בדרך כלל","7-8 שעות, עמוקה וקבועה"],
    en_opts:["Under 6 hours, broken sleep","6-7 hours, late to bed","7-8 hours most nights","7-8 hours, deep and consistent"] },
  { dim:"energy", he:"איך הגוף שלך מגיב ליום לחוץ?", en:"How does your body respond to a stressful day?",
    he_opts:["נסגר: כאבי ראש, כתפיים, עייפות","מתח שמצטבר עד הערב","קצת מתח שמשתחרר מהר","נשאר רגוע ונעים"],
    en_opts:["It shuts down: headaches, tense shoulders, exhaustion","Tension builds up by evening","Some tension that releases fast","It stays calm and at ease"] },
  { dim:"calm", he:"מה קורה בראש שלך כש{אתה/את} {נשכב/נשכבת} לישון?", en:"What happens in your head when you lie down to sleep?",
    he_opts:["מחשבות רצות בלי הפסקה","{חוזר/חוזרת} על היום שעבר","{נרגע/נרגעת} אחרי כמה דקות","{נרגע/נרגעת} כמעט מיד"],
    en_opts:["Racing thoughts that won't stop","Replaying the day","I settle after a few minutes","I settle almost immediately"] },
  { dim:"calm", he:"כשקורה משהו מתסכל באמצע היום...", en:"When something frustrating happens mid-day...",
    he_opts:["זה הורס לי את היום","{נשאר/נשארת} {מתוח/מתוחה} לשעות","{מתעצבן/מתעצבנת} ו{משתחרר/משתחררת}","{נושם/נושמת}, מזיז, ו{ממשיך/ממשיכה}"],
    en_opts:["It ruins my whole day","I stay tense for hours","I get annoyed and let it go","I breathe, shift, and move on"] },
  { dim:"calm", he:"איך נשמעת הביקורת העצמית שלך?", en:"What does your inner critic sound like?",
    he_opts:["קשה ושיפוטית כמעט תמיד","ביקורתית יותר מתומכת","מאוזנת","בעיקר מעודדת ותומכת"],
    en_opts:["Harsh and judgmental most of the time","More critical than supportive","Balanced","Mostly encouraging and supportive"] },
  { dim:"connection", he:"כמה {אתה/את} {מרגיש/מרגישה} שיש לך אנשים שאכפת להם ממך?", en:"How much do you feel people genuinely care about you?",
    he_opts:["כמעט אף אחד","יש, אבל לא {מרגיש/מרגישה} {מחובר/מחוברת}","יש כמה אנשים טובים","{מוקף/מוקפת} בחום ואהבה"],
    en_opts:["Almost no one","There are some, but I don't feel connected","I have a few good people","I'm surrounded by warmth and love"] },
  { dim:"connection", he:"איך מפגשים חברתיים משפיעים עלייך?", en:"How do social encounters affect you?",
    he_opts:["{מתרוקן/מתרוקנת} מהר","נעים אבל שטחי","נעים ומחבר","ממלא אותי באנרגיה"],
    en_opts:["They drain me fast","Pleasant but shallow","Pleasant and connecting","They fill me with energy"] },
  { dim:"connection", he:"איך {אתה/את} {מרגיש/מרגישה} עם עצמך ברגעים שקטים?", en:"How do you feel with yourself in quiet moments?",
    he_opts:["לא נעים להיות איתי","חוסר נוחות מסוים","בסדר גמור","אהבה וקבלה עצמית"],
    en_opts:["Uncomfortable being with myself","Some discomfort","Perfectly fine","Self-love and acceptance"] },
  { dim:"meaning", he:"כמה זמן ביום יש לך למשהו שמזיז את הנשמה שלך? (יצירה, טבע, מוזיקה, למידה)", en:"How much time do you give to something that moves your soul? (creating, nature, music, learning)",
    he_opts:["כמעט אף פעם","לפעמים, במקרה","כמה פעמים בשבוע","כל יום"],
    en_opts:["Almost never","Sometimes, by chance","A few times a week","Every day"] },
  { dim:"meaning", he:"עד כמה {אתה/את} {עוצר/עוצרת} להרגיש הכרת תודה על משהו קטן?", en:"How often do you pause to feel gratitude for something small?",
    he_opts:["כמעט אף פעם","לפעמים נזכר","בדרך כלל {מוצא/מוצאת} משהו","תודה זה הרגל קבוע אצלי"],
    en_opts:["Almost never","Sometimes I remember","I usually find something","Gratitude is a fixed habit"] },
  { dim:"meaning", he:"מה עולה בך כש{אתה/את} {חושב/חושבת} על העתיד?", en:"What comes up when you think about the future?",
    he_opts:["דאגה ופחד","ערפל ואדישות","סקרנות בעיקר","התרגשות וציפייה"],
    en_opts:["Worry and fear","Fog and indifference","Mostly curiosity","Excitement and anticipation"] }
];

// ---------- טווחי תדר ----------
const BANDS = [
  { key:"survival", max: 250, he:"אזור ההישרדות", en:"Survival Zone",
    he_text:"המערכת שלך רצה על מצב הישרדות. זה לא אומר שמשהו לא בסדר איתך - זה אומר שהסוללה ריקה מזמן, והגוף והראש עובדים בכוח. בתדר הזה הכל מרגיש כבד: לקום, להחליט, להאמין. הבשורה הטובה: תדר זז. תנועה קטנה ועקבית מזיזה אותו מהר יותר ממה שמצפים.",
    en_text:"Your system is running on survival mode. It doesn't mean something is wrong with you - it means the battery has been empty for a while, and body and mind are pushing on force. At this frequency everything feels heavy: getting up, deciding, believing. The good news: frequency moves. Small consistent motion shifts it faster than you'd expect." },
  { key:"recovery", max: 350, he:"אזור ההתאוששות", en:"Recovery Zone",
    he_text:"{אתה/את} בדרך. המערכת כבר לא בהישרדות מלאה, אבל עדיין נוסעת על רזרבה. יש רגעים של קלות - ואז הם נבלעים בחזרה בלחץ. זה בדיוק השלב שבו הרגלים קטנים ועקבים עושים את ההבדל הכי גדול - בין להישאר במקום לעלות.",
    en_text:"You're on the way. The system is no longer in full survival, but still running on reserve. There are moments of lightness - and then they get swallowed back by pressure. This is exactly the stage where small consistent habits make the biggest difference - between staying put and rising." },
  { key:"growth", max: 450, he:"אזור הצמיחה", en:"Growth Zone",
    he_text:"{אתה/את} באזור הצמיחה - כזה שבו החיים כבר לא נגדך. יש אנרגיה לשינוי, והראש מתחיל לעבוד איתך ולא נגדך. האתגר שלך הוא לא להתחיל, אלא להתמיד בלי להתיש את עצמך. באזור הזה עולים בתדר עם עקביות, לא עם עוצמה.",
    en_text:"You're in the growth zone - where life is no longer against you. There's energy for change, and your mind is starting to work with you instead of against you. Your challenge isn't starting - it's staying consistent without burning yourself out. In this zone you rise with consistency, not intensity." },
  { key:"flow", max: 550, he:"אזור הזרימה", en:"Flow Zone",
    he_text:"{אתה/את} על תדר של זרימה. דברים מסתדרים לך בקלות יחסית, ויש חיבור בין מה ש{אתה/את} {חושב/חושבת} למה שקורה. תדר כזה מושך אליו הזדמנויות ואנשים. העבודה שלך עכשיו היא שמירה - לא לקחת את הזרימה הזאת כמובן מאליו, ולהמשיך להזין אותה.",
    en_text:"You're on a flow frequency. Things align with relative ease, and there's a connection between what you think and what happens. A frequency like this attracts opportunities and people. Your work now is maintenance - not taking this flow for granted, and keeping feeding it." },
  { key:"serenity", max: 999, he:"אזור השלווה", en:"Serenity Zone",
    he_text:"תדר גבוה ויציב. שלווה פנימית שהיא לא רגע חולף אלא מצב ש{אתה/את} {יודע/יודעת} לחזור אליו. אנשים מרגישים את זה לידך. השלב הבא שלך הוא הדהוד - להיות עוגן של שקט לאנשים שמתחילים את הדרך.",
    en_text:"A high, stable frequency. An inner calm that isn't a passing moment but a state you know how to return to. People feel it around you. Your next step is amplification - being an anchor of calm for people starting their own climb." }
];

// ---------- ארכיטיפים ----------
const ARCHETYPES = {
  flow: { emoji:"🌊", he:["צינור של זרימה","כל ארבעת המימדים אצלך גבוהים - גוף, ראש, לב ונשמה בהרמוניה. {אתה/את} מהאנשים שמרגישים שהחיים זורמים איתם. האתגר היחיד שלך: לא להתמכר לזרימה עד כדי כך שתשכח לתחזק אותה."], en:["Conduit of Flow","All four dimensions are high for you - body, mind, heart and soul in harmony. You're one of those people who feel life flowing with them. Your only challenge: don't get so used to the flow that you forget to maintain it."] },
  phoenix: { emoji:"🔥", he:["פניקס בהתעוררות","{אתה/את} בתחתית של מעגל - וזה בדיוק המקום שממנו קמים. כל מה שנמצא עכשיו בנמוך הוא חומר גלם לעלייה הגדולה הבאה שלך. הדבר היחיד שאסור לך עכשיו: להתחיל הכל בבת אחת. דבר קטן אחד, היום."], en:["Phoenix Rising","You're at the bottom of a cycle - which is exactly where rises begin. Everything that's low right now is raw material for your next big climb. The one thing you must not do now: start everything at once. One small thing, today."] },
  battery: { emoji:"🔋", he:["סוללה בטעינה","הראש והלב שלך במקום טוב - אבל הגוף נשאר מאחור. {אתה/את} {מנהל/מנהלת} את היום יפה מהצוואר ומעלה ו{שוכח/שוכחת} שהתדר נבנה דרך הגוף: שינה, מים, אור, תנועה. העלייה שלך מתחילה בלילה טוב אחד."], en:["Battery Recharging","Your mind and heart are in a good place - but the body got left behind. You're the type who manages beautifully from the neck up and forgets that frequency is built through the body: sleep, water, light, movement. Your rise starts with one good night."] },
  engine: { emoji:"🏎️", he:["מנוע חם","יש לך כוח, כיוון ודרייב - אבל הראש עובד שעות נוספות ולא מגיע לנוח. {אתה/את} {הטיפוס/הטיפוסית} ש{מספיק/מספיקה} לעשות הכל, רק שהמערכת עצור לוחצת על הדוושה גם כשאין צורך. נשימה ושקט הם הדלק שיחזיר לך את הכוח."], en:["Hot Engine","You've got power, direction and drive - but your mind works overtime and never gets to rest. You're the type who gets everything done, only the system keeps pressing the pedal even when there's no need. Breath and quiet are the fuel that will return your power."] },
  island: { emoji:"🏝️", he:["אי של אחד","יש לך המון לתת - אבל הקווים לחוץ מנותקים. {אתה/את} {מתפקד/מתפקדת} יפה לבד, ובדיוק בגלל זה קל לשכוח שתדר גבוה נבנה בחברת אנשים. שיחה אחת אמיתית שווה יותר משבוע של סקרול."], en:["Lone Island","You have a lot to give - but the lines outward are disconnected. You function well alone, and that's exactly why it's easy to forget that high frequency is built in company. One real conversation is worth more than a week of scrolling."] },
  spark: { emoji:"✨", he:["{מחפש/מחפשת} את הניצוץ","המערכת שלך עובדת, אבל בלי האש שמדליקה אותך. חסר לך רגע של השראה ביום - הדבר הקטן שגורם לך להרגיש {חי/חיה}. זה לא צריך להיות גדול: עשר דקות של מוזיקה, טבע או יצירה - והניצוץ חוזר."], en:["Spark Seeker","Your system works - but without the fire that lights you up. You're missing a moment of inspiration in your day - the small thing that makes you feel alive. It doesn't have to be big: ten minutes of music, nature or creating - and the spark comes back."] },
  balance: { emoji:"⚖️", he:["{המאזן/המאזנת}","המימדים שלך מאוזנים לא רע בכלל - אין נקודה אדומה אחת גדולה. זה בסיס מעולה לעלייה: {בחר/בחרי} את המימד הכי נמוך שלך ו{תתחיל/תתחילי} שם, ו{תרגיש/תרגישי} איך כל השאר עולה איתו."], en:["The Balancer","Your dimensions are fairly balanced - no single big red point. That's an excellent base for rising: pick your lowest dimension and start there, and watch everything else rise with it."] }
};

// ---------- מצב ----------
let lang = (navigator.language || "he").toLowerCase().startsWith("he") ? "he" : "en";
let currentQ = 0;
let answers = [];
let insights = { drain: [], fill: [] };
let insightStage = 0; // 0=drain, 1=fill
let user = { name: "", email: "" };
let result = null;
let gender = localStorage.getItem("freqGender") || "";
function G(s){ if(typeof s!=="string"||!s) return s; return s.replace(/\{([^{}]+)\/([^{}]+)\}/g, gender==="f"?"$2":"$1"); }
function setGender(g){ gender=g; localStorage.setItem("freqGender",g); applyI18n(); if(!$("screen-quiz").classList.contains("hidden")) renderQuestion(); if(!$("screen-insight").classList.contains("hidden")) renderInsight(); if(result&&$("screen-result")&&!$("screen-result").classList.contains("hidden")){ renderPlan(); renderMusic(); } updateGenderUI(); }
function updateGenderUI(){ const gp=$("genderPick"); if(!gp) return; gp.style.display = lang==="he" ? "" : "none"; $("genderM").classList.toggle("active", gender==="m"); $("genderF").classList.toggle("active", gender==="f"); }

const $ = (id) => document.getElementById(id);
const SHOWS = ["screen-intro","screen-quiz","screen-interlude","screen-insight","screen-register","screen-result"];
function show(id) { SHOWS.forEach(s => $(s).classList.add("hidden")); $(id).classList.remove("hidden"); window.scrollTo(0, 0); }

// ---------- תרגום ממשק ----------
function applyI18n() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
  document.title = lang === "he" ? G("מבחן התדר | באיזה תדר {אתה/את}?") : "Frequency Test | What's your frequency?";
  document.querySelectorAll("[data-i]").forEach(el => {
    const path = el.getAttribute("data-i").split(".");
    let v = T[lang]; for (const k of path) v = v[k];
    if (typeof v === "string") el.innerHTML = G(v);
  });
  document.querySelectorAll("[data-i-ph]").forEach(el => {
    const path = el.getAttribute("data-i-ph").split(".");
    let v = T[lang]; for (const k of path) v = v[k];
    if (typeof v === "string") el.placeholder = G(v);
  });
  updateGenderUI();
  $("langHE").classList.toggle("active", lang === "he");
  $("langEN").classList.toggle("active", lang === "en");
}
function setLang(l) { lang = l; applyI18n(); if (!$("screen-quiz").classList.contains("hidden")) renderQuestion(); if (!$("screen-insight").classList.contains("hidden")) renderInsight(); }

// ---------- חלקיקי רקע ----------
function spawnParticles() {
  const wrap = $("particles");
  for (let i = 0; i < 14; i++) {
    const p = document.createElement("div");
    p.className = "pt";
    const size = 2 + Math.random() * 4;
    p.style.width = p.style.height = size + "px";
    p.style.left = (Math.random() * 100) + "vw";
    p.style.animationDuration = (14 + Math.random() * 20) + "s";
    p.style.animationDelay = (-Math.random() * 30) + "s";
    p.style.background = Math.random() > .5 ? "rgba(244,197,66,.5)" : "rgba(142,227,247,.35)";
    wrap.appendChild(p);
  }
}

// ---------- חידון ----------
function startQuiz() { currentQ = 0; answers = []; renderQuestion(); show("screen-quiz"); }

function renderQuestion() {
  const q = QUESTIONS[currentQ];
  $("qNum").textContent = currentQ + 1;
  $("progressFill").style.width = ((currentQ + 1) / QUESTIONS.length * 100) + "%";
  $("qText").textContent = G(q[lang]);
  const opts = $("qOptions");
  opts.innerHTML = "";
  (lang === "he" ? q.he_opts : q.en_opts).forEach((label, i) => {
    const b = document.createElement("button");
    b.className = "opt";
    b.textContent = G(label);
    b.onclick = () => pick(i, b);
    opts.appendChild(b);
  });
}

function pick(i, btn) {
  if (currentQ >= QUESTIONS.length) return;
  btn.parentElement.querySelectorAll(".opt").forEach(o => o.classList.remove("picked"));
  btn.classList.add("picked");
  answers[currentQ] = i + 1;
  setTimeout(() => {
    currentQ++;
    if (currentQ === 6) { show("screen-interlude"); return; }
    if (currentQ >= QUESTIONS.length) { insightStage = 0; renderInsight(); show("screen-insight"); return; }
    renderQuestion();
  }, 300);
}

function afterInterlude() { renderQuestion(); show("screen-quiz"); }

// ---------- שאלות תובנה ----------
function renderInsight() {
  const L = T[lang].insight;
  const isDrain = insightStage === 0;
  $("insightText").textContent = G(isDrain ? L.drainQ : L.fillQ);
  $("insightHint").textContent = G(L.hint);
  $("insightNext").textContent = G(L.next);
  const opts = $("insightOptions");
  opts.innerHTML = "";
  (isDrain ? L.drainOpts : L.fillOpts).forEach((label, i) => {
    const b = document.createElement("button");
    b.className = "opt";
    b.textContent = G(label);
    const key = isDrain ? "drain" : "fill";
    if (insights[key].includes(i)) b.classList.add("picked");
    b.onclick = () => {
      const arr = insights[key];
      const pos = arr.indexOf(i);
      if (pos >= 0) arr.splice(pos, 1);
      else { if (arr.length >= 2) arr.shift(); arr.push(i); }
      renderInsight();
    };
    opts.appendChild(b);
  });
}

function insightNext() {
  if (insightStage === 0) { insightStage = 1; renderInsight(); return; }
  show("screen-register");
}

// ---------- חישוב תוצאה ----------
function computeResult() {
  const score = answers.reduce((a, b) => a + b, 0);
  const hz = Math.round(150 + (score - 12) / 36 * 470);
  const band = BANDS.find(b => hz <= b.max);
  const dims = { energy: 0, calm: 0, connection: 0, meaning: 0 };
  QUESTIONS.forEach((q, i) => { dims[q.dim] += answers[i]; });
  const dimArr = Object.entries(dims).map(([k, v]) => ({ key: k, score: v, pct: Math.round((v - 3) / 9 * 100) }));
  const weakest = dimArr.slice().sort((a, b) => a.score - b.score)[0];
  const avg = dimArr.reduce((a, d) => a + d.pct, 0) / 4;
  // ארכיטיפ לפי תבנית
  let arch;
  const byKey = k => dimArr.find(d => d.key === k).pct;
  if (avg >= 72) arch = ARCHETYPES.flow;
  else if (avg <= 34) arch = ARCHETYPES.phoenix;
  else if (byKey("energy") === Math.min(...dimArr.map(d => d.pct)) && byKey("energy") < 48) arch = ARCHETYPES.battery;
  else if (byKey("calm") === Math.min(...dimArr.map(d => d.pct)) && byKey("calm") < 48) arch = ARCHETYPES.engine;
  else if (byKey("connection") === Math.min(...dimArr.map(d => d.pct)) && byKey("connection") < 48) arch = ARCHETYPES.island;
  else if (byKey("meaning") === Math.min(...dimArr.map(d => d.pct)) && byKey("meaning") < 48) arch = ARCHETYPES.spark;
  else arch = ARCHETYPES.balance;
  return { score, hz, band, dims: dimArr, weakest, arch };
}

// ---------- הרשמה ----------
async function submitRegister() {
  const L = T[lang].reg;
  const name = $("regName").value.trim();
  const email = $("regEmail").value.trim();
  const err = $("regErr");
  err.textContent = "";
  if (name.length < 2) { err.textContent = G(L.errName); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { err.textContent = G(L.errEmail); return; }
  const btn = $("regBtn");
  btn.disabled = true;
  user = { name, email };
  try {
    const res = await fetch(FREQ_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, lang, answers: answers.slice(0, 12), drain: insights.drain, fill: insights.fill, website: $("website").value })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error("bad");
    result = computeResult();
    renderResult(!!data.mailed);
  } catch (e) {
    err.textContent = G(L.errServer);
    btn.disabled = false;
  }
}

// ---------- תוצאה ----------
function renderResult(mailed) {
  const L = T[lang].res;
  show("screen-result");
  applyI18n();
  // מספר מונפש
  const target = result.hz;
  let cur = 0;
  const step = Math.max(1, Math.round(target / 45));
  const iv = setInterval(() => {
    cur += step;
    if (cur >= target) { cur = target; clearInterval(iv); }
    $("hzNum").textContent = cur;
  }, 28);
  $("bandName").textContent = result.band[lang];
  const pct = Math.min(100, Math.max(0, (target - 150) / 470 * 100));
  setTimeout(() => { $("scaleMarker").style.left = pct + "%"; }, 300);
  // ארכיטיפ
  const archIdx = lang === "he" ? 0 : 1;
  $("archEmoji").textContent = result.arch.emoji;
  $("archTitle").textContent = result.arch[lang === "he" ? "he" : "en"][archIdx === 0 ? 0 : 0];
  // כותרת ארכיטיפ
  const archArr = result.arch[lang === "he" ? "he" : "en"];
  $("archTitle").textContent = L.archH;
  $("archTitle").innerHTML = '<span style="color:#f2f0fa;">' + G(archArr[0]) + '</span> <span style="font-size:13px;color:#8ee3f7;">· ' + L.archH + '</span>';
  $("archText").textContent = G(archArr[1]);
  // טקסט פס
  $("bandText").textContent = user.name + ", " + G(result.band[lang === "he" ? "he_text" : "en_text"]);
  renderMusic();
  // ראדר
  drawRadar(result.dims);
  // מימדים
  const dimBars = $("dimBars");
  dimBars.innerHTML = "";
  result.dims.forEach(d => {
    const row = document.createElement("div");
    row.className = "dim";
    row.innerHTML = '<div class="dim-row"><span class="dim-name">' + T[lang].dims[d.key] + '</span><span class="dim-score">' + d.pct + '%</span></div><div class="dim-bar"><div class="dim-fill"></div></div>';
    dimBars.appendChild(row);
    setTimeout(() => { row.querySelector(".dim-fill").style.width = d.pct + "%"; }, 200);
  });
  // תובנה אישית מהבחירות
  const I = T[lang].insight;
  let insightHtml = "";
  if (insights.drain.length || insights.fill.length) {
    const L2 = T[lang];
    const drainTxt = insights.drain.length ? I.drainOpts[insights.drain[0]] : "";
    const fillTxt = insights.fill.length ? I.fillOpts[insights.fill[0]] : "";
    let txt = I.insightText;
    txt = txt.replace("{drain}", drainTxt || "").replace("{fill}", fillTxt || "");
    if (!drainTxt) txt = txt.split(" - ")[0];
    insightHtml = "<h3>🔍 " + (lang === "he" ? G("התובנה שלך") : "Your insight") + "</h3><p>" + G(txt) + "</p>";
  }
  $("insightCard").innerHTML = insightHtml;
  $("insightCard").style.display = insightHtml ? "" : "none";
  // מוקד
  $("focusCard").innerHTML = "<h3>🎯 " + L.focusH + "</h3><p>" + G(T[lang].focusTips[result.weakest.key]) + "</p>";
  // תוכנית 7 ימים
  renderPlan();
  // טיפים
  const tips = $("tipsGrid");
  tips.innerHTML = "";
  T[lang].tips.forEach(([t, body]) => {
    const el = document.createElement("div");
    el.className = "tip";
    el.innerHTML = "<b>" + G(t) + "</b><p>" + G(body) + "</p>";
    tips.appendChild(el);
  });
  // קהילה
  // פרימיום: המשך הדרך
  $("premTitle").textContent = G(T[lang].res.premTitle);
  $("premText").textContent = G(T[lang].res.premText);
  $("premList").innerHTML = T[lang].res.premF.map(f => "<div class=\"prem-item\"><span>✦</span><span>" + f + "</span></div>").join("");
  $("premPrice").textContent = T[lang].res.premPrice;
  $("premBtn").textContent = T[lang].res.premBtn;
  $("premNote").textContent = T[lang].res.premNote;
  const pb = $("premBtn");
  if (!pb.dataset.bound) {
    pb.dataset.bound = "1";
    pb.addEventListener("click", () => {
      pb.disabled = true;
      try {
        fetch(FREQ_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind: "premium", name: user.name, email: user.email, lang: lang, hz: (typeof result !== "undefined" && result) ? result.hz : null }) }).catch(function(){});
      } catch (e) {}
      window.open("https://pay.grow.link/MTA1MjM4~5f01b38b465cc85553966f255ca28195-NDE4NjIwOA", "_blank");
      $("premiumBlock").classList.add("joined");
      pb.classList.add("hidden");
      $("premNote").classList.add("hidden");
      const done = $("premDone");
      done.textContent = T[lang].res.premDone;
      done.classList.remove("hidden");
    });
  }
  // הסבר מורחב בוואטסאפ
  $("waExplainTitle").textContent = G(T[lang].res.waExTitle);
  $("waExplainText").textContent = G(T[lang].res.waExText);
  $("waExplainNote").textContent = T[lang].res.waExNote;
  const waBtn = $("waExplainBtn");
  waBtn.textContent = T[lang].res.waExBtn;
  const bandTxt = result && result.band && result.band[lang] ? result.band[lang] : "";
  const waMsg = G(T[lang].res.waMsg).replace("{hz}", result ? result.hz : "").replace("{band}", bandTxt);
  waBtn.href = "https://wa.me/972559741578?text=" + encodeURIComponent(waMsg + (user.name ? " - " + user.name : ""));
  $("communityTitle").textContent = G(T[lang].res.commTitle);
  $("communityText").textContent = G(T[lang].res.commText);
  const url = (window.FREQ_CONFIG && window.FREQ_CONFIG.whatsappGroupUrl) || "";
  const join = $("communityJoin");
  if (url) { join.href = url; join.textContent = T[lang].res.commBtn; join.style.display = ""; }
  else { join.style.display = "none"; }
  $("communityNote").textContent = T[lang].res.commNote;
  // מייל
  $("sentNote").textContent = L.sent;
  // קונפטי
  confetti();
}

// ---------- גרף ראדר ----------
function drawRadar(dims) {
  const cv = $("radar");
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height, cx = W / 2, cy = H / 2, R = 105;
  const labels = { he: ["אנרגיה","שקט","חיבור","משמעות"], en: ["Energy","Calm","Connection","Meaning"] }[lang];
  const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI]; // למעלה, ימין, למטה, שמאל
  let t0 = null;
  function frame(ts) {
    if (!t0) t0 = ts;
    const prog = Math.min(1, (ts - t0) / 1100);
    const ease = 1 - Math.pow(1 - prog, 3);
    ctx.clearRect(0, 0, W, H);
    // רשת
    ctx.strokeStyle = "rgba(255,255,255,.12)";
    ctx.lineWidth = 1;
    for (const f of [0.25, 0.5, 0.75, 1]) {
      ctx.beginPath();
      angles.forEach((a, i) => {
        const x = cx + Math.cos(a) * R * f, y = cy + Math.sin(a) * R * f;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.stroke();
    }
    angles.forEach(a => {
      ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
      ctx.stroke();
    });
    // תוויות
    ctx.fillStyle = "#b9b3d6";
    ctx.font = "600 13px Heebo, sans-serif";
    ctx.textAlign = "center";
    labels.forEach((lbl, i) => {
      const a = angles[i];
      const lx = cx + Math.cos(a) * (R + 24), ly = cy + Math.sin(a) * (R + 20);
      ctx.fillText(lbl, lx, ly + 4);
    });
    // פוליגון
    ctx.beginPath();
    dims.forEach((d, i) => {
      const a = angles[i];
      const r = R * (d.pct / 100) * ease;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "rgba(244,197,66,.45)");
    grad.addColorStop(1, "rgba(124,92,255,.35)");
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = "#f4c542";
    ctx.lineWidth = 2;
    ctx.stroke();
    // נקודות
    dims.forEach((d, i) => {
      const a = angles[i];
      const r = R * (d.pct / 100) * ease;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#fff"; ctx.fill();
    });
    if (prog < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// ---------- תוכנית 7 ימים ----------
function planKey() { return "freqPlan-" + user.email; }
function renderPlan() {
  const L = T[lang].res;
  const plan = T[lang].plans[result.weakest.key];
  const saved = JSON.parse(localStorage.getItem(planKey()) || "[]");
  const grid = $("planGrid");
  grid.innerHTML = "";
  plan.forEach((day, i) => {
    const el = document.createElement("div");
    el.className = "day" + (saved.includes(i) ? " done" : "");
    el.innerHTML = '<div class="box" title="' + (lang === "he" ? "סימון ביצוע" : "Mark done") + '">' + (saved.includes(i) ? "✓" : "") + '</div><div class="day-body"><div class="day-num">' + L.day + " " + (i + 1) + '</div><div class="day-title">' + G(day[0]) + '</div><div class="day-desc">' + G(day[1]) + '</div><div class="day-how">' + G(day[2] || "") + '</div><div class="day-more">' + (lang === "he" ? "לפירוט המלא - לחצו ▾" : "Full instructions ▾") + '</div></div>';
    el.onclick = () => el.classList.toggle("open");
    el.querySelector(".box").onclick = (e) => { e.stopPropagation(); toggleDay(i); };
    grid.appendChild(el);
  });
  updatePlanProgress(saved.length);
}
function toggleDay(i) {
  const saved = JSON.parse(localStorage.getItem(planKey()) || "[]");
  const pos = saved.indexOf(i);
  if (pos >= 0) saved.splice(pos, 1); else saved.push(i);
  localStorage.setItem(planKey(), JSON.stringify(saved));
  renderPlan();
}
function updatePlanProgress(n) {
  $("planCount").textContent = n + "/7";
  $("planFill").style.width = (n / 7 * 100) + "%";
}

// ---------- קונפטי ----------
function confetti() {
  const cv = $("confetti");
  const ctx = cv.getContext("2d");
  cv.width = innerWidth; cv.height = innerHeight;
  const colors = ["#f4c542", "#7c5cff", "#8ee3f7", "#25d366", "#fff"];
  const parts = [];
  for (let i = 0; i < 70; i++) {
    parts.push({ x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight * .25, vx: (Math.random() - .5) * 9, vy: -4 - Math.random() * 7, s: 3 + Math.random() * 5, c: colors[Math.floor(Math.random() * colors.length)], rot: Math.random() * Math.PI, vr: (Math.random() - .5) * .3, life: 0 });
  }
  let frames = 0;
  function step() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    parts.forEach(p => {
      p.life++;
      p.x += p.vx; p.y += p.vy; p.vy += .25; p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, 1 - p.life / 110);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6);
      ctx.restore();
    });
    if (frames++ < 130) requestAnimationFrame(step);
    else ctx.clearRect(0, 0, cv.width, cv.height);
  }
  requestAnimationFrame(step);
}

// ---------- שיתוף ----------
function shareResult() {
  const L = T[lang].res;
  const msg = G(L.shareMsg).replace("{hz}", result.hz).replace("{band}", result.band[lang]);
  const url = (window.FREQ_CONFIG && window.FREQ_CONFIG.shareUrl) || location.origin + "/frequency/";
  const full = msg + " " + url;
  if (navigator.share) { navigator.share({ text: full }).catch(() => {}); return; }
  window.open("https://wa.me/?text=" + encodeURIComponent(full), "_blank");
}

// ---------- אתחול ----------
applyI18n();
spawnParticles();
