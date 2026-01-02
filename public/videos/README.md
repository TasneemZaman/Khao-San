# Video Banner Setup

## Adding Your Background Video

Place your background video files in this directory with the following names:
- `banner-video.mp4` (for best compatibility)
- `banner-video.webm` (optional, for better compression)

## Video Requirements

### Recommended Specifications:
- **Resolution**: 1920x1080 (Full HD) or higher
- **Duration**: 10-30 seconds (looping video)
- **Frame Rate**: 30fps or 60fps
- **Format**: MP4 (H.264 codec) or WebM
- **File Size**: Keep under 10MB for faster loading

### Optimization Tips:
1. **Compress your video** using tools like:
   - HandBrake (free)
   - FFmpeg
   - Online tools like cloudconvert.com

2. **Aspect Ratio**: 16:9 landscape format works best

3. **Content**: Choose a video that:
   - Showcases Thai food preparation
   - Shows restaurant ambiance
   - Features signature dishes
   - Has good lighting and appealing visuals

## Example FFmpeg Commands

Convert and compress a video to MP4:
```bash
ffmpeg -i input.mov -c:v libx264 -crf 23 -preset medium -c:a aac -b:a 128k -vf scale=1920:1080 banner-video.mp4
```

Create a WebM version:
```bash
ffmpeg -i input.mov -c:v libvpx-vp9 -crf 30 -b:v 0 -vf scale=1920:1080 banner-video.webm
```

## Fallback Options

If you don't have a video yet, you can:
1. Use stock footage from sites like Pexels or Pixabay
2. Temporarily use an image as a placeholder
3. Comment out the video and use a static background

## Current Implementation

The `VideoBannerSection.tsx` component features:
- Autoplay, looping, muted video background
- Gradient overlay for text readability
- Parallax scrolling effects on text
- Zoom effect on video while scrolling
- Responsive design for all screen sizes
- Call-to-action buttons

Place your video file here and refresh the page to see it in action!
