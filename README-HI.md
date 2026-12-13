# Sugga AI Video Studio

यह एक मोबाइल-फ्रेंडली Text-to-Video वेबसाइट है। वीडियो Replicate पर उपलब्ध `wan-video/wan-2.2-t2v-fast` मॉडल से बनते हैं। वेबसाइट का कोड Vercel पर होस्ट होता है; GPU inference Replicate करता है।

## जरूरी बातें
- वेबसाइट का hosting plan और AI video generation अलग चीजें हैं।
- Replicate API इस्तेमाल करने के लिए अकाउंट और API token चाहिए। वीडियो generation मुफ्त/unlimited नहीं है; उपयोग के हिसाब से शुल्क लग सकता है।
- API token केवल Vercel के Environment Variables में रखें। इसे HTML/JavaScript या GitHub में कभी न डालें।
- यह starter personal/small-scale use के लिए है। Public launch से पहले login, database, quotas, abuse protection और terms/privacy जोड़ें।

## मोबाइल से ऑनलाइन deploy करने के चरण

### 1. GitHub पर repository बनाएं
1. Android Chrome में https://github.com खोलें और लॉगिन करें।
2. `+` → **New repository** चुनें।
3. Repository का नाम `sugga-ai-video-studio` रखें और Public या Private चुनें।
4. **Create repository** दबाएं।

### 2. ZIP के files GitHub में डालें
1. ZIP को फोन में extract करें।
2. Repository खोलें → **Add file** → **Upload files**।
3. Extract किए हुए project के अंदर की सभी files/folders चुनकर upload करें। `api` और `public` folders सहित।
4. नीचे **Commit changes** दबाएं।

### 3. Replicate API token बनाएं
1. https://replicate.com पर अकाउंट बनाएं/लॉगिन करें।
2. Account settings में API tokens खोलें: https://replicate.com/account/api-tokens
3. नया token बनाएं और सुरक्षित रखें। किसी को न भेजें।
4. Replicate पर billing/payment setup की जरूरत पड़ सकती है। मॉडल की वर्तमान कीमत Replicate पर देखें।

### 4. Vercel पर deploy करें
1. https://vercel.com पर GitHub से sign up/login करें।
2. **Add New → Project** चुनें और `sugga-ai-video-studio` import करें।
3. Framework preset को **Other** रहने दें।
4. **Environment Variables** में ये जोड़ें:
   - `REPLICATE_API_TOKEN` = आपका Replicate token
   - `APP_ACCESS_CODE` = अपना निजी लंबा पासकोड (उदाहरण नहीं, खुद नया बनाएं)
5. **Deploy** दबाएं।
6. Deploy पूरा होने पर Vercel एक `https://....vercel.app` लिंक देगा। वही आपकी वेबसाइट है।

### 5. मोबाइल से वीडियो बनाएं
1. वेबसाइट लिंक Chrome में खोलें।
2. अपना निजी access code डालें।
3. Prompt लिखें; Landscape या Portrait और 480p/720p चुनें।
4. **Generate AI Video** दबाएं।
5. तैयार होने पर वीडियो preview और MP4 लिंक दिखेगा।

## स्थानीय परीक्षण (कंप्यूटर पर)
Node.js install करें, project folder में:
```bash
npm install
npx vercel dev
```
Vercel CLI में local environment variables सेट करें या `.env.local` बनाएं:
```env
REPLICATE_API_TOKEN=your_token
APP_ACCESS_CODE=your_private_code
```
फिर `http://localhost:3000` खोलें।

## Troubleshooting
- **गलत access code:** Vercel Environment Variables में `APP_ACCESS_CODE` और वेबसाइट में डाला code एक जैसा रखें।
- **Token missing/401:** `REPLICATE_API_TOKEN` सही सेट करें; बदलाव के बाद redeploy करें।
- **Payment/credit error:** Replicate billing/usage देखें।
- **Deployment 404:** सुनिश्चित करें कि `api` और `public` folders repository की root में हैं और `vercel.json` भी root में है।
- **वीडियो लिंक बाद में expire हो:** Replicate output URLs स्थायी storage नहीं हैं। स्थायी gallery के लिए बाद में object storage जोड़ना होगा।

## सुरक्षा
API token केवल server environment में रखें। ZIP में `.env.example` है; असली `.env` फाइल GitHub पर upload न करें।
