from PIL import Image
import os

logo_path = r"C:\Users\SIRI TECH_HYD\Desktop\zeltrio\public\images\zeltrio-logo.jpg"
public_dir = r"C:\Users\SIRI TECH_HYD\Desktop\zeltrio\public"

print("Opening logo from:", logo_path)
img = Image.open(logo_path)
img = img.convert("RGBA")
w, h = img.size
print(f"Original size: {w}x{h}")

# Ensure it's square
min_side = min(w, h)
left = (w - min_side) // 2
top = (h - min_side) // 2
right = left + min_side
bottom = top + min_side
square_img = img.crop((left, top, right, bottom))

# 1. Generate multi-resolution favicon.ico
ico_sizes = [(16, 16), (32, 32), (48, 48), (64, 64)]
ico_path = os.path.join(public_dir, "favicon.ico")
square_img.save(ico_path, format="ICO", sizes=ico_sizes)
print("Saved favicon.ico with sizes:", ico_sizes)

# 2. Generate icon-48.png (Google Search requirement)
p48 = square_img.resize((48, 48), Image.Resampling.LANCZOS)
p48.save(os.path.join(public_dir, "icon-48.png"), format="PNG")
print("Saved icon-48.png")

# 3. Generate icon.png (96x96)
p96 = square_img.resize((96, 96), Image.Resampling.LANCZOS)
p96.save(os.path.join(public_dir, "icon.png"), format="PNG")
print("Saved icon.png (96x96)")

# 4. Generate icon-192.png (192x192 PWA / Android)
p192 = square_img.resize((192, 192), Image.Resampling.LANCZOS)
p192.save(os.path.join(public_dir, "icon-192.png"), format="PNG")
print("Saved icon-192.png")

# 5. Generate apple-icon.png (180x180)
p180 = square_img.resize((180, 180), Image.Resampling.LANCZOS)
p180.save(os.path.join(public_dir, "apple-icon.png"), format="PNG")
print("Saved apple-icon.png")

# 6. Generate icon-512.png (512x512)
p512 = square_img.resize((512, 512), Image.Resampling.LANCZOS)
p512.save(os.path.join(public_dir, "icon-512.png"), format="PNG")
print("Saved icon-512.png")

print("All favicons successfully generated!")
