/* ================================================================
   AI ASSISTANT WIDGET — Adrian Darion Portfolio
   ================================================================
   Widget ini mengirim pesan ke sebuah Cloudflare Worker (proxy aman)
   yang kemudian meneruskannya ke Google Gemini API.
   API key TIDAK pernah ditaruh di file ini — ia disimpan sebagai
   secret di dashboard Cloudflare Worker.

   GANTI URL DI BAWAH INI dengan URL Worker Anda sendiri, contoh:
   const WORKER_URL = 'https://adrian-ai-chat.namaanda.workers.dev';
================================================================ */

const WORKER_URL = 'https://adrian-ai-chat.adriandarion22.workers.dev';

(function initAiChat(){
  const fab = document.getElementById('aiFab');
  const panel = document.getElementById('aiPanel');
  const closeBtn = document.getElementById('aiCloseBtn');
  const clearBtn = document.getElementById('aiClearBtn');
  const form = document.getElementById('aiForm');
  const input = document.getElementById('aiInput');
  const sendBtn = document.getElementById('aiSendBtn');
  const messagesEl = document.getElementById('aiMessages');
  const emptyState = document.getElementById('aiEmptyState');

  if(!fab || !panel || !form) return;

  const STORAGE_KEY = 'adrian_ai_chat_history';
  let history = [];

  try{
    const saved = localStorage.getItem(STORAGE_KEY);
    if(saved) history = JSON.parse(saved);
  }catch(e){ history = []; }

  function saveHistory(){
    try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(-20))); }catch(e){}
  }

  function scrollToBottom(){
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function renderMessage(role, text, isError){
    if(emptyState) emptyState.style.display = 'none';
    const div = document.createElement('div');
    div.className = 'ai-msg ' + (role === 'user' ? 'user' : 'bot') + (isError ? ' error' : '');
    div.textContent = text;
    messagesEl.appendChild(div);
    scrollToBottom();
    return div;
  }

  function renderHistory(){
    messagesEl.querySelectorAll('.ai-msg').forEach(el => el.remove());
    if(history.length === 0){
      if(emptyState) emptyState.style.display = 'flex';
      return;
    }
    history.forEach(m => renderMessage(m.role, m.text, false));
  }

  function showTyping(){
    const div = document.createElement('div');
    div.className = 'ai-typing';
    div.id = 'aiTypingIndicator';
    div.innerHTML = '<span></span><span></span><span></span>';
    messagesEl.appendChild(div);
    scrollToBottom();
  }

  function hideTyping(){
    const el = document.getElementById('aiTypingIndicator');
    if(el) el.remove();
  }

  function openPanel(){
    panel.classList.add('open');
    fab.classList.add('hidden');
    renderHistory();
    setTimeout(() => input.focus(), 150);
  }

  function closePanel(){
    panel.classList.remove('open');
    fab.classList.remove('hidden');
  }

  fab.addEventListener('click', openPanel);
  closeBtn.addEventListener('click', closePanel);

  clearBtn.addEventListener('click', () => {
    history = [];
    saveHistory();
    renderHistory();
  });

  async function callWorker(text, attempt){
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try{
      const res = await fetch(WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: text,
          history: history.slice(-10),
          lang: window.getCurrentLang ? window.getCurrentLang() : 'id'
        })
      });
      clearTimeout(timeoutId);

      if(!res.ok){
        // Server sempat error (misalnya baru "pemanasan") — coba ulang sekali lagi diam-diam
        if(attempt < 2){
          await new Promise(r => setTimeout(r, 1200));
          return callWorker(text, attempt + 1);
        }
        return { ok:false };
      }

      const data = await res.json();
      return { ok:true, reply: data.reply };
    }catch(err){
      clearTimeout(timeoutId);
      // Timeout atau gagal jaringan — coba ulang sekali lagi sebelum benar-benar menyerah
      if(attempt < 2){
        await new Promise(r => setTimeout(r, 1200));
        return callWorker(text, attempt + 1);
      }
      const isTimeout = err && err.name === 'AbortError';
      return { ok:false, timeout: isTimeout };
    }
  }

  async function sendMessage(text){
    renderMessage('user', text, false);
    history.push({ role:'user', text });
    saveHistory();

    input.value = '';
    input.disabled = true;
    sendBtn.disabled = true;
    showTyping();

    const L = (window.T && window.T[window.getCurrentLang()]) || {};
    const errGeneric = (L.aiChat && L.aiChat.errorGeneric) || 'Sorry, something went wrong.';
    const errNotConfigured = (L.aiChat && L.aiChat.errorNotConfigured) || 'AI is not connected yet.';

    if(!WORKER_URL || WORKER_URL.indexOf('GANTI_DENGAN') === 0){
      hideTyping();
      renderMessage('bot', errNotConfigured, true);
      input.disabled = false;
      sendBtn.disabled = false;
      return;
    }

    const result = await callWorker(text, 0);
    hideTyping();

    if(!result.ok){
      renderMessage('bot', result.timeout ? 'Waktu tunggu habis. Coba lagi ya.' : errGeneric, true);
      input.disabled = false;
      sendBtn.disabled = false;
      input.focus();
      return;
    }

    const reply = result.reply || errGeneric;
    renderMessage('bot', reply, false);
    history.push({ role:'bot', text: reply });
    saveHistory();

    input.disabled = false;
    sendBtn.disabled = false;
    input.focus();
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if(!text) return;
    sendMessage(text);
  });
})();
