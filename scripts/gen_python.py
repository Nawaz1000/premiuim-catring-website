import urllib.request
import json
import time
import os
from urllib.error import URLError

dishes = {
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
}

os.makedirs('public/dishes_v3', exist_ok=True)

print("Starting AI generation via Python...")
for k, v in dishes.items():
    dest = f"public/dishes_v3/{k}.jpg"
    if os.path.exists(dest) and os.path.getsize(dest) > 10000:
        continue
        
    url = "https://image.pollinations.ai/prompt/" + urllib.parse.quote(v + " realistic") + "?width=500&height=500&nologo=true"
    print(f"Generating {k}...")
    success = False
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req, timeout=60) as response, open(dest, 'wb') as out_file:
                data = response.read()
                out_file.write(data)
            print(f"Saved {k}")
            success = True
            break
        except Exception as e:
            print(f"Attempt {attempt+1} failed for {k}: {e}")
            time.sleep(3)
    if not success:
        print(f"Completely failed to generate {k}")
        
print("All finished!")
