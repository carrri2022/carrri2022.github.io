document.addEventListener('DOMContentLoaded', () => {
  loadProfileData('data/Profile.csv');
  loadPositionsData('data/Positions.csv');
  loadEducationData('data/Education.csv');
  loadSkillsData('data/Skills.csv');
});

async function loadProfileData(filePath) {
  try {
    const response = await fetch(filePath);
    const csvText = await response.text();
    const rows = parseCSV(csvText);

    if (rows.length > 1) {
      const profile = mapRowToObject(rows[0], rows[1]);

      const headerEl = document.getElementById('resume-header');
      headerEl.innerHTML = `
        <h1>${profile['First Name']} ${profile['Last Name']}</h1>
        <p class="headline">${profile['Headline']}</p>
        <p class="location">${profile['Geo Location']}</p>
      `;

      document.getElementById('summary-text').textContent = profile['Summary'];
    }
  } catch (error) {
    console.error('Error loading LinkedIn profile CSV:', error);
  }
}

async function loadPositionsData(filePath) {
  try {
    const response = await fetch(filePath);
    const csvText = await response.text();
    const rows = parseCSV(csvText);
    const container = document.getElementById('experience-list');

    if (rows.length > 1) {
      const headers = rows[0];

      for (let i = 1; i < rows.length; i++) {
        const job = mapRowToObject(headers, rows[i]);
        const endDate = job['Finished On'] || 'Present';
        const locationHtml = job['Location'] ? ` · ${job['Location']}` : '';

        const item = document.createElement('article');
        item.className = 'experience-item';
        item.innerHTML = `
          <h3>${job['Title']}</h3>
          <p class="company-meta"><strong>${job['Company Name']}</strong> · ${job['Started On']} – ${endDate}${locationHtml}</p>
          ${formatDescription(job['Description'])}
        `;
        container.appendChild(item);
      }
    }
  } catch (error) {
    console.error('Error loading LinkedIn positions CSV:', error);
  }
}

async function loadEducationData(filePath) {
  try {
    const response = await fetch(filePath);
    const csvText = await response.text();
    const rows = parseCSV(csvText);
    const container = document.getElementById('education-list');

    if (rows.length > 1) {
      const headers = rows[0];

      for (let i = 1; i < rows.length; i++) {
        const edu = mapRowToObject(headers, rows[i]);
        const degreeHtml = edu['Degree Name'] ? `<p class="degree">${edu['Degree Name']}</p>` : '';
        const notesHtml = edu['Notes'] ? `<p class="notes">${edu['Notes']}</p>` : '';

        const item = document.createElement('article');
        item.className = 'education-item';
        item.innerHTML = `
          <h3>${edu['School Name']}</h3>
          ${degreeHtml}
          <p class="edu-dates">${edu['Start Date']} – ${edu['End Date']}</p>
          ${notesHtml}
        `;
        container.appendChild(item);
      }
    }
  } catch (error) {
    console.error('Error loading LinkedIn education CSV:', error);
  }
}

async function loadSkillsData(filePath) {
  try {
    const response = await fetch(filePath);
    const csvText = await response.text();
    const rows = parseCSV(csvText);
    const container = document.getElementById('skills-list');

    if (rows.length > 1) {
      const headers = rows[0];

      for (let i = 1; i < rows.length; i++) {
        const skill = mapRowToObject(headers, rows[i]);
        if (skill['Name']) {
          const li = document.createElement('li');
          li.className = 'skill-tag';
          li.textContent = skill['Name'];
          container.appendChild(li);
        }
      }
    }
  } catch (error) {
    console.error('Error loading LinkedIn skills CSV:', error);
  }
}

// Converts LinkedIn bullet text into clean HTML lists or paragraphs
function formatDescription(text) {
  if (!text) return '';
  const lines = text.split('\n').map(line => line.trim()).filter(Boolean);
  const isBulletList = lines.every(line => line.startsWith('•') || line.startsWith('-'));

  if (isBulletList) {
    const items = lines
      .map(line => `<li>${line.replace(/^[•\-]\s*/, '')}</li>`)
      .join('');
    return `<ul>${items}</ul>`;
  }

  return lines.map(line => `<p>${line}</p>`).join('');
}

function mapRowToObject(headers, row) {
  const obj = {};
  headers.forEach((header, index) => {
    obj[header.trim()] = row[index] ? row[index].trim() : '';
  });
  return obj;
}

// Handles commas and line breaks inside quoted CSV fields
function parseCSV(text) {
  const result = [];
  let row = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"' && inQuotes && nextChar === '"') {
      current += '"';
      i++;
    } else if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      row.push(current);
      current = '';
    } else if ((char === '\n' || char === '\r') && !inQuotes) {
      if (char === '\r' && nextChar === '\n') i++;
      row.push(current);
      if (row.some(cell => cell.trim() !== '')) result.push(row);
      row = [];
      current = '';
    } else {
      current += char;
    }
  }
  if (current || row.length) {
    row.push(current);
    result.push(row);
  }
  return result;
}
