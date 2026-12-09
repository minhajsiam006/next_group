const $ = (selector) => document.querySelector(selector);
const grid = $("#companyGrid"), backdrop = $("#modalBackdrop");
$("#groupName").textContent = GROUP_DATA.groupName;
$("#footerGroupName").textContent = GROUP_DATA.groupName;
$("#year").textContent = new Date().getFullYear();
document.title = `${GROUP_DATA.groupName} | Business Directory`;

function makeLogo(company, className="company-logo") {
  const el = document.createElement("div");
  el.className = className;
  if (company.logo) {
    const img = document.createElement("img");
    img.src = company.logo; img.alt = `${company.name} logo`;
    img.onerror = () => { el.textContent = company.initials || company.name.slice(0,2).toUpperCase(); };
    el.append(img);
  } else el.textContent = company.initials || company.name.slice(0,2).toUpperCase();
  return el;
}
function renderCards() {
  grid.innerHTML = "";
  GROUP_DATA.institutions.forEach((company) => {
    const card = document.createElement("button");
    card.type = "button"; card.className = "company-card";
    card.setAttribute("aria-label", `View ${company.name} details`);
    const info = document.createElement("div"); info.className = "company-info";
    const name = document.createElement("h3"); name.textContent = company.name;
    const category = document.createElement("p"); category.textContent = company.category || "Our institution";
    info.append(name, category);
    const arrow = document.createElement("span"); arrow.className = "card-arrow"; arrow.textContent = "↗";
    card.append(makeLogo(company), info, arrow);
    card.addEventListener("click", () => openDetails(company));
    grid.append(card);
  });
}
function addLink(container, label, href, iconText) {
  if (!href) return;
  const a = document.createElement("a"); a.className = "social-link";
  a.href = href; a.target = "_blank"; a.rel = "noopener";
  const icon = document.createElement("span"); icon.className = "link-icon"; icon.textContent = iconText;
  const text = document.createElement("span"); text.textContent = label;
  a.append(icon, text); container.append(a);
}
function openDetails(company) {
  $("#detailLogo").replaceWith(makeLogo(company, "detail-logo"));
  $("#detailLogo").id = "detailLogo";
  $("#detailName").textContent = company.name;
  $("#detailTagline").textContent = company.tagline || "";
  const socials = $("#socialLinks"); socials.innerHTML = "";
  const icons = {Facebook:"f",Instagram:"◎",LinkedIn:"in",YouTube:"▶",TikTok:"♪",X:"𝕏",WhatsApp:"◉"};
  Object.entries(company.socials || {}).forEach(([name,url]) => addLink(socials,name,url,icons[name] || "↗"));
  if (!socials.children.length) socials.innerHTML = '<span class="empty-note">Social links will be added soon.</span>';
  const phones = $("#phoneLinks"); phones.innerHTML = "";
  (company.phones || []).filter(Boolean).forEach(phone => {
    const a = document.createElement("a"); a.className="contact-link"; a.href=`tel:${phone.replace(/[^+\d]/g,"")}`;
    a.textContent = `☎  ${phone}`; phones.append(a);
  });
  if (!phones.children.length) phones.innerHTML = '<span class="empty-note">Phone number will be added soon.</span>';
  $("#addressText").textContent = company.address || "Address will be added soon.";
  const map = $("#mapLink");
  if (company.mapUrl) { map.href = company.mapUrl; map.style.display = "inline-flex"; }
  else map.style.display = "none";
  const websiteBlock = $("#websiteBlock");
  if (company.website) { $("#websiteLink").href=company.website; $("#websiteLink").textContent=company.website; websiteBlock.style.display="block"; }
  else websiteBlock.style.display="none";
  backdrop.hidden = false; document.body.style.overflow="hidden"; $("#closeModal").focus();
}
function closeDetails() { backdrop.hidden=true; document.body.style.overflow=""; }
$("#closeModal").addEventListener("click",closeDetails);
backdrop.addEventListener("click",(event)=>{if(event.target===backdrop) closeDetails();});
document.addEventListener("keydown",(event)=>{if(event.key==="Escape"&&!backdrop.hidden) closeDetails();});
renderCards();