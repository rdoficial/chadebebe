// Importando o Firebase via CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, runTransaction, onValue } 
    from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// COLE AQUI AS SUAS CONFIGURAÇÕES QUE VOCÊ COPIOU DO CONSOLE
const firebaseConfig = {
    apiKey: "AIzaSyDYokR4FMROlfLjZzVSZbDysUpEwGfMSB0",
    authDomain: "chadefraldas-b2905.firebaseapp.com",
    databaseURL: "https://chadefraldas-b2905-default-rtdb.firebaseio.com",
    projectId: "chadefraldas-b2905",
    storageBucket: "chadefraldas-b2905.firebasestorage.app",
    messagingSenderId: "111096311190",
    appId: "1:111096311190:web:21d47da8633fb5a6e601b7"
};

// Inicializando o Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const fraldasRef = ref(db, 'estoque');

// Função para atualizar a tela
function updateUI(counts) {
    const tamanhos = ['p', 'm', 'g'];
    tamanhos.forEach(size => {
        const span = document.getElementById(`count-${size}`);
        const card = document.getElementById(`card-${size}`);
        const btn = card.querySelector('button');
        
        span.innerText = counts[size];

        if (counts[size] <= 0) {
            card.classList.add('disabled');
            span.innerText = "Esgotado!";
            btn.disabled = true;
            btn.innerText = "Indisponível";
        }
    });
}

// Sincronização em Tempo Real: Sempre que alguém doar, a tela de todos muda na hora
onValue(fraldasRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
        updateUI(data);
    } else {
        // Inicializa o banco se estiver vazio
        updateUI({ p: 5, m: 10, g: 10 });
    }
});

// Função de Doação com Transação (Evita que duas pessoas peguem a última fralda ao mesmo tempo)
window.donate = function(size) {
    const itemRef = ref(db, `estoque/${size}`);
    
    runTransaction(itemRef, (currentCount) => {
        if (currentCount === null) return 5; // Valor padrão inicial caso não exista no banco
        if (currentCount <= 0) return; // Se já acabou, não faz nada
        return currentCount - 1;
    }).then(() => {
        alert(`Obrigado! Sua doação de tamanho ${size.toUpperCase()} foi registrada.`);
    }).catch((error) => {
        console.error("Erro ao processar doação:", error);
    });
};



/*
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDYokR4FMROlfLjZzVSZbDysUpEwGfMSB0",
  authDomain: "chadefraldas-b2905.firebaseapp.com",
  databaseURL: "https://chadefraldas-b2905-default-rtdb.firebaseio.com",
  projectId: "chadefraldas-b2905",
  storageBucket: "chadefraldas-b2905.firebasestorage.app",
  messagingSenderId: "111096311190",
  appId: "1:111096311190:web:21d47da8633fb5a6e601b7",
  measurementId: "G-15Y6BZWVKG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);