/* Glossário em balão: marca as primeiras ocorrências de cada termo técnico e mostra
   "O que é" e "Para que serve" ao passar o mouse, focar com o teclado ou tocar.
   Para incluir um termo novo, acrescente um item em TERMOS (nomes = formas que aparecem no texto). */
(function () {
  'use strict';
  var MAX = 5; // quantas vezes por página cada termo é marcado
  var TERMOS = [
    {"id": "t0", "nomes": ["rede de computadores", "redes de computadores"], "oque": "Conjunto de equipamentos independentes ligados e que seguem as mesmas regras para trocar dados.", "serve": "Compartilhar informação e serviços entre pessoas e máquinas."},
    {"id": "t1", "nomes": ["host", "hosts", "sistema final", "sistemas finais"], "oque": "Equipamento na ponta da rede, onde os programas rodam.", "serve": "Criar e consumir os dados que a rede transporta."},
    {"id": "t2", "nomes": ["protocolo", "protocolos"], "oque": "Regras sobre formato, ordem e reação às mensagens.", "serve": "Fazer equipamentos de marcas diferentes se entenderem."},
    {"id": "t3", "nomes": ["largura de banda"], "oque": "Em sinais, a faixa de frequências que o canal deixa passar, em Hz. Em redes, também a taxa máxima, em bit/s.", "serve": "Saber o limite do que o canal pode levar."},
    {"id": "t4", "nomes": ["vazão"], "oque": "Dados úteis entregues por segundo, medidos de verdade.", "serve": "Comparar o que se contratou com o que chega."},
    {"id": "t5", "nomes": ["gargalo"], "oque": "O trecho mais lento do caminho.", "serve": "Saber onde vale a pena investir."},
    {"id": "t6", "nomes": ["atraso de transmissão"], "oque": "Tempo para empurrar todos os bits do pacote para o enlace: L ÷ R.", "serve": "Ver o efeito da taxa e do tamanho do pacote."},
    {"id": "t7", "nomes": ["atraso de propagação"], "oque": "Tempo para um bit atravessar o meio: distância ÷ velocidade.", "serve": "Ver o efeito da distância."},
    {"id": "t8", "nomes": ["RTT"], "oque": "Tempo de ida e volta entre dois pontos.", "serve": "Medir a demora que o usuário sente."},
    {"id": "t9", "nomes": ["comutação de pacotes"], "oque": "Os dados vão em pedaços que dividem os enlaces com os de outras pessoas.", "serve": "Aproveitar melhor a rede com tráfego irregular."},
    {"id": "t10", "nomes": ["comutação de circuitos"], "oque": "Um caminho com capacidade reservada durante toda a conversa.", "serve": "Garantir taxa e atraso constantes."},
    {"id": "t11", "nomes": ["encapsulamento"], "oque": "Colocar os dados de uma camada dentro do pacote da camada de baixo.", "serve": "Cada camada cuidar só do seu trabalho."},
    {"id": "t12", "nomes": ["datagrama", "datagramas"], "oque": "O pacote da camada de rede.", "serve": "Levar dados de uma rede a outra."},
    {"id": "t13", "nomes": ["backbone"], "oque": "A parte central e rápida de uma rede, que liga as outras partes.", "serve": "Concentrar o tráfego entre áreas ou cidades."},
    {"id": "t14", "nomes": ["SNR", "relação sinal-ruído"], "oque": "Quantas vezes o sinal é mais forte que o ruído, em geral em dB.", "serve": "Saber quantos bits por símbolo o canal aguenta."},
    {"id": "t15", "nomes": ["dBm"], "oque": "Potência comparada a 1 miliwatt, em escala logarítmica.", "serve": "Medir sinal de rádio e de fibra."},
    {"id": "t16", "nomes": ["modulação"], "oque": "Mudar amplitude, frequência ou fase de uma onda para representar bits.", "serve": "Levar dados por rádio, fibra ou cabo."},
    {"id": "t17", "nomes": ["QAM"], "oque": "Modulação que combina amplitude e fase.", "serve": "Levar muitos bits em cada símbolo."},
    {"id": "t18", "nomes": ["Manchester"], "oque": "Código de linha que sempre muda de nível no meio do bit.", "serve": "O receptor acertar o relógio pelo próprio sinal."},
    {"id": "t19", "nomes": ["diafonia"], "oque": "Sinal de um fio que vaza para o vizinho.", "serve": "Entender por que os pares são trançados."},
    {"id": "t20", "nomes": ["fibra monomodo"], "oque": "Fibra de núcleo muito fino, com um só caminho para a luz.", "serve": "Alcançar dezenas de quilômetros."},
    {"id": "t21", "nomes": ["GPON"], "oque": "Tecnologia de fibra em que uma porta do provedor atende dezenas de casas por um divisor sem energia.", "serve": "Levar Internet por fibra com custo baixo."},
    {"id": "t22", "nomes": ["OLT"], "oque": "Equipamento do provedor que comanda a rede de fibra.", "serve": "Dar a vez a cada casa e ligar a fibra ao resto da rede."},
    {"id": "t23", "nomes": ["ONT"], "oque": "Equipamento na casa do cliente que converte a luz da fibra em Ethernet.", "serve": "Ligar a casa à fibra do provedor."},
    {"id": "t24", "nomes": ["quadro Ethernet"], "oque": "Bloco de dados do Ethernet, com MAC de destino, MAC de origem, tipo, dados e CRC.", "serve": "Levar um pacote até o próximo equipamento."},
    {"id": "t25", "nomes": ["CRC"], "oque": "Resto de uma divisão de bits, enviado no fim do quadro.", "serve": "Descobrir se o quadro chegou com erro."},
    {"id": "t26", "nomes": ["checksum"], "oque": "Soma dos dados, enviada junto.", "serve": "Conferir se houve erro, de forma barata."},
    {"id": "t27", "nomes": ["paridade"], "oque": "Bit extra que deixa a quantidade de 1 par ou ímpar.", "serve": "Detectar um bit trocado."},
    {"id": "t28", "nomes": ["colisão", "colisões"], "oque": "Dois sinais ao mesmo tempo no mesmo meio, que se estragam.", "serve": "Entender por que é preciso uma regra para falar."},
    {"id": "t29", "nomes": ["CSMA/CD"], "oque": "Ouvir antes, ouvir durante e parar se houver colisão.", "serve": "Dividir o cabo no Ethernet antigo."},
    {"id": "t30", "nomes": ["CSMA/CA"], "oque": "Ouvir antes, esperar um tempo sorteado e pedir confirmação.", "serve": "Dividir o ar no Wi-Fi, onde não dá para ouvir a colisão."},
    {"id": "t31", "nomes": ["ALOHA"], "oque": "Transmitir quando quiser e repetir se colidir.", "serve": "Entender o caso mais simples de disputa."},
    {"id": "t32", "nomes": ["endereço MAC", "MAC"], "oque": "Endereço de 48 bits da placa de rede.", "serve": "Entregar o quadro dentro de um enlace."},
    {"id": "t33", "nomes": ["ARP"], "oque": "Protocolo que pergunta, em difusão, qual MAC tem um certo IP.", "serve": "Montar o quadro para um vizinho da mesma rede."},
    {"id": "t34", "nomes": ["difusão"], "oque": "Mensagem para todos da mesma rede local.", "serve": "Achar alguém quando ainda não se sabe o endereço dele."},
    {"id": "t35", "nomes": ["domínio de difusão", "domínios de difusão"], "oque": "Conjunto de máquinas que recebem a difusão umas das outras.", "serve": "Medir até onde um grito na rede chega."},
    {"id": "t36", "nomes": ["switch", "switches"], "oque": "Equipamento que encaminha quadros pela porta certa, aprendendo os MACs.", "serve": "Ligar máquinas de uma rede local."},
    {"id": "t37", "nomes": ["hub"], "oque": "Equipamento antigo que repete tudo em todas as portas.", "serve": "Comparar com o switch."},
    {"id": "t38", "nomes": ["MTU"], "oque": "Maior pacote que cabe no quadro de um enlace. No Ethernet, 1 500 bytes.", "serve": "Evitar cortar pacotes."},
    {"id": "t39", "nomes": ["VLAN", "VLANs"], "oque": "Rede local virtual: um switch dividido em várias redes separadas.", "serve": "Separar setores sem comprar mais switches."},
    {"id": "t40", "nomes": ["tronco"], "oque": "Cabo que leva várias VLANs, com etiqueta em cada quadro.", "serve": "Ligar switches e roteadores economizando portas."},
    {"id": "t41", "nomes": ["802.1Q"], "oque": "Padrão da etiqueta de 4 bytes que diz a VLAN do quadro.", "serve": "O outro lado saber de qual VLAN o quadro é."},
    {"id": "t42", "nomes": ["STP"], "oque": "Protocolo que bloqueia portas para não haver laço entre switches.", "serve": "Ter cabos de reserva sem derrubar a rede."},
    {"id": "t43", "nomes": ["tempestade de difusão"], "oque": "Quadros de difusão que se copiam sem parar num laço.", "serve": "Entender o que o STP evita."},
    {"id": "t44", "nomes": ["SSID"], "oque": "O nome da rede Wi-Fi.", "serve": "O usuário escolher a rede."},
    {"id": "t45", "nomes": ["BSSID"], "oque": "O MAC do rádio de um ponto de acesso.", "serve": "Distinguir dois pontos de acesso com o mesmo nome."},
    {"id": "t46", "nomes": ["roaming"], "oque": "Trocar de ponto de acesso sem perder a conexão.", "serve": "Andar pelo prédio conectado."},
    {"id": "t47", "nomes": ["WPA2"], "oque": "Proteção do Wi-Fi com cifra AES e aperto de mão de 4 vias.", "serve": "Impedir a leitura do tráfego no ar."},
    {"id": "t48", "nomes": ["WPA3"], "oque": "Versão atual da proteção do Wi-Fi, com troca de chaves que resiste a testes de senha fora da rede.", "serve": "Proteger mesmo quando a senha é simples."},
    {"id": "t49", "nomes": ["RADIUS"], "oque": "Servidor que confere usuário e senha para a rede.", "serve": "Cada pessoa ter a própria credencial."},
    {"id": "t50", "nomes": ["802.1X"], "oque": "Padrão que só libera a porta ou o Wi-Fi depois de autenticar.", "serve": "Impedir que qualquer um se ligue à rede."},
    {"id": "t51", "nomes": ["NAV"], "oque": "Tempo de silêncio anunciado por outra estação no Wi-Fi.", "serve": "Evitar colisão com quem não se ouve."},
    {"id": "t52", "nomes": ["prefixo", "prefixos"], "oque": "Os bits da esquerda de um endereço, que dizem a rede.", "serve": "Agrupar muitos endereços em uma linha só."},
    {"id": "t53", "nomes": ["máscara"], "oque": "Número que mostra quais bits do endereço são da rede.", "serve": "Decidir se o destino é vizinho ou está fora."},
    {"id": "t54", "nomes": ["CIDR"], "oque": "Notação com barra, como /22, em que o corte entre rede e host pode ser em qualquer bit.", "serve": "Dar a cada um só os endereços de que precisa."},
    {"id": "t55", "nomes": ["VLSM"], "oque": "Sub-redes de tamanhos diferentes no mesmo bloco.", "serve": "Gastar menos endereços."},
    {"id": "t56", "nomes": ["sub-rede", "sub-redes"], "oque": "Parte de um bloco de endereços, usada como rede separada.", "serve": "Organizar e isolar grupos de máquinas."},
    {"id": "t57", "nomes": ["gateway padrão", "gateway"], "oque": "O roteador para onde vai o que é de fora da rede.", "serve": "Sair da rede local."},
    {"id": "t58", "nomes": ["TTL"], "oque": "Contador que cai a cada roteador. Em zero, o pacote é descartado.", "serve": "Impedir que um pacote perdido circule para sempre."},
    {"id": "t59", "nomes": ["fragmentação"], "oque": "Cortar um pacote maior que o MTU do enlace.", "serve": "Atravessar enlaces com limite menor."},
    {"id": "t60", "nomes": ["DHCP"], "oque": "Protocolo que entrega endereço, máscara, gateway e DNS.", "serve": "Conectar sem configurar à mão."},
    {"id": "t61", "nomes": ["NAT"], "oque": "Troca do endereço privado pelo público na saída da rede.", "serve": "Muitos aparelhos usarem um IP público."},
    {"id": "t62", "nomes": ["CGNAT"], "oque": "NAT feito pelo provedor, com muitas casas no mesmo IP público.", "serve": "Economizar endereços IPv4."},
    {"id": "t63", "nomes": ["PPPoE"], "oque": "Conexão com usuário e senha entre a casa e o provedor, sobre Ethernet.", "serve": "O provedor autenticar o cliente."},
    {"id": "t64", "nomes": ["firewall"], "oque": "Equipamento ou programa que deixa passar ou barra o tráfego conforme regras.", "serve": "Aplicar a política de segurança."},
    {"id": "t65", "nomes": ["IPv6"], "oque": "Versão do IP com endereços de 128 bits.", "serve": "Haver endereços para todos os aparelhos."},
    {"id": "t66", "nomes": ["SLAAC"], "oque": "O aparelho monta o próprio IPv6 com o prefixo anunciado pelo roteador.", "serve": "Configurar sem servidor."},
    {"id": "t67", "nomes": ["NDP"], "oque": "Mensagens ICMPv6 para achar vizinhos e roteadores.", "serve": "Fazer no IPv6 o papel do ARP."},
    {"id": "t68", "nomes": ["pilha dupla"], "oque": "Usar IPv4 e IPv6 ao mesmo tempo.", "serve": "Migrar sem perder acesso a ninguém."},
    {"id": "t69", "nomes": ["ICMP"], "oque": "Mensagens de aviso e teste que viajam no IP.", "serve": "Informar erros e fazer ping."},
    {"id": "t70", "nomes": ["traceroute"], "oque": "Programa que mostra os roteadores do caminho.", "serve": "Achar onde o caminho quebra ou demora."},
    {"id": "t71", "nomes": ["plano de dados"], "oque": "A parte que encaminha cada pacote, em nanossegundos.", "serve": "Mover o tráfego."},
    {"id": "t72", "nomes": ["plano de controle"], "oque": "A parte que decide os caminhos e preenche as tabelas.", "serve": "Reagir a falhas e aplicar políticas."},
    {"id": "t73", "nomes": ["tabela de encaminhamento"], "oque": "Lista de prefixos e portas de saída do roteador.", "serve": "Decidir a saída de cada pacote."},
    {"id": "t74", "nomes": ["rota estática", "rotas estáticas"], "oque": "Rota escrita à mão.", "serve": "Redes pequenas e rota de reserva."},
    {"id": "t75", "nomes": ["rota padrão"], "oque": "A rota 0.0.0.0/0, usada quando nenhuma outra serve.", "serve": "Mandar para fora o que é desconhecido."},
    {"id": "t76", "nomes": ["Dijkstra"], "oque": "Algoritmo que acha os menores caminhos a partir de um nó, com o mapa inteiro.", "serve": "Calcular rotas no OSPF."},
    {"id": "t77", "nomes": ["Bellman-Ford"], "oque": "Equação do menor caminho a partir do que os vizinhos contam.", "serve": "Calcular rotas sem ver o mapa."},
    {"id": "t78", "nomes": ["OSPF"], "oque": "Protocolo de roteamento interno que usa mapa completo e Dijkstra.", "serve": "Achar caminhos dentro de uma organização."},
    {"id": "t79", "nomes": ["RIP"], "oque": "Protocolo antigo que conta saltos, até 15.", "serve": "Estudar o vetor de distância."},
    {"id": "t80", "nomes": ["LSA"], "oque": "Aviso do OSPF com os enlaces de um roteador.", "serve": "Todos montarem o mesmo mapa."},
    {"id": "t81", "nomes": ["ABR"], "oque": "Roteador na fronteira entre a área 0 e outra área do OSPF.", "serve": "Resumir as rotas de uma área."},
    {"id": "t82", "nomes": ["ECMP"], "oque": "Dividir o tráfego entre caminhos de mesmo custo.", "serve": "Usar todos os enlaces disponíveis."},
    {"id": "t83", "nomes": ["MPLS"], "oque": "Encaminhar por rótulos curtos, em caminhos combinados antes.", "serve": "O provedor separar clientes e controlar caminhos."},
    {"id": "t84", "nomes": ["VPN", "VPNs"], "oque": "Túnel protegido por cima de uma rede de terceiros.", "serve": "Ligar filiais ou pessoas como se estivessem na mesma rede."},
    {"id": "t85", "nomes": ["IPsec"], "oque": "Conjunto de protocolos que cifra e autentica pacotes IP.", "serve": "Proteger uma VPN."},
    {"id": "t86", "nomes": ["SD-WAN"], "oque": "Rede entre filiais que usa vários acessos e um controlador para escolher o melhor.", "serve": "Trocar links caros por acessos comuns bem administrados."},
    {"id": "t87", "nomes": ["sistema autônomo", "sistemas autônomos"], "oque": "Conjunto de redes de uma mesma organização, com um número próprio na Internet.", "serve": "Dizer quem responde por cada bloco de endereços."},
    {"id": "t88", "nomes": ["BGP"], "oque": "Protocolo que os sistemas autônomos usam para anunciar endereços uns aos outros.", "serve": "Manter a Internet unida."},
    {"id": "t89", "nomes": ["AS-PATH"], "oque": "Lista de sistemas autônomos por onde o anúncio passou.", "serve": "Evitar laços e comparar caminhos."},
    {"id": "t90", "nomes": ["preferência local"], "oque": "Nota que o próprio sistema autônomo dá a uma rota. A maior ganha.", "serve": "Aplicar a política de saída."},
    {"id": "t91", "nomes": ["prepend"], "oque": "Repetir o próprio número no caminho para parecer mais longe.", "serve": "Pedir que o tráfego entre por outro lugar."},
    {"id": "t92", "nomes": ["MED"], "oque": "Valor que sugere ao vizinho por qual porta entrar.", "serve": "Escolher entre duas ligações com o mesmo vizinho."},
    {"id": "t93", "nomes": ["peering"], "oque": "Troca direta de tráfego entre duas redes, em geral sem pagamento.", "serve": "Encurtar caminhos e reduzir custos."},
    {"id": "t94", "nomes": ["IX.br"], "oque": "Pontos de troca de tráfego do Brasil, mantidos pelo NIC.br.", "serve": "Redes vizinhas trocarem tráfego sem ir longe."},
    {"id": "t95", "nomes": ["RPKI"], "oque": "Sistema de documentos assinados que dizem quem pode anunciar cada bloco.", "serve": "Descartar anúncios falsos."},
    {"id": "t96", "nomes": ["SDN"], "oque": "Rede em que um programa central decide e os equipamentos obedecem a tabelas.", "serve": "Mudar a política em um lugar só."},
    {"id": "t97", "nomes": ["OpenFlow"], "oque": "Padrão para um controlador instalar regras em switches.", "serve": "Programar equipamentos de marcas diferentes."},
    {"id": "t98", "nomes": ["packet-in"], "oque": "Pergunta do switch ao controlador sobre um pacote sem regra.", "serve": "Pedir uma decisão."},
    {"id": "t99", "nomes": ["flow-mod"], "oque": "Ordem do controlador para criar ou mudar uma regra no switch.", "serve": "Instalar a decisão tomada."}
  ];
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&'); }
  var mapa = {}, todos = [];
  TERMOS.forEach(function (t) {
    t.nomes.forEach(function (n) { mapa[n.toLowerCase()] = t; todos.push(n); });
  });
  todos.sort(function (a, b) { return b.length - a.length; });
  var re;
  try {
    re = new RegExp('(?<![\\p{L}\\p{N}_.-])(' + todos.map(esc).join('|') + ')(?![\\p{L}\\p{N}_-])', 'giu');
  } catch (e) { return; } // navegador antigo: o site segue funcionando sem balões
  var IGNORAR = 'CODE,PRE,BUTTON,SUMMARY,A,H1,H2,H3,H4,SELECT,OPTION,TEXTAREA,INPUT,SCRIPT,STYLE,LABEL,ABBR,.faixa,.term,.codigo,.tab th';
  var contagem = {};
  function ignorado(no) {
    for (var el = no.parentElement; el; el = el.parentElement) {
      if (el.classList && (el.classList.contains('faixa') || el.classList.contains('codigo'))) return true;
      if (IGNORAR.indexOf(el.tagName) > -1 && el.tagName.length > 0 && /^[A-Z0-9]+$/.test(el.tagName) && ('CODE,PRE,BUTTON,SUMMARY,A,H1,H2,H3,H4,SELECT,OPTION,TEXTAREA,INPUT,SCRIPT,STYLE,LABEL,ABBR').split(',').indexOf(el.tagName) > -1) return true;
    }
    return false;
  }
  function marcar(raiz) {
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, null), nos = [], n;
    while ((n = w.nextNode())) { if (n.nodeValue.trim() && !ignorado(n)) nos.push(n); }
    nos.forEach(function (no) {
      var txt = no.nodeValue, ult = 0, frag = document.createDocumentFragment(), achou = false, m;
      re.lastIndex = 0;
      while ((m = re.exec(txt))) {
        var t = mapa[m[1].toLowerCase()]; if (!t) continue;
        contagem[t.id] = (contagem[t.id] || 0);
        if (contagem[t.id] >= MAX) continue;
        contagem[t.id]++; achou = true;
        frag.appendChild(document.createTextNode(txt.slice(ult, m.index)));
        var s = document.createElement('span');
        s.className = 'termo'; s.tabIndex = 0; s.setAttribute('role', 'button');
        s.setAttribute('data-termo', t.id); s.textContent = m[1];
        frag.appendChild(s); ult = m.index + m[1].length;
      }
      if (achou) { frag.appendChild(document.createTextNode(txt.slice(ult))); no.parentNode.replaceChild(frag, no); }
    });
  }
  var porId = {}; TERMOS.forEach(function (t) { porId[t.id] = t; });
  var tip, atual = null;
  function criarTip() {
    tip = document.createElement('div'); tip.id = 'balao-termo'; tip.setAttribute('role', 'tooltip'); tip.hidden = true;
    document.body.appendChild(tip);
  }
  function mostrar(el) {
    var t = porId[el.getAttribute('data-termo')]; if (!t) return;
    atual = el;
    tip.innerHTML = '<strong></strong><p><b>O que é:</b> <span class="a"></span></p><p><b>Para que serve:</b> <span class="b"></span></p>';
    tip.querySelector('strong').textContent = t.nomes[0].charAt(0).toUpperCase() + t.nomes[0].slice(1);
    tip.querySelector('.a').textContent = t.oque; tip.querySelector('.b').textContent = t.serve;
    tip.hidden = false; el.setAttribute('aria-describedby', 'balao-termo');
    var r = el.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
    var x = Math.max(8, Math.min(window.innerWidth - tw - 8, r.left + r.width / 2 - tw / 2));
    var y = r.top - th - 10; if (y < 8) y = r.bottom + 10;
    tip.style.left = (x + window.scrollX) + 'px'; tip.style.top = (y + window.scrollY) + 'px';
  }
  function esconder() { if (tip) tip.hidden = true; if (atual) { atual.removeAttribute('aria-describedby'); atual = null; } }
  function iniciar() {
    var raiz = document.querySelector('.aula-corpo'); if (!raiz) return;
    marcar(raiz); criarTip();
    raiz.addEventListener('mouseover', function (e) { var el = e.target.closest && e.target.closest('.termo'); if (el) mostrar(el); });
    raiz.addEventListener('mouseout', function (e) { if (e.target.closest && e.target.closest('.termo')) esconder(); });
    raiz.addEventListener('focusin', function (e) { var el = e.target.closest && e.target.closest('.termo'); if (el) mostrar(el); });
    raiz.addEventListener('focusout', function (e) { if (e.target.closest && e.target.closest('.termo')) esconder(); });
    raiz.addEventListener('click', function (e) { var el = e.target.closest && e.target.closest('.termo'); if (el) { if (atual === el && !tip.hidden) esconder(); else mostrar(el); } });
    raiz.addEventListener('keydown', function (e) { var el = e.target.closest && e.target.closest('.termo'); if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); mostrar(el); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') esconder(); });
    document.addEventListener('click', function (e) { if (!(e.target.closest && e.target.closest('.termo'))) esconder(); });
    window.addEventListener('scroll', esconder, { passive: true });
  }
  window.GLOSSARIO_TERMOS = TERMOS;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
