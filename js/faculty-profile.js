/* Shared Dean and Head of Department welcome-message templates. */
(() => {
  'use strict';

  const faculties = {
    science: {
      name: 'Faculty of Science',
      departments: ['Animal & Environmental Biology', 'Biochemistry', 'Biology', 'Chemistry', 'Mathematics', 'Microbiology', 'Physics', 'Plant Science & Biotechnology', 'Statistics']
    },
    'social-sciences': {
      name: 'Faculty of Social Sciences',
      departments: ['Economics', 'Political Science', 'Psychology', 'Sociology']
    },
    arts: {
      name: 'Faculty of Arts',
      departments: ['English & Literary Studies', 'History & International Studies', 'Linguistics', 'Philosophy']
    },
    'architecture-and-environmental-sciences': {
      name: 'Faculty of Architecture & Environmental Sciences',
      departments: ['Architecture', 'Estate Management']
    },
    'basic-medical-sciences': {
      name: 'Faculty of Basic Medical Sciences',
      departments: ['Medicine & Surgery']
    },
    'allied-health-sciences': {
      name: 'Faculty of Allied Health Sciences',
      departments: ['Environmental Health Science', 'Public Health Science', 'Medical Laboratory Science', 'Nursing Science']
    },
    law: {
      name: 'Faculty of Law',
      departments: ['Law']
    },
    computing: {
      name: 'Faculty of Computing',
      departments: ['Computer Science', 'Cyber Security', 'Information Technology']
    },
    'administration-and-management': {
      name: 'Faculty of Administration & Management',
      departments: ['Accounting', 'Finance', 'Business Administration', 'Entrepreneurship', 'Employment Relations & Human Resource Management', 'Marketing']
    }
  };

  const slugify = value => value.toLocaleLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const sampleNames = [
    'Dr. Adaeze Nwosu', 'Dr. Chinedu Okafor', 'Dr. Ifeoma Eze',
    'Dr. Emeka Umeh', 'Dr. Ngozi Ibe', 'Dr. Chika Nwachukwu',
    'Dr. Kelechi Obi', 'Dr. Amarachi Opara', 'Dr. Obinna Ekwueme',
    'Dr. Uchechi Nnamdi', 'Dr. Somtochukwu Nwankwo', 'Dr. Nneka Ezenwa'
  ];
  const sampleNameFor = value => {
    const hash = [...value].reduce((total, character) => total + character.charCodeAt(0), 0);
    return sampleNames[hash % sampleNames.length];
  };
  const params = new URLSearchParams(window.location.search);
  const role = params.get('role');
  const faculty = faculties[params.get('faculty')];
  const departmentSlug = params.get('department');
  const department = faculty?.departments.find(name => slugify(name) === departmentSlug);
  const departmentsSection = document.querySelector('#faculty-departments');
  const departmentList = document.querySelector('#faculty-department-list');
  const programmeSection = document.querySelector('#programme-information');
  const page = {
    kicker: document.querySelector('#leadership-kicker'),
    title: document.querySelector('#leadership-title'),
    subtitle: document.querySelector('#leadership-subtitle'),
    back: document.querySelector('#leadership-back'),
    initials: document.querySelector('#leader-initials'),
    role: document.querySelector('#leader-role-label'),
    name: document.querySelector('#leader-name'),
    titleLine: document.querySelector('#leader-title'),
    message: document.querySelector('#leader-message'),
    signature: document.querySelector('#leader-signature')
  };
  const moreDetails = document.querySelector('#welcome-message-more');
  const moreMessage = document.querySelector('#leader-message-more');

  if (!faculty || !['faculty', 'dean', 'hod'].includes(role) || (role === 'hod' && !department) || (role !== 'hod' && departmentSlug)) {
    document.title = 'Faculty Profile Not Found | Crestfield';
    page.kicker.textContent = 'PROFILE NOT FOUND';
    page.title.textContent = 'Faculty profile unavailable.';
    page.subtitle.textContent = 'Return to Academics to choose a listed faculty or department.';
    page.back.href = 'academics.html';
    return;
  }

  const isFaculty = role === 'faculty';
  const isDean = role === 'dean' || isFaculty;
  const roleName = isDean ? 'Dean' : 'Head of Department';
  const subject = isDean ? faculty.name : department;
  document.title = isFaculty ? `${faculty.name} Leadership | Crestfield` : `${roleName} | ${subject} | Crestfield`;
  page.kicker.textContent = isFaculty ? 'FACULTY LEADERSHIP' : isDean ? 'WELCOME FROM THE DEAN' : 'DEPARTMENT LEADERSHIP';
  page.title.innerHTML = isDean ? 'Welcome to <em>' + faculty.name + '.</em>' : 'Welcome to <em>' + department + '.</em>';
  page.subtitle.textContent = isFaculty
    ? 'Meet the Dean and explore the Heads of Department in ' + faculty.name + '.'
    : isDean
      ? 'A welcome message from the Dean of ' + faculty.name + '.'
      : 'A welcome message from the Head of ' + department + '.';
  page.back.href = isFaculty ? 'academics.html' : `faculty-profile.html?role=faculty&faculty=${encodeURIComponent(params.get('faculty'))}`;
  page.initials.textContent = isDean ? 'DEAN' : 'HOD';
  page.role.textContent = isDean ? 'FACULTY DEAN' : 'HEAD OF DEPARTMENT';
  const sampleName = sampleNameFor(isDean ? params.get('faculty') : department);
  page.name.textContent = sampleName + ' (Sample)';
  page.titleLine.textContent = isDean ? 'Dean, ' + faculty.name : department + ', ' + faculty.name;
  page.message.textContent = `Welcome to ${subject}. It is a pleasure to greet every student, staff member, alumnus and visitor who is part of our community. Our faculty is a place to ask thoughtful questions, learn with purpose and use knowledge in service of others.`;
  page.signature.textContent = `Draft sample name: ${sampleName} — ${roleName}`;
  if (moreMessage) {
    const extraParagraphs = [
      `We encourage our students to approach their studies with curiosity, discipline and confidence. Learning is strongest when classroom ideas connect with practical experience, respectful discussion and a willingness to keep growing. Our lecturers and staff are here to support that journey and to help each student make the most of the opportunities available.`,
      `To our students, take part in the life of your department, ask for guidance when you need it and look out for one another. To our colleagues and partners, thank you for the care and expertise you bring to teaching, research and community engagement. Together, we can build an environment where people feel welcome, ideas are explored responsibly and achievement is shared.`,
      `I look forward to the work we will do together. May your time in ${subject} be rewarding, challenging in the best way and guided by a commitment to service.`
    ];
    extraParagraphs.forEach(text => {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      moreMessage.append(paragraph);
    });
  }
  if (moreDetails) {
    const summary = moreDetails.querySelector('summary');
    moreDetails.addEventListener('toggle', () => {
      summary.textContent = moreDetails.open ? 'See less' : 'See more';
    });
  }
  if (departmentsSection) departmentsSection.hidden = !isFaculty;
  if (programmeSection) programmeSection.hidden = role !== 'hod';

  if (isFaculty && departmentList) {
    faculty.departments.forEach((name, index) => {
      const link = document.createElement('a');
      link.className = 'faculty-department-card';
      link.href = `faculty-profile.html?role=hod&faculty=${encodeURIComponent(params.get('faculty'))}&department=${encodeURIComponent(slugify(name))}`;
      link.setAttribute('aria-label', `Read the Head of Department welcome message for ${name}`);

      const number = document.createElement('span');
      number.className = 'faculty-department-index';
      number.textContent = String(index + 1).padStart(2, '0');

      const title = document.createElement('strong');
      title.textContent = name;

      const hod = document.createElement('span');
      hod.className = 'faculty-department-hod';
      hod.textContent = 'Head of Department welcome message';

      const action = document.createElement('span');
      action.className = 'faculty-department-action';
      action.textContent = 'Read HOD welcome →';

      link.append(number, title, hod, action);
      departmentList.append(link);
    });
  }

  if (role === 'hod') {
    const guidance = window.CRESTFIELD_PROGRAMME_GUIDANCE;
    const programme = guidance?.departments[slugify(department)];
    const overviewTitle = document.querySelector('#programme-overview-title');
    const overviewCopy = document.querySelector('#programme-overview-copy');
    const facultySnapshot = document.querySelector('#snapshot-faculty');
    const departmentSnapshot = document.querySelector('#snapshot-department');
    const degreeSnapshot = document.querySelector('#snapshot-degree');
    const studyModeSnapshot = document.querySelector('#snapshot-study-mode');
    const entryRoutesSnapshot = document.querySelector('#snapshot-entry-routes');
    const curriculumSnapshot = document.querySelector('#snapshot-curriculum');
    const sessionSnapshot = document.querySelector('#snapshot-session');
    const transcriptLink = document.querySelector('#programme-transcript-link');
    const notice = document.querySelector('#programme-verification-notice');
    const guideIntro = document.querySelector('#admission-guide-intro');
    const objectives = document.querySelector('#programme-objectives');
    const careers = document.querySelector('#programme-careers');
    const utmeSubjects = document.querySelector('#admission-utme-subjects');
    const olevelRequirements = document.querySelector('#admission-olevel-requirements');
    const directEntry = document.querySelector('#admission-direct-entry');
    const guideNotes = document.querySelector('#admission-guide-notes');
    const sourceList = document.querySelector('#admission-source-list');
    const contentStatus = document.querySelector('#programme-content-status');
    if (overviewTitle) overviewTitle.textContent = `${department} Programme Overview`;
    if (overviewCopy) overviewCopy.textContent = `This is a general introduction to ${department}, not an official Crestfield course description or approved curriculum. Ask the department for its current programme specification, course structure and learning outcomes.`;
    if (facultySnapshot) facultySnapshot.textContent = faculty.name.replace(/^Faculty of\s+/i, '');
    if (departmentSnapshot) departmentSnapshot.textContent = department;
    if (transcriptLink) transcriptLink.href = `transcript-request.html?programme=${encodeURIComponent(department)}`;
    if (degreeSnapshot) degreeSnapshot.textContent = 'Programme award / duration: confirm with Crestfield';
    if (studyModeSnapshot) studyModeSnapshot.textContent = 'Confirm with Crestfield';
    if (entryRoutesSnapshot) entryRoutesSnapshot.textContent = 'UTME / Direct Entry (subject to current notice)';
    if (curriculumSnapshot) curriculumSnapshot.textContent = 'Request approved curriculum from department';
    if (sessionSnapshot) sessionSnapshot.textContent = '2026/2027 notices; confirm current status';
    if (notice && guidance) notice.textContent = `Admission information checked ${guidance.checkedOn}. The main 2026/2027 screening deadline in the cited notice has passed. Supplementary notice has no closing date stated; verify the live application portal before applying or paying.`;
    if (guideIntro) guideIntro.textContent = 'Use these published Crestfield notices as a starting point only. Admission rules can change by session; check the live form and the JAMB brochure for the selected course before applying.';

    const addListItems = (list, entries) => {
      if (!list || !Array.isArray(entries)) return;
      entries.forEach(entry => {
        const item = document.createElement('li');
        item.textContent = entry;
        list.append(item);
      });
    };
    const addSource = (label, href, detail) => {
      if (!sourceList || !href) return;
      const item = document.createElement('li');
      const anchor = document.createElement('a');
      anchor.href = href;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.textContent = label;
      item.append(anchor);
      if (detail) item.append(document.createTextNode(` — ${detail}`));
      sourceList.append(item);
    };

    if (programme) {
      addListItems(careers, programme.careers);
      const careerSourceNote = document.createElement('p');
      careerSourceNote.className = 'programme-sample-caption';
      careerSourceNote.textContent = 'Career directions are illustrative possibilities, not Crestfield graduate-outcome data; professional roles may require further study, registration or licensure.';
      if (careers?.parentElement) careers.parentElement.append(careerSourceNote);
      if (programme.careerSource) addSource('Occupational profile reference', programme.careerSource, 'general career information; not a Nigerian licensing or employment guarantee');
    } else if (contentStatus) {
      contentStatus.textContent = `Career guidance for ${department} has not yet been verified. Confirm professional routes with the department and relevant Nigerian regulator.`;
    }

    const score = ['law', 'nursing-science', 'medicine-and-surgery'].includes(slugify(department))
      ? 'No programme-specific score is clearly assigned in Crestfield’s detailed 2026/2027 notice.'
      : slugify(department) === 'medical-laboratory-science'
        ? '200 minimum in the detailed 2026/2027 main-screening notice.'
        : '150 minimum in the detailed 2026/2027 main-screening notice.';
    const firstChoice = ['law', 'nursing-science', 'medicine-and-surgery', 'medical-laboratory-science'].includes(slugify(department));
    addListItems(utmeSubjects, [
      `Crestfield published score note: ${score}`,
      ...(firstChoice ? ['The detailed main-screening notice restricted this programme to candidates who chose Crestfield as first choice.'] : []),
      'The notice does not give this programme’s UTME subject combination. Check the current JAMB IBASS course entry; do not rely on a generic course combination.'
    ]);
    addListItems(olevelRequirements, [
      'Crestfield says screening uses verified JAMB scores and uploaded WAEC, NECO, GCE or NABTEB results on JAMB CAPS.',
      'The notice does not list the required O’Level subjects or credit grades for this programme. Confirm the exact five-subject combination with JAMB IBASS and Crestfield before applying.'
    ]);
    addListItems(directEntry, [
      'The detailed 2026/2027 Crestfield notice states a relevant OND, HND, first degree or A-Level qualification, plus five relevant O’Level credits at no more than two sittings.',
      'It does not specify the accepted qualification grade or programme-specific Direct Entry subject/credit combination. Confirm these with Crestfield for the active session.'
    ]);
    addListItems(guideNotes, [
      'The detailed Post-UTME/Direct Entry notice ran 1 June–31 July 2026; that application window has passed.',
      'Crestfield’s supplementary notice says registration commenced 1 September 2026 and invites eligible UTME and Direct Entry candidates. No closing date or programme-by-programme score table was shown in that notice.',
      'The supplementary notice describes 150 as the general UTME minimum and says candidates who did not originally choose Crestfield must change institution on JAMB. Confirm course-specific eligibility and current application status in the live form.',
      'The main notice lists a ₦2,000 non-refundable screening processing fee for that past main-screening exercise. Confirm any current supplementary fee on the official form before payment.'
    ]);
    if (objectives) {
      objectives.textContent = 'Crestfield has not published programme-specific objectives in the admissions notices cited here. Request the approved programme specification from the department.';
    }
    if (contentStatus) contentStatus.textContent = 'Programme-specific objectives, award title, duration, study mode, course list and curriculum were not stated in the cited admission notice; verify them with the department.';
    if (guidance) {
      addSource('Crestfield 2026/2027 Post-UTME & Direct Entry notice', guidance.sources.uniScreening, 'main-screening requirements; its stated application period has passed');
      addSource('Crestfield supplementary screening notice', guidance.sources.uniSupplementary, 'announced registration from 1 September 2026; no closing date shown');
      addSource('Crestfield supplementary application form', guidance.sources.supplementaryForm, 'check live availability and current instructions');
      addSource('JAMB IBASS — Brochure by Programme', guidance.sources.jambProgrammeBrochure, 'check course-specific UTME and O’Level subject requirements');
      addSource('JAMB IBASS — Brochure by Institution', guidance.sources.jambInstitutionBrochure, 'check Crestfield’s current programme listing and conditions');
    }
  }
})();
