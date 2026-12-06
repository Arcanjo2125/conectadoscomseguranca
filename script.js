// Conectados com Segurança - script do site educativo
// Nenhum dado é armazenado ou enviado (LGPD): tudo roda apenas no navegador.
(function(){
'use strict';
const $=s=>document.querySelector(s);
const alerts=[["!","Urgência artificial","“Sua conta será bloqueada em 10 minutos.” Golpistas criam prazos curtos para impedir que você pense."],["$","Promessa boa demais","Prêmios, descontos ou dinheiro inesperado podem ser iscas para obter dados ou pagamentos."],["?","Pedido de segredo","Desconfie de quem pede para não contar a ninguém ou exige uma transferência imediata."],["#","Pedido de senha ou código","Nunca compartilhe senha, token ou código de verificação recebido por SMS ou aplicativo."]];
$('#alerts').innerHTML=alerts.map(a=>`<div class="card"><div class="ico">${a[0]}</div><h3>${a[1]}</h3><p>${a[2]}</p></div>`).join('');
const steps=[["Interrompa o contato","Não envie mais dinheiro, códigos, documentos ou informações."],["Proteja suas contas","Em um dispositivo confiável, altere senhas expostas, começando pelo e-mail. Encerre sessões desconhecidas."],["Avise o banco ou serviço","Use somente canais oficiais. Se houve transferência ou compra, comunique a instituição imediatamente."],["Guarde as evidências","Salve mensagens, comprovantes, datas, horários, números e endereços utilizados."],["Busque orientação oficial","Procure os canais de atendimento e as autoridades competentes da sua região."]];
$('#steps').innerHTML=steps.map((s,i)=>`<li><span class="n">0${i+1}</span><div><h3>${s[0]}</h3><p>${s[1]}</p></div></li>`).join('');
const princ=[["Finalidade","Usar dados só para um objetivo legítimo e informado."],["Adequação","O uso deve combinar com o que foi informado."],["Necessidade","Coletar apenas o mínimo necessário."],["Livre acesso","Você pode consultar seus dados com facilidade."],["Qualidade dos dados","Dados corretos, claros e atualizados."],["Transparência","Informações claras sobre quem usa e como."],["Segurança","Proteção contra acessos indevidos e vazamentos."],["Prevenção","Medidas para evitar danos antes que aconteçam."],["Não discriminação","Proibido usar dados para discriminar de forma ilícita ou abusiva."],["Responsabilização","Quem trata os dados precisa provar que cumpre a lei."]];
$('#princ').innerHTML=princ.map(p=>`<div><b>${p[0]}</b><span>${p[1]}</span></div>`).join('');
const dir=["Confirmar se a empresa trata seus dados e acessá-los.","Corrigir dados incompletos, inexatos ou desatualizados.","Pedir anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos.","Pedir a portabilidade dos dados a outro fornecedor.","Pedir a eliminação de dados tratados com seu consentimento.","Saber com quem seus dados foram compartilhados.","Ser informado sobre a possibilidade de não consentir e suas consequências.","Revogar o consentimento a qualquer momento."];
$('#dir').innerHTML=dir.map(d=>`<li>${d}</li>`).join('');

const Q=[["SMS: “Seu CPF será cancelado hoje. Regularize pelo link a seguir.”",1,"Golpe. Urgência, ameaça e link na mensagem. Consulte a situação do CPF só pelo canal oficial que você já conhece."],["Você abre o aplicativo do seu banco, que já estava instalado, e confere o extrato.",0,"Seguro. Entrar pelo aplicativo oficial é exatamente a “regra de ouro”."],["Mensagem de um número novo: “Oi, sou eu, troquei de celular. Me faz um Pix urgente?”",1,"Golpe do falso conhecido. Ligue para o número que você já tinha salvo antes de qualquer transferência."],["Alguém diz ser do suporte e pede o código de 6 dígitos que chegou por SMS.",1,"Golpe. Nenhuma empresa séria pede o código de verificação. Ele é a chave da sua conta."],["Você ativa a confirmação em duas etapas no seu aplicativo de mensagens.",0,"Seguro. A 2FA cria uma barreira extra mesmo que alguém descubra sua senha."],["E-mail: “Você ganhou um prêmio! Pague só a taxa de entrega para receber.”",1,"Golpe. Promessa boa demais com pedido de pagamento é uma isca clássica."],["Um site tem cadeado (HTTPS), mas o endereço é “banco-seguro-atualizacao.com”.",1,"Golpe provável. O cadeado não garante que o site é legítimo; o endereço não é o oficial."]];
let qi=0,ok=0,answered=false;
const show=()=>{if(qi>=Q.length){$('#qnum').textContent='Fim do teste';$('#qtext').textContent=`Você acertou ${ok} de ${Q.length}. ${ok===Q.length?'Excelente: você reconhece bem os sinais de alerta.':'Revise as seções do guia e tente de novo.'}`;$('#qbtns').hidden=true;$('#fb').textContent='';$('#next').hidden=false;$('#next').textContent='Recomeçar';$('#qbar').style.width='100%';return}
$('#qbtns').hidden=false;$('#qnum').textContent=`Situação ${qi+1} de ${Q.length} • acertos: ${ok}`;$('#qbar').style.width=(qi/Q.length*100)+'%';$('#qtext').textContent=Q[qi][0];$('#fb').textContent='';$('#next').hidden=true;answered=false};
$('#qbtns').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||answered)return;answered=true;const right=+b.dataset.a===Q[qi][1];if(right)ok++;$('#fb').textContent=(right?'Correto! ':'Atenção: ')+Q[qi][2];$('#next').hidden=false;$('#next').textContent=qi<Q.length-1?'Próxima situação':'Ver resultado';$('#next').focus()});
$('#next').addEventListener('click',()=>{if(qi>=Q.length){qi=0;ok=0}else qi++;show()});
show();

const C=["Uso senhas diferentes nas minhas contas importantes.","Ativei a autenticação em duas etapas quando disponível.","Não compartilho senhas nem códigos de verificação.","Confiro o endereço dos sites antes de informar dados.","Acesso serviços pelo aplicativo ou site oficial.","Mantenho dispositivos e aplicativos atualizados.","Reviso as configurações de privacidade das redes sociais.","Confirmo pedidos urgentes de dinheiro por outro canal.","Peço ajuda quando uma mensagem parece suspeita."];
$('#check').innerHTML=C.map((c,i)=>`<li><label><input type="checkbox" id="c${i}"> <span>${c}</span></label></li>`).join('');
const upd=()=>{const n=document.querySelectorAll('#check input:checked').length;$('#score').textContent=`${n} de ${C.length} hábitos em prática`;$('#cbar').style.width=(n/C.length*100)+'%'};
$('#check').addEventListener('change',upd);upd();

// Tabelas responsivas: em telas pequenas, cada célula mostra o nome da coluna
document.querySelectorAll('.stack td').forEach(c=>{
  let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;
  const th=c.closest('table').rows[0].cells[i];c.dataset.l=th?th.textContent:'';
});
})();
