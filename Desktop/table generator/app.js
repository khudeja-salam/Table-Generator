document.getElementById('generate').addEventListener('click', () => {
  const num = parseInt(document.getElementById('number').value);
  const limit = parseInt(document.getElementById('limit').value);
  const resultDiv = document.getElementById('table-result');

  resultDiv.innerHTML = '';

  if (isNaN(num) || isNaN(limit)) {
    resultDiv.innerHTML = '<p style="color:red;">Please enter valid numbers!</p>';
    return;
  }

  let html = '<table>';
  for (let i = 1; i <= limit; i++) {
    html += `
      <tr>
        <td>${num} × ${i}</td>
        <td>=</td>
        <td>${num * i}</td>
      </tr>
    `;
  }
  html += '</table>';

  resultDiv.innerHTML = html;
});