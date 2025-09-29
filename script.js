(function(){
  let total = 3, correct = 0;
  window.checkAnswer = function(btn, ok){
    if (btn.classList.contains('correct') || btn.classList.contains('incorrect')) return;
    if(ok){ btn.classList.add('correct'); correct++; } else { btn.classList.add('incorrect'); }
    const score = document.getElementById('score');
    if(score){ score.textContent = `النتيجة: ${correct} / ${total}`; }
  }
})();