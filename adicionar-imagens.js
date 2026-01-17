#!/usr/bin/env node

/**
 * Script para adicionar URLs de imagens ao data.json a partir do Unsplash
 * 
 * Uso:
 * node adicionar-imagens.js
 * 
 * Este script lê o data.json, e para cada carro que não tem campo "imagem",
 * busca uma imagem no Unsplash e adiciona ao arquivo.
 */

import * as fs from "fs/promises";

const DATA_FILE = "./public/data.json";

// URL base da API Unsplash (funciona sem autenticação para buscas básicas)
async function buscarImagemUnsplash(carroNome) {
    try {
        // Usar source.unsplash.com que redireciona para uma imagem aleatória
        // Mas como queremos a URL real, usamos a API JSON
        const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(carroNome + ' car')}&client_id=j2OZ-7M14oELJ5DvQmUt2B8hqH6bLMHYJMbJbmQ0hq4&per_page=1`;
        
        const response = await fetch(url);
        if (!response.ok) {
            console.error(`Erro ao buscar imagem para "${carroNome}": ${response.status}`);
            return null;
        }

        const data = await response.json();
        if (data.results && data.results.length > 0) {
            // Retornar URL otimizada para 1200x600
            return `${data.results[0].urls.raw}?w=1200&h=600&fit=crop`;
        }
    } catch (error) {
        console.error(`Erro ao buscar imagem: ${error.message}`);
    }

    return null;
}

async function adicionarImagens() {
    try {
        // Ler data.json
        const conteudo = await fs.readFile(DATA_FILE, "utf-8");
        const dados = JSON.parse(conteudo);

        console.log(`📚 Lido ${dados.length} carros do data.json`);
        console.log("🔍 Buscando imagens...\n");

        let adicionadas = 0;

        // Para cada carro sem imagem, buscar uma
        for (let i = 0; i < dados.length; i++) {
            const carro = dados[i];

            if (!carro.imagem) {
                console.log(`[${i + 1}/${dados.length}] Buscando imagem para "${carro.carro}"...`);
                const imagemUrl = await buscarImagemUnsplash(carro.carro);

                if (imagemUrl) {
                    carro.imagem = imagemUrl;
                    adicionadas++;
                    console.log(`✅ Imagem adicionada: ${imagemUrl}\n`);
                } else {
                    console.log(`⚠️ Não foi possível encontrar imagem\n`);
                }

                // Adicionar pequeno delay para não sobrecarregar a API
                await new Promise(resolve => setTimeout(resolve, 500));
            } else {
                console.log(`[${i + 1}/${dados.length}] ✓ "${carro.carro}" já tem imagem\n`);
            }
        }

        // Salvar data.json atualizado
        await fs.writeFile(DATA_FILE, JSON.stringify(dados, null, 2), "utf-8");

        console.log(`\n🎉 Pronto!`);
        console.log(`✅ ${adicionadas} imagens adicionadas`);
        console.log(`📄 Arquivo ${DATA_FILE} atualizado`);

    } catch (error) {
        console.error("❌ Erro:", error.message);
    }
}

// Executar
adicionarImagens();
