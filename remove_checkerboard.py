import os
from PIL import Image

def remove_checkerboard(input_path, output_path):
    print(f"Opening image: {input_path}")
    img = Image.open(input_path).convert("RGBA")
    width, height = img.size
    
    pixels = img.load()
    
    # We will just detect the two most common colors in a 20x20 block in the top left
    # which is guaranteed to be the checkerboard background.
    color_counts = {}
    for y in range(20):
        for x in range(20):
            color = pixels[x, y][:3] # Ignore alpha
            color_counts[color] = color_counts.get(color, 0) + 1
            
    # Sort by count to find the two background colors
    sorted_colors = sorted(color_counts.items(), key=lambda item: item[1], reverse=True)
    if len(sorted_colors) >= 2:
        bg_color_1 = sorted_colors[0][0]
        bg_color_2 = sorted_colors[1][0]
    else:
        bg_color_1 = sorted_colors[0][0]
        bg_color_2 = sorted_colors[0][0]
        
    print(f"Detected checkerboard colors: {bg_color_1} and {bg_color_2}")
    
    def color_dist(c1, c2):
        return abs(c1[0]-c2[0]) + abs(c1[1]-c2[1]) + abs(c1[2]-c2[2])
        
    tolerance = 15
    bg_pixels = 0
    
    for y in range(height):
        for x in range(width):
            c = pixels[x, y][:3]
            if color_dist(c, bg_color_1) <= tolerance or color_dist(c, bg_color_2) <= tolerance:
                pixels[x, y] = (0, 0, 0, 0)
                bg_pixels += 1
                
    print(f"Removed {bg_pixels} checkerboard pixels.")
    img.save(output_path, "PNG")
    print(f"Saved transparent image to: {output_path}")

if __name__ == "__main__":
    brain_dir = r"C:\Users\anike\.gemini\antigravity-ide\brain\819e15f4-f8cd-4c6d-a38a-4e1bece28469"
    input_file = os.path.join(brain_dir, "media__1780109757882.png")
    output_file = r"c:\Users\anike\Desktop\stitch_anti\public\logo-transparent.png"
    
    remove_checkerboard(input_file, output_file)
