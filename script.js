function getTenantId() {
  const params = new URLSearchParams(window.location.search);
  return params.get("tenant");
}

async function carregarEmpresa() {
  const tenantId = getTenantId();
  if (!tenantId) {
    alert("Nenhuma empresa selecionada!");
    return;
  }

  try {
    const resposta = await fetch(`${tenantId}/empresa.json`);
    if (!resposta.ok) throw new Error("Erro ao carregar JSON");
    const empresa = await resposta.json();

    document.getElementById("codigo").value = tenantId;
    document.getElementById("nome").value = empresa.nome;
    document.getElementById("atuacao").value = empresa.atuacao;
    document.getElementById("cnpj").value = empresa.cnpj;
    document.getElementById("cep").value = empresa.cep;
    document.getElementById(
      "endereco"
    ).value = `${empresa.logradouro} - ${empresa.bairro}`;
    // document.getElementById("bairro").value = empresa.bairro;
    document.getElementById("cidade").value = empresa.cidade;
    document.getElementById("uf").value = empresa.estado;
  } catch (e) {
    alert("Erro ao carregar dados da empresa.");
    console.error(e);
  }
}

carregarEmpresa();
