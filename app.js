   let itensNoCarrinho = 0;

        // Função chamada pelo clique no botão "Adicionar"
        function adicionarAoCarrinho(nomeDoProduto) {
            // Incrementa o contador
            itensNoCarrinho++;
            
            // Atualiza o número no HTML (no badge do menu superior)
            document.getElementById('contador-carrinho').innerText = itensNoCarrinho;
            
            // Exibe um alerta amigável na tela confirmando a ação
            alert('Sucesso! O lanche "' + nomeDoProduto + '" foi adicionado ao seu pedido.');
        }