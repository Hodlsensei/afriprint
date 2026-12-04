/* AfrPrint admin panel. Plain JavaScript, no build step. Served by the backend at /admin. */
(function () {
  "use strict";

  /* ---------- tiny helpers ---------- */
  const $app = document.getElementById("app");
  const $toast = document.getElementById("toast");
  const naira = (n) => "₦" + Number(n || 0).toLocaleString("en-NG");
  const STATUS_LABEL = { AVAILABLE: "Available", COMING_SOON: "Coming soon", OUT_OF_STOCK: "Out of stock" };
  const ORDER_STATUS = ["RECEIVED", "PRINTING", "SHIPPED", "DELIVERED", "CANCELLED"];
  const orderStatusLabel = (s) => s.toLowerCase().split("_").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");

  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === false || v === null || v === undefined) continue;
      if (k === "class") el.className = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k === "value") el.value = v;
      else if (k === "checked" || k === "disabled" || k === "selected") el[k] = !!v;
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) {
      if (kid === null || kid === undefined || kid === false) continue;
      el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return el;
  }

  let toastTimer;
  function toast(msg, isErr) {
    $toast.textContent = msg;
    $toast.className = "show" + (isErr ? " err" : "");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => ($toast.className = ""), isErr ? 6000 : 2800);
  }

  /* ---------- API ---------- */
  const tokenKey = "afrprint_admin_token";
  const getToken = () => { try { return sessionStorage.getItem(tokenKey) || ""; } catch (e) { return ""; } };
  const setToken = (t) => { try { t ? sessionStorage.setItem(tokenKey, t) : sessionStorage.removeItem(tokenKey); } catch (e) {} };

  async function api(path, opts) {
    opts = opts || {};
    const headers = { Authorization: "Bearer " + getToken() };
    let body;
    if (opts.form) body = opts.form;
    else if (opts.body !== undefined) { headers["Content-Type"] = "application/json"; body = JSON.stringify(opts.body); }
    const res = await fetch("/api/admin" + path, { method: opts.method || "GET", headers, body });
    if (res.status === 401) { setToken(""); render(); throw new Error("Please sign in again"); }
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      const detail = data && data.details && data.details.length ? " (" + data.details.map((d) => (d.path ? d.path.join(".") + ": " : "") + d.message).join("; ") + ")" : "";
      const err = new Error(((data && data.error) || "Something went wrong (" + res.status + ")") + detail);
      err.data = data;
      throw err;
    }
    return data;
  }

  async function download(path, fallbackName) {
    try {
      const res = await fetch("/api/admin" + path, { headers: { Authorization: "Bearer " + getToken() } });
      if (!res.ok) throw new Error("Download failed (" + res.status + ")");
      const blob = await res.blob();
      const m = /filename="([^"]+)"/.exec(res.headers.get("Content-Disposition") || "");
      const a = h("a", { href: URL.createObjectURL(blob), download: m ? m[1] : fallbackName });
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      toast("Downloaded " + (m ? m[1] : fallbackName));
    } catch (e) { toast(e.message, true); }
  }

  /* ---------- app state ---------- */
  const state = { tab: "products", system: null, user: null };

  async function boot() {
    if (!getToken()) return render();
    try {
      const me = await fetch("/api/auth/me", { headers: { Authorization: "Bearer " + getToken() } }).then((r) => (r.ok ? r.json() : null));
      if (!me || me.user.role !== "ADMIN") { setToken(""); return render(); }
      state.user = me.user;
      state.system = await api("/system").catch(() => null);
    } catch (e) { setToken(""); }
    render();
  }

  function render() {
    $app.replaceChildren();
    if (!getToken()) return $app.append(loginView());
    const tabs = [["products", "Products"], ["orders", "Orders"], ["downloads", "Downloads"], ["import", "Bulk upload"]];
    const content = h("main");
    $app.append(
      h("header", { class: "top" }, h("h1", {}, "AfrPrint Admin"), h("span", { class: "sp" }),
        h("span", { class: "muted", style: "color:#cbd5e1" }, state.user ? state.user.email : ""),
        h("button", { onclick: () => { setToken(""); render(); } }, "Sign out")),
      h("nav", { class: "tabs" }, tabs.map(([k, label]) => h("button", { class: state.tab === k ? "on" : "", onclick: () => { state.tab = k; render(); } }, label))),
      content,
    );
    const views = { products: productsView, orders: ordersView, downloads: downloadsView, import: importView };
    views[state.tab](content);
  }

  /* ---------- login ---------- */
  function loginView() {
    const email = h("input", { type: "email", autocomplete: "username", required: true });
    const pass = h("input", { type: "password", autocomplete: "current-password", required: true });
    const err = h("p", { class: "banner bad", style: "display:none" });
    const form = h("form", { onsubmit: async (e) => {
      e.preventDefault(); err.style.display = "none";
      try {
        const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: email.value, password: pass.value }) });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "Could not sign in");
        if (data.user.role !== "ADMIN") throw new Error("This account is not an admin account");
        setToken(data.token); state.user = data.user; await boot();
      } catch (ex) { err.textContent = ex.message; err.style.display = "block"; }
    } },
      h("label", { class: "f" }, "Email"), email, h("label", { class: "f" }, "Password"), pass,
      h("p"), err, h("button", { class: "primary", style: "width:100%" }, "Sign in"));
    return h("div", { class: "login" }, h("div", { class: "card" }, h("h2", { style: "margin-bottom:6px" }, "AfrPrint Admin"), h("p", { class: "muted" }, "Sign in to manage products, prices and orders."), form));
  }

  function systemBanners() {
    const s = state.system; if (!s) return null;
    return [
      !s.paystack && h("div", { class: "banner warn" }, "Paystack is not connected yet: customers cannot pay. Add PAYSTACK_SECRET_KEY on the server."),
      !s.gigl && h("div", { class: "banner warn" }, "GIG Logistics is not connected yet: delivery prices are backup rates (Ibadan " + naira(s.fallbackShipping.ibadan) + ", other states " + naira(s.fallbackShipping.interstate) + ") and shipments must be booked on GIG yourself. Add GIGL_EMAIL and GIGL_PASSWORD on the server once GIG gives you API access."),
    ];
  }

  /* ---------- products ---------- */
  function statusPill(p) {
    if (!p.active) return h("span", { class: "pill gray" }, "Hidden");
    return h("span", { class: "pill " + (p.status === "AVAILABLE" ? "ok" : p.status === "COMING_SOON" ? "warn" : "bad") }, STATUS_LABEL[p.status]);
  }

  async function productsView(root) {
    root.append(systemBanners());
    const search = h("input", { placeholder: "Search products…", type: "search" });
    const list = h("div", { class: "tablewrap" });
    const load = async () => {
      try {
        const { data } = await api("/products" + (search.value ? "?search=" + encodeURIComponent(search.value) : ""));
        list.replaceChildren(productTable(data, load));
      } catch (e) { list.replaceChildren(h("p", { class: "banner bad" }, e.message)); }
    };
    let t; search.addEventListener("input", () => { clearTimeout(t); t = setTimeout(load, 250); });
    root.append(
      h("div", { class: "row" }, h("div", { class: "grow" }, search), h("button", { class: "primary", onclick: () => productModal(null, load) }, "+ Add product")),
      h("div", { class: "card" }, h("p", { class: "muted", style: "margin:0 0 10px" }, "Change a price or status right in the table, it saves automatically. Click Edit for photos, colours, sizes and stock."), list),
    );
    load();
  }

  function productTable(products, reload) {
    if (!products.length) return h("p", { class: "muted" }, "No products found.");
    return h("table", {}, h("thead", {}, h("tr", {}, ["", "Product", "Price (₦)", "Status on website", "Stock", ""].map((x) => h("th", {}, x)))),
      h("tbody", {}, products.map((p) => {
        const price = h("input", { type: "number", min: 0, step: 100, value: p.price });
        const save = async (patch, msg) => {
          try { await api("/products/" + p.id, { method: "PATCH", body: patch }); toast(msg); reload(); } catch (e) { toast(e.message, true); }
        };
        price.addEventListener("change", () => {
          const v = Math.round(Number(price.value));
          if (!(v >= 0)) return toast("Enter a price in naira", true);
          save({ price: v }, p.name + " is now " + naira(v));
        });
        const status = h("select", { onchange: () => save({ status: status.value }, p.name + ": " + STATUS_LABEL[status.value]) },
          Object.entries(STATUS_LABEL).map(([k, v]) => h("option", { value: k, selected: p.status === k }, v)));
        return h("tr", {},
          h("td", {}, h("img", { class: "thumb", src: p.image || "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==", alt: "" })),
          h("td", {}, h("strong", {}, p.name), h("div", { class: "muted" }, p.category, " · ", statusPill(p))),
          h("td", {}, price), h("td", {}, status),
          h("td", {}, p.totalStock, h("div", { class: "muted" }, p.variants.length + " options")),
          h("td", {}, h("button", { onclick: () => productModal(p, reload) }, "Edit")));
      })));
  }

  const DEFAULT_SIZES = "S, M, L, XL, XXL";
  const hexOf = (name) => ({ white: "#f9fafb", black: "#111827", blue: "#2563eb", grey: "#9ca3af", gray: "#9ca3af", navy: "#1e3a8a", red: "#dc2626", green: "#16a34a", yellow: "#facc15", orange: "#f97316", pink: "#ec4899", purple: "#7c3aed", brown: "#78350f", wine: "#7f1d1d", maroon: "#7f1d1d" })[name.trim().toLowerCase()] || "#9ca3af";

  function productModal(product, reload) {
    const isNew = !product;
    const p = product || { name: "", category: "Apparel", price: 0, status: "AVAILABLE", spec: "", description: "", image: "", weightGrams: 500, active: true, variants: [] };
    const bg = h("div", { class: "modalbg" });
    const close = () => bg.remove();
    const f = {
      name: h("input", { value: p.name }), category: h("input", { value: p.category, list: "cats" }),
      price: h("input", { type: "number", min: 0, value: p.price }),
      status: h("select", {}, Object.entries(STATUS_LABEL).map(([k, v]) => h("option", { value: k, selected: p.status === k }, v))),
      spec: h("input", { value: p.spec }), description: h("textarea", {}, p.description || ""),
      weight: h("input", { type: "number", min: 1, value: p.weightGrams }), image: h("input", { value: p.image, placeholder: "https://…" }),
      active: h("input", { type: "checkbox", checked: p.active, style: "width:auto" }),
    };
    const preview = h("img", { src: p.image || "", alt: "" });
    f.image.addEventListener("input", () => (preview.src = f.image.value));
    const file = h("input", { type: "file", accept: "image/png,image/jpeg,image/webp", style: "display:none", onchange: async () => {
      if (!file.files[0]) return;
      const form = new FormData(); form.append("file", file.files[0]);
      try { const r = await api("/product-image", { method: "POST", form }); f.image.value = r.upload.url; preview.src = r.upload.url; toast("Photo uploaded. Press Save to keep it."); }
      catch (e) { toast(e.message, true); }
    } });

    // colours x sizes matrix
    const sizesInput = h("input", { value: [...new Set(p.variants.map((v) => v.size))].join(", ") || DEFAULT_SIZES });
    const rows = []; // {name, hex, stock:{size:value}}
    for (const v of p.variants) {
      let r = rows.find((x) => x.name.toLowerCase() === v.color.toLowerCase());
      if (!r) rows.push((r = { name: v.color, hex: v.colorHex || hexOf(v.color), stock: {} }));
      r.stock[v.size.toLowerCase()] = v.stock;
    }
    const matrix = h("div", { class: "tablewrap" });
    const sizes = () => [...new Set(sizesInput.value.split(/[,;]/).map((s) => s.trim()).filter(Boolean))];
    const drawMatrix = () => {
      const ss = sizes();
      matrix.replaceChildren(h("table", { class: "matrix" },
        h("thead", {}, h("tr", {}, h("th", {}, "Colour"), h("th", {}, ""), ss.map((s) => h("th", {}, s)), h("th", {}, ""))),
        h("tbody", {}, rows.map((r, i) => h("tr", {},
          h("td", {}, h("input", { value: r.name, style: "min-width:110px", oninput: (e) => { r.name = e.target.value; } })),
          h("td", {}, h("input", { type: "color", value: r.hex, oninput: (e) => { r.hex = e.target.value; } })),
          ss.map((s) => h("td", {}, h("input", { type: "number", min: 0, placeholder: "–", value: r.stock[s.toLowerCase()] === undefined ? "" : r.stock[s.toLowerCase()], oninput: (e) => { r.stock[s.toLowerCase()] = e.target.value === "" ? undefined : Math.max(0, Math.round(Number(e.target.value))); } }))),
          h("td", {}, h("button", { class: "danger", type: "button", onclick: () => { rows.splice(i, 1); drawMatrix(); } }, "Remove")))))));
    };
    sizesInput.addEventListener("change", drawMatrix);
    const newColor = h("input", { placeholder: "New colour, e.g. Purple", style: "max-width:220px" });
    const addColor = () => {
      const name = newColor.value.trim(); if (!name) return;
      if (rows.some((r) => r.name.toLowerCase() === name.toLowerCase())) return toast("That colour is already there", true);
      const stock = {}; sizes().forEach((s) => (stock[s.toLowerCase()] = 100));
      rows.push({ name, hex: hexOf(name), stock }); newColor.value = ""; drawMatrix();
    };
    if (isNew && !rows.length) ["White", "Black"].forEach((n) => { const stock = {}; sizes().forEach((s) => (stock[s.toLowerCase()] = 100)); rows.push({ name: n, hex: hexOf(n), stock }); });
    drawMatrix();

    const err = h("p", { class: "banner bad", style: "display:none" });
    const save = h("button", { class: "primary", onclick: async () => {
      err.style.display = "none"; save.disabled = true;
      const variants = [];
      for (const r of rows) for (const s of sizes()) {
        const stock = r.stock[s.toLowerCase()];
        if (stock !== undefined && r.name.trim()) variants.push({ color: r.name.trim(), colorHex: /^#[0-9a-f]{6}$/i.test(r.hex) ? r.hex : null, size: s, stock });
      }
      const body = {
        name: f.name.value, category: f.category.value, price: Math.round(Number(f.price.value)), status: f.status.value,
        spec: f.spec.value, description: f.description.value || null, weightGrams: Math.round(Number(f.weight.value)) || 500,
        image: f.image.value.trim(), active: f.active.checked, variants,
      };
      try {
        await api(isNew ? "/products" : "/products/" + p.id, { method: isNew ? "POST" : "PATCH", body });
        toast(isNew ? "Product added" : "Saved"); close(); reload();
      } catch (e) { err.textContent = e.message; err.style.display = "block"; save.disabled = false; }
    } }, isNew ? "Add product" : "Save changes");

    const field = (label, el, hint) => h("div", { class: "field" }, h("label", { class: "f" }, label), el, hint && h("div", { class: "muted" }, hint));
    bg.append(h("div", { class: "modal" },
      h("h2", {}, isNew ? "Add product" : "Edit: " + p.name),
      h("datalist", { id: "cats" }, ["Apparel", "Drinkware", "Phone Cases", "Home & Living", "Bags & Accessories", "Stationery", "Corporate Wear", "Home Decor", "Promotional Gifts"].map((c) => h("option", { value: c }))),
      h("div", { class: "grid2" }, field("Product name", f.name), field("Category", f.category)),
      h("div", { class: "grid3" }, field("Price (₦)", f.price, "Same price for every colour and size"), field("Status on website", f.status, "Coming soon / Out of stock can't be bought"), field("Weight (grams)", f.weight, "Used for GIG delivery price")),
      field("Photo", h("div", { class: "photo" }, preview, h("div", {}, h("button", { type: "button", onclick: () => file.click() }, "Upload photo"), file, h("div", { class: "muted", style: "margin:6px 0" }, "or paste an image link:"), f.image))),
      h("div", { class: "grid2" }, field("Short spec", f.spec, "e.g. 100% combed cotton"), field("Visible on website", h("label", {}, f.active, " Show this product"))),
      field("Description", f.description),
      h("h3", { style: "margin:8px 0" }, "Colours, sizes and stock"),
      h("p", { class: "muted", style: "margin-top:0" }, "Type how many you have of each colour and size. Leave a box empty if that colour/size is not offered."),
      field("Sizes (separate with commas)", sizesInput),
      matrix,
      h("div", { class: "row", style: "margin-top:10px" }, newColor, h("button", { type: "button", onclick: addColor }, "+ Add colour")),
      err,
      h("div", { class: "row", style: "justify-content:flex-end;margin:14px 0 0" }, h("button", { onclick: close }, "Cancel"), save)));
    bg.addEventListener("mousedown", (e) => { if (e.target === bg) close(); });
    document.body.append(bg);
  }

  /* ---------- orders ---------- */
  const orderFilters = { search: "", status: "", paid: true, from: "", to: "", page: 1 };
  const filterQuery = (extra) => {
    const q = new URLSearchParams();
    if (orderFilters.search) q.set("search", orderFilters.search);
    if (orderFilters.status) q.set("status", orderFilters.status);
    if (orderFilters.paid) q.set("paid", "1");
    if (orderFilters.from) q.set("from", orderFilters.from);
    if (orderFilters.to) q.set("to", orderFilters.to);
    for (const [k, v] of Object.entries(extra || {})) q.set(k, v);
    return q.toString();
  };

  function ordersView(root) {
    root.append(systemBanners());
    const list = h("div", { class: "tablewrap" });
    const pager = h("div", { class: "row", style: "justify-content:space-between;margin-top:12px" });
    const load = async () => {
      try {
        const r = await api("/orders?" + filterQuery({ page: orderFilters.page, limit: 25 }));
        list.replaceChildren(orderTable(r.data, load));
        const { page, limit, total } = r.pagination; const pages = Math.max(1, Math.ceil(total / limit));
        pager.replaceChildren(h("span", { class: "muted" }, total + " order" + (total === 1 ? "" : "s") + " · page " + page + " of " + pages),
          h("span", {}, h("button", { disabled: page <= 1, onclick: () => { orderFilters.page--; load(); } }, "‹ Prev"), " ", h("button", { disabled: page >= pages, onclick: () => { orderFilters.page++; load(); } }, "Next ›")));
      } catch (e) { list.replaceChildren(h("p", { class: "banner bad" }, e.message)); }
    };
    const bind = (el, key, ev) => el.addEventListener(ev || "change", () => { orderFilters[key] = el.type === "checkbox" ? el.checked : el.value; orderFilters.page = 1; load(); });
    const search = h("input", { type: "search", placeholder: "Search order #, name, email, phone…", value: orderFilters.search });
    let t; search.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { orderFilters.search = search.value; orderFilters.page = 1; load(); }, 300); });
    const status = h("select", {}, h("option", { value: "" }, "All statuses"), h("option", { value: "PENDING_PAYMENT", selected: orderFilters.status === "PENDING_PAYMENT" }, "Awaiting payment"), ORDER_STATUS.map((s) => h("option", { value: s, selected: orderFilters.status === s }, orderStatusLabel(s))));
    const paid = h("input", { type: "checkbox", checked: orderFilters.paid, style: "width:auto" });
    const from = h("input", { type: "date", value: orderFilters.from, style: "width:auto" });
    const to = h("input", { type: "date", value: orderFilters.to, style: "width:auto" });
    bind(status, "status"); bind(paid, "paid"); bind(from, "from"); bind(to, "to");
    root.append(
      h("div", { class: "card" },
        h("div", { class: "row" }, h("div", { class: "grow" }, search), status, h("label", {}, paid, " Paid orders only")),
        h("div", { class: "row" }, h("span", { class: "muted" }, "From"), from, h("span", { class: "muted" }, "to"), to, h("span", { class: "grow" }),
          h("button", { class: "primary", onclick: () => download("/export/orders.xlsx?" + filterQuery(), "orders.xlsx") }, "⬇ Download these orders (Excel)"),
          h("button", { onclick: () => download("/export/orders.csv?" + filterQuery(), "orders.csv") }, "CSV")),
        list, pager));
    load();
  }

  function orderTable(orders, reload) {
    if (!orders.length) return h("p", { class: "muted" }, "No orders match.");
    const date = (d) => new Date(d).toLocaleString("en-GB", { timeZone: "Africa/Lagos", dateStyle: "medium", timeStyle: "short" });
    return h("table", {}, h("thead", {}, h("tr", {}, ["Order", "Date", "Customer", "Items", "Total", "Payment", "Status", "Delivery", ""].map((x) => h("th", {}, x)))),
      h("tbody", {}, orders.map((o) => h("tr", {},
        h("td", {}, h("strong", {}, o.orderNumber)), h("td", {}, date(o.createdAt)),
        h("td", {}, o.customer.name, h("div", { class: "muted" }, o.customer.phone)),
        h("td", {}, o.items.map((i) => i.quantity + "× " + i.name + " (" + i.color + ", " + i.size + ")").join(", ")),
        h("td", {}, naira(o.total)),
        h("td", {}, h("span", { class: "pill " + (o.paymentStatus === "PAID" || o.paymentStatus === "INVOICED" ? "ok" : o.paymentStatus === "UNPAID" ? "warn" : "bad") }, orderStatusLabel(o.paymentStatus))),
        h("td", {}, orderStatusLabel(o.status)),
        h("td", {}, o.deliveryEta || "", o.trackingNumber ? h("div", { class: "muted" }, "Waybill " + o.trackingNumber) : o.shipmentError ? h("div", { class: "pill bad" }, "Shipment not booked") : null),
        h("td", {}, h("button", { onclick: () => orderModal(o, reload) }, "Open"))))));
  }

  function orderModal(o, reload) {
    const bg = h("div", { class: "modalbg" }); const close = () => bg.remove();
    const paid = o.paymentStatus === "PAID" || o.paymentStatus === "INVOICED";
    const status = h("select", {}, ORDER_STATUS.map((s) => h("option", { value: s, selected: o.status === s }, orderStatusLabel(s))));
    const waybill = h("input", { placeholder: "Waybill / tracking number", value: o.trackingNumber || "" });
    const err = h("p", { class: "banner bad", style: "display:none" });
    const apply = async () => {
      try { await api("/orders/" + o.id + "/status", { method: "PATCH", body: { status: status.value, trackingNumber: waybill.value || undefined } }); toast("Order updated. The customer was emailed."); close(); reload(); }
      catch (e) { err.textContent = e.message; err.style.display = "block"; }
    };
    const book = h("button", { onclick: async () => {
      book.disabled = true;
      try { const r = await api("/orders/" + o.id + "/gig-shipment", { method: "POST" }); toast("GIG shipment booked: " + r.order.trackingNumber); close(); reload(); }
      catch (e) { err.textContent = "GIG Logistics: " + e.message; err.style.display = "block"; book.disabled = false; }
    } }, "Book GIG Logistics shipment");
    const dl = (pairs) => h("dl", { class: "kv" }, pairs.flatMap(([k, v]) => [h("dt", {}, k), h("dd", {}, v)]));
    bg.append(h("div", { class: "modal" },
      h("h2", {}, "Order " + o.orderNumber),
      dl([["Customer", o.customer.name], ["Phone", o.customer.phone], ["Email", o.customer.email],
        ["Deliver to", [o.shipping.line1, o.shipping.line2, o.shipping.city, o.shipping.state].filter(Boolean).join(", ")],
        ["Delivery time", o.deliveryEta || "-"],
        ["Delivery fee", naira(o.shippingFee) + (o.shippingSource === "FALLBACK" ? " (backup rate, not from GIG)" : "")],
        ["Total", naira(o.total) + (o.discount ? " (after " + naira(o.discount) + " discount)" : "")],
        ["Payment", orderStatusLabel(o.paymentStatus)], o.notes ? ["Customer note", o.notes] : null].filter(Boolean)),
      h("h3", { style: "margin:16px 0 6px" }, "Items"),
      h("table", {}, h("thead", {}, h("tr", {}, ["Product", "Colour", "Size", "Qty", "Price", "Design file"].map((x) => h("th", {}, x)))),
        h("tbody", {}, o.items.map((i) => h("tr", {}, h("td", {}, i.name), h("td", {}, i.color), h("td", {}, i.size), h("td", {}, i.quantity), h("td", {}, naira(i.lineTotal)),
          h("td", {}, i.designUrl ? h("a", { href: i.designUrl, target: "_blank", rel: "noopener" }, "Open") : "-"))))),
      h("h3", { style: "margin:16px 0 6px" }, "Delivery with GIG Logistics"),
      o.trackingNumber ? h("p", {}, "Waybill: ", h("strong", {}, o.trackingNumber)) : null,
      !o.trackingNumber && o.shipmentError ? h("div", { class: "banner bad" }, "The GIG shipment was not booked automatically: " + o.shipmentError) : null,
      !o.trackingNumber && paid ? h("p", {}, book, h("span", { class: "muted" }, " Or book it on GIG's own site and type the waybill below.")) : null,
      h("div", { class: "row" }, h("div", {}, h("label", { class: "f" }, "Order status"), status), h("div", { class: "grow" }, h("label", { class: "f" }, "Waybill"), waybill),
        h("div", {}, h("label", { class: "f" }, " "), h("button", { class: "primary", disabled: !paid, onclick: apply }, "Update"))),
      !paid ? h("p", { class: "muted" }, "This order is not paid, so its status can't be changed yet.") : null,
      err,
      h("ul", { class: "timeline" }, o.timeline.map((t) => h("li", {}, new Date(t.at).toLocaleString("en-GB", { timeZone: "Africa/Lagos", dateStyle: "medium", timeStyle: "short" }) + " – " + (t.note || orderStatusLabel(t.status))))),
      h("div", { class: "row", style: "justify-content:flex-end;margin:14px 0 0" }, h("button", { onclick: close }, "Close"))));
    bg.addEventListener("mousedown", (e) => { if (e.target === bg) close(); });
    document.body.append(bg);
  }

  /* ---------- downloads ---------- */
  function downloadsView(root) {
    const paid = h("input", { type: "checkbox", checked: true, style: "width:auto" });
    const from = h("input", { type: "date", style: "width:auto" }); const to = h("input", { type: "date", style: "width:auto" });
    const q = () => { const p = new URLSearchParams(); if (paid.checked) p.set("paid", "1"); if (from.value) p.set("from", from.value); if (to.value) p.set("to", to.value); return p.toString(); };
    const btn = (title, sub, path, name) => h("button", { onclick: () => download(path, name) }, "⬇ " + title, h("small", {}, sub));
    root.append(
      h("div", { class: "card" }, h("h2", { style: "margin-bottom:10px" }, "Download your data"), h("p", { class: "muted", style: "margin-top:0" }, "Files open in Excel or Google Sheets. Dates are Lagos time."),
        h("div", { class: "row" }, h("label", {}, paid, " Paid orders only"), h("span", { class: "muted" }, "From"), from, h("span", { class: "muted" }, "to"), to, h("span", { class: "muted" }, "(leave dates empty for all time)"))),
      h("div", { class: "dl" },
        h("button", { class: "primary", onclick: () => download("/export/all.xlsx?" + q(), "everything.xlsx") }, "⬇ Everything (Excel)", h("small", { style: "color:#dbeafe" }, "One file: Orders, Order items, Customers, Products, Inventory")),
        h("button", { onclick: () => download("/export/orders.xlsx?" + q(), "orders.xlsx") }, "⬇ Orders (Excel)", h("small", {}, "Orders plus a line-by-line list of what to print and pack")),
        h("button", { onclick: () => download("/export/orders.csv?" + q(), "orders.csv") }, "⬇ Orders (CSV)", h("small", {}, "Plain CSV, one row per order")),
        h("button", { onclick: () => download("/export/customers.xlsx?" + q(), "customers.xlsx") }, "⬇ Customers (Excel)", h("small", {}, "Everyone who ordered, with totals")),
        btn("Products & prices (Excel)", "All products, prices, status and stock. Edit it and upload it back in Bulk upload.", "/export/products.xlsx", "products.xlsx")));
  }

  /* ---------- bulk upload ---------- */
  function importView(root) {
    const file = h("input", { type: "file", accept: ".xlsx,.csv" });
    const out = h("div");
    const go = h("button", { class: "primary", onclick: async () => {
      if (!file.files[0]) return toast("Choose a file first", true);
      go.disabled = true; out.replaceChildren(h("p", { class: "muted" }, "Uploading…"));
      const form = new FormData(); form.append("file", file.files[0]);
      try {
        const r = await api("/import", { method: "POST", form });
        out.replaceChildren(
          h("div", { class: "banner " + (r.errors ? "warn" : "ok") }, r.created + " added, " + r.updated + " updated, " + r.errors + " with problems."),
          r.results.length ? h("div", { class: "tablewrap" }, h("table", {}, h("thead", {}, h("tr", {}, ["Row", "Product", "Result", "Note"].map((x) => h("th", {}, x)))),
            h("tbody", {}, r.results.map((x) => h("tr", {}, h("td", {}, x.row), h("td", {}, x.name), h("td", {}, h("span", { class: "pill " + (x.result === "error" ? "bad" : "ok") }, x.result)), h("td", {}, x.message || "")))))) : h("p", { class: "muted" }, "The file had no product rows."));
      } catch (e) { out.replaceChildren(h("div", { class: "banner bad" }, e.message)); }
      go.disabled = false;
    } }, "Upload and apply");
    root.append(h("div", { class: "card" },
      h("h2", { style: "margin-bottom:8px" }, "Add or update many products at once"),
      h("ol", {}, h("li", {}, "Download the template (it has instructions inside)."), h("li", {}, "Fill one row per product: name, category, price, colours, sizes, stock."), h("li", {}, "Upload it here. Existing products (same name) are updated, new ones are added.")),
      h("div", { class: "row" }, h("button", { onclick: () => download("/import/template.xlsx", "product-import-template.xlsx") }, "⬇ Download template"),
        h("button", { onclick: () => download("/export/products.xlsx", "products.xlsx") }, "⬇ Download current products (to edit)")),
      h("div", { class: "row" }, h("div", { class: "grow" }, file), go), out));
  }

  boot();
})();
