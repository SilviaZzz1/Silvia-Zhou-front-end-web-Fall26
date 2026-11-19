const day = document.querySelector('#day');
const category = document.querySelector('#category');
const order = document.querySelector('#order');
const form = document.querySelector('form');
const chart = document.querySelector('#chart');
const summary = document.querySelector('#summary');

const sorting = {
  longest: (a, b) => b.minutes - a.minutes || a.name.localeCompare(b.name),
  shortest: (a, b) => a.minutes - b.minutes || a.name.localeCompare(b.name),
  name: (a, b) => a.name.localeCompare(b.name),
};

function duration(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return remainder ? `${hours} h ${remainder} min` : `${hours} h`;
}

function chartRow(activity) {
  const row = document.createElement('li');
  const label = document.createElement('span');
  const value = document.createElement('span');
  const track = document.createElement('div');
  const fill = document.createElement('div');
  label.textContent = activity.name;
  value.className = 'value';
  value.textContent = `${duration(activity.minutes)} · ${activity.share.toFixed(1)}%`;
  track.className = 'track';
  track.setAttribute('aria-hidden', 'true');
  fill.className = 'fill';
  fill.style.width = `${activity.share}%`;
  track.append(fill);
  row.append(label, value, track);
  return row;
}

function render() {
  const dayTotal = activities.reduce((total, activity) => total + activity[day.value], 0);
  const rows = activities
    .filter(activity => category.value === 'all' || activity.category === category.value)
    .map(activity => ({
      name: activity.name,
      minutes: activity[day.value],
      share: 100 * activity[day.value] / dayTotal,
    }))
    .sort(sorting[order.value]);
  const visibleTotal = rows.reduce((total, activity) => total + activity.minutes, 0);
  const largest = rows.reduce((max, activity) => Math.max(max, activity.minutes), 0);
  const leaders = rows.filter(activity => activity.minutes === largest)
    .map(activity => activity.name);
  chart.replaceChildren(...rows.map(chartRow));
  const highlight = rows.length
    ? `Most time: ${leaders.join(' and ')} (${duration(largest)}${leaders.length > 1 ? ' each' : ''}).`
    : 'No activities in this category.';
  summary.textContent = `${day.selectedOptions[0].text} / ${category.selectedOptions[0].text}. `
    + `${duration(visibleTotal)} shown out of ${duration(dayTotal)}. `
    + `${order.selectedOptions[0].text}. ${highlight}`;
}

form.addEventListener('change', render);
render();
form.hidden = false;
