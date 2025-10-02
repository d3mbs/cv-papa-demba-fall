# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a static HTML-based resume template that creates a responsive, professional-looking resume website. The project is designed to be simple, customizable, and deployable as a static site.

## Architecture

### File Structure
- **`index.html`** - Main resume page containing all content sections (header, experience, education, skills, projects, certifications)
- **`styles.css`** - CSS styling for the resume (referenced but missing)
- **`script.js`** - JavaScript functionality including theme toggle (referenced but missing)

### Content Sections
The resume is structured with the following main sections:
- **Header**: Profile image, name, title, tagline, and contact information
- **Professional Summary**: Brief overview of experience and expertise
- **Work Experience**: Job history with achievements and responsibilities
- **Education**: Academic background and relevant coursework
- **Technical Skills**: Categorized by Languages, Frameworks & Libraries, and Tools & Technologies
- **Featured Projects**: Showcase of key projects with tech stacks and links
- **Certifications**: Professional certifications with issuers and dates

### Key Features (as indicated by HTML structure)
- Theme toggle functionality (light/dark mode)
- Responsive design for mobile and desktop
- Contact information with clickable links
- Professional layout with modern typography (Inter font)
- Structured skill tags and project showcases

## Development Commands

### Local Development
```powershell
# Serve the resume locally (using Python if available)
python -m http.server 8000

# Alternative using Node.js http-server (if installed)
npx http-server -p 8000

# Or simply open the file directly in browser
Start-Process index.html
```

### File Operations
```powershell
# Create missing CSS file
New-Item -Path "styles.css" -ItemType File

# Create missing JavaScript file
New-Item -Path "script.js" -ItemType File

# Open resume in default browser
Start-Process index.html
```

### Git Operations
```powershell
# Initialize first commit (project has no commits yet)
git add .
git commit -m "Initial commit: Add resume template"

# Create and switch to development branch
git checkout -b develop
```

## Customization Points

When modifying the resume template:

1. **Personal Information**: Update header section with actual contact details and profile image
2. **Content Sections**: Modify work experience, education, skills, and projects to reflect actual information
3. **Styling**: The referenced `styles.css` should contain:
   - Theme variables for light/dark mode
   - Responsive breakpoints for mobile/tablet/desktop
   - Professional typography and spacing
   - Skill tag and project card styling

4. **Interactive Features**: The referenced `script.js` should handle:
   - Theme toggle functionality
   - Any interactive elements or animations
   - Responsive behavior

## Missing Dependencies

The project currently references but lacks:
- `styles.css` - Main stylesheet for visual presentation
- `script.js` - JavaScript for interactive functionality

These files need to be created to make the resume fully functional.

## Deployment Options

This static HTML resume can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- AWS S3 with CloudFront
- Any static hosting provider

Simply upload the HTML, CSS, and JavaScript files to the hosting platform.