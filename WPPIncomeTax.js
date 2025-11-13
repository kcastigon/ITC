
(function(){
  const el = id => document.getElementById(id);
  const computeBtn = el('computeBtn');
  const clearBtn = el('clearBtn');
  const resultSection = el('result');

  function formatPHP(v){
    v = Number(v) || 0;
    return '₱' + v.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function computeTax(income){
    income = Number(income) || 0;
    let basic = 0, rateAmount = 0, excess = 0, bracket = '';

    if(income <= 250000){
      basic = 0; rateAmount = 0; excess = 0; bracket = 'Up to ₱250,000 (exempt)';
    } else if(income <= 400000){
      excess = income - 250000;
      rateAmount = 0.20 * excess;
      basic = 0;
      bracket = 'Over ₱250,000 up to ₱400,000';
    } else if(income <= 800000){
      excess = income - 400000;
      rateAmount = 0.25 * excess;
      basic = 30000; 
      bracket = 'Over ₱400,000 up to ₱800,000';
    } else if(income <= 2000000){
      excess = income - 800000;
      rateAmount = 0.30 * excess;
      basic = 130000; 
      bracket = 'Over ₱800,000 up to ₱2,000,000';
    } else if(income <= 8000000){
      excess = income - 2000000;
      rateAmount = 0.32 * excess;
      basic = 490000; 
      bracket = 'Over ₱2,000,000 up to ₱8,000,000';
    } else {
      excess = income - 8000000;
      rateAmount = 0.35 * excess;
      basic = 2410000;
      bracket = 'Over ₱8,000,000';
    }

    const total = basic + rateAmount;
    return { income, basic, excess, rateAmount, total, bracket };
  }

  function showResult(obj){
    el('rIncome').textContent = formatPHP(obj.income);
    el('rBasic').textContent = formatPHP(obj.basic);
    el('rExcess').textContent = formatPHP(obj.excess) + (obj.excess>0? ` (${obj.bracket})` : '');
    el('rRate').textContent = formatPHP(obj.rateAmount);
    el('rTotal').textContent = formatPHP(obj.total);

    resultSection.style.display = 'block';
  }

  computeBtn.addEventListener('click', function(){
    const incomeVal = el('income').value;
    const income = parseFloat(incomeVal);
    if(isNaN(income) || income < 0){
      alert('Please enter a valid non-negative taxable income.');
      return;
    }
    const res = computeTax(income);
    showResult(res);
  });

  clearBtn.addEventListener('click', function(){
    el('income').value = 0;
    resultSection.style.display = 'none';
  });


  el('income').addEventListener('keydown', function(e){
    if(e.key === 'Enter') { e.preventDefault(); computeBtn.click(); }
  });
})();
