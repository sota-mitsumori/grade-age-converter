function parseBirthdate() {
  const input = document.getElementById('birthdate').value;
  if (!input) return null;
  const d = new Date(input + 'T00:00:00');
  return isNaN(d.getTime()) ? null : d;
}

function calcStartYearOfGrade1(birth) {
  // 日本の制度：
  // 6 歳の誕生日が「その年の 4/1 以前」→ その年の 4 月入学
  // 6 歳の誕生日が「4/2 以降」→ 翌年 4 月入学
  const sixthBirthdayYear = birth.getFullYear() + 6;
  const sixthMonth = birth.getMonth() + 1; // 1-12
  const sixthDay = birth.getDate();

  if (sixthMonth < 4 || (sixthMonth === 4 && sixthDay <= 1)) {
    return sixthBirthdayYear;
  } else {
    return sixthBirthdayYear + 1;
  }
}

function diffInYearsMonths(from, to) {
  let years = to.getFullYear() - from.getFullYear();
  let months = to.getMonth() - from.getMonth();
  if (to.getDate() < from.getDate()) {
    months -= 1;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months };
}

function formatAge(ym) {
  return ym.years + '歳' + ym.months + 'か月';
}

function formatDate(d) {
  const y = d.getFullYear();
  const m = (d.getMonth() + 1).toString().padStart(2, '0');
  const day = d.getDate().toString().padStart(2, '0');
  return y + '年' + m + '月' + day + '日';
}

function showError(msg) {
  const el = document.getElementById('error');
  el.textContent = msg;
  el.style.display = msg ? 'block' : 'none';
}

function clearTable() {
  const tbody = document.querySelector('#resultTable tbody');
  tbody.innerHTML =
    '<tr><td colspan="3" style="text-align:center; padding:14px 10px; font-size:12px; color:var(--muted);">上の入力欄から生年月日を指定して「年齢対応を計算する」を押すと、ここに一覧が表示されます。</td></tr>';
}

function calculate() {
  const birth = parseBirthdate();
  if (!birth) {
    showError('有効な生年月日を入力してください。');
    clearTable();
    return;
  }
  showError('');

  const startYear = calcStartYearOfGrade1(birth);
  const tbody = document.querySelector('#resultTable tbody');
  tbody.innerHTML = '';

  const grades = [
    '年少さん',
    '年中さん',
    '年長さん',
    '小学校 1 年生',
    '小学校 2 年生',
    '小学校 3 年生',
    '小学校 4 年生',
    '小学校 5 年生',
    '小学校 6 年生',
    '中学校 1 年生',
    '中学校 2 年生',
    '中学校 3 年生',
    '高等学校 1 年生',
    '高等学校 2 年生',
    '高等学校 3 年生',
    '大学 1 年（浪人なし）',
    '大学 2 年（浪人なし）',
    '大学 3 年（浪人なし）',
    '大学 4 年（浪人なし）',
  ];

  grades.forEach((g, index) => {
    // 年少=小1の3年前、年中=2年前、年長=1年前、小1=startYear … なので index 0〜2 は startYear-3,-2,-1
    const yearStart = startYear + index - 3;
    const yearEnd = yearStart + 1;

    const startDate = new Date(yearStart, 3, 1); // 4/1
    const endDate = new Date(yearEnd, 2, 31); // 3/31

    const ageStart = diffInYearsMonths(birth, startDate);
    const ageEnd = diffInYearsMonths(birth, endDate);

    const tr = document.createElement('tr');

    const tdGrade = document.createElement('td');
    tdGrade.className = 'grade-name';
    tdGrade.textContent = g;

    const tdYear = document.createElement('td');
    tdYear.innerHTML =
      '<div class="year-range">' +
      formatDate(startDate) +
      ' 〜 ' +
      formatDate(endDate) +
      '</div>';

    const tdAge = document.createElement('td');
    tdAge.className = 'age-range';
    tdAge.textContent = formatAge(ageStart) + ' 〜 ' + formatAge(ageEnd);

    tr.appendChild(tdGrade);
    tr.appendChild(tdYear);
    tr.appendChild(tdAge);
    tbody.appendChild(tr);
  });
}

document.getElementById('calcBtn').addEventListener('click', calculate);

