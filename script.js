let sentences = [
  {id: 1, sentence: 'The cat sat on the mat.'},
  {id: 2, sentence: 'Park in front of the shop.'},
  {id: 3, sentence: 'It is a truth universally acknowledged.'}];

let currentQuestion = 0;

function renderSentence() {

    let question = sentences[currentQuestion];

 document.getElementById('question-title').textContent = `Question ${currentQuestion + 1}`;
  document.getElementById('sentenceContainer').textContent = question.sentence;

}


document.getElementById('next-button').addEventListener('click', () => {
  
  if (currentQuestion < sentences.length - 1) {
    currentQuestion++;
    renderSentence();
  } else {
    alert('All questions completed!');
  }
});

renderSentence()
