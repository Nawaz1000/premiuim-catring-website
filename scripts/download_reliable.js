const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'public', 'dishes_v2');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const dishes = {
  "chicken_cutlet": "Crispy golden brown Indian Chicken Cutlet patties on a plate with mint chutney, professional food photography, 4k",
  "chicken_russian_kebabs": "Indian Chicken Russian Kebabs coated in fine vermicelli, fried golden, served with dip, professional food photography, 4k",
  "chicken_reshmi_kebabs": "Indian Chicken Reshmi Kebabs on skewers, creamy white marinade, grilled, professional food photography",
  "royal_kebabs": "Rich Indian Royal Kebabs platter, perfectly grilled smoky mutton kebabs, professional food photography",
  "chicken_dum_biryani": "Indian Chicken Dum Biryani in a copper pot, long grain basmati rice, fried onions, professional food photography",
  "chicken_lucknowi_biryani": "Yellow aromatic Indian Chicken Lucknowi Awadhi Biryani in a bowl, very mild, professional food photography",
  "mutton_dum_biryani": "Rich Indian Mutton Dum Biryani with dark spiced meat chunks and basmati rice, professional food photography",
  "mutton_mandi": "Traditional Arabic Mutton Mandi large bone-in meat roast over smoky rice on a platter, professional food photography",
  "gulab_jamun": "Indian dessert Gulab Jamun sweet dark brown balls in sugar syrup, professional food photography",
  "shahi_tukda": "Indian dessert Shahi Tukda fried bread soaked in creamy thick rabri milk, professional food photography",
  "gajar_halwa": "Indian dessert Gajar Halwa orange slow-cooked carrot pudding with chopped nuts, professional food photography",
  "chicken_pakoda": "Crispy deep fried Indian Chicken Pakoda fritters with green chilies, professional food photography",
  "chicken_koliwada": "Fiery red spicy Mumbai Indian Chicken Koliwada fried chunks, professional street food photography",
  "chicken_handi": "Indian Chicken Handi curry in a clay pot, thick yellow orange gravy, professional food photography",
  "mutton_rogan_josh": "Deep red bright Indian Mutton Rogan Josh meat curry in a bowl, cilantro garnish, professional food photography",
  "chicken_seekh_kebab_roll": "Indian Chicken Seekh Kebab wrapped in a flaky paratha roll cut in half, professional food photography",
  "chicken_tikka": "Bright red spicy Indian Chicken Tikka boneless chunks fresh from tandoor, professional food photography"
};

async function downloadWithRetry(url, dest, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 sec timeout
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);
      
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const buffer = await res.arrayBuffer();
      fs.writeFileSync(dest, Buffer.from(buffer));
      return;
    } catch (e) {
      console.log(`  Attempt ${i+1} failed: ${e.message}`);
      if (i === retries - 1) throw e;
      await new Promise(r => setTimeout(r, 2000));
    }
  }
}

async function run() {
  console.log("Starting reliable downloads...");
  for (const [key, prompt] of Object.entries(dishes)) {
    const dest = path.join(dir, `${key}.jpg`);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 10000) {
       console.log(`Skipping ${key}, already downloaded.`);
       continue;
    }
    const safePrompt = encodeURIComponent(prompt + " high quality cinematic lighting");
    const url = `https://image.pollinations.ai/prompt/${safePrompt}?width=600&height=600&nologo=true&seed=420`;
    console.log(`Downloading ${key}...`);
    try {
      await downloadWithRetry(url, dest);
      console.log(`Saved ${key}.jpg`);
      await new Promise(r => setTimeout(r, 1500));
    } catch (err) {
      console.error(`Failed ${key}`);
    }
  }
  console.log("Finished all downloads.");
}
run();
