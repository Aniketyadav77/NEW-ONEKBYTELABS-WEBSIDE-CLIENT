import os
from rembg import remove
from PIL import Image

brain_dir = r"C:\Users\anike\.gemini\antigravity-ide\brain\819e15f4-f8cd-4c6d-a38a-4e1bece28469"
# Let's use the first high-quality logo that had the solid black background, as it's cleaner for rembg
# Or the latest one. Let's try the latest checkerboard one first.
input_path = os.path.join(brain_dir, "media__1780106050388.png")
output_path = r"c:\Users\anike\Desktop\stitch_anti\public\logo-transparent.png"

try:
    print("Processing image with rembg...")
    input_image = Image.open(input_path)
    # Using alpha matting to ensure perfect edges
    output_image = remove(input_image, alpha_matting=True, alpha_matting_foreground_threshold=240, alpha_matting_background_threshold=10, alpha_matting_erode_size=10)
    output_image.save(output_path, "PNG")
    print("Saved transparent image successfully to", output_path)
except Exception as e:
    print(f"Error: {e}")
