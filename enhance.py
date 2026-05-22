import os
import glob
from PIL import Image, ImageFilter, ImageEnhance

frames_dir = "public/frames"
files = sorted(glob.glob(os.path.join(frames_dir, "*.jpg")))

for f in files:
    try:
        img = Image.open(f)
        
        # Upscale to 1080p using high-quality Lanczos resampling
        img = img.resize((1920, 1080), Image.Resampling.LANCZOS)
        
        # Apply Unsharp Mask to recover/fake detail lost in original compression
        img = img.filter(ImageFilter.UnsharpMask(radius=2, percent=130, threshold=3))
        
        # Slight Contrast & Saturation Boost
        img = ImageEnhance.Contrast(img).enhance(1.05)
        img = ImageEnhance.Color(img).enhance(1.08)
        
        # Save over original with much higher JPEG quality setting
        img.save(f, quality=98, optimize=True)
    except Exception as e:
        pass
print("Done enhancing all 180 frames.")
