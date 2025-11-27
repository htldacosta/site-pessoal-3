/* --------------------------------------------------- */
/* LÓGICA DA ANIMAÇÃO AO ROLAR A PÁGINA SOBRE    */
/* --------------------------------------------------- */

// Função para observar os cards da timeline
const observeTimelineCards = () => {
  // Seleciona todos os cards que devem ser animados
  const cards = document.querySelectorAll(".timeline-card");

  // Se não houver cards nesta página, a função não faz nada
  if (cards.length === 0) return;

  // Configura o observador
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        // entry.isIntersecting é true quando o elemento aparece na tela
        if (entry.isIntersecting) {
          // Adiciona a classe 'visible' para ativar a animação do CSS
          entry.target.classList.add("visible");
          // Para de observar o elemento para a animação não repetir
          observer.unobserve(entry.target);
        }
      });
    },
    {
      // threshold: 0.1 significa que a animação começa quando 10% do card estiver visível
      threshold: 0.1,
    }
  );

  // Pede ao observador para observar cada card
  cards.forEach((card) => {
    observer.observe(card);
  });
};

// Chama a função para iniciar a observação
observeTimelineCards();
