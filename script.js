const fields = [
  'name',
  'title',
  'email',
  'phone',
  'address',
  'summary',
  'education',
  'skills',
  'projects',
  'experience',
  'certificates'
];

function getValue(id) {
  return document.getElementById(id).value.trim();
}

function setText(id, text, fallback) {
  document.getElementById(id).textContent = text || fallback;
}

function generateResume() {
  const name = getValue('name');
  const title = getValue('title');
  const email = getValue('email');
  const phone = getValue('phone');
  const address = getValue('address');

  const contactParts = [email, phone, address].filter(Boolean);

  setText('previewName', name, 'Your Name');
  setText('previewTitle', title, 'Career Title');
  setText('previewContact', contactParts.join(' | '), 'Email | Phone | Address');
  setText('previewSummary', getValue('summary'), 'Your summary will appear here.');
  setText('previewEducation', getValue('education'), 'Your education details will appear here.');
  setText('previewSkills', getValue('skills'), 'Your skills will appear here.');
  setText('previewProjects', getValue('projects'), 'Your projects will appear here.');
  setText('previewExperience', getValue('experience'), 'Your experience will appear here.');
  setText('previewCertificates', getValue('certificates'), 'Your certificates will appear here.');
}

function clearForm() {
  fields.forEach((field) => {
    document.getElementById(field).value = '';
  });
  generateResume();
}

document.getElementById('generateBtn').addEventListener('click', generateResume);
document.getElementById('clearBtn').addEventListener('click', clearForm);
document.getElementById('printBtn').addEventListener('click', () => window.print());

fields.forEach((field) => {
  document.getElementById(field).addEventListener('input', generateResume);
});
