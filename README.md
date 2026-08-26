# SEISCON 2027 Conference Portal — IIT Guwahati

> **2nd International Conference on Sustainable Electronics and Intelligent Sensing 2027**  
> **10–12 December 2027** · **Indian Institute of Technology Guwahati (IIT Guwahati), Assam, India**

---

## 1. Overview & Architecture

SEISCON 2027 is a conference portal built with **Next.js (App Router, JavaScript only)** and **Tailwind CSS**.

### Key Visual & Architectural Decisions
- **Editorial Bento Grid**: Modern asymmetric grid layout with IIT Guwahati architecture and campus photography.
- **Single Source of Truth**: All conference facts, metadata, and JSON-LD schemas are driven by `content/conference.js`.
- **Coming Soon Architecture**: Fully implemented Homepage and About Page; all secondary tabs route to the branded minimal Coming Soon page.

---

## 2. Development & Build Commands

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build for production (Static verification)
npm run build

# 4. Start production server
npm start
```
