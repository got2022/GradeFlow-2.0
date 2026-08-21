const GEMINI_API_KEY = "SUA_CHAVE_AQUI"; 

function fazerLogin() {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('main-screen').style.display = 'block';
    iniciarCamera();
}

async function iniciarCamera() {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
    document.getElementById('video').srcObject = stream;
}

async function capturarFoto() {
    // Captura imagem em base64 (lógica simplificada para protótipo)
    const video = document.getElementById('video');
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    const imagemBase64 = canvas.toDataURL('image/jpeg');

    // Chamada IA
    const resposta = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{ parts: [{ text: "Analise esta prova e retorne APENAS um JSON: { 'nome': '', 'turma': '', 'nota': '' }" }, { inline_data: { mime_type: "image/jpeg", data: imagemBase64.split(',')[1] } }] }]
        })
    });
    
    const data = await resposta.json();
    console.log("Resultado da IA:", data);
    alert("Procura realizada! (Verifique o console para ver o JSON)");
}

function abrirModal(id) { document.getElementById(id).style.display = 'block'; }
function fecharModal(id) { document.getElementById(id).style.display = 'none'; }