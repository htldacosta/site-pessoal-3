/* ----------------------------------------- */
/* LÓGICA DE VALIDAÇÃO DO FORMULÁRIO DE CONTATO */
/* ----------------------------------------- */

// Função para validar o formulário de contato
const validateContactForm = () => {
  const form = document.getElementById("contact-form");
  // Se não houver formulário nesta página, a função para aqui
  if (!form) return;

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");

  // Função para validar o nome
  const validateName = () => {
    if (nameInput.value.trim().length < 3) {
      nameError.textContent =
        "Professor, o nome deve conter ao menos 3 caracteres.";
      nameInput.classList.add("invalid");
      return false;
    } else {
      nameError.textContent = "";
      nameInput.classList.remove("invalid");
      return true;
    }
  };

  // Função para validar o email com Regex
  const validateEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      emailError.textContent = "O email inserido é inválido.";
      emailInput.classList.add("invalid");
      return false;
    } else {
      emailError.textContent = "";
      emailInput.classList.remove("invalid");
      return true;
    }
  };

  // Adiciona "ouvintes" para validar em tempo real enquanto o usuário digita
  nameInput.addEventListener("input", validateName);
  emailInput.addEventListener("input", validateEmail);

  // Evento de envio do formulário
  form.addEventListener("submit", (event) => {
    // Impede o envio padrão do formulário
    event.preventDefault();

    // Roda as validações uma última vez antes de enviar
    const isNameValid = validateName();
    const isEmailValid = validateEmail();

    // Se ambos os campos forem válidos, o formulário pode ser enviado
    if (isNameValid && isEmailValid) {
      console.log("Formulário válido! Enviando...");
      alert(
        "Mensagem enviada com sucesso para nárnia! (Gostou, Professor?!?!)"
      );

      // Aqui você adicionaria a lógica de envio real para um backend
      // ou serviço de email como o EmailJS.

      form.reset(); // Limpa o formulário
      nameInput.classList.remove("invalid");
      emailInput.classList.remove("invalid");
    } else {
      console.log("Formulário inválido. Por favor, corrija os erros.");
    }
  });
};

// Chama a função para ativar a validação do formulário
validateContactForm();
