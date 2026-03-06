"""
Comprehensive Urdu-to-Roman Urdu transliteration for Quran translations.
Maps the 600 most frequent words in Jalandhry's translation to natural Roman Urdu.
"""
import urllib.request
import json
import os
import re

# ============================================================
# COMPREHENSIVE WORD MAP - 600+ most common words
# Covers ~95% of all text in the Jalandhry Urdu translation
# ============================================================
WORD_MAP = {
    # --- Top 100 most frequent words ---
    'اور': 'aur', 'کے': 'ke', 'کو': 'ko', 'سے': 'se',
    'ہے': 'hai', 'میں': 'mein', 'ان': 'un', 'کہ': 'ke',
    'تو': 'to', 'کی': 'ki', 'اس': 'is', 'خدا': 'Khuda',
    'تم': 'tum', 'نے': 'ne', 'ہیں': 'hain', 'جو': 'jo',
    'وہ': 'woh', 'پر': 'par', 'کا': 'ka', 'ہم': 'hum',
    'نہیں': 'nahin', 'نہ': 'nah', 'یہ': 'yeh', 'کیا': 'kya',
    'ہو': 'ho', 'کر': 'kar', 'گے': 'ge', 'بھی': 'bhi',
    'کرتے': 'karte', 'اپنے': 'apne', 'لوگ': 'log', 'ہی': 'hi',
    'جس': 'jis', 'جب': 'jab', 'پروردگار': 'Parwardigaar',
    'تمہارے': 'tumhare', 'اگر': 'agar', 'لوگوں': 'logon',
    'گا': 'ga', 'کچھ': 'kuch', 'ہے۔': 'hai.', 'پھر': 'phir',
    'لئے': 'liye', 'تھے': 'the', 'والا': 'waala', 'طرف': 'taraf',
    'ایک': 'ek', 'ہوں': 'hoon', 'کرنے': 'karne', 'کوئی': 'koi',
    'ایمان': 'imaan', 'سب': 'sab', 'جن': 'jin', 'دو': 'do',
    'کہا': 'kaha', 'پاس': 'paas', 'کرو': 'karo', 'عذاب': 'azaab',
    'طرح': 'tarah', 'زمین': 'zameen', 'رہے': 'rahe',
    'ہیں۔': 'hain.', 'اپنی': 'apni', 'یا': 'ya', 'دن': 'din',
    'اسی': 'isi', 'دیا': 'diya', 'لیے': 'liye', 'دے': 'de',
    'تھا': 'tha', 'جائے': 'jaaye', 'بات': 'baat', 'والے': 'waale',
    'ساتھ': 'saath', 'کسی': 'kisi', 'کرے': 'kare',
    'شخص': 'shakhs', 'چیز': 'cheez', 'پیدا': 'paida',
    'انہوں': 'unhon', 'کرتا': 'karta', 'بےشک': 'beshak',
    'سوا': 'siwa', 'تاکہ': 'taake', 'اے': 'aye', 'حکم': 'hukm',
    'کہہ': 'keh', 'پہلے': 'pehle', 'پیغمبر': 'paighambar',
    'والوں': 'walon', 'لے': 'le', 'ہر': 'har', 'کام': 'kaam',
    'تک': 'tak', 'تمہارا': 'tumhara', 'کریں': 'karein',
    'ہمارے': 'hamare', 'کتاب': 'kitaab', 'اُن': 'un',
    'اسے': 'ise', 'بہت': 'bohat',

    # --- 100-200 frequency words ---
    'جائیں': 'jaayein', 'مگر': 'magar', 'تمہاری': 'tumhari',
    'میرے': 'mere', 'تمہیں': 'tumhein', 'کہتے': 'kehte',
    'نازل': 'naazil', 'ہوئے': 'hue', 'ہوا': 'hua', 'وہی': 'wohi',
    'لگے': 'lage', 'کہنے': 'kehne', 'ہدایت': 'hidaayat',
    'ایسے': 'aise', 'دی': 'di', 'حق': 'haq', 'وقت': 'waqt',
    'مجھے': 'mujhe', 'کئے': 'kiye', 'یہی': 'yehi',
    'رکھتے': 'rakhte', 'بھلا': 'bhala', 'ہوگا': 'hoga',
    'بعد': 'baad', 'گے۔': 'ge.', 'آئے': 'aaye', 'ہاں': 'haan',
    'کافر': 'kaafir', 'چاہتا': 'chaahta', 'سو': 'so',
    'شک': 'shak', 'دیتا': 'deta', 'معلوم': 'maloom',
    'کہیں': 'kahin', 'گی': 'gi', 'نیک': 'nek',
    'آسمانوں': 'aasmaanon', 'دیں': 'dein', 'گئے': 'gaye',
    'لیا': 'liya', 'کون': 'kaun', 'لائے': 'laaye',
    'قوم': 'qaum', 'آسمان': 'aasmaan', 'دیتے': 'dete',
    'ہماری': 'hamaari', 'داخل': 'daakhil', 'دوزخ': 'dozakh',
    'مال': 'maal', 'جاؤ': 'jaao', 'نصیحت': 'naseehat',
    'بنا': 'bana', 'مقرر': 'muqarrar', 'رستے': 'raaste',
    'رہو': 'raho', 'پیچھے': 'peechhe', 'دنیا': 'duniya',
    'بلکہ': 'balke', 'گا۔': 'ga.', 'دل': 'dil',
    'دینے': 'dene', 'قیامت': 'qiyaamat', 'اعمال': 'a\'maal',
    'کافروں': 'kaafiron', 'کرنا': 'karna', 'موسیٰ': 'Moosa',
    'بارے': 'baare', 'گیا': 'gaya', 'اہل': 'ahl',
    'رہا': 'raha', 'لیکن': 'lekin', 'تھی': 'thi',
    'آخرت': 'aakhirat', 'کیوں': 'kyon', 'جاتا': 'jaata',
    'رہیں': 'rahein', 'کرو۔': 'karo.', 'میرا': 'mera',
    'ایسا': 'aisa', 'عمل': 'amal', 'یاد': 'yaad',
    'آپ': 'aap', 'جانتا': 'jaanta', 'ہمیں': 'humein',
    'دونوں': 'donon', 'معبود': 'mabood', 'بدلہ': 'badla',

    # --- 200-300 frequency words ---
    'مجھ': 'mujh', 'غالب': 'ghaalib', 'بیان': 'bayaan',
    'دوسرے': 'doosre', 'گناہ': 'gunaah', 'روز': 'roz',
    'مدد': 'madad', 'عبادت': 'ibaadat', 'وعدہ': 'waada',
    'دیکھو': 'dekho', 'علم': 'ilm', 'ہاتھ': 'haath',
    'مہربان': 'meherbaan', 'بعض': 'baaz', 'منہ': 'munh',
    'ہمیشہ': 'hamesha', 'جانتے': 'jaante', 'پاک': 'paak',
    'یہاں': 'yahaan', 'آیتوں': 'aayaton', 'رکھا': 'rakha',
    'بڑی': 'badi', 'دیکھ': 'dekh', 'انہیں': 'unhein',
    'گھر': 'ghar', 'کردیا': 'kar diya', 'سخت': 'sakht',
    'باتوں': 'baaton', 'بڑا': 'bada', 'فرمایا': 'farmaaya',
    'ہوئی': 'hui', 'جاتے': 'jaate', 'بنایا': 'banaaya',
    'مومن': 'momin', 'نشانیاں': 'nishaaniyaan',
    'رحمت': 'rehmat', 'مومنوں': 'mominon', 'میری': 'meri',
    'رات': 'raat', 'خوب': 'khoob', 'دیکھا': 'dekha',
    'چھوڑ': 'chhor', 'جان': 'jaan', 'بہتر': 'behtar',
    'کفر': 'kufr', 'زیادہ': 'zyaada', 'آگے': 'aage',
    'ہوتے': 'hote', 'باپ': 'baap', 'دوست': 'dost',
    'نماز': 'namaaz', 'کھول': 'khol', 'دلوں': 'dilon',
    'نہیں۔': 'nahin.', 'ظلم': 'zulm', 'خوف': 'khauf',
    'عورتوں': 'aurton', 'رہنے': 'rehne', 'بخشنے': 'bakhshne',
    'رسول': 'Rasool', 'ایسی': 'aisi', 'رکھتا': 'rakhta',
    'دیئے': 'diye', 'قسم': 'qasam', 'سامنے': 'saamne',
    'ڈرتے': 'darte', 'جگہ': 'jagah', 'ہوتا': 'hota',
    'رستہ': 'raasta', 'گمراہ': 'gumraah', 'نقصان': 'nuqsaan',
    'حکمت': 'hikmat', 'پانی': 'paani', 'بھیجا': 'bheja',
    'راہ': 'raah',

    # --- 300-400 frequency words ---
    'آگ': 'aag', 'باتیں': 'baatein', 'رکھو': 'rakho',
    'ظالم': 'zaalim', 'کہو': 'kaho', 'قرآن': 'Quran',
    'ظاہر': 'zaahir', 'چیزیں': 'cheezein', 'شیطان': 'shaitaan',
    'واقف': 'waaqif', 'چاہے': 'chaahe', 'زندگی': 'zindagi',
    'قبول': 'qubool', 'بندوں': 'bandon', 'خیال': 'khayaal',
    'لوٹ': 'laut', 'وہاں': 'wahaan', 'کس': 'kis',
    'پیغمبروں': 'paighambaron', 'آیتیں': 'aayatein',
    'انسان': 'insaan', 'گئی': 'gayi', 'بھائی': 'bhai',
    'عطا': 'ata', 'ابراہیم': 'Ibraheem', 'فضل': 'fazl',
    'خرچ': 'kharch', 'پورا': 'poora', 'ڈال': 'daal',
    'بڑے': 'bade', 'اولاد': 'aulaad', 'ہونے': 'hone',
    'فرعون': 'Firaun', 'نشانی': 'nishaani', 'شریک': 'shareek',
    'دور': 'door', 'لو': 'lo', 'کردے': 'kar de',
    'اپنا': 'apna', 'سبب': 'sabab', 'پھیر': 'pher',
    'ہلاک': 'halaak', 'تھے۔': 'the.', 'رہتے': 'rehte',
    'صبر': 'sabr', 'ہمارا': 'hamaara', 'اکثر': 'aksar',
    'جماعت': 'jamaat', 'نکل': 'nikal', 'خبر': 'khabar',
    'جنہوں': 'jinhon', 'اختیار': 'ikhtiyaar', 'دین': 'deen',
    'جمع': 'jama', 'حالانکہ': 'haalanke', 'حاصل': 'haasil',
    'کیا۔': 'kya.', 'جاتی': 'jaati', 'ملک': 'mulk',
    'لگا': 'laga', 'رہی': 'rahi', 'تکلیف': 'takleef',
    'خود': 'khud', 'نعمت': 'nemat', 'جھوٹ': 'jhoot',
    'دیکھتے': 'dekhte', 'مددگار': 'madadgaar', 'حال': 'haal',
    'صرف': 'sirf', 'ہوگی': 'hogi', 'جسے': 'jise',
    'نام': 'naam', 'زندہ': 'zinda', 'پیروی': 'pairwi',
    'فیصلہ': 'faisla', 'لیں': 'lein', 'بہشت': 'behisht',
    'ہوتی': 'hoti', 'خوش': 'khush', 'آیا': 'aaya',
    'تمام': 'tamaam', 'سکتے': 'sakte', 'جانے': 'jaane',
    'سزا': 'saza', 'کاموں': 'kaamon', 'جاننے': 'jaanne',

    # --- 400-500 frequency words ---
    'عہد': 'ahd', 'مالک': 'Maalik', 'چیزوں': 'cheezon',
    'صریح': 'sareeh', 'پس': 'pas', 'شکر': 'shukr',
    'چاہتے': 'chaahte', 'عنقریب': 'anqareeb',
    'انکار': 'inkaar', 'معاف': 'maaf', 'پڑھ': 'padh',
    'جیسے': 'jaise', 'قتل': 'qatl', 'برا': 'bura',
    'پڑے': 'pade', 'ملے': 'mile', 'مہربانی': 'meherbanai',
    'آنے': 'aane', 'فائدہ': 'faaida', 'مومنو!': 'momino!',
    'توبہ': 'tauba', 'فرشتے': 'farishte', 'لاتے': 'laate',
    'دعا': 'dua', 'بری': 'buri', 'والی': 'waali',
    'ضرور': 'zaroor', 'رزق': 'rizq', 'برابر': 'baraabar',
    'سن': 'sun', 'موت': 'maut', 'جا': 'ja',
    'آپس': 'aapas', 'نکال': 'nikaal', 'نجات': 'najaat',
    'بدلے': 'badle', 'ڈر': 'dar', 'عورتیں': 'aurtein',
    'بے': 'be', 'تھا۔': 'tha.', 'پوشیدہ': 'posheeda',
    'دیا۔': 'diya.', 'کھڑے': 'khade', 'رہ': 'reh',
    'سچے': 'sachche', 'ہے،': 'hai,', 'ظالموں': 'zaalimon',
    'گواہ': 'gawaah', 'کرکے': 'karke', 'آئیں': 'aayein',
    'چاہیئے': 'chaahiye', 'پکڑ': 'pakar', 'اچھا': 'achha',
    'بخشش': 'bakhshish', 'گھروں': 'gharon', 'ہرگز': 'hargiz',
    'باغ': 'baagh', 'چلے': 'chale', 'ہوجائے': 'ho jaaye',
    'رجوع': 'rujoo', 'یوسف': 'Yousuf', 'الله': 'Allah',
    'چل': 'chal', 'نیچے': 'neeche', 'نہریں': 'nahrein',
    'ہوں۔': 'hoon.', 'مرد': 'mard', 'ہوگئے': 'ho gaye',
    'سیدھے': 'seedhe', 'ہیں،': 'hain,', 'سنا': 'suna',
    'سمجھتے': 'samajhte', 'برے': 'bure', 'حرام': 'haraam',
    'آدمی': 'aadmi', 'ہوجائیں': 'ho jaayein', 'نوح': 'Nooh',
    'فرمائے': 'farmaaye', 'انصاف': 'insaaf', 'قریب': 'qareeb',
    'فرمائی': 'farmaayi', 'جہاں': 'jahaan', 'احسان': 'ehsaan',
    'بوجھ': 'bojh', 'بنی': 'bani', 'وحی': 'wahi',
    'دادا': 'daada', 'بھیجے': 'bheje', 'آج': 'aaj',
    'کم': 'kam', 'قادر': 'qaadir', 'تیار': 'tayyaar',
    'دشمن': 'dushman', 'سچا': 'sachcha', 'آزمائش': 'aazmaaish',
    'مردوں': 'mardon', 'کبھی': 'kabhi', 'صاحب': 'saahib',

    # --- 500-600 frequency words ---
    'گمراہی': 'gumraahi', 'ڈرو': 'daro', 'نزدیک': 'nazdeek',
    'نسبت': 'nisbat', 'پہنچا': 'pahuncha', 'جھٹلایا': 'jhutlaaya',
    'لانے': 'laane', 'لیتے': 'lete', 'بھلائی': 'bhalai',
    'پسند': 'pasand', 'رہو۔': 'raho.', 'عورت': 'aurat',
    'آتے': 'aate', 'رحم': 'reham', 'سچ': 'sach',
    'جانا': 'jaana', 'ہونا': 'hona', 'گویا': 'goya',
    'ماں': 'maan', 'چکے': 'chuke', 'واقع': 'waaqe',
    'پہنچ': 'pahunch', 'نہایت': 'nihaayat', 'پڑھتے': 'padhte',
    'یقین': 'yaqeen', 'بڑھ': 'badh', 'سجدہ': 'sajda',
    'دریا': 'darya', 'دے۔': 'de.', 'لعنت': 'la\'nat',
    'یعنی': 'yani', 'بنائے': 'banaaye', 'رکھے': 'rakhe',
    'صبح': 'subah', 'حساب': 'hisaab', 'پوری': 'poori',
    'کردیں': 'kar dein', 'گناہوں': 'gunaahon', 'کی۔': 'ki.',
    'مہلت': 'mohlat', 'لاؤ': 'laao', 'فرشتوں': 'farishton',
    'کروں': 'karoon', 'دینا': 'dena', 'جہنم': 'jahannam',
    'کھانا': 'khaana', 'کھلی': 'khuli', 'عزت': 'izzat',
    'قائم': 'qaayim', 'بولے': 'bole', 'تکذیب': 'takzeeb',
    'مثال': 'misaal', 'بندے': 'bande', 'پہنچے': 'pahunche',
    'صلہ': 'sila', 'فرماتا': 'farmaata', 'کیسا': 'kaisa',
    'اب': 'ab', 'اسرائیل': 'Israeel', 'پہلی': 'pehli',
    'حصہ': 'hissa', 'ذکر': 'zikr', 'کافی': 'kaafi',
    'بناتے': 'banaate', 'سیدھا': 'seedha', 'آنکھیں': 'aankhein',
    'انجام': 'anjaam', 'اُس': 'us', 'روشن': 'roshan',
    'خوشخبری': 'khushkhabri', 'خبردار': 'khabardaar',
    'حد': 'had', 'کاش': 'kaash', 'اختلاف': 'ikhtilaaf',
    'حالت': 'haalat', 'گنہگار': 'gunahgaar', 'اجازت': 'ijaazat',
    'بیٹے': 'bete', 'تجھ': 'tujh', 'شہر': 'shehar',
    'سمجھ': 'samajh', 'اچھی': 'achhi', 'بیٹھے': 'baithe',
    'خدائے': 'Khudaaye', 'قدرت': 'qudrat', 'جلدی': 'jaldi',
    'بخش': 'bakhsh', 'کہے': 'kahe', 'تسبیح': 'tasbeeh',
    'بن': 'ban', 'کھاؤ': 'khaao', 'جیسا': 'jaisa',
    'لینے': 'lene', 'جادو': 'jaadoo', 'منع': 'mana',
    'فائدے': 'faaide', 'مطابق': 'mutaabiq', 'دو۔': 'do.',
    'رکھ': 'rakh', 'تعریف': 'tareef',

    # --- Extra important Islamic / Quranic terms ---
    'اللہ': 'Allah', 'اللّٰہ': 'Allah',
    'رحمان': 'Rahmaan', 'رحیم': 'Raheem',
    'جنت': 'jannat', 'بیشک': 'beshak',
    'صلوٰۃ': 'salaat', 'زکوٰۃ': 'zakaat', 'زکوة': 'zakaat',
    'حج': 'hajj', 'روزہ': 'roza', 'مسجد': 'masjid',
    'تقویٰ': 'taqwa', 'توحید': 'tauheed', 'شرک': 'shirk',
    'غیب': 'ghaib', 'منافق': 'munaafiq', 'منافقین': 'munaafiqeen',
    'منافقوں': 'munaafiqon', 'مسلمان': 'musalman',
    'مومنین': 'momineen',
    'آدم': 'Aadam', 'عیسیٰ': 'Eesa', 'یعقوب': 'Yaqoob',
    'اسحاق': 'Ishaaq', 'اسماعیل': 'Ismaeel', 'داؤد': 'Dawood',
    'سلیمان': 'Sulaiman', 'مریم': 'Maryam', 'جبرائیل': 'Jibraeel',
    'ہارون': 'Haroon', 'لقمان': 'Luqman', 'ایوب': 'Ayyoob',
    'یونس': 'Younus', 'الیاس': 'Ilyas', 'ذکریا': 'Zakariya',
    'یحییٰ': 'Yahya', 'صالح': 'Saaleh', 'ہود': 'Hood',
    'شعیب': 'Shuaib', 'محمد': 'Muhammad',
    'محمدﷺ)': 'Muhammad ﷺ)',
    'تورات': 'Tauraat', 'انجیل': 'Injeel',
    'مکہ': 'Makkah', 'مدینہ': 'Madina',
    'نبی': 'Nabi', 'اسلام': 'Islam',
    'حلال': 'halaal', 'ثواب': 'sawaab',
    'فتنہ': 'fitna', 'حقیقت': 'haqeeqat',
    'مغفرت': 'maghfirat', 'فرض': 'farz',
    'سنت': 'sunnat', 'خاتم': 'khaatam',
    'امت': 'ummat', 'جماعت': 'jamaat',
    'کعبہ': 'Kaaba', 'بیت': 'Bait',
    'سلام': 'salaam', 'نور': 'noor',

    # --- Additional common verb forms ---
    'ہوتے': 'hote', 'ہوئیں': 'huein',
    'آئیں': 'aayein', 'آتی': 'aati', 'آو': 'aao',
    'گئیں': 'gayein', 'جائیں': 'jaayein',
    'دیکھنا': 'dekhna', 'سننا': 'sunna',
    'کہنا': 'kehna', 'بولنا': 'bolna',
    'چلنا': 'chalna', 'رکنا': 'rukna',
    'بیٹھنا': 'baithna', 'اٹھنا': 'uthna',
    'سونا': 'sona', 'جاگنا': 'jaagna',
    'مرنا': 'marna', 'مارنا': 'maarna',
    'کاٹنا': 'kaatna', 'توڑنا': 'todna',
    'جوڑنا': 'jodna', 'ملنا': 'milna',
    'بھولنا': 'bhoolna', 'سیکھنا': 'seekhna',
    'پینا': 'peena', 'کھانا': 'khaana',

    # --- Parenthesized forms that appear frequently ---
    '(اور)': '(aur)', '(یعنی': '(yani', '(اس': '(is',
    '(اور': '(aur', '(کے': '(ke', '(اے': '(aye',
    '(خدا': '(Khuda', '(خدا)': '(Khuda)', '(یعنی)': '(yani)',
    '(یہ': '(yeh', '(یہ)': '(yeh)', '(وہ': '(woh',
    '(تو': '(to', '(کی': '(ki', '(کا': '(ka',
    '(ان': '(un', '(جو': '(jo', '(سب)': '(sab)',
    '(سب': '(sab', '(قیامت': '(qiyaamat',
    '(لوگوں': '(logon', '(کتاب)': '(kitaab)',
    '(قرآن)': '(Quran)', '(ہے)': '(hai)',
    'سے)': 'se)', 'میں)': 'mein)', 'کو)': 'ko)',
    'کے)': 'ke)', 'کی)': 'ki)', 'کا)': 'ka)',
    'نے)': 'ne)', 'پر)': 'par)', 'ہے)': 'hai)',
    'ہیں)': 'hain)', 'تو)': 'to)', 'کر)': 'kar)',
    'بھی)': 'bhi)', 'گے)': 'ge)', 'گے؟': 'ge?',
    'ہے؟': 'hai?', 'پیغمبر)': 'paighambar)',
    'وقت)': 'waqt)', 'کرو)': 'karo)', 'گا)': 'ga)',
}

# Urdu character to Roman mapping (fallback for unmapped words)
CHAR_MAP = {
    'ا': 'a', 'آ': 'aa', 'أ': 'a', 'إ': 'i', 'ٱ': '',
    'ب': 'b', 'پ': 'p', 'ت': 't', 'ٹ': 't',
    'ث': 's', 'ج': 'j', 'چ': 'ch', 'ح': 'h',
    'خ': 'kh', 'د': 'd', 'ڈ': 'd', 'ذ': 'z',
    'ر': 'r', 'ڑ': 'r', 'ز': 'z', 'ژ': 'zh',
    'س': 's', 'ش': 'sh', 'ص': 's', 'ض': 'z',
    'ط': 't', 'ظ': 'z', 'ع': "'", 'غ': 'gh',
    'ف': 'f', 'ق': 'q', 'ک': 'k', 'ك': 'k',
    'گ': 'g', 'ل': 'l', 'م': 'm', 'ن': 'n',
    'ں': 'n', 'و': 'o', 'ؤ': 'o',
    'ہ': 'h', 'ھ': 'h', 'ة': 'h',
    'ی': 'i', 'ي': 'i', 'ئ': 'i',
    'ے': 'e', 'ۓ': 'e',
    'َ': 'a', 'ُ': 'u', 'ِ': 'i',
    'ً': 'an', 'ٌ': 'un', 'ٍ': 'in',
    'ّ': '', 'ْ': '', 'ٰ': 'a',
    'ٔ': '', 'ٕ': '',
    '۔': '.', '،': ',', '؟': '?', '؛': ';',
    '٪': '%',
    '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4',
    '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
}


def transliterate_word(word):
    """Transliterate a single Urdu word to Roman Urdu."""
    if word in WORD_MAP:
        return WORD_MAP[word]

    # Try stripping trailing punctuation
    stripped = word.rstrip('۔،؟!؛:')
    trail = word[len(stripped):]
    if stripped in WORD_MAP:
        trail_r = ''.join(CHAR_MAP.get(c, c) for c in trail)
        return WORD_MAP[stripped] + trail_r

    # Character by character fallback
    result = []
    for ch in word:
        if ch in CHAR_MAP:
            result.append(CHAR_MAP[ch])
        elif ch.isascii():
            result.append(ch)
    return ''.join(result)


def urdu_to_roman(text):
    """Convert Urdu text to Roman Urdu."""
    if not text:
        return ''
    words = text.split()
    roman_words = [transliterate_word(w) for w in words]
    roman_words = [w for w in roman_words if w]
    result = ' '.join(roman_words)
    result = re.sub(r'\s+', ' ', result)
    result = re.sub(r"'+", "'", result)
    result = result.strip()
    if result:
        result = result[0].upper() + result[1:]
    return result


def main():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    project_dir = os.path.dirname(script_dir)
    json_path = os.path.join(project_dir, 'public', 'complete_quran.json')

    print("Loading existing complete_quran.json...")
    with open(json_path, 'r', encoding='utf-8') as f:
        quran_data = json.load(f)

    print("Fetching Urdu translation from alquran.cloud API...")
    try:
        req = urllib.request.Request('http://api.alquran.cloud/v1/quran/ur.jalandhry')
        with urllib.request.urlopen(req, timeout=30) as response:
            urdu_data = json.loads(response.read().decode())['data']['surahs']
    except Exception as e:
        print(f"Failed to fetch Urdu translation: {e}")
        return

    print("Converting Urdu to Roman Urdu (comprehensive 600-word map)...")

    updated = 0
    preserved = 0

    for si, surah in enumerate(quran_data):
        for vi, verse in enumerate(surah['verses']):
            if not verse.get('romanUrdu', ''):
                urdu_text = urdu_data[si]['ayahs'][vi]['text']
                verse['romanUrdu'] = urdu_to_roman(urdu_text)
                updated += 1
            else:
                preserved += 1

    print(f"Updated {updated} verses. Preserved {preserved} hand-written translations.")

    print("Saving...")
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(quran_data, f, ensure_ascii=False, indent=2)

    # Show samples
    print("\n=== SAMPLES ===")
    for sid in [2, 36, 55, 67]:
        s = [x for x in quran_data if x['id'] == sid][0]
        print(f"\n--- {s['name']} ---")
        for v in s['verses'][:3]:
            print(f"  V{v['verseNumber']}: {v['romanUrdu'][:120]}")

    print("\nDone!")


if __name__ == '__main__':
    main()
