/**
 * Fralo Global — Portada de Bienvenida
 * 1. Logo Sticker Coral con efecto 3D de pegado directo en la pantalla y pestaña derecha levantada.
 * 2. Animación secuencial controlada de las 9 frutas oficiales formando un bodegón ordenado sobre la piedra.
 * 3. Hojas cayendo en múltiples planos de profundidad y enfoque (Depth of Field).
 */

(() => {
  'use strict';

  // Correo destino centralizado para todos los formularios del sitio (cambiar aquí al activar Google Workspace)
  const FRALO_FORM_EMAIL = 'fraloglobal@gmail.com';

  window.fraloSendForm = async function fraloSendForm(subject, fields, replyTo) {
    const formData = new FormData();
    formData.append('_subject', subject);
    formData.append('_template', 'table');
    formData.append('_captcha', 'false');
    if (replyTo) formData.append('_replyto', replyTo);

    Object.entries(fields || {}).forEach(([key, val]) => {
      formData.append(key, val == null ? '' : String(val));
    });

    const res = await fetch(`https://formsubmit.co/ajax/${FRALO_FORM_EMAIL}`, {
      method: 'POST',
      headers: {
        Accept: 'application/json'
      },
      body: formData
    });

    let data = null;
    try {
      data = await res.json();
    } catch (_) {
      data = null;
    }

    if (!res.ok) {
      const msg = (data && data.message) || `HTTP ${res.status}`;
      console.error('[Fralo Form]', msg);
      throw new Error(msg);
    }

    if (data && (data.success === false || data.success === 'false')) {
      const msg = String(data.message || '');
      // Si FormSubmit respondió que acaba de enviar el correo de activación, no es un fallo de red
      if (/activat/i.test(msg)) {
        return { success: true, needsActivation: true, message: msg };
      }
      console.error('[Fralo Form]', msg);
      throw new Error(msg || 'Envío rechazado');
    }

    return data || { success: true };
  };

  // Las frutas de la portada organizadas de forma natural según el pedestal de 3 niveles:
  // - Escalón más bajo (base ancha inferior): Piña, Sandía, Papaya y Plátanos
  // - Escalón del medio (cilindro intermedio derecho): Melón y Mango
  // - Escalón más alto (cilindro superior izquierdo): Limón y Bananos
  const BODEGON_FRUITS = [
    // -------------------------------------------------------------------------
    // 1. ESCALÓN MÁS BAJO (Base ancha inferior)
    //    De izquierda a derecha: Limón (atrás), Piña, Papaya y Plátanos
    // -------------------------------------------------------------------------
    {
      id: 'limon',
      name: 'Limón',
      src: 'assets/images/fruits/bodegon-limon-duo.png?v=20261031_13',
      left: 41.6,      // Sobrepuesto encima de los bananos, pero detrás de la piña
      bottom: 46.5,
      width: 6.8,
      zIndex: 13,      // Encima de Bananos (11), pero detrás de la Piña (14)
      rotate: 0.0,
      startTilt: 6,
      shadowWidth: 6.4,
      shadowHeight: 1.6,
      shadowOffsetY: 0.0,
      delayAfterPrev: 390,
      duration: 1200
    },
    {
      id: 'pina',
      name: 'Piña',
      src: 'assets/images/fruits/bodegon-pina.png?v=20261031_13',
      left: 36.8,      // En la base inferior, cubriendo por delante al limón
      bottom: 21.0,
      width: 9.4,
      zIndex: 14,
      rotate: 0.0,
      startTilt: -6,
      shadowWidth: 8.8,
      shadowHeight: 2.3,
      shadowOffsetY: 0.0,
      delayAfterPrev: 240,
      duration: 1240
    },
    {
      id: 'papaya',
      name: 'Papaya',
      src: 'assets/images/fruits/bodegon-papaya.png?v=20261031_13',
      left: 44.0,      // Desplazada hacia la derecha en primer plano
      bottom: 19.8,
      width: 10.6,
      zIndex: 16,
      rotate: 1.5,
      startTilt: -8,
      shadowWidth: 9.8,
      shadowHeight: 2.2,
      shadowOffsetY: 0.0,
      delayAfterPrev: 380,
      duration: 1240
    },
    {
      id: 'platano',
      name: 'Plátano',
      src: 'assets/images/fruits/bodegon-platano.png?v=20261104_14',
      left: 51.6,      // Reducido 25% y ubicado al costado de la papaya
      bottom: 19.8,
      width: 7.2,
      zIndex: 18,
      rotate: 6.0,
      startTilt: 10,
      shadowWidth: 6.8,
      shadowHeight: 1.8,
      shadowOffsetY: 0.0,
      delayAfterPrev: 360,
      duration: 1220
    },

    // -------------------------------------------------------------------------
    // 2. ESCALÓN DEL MEDIO (Cilindro intermedio derecho): Sandía (atrás), Melón y Mango
    // -------------------------------------------------------------------------
    {
      id: 'sandia',
      name: 'Sandía',
      src: 'assets/images/fruits/bodegon-sandia.png?v=20261031_13',
      left: 60.5,      // Subida al escalón del medio, detrás de melón y mango (agrandada 10%)
      bottom: 35.8,
      width: 9.2,
      zIndex: 22,
      rotate: 0.0,
      startTilt: 6,
      shadowWidth: 8.8,
      shadowHeight: 2.1,
      shadowOffsetY: 0.0,
      delayAfterPrev: 460,
      duration: 1220
    },
    {
      id: 'melon',
      name: 'Melón',
      src: 'assets/images/fruits/bodegon-melon.png?v=20261031_13',
      left: 56.6,      // En el escalón del medio al frente de la sandía
      bottom: 34.4,
      width: 7.6,
      zIndex: 24,
      rotate: -1.0,
      startTilt: 8,
      shadowWidth: 7.4,
      shadowHeight: 2.0,
      shadowOffsetY: 0.0,
      delayAfterPrev: 480,
      duration: 1240
    },
    {
      id: 'mango',
      name: 'Mango',
      src: 'assets/images/fruits/bodegon-mango.png?v=20261031_13',
      left: 63.2,      // En el escalón del medio, movido un poco hacia atrás sobre la madera
      bottom: 34.0,
      width: 7.0,
      zIndex: 25,
      rotate: 1.5,
      startTilt: -8,
      shadowWidth: 6.8,
      shadowHeight: 1.8,
      shadowOffsetY: 0.0,
      delayAfterPrev: 380,
      duration: 1210
    },

    // -------------------------------------------------------------------------
    // 3. ESCALÓN MÁS ALTO (Cilindro superior izquierdo): Bananos
    // -------------------------------------------------------------------------
    {
      id: 'banano',
      name: 'Banano',
      src: 'assets/images/fruits/bodegon-banano.png?v=20261031_13',
      left: 48.2,      // Posicionado por detrás del limón
      bottom: 46.8,
      width: 9.8,
      zIndex: 11,      // Detrás del limón (13)
      rotate: 0.0,
      startTilt: -8,
      shadowWidth: 9.2,
      shadowHeight: 2.2,
      shadowOffsetY: 0.0,
      delayAfterPrev: 420,
      duration: 1200
    }
  ];

  // Hojas que se posan suavemente sobre los extremos de la superficie del pedestal de madera
  const RESTING_STONE_LEAVES = [
    {
      depth: 'mid',
      src: 'assets/images/fruits/hoja-1.png',
      startX: 31,
      endX: 33.2,
      startY: -12,
      endY: 77.5,
      width: 5.2,
      delay: 500,
      duration: 3800,
      swayAmp: 2.6,
      swayFreq: 1.4,
      rotStart: -38,
      rotEnd: 14,
      tiltX: 58,
      tiltY: -12,
      maxOpacity: 0.96,
      resting: true // Se posa sobre el hombro izquierdo del pedestal
    },
    {
      depth: 'mid',
      src: 'assets/images/fruits/hoja-1.png',
      startX: 68,
      endX: 74.8,
      startY: -12,
      endY: 79.4,
      width: 5.0,
      delay: 1800,
      duration: 4100,
      swayAmp: 2.6,
      swayFreq: 1.3,
      rotStart: 180,
      rotEnd: 18,
      tiltX: 56,
      tiltY: 10,
      maxOpacity: 0.96,
      resting: true // Se posa sobre la madera junto a los plátanos (según el referente)
    }
  ];

  // Precarga de imágenes para garantizar fluidez total desde el primer fotograma
  function preloadImages(urls) {
    const map = {};
    return Promise.all(
      urls.map(
        (url) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
              map[url] = img;
              resolve(img);
            };
            img.onerror = () => resolve(null);
            img.src = url;
          })
      )
    ).then(() => map);
  }

  /**
   * Renderizador 3D del Logo "Sticker Coral":
   * Simula el pegado físico del sticker de izquierda a derecha sobre el cristal de la pantalla
   * y conserva la pestaña derecha (la protuberancia del sticker) ligeramente levantada en 3D
   * con su pliegue de luz, grosor de papel adhesivo y sombra proyectada debajo.
   */
  function initStickerEffect(stickerImg) {
    const canvas = document.getElementById('stickerCanvas');
    const wrapper = document.getElementById('heroStickerWrapper');
    if (!canvas || !stickerImg) return;

    // Resolución interna Retina para máxima nitidez
    const CW = 920;
    const CH = 660;
    canvas.width = CW;
    canvas.height = CH;
    const ctx = canvas.getContext('2d');

    // Lienzos auxiliares para enmascarar iluminación especular y sombras exactamente a la silueta del sticker
    const stickerLayer = document.createElement('canvas');
    stickerLayer.width = CW;
    stickerLayer.height = CH;
    const sCtx = stickerLayer.getContext('2d');

    const shadowLayer = document.createElement('canvas');
    shadowLayer.width = CW;
    shadowLayer.height = CH;
    const shCtx = shadowLayer.getContext('2d');

    const backingLayer = document.createElement('canvas');
    backingLayer.width = CW;
    backingLayer.height = CH;
    const bCtx = backingLayer.getContext('2d');

    // Área base del sticker dentro del canvas (con margen para la sombra y la curvatura 3D)
    const padX = 76;
    const padY = 78;
    const drawW = CW - padX * 2;
    const drawH = drawW * (stickerImg.naturalHeight / stickerImg.naturalWidth);

    // Coordenada horizontal donde nace la pestaña derecha con protuberancia (u = 0.868)
    const FOLD_U = 0.868;
    const SLICES = 180;

    let hoverLiftExtra = 0;
    let targetHoverLift = 0;

    /**
     * Calcula la elevación Z (en px) de cada franja vertical u ∈ [0, 1] del sticker
     * en función del progreso de pegado (progress ∈ [0, 1]).
     */
    function computeElevationProfile(u, progress, extraTabLift) {
      // Elevación final permanente de la pestaña derecha (protuberancia levantada)
      let finalTabZ = 0;
      if (u > FOLD_U) {
        const tTab = (u - FOLD_U) / (1 - FOLD_U);
        // Curva ascendente pronunciada de la pestaña derecha despegada de la pantalla
        finalTabZ = (38 + extraTabLift) * Math.pow(tTab, 1.32);
      }

      if (progress >= 1) {
        return finalTabZ;
      }

      // Fase 1 (0.00 a 0.24): El sticker se acerca a la pantalla tocando primero con el extremo izquierdo
      if (progress < 0.24) {
        const p1 = progress / 0.24;
        const easedP1 = 1 - Math.pow(1 - p1, 2);
        const approachOffset = (1 - easedP1) * 42;
        const bowCurve = 64 * Math.pow(u, 1.12);
        return approachOffset + bowCurve;
      }

      // Fase 2 (0.24 a 0.86): Alisado y pegado progresivo de izquierda (u=0) hacia la pestaña derecha (u=FOLD_U)
      if (progress < 0.86) {
        const p2 = (progress - 0.24) / (0.86 - 0.24);
        const easedFront = 1 - Math.pow(1 - p2, 1.75);
        const frontU = easedFront * FOLD_U;

        if (u <= frontU) {
          return 0; // Ya quedó totalmente adherido al cristal de la pantalla
        }

        // Parte aún levantada a la derecha de la onda de pegado
        const distAhead = (u - frontU) / (1 - frontU + 0.001);
        const waveArch = 60 * Math.pow(distAhead, 1.15) * (1 - p2 * 0.28);
        return Math.max(finalTabZ, waveArch);
      }

      // Fase 3 (0.86 a 1.00): El cuerpo queda 100% adherido y la pestaña derecha rebota quedando levantada
      const p3 = (progress - 0.86) / (1 - 0.86);
      if (u <= FOLD_U) {
        return 0;
      }
      const springFactor = 0.68 + 0.32 * Math.sin(p3 * Math.PI * 0.85);
      return finalTabZ * (p3 >= 0.99 ? 1 : springFactor);
    }

    function renderStickerFrame(progress, extraTabLift) {
      ctx.clearRect(0, 0, CW, CH);
      sCtx.clearRect(0, 0, CW, CH);
      shCtx.clearRect(0, 0, CW, CH);
      bCtx.clearRect(0, 0, CW, CH);

      const srcW = stickerImg.naturalWidth;
      const srcH = stickerImg.naturalHeight;
      const sliceSrcW = srcW / SLICES;
      const sliceDstW = drawW / SLICES;

      const entryOpacity = Math.min(1, progress / 0.14);
      const entryScale =
        progress < 0.24 ? 1 + (1 - progress / 0.24) * 0.16 : 1.0;

      ctx.save();
      ctx.globalAlpha = entryOpacity;
      if (entryScale !== 1.0) {
        ctx.translate(CW * 0.5, CH * 0.5);
        ctx.scale(entryScale, entryScale);
        ctx.translate(-CW * 0.5, -CH * 0.5);
      }

      sCtx.globalCompositeOperation = 'source-over';
      shCtx.globalCompositeOperation = 'source-over';
      bCtx.globalCompositeOperation = 'source-over';

      let curX = padX;
      let foldScreenX = padX + FOLD_U * drawW;

      for (let i = 0; i < SLICES; i++) {
        const u0 = i / SLICES;
        const u1 = (i + 1) / SLICES;
        const z0 = computeElevationProfile(u0, progress, extraTabLift);
        const z1 = computeElevationProfile(u1, progress, extraTabLift);
        const zMid = 0.5 * (z0 + z1);

        if (i === Math.floor(FOLD_U * SLICES)) {
          foldScreenX = curX;
        }

        // Escorzo horizontal cuando la pestaña se curva hacia la cámara
        const dz = z1 - z0;
        const foreshorten = Math.max(0.66, 1 / Math.hypot(1, dz * 0.26));
        const actualSliceW = sliceDstW * foreshorten;

        // Desplazamiento hacia arriba y ligera expansión vertical por perspectiva 3D
        const liftY = -zMid * 0.68;
        const perspScaleY = 1 + zMid * 0.0032;
        const curH = drawH * perspScaleY;
        const curY = padY + (drawH - curH) * 0.5 + liftY;

        const sx = i * sliceSrcW;
        const drawWidthOverlap = actualSliceW + 0.95;

        // 1. Franja de la superficie del sticker
        sCtx.drawImage(
          stickerImg,
          sx,
          0,
          sliceSrcW,
          srcH,
          curX,
          curY,
          drawWidthOverlap,
          curH
        );

        // 2. Reverso blanco/crema visible en el canto inferior de las zonas levantadas (la pestaña derecha)
        if (zMid > 1.2) {
          const rimOffsetX = Math.min(4.2, zMid * 0.12);
          const rimOffsetY = Math.min(4.8, zMid * 0.14);
          bCtx.drawImage(
            stickerImg,
            sx,
            0,
            sliceSrcW,
            srcH,
            curX + rimOffsetX,
            curY + rimOffsetY,
            drawWidthOverlap,
            curH
          );
        }

        // 3. Sombra proyectada sobre la pantalla:
        //    - Donde zMid == 0 (cuerpo pegado), apenas 1.5px de borde de vinilo
        //    - Donde zMid > 0 (pestaña derecha levantada), la sombra cae abajo en la posición real de la pantalla creando el hueco visual
        const shadowX = padX + u0 * drawW + zMid * 0.18;
        const shadowY = padY + 1.5 + zMid * 0.58;
        shCtx.drawImage(
          stickerImg,
          sx,
          0,
          sliceSrcW,
          srcH,
          shadowX,
          shadowY,
          sliceDstW + 1.0,
          drawH
        );

        curX += actualSliceW;
      }

      // Colorear la sombra: muy sutil bajo el cuerpo adherido, profunda y marcada bajo la pestaña levantada
      shCtx.globalCompositeOperation = 'source-in';
      const shGrad = shCtx.createLinearGradient(padX, 0, padX + drawW, 0);
      shGrad.addColorStop(0.0, 'rgba(12, 18, 8, 0.22)');
      shGrad.addColorStop(FOLD_U - 0.02, 'rgba(12, 18, 8, 0.25)');
      shGrad.addColorStop(FOLD_U + 0.015, 'rgba(5, 8, 3, 0.78)');
      shGrad.addColorStop(1.0, 'rgba(5, 8, 3, 0.65)');
      shCtx.fillStyle = shGrad;
      shCtx.fillRect(0, 0, CW, CH);

      // Colorear el canto del papel adhesivo bajo la pestaña levantada
      bCtx.globalCompositeOperation = 'source-in';
      const backGrad = bCtx.createLinearGradient(
        foldScreenX,
        padY + drawH * 0.3,
        foldScreenX + (1 - FOLD_U) * drawW,
        padY + drawH * 0.7
      );
      backGrad.addColorStop(0.0, '#d8cbc3');
      backGrad.addColorStop(0.5, '#f2e8e2');
      backGrad.addColorStop(1.0, '#cbbab0');
      bCtx.fillStyle = backGrad;
      bCtx.fillRect(0, 0, CW, CH);

      // Iluminación 3D sobre la superficie del sticker (pliegue de la pestaña derecha + onda de alisado)
      sCtx.globalCompositeOperation = 'source-atop';

      // A) Pliegue 3D muy definido en la base de la pestaña derecha (foldScreenX)
      const tabEndX = curX;
      const tabGrad = sCtx.createLinearGradient(
        foldScreenX - 18,
        padY + drawH * 0.42,
        tabEndX,
        padY + drawH * 0.56
      );
      tabGrad.addColorStop(0.0, 'rgba(0, 0, 0, 0)');
      // Surco de sombra justo donde el sticker deja de tocar el cristal y se dobla hacia arriba
      tabGrad.addColorStop(0.16, 'rgba(50, 10, 3, 0.26)');
      // Brillo especular sobre el lomo curvado de la pestaña levantada
      tabGrad.addColorStop(0.36, 'rgba(255, 252, 245, 0.46)');
      tabGrad.addColorStop(0.55, 'rgba(255, 248, 240, 0.20)');
      // Sombreado hacia el borde exterior de la pestaña
      tabGrad.addColorStop(0.84, 'rgba(48, 10, 4, 0.18)');
      tabGrad.addColorStop(1.0, 'rgba(32, 6, 2, 0.32)');
      sCtx.fillStyle = tabGrad;
      sCtx.fillRect(foldScreenX - 20, 0, CW - (foldScreenX - 20), CH);

      // Línea brillante de tensión en el pliegue de la pestaña
      const creaseGrad = sCtx.createLinearGradient(
        foldScreenX - 4,
        0,
        foldScreenX + 9,
        0
      );
      creaseGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0)');
      creaseGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0.36)');
      creaseGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
      sCtx.fillStyle = creaseGrad;
      sCtx.fillRect(foldScreenX - 4, 0, 14, CH);

      // B) Barrido de reflejo brillante mientras se pega el sticker de izquierda a derecha
      if (progress >= 0.20 && progress <= 0.90) {
        const sweepP = (progress - 0.20) / (0.90 - 0.20);
        const sweepCenterX = padX + sweepP * (drawW * 0.94);
        const sweepWidth = 110;
        const sheenGrad = sCtx.createLinearGradient(
          sweepCenterX - sweepWidth,
          padY,
          sweepCenterX + sweepWidth,
          padY + drawH * 0.32
        );
        sheenGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0)');
        sheenGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0.48)');
        sheenGrad.addColorStop(0.55, 'rgba(255, 252, 235, 0.52)');
        sheenGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
        sCtx.fillStyle = sheenGrad;
        sCtx.fillRect(0, 0, CW, CH);
      }

      // Composición final en el canvas principal:
      // 1. Sombra difusa bajo la pestaña levantada (o durante el pegado inicial)
      ctx.save();
      ctx.filter = 'blur(7px)';
      ctx.drawImage(shadowLayer, 0, 0);
      ctx.restore();

      // 2. Sombra de contacto nítida para el borde del vinilo adherido
      ctx.save();
      ctx.filter = 'blur(1px)';
      ctx.globalAlpha = entryOpacity * 0.48;
      ctx.drawImage(shadowLayer, 0, 0);
      ctx.restore();

      // 3. Canto de papel adhesivo bajo la pestaña levantada
      ctx.drawImage(backingLayer, 0, 0);

      // 4. Superficie 3D del sticker
      ctx.drawImage(stickerLayer, 0, 0);

      ctx.restore();
    }

    // Ejecutar la animación de pegado en pantalla
    const STICKER_DURATION_MS = 1420;
    const STICKER_DELAY_MS = 150;
    let animStart = performance.now();

    function animateSticker(now) {
      const elapsed = now - animStart - STICKER_DELAY_MS;
      const progress =
        elapsed < 0 ? 0 : Math.min(1, elapsed / STICKER_DURATION_MS);

      hoverLiftExtra += (targetHoverLift - hoverLiftExtra) * 0.14;

      if (elapsed >= 0) {
        renderStickerFrame(progress, hoverLiftExtra);
      }

      if (
        progress < 1 ||
        Math.abs(targetHoverLift - hoverLiftExtra) > 0.08
      ) {
        requestAnimationFrame(animateSticker);
      }
    }

    requestAnimationFrame(animateSticker);

    // Interacción al pasar el cursor (la pestaña levantada se arquea ligeramente más invitando a despegarla)
    if (wrapper) {
      wrapper.addEventListener('mouseenter', () => {
        targetHoverLift = 9;
        requestAnimationFrame(animateSticker);
      });
      wrapper.addEventListener('mouseleave', () => {
        targetHoverLift = 0;
        requestAnimationFrame(animateSticker);
      });
      wrapper.addEventListener('click', () => {
        animStart = performance.now() - STICKER_DELAY_MS;
        requestAnimationFrame(animateSticker);
      });
    }
  }

  // Curva física de caída y asentamiento suave sobre la piedra (sin rebotes artificiales)
  function computeFruitFallState(progress) {
    const touchPoint = 0.86;
    let yFactor = 0;
    let scaleX = 1;
    let scaleY = 1;
    let tiltFactor = 1;

    if (progress < touchPoint) {
      const t = progress / touchPoint;
      const eased = 1 - Math.pow(1 - t, 2.25);
      yFactor = 1 - eased;
      tiltFactor = 1 - eased;
    } else {
      const s = (progress - touchPoint) / (1 - touchPoint);
      const settlePulse = Math.sin(s * Math.PI) * (1 - s * 0.35);
      yFactor = 0;
      tiltFactor = 0;
      scaleX = 1 + 0.016 * settlePulse;
      scaleY = 1 - 0.018 * settlePulse;
    }

    const opacity = Math.min(1, progress / 0.16);
    const shadowProgress = Math.min(1, progress / touchPoint);

    return {
      yFactor,
      scaleX,
      scaleY,
      tiltFactor,
      opacity,
      shadowProgress
    };
  }

  function createBodegonElements(container, shadowsContainer) {
    const items = [];
    let cumulativeTime = 0;

    BODEGON_FRUITS.forEach((fruit) => {
      cumulativeTime += fruit.delayAfterPrev;

      const shadowEl = document.createElement('div');
      shadowEl.className = 'fruit-contact-shadow';
      shadowEl.style.left = `${fruit.left}%`;
      shadowEl.style.bottom = `${fruit.bottom - fruit.shadowOffsetY}%`;
      shadowEl.style.width = `${fruit.shadowWidth}%`;
      shadowEl.style.height = `${fruit.shadowHeight}%`;
      shadowsContainer.appendChild(shadowEl);

      const fruitEl = document.createElement('div');
      fruitEl.className = `bodegon-fruit fruit-${fruit.id}`;
      fruitEl.style.left = `${fruit.left}%`;
      fruitEl.style.bottom = `${fruit.bottom}%`;
      fruitEl.style.width = `${fruit.width}%`;
      fruitEl.style.zIndex = String(fruit.zIndex);

      const img = document.createElement('img');
      img.src = fruit.src;
      img.alt = fruit.name;
      img.draggable = false;
      fruitEl.appendChild(img);

      container.appendChild(fruitEl);

      items.push({
        config: fruit,
        el: fruitEl,
        shadowEl,
        startTime: cumulativeTime,
        duration: fruit.duration || 1240,
        landed: false
      });
    });

    return items;
  }

  function createRestingLeafElement(leafConfig, container) {
    const wrapper = document.createElement('div');
    wrapper.className = `falling-leaf depth-mid`;
    wrapper.style.width = `${leafConfig.width}%`;

    const img = document.createElement('img');
    img.src = leafConfig.src;
    img.alt = '';
    img.draggable = false;
    wrapper.appendChild(img);

    container.appendChild(wrapper);

    return {
      config: leafConfig,
      el: wrapper,
      finished: false
    };
  }

  /**
   * Generador continuo y orgánico de hojas cayendo sin fin
   * a través de toda la altura de la página (tanto en portada como en la sección blanca).
   */
  function startPerpetualLeaves(globalLayers) {
    const LEAF_PRESETS = [
      // Capa Lejana (fondo nítido, sin difusión, con reducción del 30% de opacidad)
      {
        depth: 'far',
        src: 'assets/images/fruits/hoja-1.png',
        widthRange: [2.6, 3.6],
        durationRange: [8500, 11500],
        swayAmp: [2.4, 3.8],
        swayFreq: 1.15,
        maxOpacity: 1.0 // La opacidad del 70% (30% de transparencia) la define .depth-far img
      },
      {
        depth: 'far',
        src: 'assets/images/fruits/hoja-2.png',
        widthRange: [2.8, 3.8],
        durationRange: [9000, 12000],
        swayAmp: [2.6, 4.0],
        swayFreq: 1.1,
        maxOpacity: 1.0
      },
      // Capa Media (nítida, cuerpo principal del follaje 100% visible)
      {
        depth: 'mid',
        src: 'assets/images/fruits/hoja-1.png',
        widthRange: [4.6, 5.8],
        durationRange: [6200, 8400],
        swayAmp: [3.4, 5.2],
        swayFreq: 1.35,
        maxOpacity: 0.96
      },
      {
        depth: 'mid',
        src: 'assets/images/fruits/hoja-2.png',
        widthRange: [5.0, 6.2],
        durationRange: [6500, 8800],
        swayAmp: [3.6, 5.5],
        swayFreq: 1.25,
        maxOpacity: 0.96
      },
      // Capa Cercana (primer plano nítido, sin difusión, con reducción del 30% de opacidad)
      {
        depth: 'near',
        src: 'assets/images/fruits/hoja-1.png',
        widthRange: [10.5, 13.8],
        durationRange: [4500, 6000],
        swayAmp: [4.8, 7.2],
        swayFreq: 0.95,
        maxOpacity: 1.0 // La opacidad del 70% (30% de transparencia) la define .depth-near img
      },
      {
        depth: 'near',
        src: 'assets/images/fruits/hoja-2.png',
        widthRange: [11.0, 14.5],
        durationRange: [4800, 6200],
        swayAmp: [5.0, 7.5],
        swayFreq: 0.90,
        maxOpacity: 1.0
      }
    ];

    function spawnGlobalLeaf(initialProgress = 0) {
      const preset =
        LEAF_PRESETS[Math.floor(Math.random() * LEAF_PRESETS.length)];
      const width =
        preset.widthRange[0] +
        Math.random() * (preset.widthRange[1] - preset.widthRange[0]);
      const duration =
        preset.durationRange[0] +
        Math.random() * (preset.durationRange[1] - preset.durationRange[0]);
      const swayAmp =
        preset.swayAmp[0] +
        Math.random() * (preset.swayAmp[1] - preset.swayAmp[0]);
      const swayFreq = preset.swayFreq * (0.85 + Math.random() * 0.3);

      // Distribución horizontal entre 4% y 94% de la pantalla
      const startX = 4 + Math.random() * 90;
      const windDrift = (Math.random() - 0.46) * 22; // suave corriente de aire
      const endX = Math.max(2, Math.min(98, startX + windDrift));

      const startY = -14;
      const endY = 114;

      const rotStart = (Math.random() - 0.5) * 80;
      const rotDelta = (Math.random() > 0.5 ? 1 : -1) * (70 + Math.random() * 140);
      const rotEnd = rotStart + rotDelta;

      const tiltX = 25 + Math.random() * 40;
      const tiltY = (Math.random() - 0.5) * 45;

      const wrapper = document.createElement('div');
      wrapper.className = `falling-leaf depth-${preset.depth}`;
      wrapper.style.width = `${width.toFixed(2)}vw`;

      const img = document.createElement('img');
      img.src = preset.src;
      img.alt = '';
      img.draggable = false;
      wrapper.appendChild(img);

      const targetLayer = globalLayers[preset.depth] || globalLayers.mid;
      targetLayer.appendChild(wrapper);

      const startTime = performance.now() - initialProgress * duration;

      function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);

        const verticalProgress = progress;
        const swayX = Math.sin(progress * Math.PI * 2 * swayFreq) * swayAmp;
        const curX = startX + (endX - startX) * verticalProgress + swayX;
        const curY = startY + (endY - startY) * verticalProgress;

        const curRotZ = rotStart + (rotEnd - rotStart) * verticalProgress;
        const flutterX =
          tiltX + Math.cos(progress * Math.PI * 2 * swayFreq) * 16;
        const flutterY =
          tiltY + Math.sin(progress * Math.PI * 2 * swayFreq) * 14;

        let opacity = preset.maxOpacity;
        if (progress < 0.1) {
          opacity = preset.maxOpacity * (progress / 0.1);
        } else if (progress > 0.88) {
          opacity = preset.maxOpacity * ((1 - progress) / 0.12);
        }

        wrapper.style.opacity = opacity.toFixed(3);
        wrapper.style.left = `${curX.toFixed(2)}%`;
        wrapper.style.top = `${curY.toFixed(2)}%`;
        wrapper.style.transform = `translate(-50%, -50%) rotateX(${flutterX.toFixed(
          1
        )}deg) rotateY(${flutterY.toFixed(1)}deg) rotateZ(${curRotZ.toFixed(
          1
        )}deg)`;

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          wrapper.remove();
        }
      }

      requestAnimationFrame(step);
    }

    // 1. Sembrar hojas inmediatamente (reducido en un 30% para una atmósfera más limpia y ligera)
    [0.30, 0.74].forEach((p) => {
      spawnGlobalLeaf(p);
    });

    // 2. Bucle continuo sin fin: intervalo extendido para reducir la cantidad de hojas en un 30%
    function scheduleNextLeaf() {
      const nextInterval = 1950 + Math.random() * 1700; // Entre 1.95s y 3.65s (promedio ~2.8s)
      setTimeout(() => {
        spawnGlobalLeaf(0);
        scheduleNextLeaf();
      }, nextInterval);
    }

    scheduleNextLeaf();
  }

  function startWelcomeAnimation(loadedImages) {
    // 1. Iniciar el efecto de pegado del Sticker Coral en la parte superior de las frutas
    const stickerUrl = 'assets/logos/Sticker Coral.png';
    if (loadedImages[stickerUrl]) {
      initStickerEffect(loadedImages[stickerUrl]);
    }

    // 2. Iniciar la caída infinita de hojas a través de toda la pantalla (hero y sección blanca)
    const globalLayers = {
      far: document.getElementById('globalLeavesFar'),
      mid: document.getElementById('globalLeavesMid'),
      near: document.getElementById('globalLeavesNear')
    };
    if (globalLayers.mid) {
      startPerpetualLeaves(globalLayers);
    }

    // 3. Iniciar la caída de frutas sobre la piedra y las 2 hojas que se posan en sus bordes
    const bodegonContainer = document.getElementById('bodegonContainer');
    const bodegonShadows = document.getElementById('bodegonShadows');
    const stoneAmbientShadow = document.getElementById('stoneAmbientShadow');
    const heroRestingContainer = document.getElementById('heroRestingLeaves');

    const fruitItems = createBodegonElements(bodegonContainer, bodegonShadows);
    const restingLeafItems = (heroRestingContainer ? RESTING_STONE_LEAVES : []).map((cfg) =>
      createRestingLeafElement(cfg, heroRestingContainer)
    );

    const animOrigin = performance.now();
    let ambientActivated = false;

    function tick(now) {
      const elapsed = now - animOrigin;

      if (!ambientActivated && elapsed > 1050) {
        ambientActivated = true;
        stoneAmbientShadow.style.opacity = '1';
        stoneAmbientShadow.style.transform = 'translateX(-50%) scale(1)';
      }

      // Animación de caída y asentamiento de cada una de las 9 frutas
      for (let i = 0; i < fruitItems.length; i++) {
        const item = fruitItems[i];
        if (item.landed) continue;

        const localTime = elapsed - item.startTime;
        if (localTime < 0) continue;

        const progress = Math.min(1, localTime / item.duration);
        const state = computeFruitFallState(progress);

        const dropDistanceVh = 92 * state.yFactor;
        const currentRotate =
          item.config.rotate + item.config.startTilt * state.tiltFactor;

        item.el.style.opacity = state.opacity.toFixed(3);
        item.el.style.transform = `translate3d(-50%, -${dropDistanceVh.toFixed(
          2
        )}vh, 0) rotate(${currentRotate.toFixed(2)}deg) scale(${state.scaleX.toFixed(
          4
        )}, ${state.scaleY.toFixed(4)})`;

        const shScale = 0.35 + 0.65 * Math.pow(state.shadowProgress, 1.4);
        const shOpacity = Math.pow(state.shadowProgress, 1.6) * 0.92;
        const shBlur = 10 - 6 * state.shadowProgress;

        item.shadowEl.style.opacity = shOpacity.toFixed(3);
        item.shadowEl.style.transform = `translate(-50%, 20%) scale(${shScale.toFixed(
          3
        )})`;
        item.shadowEl.style.filter = `blur(${shBlur.toFixed(1)}px)`;

        if (progress >= 1) {
          item.landed = true;
          item.el.style.opacity = '1';
          item.el.style.transform = `translate3d(-50%, 0, 0) rotate(${item.config.rotate}deg) scale(1, 1)`;
          item.shadowEl.style.opacity = '0.94';
          item.shadowEl.style.transform = 'translate(-50%, 20%) scale(1)';
          item.shadowEl.style.filter = 'blur(3px)';
        }
      }

      // Animación de las 2 hojas que se posan suavemente sobre la piedra
      for (let i = 0; i < restingLeafItems.length; i++) {
        const leaf = restingLeafItems[i];
        if (leaf.finished) continue;

        const cfg = leaf.config;
        const localTime = elapsed - cfg.delay;
        if (localTime < 0) continue;

        const progress = Math.min(1, localTime / cfg.duration);
        const verticalProgress = 1 - Math.pow(1 - progress, 1.85);

        const swayEnvelope = Math.pow(1 - progress, 1.5);
        const swayX =
          Math.sin(progress * Math.PI * 2 * cfg.swayFreq) *
          cfg.swayAmp *
          swayEnvelope;

        const curX = cfg.startX + (cfg.endX - cfg.startX) * verticalProgress + swayX;
        const curY = cfg.startY + (cfg.endY - cfg.startY) * verticalProgress;

        const curRotZ =
          cfg.rotStart + (cfg.rotEnd - cfg.rotStart) * verticalProgress;
        const flutterX =
          cfg.tiltX +
          Math.cos(progress * Math.PI * 2 * cfg.swayFreq) * 18 * swayEnvelope;
        const flutterY =
          cfg.tiltY +
          Math.sin(progress * Math.PI * 2 * cfg.swayFreq) * 16 * swayEnvelope;

        let opacity = cfg.maxOpacity;
        if (progress < 0.1) {
          opacity = cfg.maxOpacity * (progress / 0.1);
        }

        leaf.el.style.opacity = opacity.toFixed(3);
        leaf.el.style.left = `${curX.toFixed(2)}%`;
        leaf.el.style.top = `${curY.toFixed(2)}%`;
        leaf.el.style.transform = `translate(-50%, -50%) rotateX(${flutterX.toFixed(
          1
        )}deg) rotateY(${flutterY.toFixed(1)}deg) rotateZ(${curRotZ.toFixed(
          1
        )}deg)`;

        if (progress >= 1) {
          leaf.finished = true;
          leaf.el.style.opacity = cfg.maxOpacity.toFixed(3);
          leaf.el.style.left = `${cfg.endX}%`;
          leaf.el.style.top = `${cfg.endY}%`;
          leaf.el.style.transform = `translate(-50%, -50%) rotateX(${cfg.tiltX}deg) rotateY(${cfg.tiltY}deg) rotateZ(${cfg.rotEnd}deg)`;
        }
      }

      const anyFruitMoving = fruitItems.some((f) => !f.landed);
      const anyRestingLeafMoving = restingLeafItems.some((l) => !l.finished);

      if (anyFruitMoving || anyRestingLeafMoving) {
        requestAnimationFrame(tick);
      } else {
        window.__fruitsLanded = true;
        const scrollHint = document.getElementById('scrollHint');
        if (scrollHint && window.scrollY < 20) {
          scrollHint.style.opacity = '1';
        }
      }
    }

    requestAnimationFrame(tick);
  }

  /**
   * Animación suave y armónica de izquierda a derecha al entrar a la sección blanca
   */
  function initNosotrosScrollAnimation() {
    const contentBox = document.getElementById('nosotrosContentBox');
    const scrollHint = document.getElementById('scrollHint');
    const sectionNosotros = document.getElementById('nosotros');

    // 1. Detección de entrada a la sección blanca con IntersectionObserver
    if (contentBox && sectionNosotros) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              contentBox.classList.add('is-visible');
            }
          });
        },
        {
          root: null,
          threshold: 0.18,
          rootMargin: '0px 0px -50px 0px'
        }
      );

      observer.observe(sectionNosotros);

      // Verificación inicial única de respaldo
      if (sectionNosotros.getBoundingClientRect().top < window.innerHeight * 0.85) {
        contentBox.classList.add('is-visible');
      }
    }

    // 2. Control del indicador sutil de scroll en la portada
    if (scrollHint) {
      window.addEventListener(
        'scroll',
        () => {
          if (window.scrollY > 30) {
            scrollHint.style.opacity = '0';
            scrollHint.style.pointerEvents = 'none';
          } else if (window.__fruitsLanded) {
            scrollHint.style.opacity = '1';
            scrollHint.style.pointerEvents = 'auto';
          }
        },
        { passive: true }
      );
    }
  }

  /**
   * Animación de Cosecha Fralo:
   * Las 4 frutas (Papaya, Melón, Mango, Banano) caen secuencialmente desde las ramas del árbol
   * directamente dentro de la caja de Fralo vacía en su orden adecuado de empacado.
   */
  function initHarvestAnimation() {
    const stageEl = document.getElementById('harvestStage');
    const boxSystemEl = document.getElementById('fraloBoxSystem');
    const boxDockEl = document.getElementById('boxFruitsDock');
    const sectionNosotros = document.getElementById('nosotros');

    if (!stageEl || !boxSystemEl || !boxDockEl || !sectionNosotros) return;

    // Configuración de las 4 frutas que caen en la caja
    // Proporciones agrandadas y disposición compacta para una sensación de caja abundante y llena:
    // 1. Papaya (fondo posterior izquierdo, grande y erguida)
    // 2. Melón (fondo posterior centro-derecho, esfera cantaloupe generosa)
    // 3. Mango (primer plano izquierdo: entra bien en la caja apoyado en el piso interior)
    // 4. Banano (primer plano derecho: racimo abundante apoyado en la bahía derecha)
    const HARVEST_SEQUENCE = [
      {
        id: 'papaya',
        treeSelector: '#treeFruitPapaya',
        src: 'assets/images/fruits/bodegon-papaya.png',
        dockLeft: 18,    // Fondo posterior izquierdo
        dockTop: 16,     // Se eleva en el fondo llenando el espacio vertical
        dockWidth: 32,   // Agrandada para mayor presencia
        dockRotate: -4.0,
        dockZ: 4,
        dropDelay: 300,
        duration: 900,
        gravityPower: 2.1
      },
      {
        id: 'melon',
        treeSelector: '#treeFruitMelon',
        src: 'assets/images/fruits/bodegon-melon.png',
        dockLeft: 43,    // Fondo posterior centro-derecho
        dockTop: 17,     // Apoyado al lado de la papaya
        dockWidth: 35,   // Melón grande y voluminoso
        dockRotate: 1.0,
        dockZ: 5,
        dropDelay: 900,
        duration: 860,
        gravityPower: 2.2
      },
      {
        id: 'mango',
        treeSelector: '#treeFruitMango',
        src: 'assets/images/fruits/bodegon-mango.png',
        dockLeft: 16,    // Primer plano izquierdo: entra bien en la caja sobre el piso interior
        dockTop: 37,     // Hundido firmemente en la caja, su base queda dentro de la pared frontal
        dockWidth: 30,   // Mango carnoso y llamativo
        dockRotate: -2.0,
        dockZ: 7,
        dropDelay: 1500,
        duration: 830,
        gravityPower: 2.1
      },
      {
        id: 'banano',
        treeSelector: '#treeFruitBanano',
        src: 'assets/images/fruits/bodegon-banano.png',
        dockLeft: 45,    // Bahía derecha del interior de la caja
        dockTop: 43,     // Asentado en el piso interior de la caja, base oculta por la pared frontal
        dockWidth: 33,   // Proporción generosa y natural
        dockRotate: -2.0,
        dockZ: 8,
        dropDelay: 2050,
        duration: 810,
        gravityPower: 2.0
      }
    ];

    let isHarvesting = false;
    let hasHarvestedOnce = false;

    // Estado inicial: caja vacía esperando cosecha y frutas en el árbol
    boxDockEl.innerHTML = '';
    boxSystemEl.style.opacity = '1';
    boxSystemEl.style.display = 'block';

    HARVEST_SEQUENCE.forEach((item) => {
      const treeFruit = document.querySelector(item.treeSelector);
      if (treeFruit) {
        treeFruit.classList.remove('is-harvested');
        treeFruit.style.opacity = '1';
        treeFruit.style.visibility = 'visible';
        treeFruit.style.transform = '';
      }
    });

    function runHarvestSequence() {
      if (isHarvesting) return;
      isHarvesting = true;

      // 1. Limpiar cualquier fruta previa dentro de la caja
      boxDockEl.innerHTML = '';

      // 2. Restaurar visibilidad de las 4 frutas en las ramas del árbol
      HARVEST_SEQUENCE.forEach((item) => {
        const treeFruit = document.querySelector(item.treeSelector);
        if (treeFruit) {
          treeFruit.classList.remove('is-harvested');
          treeFruit.style.opacity = '1';
          treeFruit.style.visibility = 'visible';
          treeFruit.style.transform = '';
        }
      });

      // 3. Ejecutar la caída de cada fruta según su turno
      let completedCount = 0;

      HARVEST_SEQUENCE.forEach((cfg) => {
        setTimeout(() => {
          dropSingleFruit(cfg, () => {
            completedCount++;
            if (completedCount === HARVEST_SEQUENCE.length) {
              isHarvesting = false;
              hasHarvestedOnce = true;
            }
          });
        }, cfg.dropDelay);
      });
    }

    function dropSingleFruit(cfg, onFinish) {
      const treeFruitEl = document.querySelector(cfg.treeSelector);
      if (!treeFruitEl) {
        onFinish();
        return;
      }

      // Obtener coordenadas en el sistema de referencia de la sección
      const sectionRect = sectionNosotros.getBoundingClientRect();
      const treeRect = treeFruitEl.getBoundingClientRect();
      const boxRect = boxDockEl.getBoundingClientRect();

      const startX = treeRect.left - sectionRect.left;
      const startY = treeRect.top - sectionRect.top;
      const startW = treeRect.width;

      const targetX = (boxRect.left - sectionRect.left) + (cfg.dockLeft / 100) * boxRect.width;
      const targetY = (boxRect.top - sectionRect.top) + (cfg.dockTop / 100) * boxRect.height;
      const targetW = (cfg.dockWidth / 100) * boxRect.width;

      // Ocultar de inmediato la fruta de la rama (simulando que se desprendió)
      treeFruitEl.classList.add('is-harvested');
      treeFruitEl.style.opacity = '0';
      treeFruitEl.style.visibility = 'hidden';

      // Crear el clon volador en caída libre dentro de la sección
      const flightEl = document.createElement('div');
      flightEl.className = 'falling-flight-fruit';
      flightEl.style.left = '0px';
      flightEl.style.top = '0px';
      flightEl.style.width = `${startW}px`;

      const img = document.createElement('img');
      img.src = cfg.src;
      img.alt = cfg.id;
      flightEl.appendChild(img);

      sectionNosotros.appendChild(flightEl);

      const t0 = performance.now();
      const startRot = (Math.random() - 0.5) * 8;
      const endRot = cfg.dockRotate;

      function step(now) {
        const elapsed = now - t0;
        const p = Math.min(1, elapsed / cfg.duration);

        // Curva física de gravedad (aceleración natural)
        const verticalFactor = Math.pow(p, cfg.gravityPower);
        const horizontalFactor = 1 - Math.pow(1 - p, 1.4); // Suave deriva lateral guiada

        const curX = startX + (targetX - startX) * horizontalFactor;
        const curY = startY + (targetY - startY) * verticalFactor;
        const curW = startW + (targetW - startW) * p;
        const curRot = startRot + (endRot - startRot) * p;

        flightEl.style.width = `${curW.toFixed(1)}px`;
        flightEl.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) rotate(${curRot.toFixed(2)}deg)`;

        if (p < 1) {
          requestAnimationFrame(step);
        } else {
          // Remover el elemento volador
          flightEl.remove();

          // Asentar la fruta definitivamente dentro del dock de la caja
          const dockedEl = document.createElement('div');
          dockedEl.className = `docked-fruit fruit-docked-${cfg.id}`;
          dockedEl.style.left = `${cfg.dockLeft}%`;
          dockedEl.style.top = `${cfg.dockTop}%`;
          dockedEl.style.width = `${cfg.dockWidth}%`;
          dockedEl.style.zIndex = String(cfg.dockZ);
          dockedEl.style.transform = `rotate(${cfg.dockRotate}deg)`;

          const dockedImg = document.createElement('img');
          dockedImg.src = cfg.src;
          dockedImg.alt = cfg.id;
          dockedEl.appendChild(dockedImg);

          boxDockEl.appendChild(dockedEl);

          // Impacto elástico sutil sobre la caja al recibir el peso del fruto
          boxSystemEl.classList.remove('is-impacted');
          void boxSystemEl.offsetWidth; // Forzar reflow para reiniciar la animación
          boxSystemEl.classList.add('is-impacted');

          onFinish();
        }
      }

      requestAnimationFrame(step);
    }

    // Disparar la cosecha automáticamente al hacer scroll hacia la sección
    if (sectionNosotros) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !hasHarvestedOnce && !isHarvesting) {
              setTimeout(runHarvestSequence, 350);
            }
          });
        },
        { threshold: 0.18 }
      );
      observer.observe(sectionNosotros);
    }

    // Permitir hacer clic directamente en la caja o en las frutas de las ramas para repetir la cosecha
    boxSystemEl.addEventListener('click', () => {
      runHarvestSequence();
    });

    const treeFruits = document.querySelectorAll('.tree-fruit-item');
    treeFruits.forEach((f) => {
      f.addEventListener('click', () => {
        runHarvestSequence();
      });
    });
  }

  /**
   * Animación de entrada suave para la franja de Esencia Fralo (Manifiesto)
   */
  function initEsenciaScrollAnimation() {
    const content = document.getElementById('esenciaContent');
    const section = document.getElementById('esencia');

    if (content && section) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              content.classList.add('is-visible');
            }
          });
        },
        {
          root: null,
          threshold: 0.15
        }
      );

      observer.observe(section);

      // Verificación inicial única de respaldo
      if (section.getBoundingClientRect().top < window.innerHeight * 0.9) {
        content.classList.add('is-visible');
      }
    }
  }

  /**
   * Animación sutil de entrada tipo burbuja para las frutas de "Lo que nos mueve"
   * Las frutas aparecen suavemente con un pop sutil de burbuja flotante sobre cada pilar
   * y se despliegan las tarjetas uniformes de texto.
   */
  function initMueveSproutAnimation() {
    const section = document.getElementById('mueve');
    const cards = document.querySelectorAll('.section-mueve .pilar-card');
    if (!section || !cards.length) return;

    let hasTriggered = false;

    function triggerSprout() {
      if (hasTriggered) return;
      hasTriggered = true;
      cards.forEach((card, idx) => {
        setTimeout(() => {
          card.classList.add('is-sprouted');
        }, idx * 170);
      });
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              triggerSprout();
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -40px 0px'
        }
      );
      observer.observe(section);

      // Verificación inicial si el usuario ya está o recarga sobre la sección
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85 && rect.bottom > 0) {
        triggerSprout();
      }
    } else {
      // Fallback inmediato
      cards.forEach((c) => c.classList.add('is-sprouted'));
    }
  }

  /* ==========================================================================
     Showcase Interactivo: Catálogo 3D de Nuestras Frutas (Referente)
     ========================================================================== */
  const FRUTAS_CATALOG = [
    {
      id: 'pina',
      num: '01',
      name: 'Piña',
      tag: 'Fruta insignia | Origen: Quindío',
      origin: 'Quindío',
      description: 'Nuestra fruta protagonista, reconocida por su jugosidad excepcional y su delicioso sabor tropical.',
      varieties: [
        { name: 'Oro Miel', desc: 'Intensa, jugosa y con un equilibrio perfecto entre dulzura y acidez.' },
        { name: 'Costa Rica', desc: 'De sabor uniforme y textura jugosa, ideal para disfrutar fresca, en jugos y diferentes preparaciones.' }
      ],
      image: 'assets/images/fruits/showcase/pina-whole.png',
      theme: {
        bgGrad: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 48%, #fff8eb 100%)',
        accentColor: '#d97706',
        badgeBg: 'rgba(217, 119, 6, 0.12)',
        badgeColor: '#b45309',
        glowColor: 'rgba(245, 158, 11, 0.28)'
      }
    },
    {
      id: 'mango',
      num: '02',
      name: 'Mango',
      tag: 'Origen: Tolima',
      origin: 'Tolima',
      description: 'Tres variedades que reúnen diferentes sabores, colores y texturas de esta fruta tropical emblemática.',
      varieties: [
        { name: 'Keitt (Farchis)', desc: 'Grande, dulce, de pulpa amarilla sin fibra y piel que permanece verde al madurar.' },
        { name: 'Tommy', desc: 'De piel rojiza, pulpa jugosa con algo de fibra y sabor dulce con un toque ácido.' },
        { name: 'Yulima', desc: 'Una variedad tolimense de color rojizo, casi sin fibra y con un agradable sabor agridulce.' }
      ],
      image: 'assets/images/fruits/showcase/mango-whole.png',
      theme: {
        bgGrad: 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 48%, #fff5eb 100%)',
        accentColor: '#ea580c',
        badgeBg: 'rgba(234, 88, 12, 0.12)',
        badgeColor: '#c2410c',
        glowColor: 'rgba(234, 88, 12, 0.26)'
      }
    },
    {
      id: 'papaya',
      num: '03',
      name: 'Papaya',
      tag: 'Origen: Tolima, Quindío y Valle del Cauca',
      origin: 'Tolima, Quindío y Valle del Cauca',
      description: 'Dulce, tropical y deliciosa para disfrutar en cualquier momento del día, cosechada en su punto óptimo de frescura.',
      varieties: [
        { name: 'Tainung', desc: 'De forma alargada, pulpa firme, aromática y sabor dulce consistente.' },
        { name: 'Paulina', desc: 'Más pequeña, de pulpa rojiza, jugosa y con un agradable aroma tropical.' }
      ],
      image: 'assets/images/fruits/showcase/papaya-whole.png',
      theme: {
        bgGrad: 'linear-gradient(135deg, #fff1f2 0%, #ffe4e6 48%, #fff0f3 100%)',
        accentColor: '#e11d48',
        badgeBg: 'rgba(225, 29, 72, 0.12)',
        badgeColor: '#be123c',
        glowColor: 'rgba(225, 29, 72, 0.24)'
      }
    },
    {
      id: 'limon',
      num: '04',
      name: 'Limón',
      tag: 'Origen: Tolima y Santander',
      origin: 'Tolima y Santander',
      description: 'Cítrico de aroma fresco, corteza verde brillante y abundante contenido de jugo sin semillas. Protagonista del campo colombiano con gran versatilidad y calidad superior.',
      varieties: [
        { name: 'Tahití Seleccionado', desc: 'De piel fina verde esmeralda, textura jugosa y equilibrada acidez natural, sin semillas.' }
      ],
      image: 'assets/images/fruits/showcase/limon-whole.png',
      theme: {
        bgGrad: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 48%, #f3faf4 100%)',
        accentColor: '#16a34a',
        badgeBg: 'rgba(225, 163, 74, 0.12)',
        badgeColor: '#15803d',
        glowColor: 'rgba(34, 197, 94, 0.24)'
      }
    },
    {
      id: 'melon',
      num: '05',
      name: 'Melón Larga Vida',
      tag: 'Origen: Valle del Cauca, Tolima y Huila',
      origin: 'Valle del Cauca, Tolima y Huila',
      description: 'Dulce, aromático y de pulpa firme. Una variedad que se distingue por conservar su frescura durante mucho más tiempo.',
      varieties: [
        { name: 'Cantaloupe Larga Vida', desc: 'Pulpa anaranjada vibrante, perfume dulce característico y resistencia natural para conservación prolongada.' }
      ],
      image: 'assets/images/fruits/showcase/melon-whole.png',
      theme: {
        bgGrad: 'linear-gradient(135deg, #fffbeb 0%, #fed7aa 48%, #fff8eb 100%)',
        accentColor: '#d97706',
        badgeBg: 'rgba(217, 119, 6, 0.12)',
        badgeColor: '#b45309',
        glowColor: 'rgba(217, 119, 6, 0.26)'
      }
    },
    {
      id: 'sandia',
      num: '06',
      name: 'Sandía Baby',
      tag: 'Origen: Valle del Cauca y Tolima',
      origin: 'Valle del Cauca y Tolima',
      description: 'Pequeña en tamaño, grande en frescura. Su pulpa roja, sabor dulce y corteza fina la hacen práctica para disfrutar y almacenar en casa.',
      varieties: [
        { name: 'Personal Baby', desc: 'Sin semillas duras, corteza ultra delgada y dulzura concentrada en cada tajada.' }
      ],
      image: 'assets/images/fruits/showcase/sandia-whole.png',
      theme: {
        bgGrad: 'linear-gradient(135deg, #fff1f2 0%, #fecdd3 48%, #fff2f5 100%)',
        accentColor: '#e11d48',
        badgeBg: 'rgba(225, 29, 72, 0.12)',
        badgeColor: '#be123c',
        glowColor: 'rgba(225, 29, 72, 0.26)'
      }
    },
    {
      id: 'banano',
      num: '07',
      name: 'Banano Criollo',
      tag: 'Origen: Tolima',
      origin: 'Tolima',
      description: 'Una variedad de banano de frutos grandes y gruesos, ideal para disfrutar fresca como parte de la alimentación diaria por su textura cremosa y aporte energético.',
      varieties: [
        { name: 'Criollo Tradicional', desc: 'Textura suave, dulzura equilibrada y fácil digestión.' }
      ],
      image: 'assets/images/fruits/showcase/banano-whole.png',
      theme: {
        bgGrad: 'linear-gradient(135deg, #fefce8 0%, #fef08a 48%, #fffdeb 100%)',
        accentColor: '#ca8a04',
        badgeBg: 'rgba(202, 138, 4, 0.14)',
        badgeColor: '#a16207',
        glowColor: 'rgba(234, 179, 8, 0.26)'
      }
    },
    {
      id: 'platano',
      num: '08',
      name: 'Plátano Dominico Hartón',
      tag: 'Origen: Quindío',
      origin: 'Quindío',
      description: 'Tradicional en la cocina colombiana, de frutos grandes, pulpa consistente y sabor suave. Verde es ideal para fritos y preparaciones cocidas; maduro, para recetas dulces o asadas.',
      varieties: [
        { name: 'Verde', desc: 'Ideal para patacones crocantes, sopas y chips salados.' },
        { name: 'Maduro', desc: 'Dulzura caramelizada natural, perfecto para asar con queso o postres.' }
      ],
      image: 'assets/images/fruits/showcase/platano-whole.png',
      theme: {
        bgGrad: 'linear-gradient(135deg, #f4fdf0 0%, #d9f99d 48%, #f8fef2 100%)',
        accentColor: '#4d7c0f',
        badgeBg: 'rgba(77, 124, 15, 0.14)',
        badgeColor: '#365314',
        glowColor: 'rgba(101, 163, 13, 0.24)'
      }
    }
  ];

  const IS_MOBILE_DEVICE = window.matchMedia && window.matchMedia('(max-width: 960px)').matches;

  // Precarga silenciosa en memoria solo en escritorio (en smartphones cargamos bajo demanda para cuidar la RAM de Safari iOS)
  function preloadShowcaseAssets() {
    if (IS_MOBILE_DEVICE) return;
    FRUTAS_CATALOG.forEach((fruit) => {
      const imgWhole = new Image();
      imgWhole.src = fruit.image;

      for (let s = 1; s <= 4; s++) {
        const imgSlice = new Image();
        imgSlice.src = `assets/images/fruits/showcase/${fruit.id}-slice-${s}.png?v=20261110_04`;
      }

      const count = fruit.id === 'platano' ? 4 : 5;
      for (let c = 1; c <= count; c++) {
        const imgChunk = new Image();
        imgChunk.src = `assets/images/fruits/showcase/${fruit.id}-chunk-${c}.png?v=20261110_04`;
      }
    });
  }
  preloadShowcaseAssets();

  function initFrutasShowcase() {
    const cardEl = document.getElementById('frutasShowcaseCard');
    if (!cardEl) return;

    const bgLayer = document.getElementById('showcaseBgLayer');
    const infoCol = document.getElementById('showcaseInfoCol');
    const tagText = document.getElementById('showcaseTagText');
    const titleEl = document.getElementById('showcaseFruitTitle');
    const descEl = document.getElementById('showcaseFruitDesc');
    const varietiesList = document.getElementById('showcaseVarietiesList');
    const prevBtn = document.getElementById('showcaseBtnPrev');
    const nextBtn = document.getElementById('showcaseBtnNext');
    const currCountEl = document.getElementById('counterCurr');
    const totalCountEl = document.getElementById('counterTotal');
    const dotsContainer = document.getElementById('showcaseDots');

    const heroWrap = document.getElementById('showcaseFruitHero');
    const heroImg = document.getElementById('fruitHeroImg');
    const ambientGlow = document.getElementById('fruitAmbientGlow');
    const contactShadow = document.getElementById('fruitContactShadow');

    const queueItem1 = document.getElementById('queueItem1');
    const queueImg1 = document.getElementById('queueImg1');
    const queueItem2 = document.getElementById('queueItem2');
    const queueImg2 = document.getElementById('queueImg2');

    // Elementos del escenario rebanado interactivo (Aplicable a todas las frutas)
    const stageContainer = document.getElementById('showcaseStage');
    const slicedStage = document.getElementById('fruitSlicedStage');
    const sliceStack = document.getElementById('sliceStack');

    const sliceImg1 = document.getElementById('slicePart1')?.querySelector('img');
    const sliceImg2 = document.getElementById('slicePart2')?.querySelector('img');
    const sliceImg3 = document.getElementById('slicePart3')?.querySelector('img');
    const sliceImg4 = document.getElementById('slicePart4')?.querySelector('img');

    const chunkItems = [
      document.querySelector('.chunk-item.chunk-1'),
      document.querySelector('.chunk-item.chunk-2'),
      document.querySelector('.chunk-item.chunk-3'),
      document.querySelector('.chunk-item.chunk-4'),
      document.querySelector('.chunk-item.chunk-5'),
    ];

    let isSliceExploded = false;
    let isSliceCutting = false;
    let cutTimer = null;
    let autoCutTimer = null;

    // Control de avance automático (carrusel cada 5s con pausa/reanudar)
    let isAutoplayPaused = false;
    let autoSlideTimer = null;
    let isSectionInView = false;
    let hasSectionEnteredView = false;
    let isUserHovering = false;
    const AUTO_SLIDE_DELAY = 5000;
    const AUTO_CUT_DELAY = 1000;

    function stopAutoSlide() {
      clearTimeout(autoSlideTimer);
      autoSlideTimer = null;
    }

    function scheduleAutoSlide(delayMs = AUTO_SLIDE_DELAY) {
      stopAutoSlide();
      if (isAutoplayPaused || !isSectionInView || isUserHovering) return;
      autoSlideTimer = setTimeout(() => {
        if (!isAutoplayPaused && isSectionInView && !isUserHovering && !isTransitioning) {
          goToFruit(currentIndex + 1, 1);
        }
      }, delayMs);
    }

    function updateFruitVisuals(fruit) {
      if (!fruit) return;

      // Actualizar imágenes de las 4 rebanadas de la fruta activa
      if (sliceImg1) sliceImg1.src = `assets/images/fruits/showcase/${fruit.id}-slice-1.png?v=20261110_04`;
      if (sliceImg2) sliceImg2.src = `assets/images/fruits/showcase/${fruit.id}-slice-2.png?v=20261110_04`;
      if (sliceImg3) sliceImg3.src = `assets/images/fruits/showcase/${fruit.id}-slice-3.png?v=20261110_04`;
      if (sliceImg4) sliceImg4.src = `assets/images/fruits/showcase/${fruit.id}-slice-4.png?v=20261110_04`;

      // Actualizar los fragmentos / trocitos pequeños que se desprenden
      const numChunks = fruit.id === 'platano' ? 4 : 5;
      for (let i = 0; i < 5; i++) {
        const item = chunkItems[i];
        if (!item) continue;
        const img = item.querySelector('img');
        if (i < numChunks) {
          item.style.display = '';
          if (img) img.src = `assets/images/fruits/showcase/${fruit.id}-chunk-${i + 1}.png?v=20261110_04`;
        } else {
          item.style.display = 'none';
        }
      }
    }

    function scheduleAutoCut(delayMs = 1000) {
      clearTimeout(autoCutTimer);
      autoCutTimer = setTimeout(() => {
        if (!isSliceExploded) {
          cutFruit(false);
        }
      }, delayMs);
    }

    function cutFruit(instant = false) {
      if (!heroWrap) return;
      if (isSliceCutting) return;

      clearTimeout(autoCutTimer);
      clearTimeout(cutTimer);

      if (instant) {
        heroWrap.classList.remove('is-slicing');
        heroWrap.classList.add('is-sliced');
        isSliceExploded = true;
        return;
      }

      // Activación directa de is-sliced sin retrasos de 200ms ni saltos bruscos
      isSliceCutting = true;
      heroWrap.classList.remove('is-slicing');
      heroWrap.classList.add('is-sliced');
      isSliceExploded = true;

      cutTimer = setTimeout(() => {
        isSliceCutting = false;
      }, 850);
    }

    function joinFruit() {
      if (!heroWrap) return;
      clearTimeout(autoCutTimer);
      clearTimeout(cutTimer);
      isSliceCutting = false;

      // Las rebanadas se cierran suavemente y vuelve la fruta entera completa original
      heroWrap.classList.remove('is-sliced', 'is-slicing');
      isSliceExploded = false;
    }

    function toggleSlice() {
      if (isSliceExploded) {
        joinFruit();
      } else {
        cutFruit(false);
      }
    }

    // Interacción por hover: al pasar el ratón sobre la fruta se une; al retirarlo se fragmenta de nuevo
    if (heroWrap) {
      heroWrap.addEventListener('mouseenter', () => {
        if (heroWrap.classList.contains('has-slicing-capability')) {
          joinFruit();
        }
      });

      heroWrap.addEventListener('mouseleave', () => {
        if (heroWrap.classList.contains('has-slicing-capability')) {
          cutFruit(false);
        }
      });

      heroWrap.addEventListener('click', (e) => {
        if (heroWrap.classList.contains('has-slicing-capability')) {
          toggleSlice();
        }
      });
    }

    if (slicedStage) {
      slicedStage.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleSlice();
        }
      });
    }

    // 3D Parallax Tilt al mover el ratón sobre el escenario
    if (stageContainer && sliceStack) {
      stageContainer.addEventListener('mousemove', (e) => {
        if (!heroWrap || !heroWrap.classList.contains('has-slicing-capability')) return;
        const rect = stageContainer.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        sliceStack.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(10px)`;
      });

      stageContainer.addEventListener('mouseleave', () => {
        sliceStack.style.transform = 'rotateY(0deg) rotateX(0deg) translateZ(0px)';
      });
    }

    let currentIndex = 0;
    let isTransitioning = false;
    const totalFruits = FRUTAS_CATALOG.length;

    if (totalCountEl) {
      totalCountEl.textContent = String(totalFruits).padStart(2, '0');
    }

    // Generar dots interactivos
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      FRUTAS_CATALOG.forEach((f, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'showcase-dot' + (idx === 0 ? ' is-active' : '');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Ver ${f.name}`);
        dot.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
        dot.addEventListener('click', () => {
          if (idx !== currentIndex && !isTransitioning) {
            goToFruit(idx, idx > currentIndex ? 1 : -1);
          }
        });
        dotsContainer.appendChild(dot);
      });
    }

    function renderVarieties(varieties) {
      if (!varietiesList) return;
      varietiesList.innerHTML = '';
      varieties.forEach((v) => {
        const item = document.createElement('div');
        item.className = 'variety-card';
        item.innerHTML = `
          <div class="variety-name">${v.name}</div>
          <div class="variety-desc">${v.desc}</div>
        `;
        varietiesList.appendChild(item);
      });
    }

    function updateTheme(fruit) {
      if (bgLayer && fruit.theme.bgGrad) {
        bgLayer.style.background = fruit.theme.bgGrad;
      }
      cardEl.style.setProperty('--theme-accent', fruit.theme.accentColor);
      cardEl.style.setProperty('--theme-glow', fruit.theme.glowColor);
    }

    function updateQueue(idx) {
      if (IS_MOBILE_DEVICE) return;
      const next1 = (idx + 1) % totalFruits;
      const next2 = (idx + 2) % totalFruits;
      if (queueImg1) {
        queueImg1.src = FRUTAS_CATALOG[next1].image;
        queueImg1.alt = FRUTAS_CATALOG[next1].name;
      }
      if (queueItem1) {
        queueItem1.setAttribute('title', `Siguiente: ${FRUTAS_CATALOG[next1].name}`);
      }
      if (queueImg2) {
        queueImg2.src = FRUTAS_CATALOG[next2].image;
        queueImg2.alt = FRUTAS_CATALOG[next2].name;
      }
      if (queueItem2) {
        queueItem2.setAttribute('title', `Próximo: ${FRUTAS_CATALOG[next2].name}`);
      }
    }

    function goToFruit(newIndex, direction = 1) {
      if (isTransitioning) return;
      isTransitioning = true;

      currentIndex = (newIndex + totalFruits) % totalFruits;
      const fruit = FRUTAS_CATALOG[currentIndex];

      // Cancelar cualquier corte o avance previo
      clearTimeout(autoCutTimer);
      clearTimeout(cutTimer);
      stopAutoSlide();
      isSliceCutting = false;

      // 1. Animar salida rápida y limpia de la fruta actual
      if (heroWrap) {
        heroWrap.classList.remove('slide-in-right', 'slide-in-left');
        heroWrap.classList.add(direction > 0 ? 'slide-out-left' : 'slide-out-right');
      }

      // 2. Animar textos
      if (infoCol) {
        infoCol.classList.add('is-animating');
      }

      // 3. Actualizar fondo temático
      updateTheme(fruit);

      // 4. Actualizar dots
      if (dotsContainer) {
        const dots = dotsContainer.querySelectorAll('.showcase-dot');
        dots.forEach((d, idx) => {
          const isActive = idx === currentIndex;
          d.classList.toggle('is-active', isActive);
          d.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
      }

      // 5. Contador numérico
      if (currCountEl) {
        currCountEl.textContent = fruit.num;
      }

      // Esperar 240ms a que la fruta previa haya terminado de salir completamente
      // y asegurar que la nueva fruta entera ya esté descargada antes de animar su entrada (sin parpadeos)
      const waitImage = new Promise((resolve) => {
        const pre = new Image();
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          resolve();
        };
        pre.onload = finish;
        pre.onerror = finish;
        pre.src = fruit.image;
        if (pre.complete) finish();
        setTimeout(finish, 1200);
      });
      const waitExit = new Promise((resolve) => setTimeout(resolve, 240));

      Promise.all([waitExit, waitImage]).then(() => {
        // Actualizar datos de texto
        if (tagText) tagText.textContent = fruit.tag;
        if (titleEl) titleEl.textContent = fruit.name;
        if (descEl) descEl.textContent = fruit.description;
        renderVarieties(fruit.varieties);

        // Desactivar transiciones temporalmente para resetear las rebanadas sin animación visible
        if (heroWrap) {
          heroWrap.classList.add('no-transition');
          heroWrap.classList.remove('is-sliced', 'is-slicing');
          isSliceExploded = false;
        }

        // Asignar imágenes (la fruta entera ya está en caché para entrar sin parpadeo)
        if (heroImg) {
          heroImg.src = fruit.image;
          heroImg.alt = `${fruit.name} Fralo`;
        }

        updateFruitVisuals(fruit);

        // Forzar reflujo rápido para aplicar el estado cerrado instantáneamente
        if (heroWrap) void heroWrap.offsetWidth;

        if (heroWrap) {
          heroWrap.classList.remove('no-transition');
          heroWrap.classList.add('has-slicing-capability');
        }

        // Animar entrada de la nueva fruta completa
        if (heroWrap) {
          heroWrap.classList.remove('slide-out-left', 'slide-out-right');
          heroWrap.classList.add(direction > 0 ? 'slide-in-right' : 'slide-in-left');
        }

        // Reactivar textos
        if (infoCol) {
          infoCol.classList.remove('is-animating');
        }

        // Actualizar la cola de las próximas frutas (en escritorio) y precargar solo la siguiente fruta entera en móvil
        updateQueue(currentIndex);
        if (IS_MOBILE_DEVICE) {
          const nextFruit = FRUTAS_CATALOG[(currentIndex + 1) % totalFruits];
          if (nextFruit) {
            const nextPre = new Image();
            nextPre.src = nextFruit.image;
          }
        }

        // A los 1.0s de estar la fruta en pantalla, abrir automáticamente de forma limpia
        scheduleAutoCut(AUTO_CUT_DELAY);

        // Si el avance automático está activo y la sección en pantalla, programar el siguiente cambio a los 5s
        if (!isAutoplayPaused && isSectionInView && !isUserHovering) {
          scheduleAutoSlide(AUTO_SLIDE_DELAY);
        }

        setTimeout(() => {
          if (heroWrap) {
            heroWrap.classList.remove('slide-in-right', 'slide-in-left');
          }
          isTransitioning = false;
        }, 410);
      });
    }

    // Inicializar estado visual inicial
    const initialFruit = FRUTAS_CATALOG[0];
    updateTheme(initialFruit);
    renderVarieties(initialFruit.varieties);
    updateQueue(0);

    // Inicia 100% entera y ensamblada
    if (heroWrap) {
      heroWrap.classList.add('has-slicing-capability');
      updateFruitVisuals(initialFruit);
      joinFruit();
    }

    // Botón de Pausa / Reanudar avance automático
    const autoplayBtn = document.getElementById('showcaseBtnAutoPlay');
    const iconPause = autoplayBtn?.querySelector('.icon-pause');
    const iconPlay = autoplayBtn?.querySelector('.icon-play');

    function updateAutoPlayUI() {
      if (!autoplayBtn) return;
      if (isAutoplayPaused) {
        autoplayBtn.classList.add('is-paused');
        if (iconPause) iconPause.style.display = 'none';
        if (iconPlay) iconPlay.style.display = 'block';
        autoplayBtn.setAttribute('aria-label', 'Reanudar avance automático');
        autoplayBtn.setAttribute('title', 'Reanudar avance automático');
      } else {
        autoplayBtn.classList.remove('is-paused');
        if (iconPause) iconPause.style.display = 'block';
        if (iconPlay) iconPlay.style.display = 'none';
        autoplayBtn.setAttribute('aria-label', 'Pausar avance automático');
        autoplayBtn.setAttribute('title', 'Pausar avance automático');
      }
    }

    function toggleAutoPlay() {
      isAutoplayPaused = !isAutoplayPaused;
      updateAutoPlayUI();
      if (isAutoplayPaused) {
        stopAutoSlide();
      } else {
        if (isSectionInView && !isUserHovering) {
          scheduleAutoSlide(AUTO_SLIDE_DELAY);
        }
      }
    }

    if (autoplayBtn) {
      autoplayBtn.addEventListener('click', (e) => {
        e.preventDefault();
        toggleAutoPlay();
      });
    }

    // Pausar avance temporalmente al interactuar con el mouse sobre la tarjeta o fruta
    cardEl.addEventListener('mouseenter', () => {
      isUserHovering = true;
      stopAutoSlide();
    });

    cardEl.addEventListener('mouseleave', () => {
      isUserHovering = false;
      if (!isAutoplayPaused && isSectionInView) {
        scheduleAutoSlide(AUTO_SLIDE_DELAY);
      }
    });

    // Observador de intersección: garantiza que la piña empiece 100% entera y solo se corte a los 1.0s de estar visible en pantalla
    if ('IntersectionObserver' in window) {
      const showcaseObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            isSectionInView = true;
            if (!hasSectionEnteredView) {
              hasSectionEnteredView = true;
              // Asegurar que la piña esté entera en su primer contacto visual
              joinFruit();
              // A los 1.0s de estar en la vista del usuario, cortarse suavemente
              scheduleAutoCut(AUTO_CUT_DELAY);
              // Iniciar el avance automático a los 5 segundos
              if (!isAutoplayPaused && !isUserHovering) {
                scheduleAutoSlide(AUTO_SLIDE_DELAY);
              }
            } else {
              if (!isAutoplayPaused && !isUserHovering) {
                scheduleAutoSlide(AUTO_SLIDE_DELAY);
              }
            }
          } else {
            isSectionInView = false;
            stopAutoSlide();
          }
        });
      }, { threshold: 0.25 });

      showcaseObserver.observe(cardEl);
    } else {
      isSectionInView = true;
      hasSectionEnteredView = true;
      joinFruit();
      scheduleAutoCut(AUTO_CUT_DELAY);
      scheduleAutoSlide(AUTO_SLIDE_DELAY);
    }

    // Eventos de botones
    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        goToFruit(currentIndex - 1, -1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        goToFruit(currentIndex + 1, 1);
      });
    }

    // Clic en los elementos de la cola para avanzar
    if (queueItem1) {
      queueItem1.addEventListener('click', () => {
        goToFruit(currentIndex + 1, 1);
      });
    }

    if (queueItem2) {
      queueItem2.addEventListener('click', () => {
        goToFruit(currentIndex + 2, 1);
      });
    }

    // Navegación por teclado cuando el showcase tiene foco
    cardEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        goToFruit(currentIndex + 1, 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goToFruit(currentIndex - 1, -1);
      }
    });

    // Soporte táctil / Swipe para móviles y pantallas táctiles
    let touchStartX = 0;
    let touchStartY = 0;

    cardEl.addEventListener('touchstart', (e) => {
      isUserHovering = true;
      stopAutoSlide();
      if (e.touches && e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    }, { passive: true });

    cardEl.addEventListener('touchend', (e) => {
      isUserHovering = false;
      if (!isAutoplayPaused && isSectionInView) {
        scheduleAutoSlide(AUTO_SLIDE_DELAY);
      }
      if (!touchStartX) return;
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const diffX = touchEndX - touchStartX;
      const diffY = touchEndY - touchStartY;

      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 40) {
        if (diffX < 0) {
          goToFruit(currentIndex + 1, 1);
        } else {
          goToFruit(currentIndex - 1, -1);
        }
      }
      touchStartX = 0;
      touchStartY = 0;
    }, { passive: true });
  }

  /**
   * =========================================================================
   * Slider Cinematográfico de Líneas de Comercialización Fralo Global
   * (Efecto Globe Express / Morphing Expansivo de Tarjetas)
   * =========================================================================
   */
  function initCommercialShowcaseSlider() {
    const sectionEl = document.getElementById('lineas-negocio');
    if (!sectionEl) return;

    const expandingLayer = document.getElementById('showcaseExpandingLayer');
    const bgSlides = Array.from(sectionEl.querySelectorAll('.showcase-bg-slide'));
    const stories = Array.from(sectionEl.querySelectorAll('.showcase-story'));
    const railTrack = document.getElementById('showcaseRailTrack');
    const prevBtn = document.getElementById('showcasePrevBtn');
    const nextBtn = document.getElementById('showcaseNextBtn');
    const counterCurrent = document.getElementById('showcaseCounterCurrent');
    const progressSegments = Array.from(sectionEl.querySelectorAll('.showcase-progress__segment'));

    const SHOWCASE_DATA = [
      {
        index: 0,
        num: '01',
        pill: 'B2B Retail',
        title: 'Almacenes de Cadena',
        snippet: 'Abastecimiento a gran escala con más de 35 productores directos.',
        image: 'assets/images/lineas/linea-supermercados.jpg?v=20261104_02',
        alt: 'Almacenes de Cadena Fralo'
      },
      {
        index: 1,
        num: '02',
        pill: 'Hogar Ibagué',
        title: 'Packs para el Hogar',
        snippet: 'Fruta fresca seleccionada, empacada al vacío y directo a tu puerta.',
        image: 'assets/images/lineas/linea-domicilio.jpg?v=20261104_01',
        alt: 'Packs de Fruta para el Hogar Fralo'
      },
      {
        index: 2,
        num: '03',
        pill: 'Global Exports',
        title: 'De Colombia al Mundo',
        snippet: 'Piña Oro Miel, Mango Keitt y Aguacate Semil para mercados internacionales.',
        image: 'assets/images/lineas/linea-exportacion.jpg',
        alt: 'Exportación Internacional Fralo'
      },
      {
        index: 3,
        num: '04',
        pill: 'Snack Saludable',
        title: 'Fruta Liofilizada',
        snippet: 'Innovación crujiente que conserva el 98% de nutrientes y sabor 100% natural.',
        image: 'assets/images/lineas/linea-liofilizados.jpg?v=20261104_04',
        alt: 'Fruta Liofilizada Fralo'
      },
      {
        index: 4,
        num: '05',
        pill: 'Aliados del Campo',
        title: 'Para Agricultores',
        snippet: 'Si tu fruta es buena, aquí hay un lugar para ella. Trabajemos de la mano.',
        image: 'assets/images/lineas/linea-agricultores.jpg?v=20261201_01',
        alt: 'Agricultores aliados de Fralo Global'
      }
    ];

    const totalSlides = SHOWCASE_DATA.length;
    let currentIndex = 0;
    let isAnimating = false;
    const SLIDE_DURATION = 6800; // 6.8 segundos por tarjeta
    let slideStartTime = 0;
    let isPaused = false;
    let isSectionInView = false;
    let progressAnimFrame = null;

    // Crear y cachear los 4 nodos de tarjeta una sola vez para evitar parpadeos por reconstrucción de DOM
    const cardElements = SHOWCASE_DATA.map((item) => {
      const cardBtn = document.createElement('button');
      cardBtn.className = 'showcase-card';
      cardBtn.dataset.cardIndex = item.index;
      cardBtn.setAttribute('role', 'tab');
      cardBtn.setAttribute('aria-selected', 'false');
      cardBtn.setAttribute('aria-label', `Abrir línea ${item.num}: ${item.title}`);

      cardBtn.innerHTML = `
        <div class="showcase-card__media">
          <img src="${item.image}" alt="${item.alt}" loading="lazy" />
        </div>
        <div class="showcase-card__scrim"></div>
        <div class="showcase-card__top">
          <span class="showcase-card__num">${item.num}</span>
        </div>
        <div class="showcase-card__content">
          <span class="showcase-card__pill">${item.pill}</span>
          <h3 class="showcase-card__title">${item.title}</h3>
          <p class="showcase-card__snippet">${item.snippet}</p>
        </div>
      `;

      cardBtn.addEventListener('click', () => {
        if (isAnimating) return;
        animateCardExpansion(item.index, cardBtn);
      });

      return cardBtn;
    });

    /**
     * Renderizar en la fila ÚNICAMENTE las tarjetas siguientes (no abiertas).
     * Reutiliza los elementos DOM existentes sin destruirlos ni reconstruirlos (cero parpadeo).
     * Reemplaza de forma atómica y ordenada la cola cíclica exacta.
     */
    function renderRail(activeIdx) {
      if (!railTrack) return;
      railTrack.style.transition = 'none';
      railTrack.style.transform = 'none';

      const queueIndices = [];
      for (let offset = 1; offset < totalSlides; offset++) {
        queueIndices.push((activeIdx + offset) % totalSlides);
      }

      // Reemplazo atómico ordenado en el riel
      if (typeof railTrack.replaceChildren === 'function') {
        railTrack.replaceChildren(...queueIndices.map((itemIdx) => {
          const cardBtn = cardElements[itemIdx];
          cardBtn.style.opacity = '1';
          return cardBtn;
        }));
      } else {
        railTrack.innerHTML = '';
        queueIndices.forEach((itemIdx) => {
          const cardBtn = cardElements[itemIdx];
          cardBtn.style.opacity = '1';
          railTrack.appendChild(cardBtn);
        });
      }
    }

    /**
     * Animación de apertura: La tarjeta se expande físicamente desde su posición
     * en la fila hasta cubrir toda la pantalla, dejando de estar presente en la fila
     * y revelando las otras tarjetas que no están abiertas.
     * 
     * ELIMINACIÓN TOTAL DE PARPADEO:
     * - El fondo permanente de la nueva línea se activa desde el instante cero debajo de la capa expansiva,
     *   garantizando que al terminar la animación ambos fondos coincidan al 100% en opacidad, posición y escala.
     * - La capa expansiva pierde su borde durante la expansión para que la unión sea totalmente invisible.
     * - El texto anterior sale en los primeros 100ms y el nuevo entra a continuación sin solaparse.
     */
    function animateCardExpansion(targetIndex, sourceCardEl, isReverse = false) {
      if (isAnimating || targetIndex === currentIndex) return;
      isAnimating = true;
      stopAutoplayTimer();

      const prevIndex = currentIndex;
      currentIndex = targetIndex;
      const prevItem = SHOWCASE_DATA[prevIndex];
      const nextItem = SHOWCASE_DATA[targetIndex];
      const EXPAND_DURATION = 560; // 560ms cinematográficos y precisos

      const isGoingBack = isReverse || (
        !sourceCardEl && ((prevIndex - targetIndex + totalSlides) % totalSlides === 1)
      );

      if (isGoingBack) {
        // =====================================================================
        // TRANSICIÓN EN REVERSA (Retroceder 1 o más líneas):
        // 1. Reorganizamos la fila para que contenga las tarjetas de targetIndex.
        //    La tarjeta del slide anterior (prevIndex) ocupará el slot (steps - 1).
        // =====================================================================
        const stepsBack = (prevIndex - targetIndex + totalSlides) % totalSlides || 1;
        renderRail(targetIndex);

        const cardSlot = cardElements[prevIndex];
        const sectionRect = sectionEl.getBoundingClientRect();
        const cardRect = cardSlot.getBoundingClientRect();
        const computedGap = parseFloat(window.getComputedStyle(railTrack).gap) || 24;
        const cardSlotWidth = cardRect.width + computedGap;

        const destTop = cardRect.top - sectionRect.top;
        const destLeft = cardRect.left - sectionRect.left;
        const destWidth = cardRect.width;
        const destHeight = cardRect.height;

        // Desplazamos instantáneamente el riel a la izquierda (-stepsBack * cardSlotWidth)
        // para que las tarjetas existentes permanezcan alineadas y entren suavemente desde la izquierda.
        railTrack.style.transition = 'none';
        railTrack.style.transform = `translateX(-${cardSlotWidth * stepsBack}px)`;
        cardSlot.style.opacity = '0';

        // 2. Activamos el fondo de la diapositiva de destino (debajo de la capa expansiva)
        bgSlides.forEach((slide, idx) => {
          slide.classList.toggle('is-active', idx === targetIndex);
        });

        // 3. La capa expansiva inicia cubriendo toda la pantalla con la imagen del slide que se cierra
        if (expandingLayer) {
          expandingLayer.style.transition = 'none';
          expandingLayer.style.top = '0px';
          expandingLayer.style.left = '0px';
          expandingLayer.style.width = '100%';
          expandingLayer.style.height = '100%';
          expandingLayer.style.borderRadius = '0px';
          expandingLayer.style.borderWidth = '0px';
          expandingLayer.style.backgroundImage = `url('${prevItem.image}')`;
          expandingLayer.style.opacity = '1';
          expandingLayer.style.display = 'block';

          // Forzamos reflow para registrar el estado inicial fullscreen
          void expandingLayer.offsetHeight;

          // Animamos en sincronía exacta (560ms):
          // - El riel se desliza hacia la derecha para abrir el espacio.
          // - La capa encoge desde fullscreen hasta convertirse en su tarjeta destino,
          //   revelando el fondo del slide anterior en tiempo real, suave y fluido.
          requestAnimationFrame(() => {
            railTrack.style.transition = `transform ${EXPAND_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1)`;
            railTrack.style.transform = 'translateX(0px)';

            expandingLayer.style.transition = `top ${EXPAND_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1), left ${EXPAND_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1), width ${EXPAND_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1), height ${EXPAND_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1), border-radius ${EXPAND_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1), border-width ${EXPAND_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1)`;
            expandingLayer.style.top = `${destTop}px`;
            expandingLayer.style.left = `${destLeft}px`;
            expandingLayer.style.width = `${destWidth}px`;
            expandingLayer.style.height = `${destHeight}px`;
            expandingLayer.style.borderRadius = '20px';
            expandingLayer.style.borderWidth = '1.5px';
          });
        }
      } else {
        // =====================================================================
        // TRANSICIÓN HACIA ADELANTE (Avanzar 1 o más líneas, incluso saltando tarjetas):
        // La tarjeta elegida se expande a pantalla completa, las anteriores se desvanecen
        // sin invadir el texto izquierdo, y se pre-pueblan clones a la derecha para que
        // el riel deslice de forma continua sin huecos ni saltos al finalizar.
        // =====================================================================
        bgSlides.forEach((slide, idx) => {
          slide.classList.toggle('is-active', idx === targetIndex);
        });

        // Localizar tarjeta de origen en la fila
        let cardEl = sourceCardEl;
        if (!cardEl && railTrack) {
          cardEl = railTrack.querySelector(`[data-card-index="${targetIndex}"]`) || railTrack.firstElementChild;
        }

        if (cardEl && expandingLayer) {
          const sectionRect = sectionEl.getBoundingClientRect();
          const cardRect = cardEl.getBoundingClientRect();

          const startTop = cardRect.top - sectionRect.top;
          const startLeft = cardRect.left - sectionRect.left;
          const startWidth = cardRect.width;
          const startHeight = cardRect.height;
          const computedGap = parseFloat(window.getComputedStyle(railTrack).gap) || 24;
          const cardSlotWidth = cardRect.width + computedGap;
          const railChildren = Array.from(railTrack.children);
          const cardIndexInRail = railChildren.indexOf(cardEl);
          const stepsForward = cardIndexInRail >= 0 ? cardIndexInRail + 1 : 1;
          const shiftDistance = cardSlotWidth * stepsForward;

          // Pre-poblar a la derecha los clones temporales de las tarjetas nuevas que entrarán
          // para que al finalizar los 560ms coincidan exactamente con renderRail(targetIndex)
          const existingRightCount = Math.max(0, railChildren.length - 1 - (cardIndexInRail >= 0 ? cardIndexInRail : 0));
          const targetQueue = [];
          for (let offset = 1; offset < totalSlides; offset++) {
            targetQueue.push((targetIndex + offset) % totalSlides);
          }
          for (let q = existingRightCount; q < targetQueue.length; q++) {
            const clone = cardElements[targetQueue[q]].cloneNode(true);
            clone.style.opacity = '1';
            clone.style.pointerEvents = 'none';
            clone.setAttribute('aria-hidden', 'true');
            railTrack.appendChild(clone);
          }

          // Desvanecer suavemente las tarjetas anteriores a la elegida para que no crucen sobre el texto
          for (let j = 0; j < cardIndexInRail; j++) {
            railChildren[j].style.transition = 'opacity 200ms ease';
            railChildren[j].style.opacity = '0';
          }

          // Posicionar la capa expansiva exactamente en las coordenadas de la tarjeta
          expandingLayer.style.transition = 'none';
          expandingLayer.style.top = `${startTop}px`;
          expandingLayer.style.left = `${startLeft}px`;
          expandingLayer.style.width = `${startWidth}px`;
          expandingLayer.style.height = `${startHeight}px`;
          expandingLayer.style.borderRadius = '20px';
          expandingLayer.style.borderWidth = '1.5px';
          expandingLayer.style.backgroundImage = `url('${nextItem.image}')`;
          expandingLayer.style.opacity = '1';
          expandingLayer.style.display = 'block';

          // Ocultar la tarjeta de la fila
          cardEl.style.opacity = '0';

          void expandingLayer.offsetHeight;

          // Expandir a pantalla completa y deslizar el riel con sincronía exacta
          requestAnimationFrame(() => {
            railTrack.style.transition = `transform ${EXPAND_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1)`;
            railTrack.style.transform = `translateX(-${shiftDistance}px)`;

            expandingLayer.style.transition = `top ${EXPAND_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1), left ${EXPAND_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1), width ${EXPAND_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1), height ${EXPAND_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1), border-radius ${EXPAND_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1), border-width ${EXPAND_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1)`;
            expandingLayer.style.top = '0px';
            expandingLayer.style.left = '0px';
            expandingLayer.style.width = '100%';
            expandingLayer.style.height = '100%';
            expandingLayer.style.borderRadius = '0px';
            expandingLayer.style.borderWidth = '0px';
          });
        }
      }

      // 2. Transición limpia y sin choque de textos:
      // Salida rápida del texto anterior (0-100ms)
      const prevStory = stories[prevIndex];
      const nextStory = stories[targetIndex];

      if (prevStory) {
        prevStory.classList.remove('is-active');
        prevStory.classList.add('is-exiting');
        prevStory.setAttribute('aria-hidden', 'true');
      }

      // Entrada suave del nuevo texto a los 100ms
      setTimeout(() => {
        if (nextStory) {
          nextStory.classList.remove('is-exiting');
          nextStory.classList.add('is-active');
          nextStory.setAttribute('aria-hidden', 'false');
        }
      }, 100);

      // Actualizar contador numérico y segmentos de progreso
      if (counterCurrent) {
        counterCurrent.textContent = String(targetIndex + 1).padStart(2, '0');
      }
      updateProgressSegments();

      // 3. Al terminar la animación (560ms), restaurar visibilidad y estados de la fila
      setTimeout(() => {
        if (expandingLayer) {
          expandingLayer.style.display = 'none';
          expandingLayer.style.opacity = '0';
        }

        stories.forEach((story) => {
          story.classList.remove('is-exiting');
        });

        // Asegurar que todos los nodos de tarjeta tengan opacidad completa y transición CSS limpia
        cardElements.forEach((c) => {
          c.style.transition = '';
          c.style.opacity = '1';
        });

        // Reorganizar de forma ordenada la cola de tarjetas en la fila
        renderRail(currentIndex);

        isAnimating = false;
        startAutoplayTimer();
      }, EXPAND_DURATION + 10);
    }

    function goToNext() {
      if (isAnimating) return;
      const nextIndex = (currentIndex + 1) % totalSlides;
      const firstCard = railTrack ? railTrack.firstElementChild : null;
      animateCardExpansion(nextIndex, firstCard, false);
    }

    function goToPrev() {
      if (isAnimating) return;
      const prevIndex = (currentIndex - 1 + totalSlides) % totalSlides;
      animateCardExpansion(prevIndex, null, true);
    }

    /**
     * Actualizar estado visual de los segmentos de progreso
     */
    function updateProgressSegments() {
      progressSegments.forEach((segment, idx) => {
        const fill = segment.querySelector('.showcase-progress__fill');
        if (idx < currentIndex) {
          segment.classList.add('is-completed');
          segment.classList.remove('is-active');
          if (fill) fill.style.width = '100%';
        } else if (idx === currentIndex) {
          segment.classList.remove('is-completed');
          segment.classList.add('is-active');
          if (fill) fill.style.width = '0%';
        } else {
          segment.classList.remove('is-completed');
          segment.classList.remove('is-active');
          if (fill) fill.style.width = '0%';
        }
      });
    }

    /**
     * Animación suave del indicador de progreso
     */
    function animateProgress(timestamp) {
      if (!slideStartTime) slideStartTime = timestamp;
      const elapsed = timestamp - slideStartTime;
      const progressRatio = Math.min(1, elapsed / SLIDE_DURATION);

      const activeSegment = progressSegments[currentIndex];
      if (activeSegment) {
        const fill = activeSegment.querySelector('.showcase-progress__fill');
        if (fill) {
          fill.style.width = `${progressRatio * 100}%`;
        }
      }

      if (elapsed >= SLIDE_DURATION) {
        goToNext();
      } else if (!isPaused && isSectionInView && !isAnimating) {
        progressAnimFrame = requestAnimationFrame(animateProgress);
      }
    }

    function startAutoplayTimer() {
      stopAutoplayTimer();
      if (!isSectionInView || isPaused || isAnimating) return;

      slideStartTime = performance.now();
      progressAnimFrame = requestAnimationFrame(animateProgress);
    }

    function stopAutoplayTimer() {
      if (progressAnimFrame) {
        cancelAnimationFrame(progressAnimFrame);
        progressAnimFrame = null;
      }
      slideStartTime = 0;
    }

    // Botones de navegación
    if (prevBtn) {
      prevBtn.addEventListener('click', goToPrev);
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', goToNext);
    }

    // Segmentos de la barra de progreso
    progressSegments.forEach((segment, index) => {
      segment.addEventListener('click', () => {
        if (index !== currentIndex && !isAnimating) {
          const isReverse = index < currentIndex;
          animateCardExpansion(index, null, isReverse);
        }
      });
    });

    // Pausar autoplay al interactuar con el mouse
    sectionEl.addEventListener('mouseenter', () => {
      isPaused = true;
      stopAutoplayTimer();
    });

    sectionEl.addEventListener('mouseleave', () => {
      isPaused = false;
      startAutoplayTimer();
    });

    // Navegación con flechas del teclado
    window.addEventListener('keydown', (e) => {
      if (!isSectionInView || isAnimating) return;
      if (e.key === 'ArrowRight') {
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        goToPrev();
      }
    });

    // Soporte táctil y Swipe para móviles
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTime = 0;

    sectionEl.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartTime = Date.now();
        isPaused = true;
        stopAutoplayTimer();
      }
    }, { passive: true });

    sectionEl.addEventListener('touchend', (e) => {
      if (!touchStartX) {
        isPaused = false;
        startAutoplayTimer();
        return;
      }

      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const diffX = touchEndX - touchStartX;
      const diffY = touchEndY - touchStartY;
      const timeTaken = Date.now() - touchStartTime;

      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 40 && timeTaken < 600) {
        if (diffX < 0) {
          goToNext();
        } else {
          goToPrev();
        }
      }

      touchStartX = 0;
      touchStartY = 0;
      isPaused = false;
      startAutoplayTimer();
    }, { passive: true });

    // Observador de intersección para ahorrar recursos cuando está fuera de foco
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            isSectionInView = true;
            startAutoplayTimer();
          } else {
            isSectionInView = false;
            stopAutoplayTimer();
          }
        });
      }, {
        threshold: 0.25
      });

      observer.observe(sectionEl);
    } else {
      isSectionInView = true;
      startAutoplayTimer();
    }

    // Inicializar la fila con las tarjetas 02, 03 y 04 (ya que la 01 es el fondo inicial)
    renderRail(0);
    updateProgressSegments();

    // Exponer API para cambiar de slide desde el menú de navegación
    window.goToCommercialSlide = function(targetIndex) {
      if (typeof targetIndex === 'number' && targetIndex >= 0 && targetIndex < totalSlides) {
        if (targetIndex !== currentIndex) {
          const isReverse = ((currentIndex - targetIndex + totalSlides) % totalSlides === 1);
          animateCardExpansion(targetIndex, null, isReverse);
        }
      }
    };
  }

  /**
   * =========================================================================
   * Barra de Navegación Flotante Inteligente (Smart Floating Glass Pill)
   * - Se oculta al hacer scroll hacia abajo
   * - Reaparece de inmediato al hacer scroll hacia arriba
   * - Dropdown interactivo para Líneas de Comercialización
   * - Control del menú móvil (hamburguesa)
   * - Formulario de Boletín Informativo
   * =========================================================================
   */
  function initSmartNavbar() {
    const navbar = document.getElementById('mainNavBar');
    if (!navbar) return;

    let lastScrollY = window.pageYOffset || document.documentElement.scrollTop;
    const scrollThreshold = 10;
    let isNavHidden = false;

    const dropdown = document.getElementById('navDropdownLineas');
    const dropdownBtn = document.getElementById('navDropdownBtn');
    let dropdownHoverTimeout = null;

    function isDropdownActive() {
      if (!dropdown) return false;
      return dropdown.matches(':hover') || dropdown.classList.contains('is-open');
    }

    // Control de scroll para ocultar/mostrar la barra
    window.addEventListener('scroll', () => {
      const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;
      
      // Si el usuario está interactuando o tiene abierto el dropdown, NO esconder la barra
      if (isDropdownActive()) {
        lastScrollY = currentScrollY;
        return;
      }

      // Si está en la parte superior, siempre visible
      if (currentScrollY < 60) {
        navbar.classList.remove('nav-island-bar--hidden');
        isNavHidden = false;
        lastScrollY = currentScrollY;
        return;
      }

      const diff = currentScrollY - lastScrollY;

      // Scroll hacia abajo -> Ocultar barra
      if (diff > scrollThreshold && !isNavHidden) {
        navbar.classList.add('nav-island-bar--hidden');
        closeMobileNav();
        closeDropdown();
        isNavHidden = true;
      } 
      // Scroll hacia arriba -> Mostrar barra
      else if (diff < -scrollThreshold && isNavHidden) {
        navbar.classList.remove('nav-island-bar--hidden');
        isNavHidden = false;
      }

      lastScrollY = currentScrollY;
    }, { passive: true });

    // Dropdown de Líneas de comercialización
    function closeDropdown() {
      if (dropdown && dropdownBtn) {
        dropdownBtn.setAttribute('aria-expanded', 'false');
        dropdown.classList.remove('is-open');
      }
    }

    if (dropdown && dropdownBtn) {
      // Apertura y permanencia suave por hover con debounce
      dropdown.addEventListener('mouseenter', () => {
        clearTimeout(dropdownHoverTimeout);
        dropdownBtn.setAttribute('aria-expanded', 'true');
        dropdown.classList.add('is-open');
      });

      dropdown.addEventListener('mouseleave', () => {
        dropdownHoverTimeout = setTimeout(() => {
          closeDropdown();
        }, 220); // 220ms de tolerancia para transición al menú
      });

      // Alternar también por clic
      dropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const expanded = dropdownBtn.getAttribute('aria-expanded') === 'true';
        dropdownBtn.setAttribute('aria-expanded', !expanded);
        dropdown.classList.toggle('is-open', !expanded);
      });

      document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target)) {
          closeDropdown();
        }
      });
    }

    // Navegación directa a cada slide de las líneas de comercialización
    document.querySelectorAll('[data-linea-slide]').forEach((link) => {
      link.addEventListener('click', () => {
        const slideIndex = parseInt(link.getAttribute('data-linea-slide'), 10);
        closeDropdown();
        closeMobileNav();

        if (typeof window.goToCommercialSlide === 'function') {
          window.goToCommercialSlide(slideIndex);
        }
      });
    });

    // Menú Hamburguesa para Móvil
    const mobileToggle = document.getElementById('navMobileToggle');
    const mobileDrawer = document.getElementById('navMobileDrawer');

    function closeMobileNav() {
      if (mobileDrawer && mobileToggle) {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.classList.remove('is-active');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      }
    }

    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = mobileDrawer.classList.contains('is-active');
        mobileToggle.setAttribute('aria-expanded', !isOpen);
        mobileDrawer.classList.toggle('is-active', !isOpen);
        mobileDrawer.setAttribute('aria-hidden', isOpen ? 'true' : 'false');
      });

      // Cerrar al hacer clic en cualquier enlace dentro del drawer
      mobileDrawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          closeMobileNav();
        });
      });

      document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target)) {
          closeMobileNav();
        }
      });
    }

    // Manejo de envío del formulario de Boletín
    const boletinForm = document.getElementById('boletinForm');
    const boletinMsg = document.getElementById('boletinMsg');
    if (boletinForm && boletinMsg) {
      boletinForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('boletinEmail');
        const submitBtn = boletinForm.querySelector('button[type="submit"]');
        const email = emailInput ? emailInput.value.trim() : '';
        if (!email) return;

        const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = '<span>Enviando…</span>';
        }

        try {
          await window.fraloSendForm(
            'Fralo Global · Nueva suscripción al Boletín',
            {
              'Tipo de solicitud': 'Suscripción al Boletín Informativo',
              'Correo electrónico': email,
              'Página de origen': window.location.href
            },
            email
          );
          boletinMsg.innerHTML = '<span class="boletin-success">🌿 ¡Gracias por suscribirte! Te mantendremos informado de novedades y cosechas.</span>';
          emailInput.value = '';
        } catch (err) {
          boletinMsg.innerHTML = '<span class="boletin-success" style="color:#b4432a;">No pudimos enviar tu suscripción en este momento. Intenta nuevamente o escríbenos por WhatsApp.</span>';
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
          }
          setTimeout(() => {
            boletinMsg.innerHTML = '';
          }, 7000);
        }
      });
    }
  }

  /* ==========================================================================
     WIDGET FLOTANTE WHATSAPP CON ATLAS (LA MASCOTA DE FRALO)
     ========================================================================== */
  function initAtlasWhatsAppWidget() {
    const bubble = document.getElementById('atlasWaBubble');
    const trigger = document.getElementById('atlasWaTrigger');
    const characterWrap = document.getElementById('atlasCharacterWrap');
    const closeBtn = document.getElementById('atlasWaBubbleClose');
    if (!bubble || !trigger) return;

    let autoHideTimer = null;
    let isBarkingAnimation = false;
    let hasAppeared = false;

    function playBarkAnimation(callback) {
      if (isBarkingAnimation) return;
      isBarkingAnimation = true;
      trigger.classList.add('is-barking');

      // En el milisegundo 420 (cuando Atlas abre el hocico en cuadro 2 para ladrar)
      setTimeout(() => {
        if (typeof callback === 'function') {
          callback();
        }
      }, 420);

      // Finaliza el ciclo y regresa suavemente a la pose atenta
      setTimeout(() => {
        trigger.classList.remove('is-barking');
        isBarkingAnimation = false;
      }, 1050);
    }

    function showBubbleWithBark() {
      playBarkAnimation(() => {
        bubble.classList.add('is-visible');
      });
      clearTimeout(autoHideTimer);
      autoHideTimer = setTimeout(() => {
        bubble.classList.remove('is-visible');
      }, 9500);
    }

    function hideBubble() {
      bubble.classList.remove('is-visible');
      clearTimeout(autoHideTimer);
    }

    function appearWidget() {
      if (hasAppeared) return;
      hasAppeared = true;
      trigger.classList.add('is-appeared');
      // Atlas queda en reposo moviendo alegremente su colita sin desplegar el mensaje automáticamente
    }

    // Atlas y el botón de WhatsApp aparecen a los 4 segundos (4000 ms) de cargar la página
    setTimeout(appearWidget, 4000);

    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        hideBubble();
      });
    }

    // Solo cuando se pasa el cursor sobre Atlas o el botón de WhatsApp ladra y aparece el cuadro de texto
    trigger.addEventListener('mouseenter', () => {
      if (!hasAppeared) {
        appearWidget();
      }
      if (!bubble.classList.contains('is-visible')) {
        showBubbleWithBark();
      } else {
        playBarkAnimation();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Inicializar barra de navegación inmediatamente para disponibilidad de enlaces
    initSmartNavbar();
    // Inicializar widget interactivo de Atlas
    initAtlasWhatsAppWidget();
    const isMobileBoot = window.matchMedia && window.matchMedia('(max-width: 960px)').matches;
    const allAssetUrls = isMobileBoot
      ? [
          'assets/images/hero-pedestal-bg.jpg?v=20261031_09',
          'assets/logos/Sticker Coral.png',
          ...BODEGON_FRUITS.map((f) => f.src)
        ]
      : [
          'assets/images/hero-pedestal-bg.jpg?v=20261031_09',
          'assets/logos/Sticker Coral.png',
          'assets/images/fruits/hoja-1.png',
          'assets/images/fruits/hoja-2.png',
          'assets/images/ramas-arbol-frutal.png',
          'assets/images/caja-fralo-vacia.png?v=20261202_02',
          'assets/images/caja-fralo-front.png?v=20261202_02',
          'assets/logos/Logo completo blanco.png',
          'assets/images/fruits/arbusto-realista.png',
          'assets/images/fruits/bodegon-platano.png?v=20261104_14',
          'assets/images/fruits/pilar-aguacate.png',
          'assets/images/fruits/bodegon-limon.png',
          'assets/images/fruits/pilar-guayaba.png',
          'assets/images/fruits/bodegon-aguacate.png',
          'assets/images/fruits/bodegon-guayaba.png',
          'assets/images/lineas/linea-supermercados.jpg?v=20261104_02',
          'assets/images/lineas/linea-domicilio.jpg?v=20261104_01',
          'assets/images/lineas/linea-exportacion.jpg',
          'assets/images/lineas/linea-liofilizados.jpg?v=20261104_04',
          'assets/images/lineas/linea-agricultores.jpg?v=20261201_01',
          'assets/images/atlas-spritesheet.png?v=20261119_16',
          'assets/images/atlas-tail.png?v=20261119_16',
          ...BODEGON_FRUITS.map((f) => f.src)
        ];

    preloadImages(allAssetUrls).then((loadedImages) => {
      startWelcomeAnimation(loadedImages);
      initCommercialShowcaseSlider();
      initNosotrosScrollAnimation();
      initHarvestAnimation();
      initEsenciaScrollAnimation();
      initMueveSproutAnimation();
      initFrutasShowcase();

      // Año dinámico en el footer
      const yearEl = document.getElementById('currentYear');
      if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
      }
    });
  });
})();
