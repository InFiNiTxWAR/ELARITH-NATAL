const $ = (selector) => document.querySelector(selector);
const screens = [$("#introScreen"), $("#revealScreen"), $("#giftsScreen"), $("#finalScreen")];
let characterName = "";
let selectedGift = null;

const gifts = {
  attributes: {
    kicker: "BÊNÇÃO I · DISPONÍVEL PARA TODOS",
    title: "Crescimento Harmonioso",
    summary: "+5 pontos permanentes de atributos.",
    availability: "Todos os personagens recebem esta bênção.",
    content: `
      <p class="quote">“A vida não existe para pertencer a alguém, mas para florescer em todas as suas formas.”</p>
      <p>Elarith oferece a cada integrante do grupo a oportunidade de fortalecer sua própria essência, permitindo que cada um desenvolva suas capacidades de acordo com seu caminho.</p>
      <h3>Benefício</h3>
      <ul><li>Cada personagem recebe <strong>+5 pontos permanentes de atributos</strong>.</li><li>Máximo de +2 pontos em um único atributo na distribuição inicial.</li><li>Nenhum atributo poderá ultrapassar 20 por meio desta bênção.</li><li>Os pontos podem ser distribuídos livremente entre os atributos.</li></ul>
      <p>Esta bênção é individual e universal: todos os personagens recebem os cinco pontos. Não existe limite de escolhidos.</p>`
  },
  staff: {
    kicker: "BÊNÇÃO II · ARTEFATO EXCLUSIVO",
    title: "Ramo do Primeiro Florescimento",
    summary: "Um artefato lendário ligado à devoção e à essência de Elarith.",
    availability: "Somente um personagem poderá receber o cajado. A escolha deve ser acordada pelo grupo.",
    content: `
      <p class="quote">“Aquele que protege uma única raiz pode preservar uma floresta inteira.”</p>
      <p>Um cajado ancestral criado a partir de um fragmento da primeira árvore que floresceu no mundo. Sua madeira permanece viva, suas folhas jamais murcham e pequenas flores luminosas acompanham a respiração de seu portador.</p>
      <h3>Propriedades do artefato</h3>
      <ul><li><strong>Dano:</strong> 2d10 + modificador de atributo utilizado.</li><li><strong>Dano com duas mãos:</strong> 2d12.</li><li><strong>Bônus de ataque:</strong> +3.</li><li><strong>Dano adicional:</strong> +2d6 de natureza.</li><li>Resistência mágica e proteção contra envenenamento e doenças mundanas.</li><li>Recuperação de 2d6 PV ao completar descanso curto em ambiente natural.</li><li><strong>Toque Restaurador:</strong> cura 3d8 PV uma vez por descanso curto.</li><li><strong>Raízes Protetoras:</strong> reação que concede +3 CA e reduz 1d6 de dano, uma vez por descanso curto.</li><li><strong>Cura de Emergência:</strong> ao cair a 0 PV, estabiliza o portador e recupera 1d4 PV, uma vez por descanso longo.</li><li>Vantagem em testes de Sobrevivência e Natureza para rastrear criaturas feridas, encontrar plantas medicinais e identificar perigos naturais.</li></ul>
      <h3>O compromisso de Elarith</h3>
      <p>O cajado exige uma escolha de seu portador:</p>
      <h4>Servir a Elarith — poder completo</h4><p>O personagem deverá abandonar sua devoção à divindade atual e passar a reconhecer Elarith como sua divindade protetora. Dessa forma, terá acesso a <strong>100% do poder do artefato</strong>.</p>
      <h4>Manter sua divindade atual — poder reduzido</h4><p>O personagem poderá continuar seguindo sua antiga divindade, mas <strong>todas as propriedades e habilidades do cajado terão seus efeitos reduzidos pela metade</strong>.</p>
      <p>O compromisso não é uma maldição, mas uma exigência da própria essência divina do artefato.</p>
      <p><strong>Disponibilidade:</strong> apenas um personagem poderá receber o cajado. O grupo deverá entrar em acordo sobre quem ficará com ele.</p>`
  },
  manifestation: {
    kicker: "BÊNÇÃO III · HABILIDADE EXCLUSIVA",
    title: "Manifestação do Primeiro Florescimento",
    summary: "Uma habilidade divina com três manifestações: cura, ataque ou proteção.",
    availability: "Somente um personagem poderá receber esta habilidade. Ele terá acesso às três manifestações.",
    content: `
      <p class="quote">“Mesmo quando tudo parece perdido, uma única flor pode desafiar o fim.”</p>
      <p>Elarith concede a um dos integrantes do grupo uma habilidade especial que permite manifestar uma fração de sua essência primordial. Ao ativá-la, uma árvore espectral colossal surge, espalhando raízes luminosas e flores douradas pelo campo de batalha.</p>
      <p><strong>Utilização:</strong> 1 vez por descanso longo. O portador escolhe uma das três manifestações por utilização.</p>
      <h3>I. Florescimento da Vida — Cura</h3>
      <p><em>“Enquanto houver vida, haverá esperança.”</em></p>
      <p>Uma onda de energia vital envolve todos os aliados em um raio de 20 metros.</p>
      <ul><li>Recupera <strong>12d10 PV</strong> de todos os aliados.</li><li>Remove todas as condições negativas.</li><li>Recupera 50% da mana máxima.</li><li>Recupera 50% dos recursos físicos máximos.</li><li>Concede regeneração de 3d8 PV durante os próximos 3 turnos.</li><li>Pode ressuscitar aliados mortos durante a mesma cena com 50% dos PV máximos, caso suas almas ainda estejam disponíveis.</li></ul>
      <p>Durante 2 turnos, todos os aliados também recebem resistência a todos os tipos de dano.</p>
      <h3>II. Cólera da Floresta — Ataque</h3>
      <p><em>“A natureza não é indefesa. Ela apenas escolhe quando responder.”</em></p>
      <p>Raízes colossais rompem o solo e espinhos mágicos atravessam todos os inimigos em um raio de 20 metros.</p>
      <ul><li>Causa <strong>16d10 de dano mágico de natureza</strong>.</li><li>Teste de resistência de Força para reduzir o dano pela metade.</li><li>Em caso de falha, os inimigos ficam imobilizados por 3 turnos.</li><li>Inimigos imobilizados recebem 2d8 de dano adicional no início de cada turno.</li><li>Ignora 10 pontos de resistência a dano.</li><li>Criaturas corrompidas pela necromancia recebem 20d10 de dano.</li></ul>
      <h3>III. Florescimento do Guardião — Proteção</h3>
      <p><em>“A maior força da vida está em proteger aquilo que merece continuar existindo.”</em></p>
      <p>A árvore abre sua copa e cria uma enorme barreira de energia vital ao redor dos aliados em um raio de 20 metros.</p>
      <ul><li>Todos recebem <strong>100 PV temporários</strong>.</li><li>Recebem +5 CA.</li><li>Recebem +5 em todos os testes de resistência.</li><li>Ganham resistência a todos os tipos de dano.</li><li>Tornam-se imunes a condições negativas.</li><li>Aliados que chegarem a 0 PV durante a proteção são estabilizados automaticamente.</li></ul>
      <p>Todos os efeitos duram 3 turnos.</p>
      <p><strong>Disponibilidade:</strong> somente um personagem poderá receber a Manifestação. O escolhido terá acesso às três formas e decidirá qual utilizar em cada ativação.</p>`
  }
};

function showScreen(screen) {
  screens.forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({top: 0, behavior: "smooth"});
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

$("#beginButton").addEventListener("click", () => {
  const name = $("#characterName").value.trim();
  if (!name) {
    $("#characterName").focus();
    showToast("Digite o nome do seu personagem para continuar.");
    return;
  }
  characterName = name;
  $("#playerNameDisplay").textContent = characterName;
  showScreen($("#revealScreen"));
});

$("#characterName").addEventListener("keydown", e => {
  if (e.key === "Enter") $("#beginButton").click();
});

$("#toGiftsButton").addEventListener("click", () => showScreen($("#giftsScreen")));
$("#backToIntro").addEventListener("click", () => showScreen($("#introScreen")));

const modal = $("#detailModal");
let activeGiftKey = null;

function openGift(key) {
  const gift = gifts[key];
  activeGiftKey = key;
  $("#modalKicker").textContent = gift.kicker;
  $("#modalTitle").textContent = gift.title;
  $("#modalContent").innerHTML = gift.content;
  $("#modalAvailability").textContent = gift.availability;
  $("#chooseButton").textContent = key === "attributes" ? "Confirmar minha bênção →" : "Escolher este presente →";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeGift() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".gift-card").forEach(card => {
  card.addEventListener("click", () => openGift(card.dataset.gift));
});
$("#closeModal").addEventListener("click", closeGift);
modal.addEventListener("click", e => { if (e.target === modal) closeGift(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeGift(); });

$("#chooseButton").addEventListener("click", () => {
  if (!activeGiftKey) return;
  selectedGift = activeGiftKey;
  const gift = gifts[selectedGift];
  closeGift();
  $("#finalIntro").textContent = `Elarith ouviu ${characterName}. Esta é a bênção que você deseja receber:`;
  $("#finalGiftTitle").textContent = gift.title;
  $("#finalGiftSummary").textContent = gift.summary;
  $("#finalCharacter").textContent = characterName;
  showScreen($("#finalScreen"));
});

$("#whatsappButton").addEventListener("click", () => {
  if (!selectedGift) return;
  const gift = gifts[selectedGift];
  const messages = {
    attributes: `🎄 *BÊNÇÃOS DE NATAL DE ELARITH*\\n\\nPersonagem: *${characterName}*\\nEscolha: *Crescimento Harmonioso*\\n\\nRecebo +5 pontos permanentes de atributos, distribuídos conforme as regras da bênção.\\n\\n✧ Esta bênção é universal e está disponível para todos os personagens.`,
    staff: `🎄 *BÊNÇÃOS DE NATAL DE ELARITH*\\n\\nPersonagem: *${characterName}*\\nEscolha: *Ramo do Primeiro Florescimento*\\n\\nTenho interesse em receber o cajado lendário. Estou ciente de que somente um personagem poderá ficar com ele e de que precisarei decidir entre servir a Elarith para receber 100% do poder ou manter minha divindade atual e utilizar o cajado com seus efeitos reduzidos pela metade.\\n\\n✧ Esta escolha precisa ser acordada pelo grupo.`,
    manifestation: `🎄 *BÊNÇÃOS DE NATAL DE ELARITH*\\n\\nPersonagem: *${characterName}*\\nEscolha: *Manifestação do Primeiro Florescimento*\\n\\nQuero receber a habilidade divina que permite escolher entre Florescimento da Vida (cura), Cólera da Floresta (ataque) e Florescimento do Guardião (proteção), com 1 utilização por descanso longo.\\n\\n✧ Somente um personagem poderá receber esta habilidade.`
  };
  const text = messages[selectedGift];
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});

$("#restartButton").addEventListener("click", () => {
  selectedGift = null;
  showScreen($("#giftsScreen"));
});
