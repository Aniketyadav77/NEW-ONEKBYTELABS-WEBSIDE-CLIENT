import os
from rembg import remove
from PIL import Image

brain_dir = r"C:\Users\anike\.gemini\antigravity-ide\brain\819e15f4-f8cd-4c6d-a38a-4e1bece28469"
input_path = os.path.join(brain_dir, "media__1780109757882.png")
output_path = r"c:\Users\anike\Desktop\stitch_anti\public\logo-transparent.png"

try:
    print("Processing image with rembg...")
    input_image = Image.open(input_path)
    output_image = remove(input_image)
    output_image.save(output_path, "PNG")
    print("Saved transparent image successfully to", output_path)
except Exception as e:
    print(f"Error: {e}")
