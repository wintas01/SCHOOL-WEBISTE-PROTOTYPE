KOMU WEBSITE REDESIGN — FIRST WORKING FRONT-END BUILD
=========================================================

CONTENTS
  index.html            Interactive homepage
  about.html            University history / About Us page
  principal-officer-*.html  Individual principal-officer biography templates
  academics.html        Searchable faculties and expandable course lists
  research.html         Research directions and a documented teaching-innovation highlight
  contact.html          Contact details, message-form preview and live map
  news.html             News archive with release images, dates and source bylines
  admission-list.html   Programme and session-based admission candidate search
  undergraduate-admissions.html  Undergraduate Post-UTME and supplementary form choices
  jupeb-admissions.html  JUPEB instructions and 2026/2027 application actions
  ijmb-admissions.html   IJMB instructions and 2026/2027 application actions
  continuing-education-admissions.html  ICEP information pending verified form links
  events.html           Upcoming events and official notices page
  gallery.html          Photo gallery for current website image assets
  videos.html           Video gallery for current website video assets
  css/site.css          Responsive styling, animations
  js/main.js            Navigation dropdowns, mobile menu, scrolling reveal, video/news slider, search
  js/media-gallery.js   Editable photo and video catalog rendered on gallery pages
  js/programme-guidance.js
                        Source links and indicative career directions for 34 departments
  js/faculty-profile.js Dean/HOD templates and department programme/admission content
  js/admission-data.js  Editable, approved candidate admission records
  js/admission-list.js  Live programme/name/session admission-list search
  assets/komu-official-logo.jpg   Logo supplied by the user
  assets/komu-hero-original.mp4  Original 5-second hero video supplied by user
  assets/hero-start-frame.jpg   Poster extracted from original video
  assets/hero-final-frame.jpg   Image extracted from original video
  assets/komu-campus-building.jpeg  Supplied KOMU campus photo used on About and Contact pages
  assets/faculty-*.svg          Faculty-specific illustrated icons
  assets/vice-chancellor-frances-chukwukere.png  Official VC handover photo
  assets/vice-chancellor-frances-chukwukere.png.jpeg  New VC portrait used in the homepage About Us section
  assets/vice-chancellor-portrait.jpg  Earlier cropped solo VC portrait used in the news archive
  assets/news-postutme-2026.png  Official 2026/2027 screening release image
  assets/news-blended-learning.png  Official blended-learning release image
  assets/Undergraduate-icon.png.jpg  Undergraduate pathway icon
  assets/jupeb-icon.png.jpg     JUPEB pathway icon
  assets/ijmb-icon.png.jpg      IJMB pathway icon
  assets/Continuing Education ICON.jpg  Continuing Education pathway icon

HOW TO PREVIEW
  Easiest: open index.html in Chrome or Edge.
  Best: launch a local server within this folder for reliable local media playback:
    python -m http.server 8000
  Open http://localhost:8000

MAIN INTERACTIONS
  • Home: index.html
  • About Us: navigation scrolls to the homepage's About Us section.
    The full history page remains available from the Our History link.
    Principal Officers now appear before the University History section.
    Each officer card opens an individual biography template with a fixed
    profile-photo frame. The Vice-Chancellor portrait and name are populated;
    other photo, name and biography details await approved university content.
  • Academics: open academics.html from the main navigation.
    Select a faculty card to open its leadership page, showing the Dean
    welcome message and department list. Each department opens a separate
    Head of Department welcome message followed by its programme information,
    programme snapshot, admissions guide, career directions and source links.
    Career paths are indicative occupational possibilities, not KOMU graduate
    outcome data; regulated work may require more training or registration.
    Programme-specific objectives, curriculum, award, duration, UTME subjects
    and O'Level subject combinations are not invented: check the linked JAMB
    IBASS sources and confirm details with KOMU.
    The linked detailed 2026/2027 main-screening notice had a 1 June–31 July
    2026 application window, which has passed. The supplementary notice
    announced registration from 1 September 2026 but showed no closing date;
    users must confirm live availability and any current fees on the official
    form before applying or paying. Department thresholds shown from the main
    notice should not be assumed to override any later supplementary rules.
  • Media: dropdown links to Photo Gallery, Videos, and News & Events.
    The galleries show media without captions. Click an image or video to open
    a full-screen viewer with previous/next controls and a download button.
    Each item's tags in js/media-gallery.js create the filter buttons
    automatically; "All" shows every item. Add new gallery entries after
    placing their files in assets/. Gallery cards rise, sharpen and fade into
    view in a staggered sequence on page load, with reduced motion respected.
    News & Events opens news.html. The archive identifies
    bylines when the official release provides one and marks missing bylines.
    The featured "Upcoming Events & Official Notices" panel opens events.html.
    Its event concept and sample date are drafts, not a confirmed university
    announcement or live events feed.
  • Research: opens research.html with a sourced KOMU teaching-innovation
    highlight and illustrative research-interest areas based on published programmes.
  • Contact Us: opens contact.html with the campus map and university phone.
    Facebook, Google Meet, YouTube and LinkedIn are shown as non-clickable icons.
    The Google map is live; the message form is a visual preview and needs a
    university mail/form service connected before it can deliver messages.
  • Apply Now: scroll to programme application options.
    The Undergraduate pathway opens undergraduate-admissions.html with
    direct links to the official Post-UTME screening instructions and
    supplementary form.
    JUPEB and IJMB open local instruction pages with Apply and Continue
    actions below the instructions. The current official JUPEB instructions
    page describes 2025/2026 only, so its requirements are labeled as dated
    and must be checked against the linked 2026/2027 form. The official IJMB
    2026/2027 application notice listed 20 August 2026 as its deadline; that
    date has passed, so availability must be confirmed before applying.
    Continuing Education opens an ICEP information page; its application
    buttons are intentionally omitted until the official form URLs are supplied.
    Admission List opens admission-list.html. Select a programme and type a
    candidate's name to search; the session filter is filled from the
    published records.
  • Academic Portal: Student Login, Staff Login, E-Learning and E-Library link
    to current external KOMU destinations.
  • A floating back-to-top button appears after scrolling down the page.
  • Hero: the supplied MP4 opens first and plays on page load. It is slide one
    in the four-slide carousel; use the previous/next arrows, progress
    segments, swipe, or keyboard arrows to navigate. After the video ends, the carousel
    continues with the news slides. The mobile hero keeps a landscape frame
    and contains the full video image without cropping.
  • Scroll reveals, card hover animation, mobile nav, searchable faculties.

LINKS AND DATA
  Staff/student portals and faculty/admission links point to the currently
  published university site. External links need internet. E-learning and
  E-library might currently be unavailable on the university's servers:
  this preview does not pretend those services are operational.
  News headings are examples grounded in existing KOMU news articles, NOT
  an automated editorial feed. University editorial staff must select and
  approve what appears as 'featured' before production deployment.
  The 'Continuing Education' card links to the KOMU homepage pending a
  verified specific application link.
  Source material: https://komu.edu.ng/; https://komu.edu.ng/news;
    https://komu.edu.ng/pages/about-us;
    https://univet.rstheme.com/blue/ (animation/typographic reference only).

EDITING
  Adjust featured content in the hero-feature blocks in index.html.
  Application-card icons are image files in assets; update the img src inside
  the matching .apply-option-icon in index.html to use a different image.
  The hero news-slide carousel advances every 10000 milliseconds; its
  progress segments in css/site.css fill over the same 10-second interval.
  Change both timings together in js/main.js and css/site.css if needed.
  Add only approved admission records to window.KOMU_ADMISSION_RECORDS in
  js/admission-data.js. Each record uses these fields:
    { programme: "Undergraduate", session: "2026/2027",
      name: "Full Candidate Name", course: "Programme of Study",
      dateAdmitted: "01 Sep 2026" }
  Supported programme names are Undergraduate, JUPEB, IJMB and ICEP.
  Candidate data is currently empty; the search interface does not invent
  admission results. Publish candidate details only after university approval.
  Preserve assets/komu-hero-original.mp4 to retain the EXACT approved video.
  Colors and responsive sizes are defined in css/site.css.
  Update department careers and their occupational-reference URLs in
  js/programme-guidance.js. Keep the checkedOn date and source URLs current;
  do not present general career references as KOMU employment outcomes or
  use unverified admission requirements as confirmed facts.

IMPORTANT LIMITATION
  This is a functional static FRONT-END PROTOTYPE, not the PHP/MySQL
  implementation of KOMU's existing live website. It does not modify
  komu.edu.ng, supply a CMS, automate news administration, change portals,
  or deploy to a production server. Integrating it with existing CMS/news,
  PHP routes, real programme catalogue and approvals requires current
  site source files or authorized hosting/repository access.

Preview project © 2026. KOMU logo and the supplied building animation
are preserved unaltered. Styling is independently implemented and inspired
by Univet Blue without copying its proprietary theme code/assets.
  The Apply Now section also includes nine expandable faculty/course lists.
  These are an illustrative directory drawn from published KOMU programmes,
  not a live, definitive admissions eligibility determination.
