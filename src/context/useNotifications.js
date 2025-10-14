// useNotifications.js
import { useEffect, useRef } from 'react';

export function useNotifications(wsUrl) {
  const sockRef = useRef(null);

  useEffect(() => {
    // 1) pedir permissão (ideal: acione por clique do usuário)
    if (Notification && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    // 2) abrir WebSocket nativo (ou troque por socket.io-client se preferir)
    const sock = new WebSocket(wsUrl);
    sockRef.current = sock;

    sock.onopen = () => console.log('WS conectado');
    sock.onclose = () => console.log('WS fechado');
    sock.onerror = (e) => console.error('WS erro', e);

    sock.onmessage = (evt) => {
      try {
        console.log("recebeu algo");
        const msg = JSON.parse(evt.data);
        showNotification(msg);
      } catch (e) {
        console.error('JSON inválido', e, evt.data);
      }
    };

    return () => sock.close();
  }, [wsUrl]);

  const showNotification = (msg) => {
    if (!('Notification' in window)) return;

    const { title, body, url, icon, tag, silent, requireInteraction } = msg;
    if (Notification.permission !== 'granted') {
      // fallback: pode acionar um toast no app
      console.log('Permissão não concedida; mostrando toast.');
      return;
    }

    const n = new Notification(title || 'Notificação', {
      body: body || '',
      icon: icon,
      tag: tag,                         // evita duplicar
      requireInteraction: !!requireInteraction,
      silent: !!silent
    });

    n.onclick = () => {
      // foca/abre a aba alvo
      if (url) {
        // abre nova guia
        window.open(url, '_blank');
      } else {
        window.focus();
      }
      n.close();
    };
  };

  return null;
}
