# Branding Update: OralAI → OncoVision AI

## Overview

The application has been rebranded from "OralAI" to "OncoVision AI" across all user-facing components.

## Changes Made

### Frontend Components

#### 1. Navbar (oral-cancer-ai/src/components/Navbar.jsx)
- ✅ Logo text: "OralAI" → "OncoVision AI"

#### 2. Sidebar (oral-cancer-ai/src/components/Sidebar.jsx)
- ✅ Brand name: "OralAI" → "OncoVision AI"

#### 3. Landing Page (oral-cancer-ai/src/pages/LandingPage.jsx)
- ✅ Section heading: "Why OralAI" → "Why OncoVision AI"
- ✅ Testimonial: "OralAI flagged..." → "OncoVision AI flagged..."
- ✅ CTA text: "rely on OralAI" → "rely on OncoVision AI"
- ✅ Footer: "© 2026 OralAI Diagnostics" → "© 2026 OncoVision AI"

#### 4. Login Page (oral-cancer-ai/src/pages/LoginPage.jsx)
- ✅ Logo: "OralAI" → "OncoVision AI"
- ✅ Section label: "Join OralAI" → "Join OncoVision AI"
- ✅ Heading: "Sign In to OralAI" → "Sign In to OncoVision AI"

#### 5. HTML Meta Tags (oral-cancer-ai/index.html)
- ✅ Title: "OralAI · Oral Cancer Diagnosis System" → "OncoVision AI · Oral Cancer Diagnosis System"
- ✅ Description: "OralAI —" → "OncoVision AI —"

#### 6. Package Configuration (oral-cancer-ai/package.json)
- ✅ Package name: "oral-cancer-ai" → "oncovision-ai"

### Backend Components

#### 7. API Health Check (oral-cancer-ai/server/index.js)
- ✅ Service name: "Oral Cancer AI Auth Server" → "OncoVision AI Auth Server"

## What Was NOT Changed

### Internal References (Intentionally Kept)
- ✅ localStorage keys: `oral_ai_token`, `oral_ai_user` (internal, no user impact)
- ✅ Folder names: `oral-cancer-ai/` (project structure)
- ✅ Database field names: `oralLesions` (schema consistency)
- ✅ Variable names in code (code consistency)

## Brand Identity

### New Brand Name
**OncoVision AI**

### Tagline
"Clinical Diagnosis Platform"

### Full Description
"Explainable Multimodal AI for Oral Cancer Diagnosis. Accurate, interpretable, and clinically reliable."

### Copyright
"© 2026 OncoVision AI"

## Visual Consistency

All user-facing text now consistently uses:
- **Primary Brand**: OncoVision AI
- **Short Form**: OncoVision (when space is limited)
- **Never**: OralAI, Oral AI, or other variations

## Testing Checklist

After rebranding, verify these pages show "OncoVision AI":

- [ ] Landing page header
- [ ] Landing page "Why" section
- [ ] Landing page testimonials
- [ ] Landing page CTA
- [ ] Landing page footer
- [ ] Login page logo
- [ ] Login page headings
- [ ] Navbar logo
- [ ] Sidebar logo
- [ ] Browser tab title
- [ ] Health check API response

## Browser Cache

Users may need to:
1. Hard refresh (Ctrl+F5 / Cmd+Shift+R)
2. Clear browser cache
3. Close and reopen browser

To see the updated branding immediately.

## SEO Impact

### Updated Meta Tags
```html
<title>OncoVision AI · Oral Cancer Diagnosis System</title>
<meta name="description" content="OncoVision AI — Explainable Multimodal AI for Oral Cancer Diagnosis. Accurate, interpretable, and clinically reliable." />
```

### Recommendations
1. Update Google Analytics property name
2. Update social media links
3. Update documentation
4. Update marketing materials
5. Update email templates

## Files Modified

1. `oral-cancer-ai/index.html`
2. `oral-cancer-ai/package.json`
3. `oral-cancer-ai/src/components/Navbar.jsx`
4. `oral-cancer-ai/src/components/Sidebar.jsx`
5. `oral-cancer-ai/src/pages/LandingPage.jsx`
6. `oral-cancer-ai/src/pages/LoginPage.jsx`
7. `oral-cancer-ai/server/index.js`

## Verification

Run the application and check:

```bash
# Start frontend
cd oral-cancer-ai
npm run dev

# Start backend
cd oral-cancer-ai/server
npm start
```

Visit:
- http://localhost:5176 - Landing page
- http://localhost:5176/login - Login page
- http://localhost:3001/api/health - API health check

All should show "OncoVision AI" branding.

## Future Considerations

### Logo Design
Consider creating a custom logo for OncoVision AI:
- Icon representing vision/scanning
- Medical cross or oncology symbol
- AI/technology element
- Professional color scheme (current: blue)

### Brand Guidelines
Document:
- Logo usage rules
- Color palette
- Typography
- Tone of voice
- Messaging guidelines

## Rollback

If needed to revert to "OralAI":
```bash
git revert <commit-hash>
```

Or manually replace all instances of "OncoVision AI" back to "OralAI".
