/* ==========================================================================
   AXIS by PVA — Interactive Application Logic
   Score Calculator · Elements Guide · Ice-Scope Jump Diagrams
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.AXIS_DATA;
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const round2 = (num) => Math.round((num + Number.EPSILON) * 100) / 100;
  const fmt2 = (num) => num.toFixed(2);
  const fmtSigned = (num) => (num >= 0 ? `+${fmt2(num)}` : fmt2(num));

  /* ========================================================================
     1. TAB NAVIGATION
     ======================================================================== */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  function switchTab(tabId) {
    tabBtns.forEach((btn) => {
      const isMatch = btn.dataset.tab === tabId;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });
    tabPanels.forEach((panel) => {
      panel.classList.toggle('active', panel.id === `panel-${tabId}`);
    });
    if (window.location.hash !== `#${tabId}`) {
      history.replaceState(null, '', `#${tabId}`);
    }
    if (tabId === 'diagrams') {
      renderJumpDiagram();
    }
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('brandHome').addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('calculator');
  });

  document.getElementById('btnTryCallsInCalc').addEventListener('click', () => {
    switchTab('calculator');
    document.getElementById('calcCategory').value = 'jump';
    populateElements('jump', 'Lz');
    populateLevels('jump', 'Lz', '3');
    populateCalls('jump', 'Lz');
    document.getElementById('calcCall').value = 'e';
    updateCalculator();
  });

  /* ========================================================================
     2. INTERACTIVE ISU SOV CALCULATOR & PROGRAM SHEET
     ======================================================================== */
  const elCategory = document.getElementById('calcCategory');
  const elElement = document.getElementById('calcElement');
  const elLevel = document.getElementById('calcLevel');
  const elLevelLabel = document.getElementById('calcLevelLabel');
  const elCall = document.getElementById('calcCall');
  const elSecondHalf = document.getElementById('calcSecondHalf');
  const elSecondHalfWrap = document.getElementById('secondHalfWrap');
  const elGoe = document.getElementById('calcGoe');
  const elGoeReadout = document.getElementById('goeReadout');
  const elFall = document.getElementById('calcFall');

  const outCodeChip = document.getElementById('breakdownCodeChip');
  const outBV = document.getElementById('outBV');
  const outBonus = document.getElementById('outBonus');
  const outGOE = document.getElementById('outGOE');
  const outDeduction = document.getElementById('outDeduction');
  const rowDeduction = document.getElementById('rowDeduction');
  const outTES = document.getElementById('outTES');
  const outFormula = document.getElementById('outFormula');
  const outCallNote = document.getElementById('callNote');
  const btnInspectDiagram = document.getElementById('btnInspectDiagram');

  let currentCalcResult = null;
  let programSheet = [];

  const ROT_NAMES = {
    1: 'Single (1)',
    2: 'Double (2)',
    3: 'Triple (3)',
    4: 'Quad (4)'
  };

  const LEVEL_NAMES = {
    B: 'Base (B)',
    1: 'Level 1',
    2: 'Level 2',
    3: 'Level 3',
    4: 'Level 4'
  };

  function populateElements(category, preferredCode) {
    elElement.innerHTML = '';
    let items = [];
    if (category === 'jump') {
      items = DATA.jumps.map((j) => ({ value: j.code, label: j.displayName }));
    } else if (category === 'combo') {
      items = DATA.combos.map((c) => ({ value: c.code, label: `${c.code} — ${c.name}` }));
    } else if (category === 'spin') {
      items = DATA.spins.map((s) => ({ value: s.code, label: s.displayName }));
    } else {
      items = DATA.steps.map((st) => ({ value: st.code, label: st.displayName }));
    }

    items.forEach((item) => {
      const opt = document.createElement('option');
      opt.value = item.value;
      opt.textContent = item.label;
      elElement.appendChild(opt);
    });

    if (preferredCode && items.some((i) => i.value === preferredCode)) {
      elElement.value = preferredCode;
    }
  }

  function populateLevels(category, elementCode, preferredLevel) {
    elLevel.innerHTML = '';
    elLevel.disabled = false;

    if (category === 'jump') {
      elLevelLabel.textContent = 'ROTATION / SPIN LEVEL';
      [1, 2, 3, 4].forEach((r) => {
        const opt = document.createElement('option');
        opt.value = String(r);
        opt.textContent = ROT_NAMES[r];
        elLevel.appendChild(opt);
      });
      elLevel.value = preferredLevel || '3';
    } else if (category === 'combo') {
      elLevelLabel.textContent = 'COMBINATION STRUCTURE';
      const opt = document.createElement('option');
      opt.value = 'combo';
      opt.textContent = 'Preset Combination';
      elLevel.appendChild(opt);
      elLevel.disabled = true;
    } else if (category === 'spin') {
      elLevelLabel.textContent = 'ROTATION / SPIN LEVEL';
      ['B', '1', '2', '3', '4'].forEach((lvl) => {
        const opt = document.createElement('option');
        opt.value = lvl;
        opt.textContent = LEVEL_NAMES[lvl];
        elLevel.appendChild(opt);
      });
      elLevel.value = preferredLevel || '4';
    } else {
      elLevelLabel.textContent = 'SEQUENCE LEVEL';
      if (elementCode === 'ChSq') {
        const opt = document.createElement('option');
        opt.value = '1';
        opt.textContent = 'Level 1 (Fixed BV 3.00)';
        elLevel.appendChild(opt);
        elLevel.disabled = true;
      } else {
        ['B', '1', '2', '3', '4'].forEach((lvl) => {
          const opt = document.createElement('option');
          opt.value = lvl;
          opt.textContent = LEVEL_NAMES[lvl];
          elLevel.appendChild(opt);
        });
        elLevel.value = preferredLevel || '4';
      }
    }
  }

  function populateCalls(category, elementCode) {
    const prevVal = elCall.value;
    elCall.innerHTML = '';

    const calls = [{ value: 'clean', label: 'Clean Execution' }];
    if (category === 'jump') {
      const jumpObj = DATA.jumps.find((j) => j.code === elementCode);
      calls.push(
        { value: 'q', label: 'Quarter Under-rotated (q)' },
        { value: '<', label: 'Under-rotated (< · 80% BV)' },
        { value: '<<', label: 'Downgraded (<< · Lower Rotation BV)' }
      );
      if (jumpObj && jumpObj.edgeSensitive) {
        calls.push(
          { value: '!', label: 'Unclear Edge (!) — Attention' },
          { value: 'e', label: 'Wrong Edge (e · 80% BV)' },
          { value: 'e<', label: 'Wrong Edge + Under-rotated (e< · 60% BV)' }
        );
      }
    } else if (category === 'combo') {
      calls.push(
        { value: 'q', label: 'Quarter on 2nd Jump (q)' },
        { value: '<', label: 'Under-rotated Jump (< · ~85% Combo BV)' }
      );
    } else if (category === 'spin') {
      calls.push({ value: 'V', label: 'Reduced Value (V · 75% BV)' });
    }

    calls.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.value;
      opt.textContent = c.label;
      elCall.appendChild(opt);
    });

    if (calls.some((c) => c.value === prevVal)) {
      elCall.value = prevVal;
    }
  }

  function updateSliderVisual(slider, colorLow, colorMid, colorHigh) {
    const min = Number(slider.min);
    const max = Number(slider.max);
    const val = Number(slider.value);
    const pct = ((val - min) / (max - min)) * 100;

    if (slider.id === 'calcGoe') {
      if (val === 0) {
        slider.style.background = '#dbe8f5';
      } else if (val > 0) {
        slider.style.background = `linear-gradient(to right, #dbe8f5 0%, #dbe8f5 50%, #0284c7 50%, #0d9488 ${pct}%, #dbe8f5 ${pct}%, #dbe8f5 100%)`;
      } else {
        slider.style.background = `linear-gradient(to right, #dbe8f5 0%, #dbe8f5 ${pct}%, #ef4444 ${pct}%, #f97316 50%, #dbe8f5 50%, #dbe8f5 100%)`;
      }
      return;
    }

    slider.style.background = `linear-gradient(to right, ${colorLow} 0%, ${colorHigh} ${pct}%, #dbe8f5 ${pct}%, #dbe8f5 100%)`;
  }

  function updateCalculator() {
    const category = elCategory.value;
    const elementCode = elElement.value;
    const levelVal = elLevel.value;
    const callVal = elCall.value;
    const goe = Number(elGoe.value);
    const hasFall = elFall.checked;

    // Enable/disable second half bonus (only applies to jumps & jump combos)
    const bonusEligible = category === 'jump' || category === 'combo';
    elSecondHalf.disabled = !bonusEligible;
    elSecondHalfWrap.classList.toggle('disabled', !bonusEligible);
    if (!bonusEligible) elSecondHalf.checked = false;
    const isSecondHalf = bonusEligible && elSecondHalf.checked;

    // Toggle "View Jump Diagram" button visibility
    btnInspectDiagram.classList.toggle('hidden', category !== 'jump');

    let baseValue = 0;
    let goeBasis = 0;
    let fixedGoeStep = null;
    let displayCode = '';
    let elementName = '';
    let callNoteText = '';

    if (category === 'jump') {
      const jump = DATA.jumps.find((j) => j.code === elementCode) || DATA.jumps[0];
      const rot = Number(levelVal) || 3;
      const cleanBv = jump.bv[rot];
      const rotLabel = ['', 'Single', 'Double', 'Triple', 'Quad'][rot];
      elementName = `${rotLabel} ${jump.name}`;
      displayCode = `${rot}${jump.code}`;

      if (callVal === 'clean') {
        baseValue = cleanBv;
      } else if (callVal === 'q') {
        baseValue = cleanBv;
        displayCode += 'q';
        callNoteText = 'Quarter call (q): Full Base Value retained; judges typically reduce GOE by -1 to -2.';
      } else if (callVal === '<') {
        baseValue = round2(cleanBv * 0.8);
        displayCode += '<';
        callNoteText = 'Under-rotated (<): Base Value reduced to 80% of clean value under ISU SOV.';
      } else if (callVal === '<<') {
        baseValue = rot > 1 ? jump.bv[rot - 1] : 0;
        displayCode += '<<';
        callNoteText =
          rot > 1
            ? `Downgraded (<<): Scored at ${rot - 1}${jump.code} Base Value (${fmt2(baseValue)}).`
            : 'Downgraded single jump receives 0.00 Base Value.';
      } else if (callVal === '!') {
        baseValue = cleanBv;
        displayCode += '!';
        callNoteText = 'Unclear edge (!): Base Value unchanged; judges apply a minor GOE deduction.';
      } else if (callVal === 'e') {
        baseValue = round2(cleanBv * 0.8);
        displayCode += 'e';
        callNoteText = 'Wrong edge (e): Base Value reduced to 80% and final panel GOE must be negative.';
      } else if (callVal === 'e<') {
        baseValue = round2(cleanBv * 0.6);
        displayCode += 'e<';
        callNoteText = 'Wrong edge + Under-rotated (e<): Base Value reduced to 60% of clean value.';
      }
      goeBasis = baseValue;
    } else if (category === 'combo') {
      const combo = DATA.combos.find((c) => c.code === elementCode) || DATA.combos[0];
      elementName = combo.name;
      displayCode = combo.code;
      if (callVal === '<') {
        baseValue = round2(combo.bv * 0.85);
        displayCode += '<';
        callNoteText = 'Under-rotated jump in combination: Combined Base Value reduced; GOE scales off highest-value jump.';
      } else if (callVal === 'q') {
        baseValue = combo.bv;
        displayCode += 'q';
        callNoteText = 'Quarter call (q) in combination: Full Base Value retained with judge GOE reduction.';
      } else {
        baseValue = combo.bv;
      }
      goeBasis = combo.maxJumpBv;
    } else if (category === 'spin') {
      const spin = DATA.spins.find((s) => s.code === elementCode) || DATA.spins[0];
      const cleanBv = spin.bv[levelVal];
      elementName = `${spin.name} (${LEVEL_NAMES[levelVal]})`;
      displayCode = `${spin.code}${levelVal}`;
      if (callVal === 'V') {
        baseValue = round2(cleanBv * 0.75);
        displayCode += 'V';
        callNoteText = 'Spin V-call: Missing required position/revolutions; Base Value reduced to 75%.';
      } else {
        baseValue = cleanBv;
      }
      goeBasis = baseValue;
    } else {
      const step = DATA.steps.find((st) => st.code === elementCode) || DATA.steps[0];
      const lvlKey = step.code === 'ChSq' ? '1' : levelVal;
      baseValue = step.bv[lvlKey];
      elementName = step.code === 'ChSq' ? step.name : `${step.name} (${LEVEL_NAMES[lvlKey]})`;
      displayCode = `${step.code}${lvlKey}`;
      fixedGoeStep = step.fixedGoeStep;
      goeBasis = baseValue;
    }

    if (isSecondHalf) {
      displayCode += 'x';
    }

    const bonusVal = isSecondHalf ? round2(baseValue * 0.1) : 0;
    const goeAdj = fixedGoeStep !== null ? round2(goe * fixedGoeStep) : round2(goeBasis * 0.1 * goe);
    const dedVal = hasFall ? 1.0 : 0;
    const rawTotal = round2(baseValue + bonusVal + goeAdj - dedVal);
    const totalScore = Math.max(0, rawTotal);

    // Update GOE readout & slider style
    elGoeReadout.textContent = goe > 0 ? `+${goe}` : String(goe);
    elGoeReadout.classList.toggle('pos', goe > 0);
    elGoeReadout.classList.toggle('neg', goe < 0);
    updateSliderVisual(elGoe);

    // Update Breakdown UI
    outCodeChip.textContent = displayCode;
    outBV.textContent = fmt2(baseValue);
    outBonus.textContent = bonusVal > 0 ? `+${fmt2(bonusVal)}` : '0.00';
    outGOE.textContent = fmtSigned(goeAdj);
    outGOE.classList.toggle('pos', goeAdj > 0);
    outGOE.classList.toggle('neg', goeAdj < 0);

    rowDeduction.classList.toggle('hidden', !hasFall);
    outDeduction.textContent = '-1.00';
    outTES.textContent = fmt2(totalScore);

    // Build readable formula string matching reference image
    const parts = [`Base (${fmt2(baseValue)})`];
    if (bonusVal > 0) parts.push(`2nd Half (+${fmt2(bonusVal)})`);
    parts.push(`GOE (${fmt2(goeAdj)})`);
    if (hasFall) parts.push(`Fall (-1.00)`);
    outFormula.textContent = `${displayCode}: ${parts.join(' + ')} = ${fmt2(totalScore)} pts`;

    if (callNoteText) {
      outCallNote.textContent = callNoteText;
      outCallNote.classList.remove('hidden');
    } else {
      outCallNote.classList.add('hidden');
    }

    currentCalcResult = {
      name: isSecondHalf ? `${elementName} (2nd Half)` : elementName,
      code: displayCode,
      bv: baseValue,
      bonus: bonusVal,
      goe,
      goeAdj,
      ded: dedVal,
      total: totalScore
    };
  }

  elCategory.addEventListener('change', () => {
    const cat = elCategory.value;
    populateElements(cat);
    populateLevels(cat, elElement.value);
    populateCalls(cat, elElement.value);
    updateCalculator();
  });

  elElement.addEventListener('change', () => {
    const cat = elCategory.value;
    populateLevels(cat, elElement.value, elLevel.value);
    populateCalls(cat, elElement.value);
    updateCalculator();
  });

  [elLevel, elCall, elSecondHalf, elGoe, elFall].forEach((ctrl) => {
    ctrl.addEventListener('input', updateCalculator);
    ctrl.addEventListener('change', updateCalculator);
  });

  btnInspectDiagram.addEventListener('click', () => {
    if (elCategory.value === 'jump') {
      loadJumpIntoDiagram(elElement.value, Number(elLevel.value) || 3);
      switchTab('diagrams');
    }
  });

  // Program Sheet Builder
  const programTableBody = document.getElementById('programTableBody');
  const emptySheetMsg = document.getElementById('emptySheetMsg');
  const sheetCount = document.getElementById('sheetCount');
  const sheetTotalBV = document.getElementById('sheetTotalBV');
  const sheetTotalGOE = document.getElementById('sheetTotalGOE');
  const sheetTotalTES = document.getElementById('sheetTotalTES');

  function renderProgramSheet() {
    programTableBody.innerHTML = '';
    const hasRows = programSheet.length > 0;
    emptySheetMsg.classList.toggle('hidden', hasRows);

    let sumBV = 0;
    let sumGOE = 0;
    let sumTES = 0;

    programSheet.forEach((item, idx) => {
      sumBV += item.bv + item.bonus;
      sumGOE += item.goeAdj;
      sumTES += item.total;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="mono">${idx + 1}</td>
        <td>${item.name}</td>
        <td class="mono"><span class="code-chip">${item.code}</span></td>
        <td class="mono">${fmt2(item.bv)}</td>
        <td class="mono">${item.bonus > 0 ? '+' + fmt2(item.bonus) : '—'}</td>
        <td class="mono" style="color:${item.goeAdj > 0 ? 'var(--positive)' : item.goeAdj < 0 ? 'var(--negative)' : 'var(--ink-muted)'}">
          ${fmtSigned(item.goeAdj)} (${item.goe >= 0 ? '+' + item.goe : item.goe})
        </td>
        <td class="mono" style="color:var(--teal-score);font-weight:800">${fmt2(item.total)}</td>
        <td><button type="button" class="remove-row-btn" data-index="${idx}" title="Remove element">×</button></td>
      `;
      programTableBody.appendChild(tr);
    });

    sheetCount.textContent = String(programSheet.length);
    sheetTotalBV.textContent = fmt2(round2(sumBV));
    sheetTotalGOE.textContent = fmtSigned(round2(sumGOE));
    sheetTotalTES.textContent = `${fmt2(round2(sumTES))} pts`;
  }

  document.getElementById('btnAddToSheet').addEventListener('click', () => {
    if (!currentCalcResult) return;
    programSheet.push({ ...currentCalcResult });
    renderProgramSheet();
  });

  programTableBody.addEventListener('click', (e) => {
    const btn = e.target.closest('.remove-row-btn');
    if (!btn) return;
    const idx = Number(btn.dataset.index);
    programSheet.splice(idx, 1);
    renderProgramSheet();
  });

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.preset;
      if (DATA.programPresets[key]) {
        programSheet = DATA.programPresets[key].map((item) => ({ ...item }));
        renderProgramSheet();
      }
    });
  });

  document.getElementById('btnClearSheet').addEventListener('click', () => {
    programSheet = [];
    renderProgramSheet();
  });

  /* ========================================================================
     3. ELEMENTS GUIDE (Matching Reference Image 3!)
     ======================================================================== */
  const elementsGrid = document.getElementById('elementsGrid');
  const filterPills = document.querySelectorAll('.filter-pill');
  let activeFilter = 'all-jumps';

  function formatCompactBv(val) {
    return Number.isInteger(val) ? String(val) : String(val);
  }

  function renderElementsGrid() {
    elementsGrid.innerHTML = '';
    let list = [];

    if (activeFilter === 'all-jumps') {
      list = DATA.jumps.map((j) => ({ ...j, category: 'jump' }));
    } else if (activeFilter === 'edge') {
      list = DATA.jumps.filter((j) => j.type === 'edge').map((j) => ({ ...j, category: 'jump' }));
    } else if (activeFilter === 'toe') {
      list = DATA.jumps.filter((j) => j.type === 'toe').map((j) => ({ ...j, category: 'jump' }));
    } else if (activeFilter === 'spins') {
      list = DATA.spins.map((s) => ({ ...s, category: 'spin' }));
    } else if (activeFilter === 'steps') {
      list = DATA.steps.map((st) => ({ ...st, category: 'step' }));
    }

    list.forEach((el) => {
      const card = document.createElement('article');
      card.className = 'element-card';

      const bvKeys = Object.keys(el.bv);
      const isFiveCol = bvKeys.length === 5;

      const bvCellsHtml = bvKeys
        .map((k, i) => {
          const isFeatured = i === bvKeys.length - 1;
          const isTriple = el.category === 'jump' && k === '3';
          const cls = ['bv-cell', isFeatured ? 'featured' : '', isTriple ? 'triple' : ''].filter(Boolean).join(' ');
          const rotLabel = el.category === 'jump' ? k : k === 'B' ? 'B' : `L${k}`;
          return `
            <button type="button" class="${cls}"
              data-cat="${el.category}" data-code="${el.code}" data-lvl="${k}"
              title="Open ${el.name} (${rotLabel}) in Score Calculator">
              <span class="bv-rot">${rotLabel}</span>
              <span class="bv-score">${formatCompactBv(el.bv[k])}</span>
            </button>
          `;
        })
        .join('');

      const diagramActionHtml =
        el.category === 'jump'
          ? `<div class="el-card-footer">
               <button type="button" class="card-link-btn" data-open-diagram="${el.code}">
                 Visualize in Jump Diagram →
               </button>
             </div>`
          : '';

      card.innerHTML = `
        <div>
          <div class="el-card-top">
            <span class="el-type-pill ${el.type}">${el.typeLabel}</span>
            <span class="el-range-tag">${el.rangeLabel}</span>
          </div>
          <h2 class="el-name">${el.name} (${el.code})</h2>
          <div class="el-takeoff">
            <strong>${el.category === 'jump' ? 'Takeoff:' : 'Key Profile:'}</strong>
            <span>${el.takeoff}</span>
          </div>
          <p class="el-desc">${el.description}</p>
        </div>

        <div class="el-bottom-group">
          <div class="el-tip-box">
            <span class="tip-bulb" aria-hidden="true">💡</span>
            <span>${el.tip}</span>
          </div>
          <div class="bv-grid ${isFiveCol ? 'cols-5' : ''}">
            ${bvCellsHtml}
          </div>
          ${diagramActionHtml}
        </div>
      `;

      elementsGrid.appendChild(card);
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      activeFilter = pill.dataset.filter;
      renderElementsGrid();
    });
  });

  elementsGrid.addEventListener('click', (e) => {
    const bvBtn = e.target.closest('.bv-cell');
    if (bvBtn) {
      const { cat, code, lvl } = bvBtn.dataset;
      elCategory.value = cat;
      populateElements(cat, code);
      populateLevels(cat, code, lvl);
      populateCalls(cat, code);
      updateCalculator();
      switchTab('calculator');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const diagBtn = e.target.closest('[data-open-diagram]');
    if (diagBtn) {
      loadJumpIntoDiagram(diagBtn.dataset.openDiagram, 3);
      switchTab('diagrams');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  /* ========================================================================
     4. INTERACTIVE ICE-SCOPE JUMP DIAGRAM (Side Sliders for Height & Length)
     ======================================================================== */
  const diagJumpSelect = document.getElementById('diagJumpSelect');
  const diagRotBtns = document.querySelectorAll('#diagRotButtons .rot-btn');
  const diagJumpBadge = document.getElementById('diagJumpBadge');
  const jumpPresetBar = document.getElementById('jumpPresetBar');

  const sliderHeight = document.getElementById('sliderHeight');
  const sliderLength = document.getElementById('sliderLength');
  const sliderPhase = document.getElementById('sliderPhase');
  const sliderSpeed = document.getElementById('sliderSpeed');

  const valHeightCm = document.getElementById('valHeightCm');
  const valHeightIn = document.getElementById('valHeightIn');
  const valLengthM = document.getElementById('valLengthM');
  const valLengthFt = document.getElementById('valLengthFt');
  const valPhasePct = document.getElementById('valPhasePct');
  const valSpeed = document.getElementById('valSpeed');
  const valAnimDur = document.getElementById('valAnimDur');

  const toggleFullArc = document.getElementById('toggleFullArc');
  const toggleStrobe = document.getElementById('toggleStrobe');
  const toggleVectors = document.getElementById('toggleVectors');

  const btnPlayJump = document.getElementById('btnPlayJump');
  const playBtnIcon = document.getElementById('playBtnIcon');
  const playBtnText = document.getElementById('playBtnText');

  const canvasJumpTypeTag = document.getElementById('canvasJumpTypeTag');
  const canvasJumpHeading = document.getElementById('canvasJumpHeading');
  const diagTakeoffEdge = document.getElementById('diagTakeoffEdge');
  const diagLandingEdge = document.getElementById('diagLandingEdge');
  const diagDescription = document.getElementById('diagDescription');
  const diagTipBox = document.getElementById('diagTipBox');

  const teleAirTime = document.getElementById('teleAirTime');
  const teleHorizSpeed = document.getElementById('teleHorizSpeed');
  const teleVertSpeed = document.getElementById('teleVertSpeed');
  const teleAngle = document.getElementById('teleAngle');
  const teleRpm = document.getElementById('teleRpm');
  const teleRpmNote = document.getElementById('teleRpmNote');

  // SVG Layers
  const svgGridLayer = document.getElementById('svgGridLayer');
  const svgProjectedFill = document.getElementById('svgProjectedFill');
  const svgProjectedPath = document.getElementById('svgProjectedPath');
  const svgCurtainFill = document.getElementById('svgCurtainFill');
  const svgCurtainTicks = document.getElementById('svgCurtainTicks');
  const svgCurtainRidge = document.getElementById('svgCurtainRidge');
  const svgCurtainDropLine = document.getElementById('svgCurtainDropLine');
  const svgStrobeLayer = document.getElementById('svgStrobeLayer');
  const svgGuidesLayer = document.getElementById('svgGuidesLayer');
  const svgMarkersLayer = document.getElementById('svgMarkersLayer');
  const svgSkaterGroup = document.getElementById('svgSkaterGroup');
  const svgSkaterImg = document.getElementById('svgSkaterImg');
  const svgBladeContactDot = document.getElementById('svgBladeContactDot');
  const svgSkaterShadow = document.getElementById('svgSkaterShadow');
  const iceTrackContent = document.getElementById('iceTrackContent');
  const poseSegBtns = document.querySelectorAll('#poseSegments .pose-seg-btn');

  // Preload all 8 jump silhouette images (plus Axel forward takeoff pose) for flicker-free transitions
  [...DATA.jumpPoses, DATA.axelFirstPose].forEach((p) => {
    const img = new Image();
    img.src = p.src;
  });

  // Diagram state (default: 4F matching the broadcast reference image!)
  const diagState = {
    jumpCode: 'F',
    rotations: 4,
    heightCm: 68,
    lengthM: 3.35,
    phase: 0.5, // 0..1 (0.5 = apex -> Pose 5/8)
    speed: 0.4, // 0.25x to 1.00x playback speed
    playing: false,
    rafId: null,
    animStartMs: 0
  };

  // Coordinate mapping constants for SVG viewBox (820 x 435)
  const PLOT = {
    xStart: 108, // Takeoff at 0.0 m
    xEnd: 762, // 4.5 m max horizontal scale
    maxLengthM: 4.5,
    yIce: 348, // 0 cm ice level
    pxPerCm: 1.66 // 100 cm => y = 182 (headroom for tallest 152px silhouette)
  };

  function getPoseBox(pose, bladeX, bladeY) {
    const h = pose.displayH;
    const w = h * (pose.naturalW / pose.naturalH);
    return {
      w,
      h,
      x: bladeX - pose.anchorX * w,
      y: bladeY - pose.anchorY * h
    };
  }

  function getPosesForJump(jumpCode) {
    if (jumpCode === 'A') {
      return [DATA.axelFirstPose, ...DATA.jumpPoses.slice(1)];
    }
    return DATA.jumpPoses;
  }

  function getPoseForPhase(phase, poses) {
    const idx = Math.min(poses.length - 1, Math.max(0, Math.floor(phase * poses.length)));
    return poses[idx];
  }

  const mapX = (meters) => PLOT.xStart + (meters / PLOT.maxLengthM) * (PLOT.xEnd - PLOT.xStart);
  const mapY = (cm) => PLOT.yIce - cm * PLOT.pxPerCm;

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  }

  function buildStaticGrid() {
    svgGridLayer.innerHTML = '';

    // Horizontal height grid lines: 0, 20, 40, 60, 80, 100 cm
    for (let cm = 0; cm <= 100; cm += 20) {
      const y = mapY(cm);
      if (cm > 0) {
        svgGridLayer.appendChild(
          createSvgEl('line', {
            x1: 64,
            y1: y,
            x2: 794,
            y2: y,
            stroke: '#D2E4F3',
            'stroke-width': 1,
            'stroke-dasharray': '4 4'
          })
        );
      }
      const lbl = createSvgEl('text', {
        x: 56,
        y: y + 4,
        'text-anchor': 'end',
        class: 'svg-tick-label'
      });
      lbl.textContent = `${cm}`;
      svgGridLayer.appendChild(lbl);
    }

    // Vertical distance grid lines: 0.0 to 4.5 m
    for (let m = 0; m <= 4.5; m += 0.5) {
      const x = mapX(m);
      const isMajor = Math.abs(m - Math.round(m)) < 0.01;
      svgGridLayer.appendChild(
        createSvgEl('line', {
          x1: x,
          y1: 20,
          x2: x,
          y2: PLOT.yIce,
          stroke: isMajor ? '#D2E4F3' : '#E3EFF9',
          'stroke-width': 1,
          'stroke-dasharray': isMajor ? '4 4' : '2 5'
        })
      );
      if (isMajor || m === 4.5) {
        const lbl = createSvgEl('text', {
          x,
          y: 400,
          'text-anchor': 'middle',
          class: 'svg-tick-label'
        });
        lbl.textContent = `${m.toFixed(1)}m`;
        svgGridLayer.appendChild(lbl);
      }
    }
  }

  function buildPresetButtons() {
    jumpPresetBar.innerHTML = '';
    DATA.jumpPresets.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-pill';
      btn.textContent = p.label;
      btn.dataset.jump = p.jump;
      btn.dataset.rot = String(p.rot);
      btn.addEventListener('click', () => {
        loadJumpIntoDiagram(p.jump, p.rot);
      });
      jumpPresetBar.appendChild(btn);
    });
  }

  function syncPresetHighlight() {
    jumpPresetBar.querySelectorAll('.preset-pill').forEach((btn) => {
      const match = btn.dataset.jump === diagState.jumpCode && Number(btn.dataset.rot) === diagState.rotations;
      btn.classList.toggle('active', match);
    });
  }

  function loadJumpIntoDiagram(jumpCode, rotations) {
    stopJumpAnimation();
    const jump = DATA.jumps.find((j) => j.code === jumpCode) || DATA.jumps[0];
    const rot = Math.min(4, Math.max(1, rotations));
    const bio = jump.biomechanics[rot];

    diagState.jumpCode = jump.code;
    diagState.rotations = rot;
    diagState.heightCm = bio.heightCm;
    diagState.lengthM = bio.lengthM;
    diagState.phase = 0.5;

    diagJumpSelect.value = jump.code;
    diagRotBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.rot) === rot));
    sliderHeight.value = String(bio.heightCm);
    sliderLength.value = String(bio.lengthM);
    sliderPhase.value = '50';

    renderJumpDiagram();
  }

  function renderIceTrack(jump) {
    iceTrackContent.innerHTML = '';
    const t = jump.iceTrack;

    // Entry blade curve
    iceTrackContent.appendChild(
      createSvgEl('path', {
        d: t.entryPath,
        fill: 'none',
        stroke: '#6185B4',
        'stroke-width': 3.2,
        'stroke-linecap': 'round'
      })
    );

    // Airborne dashed line
    iceTrackContent.appendChild(
      createSvgEl('path', {
        d: t.airPath,
        fill: 'none',
        stroke: '#7C3AED',
        'stroke-width': 2.5,
        'stroke-dasharray': '6 5'
      })
    );

    // Landing curve
    iceTrackContent.appendChild(
      createSvgEl('path', {
        d: t.landingPath,
        fill: 'none',
        stroke: '#0D9488',
        'stroke-width': 3.2,
        'stroke-linecap': 'round'
      })
    );

    // Takeoff point (or Toe Pick burst!)
    if (t.toePick) {
      iceTrackContent.appendChild(
        createSvgEl('circle', {
          cx: t.toePick.x,
          cy: t.toePick.y,
          r: 7,
          fill: '#EDE9FE',
          stroke: '#7C3AED',
          'stroke-width': 2
        })
      );
      iceTrackContent.appendChild(
        createSvgEl('circle', {
          cx: t.toePick.x,
          cy: t.toePick.y,
          r: 2.5,
          fill: '#7C3AED'
        })
      );
      const pickTxt = createSvgEl('text', {
        x: t.toePick.x,
        y: t.toePick.y + 22,
        'text-anchor': 'middle',
        fill: '#6D28D9',
        'font-size': 10,
        'font-weight': 700,
        'font-family': 'JetBrains Mono, monospace'
      });
      pickTxt.textContent = 'TOE PICK';
      iceTrackContent.appendChild(pickTxt);
    } else {
      iceTrackContent.appendChild(
        createSvgEl('circle', {
          cx: 128,
          cy: 67,
          r: 5,
          fill: '#0284C7',
          stroke: '#FFFFFF',
          'stroke-width': 2
        })
      );
    }

    // Landing dot
    iceTrackContent.appendChild(
      createSvgEl('circle', {
        cx: 252,
        cy: 68,
        r: 5,
        fill: '#0D9488',
        stroke: '#FFFFFF',
        'stroke-width': 2
      })
    );

    // Labels
    const lblEntry = createSvgEl('text', {
      x: 24,
      y: 26,
      fill: '#446796',
      'font-size': 10,
      'font-weight': 700,
      'font-family': 'Plus Jakarta Sans, sans-serif'
    });
    lblEntry.textContent = t.entryLabel;
    iceTrackContent.appendChild(lblEntry);

    const lblAir = createSvgEl('text', {
      x: 192,
      y: 34,
      'text-anchor': 'middle',
      fill: '#7C3AED',
      'font-size': 10,
      'font-weight': 700,
      'font-family': 'JetBrains Mono, monospace'
    });
    lblAir.textContent = 'IN AIR';
    iceTrackContent.appendChild(lblAir);

    const lblLand = createSvgEl('text', {
      x: 340,
      y: 136,
      'text-anchor': 'end',
      fill: '#0F766E',
      'font-size': 10,
      'font-weight': 700,
      'font-family': 'Plus Jakarta Sans, sans-serif'
    });
    lblLand.textContent = t.landingLabel;
    iceTrackContent.appendChild(lblLand);
  }

  function renderJumpDiagram() {
    const jump = DATA.jumps.find((j) => j.code === diagState.jumpCode) || DATA.jumps[0];
    const H_cm = diagState.heightCm;
    const H_m = H_cm / 100;
    const L_m = diagState.lengthM;
    const phase = diagState.phase; // 0..1

    const rotWord = ['', 'Single', 'Double', 'Triple', 'Quad'][diagState.rotations];
    const code = `${diagState.rotations}${jump.code}`;

    // Header & sidebar text updates
    diagJumpBadge.textContent = `${code} · ${rotWord} ${jump.name}`;
    canvasJumpTypeTag.textContent = jump.typeLabel;
    canvasJumpTypeTag.className = `canvas-tag ${jump.type === 'edge' ? 'edge' : ''}`;
    canvasJumpHeading.textContent = `${rotWord} ${jump.name} (${code}) — Ice-Scope Trajectory`;

    diagTakeoffEdge.textContent = `Takeoff: ${jump.takeoffShort}`;
    diagLandingEdge.textContent = `Landing: ${jump.landingShort}`;
    diagDescription.textContent = jump.description;
    diagTipBox.textContent = `💡 ${jump.tip}`;

    // Side control value readouts
    valHeightCm.textContent = `${H_cm} cm`;
    valHeightIn.textContent = `${(H_cm / 2.54).toFixed(1)} in`;
    valLengthM.textContent = `${L_m.toFixed(2)} m`;
    valLengthFt.textContent = `${(L_m * 3.28084).toFixed(1)} ft`;

    const poses = getPosesForJump(jump.code);
    const activePose = getPoseForPhase(phase, poses);
    valPhasePct.textContent = `${activePose.fraction} · ${activePose.label}`;
    poseSegBtns.forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.seg) === activePose.index);
    });

    updateSliderVisual(sliderHeight, '#6366f1', '#7c3aed', '#8b46b5');
    updateSliderVisual(sliderLength, '#38bdf8', '#0284c7', '#0a5272');
    updateSliderVisual(sliderPhase, '#6185b4', '#446796', '#0a5272');
    updateSliderVisual(sliderSpeed, '#14b8a6', '#0d9488', '#0f766e');
    syncPresetHighlight();

    // Projectile Physics (g = 9.81 m/s^2)
    const g = 9.81;
    const airTime = 2 * Math.sqrt((2 * H_m) / g);
    valSpeed.textContent = `${diagState.speed.toFixed(2)}×`;
    valAnimDur.textContent = `${(airTime / diagState.speed).toFixed(2)} s`;
    const vx = L_m / airTime;
    const vy = Math.sqrt(2 * g * H_m);
    const angleDeg = (Math.atan2(vy, vx) * 180) / Math.PI;
    const totalRevs = diagState.rotations + (jump.extraHalfRev ? 0.5 : 0);
    const revPerSec = totalRevs / airTime;
    const rpm = Math.round(revPerSec * 60);

    teleAirTime.textContent = `${airTime.toFixed(2)} s`;
    teleHorizSpeed.textContent = `${vx.toFixed(2)} m/s`;
    teleVertSpeed.textContent = `${vy.toFixed(2)} m/s`;
    teleAngle.textContent = `${angleDeg.toFixed(1)}°`;
    teleRpm.textContent = `${revPerSec.toFixed(2)} rev/s`;
    teleRpmNote.textContent = `${totalRevs.toFixed(1)} revs · ${rpm} RPM`;

    // Helper: parabolic height at u in [0, 1] => y_cm(u) = 4 * H_cm * u * (1 - u)
    const paraYcm = (u) => 4 * H_cm * u * (1 - u);
    const x0 = mapX(0);
    const xEnd = mapX(L_m);
    const xApex = mapX(L_m / 2);
    const yApex = mapY(H_cm);

    // 1. Full projected dashed parabola (takeoff -> landing)
    const totalSteps = 48;
    let fullPts = [];
    for (let i = 0; i <= totalSteps; i++) {
      const u = i / totalSteps;
      fullPts.push({ x: mapX(u * L_m), y: mapY(paraYcm(u)) });
    }
    const fullLineD = fullPts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const fullFillD = `${fullLineD} L ${xEnd.toFixed(1)} ${PLOT.yIce} L ${x0.toFixed(1)} ${PLOT.yIce} Z`;

    if (toggleFullArc.checked) {
      svgProjectedPath.setAttribute('d', fullLineD);
      svgProjectedFill.setAttribute('d', fullFillD);
    } else {
      svgProjectedPath.setAttribute('d', '');
      svgProjectedFill.setAttribute('d', '');
    }

    // 2. Broadcast Ice-Scope Curtain (from u=0 up to active phase u=phase)
    const activeU = Math.max(0.02, phase);
    const curtainSteps = Math.max(8, Math.round(activeU * 44));
    const curtainPts = [];
    for (let i = 0; i <= curtainSteps; i++) {
      const u = (i / curtainSteps) * activeU;
      curtainPts.push({ x: mapX(u * L_m), y: mapY(paraYcm(u)) });
    }
    const lastPt = curtainPts[curtainPts.length - 1];
    const ridgeD = curtainPts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const curtainFillD = `${ridgeD} L ${lastPt.x.toFixed(1)} ${PLOT.yIce} L ${x0.toFixed(1)} ${PLOT.yIce} Z`;

    svgCurtainRidge.setAttribute('d', ridgeD);
    svgCurtainFill.setAttribute('d', curtainFillD);
    svgCurtainDropLine.setAttribute('x1', lastPt.x.toFixed(1));
    svgCurtainDropLine.setAttribute('y1', lastPt.y.toFixed(1));
    svgCurtainDropLine.setAttribute('x2', lastPt.x.toFixed(1));
    svgCurtainDropLine.setAttribute('y2', String(PLOT.yIce));

    // Broadcast tick marks along the top edge of the shaded curtain (just like reference image!)
    svgCurtainTicks.innerHTML = '';
    const tickCount = Math.max(4, Math.round(activeU * 20));
    for (let i = 1; i < tickCount; i++) {
      const u = (i / tickCount) * activeU;
      const tx = mapX(u * L_m);
      const ty = mapY(paraYcm(u));
      svgCurtainTicks.appendChild(
        createSvgEl('line', {
          x1: tx.toFixed(1),
          y1: ty.toFixed(1),
          x2: tx.toFixed(1),
          y2: Math.min(PLOT.yIce, ty + 8).toFixed(1),
          stroke: '#FFFFFF',
          'stroke-width': 1.5,
          'stroke-opacity': 0.72
        })
      );
    }

    // 3. Stroboscope Ghost Skaters (full 8-position sequence along the parabola, blade-anchored!)
    svgStrobeLayer.innerHTML = '';
    if (toggleStrobe.checked) {
      poses.forEach((pose, idx) => {
        if (idx === activePose.index) return;
        const gu = (idx + 0.5) / poses.length;
        const gx = mapX(gu * L_m);
        const gy = mapY(paraYcm(gu));
        const box = getPoseBox(pose, gx, gy);
        const gEl = createSvgEl('g', { opacity: 0.17 });
        gEl.appendChild(
          createSvgEl('image', {
            href: pose.src,
            x: box.x.toFixed(1),
            y: box.y.toFixed(1),
            width: box.w.toFixed(1),
            height: box.h.toFixed(1),
            preserveAspectRatio: 'xMidYMid meet'
          })
        );
        svgStrobeLayer.appendChild(gEl);
      });
    }

    // 4. Active Skater Silhouette positioned so the EXACT edge of the skate blade touches (skX, skY)!
    const skX = mapX(phase * L_m);
    const skY = mapY(paraYcm(phase));
    const activeBox = getPoseBox(activePose, skX, skY);
    if (svgSkaterImg.getAttribute('href') !== activePose.src) {
      svgSkaterImg.setAttribute('href', activePose.src);
    }
    svgSkaterImg.setAttribute('width', activeBox.w.toFixed(1));
    svgSkaterImg.setAttribute('height', activeBox.h.toFixed(1));
    svgSkaterGroup.setAttribute(
      'transform',
      `translate(${activeBox.x.toFixed(1)}, ${activeBox.y.toFixed(1)})`
    );

    // Exact blade contact point dot on the curve
    svgBladeContactDot.setAttribute('cx', skX.toFixed(1));
    svgBladeContactDot.setAttribute('cy', skY.toFixed(1));

    // Dynamic shadow on ice directly beneath the blade x-coordinate (softens as height grows)
    const curHeightRatio = paraYcm(phase) / 100;
    const shadowRx = Math.max(12, 26 - curHeightRatio * 10);
    const shadowOp = Math.max(0.08, 0.28 - curHeightRatio * 0.16);
    svgSkaterShadow.setAttribute('cx', skX.toFixed(1));
    svgSkaterShadow.setAttribute('cy', String(PLOT.yIce + 4));
    svgSkaterShadow.setAttribute('rx', shadowRx.toFixed(1));
    svgSkaterShadow.setAttribute('opacity', shadowOp.toFixed(2));

    // 5. Dimension Guides (Max Height vertical arrow & Jump Length horizontal arrow)
    svgGuidesLayer.innerHTML = '';
    if (toggleVectors.checked) {
      // Vertical Maximum Height guide at Apex
      const guideX = xApex + (Math.abs(phase - 0.5) < 0.08 ? 42 : 0);
      svgGuidesLayer.appendChild(
        createSvgEl('line', {
          x1: xApex.toFixed(1),
          y1: yApex.toFixed(1),
          x2: guideX.toFixed(1),
          y2: yApex.toFixed(1),
          stroke: '#7C3AED',
          'stroke-width': 1.4,
          'stroke-dasharray': '4 3'
        })
      );
      svgGuidesLayer.appendChild(
        createSvgEl('line', {
          x1: guideX.toFixed(1),
          y1: (yApex + 5).toFixed(1),
          x2: guideX.toFixed(1),
          y2: (PLOT.yIce - 5).toFixed(1),
          stroke: '#7C3AED',
          'stroke-width': 1.8,
          'marker-start': 'url(#arrowVioletStart)',
          'marker-end': 'url(#arrowVioletEnd)'
        })
      );

      // Height badge pill
      const hPillY = (yApex + PLOT.yIce) / 2 - 11;
      const hPillX = Math.min(694, guideX + 8);
      svgGuidesLayer.appendChild(
        createSvgEl('rect', {
          x: hPillX.toFixed(1),
          y: hPillY.toFixed(1),
          width: 96,
          height: 22,
          rx: 6,
          fill: '#F5F3FF',
          stroke: '#C4B5FD',
          'stroke-width': 1.2
        })
      );
      const hTxt = createSvgEl('text', {
        x: (hPillX + 48).toFixed(1),
        y: (hPillY + 14.5).toFixed(1),
        'text-anchor': 'middle',
        fill: '#5B21B6',
        'font-size': 11,
        'font-weight': 800,
        'font-family': 'JetBrains Mono, monospace'
      });
      hTxt.textContent = `MAX ${H_cm} cm`;
      svgGuidesLayer.appendChild(hTxt);

      // Horizontal Jump Length arrow below ice surface
      const dimY = PLOT.yIce + 19;
      svgGuidesLayer.appendChild(
        createSvgEl('line', {
          x1: (x0 + 5).toFixed(1),
          y1: dimY,
          x2: (xEnd - 5).toFixed(1),
          y2: dimY,
          stroke: '#0E5A7A',
          'stroke-width': 2,
          'marker-start': 'url(#arrowBlueStart)',
          'marker-end': 'url(#arrowBlueEnd)'
        })
      );
      const lenPillX = (x0 + xEnd) / 2 - 54;
      svgGuidesLayer.appendChild(
        createSvgEl('rect', {
          x: lenPillX.toFixed(1),
          y: dimY - 11,
          width: 108,
          height: 21,
          rx: 6,
          fill: '#E0F2FE',
          stroke: '#7DD3FC',
          'stroke-width': 1.2
        })
      );
      const lTxt = createSvgEl('text', {
        x: ((x0 + xEnd) / 2).toFixed(1),
        y: dimY + 3.5,
        'text-anchor': 'middle',
        fill: '#0A5272',
        'font-size': 11,
        'font-weight': 800,
        'font-family': 'JetBrains Mono, monospace'
      });
      lTxt.textContent = `LENGTH ${L_m.toFixed(2)} m`;
      svgGuidesLayer.appendChild(lTxt);
    }

    // 6. Takeoff & Landing Markers
    svgMarkersLayer.innerHTML = '';
    const markers = [
      { x: x0, label: 'TAKEOFF', color: '#0284C7' },
      { x: xEnd, label: 'LANDING', color: '#0D9488' }
    ];
    markers.forEach((m) => {
      svgMarkersLayer.appendChild(
        createSvgEl('circle', {
          cx: m.x.toFixed(1),
          cy: PLOT.yIce,
          r: 5.5,
          fill: m.color,
          stroke: '#FFFFFF',
          'stroke-width': 2
        })
      );
      const lbl = createSvgEl('text', {
        x: m.x.toFixed(1),
        y: PLOT.yIce - 11,
        'text-anchor': 'middle',
        fill: m.color,
        'font-size': 9.5,
        'font-weight': 800,
        'font-family': 'JetBrains Mono, monospace'
      });
      lbl.textContent = m.label;
      svgMarkersLayer.appendChild(lbl);
    });

    // Update top-down ice pattern companion diagram
    renderIceTrack(jump);
  }

  // Side control bar listeners
  diagJumpSelect.addEventListener('change', () => {
    loadJumpIntoDiagram(diagJumpSelect.value, diagState.rotations);
  });

  diagRotBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      loadJumpIntoDiagram(diagState.jumpCode, Number(btn.dataset.rot));
    });
  });

  sliderHeight.addEventListener('input', () => {
    diagState.heightCm = Number(sliderHeight.value);
    renderJumpDiagram();
  });

  sliderLength.addEventListener('input', () => {
    diagState.lengthM = Number(sliderLength.value);
    renderJumpDiagram();
  });

  sliderPhase.addEventListener('input', () => {
    stopJumpAnimation();
    diagState.phase = Number(sliderPhase.value) / 100;
    renderJumpDiagram();
  });

  poseSegBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      stopJumpAnimation();
      const seg = Number(btn.dataset.seg);
      diagState.phase = (seg + 0.5) / DATA.jumpPoses.length;
      sliderPhase.value = (diagState.phase * 100).toFixed(1);
      renderJumpDiagram();
    });
  });

  // Stepper +/- buttons for fine adjustment
  document.getElementById('btnHeightDown').addEventListener('click', () => {
    diagState.heightCm = Math.max(20, diagState.heightCm - 2);
    sliderHeight.value = String(diagState.heightCm);
    renderJumpDiagram();
  });
  document.getElementById('btnHeightUp').addEventListener('click', () => {
    diagState.heightCm = Math.min(100, diagState.heightCm + 2);
    sliderHeight.value = String(diagState.heightCm);
    renderJumpDiagram();
  });
  document.getElementById('btnLengthDown').addEventListener('click', () => {
    diagState.lengthM = Math.max(1.0, round2(diagState.lengthM - 0.1));
    sliderLength.value = String(diagState.lengthM);
    renderJumpDiagram();
  });
  document.getElementById('btnLengthUp').addEventListener('click', () => {
    diagState.lengthM = Math.min(4.5, round2(diagState.lengthM + 0.1));
    sliderLength.value = String(diagState.lengthM);
    renderJumpDiagram();
  });

  [toggleFullArc, toggleStrobe, toggleVectors].forEach((cb) => {
    cb.addEventListener('change', renderJumpDiagram);
  });

  // Animation Playback Loop
  function stopJumpAnimation() {
    if (diagState.rafId) {
      cancelAnimationFrame(diagState.rafId);
      diagState.rafId = null;
    }
    diagState.playing = false;
    playBtnIcon.textContent = '▶';
    playBtnText.textContent = 'Animate Jump';
  }

  function startJumpAnimation() {
    diagState.playing = true;
    playBtnIcon.textContent = '⏸';
    playBtnText.textContent = 'Pause';

    const airTimeSec = 2 * Math.sqrt((2 * (diagState.heightCm / 100)) / 9.81);
    const durationMs = (airTimeSec / diagState.speed) * 1000;
    const startPhase = diagState.phase >= 0.99 ? 0 : diagState.phase;
    diagState.animStartMs = performance.now() - startPhase * durationMs;

    function tick(now) {
      if (!diagState.playing) return;
      const elapsed = now - diagState.animStartMs;
      const p = Math.min(1, elapsed / durationMs);
      diagState.phase = p;
      sliderPhase.value = (p * 100).toFixed(1);
      renderJumpDiagram();

      if (p < 1) {
        diagState.rafId = requestAnimationFrame(tick);
      } else {
        stopJumpAnimation();
      }
    }

    diagState.rafId = requestAnimationFrame(tick);
  }

  btnPlayJump.addEventListener('click', () => {
    if (diagState.playing) {
      stopJumpAnimation();
    } else {
      startJumpAnimation();
    }
  });

  sliderSpeed.addEventListener('input', () => {
    diagState.speed = Number(sliderSpeed.value);
    renderJumpDiagram();
    if (diagState.playing) {
      stopJumpAnimation();
      startJumpAnimation();
    }
  });

  /* ========================================================================
     5. INITIALIZATION
     ======================================================================== */
  function init() {
    // Initialize Calculator to 3A (8.00 pts) matching Reference Image 2
    populateElements('jump', 'A');
    populateLevels('jump', 'A', '3');
    populateCalls('jump', 'A');
    updateCalculator();
    renderProgramSheet();

    // Initialize Elements Library
    renderElementsGrid();

    // Initialize Jump Diagram (default 4F broadcast style!)
    buildStaticGrid();
    buildPresetButtons();
    loadJumpIntoDiagram('F', 4);

    // Honor URL hash if present
    const hashTab = window.location.hash.replace('#', '');
    if (['calculator', 'elements', 'diagrams', 'scoring'].includes(hashTab)) {
      switchTab(hashTab);
    }
  }

  init();
})();
