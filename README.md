# Lumo (اللومو) 🌟

**Lumo** is an open-source, local-first image analysis tool designed to be seamlessly integrated into AI Agents, CLI tools, and web applications (like Next.js). Unlike traditional models, Lumo acts as a hybrid analytical bridge that dissects images into layers, objects, and color patterns entirely on your local machine.

**اللومو** هي أداة مفتوحة المصدر، تعمل محلياً بالكامل، مصممة للدمج المرن مع وكلاء الذكاء الاصطناعي (AI Agents)، أدوات السطر البرمجي (CLI)، وتطبيقات الويب (مثل Next.js). بخلاف النماذج التقليدية، يعمل "اللومو" كجسر تحليلي هجين يقوم بتشريح الصور إلى طبقات، كائنات، وأنماط لونية بالكامل على جهازك المحلي.

---

## ✨ Features | المميزات

- **Local Analysis:** No cloud, no API keys required. Everything stays on your machine.
- **Cross-Platform:** Works natively on **macOS**, **Linux**, and **Windows**.
- **Adaptive Integration:** Easily integrates with Node.js, Next.js, and AI Agents via a simple API.
- **Deep Dissection:** Identifies objects, calculates confidence, extracts color palettes, and analyzes image structure.
- **Hybrid Performance:** Optimized for speed using TensorFlow.js and Sharp.

- **تحليل محلي:** لا حاجة للسحابة أو مفاتيح API. كل شيء يبقى على جهازك.
- **متعدد الأنظمة:** يعمل بشكل أصلي على **macOS** و **Linux** و **Windows**.
- **دمج تكيفي:** يندمج بسهولة مع Node.js و Next.js و AI Agents عبر واجهة برمجية بسيطة.
- **تشريح عميق:** يحدد الكائنات، يحسب الثقة، يستخرج لوحات الألوان، ويحلل بنية الصورة.
- **أداء هجين:** محسن للسرعة باستخدام TensorFlow.js و Sharp.

---

## 🚀 Installation | التثبيت

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/lumo.git

# Navigate to directory
cd lumo

# Install dependencies
npm install

# Link for global CLI use
npm link
```

---

## 🛠 Usage | الاستخدام

### CLI Mode
```bash
lumo analyze path/to/image.png
```

### Integration (Node.js/Next.js)
```javascript
const LumoCore = require('./LumoCore');
const lumo = new LumoCore();

async function run() {
    const report = await lumo.analyzeImage('photo.jpg');
    console.log(report.analysis.layers);
}
```

---

## 🏗 Architecture | المعمارية

Lumo uses a multi-layered approach:
1. **Structural Layer:** Using `Sharp` for metadata and format optimization.
2. **Object Layer:** Powered by `COCO-SSD` (TensorFlow.js) for local object detection.
3. **Chromatic Layer:** Powered by `ColorThief` for pattern and palette analysis.

---

## 📄 License | الترخيص
MIT - Open Source.
