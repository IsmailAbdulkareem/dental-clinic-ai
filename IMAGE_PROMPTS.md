# Image Generation Prompts

Use these prompts with AI image generators (Canva AI, Midjourney, DALL·E 3, Stable Diffusion, fal.ai) to create real photo-quality images for the clinic website.

---

## 🧑‍⚕️ Doctor Portraits

### Dr. Michael Chen (Oral Surgery)
> Professional portrait of an Asian male dentist in his 40s, short black hair, wearing a white lab coat with blue scrubs, stethoscope around neck, warm confident smile, standing in a modern dental clinic with soft blue and white tones, natural window light, shallow depth of field, photorealistic, 8K, square 1:1 format

### Dr. Emily Rodriguez (Pediatric Dentistry)
> Professional portrait of a cheerful Hispanic female dentist in her 30s, long dark hair tied back, wearing a white lab coat with pastel pink scrubs, colorful cartoon tooth badge on lapel, stethoscope around neck, warm genuine smile, standing in a bright child-friendly dental office with colorful wall decals and toys visible in background, natural lighting, photorealistic, 8K, square 1:1 format

### Dr. Sarah Johnson (Orthodontics)
> Professional portrait of a Caucasian female dentist in her 40s, blonde hair in a bun, wearing a white lab coat with teal scrubs, stethoscope around neck, holding a dental model of teeth with braces, confident warm smile, modern dental clinic background with braces display visible, natural lighting, photorealistic, 8K, square 1:1 format

---

## 🏥 Service Images

### General Checkup
> Dental exam scene: a patient reclining in a modern dental chair with mouth open, a dentist in white coat and blue gloves using a dental mirror and explorer to examine teeth, bright overhead dental light focused on mouth, clean clinical setting with modern equipment, dental tray with instruments beside chair, professional medical photography style, photorealistic, landscape 16:9

### Teeth Cleaning
> Close-up dental cleaning: a dental hygienist in blue gloves using an ultrasonic scaler on a patient's teeth with water spray visible, teeth are visibly clean and shiny, professional dental setting, bright focused lighting, macro photography style showing detail of teeth and instrument tip through clear protective glasses, photorealistic

### Teeth Whitening
> Before and after comparison: two sets of teeth side by side, left side yellow/stained, right side bright white and shiny, professional dental photography with bright studio lighting, clean white background, dental retractor holding lips open, high detail on tooth enamel texture, photorealistic product photography style

### Root Canal
> Dental procedure close-up: microscope view of a tooth being treated with root canal files visible inside the tooth canal, rubber dam isolating the tooth, dental specialist in surgical loupes working with precision instruments, blue surgical gloves, bright focused light on treatment area, clinical sterile environment, educational medical photography style

### Braces & Orthodontics
> Close-up of a teenage patient's smile showing modern ceramic braces on upper and lower teeth, light blue elastic bands connecting brackets, archwire visible, lips slightly parted showing full smile, natural outdoor lighting, clean professional dental photography, shallow depth of field focusing on braces detail, photorealistic

### Dental Implants
> Dental implant demonstration: a detailed close-up of a dental implant model showing the titanium post, abutment, and porcelain crown layered on a jawbone model, gloved hand pointing at the implant components, clinical setting, bright diffused lighting, educational photography style showing all implant stages clearly

### Pediatric Dentistry
> A happy smiling child age 7-10 sitting in a pediatric dental chair wearing colorful sunglasses, dentist in pastel scrubs kneeling beside the chair talking gently to the child, colorful cartoon murals on walls, toy corner visible in background, warm friendly atmosphere, natural family photography style, warm lighting, photorealistic

---

## How to Generate

### Option A: Canva AI
1. Go to [canva.com](https://www.canva.com)
2. Click **Design anything** → choose **Poster** or **Instagram Post** (for square)
3. Click **Magic Media** → **Text to Image**
4. Paste the prompt → generate
5. Download as PNG/JPG → place in `public/team/` or `public/services/`

### Option B: fal.ai (free tier)
```bash
# Requires FAL_KEY in .env
npm install
# Then use the fal-ai-media skill
```

### Option C: Midjourney / DALL·E
Paste prompts directly — add `--ar 1:1` (square) or `--ar 16:9` (landscape) for Midjourney.

---

## Image Specifications

| Image | Size | Location |
|---|---|---|
| Doctor portraits | 400×400px (1:1) | `public/team/doctor-N.jpg` |
| Service images | 400×300px (4:3) | `public/services/service-name.jpg` |

After generating, save as JPG/PNG over the existing SVG files in those folders.
