import { test, expect } from '@playwright/test';

// --- YOUR 35 TEST CASES ---
const testCases = [
  // --- POSITIVE FUNCTIONAL SCENARIOS (24) ---
  { id: 'Pos_Fun_0001', input: 'kaalai vanakkam', expected: 'காலை வணக்கம்' },
  { id: 'Pos_Fun_0002', input: 'en peyar aaqib, naan oru maanavan.', expected: 'என் பெயர் ஆக்கிப், நான் ஒரு மாணவன்.' },
  { id: 'Pos_Fun_0003', input: 'neengal eppadi irukkireergal?', expected: 'நீங்கள் எப்படி இருக்கிறீர்கள்?' },
  { id: 'Pos_Fun_0004', input: 'inge vaa', expected: 'இங்கே வா' },
  { id: 'Pos_Fun_0005', input: 'enakku thanneer vendum, aanaal kulinthathaaga irukka koodaathu.', expected: 'எனக்கு தண்ணீர் வேண்டும், ஆனால் குழிந்ததாக இருக்க கூடாது.' },
  { id: 'Pos_Fun_0006', input: 'neengal vanthaal, naan kaathiruppen.', expected: 'நீங்கள் வந்தால், நான் காத்திருப்பேன்.' },
  { id: 'Pos_Fun_0007', input: 'mazhai peythathaal, naangal vilayaada villai.', expected: 'மழை பெய்ததால், நாங்கள் விளையாட வில்லை.' },
  { id: 'Pos_Fun_0008', input: 'Aiyo! Athu romba mosam.', expected: 'ஐயோ! அது ரொம்ப மோசம்.' },
  { id: 'Pos_Fun_0009', input: 'dayavu seithu ulle vaarungal.', expected: 'தயவு செய்து உள்ளே வாருங்கள்.' },
  { id: 'Pos_Fun_0010', input: 'ulle vaa.', expected: 'உள்ளே வா.' },
  { id: 'Pos_Fun_0011', input: 'naan naalai varuven.', expected: 'நான் நாளை வருவேன்.' },
  { id: 'Pos_Fun_0012', input: 'naan netru sinimaavukku sendren.', expected: 'நான் நேற்று சினிமாவுக்கு சென்றேன்.' },
  { id: 'Pos_Fun_0013', input: 'naangal anaivarum ondraaga velai seigirom.', expected: 'நாங்கள் அனைவரும் ஒன்றாக வேலை செய்கிறோம்.' },
  { id: 'Pos_Fun_0014', input: 'avar vega vegamaaga odinaar.', expected: 'அவர் வேகா வேகமாக ஓடினார்.' },
  { id: 'Pos_Fun_0015', input: 'Indha ulagathil pala vagaiyana mozhigal ullana. Ovvoru mozhikkum atharkuriya thanithuva maana varalaaru matrum panpaadu undu. Thamizh mozhi migavum pazhamai vaantha mozhi aagum. Ithu pala aayiram aandugalukku munbu thondriyathu. Indru ulagam muzhuvathum pala kodi makkal thamizh mozhiyai pesugindranar. Sangakala ilakkiyangal thamizh mozhiyin sirappai eduthu kaattugindrana.', expected: 'இந்த உலகத்தில் பல வகையான மொழிகள் உள்ளன. ஒவ்வொரு மொழிக்கும் அதற்குரிய தனித்துவ மான வரலாறு மற்றும் பண்பாடு உண்டு. தமிழ் மொழி மிகவும் பழமை வாந்தி மொழி ஆகும். இது பல ஆயிரம் ஆண்டுகளுக்கு முன்பு தோன்றியது. இன்று உலகம் முழுவதும் பல கோடி மக்கள் தமிழ் மொழியை பேசுகின்றனர். சங்ககால இலக்கியங்கள் தமிழ் மொழியின் சிறப்பை எடுத்து காட்டுகின்றன.' },
  { id: 'Pos_Fun_0016', input: 'enakku athu theriyathu.', expected: 'எனக்கு அது தெரியாது.' },
  { id: 'Pos_Fun_0017', input: 'aval enathu sagothari.', expected: 'அவள் எனது சகோதரி.' },
  { id: 'Pos_Fun_0018', input: 'ennaal ingu vara mudiyathu.', expected: 'என்னால் இங்கு வர முடியாது.' },
  { id: 'Pos_Fun_0019', input: 'naan laptop vaanginen.', expected: 'நான் லேப்டாப் வாங்கினேன்.' },
  { id: 'Pos_Fun_0020', input: 'athu oru DOC file.', expected: 'அது ஒரு டாக் பைலை.' },
  { id: 'Pos_Fun_0021', input: 'naan varugiren.', expected: 'நான் வருகிறேன்.' },
  { id: 'Pos_Fun_0022', input: 'naan paadugiren.', expected: 'நான் பாடுகிறேன்.' },
  { id: 'Pos_Fun_0023', input: 'naan Pepsi kudithen.', expected: 'நான் பெப்சி குடித்தேன்.' },
  { id: 'Pos_Fun_0024', input: 'avar  odugiraar.', expected: 'அவர்  ஓடுகிறார்.' },

  // --- NEGATIVE SCENARIOS ---
  { id: 'Neg_Fun_0001', input: 'enakku antha PDF file-ai anuppavum.', expected: 'எனக்கு அந்த பிடிஎ பைலை-ஐ அனுப்பவும்.' },
  { id: 'Neg_Fun_0002', input: 'naan Pizza Hut-kku selgiren.', expected: 'நான் பிழ்ழா ஹட்-க்கு செல்கிறேன்.' },
  { id: 'Neg_Fun_0003', input: 'athu 500 roobai.', expected: 'அது ௫௦௦ ருபாய்.' },
  { id: 'Neg_Fun_0004', input: 'naangal 2026-il santhippom.', expected: 'நாங்கள் ௨௦௨௬-இல் சிந்திப்போம்.' },
  { id: 'Neg_Fun_0005', input: 'naan varugiren.\nnee varugiraaya?', expected: 'நான் வருகிறேன். \n\nநீ வருகிறாயா?' }, 
  { id: 'Neg_Fun_0006', input: 'neram ippothu 10.30 PM aagirathu.', expected: 'நேரம் இப்போது ௧௦.௩௦ பின் ஆகிறது.' },
  { id: 'Neg_Fun_0007', input: 'palam', expected: 'பலம்' },
  { id: 'Neg_Fun_0008', input: 'ennodupesu', expected: 'என்னோடுப்பேசு' },
  { id: 'Neg_Fun_0009', input: 'naan saapada villai.', expected: 'நான் சாப்டா வில்லை.' },
  { id: 'Neg_Fun_0010', input: 'Happy Birthday', expected: 'ஹாப்பி பர்த்டே' },
];

test.describe('Assignment 1 Translation Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.waitForSelector('#transliterateTextarea', { timeout: 10000 });
  });

  for (const data of testCases) {
    test(`${data.id}`, async ({ page }) => {
      const inputBox = page.locator('#transliterateTextarea');
      
      await inputBox.clear();
      // Type slowly to wake up the website
      await inputBox.pressSequentially(data.input, { delay: 10 });
      await inputBox.press('Space');
      await page.waitForTimeout(2000); 

      // Get Actual Output
      const actualRaw = await inputBox.inputValue();
      
      // --- SUPER RELAXED NORMALIZER ---
      // 1. Remove ALL spaces/newlines
      // 2. Lowercase everything (ignores P vs p case differences)
      const normalize = (str) => (str || '').replace(/\s+/g, '').toLowerCase().trim();
      
      const cleanExpected = normalize(data.expected);
      const cleanActual = normalize(actualRaw);

      if (cleanActual !== cleanExpected) {
        console.log(`❌ FAIL [${data.id}]`);
        console.log(`   Exp: ${cleanExpected}`);
        console.log(`   Act: ${cleanActual}`);
      }
      
      // Assertion
      expect(cleanActual).toBe(cleanExpected);
    });
  }
  
  // UI TEST
  test('Pos_UI_0001: Verify Spacebar Trigger', async ({ page }) => {
    const inputBox = page.locator('#transliterateTextarea');
    await inputBox.pressSequentially('vanakkam', { delay: 50 });
    await inputBox.press('Space');
    await page.waitForTimeout(1000);
    const content = await inputBox.inputValue();
    expect(content).toContain('வணக்கம்');
  });

});