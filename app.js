/* Reforma Hub — Static Local-First App (GitHub Pages ready, zero backend) */
(() => {
  "use strict";

  const STORAGE_KEY = "reforma_hub_state_v1";
  const THEME_KEY = "reforma_hub_theme";
  const GH_CONFIG_KEY = "reforma_hub_gh_sync_config_v1";
  const VIEW_KEY = "reforma_hub_task_view";

  const CATEGORIES = [
    "Demolição",
    "Alvenaria",
    "Elétrica",
    "Hidráulica",
    "Impermeabilização",
    "Revestimento",
    "Gesso / Forro",
    "Pintura",
    "Esquadrias",
    "Marcenaria",
    "Acabamento",
    "Outros"
  ];

  const STATUS_META = {
    pendente: { label: "Pendente", color: "var(--slate)", barClass: "slate" },
    em_andamento: { label: "Em andamento", color: "var(--amber)", barClass: "amber" },
    pausado: { label: "Pausado", color: "var(--danger)", barClass: "danger" },
    concluido: { label: "Concluído", color: "var(--sage)", barClass: "sage" }
  };

  const PRIORITY_META = {
    alta: { label: "Alta", rank: 0 },
    media: { label: "Média", rank: 1 },
    baixa: { label: "Baixa", rank: 2 }
  };

  const PAYMENT_META = {
    em_aberto: { label: "Em aberto" },
    cotado: { label: "Cotado" },
    aprovado: { label: "Aprovado" },
    pago: { label: "Pago" }
  };

  const EMBEDDED_SEED = {
  "schema_version": 1,
  "app_title": "Reforma Hub",
  "updated_at": "2026-12-27T13:30:00-03:00",
  "projects": [
    {
      "id": "proj-pirapora",
      "name": "Casa Pirapora",
      "description": "Reforma geral das duas unidades (Casa da Frente e Casa dos Fundos).",
      "budget_cap": 145000,
      "created_at": "2026-09-01T10:00:00-03:00"
    },
    {
      "id": "proj-bh",
      "name": "Casa BH",
      "description": "Revitalização e acabamento do apartamento em Belo Horizonte.",
      "budget_cap": 90000,
      "created_at": "2026-10-05T09:00:00-03:00"
    }
  ],
  "areas": [
    {
      "id": "area-pir-frente",
      "project_id": "proj-pirapora",
      "name": "Casa da Frente"
    },
    {
      "id": "area-pir-fundos",
      "project_id": "proj-pirapora",
      "name": "Casa dos Fundos"
    },
    {
      "id": "area-bh-apto",
      "project_id": "proj-bh",
      "name": "Apartamento"
    }
  ],
  "tasks": [
    {
      "id": "task-101",
      "project_id": "proj-pirapora",
      "area_id": "area-pir-frente",
      "title": "Demolição de revestimento antigo da cozinha e retirada de entulho",
      "category": "Demolição",
      "status": "concluido",
      "priority": "alta",
      "supplier": "Equipe Marcos Obra",
      "supplier_phone": "",
      "estimated_cost": 4800,
      "actual_cost": 4650,
      "payment_status": "pago",
      "due_date": "2026-11-12",
      "progress": 100,
      "notes": "Incluiu caçamba estacionária de 5 m³ e descarte em local licenciado.",
      "updated_at": "2026-11-14T17:20:00-03:00",
      "version": 2
    },
    {
      "id": "task-102",
      "project_id": "proj-pirapora",
      "area_id": "area-pir-frente",
      "title": "Adequação de pontos hidráulicos e registro geral da cozinha",
      "category": "Hidráulica",
      "status": "concluido",
      "priority": "alta",
      "supplier": "HidroVale Instalações",
      "supplier_phone": "",
      "estimated_cost": 6200,
      "actual_cost": 6480,
      "payment_status": "pago",
      "due_date": "2026-11-28",
      "progress": 100,
      "notes": "Trocado ramal de água fria para PPR e testado sob pressão.",
      "updated_at": "2026-11-29T16:10:00-03:00",
      "version": 2
    },
    {
      "id": "task-103",
      "project_id": "proj-pirapora",
      "area_id": "area-pir-frente",
      "title": "Revisão do quadro elétrico, disjuntores DR e novos circuitos",
      "category": "Elétrica",
      "status": "em_andamento",
      "priority": "alta",
      "supplier": "Carlos Eletricista",
      "supplier_phone": "",
      "estimated_cost": 11500,
      "actual_cost": 6900,
      "payment_status": "aprovado",
      "due_date": "2027-01-12",
      "progress": 60,
      "notes": "Aguardando passagem dos circuitos 220V para ar-condicionado dos quartos.",
      "updated_at": "2026-12-20T11:40:00-03:00",
      "version": 3
    },
    {
      "id": "task-104",
      "project_id": "proj-pirapora",
      "area_id": "area-pir-frente",
      "title": "Contrapiso e assentamento de porcelanato acetinado (82 m²)",
      "category": "Revestimento",
      "status": "pendente",
      "priority": "media",
      "supplier": "Acabamentos Norte",
      "supplier_phone": "",
      "estimated_cost": 22400,
      "actual_cost": 0,
      "payment_status": "cotado",
      "due_date": "2027-02-02",
      "progress": 0,
      "notes": "Porcelanato já selecionado; confirmar metragem com +10% de perda antes do pedido.",
      "updated_at": "2026-12-18T15:05:00-03:00",
      "version": 1
    },
    {
      "id": "task-105",
      "project_id": "proj-pirapora",
      "area_id": "area-pir-frente",
      "title": "Pintura externa da fachada e esquadrias metálicas",
      "category": "Pintura",
      "status": "pendente",
      "priority": "baixa",
      "supplier": "Pinturas Horizonte",
      "supplier_phone": "",
      "estimated_cost": 9800,
      "actual_cost": 0,
      "payment_status": "em_aberto",
      "due_date": "2027-02-25",
      "progress": 0,
      "notes": "Executar apenas após conclusão de esquadrias e calhas.",
      "updated_at": "2026-12-10T09:30:00-03:00",
      "version": 1
    },
    {
      "id": "task-106",
      "project_id": "proj-pirapora",
      "area_id": "area-pir-fundos",
      "title": "Alvenaria de fechamento da área gourmet e lavanderia",
      "category": "Alvenaria",
      "status": "concluido",
      "priority": "alta",
      "supplier": "Equipe Marcos Obra",
      "supplier_phone": "",
      "estimated_cost": 16500,
      "actual_cost": 15900,
      "payment_status": "pago",
      "due_date": "2026-12-05",
      "progress": 100,
      "notes": "Vãos de esquadria conferidos em prumo e esquadro.",
      "updated_at": "2026-12-06T18:00:00-03:00",
      "version": 2
    },
    {
      "id": "task-107",
      "project_id": "proj-pirapora",
      "area_id": "area-pir-fundos",
      "title": "Impermeabilização da laje e calhas da cobertura",
      "category": "Impermeabilização",
      "status": "pausado",
      "priority": "alta",
      "supplier": "ImperTech MG",
      "supplier_phone": "",
      "estimated_cost": 12800,
      "actual_cost": 4200,
      "payment_status": "aprovado",
      "due_date": "2027-01-18",
      "progress": 35,
      "notes": "Pausado devido à previsão de chuva; retomar aplicação de manta asfáltica com 3 dias secos.",
      "updated_at": "2026-12-22T14:15:00-03:00",
      "version": 3
    },
    {
      "id": "task-108",
      "project_id": "proj-pirapora",
      "area_id": "area-pir-fundos",
      "title": "Troca de portas e janelas em alumínio preto linha Suprema",
      "category": "Esquadrias",
      "status": "em_andamento",
      "priority": "media",
      "supplier": "Alumínio Real",
      "supplier_phone": "",
      "estimated_cost": 18900,
      "actual_cost": 9450,
      "payment_status": "aprovado",
      "due_date": "2027-01-25",
      "progress": 50,
      "notes": "50% de sinal pago na encomenda; instalação agendada na semana do dia 19.",
      "updated_at": "2026-12-19T10:20:00-03:00",
      "version": 2
    },
    {
      "id": "task-109",
      "project_id": "proj-pirapora",
      "area_id": "area-pir-fundos",
      "title": "Bancada em granito São Gabriel e cuba inox da área gourmet",
      "category": "Acabamento",
      "status": "pendente",
      "priority": "media",
      "supplier": "Marmoraria Central",
      "supplier_phone": "",
      "estimated_cost": 8400,
      "actual_cost": 0,
      "payment_status": "cotado",
      "due_date": "2027-02-14",
      "progress": 0,
      "notes": "Agendar medição fina após assentamento do revestimento de parede.",
      "updated_at": "2026-12-15T16:45:00-03:00",
      "version": 1
    },
    {
      "id": "task-201",
      "project_id": "proj-bh",
      "area_id": "area-bh-apto",
      "title": "Forro de gesso acartonado com tabica e sancas para LED",
      "category": "Gesso / Forro",
      "status": "concluido",
      "priority": "alta",
      "supplier": "Gesso Savassi",
      "supplier_phone": "",
      "estimated_cost": 9200,
      "actual_cost": 9100,
      "payment_status": "pago",
      "due_date": "2026-11-26",
      "progress": 100,
      "notes": "Pontos de iluminação embutida recortados conforme projeto luminotécnico.",
      "updated_at": "2026-11-27T17:10:00-03:00",
      "version": 2
    },
    {
      "id": "task-202",
      "project_id": "proj-bh",
      "area_id": "area-bh-apto",
      "title": "Infraestrutura de elétrica e pontos de rede Cat6 no escritório",
      "category": "Elétrica",
      "status": "em_andamento",
      "priority": "alta",
      "supplier": "EletroBH Serviços",
      "supplier_phone": "",
      "estimated_cost": 7600,
      "actual_cost": 4800,
      "payment_status": "aprovado",
      "due_date": "2027-01-08",
      "progress": 70,
      "notes": "Conduítes dedicados para bancada e roteador central passados.",
      "updated_at": "2026-12-23T09:50:00-03:00",
      "version": 3
    },
    {
      "id": "task-203",
      "project_id": "proj-bh",
      "area_id": "area-bh-apto",
      "title": "Marcenaria planejada (cozinha, painel da sala e guarda-roupa)",
      "category": "Marcenaria",
      "status": "em_andamento",
      "priority": "alta",
      "supplier": "Oficina da Madeira",
      "supplier_phone": "",
      "estimated_cost": 36000,
      "actual_cost": 18000,
      "payment_status": "aprovado",
      "due_date": "2027-01-30",
      "progress": 45,
      "notes": "MDF em produção. Conferir ferragens amortecidas antes da montagem.",
      "updated_at": "2026-12-21T13:30:00-03:00",
      "version": 2
    },
    {
      "id": "task-204",
      "project_id": "proj-bh",
      "area_id": "area-bh-apto",
      "title": "Revestimento de parede da cozinha e nichos dos banheiros",
      "category": "Revestimento",
      "status": "pendente",
      "priority": "media",
      "supplier": "RevesteBH",
      "supplier_phone": "",
      "estimated_cost": 8900,
      "actual_cost": 0,
      "payment_status": "cotado",
      "due_date": "2027-01-16",
      "progress": 0,
      "notes": "Comparar dois orçamentos de mão de obra antes de aprovar.",
      "updated_at": "2026-12-17T11:00:00-03:00",
      "version": 1
    },
    {
      "id": "task-205",
      "project_id": "proj-bh",
      "area_id": "area-bh-apto",
      "title": "Massa corrida e pintura interna acrílica fosca (3 demãos)",
      "category": "Pintura",
      "status": "pendente",
      "priority": "media",
      "supplier": "Pinturas Horizonte",
      "supplier_phone": "",
      "estimated_cost": 7800,
      "actual_cost": 0,
      "payment_status": "em_aberto",
      "due_date": "2027-02-10",
      "progress": 0,
      "notes": "Aplicar após instalação da marcenaria ou reservar demão de retoque final.",
      "updated_at": "2026-12-14T10:15:00-03:00",
      "version": 1
    },
    {
      "id": "task-206",
      "project_id": "proj-bh",
      "area_id": "area-bh-apto",
      "title": "Instalação de louças, metais, box e limpeza pós-obra",
      "category": "Acabamento",
      "status": "pendente",
      "priority": "baixa",
      "supplier": "HidroVale Instalações",
      "supplier_phone": "",
      "estimated_cost": 5400,
      "actual_cost": 0,
      "payment_status": "em_aberto",
      "due_date": "2027-02-22",
      "progress": 0,
      "notes": "Conferir todas as caixas de metais entregues na portaria antes de agendar.",
      "updated_at": "2026-12-12T18:00:00-03:00",
      "version": 1
    }
  ]
};

  /* ---- Runtime State ---- */
  let state = null;
  let activeTab = "overview";
  let selectedProjectId = "all";
  let taskViewMode = localStorage.getItem(VIEW_KEY) || "table";
  let pendingIncomingState = null;
  let ghShaCache = null;

  const brlFmt = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

  const dateFmt = new Intl.DateTimeFormat("pt-BR");

  /* ---- Helpers ---- */
  function escapeHtml(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function uid(prefix) {
    if (crypto && crypto.randomUUID) {
      return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
    }
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function nowIso() {
    return new Date().toISOString();
  }

  function money(n) {
    return brlFmt.format(Number(n) || 0);
  }

  function fmtDate(isoDate) {
    if (!isoDate) return "—";
    const parts = String(isoDate).slice(0, 10).split("-");
    if (parts.length !== 3) return escapeHtml(isoDate);
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function isOverdue(task) {
    if (!task.due_date || task.status === "concluido") return false;
    const today = new Date().toISOString().slice(0, 10);
    return task.due_date < today;
  }

  function normalizeState(raw) {
    const base = raw && typeof raw === "object" ? raw : clone(EMBEDDED_SEED);
    const projects = Array.isArray(base.projects) ? base.projects : [];
    const areas = Array.isArray(base.areas) ? base.areas : [];
    const tasks = Array.isArray(base.tasks) ? base.tasks : [];

    return {
      schema_version: 1,
      app_title: String(base.app_title || "Reforma Hub"),
      updated_at: base.updated_at || nowIso(),
      projects: projects.map((p) => ({
        id: String(p.id || uid("proj")),
        name: String(p.name || "Sem nome"),
        description: String(p.description || ""),
        budget_cap: Math.max(0, Number(p.budget_cap) || 0),
        created_at: p.created_at || nowIso(),
        updated_at: p.updated_at || p.created_at || nowIso()
      })),
      areas: areas.map((a) => ({
        id: String(a.id || uid("area")),
        project_id: String(a.project_id || (projects[0] ? projects[0].id : "")),
        name: String(a.name || "Área Geral")
      })),
      tasks: tasks.map((t) => {
        const status = STATUS_META[t.status] ? t.status : "pendente";
        let progress = Number(t.progress);
        if (Number.isNaN(progress)) progress = status === "concluido" ? 100 : 0;
        progress = Math.max(0, Math.min(100, Math.round(progress)));
        return {
          id: String(t.id || uid("task")),
          project_id: String(t.project_id || (projects[0] ? projects[0].id : "")),
          area_id: String(t.area_id || ""),
          title: String(t.title || "Tarefa sem título"),
          category: String(t.category || "Outros"),
          status,
          priority: PRIORITY_META[t.priority] ? t.priority : "media",
          supplier: String(t.supplier || ""),
          supplier_phone: String(t.supplier_phone || ""),
          estimated_cost: Math.max(0, Number(t.estimated_cost) || 0),
          actual_cost: Math.max(0, Number(t.actual_cost) || 0),
          payment_status: PAYMENT_META[t.payment_status] ? t.payment_status : "em_aberto",
          due_date: t.due_date ? String(t.due_date).slice(0, 10) : "",
          progress,
          notes: String(t.notes || ""),
          updated_at: t.updated_at || nowIso(),
          version: Math.max(1, Number(t.version) || 1)
        };
      })
    };
  }

  function saveState(toastText) {
    state.updated_at = nowIso();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      toast("Não foi possível salvar no navegador (limite de espaço).", null, true);
    }
    updateSyncIndicator();
    if (toastText) toast(toastText);
  }

  function mergeStates(local, incoming) {
    const inc = normalizeState(incoming);
    const projectMap = new Map(local.projects.map((p) => [p.id, p]));
    inc.projects.forEach((p) => {
      if (!projectMap.has(p.id)) {
        projectMap.set(p.id, p);
      } else {
        const cur = projectMap.get(p.id);
        const curTime = Date.parse(cur.updated_at || cur.created_at || 0) || 0;
        const incTime = Date.parse(p.updated_at || p.created_at || 0) || 0;
        if (incTime >= curTime) {
          projectMap.set(p.id, { ...cur, ...p });
        }
      }
    });

    const areaMap = new Map(local.areas.map((a) => [a.id, a]));
    inc.areas.forEach((a) => areaMap.set(a.id, a));

    let added = 0;
    let updated = 0;
    let kept = 0;
    const taskMap = new Map(local.tasks.map((t) => [t.id, t]));
    inc.tasks.forEach((t) => {
      if (!taskMap.has(t.id)) {
        taskMap.set(t.id, t);
        added += 1;
      } else {
        const cur = taskMap.get(t.id);
        const curTime = Date.parse(cur.updated_at || 0) || 0;
        const incTime = Date.parse(t.updated_at || 0) || 0;
        if (t.version > cur.version || (t.version === cur.version && incTime > curTime)) {
          taskMap.set(t.id, t);
          updated += 1;
        } else {
          kept += 1;
        }
      }
    });

    return {
      merged: normalizeState({
        ...local,
        app_title: inc.app_title || local.app_title,
        projects: Array.from(projectMap.values()),
        areas: Array.from(areaMap.values()),
        tasks: Array.from(taskMap.values())
      }),
      stats: { added, updated, kept }
    };
  }

  /* ---- URL Hash Compression (Shareable Snapshot) ---- */
  function bytesToBase64Url(bytes) {
    let bin = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
    }
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function base64UrlToBytes(b64url) {
    let b64 = b64url.replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function encodeStateForHash(obj) {
    const jsonBytes = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream !== "undefined") {
      const cs = new CompressionStream("deflate-raw");
      const writer = cs.writable.getWriter();
      writer.write(jsonBytes);
      writer.close();
      const buf = await new Response(cs.readable).arrayBuffer();
      return "z:" + bytesToBase64Url(new Uint8Array(buf));
    }
    return "b:" + bytesToBase64Url(jsonBytes);
  }

  async function decodeStateFromHash(encoded) {
    if (encoded.startsWith("z:")) {
      if (typeof DecompressionStream === "undefined") {
        throw new Error("Seu navegador não suporta descompressão nativa.");
      }
      const bytes = base64UrlToBytes(encoded.slice(2));
      const ds = new DecompressionStream("deflate-raw");
      const writer = ds.writable.getWriter();
      writer.write(bytes);
      writer.close();
      const text = await new Response(ds.readable).text();
      return JSON.parse(text);
    }
    const raw = encoded.startsWith("b:") ? encoded.slice(2) : encoded;
    const bytes = base64UrlToBytes(raw);
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  /* ---- CSV Export (Excel pt-BR friendly) ---- */
  function csvCell(v) {
    const s = String(v ?? "").replace(/\r?\n/g, " ");
    if (s.includes(";") || s.includes('"') || s.includes("\n")) return `"${s.replaceAll('"', '""')}"`;
    return s;
  }

  function downloadBlob(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  function exportTasksCsv() {
    const rows = getFilteredTasks();
    const header = [
      "Obra", "Área", "Tarefa", "Categoria", "Status", "Prioridade",
      "Progresso (%)", "Fornecedor", "Situação Financeira",
      "Orçado (R$)", "Realizado (R$)", "Saldo (R$)", "Prazo", "Observações"
    ];
    const lines = [header.map(csvCell).join(";")];
    rows.forEach((t) => {
      const pName = getProjectName(t.project_id);
      const aName = getAreaName(t.area_id);
      const saldo = t.estimated_cost - t.actual_cost;
      lines.push([
        pName, aName, t.title, t.category,
        STATUS_META[t.status]?.label || t.status,
        PRIORITY_META[t.priority]?.label || t.priority,
        t.progress,
        t.supplier,
        PAYMENT_META[t.payment_status]?.label || t.payment_status,
        t.estimated_cost.toFixed(2).replace(".", ","),
        t.actual_cost.toFixed(2).replace(".", ","),
        saldo.toFixed(2).replace(".", ","),
        t.due_date,
        t.notes
      ].map(csvCell).join(";"));
    });
    const stamp = new Date().toISOString().slice(0, 10);
    downloadBlob("\uFEFF" + lines.join("\r\n"), `reforma-hub-tarefas-${stamp}.csv`, "text/csv;charset=utf-8");
    toast("CSV de tarefas exportado.");
  }

  function exportBudgetCsv() {
    const rows = getBudgetRows();
    const header = [
      "Obra", "Área", "Item", "Categoria", "Fornecedor", "Situação",
      "Orçado (R$)", "Realizado (R$)", "Saldo (R$)"
    ];
    const lines = [header.map(csvCell).join(";")];
    rows.forEach((t) => {
      lines.push([
        getProjectName(t.project_id),
        getAreaName(t.area_id),
        t.title,
        t.category,
        t.supplier || "—",
        PAYMENT_META[t.payment_status]?.label || t.payment_status,
        t.estimated_cost.toFixed(2).replace(".", ","),
        t.actual_cost.toFixed(2).replace(".", ","),
        (t.estimated_cost - t.actual_cost).toFixed(2).replace(".", ",")
      ].map(csvCell).join(";"));
    });
    const stamp = new Date().toISOString().slice(0, 10);
    downloadBlob("\uFEFF" + lines.join("\r\n"), `reforma-hub-orcamento-${stamp}.csv`, "text/csv;charset=utf-8");
    toast("CSV de orçamento exportado.");
  }

  /* ---- Toast ---- */
  function toast(message, undoCallback, isError) {
    const stack = document.getElementById("toastStack");
    const el = document.createElement("div");
    el.className = "toast";
    if (isError) el.style.background = "var(--danger)";
    el.innerHTML = `<span>${escapeHtml(message)}</span>`;
    if (typeof undoCallback === "function") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Desfazer";
      btn.addEventListener("click", () => {
        undoCallback();
        el.remove();
      });
      el.appendChild(btn);
    }
    stack.appendChild(el);
    setTimeout(() => {
      if (el.isConnected) el.remove();
    }, undoCallback ? 6000 : 3200);
  }

  /* ---- Lookups ---- */
  function getProject(id) {
    return state.projects.find((p) => p.id === id) || null;
  }

  function getProjectName(id) {
    const p = getProject(id);
    return p ? p.name : "Sem obra";
  }

  function getAreaName(id) {
    const a = state.areas.find((x) => x.id === id);
    return a ? a.name : "—";
  }

  function getScopedTasks() {
    if (selectedProjectId === "all") return state.tasks;
    return state.tasks.filter((t) => t.project_id === selectedProjectId);
  }

  function getScopedAreas() {
    if (selectedProjectId === "all") return state.areas;
    return state.areas.filter((a) => a.project_id === selectedProjectId);
  }

  function getFilteredTasks() {
    const q = (document.getElementById("taskSearch").value || "").trim().toLowerCase();
    const areaId = document.getElementById("filterArea").value || "all";
    const cat = document.getElementById("filterCategory").value || "all";
    const status = document.getElementById("filterStatus").value || "all";
    const priority = document.getElementById("filterPriority").value || "all";
    const sortBy = document.getElementById("sortTasks").value || "priority";

    let list = getScopedTasks().filter((t) => {
      if (areaId !== "all" && t.area_id !== areaId) return false;
      if (cat !== "all" && t.category !== cat) return false;
      if (status !== "all" && t.status !== status) return false;
      if (priority !== "all" && t.priority !== priority) return false;
      if (q) {
        const hay = `${t.title} ${t.supplier} ${t.notes} ${t.category} ${getProjectName(t.project_id)} ${getAreaName(t.area_id)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      switch (sortBy) {
        case "due_date":
          return (a.due_date || "9999-12-31").localeCompare(b.due_date || "9999-12-31");
        case "estimated_desc":
          return b.estimated_cost - a.estimated_cost;
        case "progress_asc":
          return a.progress - b.progress;
        case "updated_desc":
          return (b.updated_at || "").localeCompare(a.updated_at || "");
        case "title_asc":
          return a.title.localeCompare(b.title, "pt-BR");
        case "priority":
        default: {
          const pDiff = (PRIORITY_META[a.priority]?.rank ?? 9) - (PRIORITY_META[b.priority]?.rank ?? 9);
          if (pDiff !== 0) return pDiff;
          return (a.due_date || "9999-12-31").localeCompare(b.due_date || "9999-12-31");
        }
      }
    });
    return list;
  }

  function getBudgetRows() {
    const q = (document.getElementById("budgetSearch").value || "").trim().toLowerCase();
    const payFilter = document.getElementById("budgetPaymentFilter").value || "all";
    const supFilter = document.getElementById("budgetSupplierFilter").value || "all";

    return getScopedTasks()
      .filter((t) => {
        if (payFilter !== "all" && t.payment_status !== payFilter) return false;
        if (supFilter !== "all" && (t.supplier || "— Sem fornecedor") !== supFilter) return false;
        if (q) {
          const hay = `${t.title} ${t.supplier} ${t.category} ${getProjectName(t.project_id)} ${getAreaName(t.area_id)}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => (b.estimated_cost || b.actual_cost) - (a.estimated_cost || a.actual_cost));
  }

  /* ---- Rendering ---- */
  function renderAll() {
    document.getElementById("appTitle").textContent = state.app_title || "Reforma Hub";
    renderProjectSelector();
    renderFilterDropdowns();
    renderOverview();
    renderTasks();
    renderBudget();
    renderProjects();
    updateSyncIndicator();
  }

  function renderProjectSelector() {
    const sel = document.getElementById("projectFilter");
    const exists = selectedProjectId === "all" || state.projects.some((p) => p.id === selectedProjectId);
    if (!exists) selectedProjectId = "all";

    sel.innerHTML = `<option value="all">Todas as obras (${state.projects.length})</option>` +
      state.projects.map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`).join("");
    sel.value = selectedProjectId;

    document.getElementById("tasksCountBadge").textContent = String(getScopedTasks().length);
  }

  function renderFilterDropdowns() {
    const areaSel = document.getElementById("filterArea");
    const curArea = areaSel.value;
    const areas = getScopedAreas();
    areaSel.innerHTML = `<option value="all">Todas as áreas</option>` +
      areas.map((a) => {
        const prefix = selectedProjectId === "all" ? `${getProjectName(a.project_id)} · ` : "";
        return `<option value="${escapeHtml(a.id)}">${escapeHtml(prefix + a.name)}</option>`;
      }).join("");
    areaSel.value = areas.some((a) => a.id === curArea) ? curArea : "all";

    const catSel = document.getElementById("filterCategory");
    const curCat = catSel.value;
    const usedCats = new Set([...CATEGORIES, ...state.tasks.map((t) => t.category)]);
    catSel.innerHTML = `<option value="all">Todas as categorias</option>` +
      Array.from(usedCats).map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
    catSel.value = usedCats.has(curCat) ? curCat : "all";

    const supSel = document.getElementById("budgetSupplierFilter");
    const curSup = supSel.value;
    const sups = Array.from(new Set(getScopedTasks().map((t) => t.supplier || "— Sem fornecedor"))).sort((a, b) => a.localeCompare(b, "pt-BR"));
    supSel.innerHTML = `<option value="all">Todos os fornecedores</option>` +
      sups.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("");
    supSel.value = sups.includes(curSup) ? curSup : "all";
  }

  function renderOverview() {
    const tasks = getScopedTasks();
    const total = tasks.length;
    const done = tasks.filter((t) => t.status === "concluido").length;
    const active = tasks.filter((t) => t.status === "em_andamento").length;
    const paused = tasks.filter((t) => t.status === "pausado").length;
    const avgProgress = total ? Math.round(tasks.reduce((acc, t) => acc + t.progress, 0) / total) : 0;

    const totalEst = tasks.reduce((acc, t) => acc + t.estimated_cost, 0);
    const totalAct = tasks.reduce((acc, t) => acc + t.actual_cost, 0);
    const balance = totalEst - totalAct;
    const cap = selectedProjectId === "all"
      ? state.projects.reduce((acc, p) => acc + p.budget_cap, 0)
      : (getProject(selectedProjectId)?.budget_cap || 0);
    const pctSpent = totalEst > 0 ? Math.round((totalAct / totalEst) * 100) : 0;

    document.getElementById("kpiGrid").innerHTML = `
      <div class="kpi-card">
        <span class="kpi-label">Avanço Físico Médio</span>
        <span class="kpi-value">${avgProgress}%</span>
        <div class="meter"><div class="meter-fill" style="width:${avgProgress}%"></div></div>
        <span class="kpi-foot">${done} de ${total} tarefas concluídas</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Em Andamento / Pausadas</span>
        <span class="kpi-value">${active} <span class="muted" style="font-size:15px;font-weight:600">/ ${paused} paus.</span></span>
        <span class="kpi-foot">${tasks.filter((t) => t.status === "pendente").length} pendentes na fila</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Total Orçado</span>
        <span class="kpi-value">${money(totalEst)}</span>
        <span class="kpi-foot">${cap > 0 ? `Teto definido: ${money(cap)}` : "Sem teto definido"}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Realizado vs. Saldo</span>
        <span class="kpi-value">${money(totalAct)}</span>
        <span class="kpi-foot">
          <span>${pctSpent}% executado ·</span>
          <span class="${balance >= 0 ? "kpi-positive" : "kpi-negative"}">${balance >= 0 ? "Saldo " : "Estouro "}${money(Math.abs(balance))}</span>
        </span>
      </div>
    `;

    // Progress by Area
    const areas = getScopedAreas();
    const areasContainer = document.getElementById("areasProgressList");
    if (!areas.length) {
      areasContainer.innerHTML = `<p class="muted">Nenhuma área cadastrada.</p>`;
    } else {
      areasContainer.innerHTML = areas.map((a) => {
        const aTasks = state.tasks.filter((t) => t.area_id === a.id);
        const aDone = aTasks.filter((t) => t.status === "concluido").length;
        const aProg = aTasks.length ? Math.round(aTasks.reduce((s, t) => s + t.progress, 0) / aTasks.length) : 0;
        const aEst = aTasks.reduce((s, t) => s + t.estimated_cost, 0);
        const aAct = aTasks.reduce((s, t) => s + t.actual_cost, 0);
        return `
          <div class="progress-item" data-jump-area="${escapeHtml(a.id)}">
            <div class="progress-top">
              <span class="progress-name">${escapeHtml(a.name)} <span class="muted">· ${escapeHtml(getProjectName(a.project_id))}</span></span>
              <span class="progress-meta">${aProg}%</span>
            </div>
            <div class="meter"><div class="meter-fill accent" style="width:${aProg}%"></div></div>
            <div class="progress-bottom">
              <span>${aDone}/${aTasks.length} concluídas</span>
              <span>${money(aAct)} / ${money(aEst)}</span>
            </div>
          </div>
        `;
      }).join("");
    }

    // Status distribution
    const statusKeys = ["concluido", "em_andamento", "pausado", "pendente"];
    const counts = {};
    statusKeys.forEach((k) => { counts[k] = tasks.filter((t) => t.status === k).length; });
    const barSegs = statusKeys.map((k) => {
      const w = total ? (counts[k] / total) * 100 : 0;
      return `<div class="stacked-seg" style="width:${w}%;background:${STATUS_META[k].color}" title="${STATUS_META[k].label}: ${counts[k]}"></div>`;
    }).join("");
    const legend = statusKeys.map((k) => {
      const pct = total ? Math.round((counts[k] / total) * 100) : 0;
      return `
        <div class="legend-row">
          <span class="legend-left">
            <span class="legend-dot" style="background:${STATUS_META[k].color}"></span>
            <span>${STATUS_META[k].label}</span>
          </span>
          <span><strong>${counts[k]}</strong> <span class="muted">(${pct}%)</span></span>
        </div>
      `;
    }).join("");
    document.getElementById("statusDistribution").innerHTML = `
      <div class="stacked-bar">${barSegs}</div>
      <div class="status-legend">${legend}</div>
    `;

    // Category budget chart
    const catTotals = new Map();
    tasks.forEach((t) => {
      const cur = catTotals.get(t.category) || { est: 0, act: 0 };
      cur.est += t.estimated_cost;
      cur.act += t.actual_cost;
      catTotals.set(t.category, cur);
    });
    const sortedCats = Array.from(catTotals.entries())
      .filter(([, v]) => v.est > 0 || v.act > 0)
      .sort((a, b) => Math.max(b[1].est, b[1].act) - Math.max(a[1].est, a[1].act))
      .slice(0, 7);
    const maxVal = sortedCats.reduce((m, [, v]) => Math.max(m, v.est, v.act), 1);

    document.getElementById("categoryChart").innerHTML = sortedCats.length
      ? sortedCats.map(([name, v]) => `
          <div class="cat-row">
            <div class="cat-row-top">
              <strong>${escapeHtml(name)}</strong>
              <span>${money(v.act)} <span class="muted">/ ${money(v.est)}</span></span>
            </div>
            <div class="cat-bars">
              <div class="cat-bar-track" title="Orçado: ${money(v.est)}">
                <div class="cat-bar-fill" style="width:${(v.est / maxVal) * 100}%;background:var(--slate)"></div>
              </div>
              <div class="cat-bar-track" title="Realizado: ${money(v.act)}">
                <div class="cat-bar-fill" style="width:${(v.act / maxVal) * 100}%;background:${v.act > v.est ? "var(--danger)" : "var(--accent)"}"></div>
              </div>
            </div>
          </div>
        `).join("")
      : `<p class="muted">Sem valores financeiros lançados nesta seleção.</p>`;

    // Attention list
    const alerts = tasks.filter((t) => {
      if (t.status === "pausado") return true;
      if (isOverdue(t)) return true;
      if (t.actual_cost > t.estimated_cost && t.estimated_cost > 0) return true;
      if (t.priority === "alta" && t.status !== "concluido") return true;
      return false;
    }).sort((a, b) => (PRIORITY_META[a.priority]?.rank ?? 9) - (PRIORITY_META[b.priority]?.rank ?? 9)).slice(0, 7);

    document.getElementById("attentionList").innerHTML = alerts.length
      ? alerts.map((t) => {
          const tags = [];
          if (t.status === "pausado") tags.push(`<span class="badge badge-pausado">Pausada</span>`);
          if (isOverdue(t)) tags.push(`<span class="badge badge-alta">Atrasada</span>`);
          if (t.actual_cost > t.estimated_cost && t.estimated_cost > 0) {
            tags.push(`<span class="badge badge-alta">+${money(t.actual_cost - t.estimated_cost)}</span>`);
          }
          if (t.priority === "alta" && t.status !== "concluido") tags.push(`<span class="badge badge-media">Alta</span>`);
          return `
            <div class="attention-item" data-edit-task="${escapeHtml(t.id)}">
              <div>
                <div class="attention-title">${escapeHtml(t.title)}</div>
                <div class="attention-sub">${escapeHtml(getProjectName(t.project_id))} · ${escapeHtml(getAreaName(t.area_id))} · Prazo: ${fmtDate(t.due_date)}</div>
              </div>
              <div class="attention-tags">${tags.join("")}</div>
            </div>
          `;
        }).join("")
      : `<p class="muted">Tudo sob controle — nenhuma pendência crítica.</p>`;
  }

  function renderTasks() {
    const isKanban = taskViewMode === "kanban";
    document.getElementById("viewTableBtn").classList.toggle("active", !isKanban);
    document.getElementById("viewKanbanBtn").classList.toggle("active", isKanban);
    document.getElementById("tasksTableView").classList.toggle("hidden", isKanban);
    document.getElementById("tasksKanbanView").classList.toggle("hidden", !isKanban);

    const list = getFilteredTasks();
    document.getElementById("tasksCountBadge").textContent = String(getScopedTasks().length);

    if (!isKanban) {
      const tbody = document.getElementById("tasksTableBody");
      const empty = document.getElementById("tasksEmptyState");
      if (!list.length) {
        tbody.innerHTML = "";
        empty.classList.remove("hidden");
        return;
      }
      empty.classList.add("hidden");
      tbody.innerHTML = list.map((t) => {
        const overdue = isOverdue(t);
        const overBudget = t.estimated_cost > 0 && t.actual_cost > t.estimated_cost;
        return `
          <tr>
            <td class="task-title-cell">
              <div class="task-title-main" data-edit-task="${escapeHtml(t.id)}">${escapeHtml(t.title)}</div>
              <div class="task-title-sub">${escapeHtml(getProjectName(t.project_id))} · ${escapeHtml(getAreaName(t.area_id))}${t.supplier ? ` · ${escapeHtml(t.supplier)}` : ""}</div>
            </td>
            <td><span class="badge badge-neutral">${escapeHtml(t.category)}</span></td>
            <td>
              <select class="inline-select badge-${t.status}" data-inline-status="${escapeHtml(t.id)}" aria-label="Status">
                ${Object.entries(STATUS_META).map(([k, m]) => `<option value="${k}" ${t.status === k ? "selected" : ""}>${m.label}</option>`).join("")}
              </select>
            </td>
            <td><span class="badge badge-${t.priority}">${PRIORITY_META[t.priority].label}</span></td>
            <td>
              <div class="inline-progress-wrap">
                <input type="range" min="0" max="100" step="5" value="${t.progress}" data-inline-progress="${escapeHtml(t.id)}" aria-label="Progresso" />
                <span class="inline-progress-val">${t.progress}%</span>
              </div>
            </td>
            <td class="num">${money(t.estimated_cost)}</td>
            <td class="num" style="${overBudget ? "color:var(--danger);font-weight:700" : ""}">${money(t.actual_cost)}</td>
            <td style="${overdue ? "color:var(--danger);font-weight:600" : ""}">${fmtDate(t.due_date)}</td>
            <td class="actions-col">
              <button type="button" class="btn btn-ghost btn-sm" data-edit-task="${escapeHtml(t.id)}" title="Editar">Editar</button>
              <button type="button" class="btn btn-ghost btn-sm" data-dup-task="${escapeHtml(t.id)}" title="Duplicar">⧉</button>
              <button type="button" class="btn btn-ghost btn-sm" data-del-task="${escapeHtml(t.id)}" title="Excluir" style="color:var(--danger)">✕</button>
            </td>
          </tr>
        `;
      }).join("");
    } else {
      const board = document.getElementById("tasksKanbanView");
      const cols = ["pendente", "em_andamento", "pausado", "concluido"];
      board.innerHTML = cols.map((statusKey) => {
        const colTasks = list.filter((t) => t.status === statusKey);
        return `
          <div class="kanban-col" data-drop-status="${statusKey}">
            <div class="kanban-col-head">
              <span>${STATUS_META[statusKey].label}</span>
              <span class="tab-badge">${colTasks.length}</span>
            </div>
            ${colTasks.map((t) => `
              <article class="kanban-card" draggable="true" data-drag-task="${escapeHtml(t.id)}">
                <div class="kanban-card-title" data-edit-task="${escapeHtml(t.id)}">${escapeHtml(t.title)}</div>
                <div class="kanban-card-meta">
                  <span>${escapeHtml(getAreaName(t.area_id))}</span>
                  <span class="badge badge-${t.priority}">${PRIORITY_META[t.priority].label}</span>
                </div>
                <div class="meter"><div class="meter-fill ${STATUS_META[statusKey].barClass}" style="width:${t.progress}%"></div></div>
                <div class="kanban-card-meta">
                  <span>${t.progress}% · ${money(t.estimated_cost)}</span>
                  <span style="${isOverdue(t) ? "color:var(--danger);font-weight:600" : ""}">${fmtDate(t.due_date)}</span>
                </div>
              </article>
            `).join("")}
          </div>
        `;
      }).join("");
    }
  }

  function renderBudget() {
    const scoped = getScopedTasks();
    const totalEst = scoped.reduce((s, t) => s + t.estimated_cost, 0);
    const totalAct = scoped.reduce((s, t) => s + t.actual_cost, 0);
    const totalPaid = scoped.filter((t) => t.payment_status === "pago").reduce((s, t) => s + t.actual_cost, 0);
    const pendingPay = scoped.filter((t) => t.payment_status !== "pago").reduce((s, t) => s + Math.max(t.estimated_cost - t.actual_cost, 0), 0);
    const balance = totalEst - totalAct;

    document.getElementById("budgetKpiGrid").innerHTML = `
      <div class="kpi-card">
        <span class="kpi-label">Orçado Total</span>
        <span class="kpi-value">${money(totalEst)}</span>
        <span class="kpi-foot">${scoped.length} itens contabilizados</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Realizado Total</span>
        <span class="kpi-value">${money(totalAct)}</span>
        <span class="kpi-foot">Pago: ${money(totalPaid)}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Saldo / Variação</span>
        <span class="kpi-value" style="color:${balance >= 0 ? "var(--sage)" : "var(--danger)"}">${balance >= 0 ? "" : "-"}${money(Math.abs(balance))}</span>
        <span class="kpi-foot">${balance >= 0 ? "Dentro do orçado" : "Acima do orçado"}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">A Realizar / Contratar</span>
        <span class="kpi-value">${money(pendingPay)}</span>
        <span class="kpi-foot">Itens não quitados</span>
      </div>
    `;

    const rows = getBudgetRows();
    const sumEst = rows.reduce((s, t) => s + t.estimated_cost, 0);
    const sumAct = rows.reduce((s, t) => s + t.actual_cost, 0);
    const sumBal = sumEst - sumAct;

    document.getElementById("budgetTableBody").innerHTML = rows.map((t) => {
      const bal = t.estimated_cost - t.actual_cost;
      return `
        <tr>
          <td class="task-title-cell">
            <div class="task-title-main" data-edit-task="${escapeHtml(t.id)}">${escapeHtml(t.title)}</div>
            <div class="task-title-sub">${escapeHtml(getProjectName(t.project_id))} · ${escapeHtml(getAreaName(t.area_id))} · ${escapeHtml(t.category)}</div>
          </td>
          <td>${escapeHtml(t.supplier || "—")}</td>
          <td>
            <select class="inline-select badge-${t.payment_status}" data-inline-payment="${escapeHtml(t.id)}" aria-label="Situação">
              ${Object.entries(PAYMENT_META).map(([k, m]) => `<option value="${k}" ${t.payment_status === k ? "selected" : ""}>${m.label}</option>`).join("")}
            </select>
          </td>
          <td class="num"><input type="number" class="inline-num" min="0" step="0.01" value="${t.estimated_cost}" data-inline-est="${escapeHtml(t.id)}" aria-label="Orçado" /></td>
          <td class="num"><input type="number" class="inline-num" min="0" step="0.01" value="${t.actual_cost}" data-inline-act="${escapeHtml(t.id)}" aria-label="Realizado" /></td>
          <td class="num" style="font-weight:600;color:${bal >= 0 ? "var(--sage)" : "var(--danger)"}">${bal >= 0 ? "" : "-"}${money(Math.abs(bal))}</td>
        </tr>
      `;
    }).join("");

    document.getElementById("budgetTableFoot").innerHTML = `
      <tr>
        <td colspan="3">Total dos ${rows.length} itens filtrados</td>
        <td class="num">${money(sumEst)}</td>
        <td class="num">${money(sumAct)}</td>
        <td class="num" style="color:${sumBal >= 0 ? "var(--sage)" : "var(--danger)"}">${sumBal >= 0 ? "" : "-"}${money(Math.abs(sumBal))}</td>
      </tr>
    `;

    // Suppliers summary
    const supMap = new Map();
    scoped.forEach((t) => {
      const key = t.supplier || "— Sem fornecedor";
      const cur = supMap.get(key) || { count: 0, est: 0, act: 0, paid: 0 };
      cur.count += 1;
      cur.est += t.estimated_cost;
      cur.act += t.actual_cost;
      if (t.payment_status === "pago") cur.paid += t.actual_cost;
      supMap.set(key, cur);
    });
    const suppliers = Array.from(supMap.entries()).sort((a, b) => b[1].est - a[1].est);
    document.getElementById("supplierGrid").innerHTML = suppliers.map(([name, info]) => `
      <div class="supplier-card">
        <div class="supplier-name">${escapeHtml(name)}</div>
        <div class="supplier-row"><span>Itens</span><strong>${info.count}</strong></div>
        <div class="supplier-row"><span>Orçado</span><strong>${money(info.est)}</strong></div>
        <div class="supplier-row"><span>Realizado</span><strong>${money(info.act)}</strong></div>
        <div class="supplier-row"><span>Pago</span><strong style="color:var(--sage)">${money(info.paid)}</strong></div>
      </div>
    `).join("");
  }

  function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    if (!state.projects.length) {
      grid.innerHTML = `<div class="card"><p class="muted">Nenhuma obra cadastrada. Clique em "+ Nova obra".</p></div>`;
      return;
    }

    grid.innerHTML = state.projects.map((p) => {
      const pAreas = state.areas.filter((a) => a.project_id === p.id);
      const pTasks = state.tasks.filter((t) => t.project_id === p.id);
      const pProg = pTasks.length ? Math.round(pTasks.reduce((s, t) => s + t.progress, 0) / pTasks.length) : 0;
      const pEst = pTasks.reduce((s, t) => s + t.estimated_cost, 0);
      const pAct = pTasks.reduce((s, t) => s + t.actual_cost, 0);
      const capPct = p.budget_cap > 0 ? Math.min(100, Math.round((pAct / p.budget_cap) * 100)) : 0;

      return `
        <article class="project-card">
          <div class="project-card-head">
            <div>
              <h3>${escapeHtml(p.name)}</h3>
              <p class="card-sub">${escapeHtml(p.description || "Sem descrição.")}</p>
            </div>
            <button type="button" class="btn btn-subtle btn-sm" data-edit-project="${escapeHtml(p.id)}">Editar</button>
          </div>

          <div class="project-stats">
            <div class="project-stat"><span>Avanço</span><strong>${pProg}% (${pTasks.length} tarefas)</strong></div>
            <div class="project-stat"><span>Orçado</span><strong>${money(pEst)}</strong></div>
            <div class="project-stat"><span>Realizado</span><strong>${money(pAct)}</strong></div>
          </div>

          ${p.budget_cap > 0 ? `
            <div>
              <div class="progress-top" style="font-size:12px">
                <span class="muted">Uso do teto (${money(p.budget_cap)})</span>
                <strong>${capPct}%</strong>
              </div>
              <div class="meter"><div class="meter-fill ${pAct > p.budget_cap ? "danger" : "accent"}" style="width:${capPct}%"></div></div>
            </div>
          ` : ""}

          <div>
            <div class="progress-top" style="font-size:12px;margin-bottom:8px">
              <strong>Áreas (${pAreas.length})</strong>
            </div>
            <div class="area-list">
              ${pAreas.map((a) => {
                const count = pTasks.filter((t) => t.area_id === a.id).length;
                return `
                  <div class="area-row">
                    <span>${escapeHtml(a.name)} <span class="muted">(${count} tarefas)</span></span>
                    <button type="button" class="btn btn-ghost btn-sm" data-del-area="${escapeHtml(a.id)}" style="color:var(--danger)" title="Remover área">✕</button>
                  </div>
                `;
              }).join("")}
            </div>
          </div>

          <form class="area-add-form" data-add-area-project="${escapeHtml(p.id)}">
            <input type="text" placeholder="Nova área (ex.: Banheiro Suíte)" required maxlength="60" />
            <button type="submit" class="btn btn-subtle btn-sm">Adicionar</button>
          </form>
        </article>
      `;
    }).join("");
  }

  function updateSyncIndicator() {
    const dt = state.updated_at ? new Date(state.updated_at) : new Date();
    const hhmm = dt.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    const dstr = dateFmt.format(dt);
    document.getElementById("footerMeta").textContent = `Última atualização: ${dstr} às ${hhmm}`;

    const cfg = loadGhConfig();
    const dot = document.getElementById("syncDot");
    const label = document.getElementById("syncLabel");
    if (cfg && cfg.repo && cfg.token) {
      dot.className = "status-dot";
      label.textContent = `GitHub pronto · ${hhmm}`;
    } else {
      dot.className = "status-dot warn";
      label.textContent = `Salvo local · ${hhmm}`;
    }
  }

  /* ---- Task Modal ---- */
  function populateTaskProjectAreaSelects(projectId, areaId) {
    const pSel = document.getElementById("tfProject");
    pSel.innerHTML = state.projects.map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`).join("");
    const targetP = state.projects.some((p) => p.id === projectId) ? projectId : (state.projects[0]?.id || "");
    pSel.value = targetP;
    populateTaskAreasForProject(targetP, areaId);
  }

  function populateTaskAreasForProject(projectId, preferredAreaId) {
    const aSel = document.getElementById("tfArea");
    const areas = state.areas.filter((a) => a.project_id === projectId);
    if (!areas.length) {
      aSel.innerHTML = `<option value="">(Crie uma área nesta obra primeiro)</option>`;
      return;
    }
    aSel.innerHTML = areas.map((a) => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)}</option>`).join("");
    aSel.value = areas.some((a) => a.id === preferredAreaId) ? preferredAreaId : areas[0].id;
  }

  function openTaskModal(taskId) {
    const form = document.getElementById("taskForm");
    form.reset();

    const catSel = document.getElementById("tfCategory");
    catSel.innerHTML = CATEGORIES.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");

    const delBtn = document.getElementById("tfDeleteBtn");

    if (!taskId) {
      if (!state.projects.length) {
        toast("Crie uma obra primeiro na aba Obras & Áreas.", null, true);
        switchTab("projects");
        return;
      }
      document.getElementById("taskModalTitle").textContent = "Nova tarefa";
      document.getElementById("tfId").value = "";
      const defaultP = selectedProjectId !== "all" ? selectedProjectId : state.projects[0].id;
      populateTaskProjectAreaSelects(defaultP, "");
      document.getElementById("tfCategory").value = "Outros";
      document.getElementById("tfStatus").value = "pendente";
      document.getElementById("tfPriority").value = "media";
      document.getElementById("tfPaymentStatus").value = "em_aberto";
      document.getElementById("tfProgress").value = "0";
      document.getElementById("tfProgressLabel").textContent = "0%";
      delBtn.classList.add("hidden");
    } else {
      const t = state.tasks.find((x) => x.id === taskId);
      if (!t) return;
      document.getElementById("taskModalTitle").textContent = `Editar tarefa (v${t.version})`;
      document.getElementById("tfId").value = t.id;
      document.getElementById("tfTitle").value = t.title;
      populateTaskProjectAreaSelects(t.project_id, t.area_id);
      if (!CATEGORIES.includes(t.category)) {
        catSel.insertAdjacentHTML("beforeend", `<option value="${escapeHtml(t.category)}">${escapeHtml(t.category)}</option>`);
      }
      document.getElementById("tfCategory").value = t.category;
      document.getElementById("tfStatus").value = t.status;
      document.getElementById("tfPriority").value = t.priority;
      document.getElementById("tfDueDate").value = t.due_date || "";
      document.getElementById("tfProgress").value = String(t.progress);
      document.getElementById("tfProgressLabel").textContent = `${t.progress}%`;
      document.getElementById("tfPaymentStatus").value = t.payment_status;
      document.getElementById("tfEstimated").value = t.estimated_cost || "";
      document.getElementById("tfActual").value = t.actual_cost || "";
      document.getElementById("tfSupplier").value = t.supplier || "";
      document.getElementById("tfSupplierPhone").value = t.supplier_phone || "";
      document.getElementById("tfNotes").value = t.notes || "";
      delBtn.classList.remove("hidden");
    }
    document.getElementById("taskModal").showModal();
  }

  function deleteTaskWithUndo(taskId) {
    const idx = state.tasks.findIndex((t) => t.id === taskId);
    if (idx === -1) return;
    const removed = state.tasks[idx];
    state.tasks.splice(idx, 1);
    saveState();
    renderAll();
    toast(`Tarefa removida: "${removed.title.slice(0, 32)}"`, () => {
      state.tasks.splice(idx, 0, removed);
      saveState("Tarefa restaurada.");
      renderAll();
    });
  }

  function duplicateTask(taskId) {
    const orig = state.tasks.find((t) => t.id === taskId);
    if (!orig) return;
    const copy = {
      ...clone(orig),
      id: uid("task"),
      title: `${orig.title} (cópia)`,
      status: "pendente",
      progress: 0,
      updated_at: nowIso(),
      version: 1
    };
    state.tasks.unshift(copy);
    saveState("Tarefa duplicada.");
    renderAll();
  }

  /* ---- Project Modal ---- */
  function openProjectModal(projectId) {
    const form = document.getElementById("projectForm");
    form.reset();
    const delBtn = document.getElementById("pfDeleteBtn");
    const initAreaWrap = document.getElementById("pfInitialAreaWrap");

    if (!projectId) {
      document.getElementById("projectModalTitle").textContent = "Nova obra";
      document.getElementById("pfId").value = "";
      document.getElementById("pfInitialArea").value = "Área Geral";
      initAreaWrap.classList.remove("hidden");
      delBtn.classList.add("hidden");
    } else {
      const p = getProject(projectId);
      if (!p) return;
      document.getElementById("projectModalTitle").textContent = "Editar obra";
      document.getElementById("pfId").value = p.id;
      document.getElementById("pfName").value = p.name;
      document.getElementById("pfDescription").value = p.description || "";
      document.getElementById("pfBudgetCap").value = p.budget_cap || "";
      initAreaWrap.classList.add("hidden");
      delBtn.classList.remove("hidden");
    }
    document.getElementById("projectModal").showModal();
  }

  /* ---- GitHub REST API Optional Sync ---- */
  function loadGhConfig() {
    try {
      const raw = localStorage.getItem(GH_CONFIG_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function populateGhForm() {
    const cfg = loadGhConfig();
    if (!cfg) return;
    document.getElementById("ghRepo").value = cfg.repo || "";
    document.getElementById("ghBranch").value = cfg.branch || "main";
    document.getElementById("ghPath").value = cfg.path || "data/seed.json";
    document.getElementById("ghToken").value = cfg.token || "";
  }

  function readGhForm() {
    return {
      repo: document.getElementById("ghRepo").value.trim().replace(/^https?:\/\/github\.com\//i, "").replace(/\.git$/i, "").replace(/\/+$/, ""),
      branch: document.getElementById("ghBranch").value.trim() || "main",
      path: document.getElementById("ghPath").value.trim().replace(/^\/+/, "") || "data/seed.json",
      token: document.getElementById("ghToken").value.trim()
    };
  }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function base64ToUtf8(b64) {
    const bin = atob(b64.replace(/\s+/g, ""));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  async function ghPull() {
    const cfg = readGhForm();
    const msg = document.getElementById("ghStatusMsg");
    if (!cfg.repo || !cfg.repo.includes("/")) {
      msg.textContent = "Informe o repositório no formato owner/repo.";
      return;
    }
    msg.textContent = "Buscando arquivo no GitHub...";
    try {
      const url = `https://api.github.com/repos/${cfg.repo}/contents/${cfg.path}?ref=${encodeURIComponent(cfg.branch)}`;
      const headers = { Accept: "application/vnd.github+json" };
      if (cfg.token) headers.Authorization = `Bearer ${cfg.token}`;
      const res = await fetch(url, { headers, cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status} — confira repo, branch, caminho ou token.`);
      const meta = await res.json();
      ghShaCache = meta.sha || null;
      const remoteData = JSON.parse(base64ToUtf8(meta.content));
      const { merged, stats } = mergeStates(state, remoteData);
      state = merged;
      saveState();
      renderAll();
      msg.textContent = `Sincronizado (${stats.added} novas, ${stats.updated} atualizadas, ${stats.kept} mantidas localmente).`;
      toast("Dados puxados do GitHub.");
    } catch (err) {
      msg.textContent = `Erro ao puxar: ${err.message}`;
    }
  }

  async function ghPush() {
    const cfg = readGhForm();
    const msg = document.getElementById("ghStatusMsg");
    if (!cfg.repo || !cfg.repo.includes("/") || !cfg.token) {
      msg.textContent = "Informe owner/repo e um Fine-grained Token com permissão Contents: Read & Write.";
      return;
    }
    msg.textContent = "Publicando no GitHub...";
    try {
      const url = `https://api.github.com/repos/${cfg.repo}/contents/${cfg.path}`;
      const headers = {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${cfg.token}`,
        "Content-Type": "application/json"
      };

      // Fetch current SHA to prevent blind overwrites
      let currentSha = ghShaCache;
      const checkRes = await fetch(`${url}?ref=${encodeURIComponent(cfg.branch)}`, { headers, cache: "no-store" });
      if (checkRes.ok) {
        const meta = await checkRes.json();
        if (ghShaCache && meta.sha && meta.sha !== ghShaCache) {
          msg.textContent = "Conflito detectado: o arquivo no GitHub foi alterado por outra pessoa. Clique em 'Puxar do GitHub' primeiro para mesclar.";
          return;
        }
        currentSha = meta.sha;
      }

      const payload = {
        message: `update: reforma-hub (${new Date().toLocaleString("pt-BR")})`,
        content: utf8ToBase64(JSON.stringify(state, null, 2)),
        branch: cfg.branch
      };
      if (currentSha) payload.sha = currentSha;

      const putRes = await fetch(url, {
        method: "PUT",
        headers,
        body: JSON.stringify(payload)
      });
      if (!putRes.ok) {
        const errBody = await putRes.text();
        throw new Error(`HTTP ${putRes.status} — ${errBody.slice(0, 120)}`);
      }
      const putMeta = await putRes.json();
      ghShaCache = putMeta.content?.sha || null;
      localStorage.setItem(GH_CONFIG_KEY, JSON.stringify(cfg));
      updateSyncIndicator();
      msg.textContent = "Publicado! O GitHub Pages atualizará o link em ~1 minuto.";
      toast("Alterações publicadas no GitHub.");
    } catch (err) {
      msg.textContent = `Erro ao publicar: ${err.message}`;
    }
  }

  /* ---- Navigation ---- */
  function switchTab(tabName) {
    activeTab = tabName;
    document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tabName}`));
    if (tabName === "overview") renderOverview();
    if (tabName === "tasks") renderTasks();
    if (tabName === "budget") renderBudget();
    if (tabName === "projects") renderProjects();
  }

  function applyTheme(theme) {
    const t = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = t;
    localStorage.setItem(THEME_KEY, t);
    document.getElementById("themeIconSun").classList.toggle("hidden", t === "dark");
    document.getElementById("themeIconMoon").classList.toggle("hidden", t !== "dark");
  }

  /* ---- Event Wiring ---- */
  function bindEvents() {
    document.querySelectorAll(".tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.addEventListener("click", (e) => {
      const goto = e.target.closest("[data-goto-tab]");
      if (goto) {
        switchTab(goto.dataset.gotoTab);
        return;
      }

      const closeDlg = e.target.closest("[data-close-dialog]");
      if (closeDlg) {
        document.getElementById(closeDlg.dataset.closeDialog)?.close();
        return;
      }

      const jumpArea = e.target.closest("[data-jump-area]");
      if (jumpArea) {
        switchTab("tasks");
        document.getElementById("filterArea").value = jumpArea.dataset.jumpArea;
        renderTasks();
        return;
      }

      const editTask = e.target.closest("[data-edit-task]");
      if (editTask) {
        openTaskModal(editTask.dataset.editTask);
        return;
      }

      const dupTask = e.target.closest("[data-dup-task]");
      if (dupTask) {
        duplicateTask(dupTask.dataset.dupTask);
        return;
      }

      const delTask = e.target.closest("[data-del-task]");
      if (delTask) {
        deleteTaskWithUndo(delTask.dataset.delTask);
        return;
      }

      const editProj = e.target.closest("[data-edit-project]");
      if (editProj) {
        openProjectModal(editProj.dataset.editProject);
        return;
      }

      const delArea = e.target.closest("[data-del-area]");
      if (delArea) {
        const aId = delArea.dataset.delArea;
        const usedCount = state.tasks.filter((t) => t.area_id === aId).length;
        if (usedCount > 0) {
          toast(`Essa área tem ${usedCount} tarefa(s). Mova ou exclua as tarefas antes.`, null, true);
          return;
        }
        state.areas = state.areas.filter((a) => a.id !== aId);
        saveState("Área removida.");
        renderAll();
        return;
      }
    });

    // Inline controls (change event)
    document.addEventListener("change", (e) => {
      const target = e.target;
      if (target.dataset.inlineStatus) {
        const t = state.tasks.find((x) => x.id === target.dataset.inlineStatus);
        if (!t) return;
        t.status = target.value;
        if (t.status === "concluido") t.progress = 100;
        else if (t.progress === 100) t.progress = 90;
        t.updated_at = nowIso();
        t.version += 1;
        saveState();
        renderAll();
      } else if (target.dataset.inlineProgress) {
        const t = state.tasks.find((x) => x.id === target.dataset.inlineProgress);
        if (!t) return;
        t.progress = Number(target.value);
        if (t.progress === 100) t.status = "concluido";
        else if (t.progress > 0 && t.status === "pendente") t.status = "em_andamento";
        t.updated_at = nowIso();
        t.version += 1;
        saveState();
        renderAll();
      } else if (target.dataset.inlinePayment) {
        const t = state.tasks.find((x) => x.id === target.dataset.inlinePayment);
        if (!t) return;
        t.payment_status = target.value;
        t.updated_at = nowIso();
        t.version += 1;
        saveState();
        renderBudget();
        renderOverview();
      } else if (target.dataset.inlineEst) {
        const t = state.tasks.find((x) => x.id === target.dataset.inlineEst);
        if (!t) return;
        t.estimated_cost = Math.max(0, Number(target.value) || 0);
        t.updated_at = nowIso();
        t.version += 1;
        saveState();
        renderBudget();
        renderOverview();
      } else if (target.dataset.inlineAct) {
        const t = state.tasks.find((x) => x.id === target.dataset.inlineAct);
        if (!t) return;
        t.actual_cost = Math.max(0, Number(target.value) || 0);
        t.updated_at = nowIso();
        t.version += 1;
        saveState();
        renderBudget();
        renderOverview();
      }
    });

    // Live slider label inside table
    document.addEventListener("input", (e) => {
      if (e.target.dataset.inlineProgress) {
        const lbl = e.target.parentElement.querySelector(".inline-progress-val");
        if (lbl) lbl.textContent = `${e.target.value}%`;
      }
    });

    // Drag and drop on Kanban
    let draggedId = null;
    document.addEventListener("dragstart", (e) => {
      const card = e.target.closest("[data-drag-task]");
      if (card) {
        draggedId = card.dataset.dragTask;
        e.dataTransfer.effectAllowed = "move";
      }
    });
    document.addEventListener("dragover", (e) => {
      const col = e.target.closest("[data-drop-status]");
      if (col && draggedId) {
        e.preventDefault();
        col.classList.add("drag-over");
      }
    });
    document.addEventListener("dragleave", (e) => {
      const col = e.target.closest("[data-drop-status]");
      if (col) col.classList.remove("drag-over");
    });
    document.addEventListener("drop", (e) => {
      const col = e.target.closest("[data-drop-status]");
      if (col && draggedId) {
        e.preventDefault();
        col.classList.remove("drag-over");
        const newStatus = col.dataset.dropStatus;
        const t = state.tasks.find((x) => x.id === draggedId);
        draggedId = null;
        if (!t || t.status === newStatus) return;
        t.status = newStatus;
        if (newStatus === "concluido") t.progress = 100;
        else if (t.progress === 100) t.progress = 90;
        t.updated_at = nowIso();
        t.version += 1;
        saveState();
        renderAll();
      }
    });

    // Add area inline form
    document.addEventListener("submit", (e) => {
      const form = e.target.closest("[data-add-area-project]");
      if (!form) return;
      e.preventDefault();
      const input = form.querySelector("input");
      const name = input.value.trim();
      if (!name) return;
      state.areas.push({
        id: uid("area"),
        project_id: form.dataset.addAreaProject,
        name
      });
      input.value = "";
      saveState(`Área "${name}" adicionada.`);
      renderAll();
    });

    // Header controls
    document.getElementById("projectFilter").addEventListener("change", (e) => {
      selectedProjectId = e.target.value;
      renderAll();
    });

    document.getElementById("themeBtn").addEventListener("click", () => {
      const cur = document.documentElement.dataset.theme;
      applyTheme(cur === "dark" ? "light" : "dark");
    });

    document.getElementById("newTaskTopBtn").addEventListener("click", () => openTaskModal(null));
    document.getElementById("newProjectBtn").addEventListener("click", () => openProjectModal(null));

    document.getElementById("syncBtn").addEventListener("click", () => {
      populateGhForm();
      document.getElementById("syncModal").showModal();
    });

    // Task filters
    ["taskSearch", "filterArea", "filterCategory", "filterStatus", "filterPriority", "sortTasks"].forEach((id) => {
      const el = document.getElementById(id);
      el.addEventListener(id === "taskSearch" ? "input" : "change", () => renderTasks());
    });

    function clearTaskFilters() {
      document.getElementById("taskSearch").value = "";
      document.getElementById("filterArea").value = "all";
      document.getElementById("filterCategory").value = "all";
      document.getElementById("filterStatus").value = "all";
      document.getElementById("filterPriority").value = "all";
      document.getElementById("sortTasks").value = "priority";
      renderTasks();
    }
    document.getElementById("clearFiltersBtn").addEventListener("click", clearTaskFilters);
    document.getElementById("emptyResetFiltersBtn").addEventListener("click", clearTaskFilters);

    document.getElementById("viewTableBtn").addEventListener("click", () => {
      taskViewMode = "table";
      localStorage.setItem(VIEW_KEY, "table");
      renderTasks();
    });
    document.getElementById("viewKanbanBtn").addEventListener("click", () => {
      taskViewMode = "kanban";
      localStorage.setItem(VIEW_KEY, "kanban");
      renderTasks();
    });

    document.getElementById("exportTasksCsvBtn").addEventListener("click", exportTasksCsv);
    document.getElementById("exportBudgetCsvBtn").addEventListener("click", exportBudgetCsv);

    // Budget filters
    ["budgetSearch", "budgetPaymentFilter", "budgetSupplierFilter"].forEach((id) => {
      const el = document.getElementById(id);
      el.addEventListener(id === "budgetSearch" ? "input" : "change", () => renderBudget());
    });

    // Task Modal Form
    document.getElementById("tfProject").addEventListener("change", (e) => {
      populateTaskAreasForProject(e.target.value, "");
    });
    document.getElementById("tfProgress").addEventListener("input", (e) => {
      document.getElementById("tfProgressLabel").textContent = `${e.target.value}%`;
    });
    document.getElementById("tfStatus").addEventListener("change", (e) => {
      if (e.target.value === "concluido") {
        document.getElementById("tfProgress").value = "100";
        document.getElementById("tfProgressLabel").textContent = "100%";
      }
    });
    document.getElementById("tfDeleteBtn").addEventListener("click", () => {
      const id = document.getElementById("tfId").value;
      document.getElementById("taskModal").close();
      if (id) deleteTaskWithUndo(id);
    });

    document.getElementById("taskForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("tfId").value;
      const projectId = document.getElementById("tfProject").value;
      const areaId = document.getElementById("tfArea").value;
      if (!areaId) {
        toast("Crie pelo menos uma área nessa obra antes de salvar.", null, true);
        return;
      }

      const payload = {
        project_id: projectId,
        area_id: areaId,
        title: document.getElementById("tfTitle").value.trim(),
        category: document.getElementById("tfCategory").value,
        status: document.getElementById("tfStatus").value,
        priority: document.getElementById("tfPriority").value,
        due_date: document.getElementById("tfDueDate").value || "",
        progress: Number(document.getElementById("tfProgress").value) || 0,
        payment_status: document.getElementById("tfPaymentStatus").value,
        estimated_cost: Math.max(0, Number(document.getElementById("tfEstimated").value) || 0),
        actual_cost: Math.max(0, Number(document.getElementById("tfActual").value) || 0),
        supplier: document.getElementById("tfSupplier").value.trim(),
        supplier_phone: document.getElementById("tfSupplierPhone").value.trim(),
        notes: document.getElementById("tfNotes").value.trim()
      };
      if (payload.status === "concluido") payload.progress = 100;

      if (!id) {
        state.tasks.unshift({
          id: uid("task"),
          ...payload,
          updated_at: nowIso(),
          version: 1
        });
        saveState("Tarefa criada.");
      } else {
        const idx = state.tasks.findIndex((t) => t.id === id);
        if (idx !== -1) {
          state.tasks[idx] = {
            ...state.tasks[idx],
            ...payload,
            updated_at: nowIso(),
            version: (state.tasks[idx].version || 1) + 1
          };
          saveState("Tarefa atualizada.");
        }
      }
      document.getElementById("taskModal").close();
      renderAll();
    });

    // Project Modal Form
    document.getElementById("projectForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("pfId").value;
      const name = document.getElementById("pfName").value.trim();
      const description = document.getElementById("pfDescription").value.trim();
      const budget_cap = Math.max(0, Number(document.getElementById("pfBudgetCap").value) || 0);

      if (!id) {
        const newProjId = uid("proj");
        state.projects.push({
          id: newProjId,
          name,
          description,
          budget_cap,
          created_at: nowIso()
        });
        const initArea = document.getElementById("pfInitialArea").value.trim() || "Área Geral";
        state.areas.push({ id: uid("area"), project_id: newProjId, name: initArea });
        selectedProjectId = newProjId;
        saveState(`Obra "${name}" criada.`);
      } else {
        const p = getProject(id);
        if (p) {
          p.name = name;
          p.description = description;
          p.budget_cap = budget_cap;
          p.updated_at = nowIso();
          saveState(`Obra "${name}" atualizada.`);
        }
      }
      document.getElementById("projectModal").close();
      renderAll();
    });

    document.getElementById("pfDeleteBtn").addEventListener("click", () => {
      const id = document.getElementById("pfId").value;
      if (!id) return;
      const p = getProject(id);
      if (!confirm(`Excluir a obra "${p?.name}" junto com todas as suas áreas e tarefas?`)) return;
      state.projects = state.projects.filter((x) => x.id !== id);
      state.areas = state.areas.filter((a) => a.project_id !== id);
      state.tasks = state.tasks.filter((t) => t.project_id !== id);
      if (selectedProjectId === id) selectedProjectId = "all";
      document.getElementById("projectModal").close();
      saveState("Obra excluída.");
      renderAll();
    });

    // Share Link
    document.getElementById("generateShareLinkBtn").addEventListener("click", async () => {
      try {
        const encoded = await encodeStateForHash(state);
        const baseUrl = window.location.href.split("#")[0];
        const url = `${baseUrl}#data=${encoded}`;
        document.getElementById("shareLinkInput").value = url;
        document.getElementById("shareLinkResult").classList.remove("hidden");
        const kb = (url.length / 1024).toFixed(1);
        document.getElementById("shareLinkMeta").textContent = url.length > 32000
          ? `Atenção: link grande (${kb} KB). Prefira o backup JSON se o WhatsApp cortar.`
          : `Link pronto (${kb} KB). Enviando esse link, a outra pessoa abre exatamente esta versão.`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
          toast("Link copiado para a área de transferência.");
        }
      } catch (err) {
        toast(`Falha ao gerar link: ${err.message}`, null, true);
      }
    });

    // Incoming link banner actions
    document.getElementById("incomingMergeBtn").addEventListener("click", () => {
      if (!pendingIncomingState) return;
      const { merged, stats } = mergeStates(state, pendingIncomingState);
      state = merged;
      pendingIncomingState = null;
      document.getElementById("incomingBanner").classList.add("hidden");
      history.replaceState(null, "", window.location.pathname + window.location.search);
      saveState(`Mesclado: ${stats.added} novas, ${stats.updated} atualizadas.`);
      renderAll();
    });
    document.getElementById("incomingReplaceBtn").addEventListener("click", () => {
      if (!pendingIncomingState) return;
      state = normalizeState(pendingIncomingState);
      pendingIncomingState = null;
      document.getElementById("incomingBanner").classList.add("hidden");
      history.replaceState(null, "", window.location.pathname + window.location.search);
      saveState("Dados do link aplicados.");
      renderAll();
    });
    document.getElementById("incomingDismissBtn").addEventListener("click", () => {
      pendingIncomingState = null;
      document.getElementById("incomingBanner").classList.add("hidden");
      history.replaceState(null, "", window.location.pathname + window.location.search);
    });

    // Backup JSON Export/Import
    document.getElementById("exportJsonBtn").addEventListener("click", () => {
      const stamp = new Date().toISOString().slice(0, 10);
      downloadBlob(JSON.stringify(state, null, 2), `reforma-hub-backup-${stamp}.json`, "application/json");
      toast("Backup JSON baixado.");
    });

    function handleJsonImport(file, mode) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (mode === "merge") {
            const { merged, stats } = mergeStates(state, parsed);
            state = merged;
            saveState(`Mesclado: ${stats.added} novas, ${stats.updated} atualizadas.`);
          } else {
            state = normalizeState(parsed);
            saveState("Dados substituídos pelo arquivo JSON.");
          }
          renderAll();
          document.getElementById("syncModal").close();
        } catch (err) {
          toast(`JSON inválido: ${err.message}`, null, true);
        }
      };
      reader.readAsText(file, "utf-8");
    }

    document.getElementById("importMergeInput").addEventListener("change", (e) => {
      handleJsonImport(e.target.files[0], "merge");
      e.target.value = "";
    });
    document.getElementById("importReplaceInput").addEventListener("change", (e) => {
      handleJsonImport(e.target.files[0], "replace");
      e.target.value = "";
    });

    document.getElementById("resetSeedBtn").addEventListener("click", () => {
      if (!confirm("Restaurar os dados de exemplo iniciais? Isso substituirá as alterações salvas neste navegador.")) return;
      state = normalizeState(EMBEDDED_SEED);
      selectedProjectId = "all";
      saveState("Dados de exemplo restaurados.");
      renderAll();
      document.getElementById("syncModal").close();
    });

    // GitHub sync buttons
    document.getElementById("ghSaveConfigBtn").addEventListener("click", () => {
      const cfg = readGhForm();
      localStorage.setItem(GH_CONFIG_KEY, JSON.stringify(cfg));
      document.getElementById("ghStatusMsg").textContent = "Configuração salva somente neste navegador.";
      updateSyncIndicator();
    });
    document.getElementById("ghPullBtn").addEventListener("click", ghPull);
    document.getElementById("ghPushBtn").addEventListener("click", ghPush);
    document.getElementById("ghClearConfigBtn").addEventListener("click", () => {
      localStorage.removeItem(GH_CONFIG_KEY);
      document.getElementById("ghToken").value = "";
      ghShaCache = null;
      document.getElementById("ghStatusMsg").textContent = "Token e config removidos deste navegador.";
      updateSyncIndicator();
    });

    // Keyboard shortcut "/" to search
    document.addEventListener("keydown", (e) => {
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.key === "/") {
        e.preventDefault();
        switchTab("tasks");
        document.getElementById("taskSearch").focus();
      }
    });
  }

  /* ---- Bootstrap ---- */
  async function init() {
    applyTheme(localStorage.getItem(THEME_KEY) || "light");

    // 1. Load from localStorage or fetch data/seed.json (with embedded fallback for file://)
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        state = normalizeState(JSON.parse(saved));
      } catch {
        state = normalizeState(EMBEDDED_SEED);
      }
    } else {
      try {
        const res = await fetch("./data/seed.json", { cache: "no-store" });
        if (res.ok) {
          state = normalizeState(await res.json());
        } else {
          state = normalizeState(EMBEDDED_SEED);
        }
      } catch {
        state = normalizeState(EMBEDDED_SEED);
      }
      saveState();
    }

    bindEvents();
    renderAll();

    // 2. Check URL hash for shared state snapshot
    if (window.location.hash && window.location.hash.startsWith("#data=")) {
      try {
        const encoded = window.location.hash.slice("#data=".length);
        const decoded = await decodeStateFromHash(encoded);
        pendingIncomingState = normalizeState(decoded);
        const banner = document.getElementById("incomingBanner");
        const meta = document.getElementById("incomingBannerMeta");
        meta.textContent = `${pendingIncomingState.projects.length} obra(s), ${pendingIncomingState.tasks.length} tarefa(s) · salvo em ${new Date(pendingIncomingState.updated_at).toLocaleString("pt-BR")}`;
        banner.classList.remove("hidden");
      } catch (err) {
        toast(`Link compartilhado inválido ou corrompido.`, null, true);
      }
    }
  }

  init();
})();
