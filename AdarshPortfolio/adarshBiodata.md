# Adarsh Tiwari — Biodata (Extracted Portfolio Source Material)

> **Source:** `D:\Coding- The Master File\AdarshPortfolio\adarshWithPython` (read-only extraction; nothing inside that folder was modified or deleted).
> **Method:** 4 parallel read-only subagents — (1) Code & Web Content, (2) Docs/Resumes/Certificates, (3) Media & Asset Mapper, (4) Portfolio Audit & Gaps — merged and deduplicated. Every field below is strictly what exists in the files. Missing fields are marked **Not found**. The parent session re-verified `happy.py` line-by-line and the on-disk filenames before merging.
> **Current site:** single-file Streamlit app — `Adarsh_portfolio/happy.py` (`import streamlit as st`, `happy.py:1`; page title `Adarsh Tiwari | Data Science Portfolio`, icon 📊, wide layout, `happy.py:5-9`; inline CSS with Inter font, `happy.py:14-110`).

## Source directory tree (ignored folders omitted)

```
adarshWithPython/
└── Adarsh_portfolio/
    ├── .venv/                     [ignored: Python virtual environment]
    ├── data_analysis_python.pdf   [certificate PDF]
    ├── data_fundamentals.pdf      [certificate PDF]
    ├── happy.py                   [Streamlit portfolio app, 10,819 bytes]
    └── profile.jpeg               [profile photo, 87,077 bytes — see filename note in §7]
```

No `.docx`, `.md`, `.txt`, `.html`, `.css`, `.js`, `.jsx`, `.tsx`, or `.json` files exist outside `.venv/`. There is no `requirements.txt`, README, `.streamlit/config.toml`, or `pages/` folder.

---

## 1. Identity & Contact

| Field | Value (verbatim from files) |
|---|---|
| Full name | **Adarsh Tiwari** — hero `Hi, I'm Adarsh Tiwari 👋` (`happy.py:142`); page title (`happy.py:6`); footer (`happy.py:428`) |
| Sidebar wordmark | `ADARSH.` (`happy.py:114`) |
| Role / headline | **Aspiring Data Scientist** — hero subhead (`happy.py:143`); sidebar caption `ASPIRING DATA SCIENTIST` (`happy.py:115`) |
| Hero tagline | `Exploring data, learning Python and SQL, and building my foundation in Data Science.` (`happy.py:145`) |
| Sidebar tagline | `Building my journey in Data Science.` (`happy.py:124`) |
| Hero top label | `WELCOME TO MY PORTFOLIO` (`happy.py:141`) |
| Hero tags | `Python` · `SQL` · `Data Science` (`happy.py:148-150`) |
| Location | **Ayodhya, Uttar Pradesh, India** (`happy.py:201`, Contact card `happy.py:395`) |
| Email | **adarshtiwari123fd@gmail.com** — `mailto:adarshtiwari123fd@gmail.com` (`happy.py:405`) |
| Phone | **Not found** |
| GitHub | **https://github.com/adarsh-tiwari-ds** (`happy.py:411`); link text `github.com/adarsh-tiwari-ds` |
| LinkedIn | **https://www.linkedin.com/in/adarsh-tiwari-bb80bb380** (`happy.py:417`); link text `Visit my LinkedIn Profile` |
| Instagram | **Not found** |
| X / Twitter | **Not found** |
| LeetCode | **Not found** |
| Kaggle / other coding profiles | **Not found** |
| Professional interests (as listed) | `Data Science \| Data Analysis \| Technology` (`happy.py:400`) |
| Footer credit | `Designed & Built by Adarsh Tiwari \| Data Science Portfolio` (`happy.py:428`) |

No contact form exists; contact details appear only on the Contact page (Home/About/Skills/sidebar/hero/footer carry no links). No résumé/CV download exists anywhere in the files.

## 2. Bio & Personal Story

### Home — “About My Journey” (`happy.py:156-160`, verbatim)

> I'm a BCA student passionate about technology and Data Science.
> I am currently strengthening my programming and database
> fundamentals while working towards my goal of becoming a Data Scientist.

### About Me page (`happy.py:200-211`, verbatim)

> Hello! I'm Adarsh Tiwari, from Ayodhya,
> Uttar Pradesh, India.
>
> I am interested in Data Science, data analysis and technology.
>
> I enjoy learning programming and understanding how data
> can help solve real-world problems.
>
> Currently, I am focusing on Core Python and Basic SQL.
> My goal is to develop practical skills and become a Data Scientist.

### Career objective (`happy.py:225-228`, verbatim)

> To build a career in Data Science by continuously learning,
> improving my technical skills and working on meaningful projects.

### Contact intro (`happy.py:387-390`, verbatim)

> I'm interested in connecting with people who share an
> interest in Data Science, technology and learning.

### Home-page summary cards (`happy.py:164-187`)

- **Education:** `Bachelor of Computer Applications` — `Maharshi Dayanand University`
- **Current Focus:** `Core Python and Basic SQL`
- **Career Goal:** `Data Science Internship and Career`

**Personal-story depth note:** the files contain no projects narrative, metrics, testimonials, or results — the bio is goal/interest statements only (see §8).

## 3. Technical Skills & Tools (grouped by category)

Source: `skill_groups` dict, `happy.py:245-295`, rendered with ✓ prefix. The Skills page carries the honesty banner: `My skills are shown according to my current learning stage.` (`happy.py:242`). Category labels below are verbatim, including learning-stage suffixes.

### 🐍 Programming (`happy.py:246-249`)
- Python — Core fundamentals
- SQL — Basic

### 📚 Python Libraries — Learning (`happy.py:251-256`)
- NumPy
- Pandas
- Matplotlib
- Seaborn

### 📊 Data Analysis — Learning (`happy.py:258-262`)
- Data Cleaning
- Exploratory Data Analysis
- Data Visualization

### 📐 Statistics & Mathematics — Learning (`happy.py:264-277`)
- Mean, Median and Mode
- Variance and Standard Deviation
- Probability
- Probability Distributions
- Descriptive Statistics
- Inferential Statistics
- Hypothesis Testing
- Correlation and Covariance
- Linear Algebra Basics
- Calculus Basics
- Sampling
- Confidence Intervals

### 🤖 Machine Learning — Future Learning (`happy.py:279-287`)
- Supervised and Unsupervised Learning
- Linear Regression
- Logistic Regression
- Decision Trees
- K-Means Clustering
- Train-Test Split
- Model Evaluation

### 🛠️ Tools (`happy.py:289-294`)
- MySQL
- VS Code
- Git
- GitHub

**Proficiency levels:** none stated beyond the `— Basic` / `— Core fundamentals` / `— Learning` / `— Future Learning` labels above. **Not found:** any other tools, languages, or frameworks.

### Tech stack of the existing site itself (for rebuild reference)
- **Streamlit** (`streamlit`, `happy.py:1`) + Python stdlib `pathlib.Path` (`happy.py:2`) — the only imports.
- Inline HTML/CSS strings rendered with `unsafe_allow_html=True`; Inter font via Google Fonts (`happy.py:16`); dark theme (`.hero`/`.card`/`.tag`/`.section-label`, `happy.py:41-104`).
- Navigation: sidebar radio `EXPLORE` → `["Home", "About Me", "Skills", "Certificates", "Contact"]` (`happy.py:118-121`). No URL routing/deep links.
- Python/SQL/NumPy/Pandas/Matplotlib/Seaborn/MySQL/VS Code/Git/GitHub appear as text claims only — none are imported or executed by the current site code.

## 4. Certifications, Courses & Achievements

Exactly **2 certifications** exist in the files (both IBM SkillsBuild, both issued 21 February 2026). No internships, hackathons, competitions, or other achievements were found in any file. The two PDFs contain no skills list beyond their titles.

### 4.1 IBM SkillsBuild — Data Fundamentals
- **Recipient:** Adarsh Tiwari
- **Title (site card):** `🏆 IBM SkillsBuild - Data Fundamentals` (`happy.py:322`)
- **Issuer:** IBM SkillsBuild (`happy.py:323`; PDF page 1)
- **Issued:** February 21, 2026 (`happy.py:324`; PDF: `Issued on: Feb 21, 2026`)
- **Description (site card):** `Certificate in Data Fundamentals.` (`happy.py:325`)
- **Score/grade:** **Not found** (no grade, percentage, or score in PDF or code)
- **Course code:** **Not found**
- **Credential/verify URL:** https://www.credly.com/badges/0b4f8356-a9a4-442f-8e93-5c5ee40c8648 (`happy.py:343`; same URL printed in PDF) — Badge/Credential ID: `0b4f8356-a9a4-442f-8e93-5c5ee40c8648`
- **Certificate file:** `Adarsh_portfolio/data_fundamentals.pdf` (68,852 bytes, 1 page, `%PDF-1.4`, Producer `Prawn`); download offered as `IBM_Data_Fundamentals.pdf` (`happy.py:329-338`)

### 4.2 Data Analysis with Python (DA0101EN)
- **Recipient:** Adarsh Tiwari
- **Title (site card):** `🏆 Data Analysis with Python (DA0101EN)` (`happy.py:351`)
- **Issuer:** IBM SkillsBuild; `Provided by: IBM` (`happy.py:352-353`)
- **PDF wording:** `successfully completed and received a passing grade in Data Analysis with Python` · `A course on skillsbuild.skillsnetwork.site` · `Powered by IBM Developer Skills Network.` · `(DA0101EN, provided by IBM)` (PDF page 1, verbatim extract)
- **Issued:** February 21, 2026 (`happy.py:354`; PDF page 1; PDF CreationDate `2026-02-21 17:59:00 UTC`, Title metadata `IBM DA0101EN Certificate | IBM SkillsBuild`)
- **Description (site card):** `Certificate in Data Analysis with Python.` (`happy.py:355`)
- **Score/grade:** “passing grade” only — numeric score/percentage/letter grade: **Not found**
- **Credential/verify URL:** https://courses.skillsbuild.skillsnetwork.site/certificates/6f14d46e94444c279569abfd65e04ab0 (`happy.py:373`; same URL printed in PDF) — Credential ID: `6f14d46e94444c279569abfd65e04ab0`
- **Certificate file:** `Adarsh_portfolio/data_analysis_python.pdf` (233,294 bytes, 1 page, `%PDF-1.4`); download offered as `IBM_Data_Analysis_with_Python.pdf` (`happy.py:359-368`)

### 4.3 Other achievements
- Internships: **Not found**
- Hackathons/competitions: **Not found**
- Additional courses beyond the two certificates above: **Not found**
- Awards/testimonials/metrics: **Not found**

## 5. Projects

**No project data exists in the files.** The current site has no Projects page, route, card, or dataset — the word “projects” appears only in the career-objective sentence (`happy.py:227`, “working on meaningful projects”) and in folder-error strings. Per-project fields are therefore all **Not found**:

| Project field | Status |
|---|---|
| Project titles | Not found (no projects listed) |
| Full descriptions | Not found |
| Features | Not found |
| Tech stacks (per project) | Not found |
| Live demo URLs | Not found |
| GitHub URLs (per project) | Not found — only the profile-level GitHub (adarsh-tiwari-ds) exists, §1 |
| Matching screenshots/images | Not found (no project images on disk; see §7) |

A rebuild must source project content from new material — none can be extracted from `adarshWithPython`.

## 6. Education & Experience

### Education
- **Degree:** Bachelor of Computer Applications (BCA) — Home card `Bachelor of Computer Applications` (`happy.py:168`); About card `🎓 Bachelor of Computer Applications (BCA)` (`happy.py:218`)
- **University:** Maharshi Dayanand University (`happy.py:169`); `Maharshi Dayanand University (MDU)` (`happy.py:219`)
- **Years of study:** **Not found**
- **CGPA / percentage / grades:** **Not found**
- **Coursework:** **Not found** (the Statistics/ML topic lists in §3 are labelled learning/future-learning, not university coursework)

### Experience
- Work experience: **Not found**
- Internships (held): **Not found** — “internship” appears once, as a goal: `Data Science Internship and Career` (`happy.py:185`)
- Hackathons: **Not found**
- Freelance/volunteer/leadership roles: **Not found**

## 7. Media & Asset Inventory

All paths are relative to `adarshWithPython/`. Only 4 files exist outside the ignored `.venv/`; there are no `assets/`, `images/`, `static/`, `media/`, `img/`, `certificates/`, or `public/` folders, and no hidden files outside `.venv/`.

| # | Relative path | Type | Size | Details | Referenced in code? |
|---|---|---|---|---|---|
| 1 | `Adarsh_portfolio/happy.py` | Python source | 10,819 bytes | Streamlit app (431 lines) | — (the app itself) |
| 2 | `Adarsh_portfolio/profile.jpeg` † | Image (JPEG) | 87,077 bytes (85.04 KiB) | 1254 × 1254 px, RGB, JPEG/JFIF (`FF D8 FF E0`) | **No — broken reference (see below)** |
| 3 | `Adarsh_portfolio/data_fundamentals.pdf` | PDF certificate | 68,852 bytes (67.24 KiB) | 1 page, `%PDF-1.4` | **Yes** — `happy.py:329`, download button `happy.py:332-338` (`IBM_Data_Fundamentals.pdf`), fallback warning `happy.py:340` |
| 4 | `Adarsh_portfolio/data_analysis_python.pdf` | PDF certificate | 233,294 bytes (227.83 KiB) | 1 page, `%PDF-1.4` | **Yes** — `happy.py:359`, download button `happy.py:362-368` (`IBM_Data_Analysis_with_Python.pdf`), fallback warning `happy.py:370` |

† **Profile-photo filename discrepancy (verified):** the first directory listings of this extraction showed `profile.png.jpeg` (a double extension; actual content still JPEG). Parent-session verification after the subagents returned shows the on-disk name is `profile.jpeg` (same 87,077 bytes) and neither `profile.png` nor `profile.png.jpeg` exists. Treat the current on-disk name as `profile.jpeg`; the cause of the rename was not investigated.

### Broken profile-photo reference (verified against disk)
- Code: `photo_path = BASE_DIR / "profile.png"` (`happy.py:130`), displayed via `st.image(str(photo_path), width=190)` only if it exists (`happy.py:132-135`); otherwise `Profile photo not found. Please check profile.png in your project folder.` (`happy.py:137`).
- Reality: no file named `profile.png` exists on disk, so the photo **never displays**. The `exists()` guard prevents a crash — silent degradation, not an error page.
- Fix options: rename the JPEG to `profile.png`, or change `happy.py:130` to `profile.jpeg`. (Image content is JPEG under either name; Streamlit/Pillow decode by content.)

### External (non-file) references in code — well-formed, not fetched during this read-only extraction
- Google Fonts Inter import (`happy.py:16`); Credly verify (`happy.py:343`); SkillsBuild verify (`happy.py:373`); `mailto:` email (`happy.py:405`); GitHub (`happy.py:411`); LinkedIn (`happy.py:417`). Full §1/§4 lists apply.
- No local `open()` calls for assets; PDFs are read with `.read_bytes()` (`happy.py:334, 364`).

## 8. Portfolio Content Gaps & Standout Hooks

### 8.1 Site structure today (for rebuild planning)
Single-file Streamlit app, sidebar-only navigation (`EXPLORE`: Home → About Me → Skills → Certificates → Contact, `happy.py:118-121`), footer on every page (`happy.py:424-431`):
1. **Home** (`happy.py:128-187`): profile photo (broken, §7), hero, “About My Journey”, Education/Current Focus/Career Goal cards.
2. **About Me** (`happy.py:191-228`): bio, Education card, Career Objective.
3. **Skills** (`happy.py:232-306`): honesty banner + 6 skill groups (§3).
4. **Certificates** (`happy.py:310-374`): 2 certificate cards with download + verify links (§4).
5. **Contact** (`happy.py:378-420`): intro + Location/Interests/Email/GitHub/LinkedIn cards. No contact form.

### 8.2 Content gaps (missing fields — all “Not found” in source files)
- **Projects section entirely absent — largest gap.** No project titles, descriptions, features, tech stacks, live demo links, per-project GitHub URLs, or screenshots exist to carry over (§5). Current descriptions are not merely thin — there are none.
- **No résumé/CV download** anywhere (0 hits for Resume/CV). The only downloads are the 2 certificates.
- **No Experience/Internships section** (0 hits); internships appear only as a goal (`happy.py:185`).
- **Education is thin:** degree + university only — no years, GPA/percentage, or coursework (§6).
- **Contact details live only on the Contact page:** no links in hero/sidebar/footer; no phone, X/Twitter, Instagram, LeetCode, or Kaggle; no availability statement; no contact form.
- **Skills are names only:** no proficiency levels or proof links (skill → project/certificate); risk that the 7 “Future Learning” ML topics (`happy.py:279-287`) are misread by a skimming recruiter as claimed skills.
- **Bio is shallow:** 3 sentences on Home, ~5 on About Me — no projects, numbers, named courses (beyond certificates), story arc, or proof of work. No lorem ipsum/placeholder text anywhere; English is generally clean.
- **No call-to-action:** no “View Projects”, “Download Résumé”, or “Hire/Contact Me” button on Home/About/Skills. The styled button CSS (`happy.py:98-104`) is used only by the 2 certificate downloads.
- **Headline is generic:** “Aspiring Data Scientist” + “Exploring data, learning Python and SQL…” (`happy.py:143-146`) — honest and clear, but no outcome, metric, project proof, or differentiator.
- **Broken asset path:** profile photo never loads (`profile.png` vs on-disk JPEG, §7) — verified broken.
- **SEO/accessibility basics missing:** page title/icon present (`happy.py:6-7`), but no meta description/author/Open Graph tags, no image alt text (`happy.py:135`), emoji-dependent headings without text alternatives, and sidebar-radio-only navigation (no deep links/URLs per page).

### 8.3 Standout hooks already present in the files (lead with these)
1. **Two verifiable IBM credentials, same-day issued** — Data Fundamentals + Data Analysis with Python (DA0101EN), both February 21, 2026, each with an on-disk downloadable PDF and a public verify URL (§4). Strongest proof in the files; currently buried as page 4 of 5.
2. **Statistics breadth** — 12 topics from Mean/Median/Mode through Hypothesis Testing and Confidence Intervals (§3), unusually broad next to the “Basic SQL” framing; a differentiator if labelled as coursework-in-progress.
3. **Credible honest positioning** — explicit learning-stage labelling (`happy.py:242, 251, 258, 264, 279`) plus a clear target, “Data Science Internship and Career” (`happy.py:185`). Trustworthy for internship applications; needs project proof attached.
4. **Complete contact triple already live** — Email, GitHub, LinkedIn (§1) with location Ayodhya, Uttar Pradesh. Ready to surface in hero and sidebar.
5. **Clean identity anchors** — BCA at Maharshi Dayanand University (MDU), consistent `ADARSH.` brand, polished dark theme. Caveat: the files contain **no** quantified outcomes, metrics, testimonials, or project results — any numbers in a rebuild must come from new project work, not from inventing content here.

---

## Appendix — extraction provenance & cross-checks

- **Subagent 1 (Code & Web):** full read of `happy.py` (431 lines); all §1–§3 verbatim fields and line citations corroborated by parent re-read.
- **Subagent 2 (Docs/Certificates):** embedded-text extraction (Python `pypdf`) of both PDFs, 1 page each; page counts above follow this extraction. No `.docx/.md/.txt` files exist in scope.
- **Subagent 3 (Media):** on-disk inventory with sizes and Pillow image dimensions (1254×1254 JPEG); first surfaced the `profile.png.jpeg` → `profile.jpeg` filename change.
- **Subagent 4 (Audit):** structure/copy/gaps analysis with line citations; its first delivery arrived truncated to one line and was re-requested in full before merging. Its successor session could not re-list disk (executor binding unavailable), so the current exact image filename rests on Subagent 3 + parent `Test-Path` verification — conclusion identical under either name.
- **Parent verifications:** filtered tree listing; `happy.py` full re-read; on-disk existence checks (`profile.png` = False, `profile.png.jpeg` = False, `profile.jpeg` = True; sizes 10,819 / 68,852 / 233,294 / 87,077 bytes). Nothing inside `adarshWithPython` was modified or deleted by this extraction.


